# Setup and operation

Follow the commands in the README. Use Python 3.11 or 3.12 because the machine learning dependencies may not yet support newer versions.

## Source and index

The PDF must be named exactly `Problem 1 KLH_Document.pdf` and placed in `backend/data`. Run `python -m app.ingestion.ingest --rebuild` from backend after replacing the PDF or changing the embedding model. The API rejects a stale index. Older index generations remain in storage for inspection and can be removed when the server is stopped.

## Configuration

Copy `.env.example` to `.env` in backend. Set the provider URL, model and key. Retrieval candidate count, top K, model names and reranking cutoff can be adjusted there. The model downloads require network access on first use. The default configuration is intended for local development.

## Troubleshooting

The health endpoint at `/api/health` reports source and index readiness. A missing provider configuration prevents answer generation. If extraction fails, inspect the backend logs and verify the original PDF opens in a PDF viewer. Scanned pages may require OCR and manual review.


## Hosted deployment

Use render.yaml to deploy the FastAPI backend on Render with a persistent disk. Set FRONTEND_ORIGIN to the deployed Vercel site origin. Set PDF_PATH and STORAGE_PATH to locations on the mounted disk as defined in the Blueprint.

In Vercel, set VERICITE_BACKEND_URL and VITE_BACKEND_URL to the Render service URL, then redeploy. VITE_BACKEND_URL is used only for direct PDF uploads so large files do not pass through Vercel's function proxy. Other API requests use the same-origin proxy.

The original KLH Y25 academic regulations PDF must be uploaded from the Source Library after deployment. Build the index there. The ingestion route runs in a background thread and exposes progress at /api/ingest/status.
