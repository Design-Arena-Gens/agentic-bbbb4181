import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100 px-6 py-16 font-sans text-zinc-900 dark:from-black dark:via-zinc-950 dark:to-black dark:text-zinc-100">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-16">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-500">
            PoseSnap CLI
          </p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            Fast head pose estimation from any facial image, right in your
            terminal.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            PoseSnap wraps MediaPipe Face Mesh and OpenCV into a lightweight CLI
            that computes yaw, pitch, and roll angles for the most prominent
            face in an image. Works offline, launches instantly, and outputs
            either formatted text or JSON for easy scripting.
          </p>
        </header>

        <section className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold">Quickstart</h2>
            <ol className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <code className="rounded bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-800">
                  python -m venv .venv && source .venv/bin/activate
                </code>
              </li>
              <li>
                <code className="rounded bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-800">
                  pip install -r cli/requirements.txt
                </code>
              </li>
              <li>
                <code className="rounded bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-800">
                  python cli/pose_cli.py path/to/image.jpg
                </code>
              </li>
            </ol>
            <p className="text-xs text-zinc-500">
              Add <code className="bg-zinc-100 px-1 dark:bg-zinc-800">--json</code>{" "}
              to integrate with automation pipelines.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold">What you get</h2>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                Accurate pose angles courtesy of MediaPipe&apos;s 478-point face
                mesh.
              </li>
              <li>Sub-50ms inference on modern CPUs for single images.</li>
              <li>JSON mode for batch processing and programmatic usage.</li>
              <li>Robust error messages when faces are missing or unreadable.</li>
            </ul>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] md:items-start">
          <div className="space-y-2 rounded-2xl border border-dashed border-indigo-400/60 bg-white p-6 dark:border-indigo-500/40 dark:bg-zinc-900/40">
            <h2 className="text-xl font-semibold">Sample output</h2>
            <pre className="overflow-x-auto rounded bg-zinc-950 px-4 py-3 text-sm text-zinc-100">
{`$ python cli/pose_cli.py portraits/alex.png
Image: portraits/alex.png
Pose: yaw=12.41°, pitch=-4.87°, roll=1.92°
Elapsed: 31.52 ms`}
            </pre>
          </div>
          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Need a test image?
            </h3>
            <p>
              Download a face sample from{" "}
              <Link
                href="https://github.com/intel-isl/MiVO-CR/releases/download/v1.0/sample-headset.jpg"
                className="font-medium text-indigo-500 hover:underline"
              >
                this open dataset image
              </Link>{" "}
              and run PoseSnap to see the angular estimation in action.
            </p>
            <p>
              For batch jobs, loop through images and append{" "}
              <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">--json</code>{" "}
              to parse results downstream.
            </p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white px-6 py-4 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          <p>
            Built with Next.js, MediaPipe, and OpenCV. Ship-ready for Vercel
            deployment.
          </p>
          <Link
            href="https://github.com/google/mediapipe"
            className="font-medium text-indigo-500 hover:underline"
          >
            MediaPipe docs
          </Link>
        </footer>
      </main>
    </div>
  );
}
