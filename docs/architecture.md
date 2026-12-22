# Architecture

Docling extracts headings, text and tables. PyMuPDF checks each page for a printed footer number and supports normalized source coordinates. Tables remain intact. Prose is split into overlapping windows of up to 400 words. The actual token count varies. A versioned index is published only after the vector index succeeds.

A question is decomposed when it appears complex. Each part is retrieved using Chroma vector search and BM25. Reciprocal rank fusion combines candidates before cross encoder reranking. The language model selects contiguous excerpts. The backend rejects excerpts that do not match the retrieved chunk and constructs citation metadata from the index.

FastAPI serves the original PDF and structured responses. React PDF renders the selected page and highlights available source boxes. The simulator extracts a cited threshold separately from chat. The evaluation runner persists measured results in storage.


## Hosted deployment

The Vite frontend runs on Vercel. A Node function proxies API requests to a Render FastAPI service. The backend uses a persistent Render disk for the source PDF, Chroma vector index, and chunk metadata. Browser PDF uploads go directly to the backend to avoid the Vercel function request body limit. Ingestion runs asynchronously because scanned regulations take several minutes to process.
