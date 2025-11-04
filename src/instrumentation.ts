// instrumentation.ts — OpenTelemetry setup hook.
// Next.js calls this once during boot. Use this to initialize tracing/logging.

export async function register() {
  // Lightweight example: log startup so you can verify the hook runs.
  if (process.env.NODE_ENV !== "production") {
    console.log("[instrumentation] OpenTelemetry initialized");
  }

  // Real apps: initialize your OTLP exporter, set up resource/service names,
  // or instrument DB clients here.
}
