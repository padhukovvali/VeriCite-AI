# VeriCite AI

An evidence-first academic regulations assistant for GENesis AI 1.0. The only knowledge source is the original KLH Y25 B.Tech AI and Data Science PDF.

## Source required

Place the original file at `backend/data/Problem 1 KLH_Document.pdf`. It was not supplied during development. No regulations or benchmark results are bundled.

## Quick start on macOS

Use Python 3.11 or 3.12 and Node.js 20 or 22. From the project directory run the following commands in zsh.

```zsh
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
cp .env.example .env
```

Edit `.env` and set `LLM_BASE_URL` to your OpenAI compatible API base URL including its version path, `LLM_MODEL` to the model name and `LLM_API_KEY` to its key. Keep the key on the backend. The provider must support JSON object responses.

After placing the PDF, build the index and start the API.

```zsh
python -m app.ingestion.ingest --rebuild
python -m uvicorn main:app --reload --port 8000
```

In a second terminal, from the project directory run the following commands.

```zsh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The first ingestion downloads model weights and may take time and significant disk space. The cross encoder downloads on first use. The About page can rebuild the index and open the evaluation dashboard.

## Checks

From the backend directory with the virtual environment active run `python -m pytest -q`. From the frontend directory run `npm run build`. Use About → Evaluation → Run benchmark after configuring the source and provider.

## Scope and limitations

Answers consist of excerpts selected by the language model and checked against retrieved source text. Matching text validates provenance, not whether the excerpt fully answers the question. Review the cited page for context and exceptions. Printed page numbers are reported only when a single standalone number is detected in the bottom margin. Check page mappings against the original after ingestion. The default reranking cutoff is provisional and needs calibration on the source document.

The attendance simulator compares a source extracted general threshold only. Exceptions require reading the cited rule. The benchmark reports citation metadata checks and latency. Retrieval relevance needs human labels before precision or recall can be reported.

See `docs/setup.md`, `docs/architecture.md` and `docs/evaluation.md` for details.



## Deploy the frontend and backend

Vercel hosts the React frontend. The FastAPI service needs a persistent disk for the uploaded PDF and Chroma index. Its dependencies also exceed Vercel's Python function bundle limit, so deploy the API as the Render web service described in render.yaml.

1. In Render, create a new Blueprint and select this GitHub repository. Render reads render.yaml. The API needs a paid web service because persistent disks are not available on free services.
2. Set FRONTEND_ORIGIN to https://vericite-ai-phi.vercel.app. Leave the LLM values empty to use local source excerpts, or configure your provider in Render. The app never sends PDF text to the LLM unless provider credentials are configured.
3. Deploy the service and copy its HTTPS URL.
4. In Vercel Project Settings → Environment Variables, set VERICITE_BACKEND_URL to the Render HTTPS URL. Also set VITE_BACKEND_URL to that same URL. The first variable connects API calls through the Vercel proxy. The second sends PDF uploads directly to Render because Vercel function requests have a default 4.5 MB body limit.
5. Redeploy the Vercel frontend.
6. Open Source Library, upload the original KLH Y25 B.Tech AI and Data Science academic regulations PDF, then build the index. Indexing runs as a background job and the page polls its status.

The PDF currently in the local Desktop project was identified as a KLAZIZ course handout. Replace it with the original academic regulations before building the production index. The repository excludes PDFs, environment secrets, and generated indexes.

After deployment, check https://YOUR-RENDER-URL/api/health. The response reports whether the PDF and index are available.
