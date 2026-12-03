const isDevelopment = process.env.NODE_ENV === "development";

const WS_URL =
  process.env.NEXT_PUBLIC_WS_BACKEND_URL ??
  (isDevelopment
    ? "ws://localhost:8080"
    : "wss://ws.sketchdraw.app");

const HTTP_BACKEND_URL =
  process.env.NEXT_PUBLIC_HTTP_BACKEND_URL ??
  (isDevelopment
    ? "http://localhost:8000"
    : "https://sketchdraw.app");

export { WS_URL, HTTP_BACKEND_URL };