#!/usr/bin/env python3
"""
Fast CLI tool to estimate head pose (yaw, pitch, roll) from a face image.
Uses MediaPipe Face Mesh landmarks with OpenCV PnP solve.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from typing import Dict, Tuple

import cv2
import mediapipe as mp
import numpy as np

# Canonical 3D head points mapped to FaceMesh landmark indices.
# Coordinates are scaled based on a generic face model (in millimeters).
LANDMARK_MODEL_POINTS: Dict[int, Tuple[float, float, float]] = {
    1: (0.0, 0.0, 0.0),          # nose tip
    199: (0.0, -63.6, -12.5),    # chin
    33: (-43.3, 32.7, -26.0),    # left eye left corner
    263: (43.3, 32.7, -26.0),    # right eye right corner
    61: (-28.9, -28.9, -24.1),   # left mouth corner
    291: (28.9, -28.9, -24.1),   # right mouth corner
}


def euler_from_rotation_matrix(rot: np.ndarray) -> Tuple[float, float, float]:
    """Return yaw, pitch, roll (degrees) from rotation matrix."""
    sy = np.sqrt(rot[0, 0] ** 2 + rot[1, 0] ** 2)
    singular = sy < 1e-6

    if not singular:
        yaw = np.degrees(np.arctan2(rot[2, 1], rot[2, 2]))
        pitch = np.degrees(np.arctan2(-rot[2, 0], sy))
        roll = np.degrees(np.arctan2(rot[1, 0], rot[0, 0]))
    else:
        yaw = np.degrees(np.arctan2(-rot[1, 2], rot[1, 1]))
        pitch = np.degrees(np.arctan2(-rot[2, 0], sy))
        roll = 0.0
    return float(yaw), float(pitch), float(roll)


def estimate_pose(image_path: Path) -> Dict[str, float]:
    """Estimate head pose from an image containing a face."""
    image = cv2.imread(str(image_path))
    if image is None:
        raise FileNotFoundError(f"Could not read image: {image_path}")

    h, w = image.shape[:2]
    rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    mesh = mp.solutions.face_mesh.FaceMesh(
        static_image_mode=True,
        refine_landmarks=True,
        max_num_faces=1,
    )

    results = mesh.process(rgb_image)
    mesh.close()

    if not results.multi_face_landmarks:
        raise RuntimeError("No face detected in the image.")

    face_landmarks = results.multi_face_landmarks[0]

    image_points = []
    model_points = []
    for index, model_point in LANDMARK_MODEL_POINTS.items():
        lm = face_landmarks.landmark[index]
        image_points.append([lm.x * w, lm.y * h])
        model_points.append(model_point)

    image_points_np = np.asarray(image_points, dtype=np.float64)
    model_points_np = np.asarray(model_points, dtype=np.float64)

    focal_length = max(w, h)
    center = (w / 2.0, h / 2.0)

    camera_matrix = np.array(
        [
            [focal_length, 0, center[0]],
            [0, focal_length, center[1]],
            [0, 0, 1],
        ],
        dtype=np.float64,
    )

    dist_coeffs = np.zeros((4, 1), dtype=np.float64)

    success, rvec, _ = cv2.solvePnP(
        objectPoints=model_points_np,
        imagePoints=image_points_np,
        cameraMatrix=camera_matrix,
        distCoeffs=dist_coeffs,
        flags=cv2.SOLVEPNP_ITERATIVE,
    )

    if not success:
        raise RuntimeError("Head pose estimation failed.")

    rot_mat, _ = cv2.Rodrigues(rvec)
    yaw, pitch, roll = euler_from_rotation_matrix(rot_mat)

    return {
        "yaw_deg": yaw,
        "pitch_deg": pitch,
        "roll_deg": roll,
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Estimate head pose (yaw, pitch, roll) from a face image."
    )
    parser.add_argument("image", type=Path, help="Path to the input image file.")
    parser.add_argument(
        "--json",
        action="store_true",
        help="Output pose as JSON instead of formatted text.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    start = time.perf_counter()
    pose = estimate_pose(args.image)
    elapsed_ms = (time.perf_counter() - start) * 1000.0

    if args.json:
        payload = {
            "image": str(args.image),
            "pose": pose,
            "elapsed_ms": elapsed_ms,
        }
        json.dump(payload, sys.stdout, indent=2)
        sys.stdout.write("\n")
    else:
        print(f"Image: {args.image}")
        print(
            "Pose: yaw={yaw_deg:.2f}°, pitch={pitch_deg:.2f}°, roll={roll_deg:.2f}°".format(
                **pose
            )
        )
        print(f"Elapsed: {elapsed_ms:.2f} ms")


if __name__ == "__main__":
    main()
