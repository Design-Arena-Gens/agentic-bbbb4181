# PoseSnap

PoseSnap is a fast head-pose estimation toolkit that packages a Python command-line utility alongside a marketing microsite ready for Vercel. Feed an image containing a face and receive yaw, pitch, and roll angles in milliseconds.

## Monorepo layout

```
.
├── cli/                 # Python CLI source
│   ├── pose_cli.py
│   └── requirements.txt
└── webapp/              # Next.js 14+ site (App Router)
    ├── src/app/page.tsx
    └── ...
```

## CLI usage

```
python -m venv .venv
source .venv/bin/activate
pip install -r cli/requirements.txt
python cli/pose_cli.py path/to/image.jpg
```

Add `--json` to the command to emit structured output that can be piped into downstream tooling.

## Local web preview

```
cd webapp
npm install
npm run dev
```

Open http://localhost:3000 to view the PoseSnap landing page.

## Build & deploy

```
cd webapp
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-bbbb4181
```

After deployment completes, verify with:

```
curl https://agentic-bbbb4181.vercel.app
```
