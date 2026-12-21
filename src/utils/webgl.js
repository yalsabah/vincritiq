// Detects whether the browser can create a WebGL context. Some browsers
// (hardware acceleration off, GPU blocklisted, strict privacy shields) report
// "Could not create a WebGL context", and THREE.WebGLRenderer throws instead
// of degrading, which crashes the whole app. The result is cached: probing
// creates a context, and browsers cap how many can be live at once.
let cached = null;

export function isWebGLAvailable() {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cached = !!gl;
    // Release the probe context right away.
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}
