import { useEffect, useRef } from 'react';

const vertexShader = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

// Ripples only the sea in the photo: below the horizon, above the shoreline.
const fragmentShader = `
precision highp float;
varying vec2 uv;
uniform sampler2D photo;
uniform float time;
const float horizon = 0.53;

float shoreline(float x) {
  float y = mix(1.02, 0.93, smoothstep(0.0, 0.34, x));
  y = mix(y, 0.875, smoothstep(0.34, 0.56, x));
  y = mix(y, 0.81, smoothstep(0.56, 0.76, x));
  return mix(y, 0.72, smoothstep(0.76, 1.0, x));
}

void main() {
  float shore = shoreline(uv.x);
  float near = clamp((uv.y - horizon) / (1.0 - horizon), 0.0, 1.0);
  float sea = smoothstep(horizon, horizon + 0.03, uv.y)
    * (1.0 - smoothstep(shore - 0.07, shore - 0.01, uv.y));
  if (sea <= 0.0) { gl_FragColor = vec4(0.0); return; }

  // Waves look smaller and closer together towards the horizon.
  float depth = 1.0 / (near + 0.09);
  float swell = sin(depth * 9.0 + time * 1.1 + sin(uv.x * 7.0 + time * 0.3) * 1.4);
  float chop = sin(depth * 23.0 - uv.x * 26.0 + time * 1.9)
    * sin(uv.x * 41.0 + depth * 5.0 - time * 0.8);
  vec2 shift = vec2(chop * 0.0045 + swell * 0.002, swell * 0.006 + chop * 0.003)
    * (0.2 + near * 1.5);
  vec3 color = texture2D(photo, uv + shift * sea).rgb;

  // Sunlight glints on water that is already bright in the photo.
  float bright = smoothstep(0.45, 0.8, dot(color, vec3(0.3, 0.59, 0.11)));
  float glint = pow(max(0.0, chop * swell), 3.0) * bright;
  color += vec3(1.0, 0.85, 0.6) * glint * 0.28;
  gl_FragColor = vec4(color * sea, sea);
}`;

function startWater(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { powerPreference: 'low-power' });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // The same shape as the photo, so both are cropped alike by object-cover.
  const scale = Math.min(1, 1400 / image.naturalWidth);
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  gl.viewport(0, 0, canvas.width, canvas.height);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

  const time = gl.getUniformLocation(program, 'time');
  return (seconds: number) => {
    gl.uniform1f(time, seconds);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

/** Moves the sea in the hero photo. Draws nothing if WebGL is unavailable. */
export default function HeroWater({
  photo,
  playing,
  className,
}: {
  photo: React.RefObject<HTMLImageElement | null>;
  playing: boolean;
  className: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<ReturnType<typeof startWater>>(null);
  const secondsRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = photo.current;
    if (!playing || !canvas || !image) return;

    let frame = 0;
    let last = 0;
    let visible = false;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // About 30 frames a second is smooth enough and easier on batteries.
      if (now - last < 32) return;
      secondsRef.current += Math.min(now - last, 100) / 1000;
      last = now;
      drawRef.current?.(secondsRef.current);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && image.complete && image.naturalWidth) {
        drawRef.current ??= startWater(canvas, image);
        if (drawRef.current) frame = requestAnimationFrame(tick);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    image.addEventListener('load', update);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      image.removeEventListener('load', update);
    };
  }, [photo, playing]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
