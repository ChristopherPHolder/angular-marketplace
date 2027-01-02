import { CORNERS, WATER } from './water-shader';

/** What there is in a photo of the sea. Shares of it, from its top left corner. */
export interface Seascape {
  /** What stays in view where the photo is cut off. */
  readonly focus: readonly [number, number];
  readonly horizon: number;
  /** A boat that rocks: where it is, its waterline, and half its width. */
  readonly boat?: readonly [number, number, number];
}

/** Sharper than this, nobody sees a difference in moving water. */
const SHARPEST = 1.5;
const MOST_PIXELS = 1_500_000;
/** Milliseconds. What takes longer is too much for the phone. */
const LATE = 24;
const LATE_AT_HALF = 42;
const PATIENCE = 24;
const LEAST_SCALE = 0.6;
/** Seconds until the sea is fully awake. */
const WAKES_IN = 2.5;
const RINGS = 5;
const BETWEEN_RINGS = 110;
const GONE = 9;

/**
 * Draws the photo on the canvas with the sea in it moving, as long as it can be
 * seen. A phone that can't keep up gets fewer pixels, then half the pictures.
 * Gives back nothing where the browser can't do it: the photo is there anyway.
 */
export function startWater(
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  { focus, horizon, boat }: Seascape,
) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  const view = canvas.ownerDocument.defaultView;
  const program = gl && programOf(gl);
  if (!gl || !program || !view) return undefined;

  const places = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!places.has(name))
      places.set(name, gl.getUniformLocation(program, name));
    return places.get(name) ?? null;
  };
  drawOnWholeCanvas(gl, program);
  usePhoto(gl, photo);
  gl.uniform2f(at('photoSize'), photo.naturalWidth, photo.naturalHeight);
  gl.uniform2f(at('focus'), ...focus);
  gl.uniform1f(at('horizon'), horizon);
  gl.uniform3f(at('boat'), ...(boat ?? ([0, 0, 0] as const)));
  gl.uniform3f(at('deep'), ...colorOf(view.getComputedStyle(canvas).color));

  const rings = Array.from({ length: RINGS }, () => [0, 0, GONE]);
  let nextRing = 0;
  let lastRing = 0;
  let depth = 0;
  let scale = 1;
  let isHalf = false;
  let frames = 0;
  let late = 0;
  let started = 0;
  let last = 0;
  let request = 0;

  const fit = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const density =
      scale *
      Math.min(
        view.devicePixelRatio,
        SHARPEST,
        Math.sqrt(MOST_PIXELS / (clientWidth * clientHeight)),
      );
    canvas.width = clientWidth * density;
    canvas.height = clientHeight * density;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at('canvasSize'), canvas.width, canvas.height);
  };

  const takeItEasy = (took: number) => {
    late =
      took > (isHalf ? LATE_AT_HALF : LATE)
        ? late + 1
        : Math.max(0, late - 0.5);
    if (late <= PATIENCE) return;
    late = 0;
    if (scale > LEAST_SCALE) {
      scale *= 0.8;
      fit();
    } else {
      isHalf = true;
    }
  };

  const draw = (now: number) => {
    request = view.requestAnimationFrame(draw);
    frames++;
    if (isHalf && frames % 2) return;
    started ||= now;
    const took = Math.min(now - (last || now), 100);
    last = now;
    takeItEasy(took);
    for (const ring of rings) ring[2] += took / 1000;
    const time = (now - started) / 1000;
    const awake = Math.min(1, time / WAKES_IN);
    gl.uniform1f(at('time'), time + 20);
    gl.uniform1f(at('calm'), awake * awake * (3 - 2 * awake));
    gl.uniform1f(at('depth'), depth);
    gl.uniform1f(at('zoom'), 1 + depth * 0.12);
    gl.uniform3fv(at('rings'), rings.flat());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const play = (isSeen: boolean) => {
    view.cancelAnimationFrame(request);
    last = 0;
    if (isSeen) request = view.requestAnimationFrame(draw);
  };
  // The browser itself draws nothing in a tab nobody looks at.
  const seen = new IntersectionObserver((entries) =>
    play(entries[entries.length - 1].isIntersecting),
  );
  const resized = new ResizeObserver(fit);
  fit();
  seen.observe(canvas);
  resized.observe(canvas);

  return {
    /** From 0, at the surface, to 1, where no light gets to. */
    dive: (to: number) => {
      depth = to;
    },
    /** Somebody touches the canvas: both from 0 to 1. */
    touch: (x: number, y: number) => {
      const now = view.performance.now();
      if (now - lastRing < BETWEEN_RINGS) return;
      const canvasRatio = canvas.clientWidth / canvas.clientHeight;
      const ratio = photo.naturalWidth / photo.naturalHeight;
      const part =
        canvasRatio > ratio
          ? [1, ratio / canvasRatio]
          : [canvasRatio / ratio, 1];
      const inPhoto = [x, y].map(
        (place, axis) => place * part[axis] + (1 - part[axis]) * focus[axis],
      );
      if (inPhoto[1] < horizon + 0.05) return;
      lastRing = now;
      rings[nextRing++ % RINGS] = [...inPhoto, 0];
    },
    stop: () => {
      play(false);
      seen.disconnect();
      resized.disconnect();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

export type LivingWater = NonNullable<ReturnType<typeof startWater>>;

function programOf(gl: WebGLRenderingContext): WebGLProgram | undefined {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, CORNERS],
    [gl.FRAGMENT_SHADER, WATER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return undefined;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
  gl.useProgram(program);
  return program;
}

/** One triangle that is larger than the canvas. */
function drawOnWholeCanvas(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
): void {
  const corner = gl.getAttribLocation(program, 'corner');
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
}

function usePhoto(gl: WebGLRenderingContext, photo: HTMLImageElement): void {
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
  for (const [name, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
}

/** `rgb(8, 20, 56)` in shares of 1. */
function colorOf(computed: string): [number, number, number] {
  const [red = 0, green = 0, blue = 0] = (computed.match(/[\d.]+/g) ?? []).map(
    (part) => Number(part) / 255,
  );
  return [red, green, blue];
}
