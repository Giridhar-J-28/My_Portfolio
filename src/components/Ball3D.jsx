import { useEffect, useRef, useState } from 'react';
import { motionAllowed } from '../hooks/useScrollProgress';
import Football from './Football';

// Panel centres of a truncated icosahedron: 12 pentagons (icosahedron vertices) then 20 hexagons (dodecahedron vertices).
const PHI = (1 + Math.sqrt(5)) / 2;
const cyc = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]];
// every sign combination of the non-zero components
const signs = (v) => v.reduce((acc, x, i) => (x ? acc.flatMap((p) => [p, p.map((y, j) => (j === i ? -y : y))]) : acc), [v]);
const PENTA = cyc([0, 1, PHI]).flatMap(signs);
const HEXA = [...signs([1, 1, 1]), ...cyc([1 / PHI, 0, PHI]).flatMap(signs)];
const DIRS = [...PENTA, ...HEXA].map(([x, y, z]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; });
console.assert(PENTA.length === 12 && HEXA.length === 20, 'football needs 12 + 20 panels');

const vertex = /* glsl */ `
  varying vec3 vObj; varying vec3 vN; varying vec3 vView;
  void main() {
    vObj = position;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;

const fragment = /* glsl */ `
  uniform vec3 uDirs[32];
  uniform vec3 uSky; uniform vec3 uGold;
  varying vec3 vObj; varying vec3 vN; varying vec3 vView;
  void main() {
    vec3 p = normalize(vObj);
    float d1 = -2.0, d2 = -2.0; int id = 0;
    for (int i = 0; i < 32; i++) {
      // pentagons sit a little smaller than hexagons on a real ball
      float d = dot(p, uDirs[i]) - (i < 12 ? 0.012 : 0.0);
      if (d > d1) { d2 = d1; d1 = d; id = i; } else if (d > d2) { d2 = d; }
    }
    float edge = d1 - d2;
    float seam = smoothstep(0.004, 0.011, edge);
    float puff = mix(0.78, 1.0, smoothstep(0.0, 0.06, edge)); // panels bulge, seams sink
    vec3 base = id < 12 ? vec3(0.035, 0.06, 0.13) : vec3(0.95, 0.96, 0.98);
    vec3 col = mix(vec3(0.02, 0.03, 0.06), base, seam) * puff;

    vec3 n = normalize(vN);
    vec3 key = normalize(vec3(-0.5, 0.8, 0.6));
    float lambert = max(dot(n, key), 0.0);
    float spec = pow(max(dot(reflect(-key, n), vView), 0.0), 40.0) * seam;
    float rim = pow(1.0 - max(dot(n, vView), 0.0), 2.5);
    vec3 lit = col * (0.22 + 0.85 * lambert) + spec * 0.35 + rim * uSky * 0.9;
    lit += uGold * 0.12 * max(dot(n, normalize(vec3(0.7, -0.6, 0.4))), 0.0); // warm floodlight from below
    gl_FragColor = vec4(lit, 1.0);
  }`;

// The hero ball: real WebGL, drag to spin it, it rolls as the page scrolls. Falls back to the flat SVG ball.
export default function Ball3D({ className = '' }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    let stop = () => {};
    let cancelled = false;

    import('three').then((THREE) => {
      if (cancelled) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        setFailed(true);
        return;
      }
      const moving = motionAllowed();
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
      camera.position.z = 4.6;
      const geo = new THREE.SphereGeometry(1, 128, 96);
      const mat = new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          uDirs: { value: DIRS.map((d) => new THREE.Vector3(...d)) },
          uSky: { value: new THREE.Color('#74acdf') },
          uGold: { value: new THREE.Color('#f2c14e') },
        },
      });
      const ball = new THREE.Mesh(geo, mat);
      ball.rotation.set(0.4, -0.6, 0.1);
      scene.add(ball);

      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(() => { resize(); if (!moving) draw(); });
      ro.observe(canvas);

      // spin velocity (radians a frame) around world X and Y; drag sets it, friction eases it to the idle spin
      const vel = { x: 0, y: 0 };
      const idle = moving ? 0.004 : 0;
      let drag = null, lastScroll = window.scrollY, visible = true, raf = 0;
      const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);

      const draw = () => renderer.render(scene, camera);
      const frame = (t) => {
        raf = 0;
        if (moving) {
          const dy = window.scrollY - lastScroll;
          lastScroll = window.scrollY;
          vel.x += dy * 0.0009; // the ball rolls forward as you scroll down
          ball.position.y = Math.sin(t / 900) * 0.05;
        }
        if (!drag) {
          vel.x *= 0.95;
          vel.y = vel.y * 0.95 + idle * 0.05;
        }
        ball.rotateOnWorldAxis(Y, vel.y);
        ball.rotateOnWorldAxis(X, vel.x);
        draw();
        if (visible && (moving || drag || Math.abs(vel.x) + Math.abs(vel.y) > 1e-4)) raf = requestAnimationFrame(frame);
      };
      const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };

      const down = (e) => {
        drag = { x: e.clientX, y: e.clientY };
        canvas.setPointerCapture(e.pointerId);
        canvas.classList.add('is-dragging');
        kick();
      };
      const move = (e) => {
        if (!drag) return;
        vel.y = (e.clientX - drag.x) * 0.008;
        vel.x = (e.clientY - drag.y) * 0.008;
        drag = { x: e.clientX, y: e.clientY };
      };
      const up = () => { drag = null; canvas.classList.remove('is-dragging'); };
      canvas.addEventListener('pointerdown', down);
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
      // a 'kick' event on the canvas (the footer keepy-uppy) sends the ball into a fast backspin
      const onKick = () => { vel.x -= 0.22; vel.y += (Math.random() - 0.5) * 0.12; kick(); };
      canvas.addEventListener('kick', onKick);

      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
      io.observe(canvas);
      resize();
      draw();
      kick();

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        canvas.removeEventListener('pointerdown', down);
        canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up);
        canvas.removeEventListener('pointercancel', up);
        canvas.removeEventListener('kick', onKick);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }).catch(() => setFailed(true));

    return () => { cancelled = true; stop(); };
  }, []);

  if (failed) return <Football className={`ball3d-fallback ${className}`} />;
  return <canvas ref={ref} className={`ball3d ${className}`} aria-hidden="true" />;
}
