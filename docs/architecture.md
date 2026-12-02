# IdeasGlow Studio — Architecture & Integration Guide

This repository is an isolated, read-only frontend preview with zero external network dependencies. To connect your own backend service, implement the following contracts and update the Content Security Policy in `index.html`.

## 1. API Response Envelope

```json
{
  "code": 0,
  "data": {},
  "msg": "ok"
}
```

## 2. Core Endpoints

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/v1/auth/session` | `GET` | Current authenticated user & workspace quota |
| `/api/v1/projects` | `GET`, `POST` | List or create drama / commercial projects |
| `/api/v1/projects/:id/units` | `GET`, `POST` | Manage episodes / story units |
| `/api/v1/canvases/:id` | `GET`, `PUT` | Load or save infinite canvas graph JSON |
| `/api/v1/assets/presign-upload` | `POST` | Issue direct-to-object-storage upload URLs |
| `/api/v1/tasks` | `POST` | Submit async image/video generation jobs |
| `/api/v1/tasks/stream` | `GET (SSE)` | Stream live job progress back to canvas nodes |

## 3. Browser-Side Local Media Runtime (Optional Extensions)

IdeasGlow Studio is designed to pair cleanly with client-side WebAssembly workers:
- **Video Assembly**: `@ffmpeg/ffmpeg` (lazy-loaded worker) for concatenating generated clips and encoding 3D previs PNG sequences into MP4.
- **Face Region Detection**: `@mediapipe/tasks-vision` in a dedicated Web Worker for character reference cropping.
- **Depth Map Estimation**: `@huggingface/transformers` (`depth-anything-v2-small`, q8 ONNX WASM) with self-hosted weights for video depth extraction.

Keep all model provider API keys strictly server-side and enable CORS headers on your media bucket before enabling browser-side WASM media processing.
