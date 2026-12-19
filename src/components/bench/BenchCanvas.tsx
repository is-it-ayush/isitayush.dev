import { useEffect, useRef, useState } from 'react';
import { CHANNEL_COLORS, SPOT_PALETTE, type Pigment } from '@src/lib/pigments';
import { SIG_A, SIG_B, SIG_C, d as decode } from '@src/lib/signals';
import {
  JUNE_PHOTOS,
  readJunePets,
  writeJunePets,
} from '@src/components/fragments/JuneSheet';

const T7 = [
  101, 125, 105, 127, 109, 99, 127, 105, 96, 12, 154, 14, 125, 117, 121, 100,
  98, 108, 96, 108, 117, 10, 103, 99, 110, 101,
];

type BenchMode = 'automata' | 'bench' | 'june' | 'magnetic' | 'rlc';

const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const MODES: {
  id: BenchMode;
  label: string;
  pigment: Pigment;
  hint: string;
}[] = [
  {
    id: 'bench',
    label: 'chakra+bode',
    pigment: 'crimson',
    hint: 'CLICK PULSE · MOVE TUNE',
  },
  {
    id: 'automata',
    label: 'automata',
    pigment: 'sage',
    hint: 'CLICK / DRAG SEED · DBL-CLICK RESET',
  },
  {
    id: 'magnetic',
    label: 'magnetic',
    pigment: 'cobalt',
    hint: 'CLICK ADD ⊕/⊙ · DBL-CLICK RESET',
  },
  {
    id: 'rlc',
    label: 'rlc',
    pigment: 'sulfur',
    hint: 'DRAG ⇄ ζ · ⇅ f₀',
  },
];

const GW = 76;
const GH = 60;

interface Wire {
  x: number;
  y: number;
  i: number;
}

function rlcStep(t: number, z: number): number {
  if (z < 0.999) {
    const wd = Math.sqrt(1 - z * z);
    return (
      1 - Math.exp(-z * t) * (Math.cos(wd * t) + (z / wd) * Math.sin(wd * t))
    );
  }
  if (z > 1.001) {
    const s = Math.sqrt(z * z - 1);
    const r1 = -z + s;
    const r2 = -z - s;
    return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
  }
  return 1 - Math.exp(-t) * (1 + t);
}

function initGol(
  gol: Float32Array,
  trail: Float32Array,
): { popHist: number[]; birthHist: number[]; deathHist: number[] } {
  for (let i = 0; i < gol.length; i++) {
    const v = Math.random() < 0.26 ? 1 : 0;
    gol[i] = v;
    trail[i] = v;
  }
  const gliders: [number, number][] = [
    [8, 10],
    [26, 22],
    [52, 16],
  ];
  const pat: [number, number][] = [
    [1, 0],
    [2, 1],
    [0, 2],
    [1, 2],
    [2, 2],
  ];
  for (const [gx, gy] of gliders) {
    for (const [dx, dy] of pat) {
      const idx = ((gy + dy) % GH) * GW + ((gx + dx) % GW);
      gol[idx] = 1;
      trail[idx] = 1;
    }
  }
  return {
    popHist: new Array<number>(60).fill(0.24),
    birthHist: new Array<number>(60).fill(0.06),
    deathHist: new Array<number>(60).fill(0.06),
  };
}

interface BenchCanvasProps {
  nativeName: string;
  pigment: Pigment;
  onSelectModePigment: (pigment: Pigment) => void;
}

export function BenchCanvas({
  nativeName,
  pigment,
  onSelectModePigment,
}: BenchCanvasProps) {
  const [mode, setMode] = useState<BenchMode>('bench');
  const [golRate, setGolRate] = useState(60);
  const plateRef = useRef<HTMLDivElement>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const teleRef = useRef<HTMLSpanElement>(null);

  const modeRef = useRef<BenchMode>('bench');
  const pigmentRef = useRef<Pigment>(pigment);
  const renderOnceRef = useRef<((ts: number) => void) | null>(null);

  const simRef = useRef({
    px: 0.44,
    py: 0.4,
    pulse: 0,
    surge: 0,
    surgePhi: 0,
    drag: false,
    zeta: 0.28,
    f0: 1.6,
    juneIdx: 0,
    petX: 0.52,
    petY: 0.5,
    pets: 0,
    wires: [
      { x: 0.35, y: 0.46, i: 1 },
      { x: 0.65, y: 0.52, i: -1 },
    ] as Wire[],
    gol: new Float32Array(GW * GH),
    golNext: new Float32Array(GW * GH),
    trail: new Float32Array(GW * GH),
    popHist: new Array<number>(60).fill(0.24),
    birthHist: new Array<number>(60).fill(0.06),
    deathHist: new Array<number>(60).fill(0.06),
    gen: 0,
    golRate: 60,
    lastGolTs: 0,
    frame: 0,
    initialized: false,
  });

  useEffect(() => {
    simRef.current.golRate = golRate;
    simRef.current.lastGolTs = 0;
  }, [golRate]);

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'automata') {
      simRef.current.lastGolTs = 0;
    }
    renderOnceRef.current?.(performance.now());
  }, [mode]);

  useEffect(() => {
    pigmentRef.current = pigment;
    renderOnceRef.current?.(performance.now());
  }, [pigment]);

  useEffect(() => {
    const onJuneMode = () => {
      simRef.current.pets = readJunePets();
      simRef.current.pulse = 1.0;
      setMode('june');
      onSelectModePigment('sage');
    };
    const onJunePet = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      if (typeof detail === 'number') simRef.current.pets = detail;
      simRef.current.pulse = 1.0;
    };
    const onSigC = () => {
      simRef.current.surge = 1.0;
      simRef.current.pulse = 1.0;
      setMode('bench');
      onSelectModePigment('crimson');
    };

    window.addEventListener(SIG_A, onJuneMode);
    window.addEventListener(SIG_B, onJunePet);
    window.addEventListener(SIG_C, onSigC);
    return () => {
      window.removeEventListener(SIG_A, onJuneMode);
      window.removeEventListener(SIG_B, onJunePet);
      window.removeEventListener(SIG_C, onSigC);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- listeners stay bound
  }, []);

  useEffect(() => {
    const plate = plateRef.current;
    const baseCanvas = baseCanvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!plate || !baseCanvas || !overlayCanvas) return;

    const baseCtx = baseCanvas.getContext('2d');
    const overlayCtx = overlayCanvas.getContext('2d');
    if (!baseCtx || !overlayCtx) return;

    const sim = simRef.current;
    if (!sim.initialized) {
      const hists = initGol(sim.gol, sim.trail);
      sim.popHist = hists.popHist;
      sim.birthHist = hists.birthHist;
      sim.deathHist = hists.deathHist;
      sim.initialized = true;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const resize = () => {
      const rect = plate.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const baseW = 360;
      const baseH = Math.max(
        120,
        Math.round(baseW * (rect.height / rect.width)),
      );
      if (baseCanvas.width !== baseW || baseCanvas.height !== baseH) {
        baseCanvas.width = baseW;
        baseCanvas.height = baseH;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const ovW = Math.round(rect.width * dpr);
      const ovH = Math.round(rect.height * dpr);
      if (overlayCanvas.width !== ovW || overlayCanvas.height !== ovH) {
        overlayCanvas.width = ovW;
        overlayCanvas.height = ovH;
        overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const stepGol = () => {
      let alive = 0;
      let births = 0;
      let deaths = 0;
      for (let y = 0; y < GH; y++) {
        for (let x = 0; x < GW; x++) {
          let n = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx || dy) {
                n += sim.gol[((y + dy + GH) % GH) * GW + ((x + dx + GW) % GW)];
              }
            }
          }
          const idx = y * GW + x;
          const cur = sim.gol[idx];
          const nxt = cur ? (n === 2 || n === 3 ? 1 : 0) : n === 3 ? 1 : 0;
          if (nxt) alive++;
          if (!cur && nxt) births++;
          else if (cur && !nxt) deaths++;
          sim.golNext[idx] = nxt;
          sim.trail[idx] = nxt ? 1 : sim.trail[idx] * 0.86;
        }
      }
      const tmp = sim.gol;
      sim.gol = sim.golNext;
      sim.golNext = tmp;
      sim.gen++;
      const total = GW * GH;
      sim.popHist.push(alive / total);
      sim.birthHist.push(births / total);
      sim.deathHist.push(deaths / total);
      if (sim.popHist.length > 60) sim.popHist.shift();
      if (sim.birthHist.length > 60) sim.birthHist.shift();
      if (sim.deathHist.length > 60) sim.deathHist.shift();
    };

    let cachedImg: ImageData | null = null;
    let zbuf = new Float32Array(0);
    let lbuf = new Float32Array(0);

    // Lazily loaded June photos for 1-bit Bayer purr mode (zero initial load cost)
    const juneImgs: (HTMLImageElement | null)[] = [null, null];
    const juneLoaded = [false, false];
    let juneSampleCanvas: HTMLCanvasElement | null = null;
    let juneSampleCtx: CanvasRenderingContext2D | null = null;

    const ensureJunePhoto = (idx: number) => {
      if (juneImgs[idx]) return juneImgs[idx];
      const img = new window.Image();
      img.decoding = 'async';
      img.src = JUNE_PHOTOS[idx].src;
      img.onload = () => {
        juneLoaded[idx] = true;
        if (modeRef.current === 'june') drawFrame(performance.now());
      };
      juneImgs[idx] = img;
      return img;
    };

    const drawFrame = (ts: number) => {
      const w = baseCanvas.width;
      const h = baseCanvas.height;
      const ow = plate.clientWidth;
      const oh = plate.clientHeight;
      if (w <= 0 || h <= 0 || ow <= 0 || oh <= 0) return;

      sim.frame++;
      const sec = reducedMotion ? 0 : ts * 0.001;
      const isDark = document.documentElement.classList.contains('dark');
      const bg: [number, number, number] = isDark ? [8, 8, 8] : [248, 248, 246];
      const fg: [number, number, number] = isDark
        ? [244, 244, 241]
        : [13, 13, 13];
      const ch = CHANNEL_COLORS[isDark ? 'dark' : 'light'];
      const spotText =
        SPOT_PALETTE[pigmentRef.current][isDark ? 'dark' : 'light'].text;
      const boxBg = isDark
        ? 'rgba(8, 8, 8, 0.72)'
        : 'rgba(248, 248, 246, 0.78)';
      const gridCol = isDark
        ? 'rgba(244, 244, 241, 0.14)'
        : 'rgba(13, 13, 13, 0.12)';
      const borderCol = isDark
        ? 'rgba(244, 244, 241, 0.28)'
        : 'rgba(13, 13, 13, 0.28)';

      if (!cachedImg || cachedImg.width !== w || cachedImg.height !== h) {
        cachedImg = baseCtx.createImageData(w, h);
        zbuf = new Float32Array(w * h);
        lbuf = new Float32Array(w * h);
      }
      const d = cachedImg.data;
      overlayCtx.clearRect(0, 0, ow, oh);

      const activeMode = modeRef.current;

      if (activeMode === 'bench') {
        sim.pulse *= 0.94;
        if (sim.surge > 0.01) {
          sim.surgePhi += sim.surge * 0.28;
          sim.surge *= 0.975;
        } else {
          sim.surge = 0;
        }
        zbuf.fill(-1e9);
        lbuf.fill(-1);
        const cx = w * 0.56;
        const cy = h * 0.48;
        const R = Math.min(w, h) * 0.3;
        const rimR = R * 0.105;
        const ax = 0.55 + (sim.py - 0.5) * 0.85;
        const ay = (sim.px - 0.5) * 0.95;
        const spin = sec * 0.42 + sim.pulse * 0.6 + sim.surgePhi;
        const cax = Math.cos(ax);
        const sax = Math.sin(ax);
        const cay = Math.cos(ay);
        const say = Math.sin(ay);
        const csp = Math.cos(spin);
        const ssp = Math.sin(spin);

        const splat = (
          lx: number,
          ly: number,
          lz: number,
          lnx: number,
          lny: number,
          lnz: number,
          boost: number,
        ) => {
          // Rotate in wheel plane (XY) by spin, then tilt X and yaw Y
          const rx = lx * csp - ly * ssp;
          const ry = lx * ssp + ly * csp;
          const rnx = lnx * csp - lny * ssp;
          const rny = lnx * ssp + lny * csp;

          const y1 = ry * cax - lz * sax;
          const z1 = ry * sax + lz * cax;
          const x2 = rx * cay + z1 * say;
          const z2 = -rx * say + z1 * cay;

          const ny1 = rny * cax - lnz * sax;
          const nz1 = rny * sax + lnz * cax;
          const nx2 = rnx * cay + nz1 * say;
          const nz2 = -rnx * say + nz1 * cay;

          const px = Math.round(cx + x2);
          const py = Math.round(cy + y1);
          const diff = Math.max(0, nx2 * 0.38 + ny1 * -0.58 + nz2 * 0.72);
          const spec =
            Math.pow(Math.max(0, nz2 * 0.82 + ny1 * -0.32), 6) * 0.48;
          const lum = Math.min(
            1,
            (0.1 + diff * 0.85 + spec) * boost + sim.pulse * 0.22,
          );
          for (let oy = 0; oy < 2; oy++) {
            const yy = py + oy;
            if (yy < 0 || yy >= h) continue;
            for (let ox = 0; ox < 2; ox++) {
              const xx = px + ox;
              if (xx < 0 || xx >= w) continue;
              const idx = yy * w + xx;
              if (z2 > zbuf[idx]) {
                zbuf[idx] = z2;
                lbuf[idx] = lum;
              }
            }
          }
        };

        // 1. Outer beveled wheel rim with subtle circumferential flute shading
        const Nu = 128;
        const Nv = 16;
        for (let i = 0; i < Nu; i++) {
          const u = (i / Nu) * Math.PI * 2;
          const cu = Math.cos(u);
          const su = Math.sin(u);
          const flute = 0.8 + 0.2 * Math.sin(u * 24 - sec * 0.8);
          for (let j = 0; j < Nv; j++) {
            const v = (j / Nv) * Math.PI * 2;
            const cv = Math.cos(v);
            const sv = Math.sin(v);
            const rad = R + rimR * cv;
            splat(
              rad * cu,
              rad * su,
              rimR * sv * 1.15,
              cv * cu,
              cv * su,
              sv,
              flute,
            );
          }
        }

        // 2. 24 serrated Sudarshana flame/blade teeth sweeping clockwise outside rim
        const numTeeth = 24;
        const toothBaseR = R + rimR * 0.52;
        const toothTipR = R * 1.24;
        const toothHalfAng = (Math.PI / numTeeth) * 0.72;
        for (let k = 0; k < numTeeth; k++) {
          const ang = (k / numTeeth) * Math.PI * 2;
          const tipAng = ang + toothHalfAng * 0.42;
          for (let s = 0; s <= 8; s++) {
            const tf = s / 8;
            const rr = toothBaseR + (toothTipR - toothBaseR) * tf;
            const halfW = (1 - tf) * toothHalfAng;
            const ridgeZ = rimR * 0.55 * (1 - tf * 0.78);
            const nSteps = Math.max(1, Math.round((1 - tf) * 4));
            for (let m = -nSteps; m <= nSteps; m++) {
              const mf = m / Math.max(1, nSteps);
              const ta = tipAng * tf + ang * (1 - tf) + mf * halfW;
              const ca = Math.cos(ta);
              const sa = Math.sin(ta);
              const side = mf >= 0 ? 1 : -1;
              const zSurf = ridgeZ * (1 - Math.abs(mf) * 0.82);
              const ntx = -sa * side * 0.55 + ca * 0.25;
              const nty = ca * side * 0.55 + sa * 0.25;
              const toothBoost = 0.84 + 0.16 * (1 - tf);
              splat(rr * ca, rr * sa, zSurf, ntx, nty, 0.78, toothBoost);
              splat(rr * ca, rr * sa, -zSurf, ntx, nty, -0.78, toothBoost);
            }
          }
        }

        // 3. 16 sculpted lotus-tapered spokes + small bead bosses on inner rim
        const numSpokes = 16;
        const spokeInner = R * 0.24;
        const spokeOuter = R - rimR * 0.78;
        for (let k = 0; k < numSpokes; k++) {
          const ang = (k / numSpokes) * Math.PI * 2;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          const pxv = -sa;
          const pyv = ca;
          for (let s = 0; s <= 18; s++) {
            const tf = s / 18;
            const rr = spokeInner + (spokeOuter - spokeInner) * tf;
            // Lotus bulge around mid-spoke, tapering neatly toward hub and rim
            const halfW = rimR * (0.3 + 0.34 * Math.sin(tf * Math.PI));
            const halfZ = rimR * (0.42 + 0.24 * Math.sin(tf * Math.PI));
            for (let j = 0; j < 8; j++) {
              const v = (j / 8) * Math.PI * 2;
              const cv = Math.cos(v);
              const sv = Math.sin(v);
              const lx = rr * ca + pxv * halfW * cv;
              const ly = rr * sa + pyv * halfW * cv;
              const lz = halfZ * sv;
              const lnx = pxv * cv;
              const lny = pyv * cv;
              const lnz = sv;
              splat(lx, ly, lz, lnx, lny, lnz, 0.92);
            }
          }
          // Bead boss on inner rim edge between spokes
          const bAng = ((k + 0.5) / numSpokes) * Math.PI * 2;
          const bRad = R - rimR * 1.15;
          const bcx = Math.cos(bAng) * bRad;
          const bcy = Math.sin(bAng) * bRad;
          const beadR = rimR * 0.36;
          for (let bi = 0; bi < 6; bi++) {
            const phi = (bi / 6) * Math.PI * 2;
            const cp = Math.cos(phi);
            const sp = Math.sin(phi);
            for (let bj = 1; bj <= 2; bj++) {
              const th = (bj / 2) * Math.PI * 0.5;
              const st = Math.sin(th);
              const ct = Math.cos(th);
              splat(
                bcx + beadR * st * cp,
                bcy + beadR * st * sp,
                beadR * ct,
                st * cp,
                st * sp,
                ct,
                1.0,
              );
              splat(
                bcx + beadR * st * cp,
                bcy + beadR * st * sp,
                -beadR * ct,
                st * cp,
                st * sp,
                -ct,
                1.0,
              );
            }
          }
        }

        // 4. Inner lotus collar ring
        const innerR = R * 0.285;
        const innerTube = rimR * 0.52;
        for (let i = 0; i < 48; i++) {
          const u = (i / 48) * Math.PI * 2;
          const cu = Math.cos(u);
          const su = Math.sin(u);
          for (let j = 0; j < 8; j++) {
            const v = (j / 8) * Math.PI * 2;
            const cv = Math.cos(v);
            const sv = Math.sin(v);
            const rad = innerR + innerTube * cv;
            splat(
              rad * cu,
              rad * su,
              innerTube * sv * 1.2,
              cv * cu,
              cv * su,
              sv,
              0.96,
            );
          }
        }

        // 5. Central raised 3D hub (nabhi) with recessed ring & bindu highlight
        const hubR = R * 0.24;
        for (let ri = 0; ri <= 12; ri++) {
          const rf = ri / 12;
          const rr = rf * hubR;
          const recess = Math.exp(-Math.pow((rf - 0.58) / 0.14, 2)) * 0.32;
          const zTop =
            hubR *
            (0.64 * Math.sqrt(Math.max(0.02, 1 - rf * rf * 0.85)) - recess);
          const bindu = rf < 0.26 ? 1.12 : 0.94;
          const nAng = Math.max(8, Math.round(rf * 42));
          for (let ai = 0; ai < nAng; ai++) {
            const u = (ai / nAng) * Math.PI * 2;
            const cu = Math.cos(u);
            const su = Math.sin(u);
            const nRad = rf * 0.72;
            const nZ = Math.sqrt(Math.max(0.1, 1 - nRad * nRad));
            splat(rr * cu, rr * su, zTop, nRad * cu, nRad * su, nZ, bindu);
            splat(rr * cu, rr * su, -zTop, nRad * cu, nRad * su, -nZ, bindu);
          }
        }
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const thr = (BAYER4[y & 3][x & 3] + 0.5) / 16;
            const col = lbuf[idx] >= 0 ? (lbuf[idx] > thr ? fg : bg) : bg;
            const o = idx * 4;
            d[o] = col[0];
            d[o + 1] = col[1];
            d[o + 2] = col[2];
            d[o + 3] = 255;
          }
        }
        baseCtx.putImageData(cachedImg, 0, 0);

        // Delicate 1px high-DPI vector concentric magnetic flux rings
        const ringCx = ow * 0.56;
        const ringCy = oh * 0.48;
        const ringMin = Math.min(ow, oh);
        overlayCtx.save();
        overlayCtx.strokeStyle = spotText;
        overlayCtx.lineWidth = 1;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const phase =
            (((sec * 0.22 + rIdx / 3 + sim.pulse * 0.4) % 1) + 1) % 1;
          const radius = ringMin * (0.32 + phase * 0.36);
          const fade = Math.sin(phase * Math.PI);
          overlayCtx.globalAlpha = fade * (0.18 + sim.pulse * 0.24);
          overlayCtx.beginPath();
          overlayCtx.arc(ringCx, ringCy, radius, 0, Math.PI * 2);
          overlayCtx.stroke();
        }
        overlayCtx.restore();

        // Dual-channel oscilloscope traces (CH1 sage, CH2 cobalt)
        const f1 = 1.6 + sim.px * 5.2;
        const ph = sim.py * Math.PI;
        const amp = oh * 0.12;
        const midY = oh * 0.52;

        overlayCtx.beginPath();
        overlayCtx.strokeStyle = ch.cobalt;
        overlayCtx.lineWidth = 1.1;
        for (let x = 0; x <= ow; x += 2) {
          const t = x / ow;
          const y =
            midY -
            amp *
              0.68 *
              Math.sin(t * Math.PI * 2 * (f1 * 1.5) - sec * 1.8 + ph + 1.1);
          if (x === 0) overlayCtx.moveTo(x, y);
          else overlayCtx.lineTo(x, y);
        }
        overlayCtx.stroke();

        overlayCtx.beginPath();
        overlayCtx.strokeStyle = ch.sage;
        overlayCtx.lineWidth = 1.25;
        for (let x = 0; x <= ow; x += 2) {
          const t = x / ow;
          const y =
            midY - amp * Math.sin(t * Math.PI * 2 * f1 - sec * 1.4 + ph);
          if (x === 0) overlayCtx.moveTo(x, y);
          else overlayCtx.lineTo(x, y);
        }
        overlayCtx.stroke();

        const fcLog = -0.35 + sim.px * 0.78 + Math.sin(sec * 0.5) * 0.04;
        const fc = Math.pow(10, fcLog);
        const Q = 0.45 + (1 - sim.py) * 1.95 + sim.surge * 3.8;

        if (ow > 420) {
          const bx = 18;
          const by = 48;
          const bw = 144;
          const bh = 98;
          overlayCtx.save();
          overlayCtx.fillStyle = boxBg;
          overlayCtx.fillRect(bx, by, bw, bh);
          overlayCtx.strokeStyle = gridCol;
          overlayCtx.lineWidth = 1;
          overlayCtx.beginPath();
          for (let i = 1; i < 4; i++) {
            const gy = Math.round(by + (bh / 4) * i) + 0.5;
            const gx = Math.round(bx + (bw / 4) * i) + 0.5;
            overlayCtx.moveTo(bx, gy);
            overlayCtx.lineTo(bx + bw, gy);
            overlayCtx.moveTo(gx, by);
            overlayCtx.lineTo(gx, by + bh);
          }
          overlayCtx.stroke();
          overlayCtx.strokeStyle = borderCol;
          overlayCtx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);

          overlayCtx.beginPath();
          overlayCtx.strokeStyle = ch.crimson;
          overlayCtx.lineWidth = 1.5;
          let dotX = bx;
          let dotY = by;
          const steps = 80;
          for (let i = 0; i <= steps; i++) {
            const frac = i / steps;
            const wLog = -1.0 + frac * 2.0;
            const ratio = Math.pow(10, wLog) / fc;
            const mag = 1 / Math.hypot(1 - ratio * ratio, ratio / Q);
            const db = Math.max(-36, Math.min(10, 20 * Math.log10(mag)));
            const px = bx + frac * bw;
            const py = by + ((10 - db) / 46) * bh;
            if (i === 0) overlayCtx.moveTo(px, py);
            else overlayCtx.lineTo(px, py);
            if (Math.abs(wLog - fcLog) < 0.018) {
              dotX = px;
              dotY = py;
            }
          }
          overlayCtx.stroke();

          overlayCtx.beginPath();
          overlayCtx.setLineDash([3, 3]);
          overlayCtx.strokeStyle = ch.sulfur;
          overlayCtx.lineWidth = 1.1;
          for (let i = 0; i <= steps; i++) {
            const frac = i / steps;
            const wLog = -1.0 + frac * 2.0;
            const ratio = Math.pow(10, wLog) / fc;
            const phase = -Math.atan2(ratio / Q, 1 - ratio * ratio);
            const px = bx + frac * bw;
            const py = by + 6 + (Math.abs(phase) / Math.PI) * (bh - 12);
            if (i === 0) overlayCtx.moveTo(px, py);
            else overlayCtx.lineTo(px, py);
          }
          overlayCtx.stroke();
          overlayCtx.setLineDash([]);

          overlayCtx.beginPath();
          overlayCtx.fillStyle = ch.crimson;
          overlayCtx.arc(dotX, dotY, 2.8, 0, Math.PI * 2);
          overlayCtx.fill();
          overlayCtx.beginPath();
          overlayCtx.strokeStyle = ch.crimson;
          overlayCtx.globalAlpha = 0.35;
          overlayCtx.arc(
            dotX,
            dotY,
            5 + (Math.sin(sec * 3.0) + 1) * 0.5 * 3.2,
            0,
            Math.PI * 2,
          );
          overlayCtx.stroke();
          overlayCtx.globalAlpha = 1;

          overlayCtx.fillStyle = boxBg;
          overlayCtx.fillRect(bx, by + bh + 2, bw, 16);
          overlayCtx.font = "9px 'Space Mono', ui-monospace, monospace";
          const legend: [string, string][] = [
            ['CH1', ch.sage],
            ['CH2', ch.cobalt],
            ['|H|', ch.crimson],
            ['∠H', ch.sulfur],
          ];
          let lx = bx + 4;
          const ly = by + bh + 13;
          for (const [lbl, col] of legend) {
            overlayCtx.fillStyle = col;
            overlayCtx.fillRect(lx, ly - 6, 5, 5);
            overlayCtx.fillStyle = isDark
              ? 'rgba(244,244,241,0.72)'
              : 'rgba(13,13,13,0.72)';
            overlayCtx.fillText(lbl, lx + 8, ly);
            lx += lbl.length * 6.2 + 16;
          }
          overlayCtx.restore();
        }
        if (teleRef.current) {
          teleRef.current.textContent =
            sim.surge > 0.08
              ? `${decode(T7)}  Q=${Q.toFixed(2)}`
              : `fc=${fc.toFixed(2)}  Q=${Q.toFixed(2)}  f=${f1.toFixed(1)}Hz`;
        }
      } else if (activeMode === 'june') {
        sim.pulse *= 0.94;
        const idx = sim.juneIdx % JUNE_PHOTOS.length;
        const img = ensureJunePhoto(idx);
        if (juneLoaded[idx] && img && img.naturalWidth > 0) {
          if (!juneSampleCanvas) {
            juneSampleCanvas = document.createElement('canvas');
            juneSampleCtx = juneSampleCanvas.getContext('2d');
          }
          if (juneSampleCanvas.width !== w || juneSampleCanvas.height !== h) {
            juneSampleCanvas.width = w;
            juneSampleCanvas.height = h;
          }
          if (juneSampleCtx) {
            const imgAspect = img.naturalWidth / img.naturalHeight;
            const boxAspect = w / h;
            let sx = 0;
            let sy = 0;
            let sw = img.naturalWidth;
            let sh = img.naturalHeight;
            if (imgAspect > boxAspect) {
              sw = img.naturalHeight * boxAspect;
              sx = (img.naturalWidth - sw) * 0.5;
            } else {
              sh = img.naturalWidth / boxAspect;
              sy = (img.naturalHeight - sh) * 0.5;
            }
            const sway = Math.sin(sec * 1.4) * 2.5;
            juneSampleCtx.drawImage(img, sx, sy, sw, sh, sway, 0, w, h);
            const srcData = juneSampleCtx.getImageData(0, 0, w, h).data;
            for (let y = 0; y < h; y++) {
              for (let x = 0; x < w; x++) {
                const pIdx = (y * w + x) * 4;
                // Gentle luminance + S-curve contrast boost for crisp 1-bit Bayer fur texture
                let lum =
                  (0.299 * srcData[pIdx] +
                    0.587 * srcData[pIdx + 1] +
                    0.114 * srcData[pIdx + 2]) /
                  255;
                lum = Math.min(
                  1,
                  Math.max(0, (lum - 0.5) * 1.35 + 0.5 + sim.pulse * 0.08),
                );
                const thr = (BAYER4[y & 3][x & 3] + 0.5) / 16;
                const lit = isDark ? lum > thr : lum < thr;
                const col = lit ? fg : bg;
                d[pIdx] = col[0];
                d[pIdx + 1] = col[1];
                d[pIdx + 2] = col[2];
                d[pIdx + 3] = 255;
              }
            }
            baseCtx.putImageData(cachedImg, 0, 0);
          }
        } else {
          for (let i = 0; i < d.length; i += 4) {
            d[i] = bg[0];
            d[i + 1] = bg[1];
            d[i + 2] = bg[2];
            d[i + 3] = 255;
          }
          baseCtx.putImageData(cachedImg, 0, 0);
        }

        // Expanding pet ripple rings at click point
        const petCx = sim.petX * ow;
        const petCy = sim.petY * oh;
        overlayCtx.save();
        if (sim.pulse > 0.04) {
          for (let r = 0; r < 2; r++) {
            const p = (1 - sim.pulse + r * 0.25) % 1;
            overlayCtx.strokeStyle = ch.crimson;
            overlayCtx.globalAlpha = sim.pulse * (1 - p) * 0.7;
            overlayCtx.lineWidth = 1.2;
            overlayCtx.beginPath();
            overlayCtx.arc(petCx, petCy, 14 + p * 90, 0, Math.PI * 2);
            overlayCtx.stroke();
          }
        }
        overlayCtx.globalAlpha = 1;

        // Dual-channel real cat purr frequencies: 26 Hz fundamental (sage) + 52 Hz harmonic (cobalt)
        const baseY = oh * 0.56;
        const purrAmp = oh * (0.045 + sim.pulse * 0.07);
        const mod = 0.72 + 0.28 * Math.sin(sec * 2.2);

        overlayCtx.beginPath();
        overlayCtx.strokeStyle = ch.cobalt;
        overlayCtx.lineWidth = 1.1;
        for (let x = 0; x <= ow; x += 2) {
          const t = x / ow;
          const y =
            baseY -
            purrAmp * 0.55 * mod * Math.sin(t * Math.PI * 2 * 10 - sec * 6.4);
          if (x === 0) overlayCtx.moveTo(x, y);
          else overlayCtx.lineTo(x, y);
        }
        overlayCtx.stroke();

        overlayCtx.beginPath();
        overlayCtx.strokeStyle = ch.sage;
        overlayCtx.lineWidth = 1.4;
        for (let x = 0; x <= ow; x += 2) {
          const t = x / ow;
          const y =
            baseY - purrAmp * mod * Math.sin(t * Math.PI * 2 * 5 - sec * 3.2);
          if (x === 0) overlayCtx.moveTo(x, y);
          else overlayCtx.lineTo(x, y);
        }
        overlayCtx.stroke();
        overlayCtx.restore();

        if (teleRef.current) {
          teleRef.current.textContent = `JUNE  ~2YRS  PURR 26.0Hz  PETS ${sim.pets}`;
        }
      } else if (activeMode === 'automata') {
        if (!reducedMotion) {
          const interval = 1000 / Math.max(1, sim.golRate);
          if (sim.lastGolTs === 0) {
            sim.lastGolTs = ts;
          } else if (ts - sim.lastGolTs >= interval) {
            const steps = Math.min(
              2,
              Math.floor((ts - sim.lastGolTs) / interval),
            );
            for (let k = 0; k < steps; k++) stepGol();
            sim.lastGolTs = ts - ((ts - sim.lastGolTs) % interval);
          }
        }
        for (let y = 0; y < h; y++) {
          const gy = Math.floor((y / h) * GH);
          for (let x = 0; x < w; x++) {
            const val = sim.trail[gy * GW + Math.floor((x / w) * GW)];
            const col = val > (BAYER4[y & 3][x & 3] + 0.5) / 16 ? fg : bg;
            const o = (y * w + x) * 4;
            d[o] = col[0];
            d[o + 1] = col[1];
            d[o + 2] = col[2];
            d[o + 3] = 255;
          }
        }
        baseCtx.putImageData(cachedImg, 0, 0);

        const popPct = Math.round(
          (sim.popHist[sim.popHist.length - 1] ?? 0) * 100,
        );
        if (ow > 420) {
          const bx = ow - 162;
          const by = 48;
          const bw = 144;
          const bh = 66;
          overlayCtx.save();
          overlayCtx.fillStyle = boxBg;
          overlayCtx.fillRect(bx, by, bw, bh);
          overlayCtx.strokeStyle = borderCol;
          overlayCtx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);

          overlayCtx.beginPath();
          overlayCtx.setLineDash([3, 3]);
          overlayCtx.strokeStyle = ch.sulfur;
          overlayCtx.lineWidth = 1;
          const eqY = by + bh * (1 - 0.25 / 0.55);
          overlayCtx.moveTo(bx, eqY);
          overlayCtx.lineTo(bx + bw, eqY);
          overlayCtx.stroke();
          overlayCtx.setLineDash([]);

          const plot = (
            arr: number[],
            maxV: number,
            color: string,
            lw: number,
          ) => {
            overlayCtx.beginPath();
            overlayCtx.strokeStyle = color;
            overlayCtx.lineWidth = lw;
            for (let i = 0; i < arr.length; i++) {
              const px = bx + (i / Math.max(1, arr.length - 1)) * bw;
              const py = by + bh - Math.min(1, arr[i] / maxV) * (bh - 6) - 3;
              if (i === 0) overlayCtx.moveTo(px, py);
              else overlayCtx.lineTo(px, py);
            }
            overlayCtx.stroke();
          };
          plot(sim.popHist, 0.55, ch.sage, 1.4);
          plot(sim.birthHist, 0.2, ch.cobalt, 1.1);
          plot(sim.deathHist, 0.2, ch.crimson, 1.1);

          overlayCtx.font = "9px 'Space Mono', ui-monospace, monospace";
          overlayCtx.fillStyle = ch.sage;
          overlayCtx.fillText(`POP ${popPct}%`, bx, by + bh + 13);
          overlayCtx.fillStyle = ch.cobalt;
          overlayCtx.fillText('BIRTH', bx + 54, by + bh + 13);
          overlayCtx.fillStyle = ch.crimson;
          overlayCtx.fillText('DEATH', bx + 98, by + bh + 13);
          overlayCtx.restore();
        }
        if (teleRef.current) {
          const rateLabel = sim.golRate >= 60 ? 'RT' : `${sim.golRate}/s`;
          teleRef.current.textContent = `GEN ${sim.gen}  ALIVE ${popPct}%  ${rateLabel}`;
        }
      } else if (activeMode === 'magnetic') {
        const aspect = h / w;
        for (let y = 0; y < h; y++) {
          const ny = y / h;
          for (let x = 0; x < w; x++) {
            const nx = x / w;
            let psi = 0;
            for (const wire of sim.wires) {
              const dist = Math.hypot(nx - wire.x, (ny - wire.y) * aspect);
              psi += wire.i * Math.log(dist + 0.015);
            }
            const contour = 0.5 + 0.5 * Math.sin(psi * 9.0 + sec * 1.1);
            const thr = (BAYER4[y & 3][x & 3] + 0.5) / 16;
            const col = contour * 0.72 > thr ? fg : bg;
            const o = (y * w + x) * 4;
            d[o] = col[0];
            d[o + 1] = col[1];
            d[o + 2] = col[2];
            d[o + 3] = 255;
          }
        }
        baseCtx.putImageData(cachedImg, 0, 0);

        const oAspect = oh / Math.max(1, ow);
        const step = Math.max(36, Math.round(ow / 13));
        overlayCtx.save();
        overlayCtx.lineWidth = 1.1;
        for (
          let py = Math.round(step * 0.8);
          py < oh - step * 0.6;
          py += step
        ) {
          const ny = py / oh;
          for (
            let px = Math.round(step * 0.6);
            px < ow - step * 0.4;
            px += step
          ) {
            const nx = px / ow;
            let bxv = 0;
            let byv = 0;
            for (const wire of sim.wires) {
              const dx = nx - wire.x;
              const dy = (ny - wire.y) * oAspect;
              const r2 = dx * dx + dy * dy + 0.004;
              bxv += (-wire.i * dy) / r2;
              byv += (wire.i * dx) / r2;
            }
            const mag = Math.hypot(bxv, byv);
            if (mag < 0.05) continue;
            const ux = bxv / mag;
            const uy = byv / mag;
            const len = Math.min(13, 5 + Math.log1p(mag * 0.35) * 4.5);
            const x2 = px + ux * len;
            const y2 = py + uy * len;
            overlayCtx.strokeStyle = mag > 6 ? ch.sage : ch.cobalt;
            overlayCtx.beginPath();
            overlayCtx.moveTo(px - ux * len * 0.35, py - uy * len * 0.35);
            overlayCtx.lineTo(x2, y2);
            overlayCtx.moveTo(x2, y2);
            overlayCtx.lineTo(
              x2 - ux * 3.5 + uy * 2.2,
              y2 - uy * 3.5 - ux * 2.2,
            );
            overlayCtx.moveTo(x2, y2);
            overlayCtx.lineTo(
              x2 - ux * 3.5 - uy * 2.2,
              y2 - uy * 3.5 + ux * 2.2,
            );
            overlayCtx.stroke();
          }
        }

        let netI = 0;
        for (const wire of sim.wires) {
          netI += wire.i;
          const cx = wire.x * ow;
          const cy = wire.y * oh;
          const col = wire.i > 0 ? ch.crimson : ch.sulfur;
          overlayCtx.beginPath();
          overlayCtx.fillStyle = isDark ? '#080808' : '#F8F8F6';
          overlayCtx.strokeStyle = col;
          overlayCtx.lineWidth = 1.8;
          overlayCtx.arc(cx, cy, 8, 0, Math.PI * 2);
          overlayCtx.fill();
          overlayCtx.stroke();
          overlayCtx.beginPath();
          if (wire.i > 0) {
            overlayCtx.moveTo(cx - 4, cy - 4);
            overlayCtx.lineTo(cx + 4, cy + 4);
            overlayCtx.moveTo(cx + 4, cy - 4);
            overlayCtx.lineTo(cx - 4, cy + 4);
            overlayCtx.stroke();
          } else {
            overlayCtx.fillStyle = col;
            overlayCtx.arc(cx, cy, 2.5, 0, Math.PI * 2);
            overlayCtx.fill();
          }
        }
        overlayCtx.restore();
        if (teleRef.current) {
          teleRef.current.textContent = `WIRES ${sim.wires.length}  ΣI=${netI >= 0 ? '+' : ''}${netI}A`;
        }
      } else {
        const targetY = h * 0.42;
        for (let x = 0; x < w; x++) {
          const t = (x / w) * 14 + Math.sin(sec * 0.7) * 0.04;
          const resp = rlcStep(t, sim.zeta);
          const curveY = h * 0.8 - resp * (h * 0.38);
          for (let y = 0; y < h; y++) {
            const gridLine = x % 20 === 0 || y % 20 === 0 ? 0.12 : 0;
            const underFill =
              (y > curveY && y < targetY) || (y < curveY && y > targetY)
                ? Math.min(0.62, Math.abs(y - targetY) / (h * 0.32))
                : 0;
            const thr = (BAYER4[y & 3][x & 3] + 0.5) / 16;
            const col = underFill + gridLine > thr ? fg : bg;
            const o = (y * w + x) * 4;
            d[o] = col[0];
            d[o + 1] = col[1];
            d[o + 2] = col[2];
            d[o + 3] = 255;
          }
        }
        baseCtx.putImageData(cachedImg, 0, 0);

        const oTargetY = oh * 0.42;
        overlayCtx.save();
        overlayCtx.beginPath();
        overlayCtx.setLineDash([4, 4]);
        overlayCtx.strokeStyle = ch.sage;
        overlayCtx.lineWidth = 1.1;
        overlayCtx.moveTo(0, oTargetY);
        overlayCtx.lineTo(ow, oTargetY);
        overlayCtx.stroke();
        overlayCtx.setLineDash([]);

        let peakVal = -1;
        let peakX = 0;
        let peakY = oTargetY;
        overlayCtx.beginPath();
        overlayCtx.strokeStyle = ch.sulfur;
        overlayCtx.lineWidth = 1.8;
        for (let x = 0; x <= ow; x += 2) {
          const t = (x / ow) * 14 + Math.sin(sec * 0.7) * 0.04;
          const resp = rlcStep(t, sim.zeta);
          const py = oh * 0.8 - resp * (oh * 0.38);
          if (x === 0) overlayCtx.moveTo(x, py);
          else overlayCtx.lineTo(x, py);
          if (resp > peakVal) {
            peakVal = resp;
            peakX = x;
            peakY = py;
          }
        }
        overlayCtx.stroke();

        if (peakVal > 1.01) {
          overlayCtx.beginPath();
          overlayCtx.setLineDash([2, 2]);
          overlayCtx.strokeStyle = ch.crimson;
          overlayCtx.lineWidth = 1;
          overlayCtx.moveTo(peakX, peakY);
          overlayCtx.lineTo(peakX, oTargetY);
          overlayCtx.stroke();
          overlayCtx.setLineDash([]);
          overlayCtx.beginPath();
          overlayCtx.fillStyle = ch.crimson;
          overlayCtx.arc(peakX, peakY, 3.5, 0, Math.PI * 2);
          overlayCtx.fill();
        }

        const Q = 1 / (2 * Math.max(0.05, sim.zeta));
        if (ow > 420) {
          const bx = ow - 154;
          const by = 48;
          const bw = 136;
          const bh = 84;
          overlayCtx.fillStyle = boxBg;
          overlayCtx.fillRect(bx, by, bw, bh);
          overlayCtx.strokeStyle = borderCol;
          overlayCtx.lineWidth = 1;
          overlayCtx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
          overlayCtx.beginPath();
          overlayCtx.strokeStyle = ch.cobalt;
          overlayCtx.lineWidth = 1.4;
          for (let i = 0; i <= 70; i++) {
            const frac = i / 70;
            const ratio = Math.pow(10, -1.0 + frac * 2.0);
            const mag = 1 / Math.hypot(1 - ratio * ratio, ratio / Q);
            const db = Math.max(-36, Math.min(16, 20 * Math.log10(mag)));
            const px = bx + frac * bw;
            const py = by + ((16 - db) / 52) * bh;
            if (i === 0) overlayCtx.moveTo(px, py);
            else overlayCtx.lineTo(px, py);
          }
          overlayCtx.stroke();
          overlayCtx.font = "9px 'Space Mono', ui-monospace, monospace";
          overlayCtx.fillStyle = ch.cobalt;
          overlayCtx.fillText(`|H(jω)| Q=${Q.toFixed(2)}`, bx, by + bh + 13);
        }
        overlayCtx.restore();
        if (teleRef.current) {
          teleRef.current.textContent = `ζ=${sim.zeta.toFixed(2)}  Q=${Q.toFixed(2)}  f₀=${sim.f0.toFixed(1)}kHz`;
        }
      }
    };

    renderOnceRef.current = drawFrame;

    const paintGol = (e: PointerEvent) => {
      const r = plate.getBoundingClientRect();
      const x = Math.floor(((e.clientX - r.left) / r.width) * GW);
      const y = Math.floor(((e.clientY - r.top) / r.height) * GH);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (Math.random() < 0.72) {
            const idx = ((y + dy + GH) % GH) * GW + ((x + dx + GW) % GW);
            sim.gol[idx] = 1;
            sim.trail[idx] = 1;
          }
        }
      }
    };

    const setRlc = (nx: number, ny: number) => {
      sim.zeta = Math.min(2.2, Math.max(0.1, 0.1 + nx * 2.1));
      sim.f0 = Math.min(5.0, Math.max(0.5, 0.5 + (1 - ny) * 4.5));
    };

    let activePointerId: number | null = null;
    let lastTapTs = 0;
    let lastTapX = 0;
    let lastTapY = 0;

    const triggerResetOrSwap = () => {
      if (modeRef.current === 'magnetic') {
        sim.wires = [
          { x: 0.35, y: 0.46, i: 1 },
          { x: 0.65, y: 0.52, i: -1 },
        ];
      } else if (modeRef.current === 'june') {
        sim.juneIdx = (sim.juneIdx + 1) % JUNE_PHOTOS.length;
        sim.pulse = 1.0;
      } else if (modeRef.current === 'automata') {
        const hists = initGol(sim.gol, sim.trail);
        sim.popHist = hists.popHist;
        sim.birthHist = hists.birthHist;
        sim.deathHist = hists.deathHist;
        sim.gen = 0;
      }
      if (reducedMotion) drawFrame(performance.now());
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('[data-bench-modes]')) return;
      if (activePointerId !== null && activePointerId !== e.pointerId) return;
      activePointerId = e.pointerId;
      sim.drag = true;
      if (e.pointerType !== 'mouse') {
        try {
          plate.setPointerCapture(e.pointerId);
        } catch {
          // ignore if capture is unavailable
        }
      }
      const r = plate.getBoundingClientRect();
      sim.px = Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width));
      sim.py = Math.min(0.98, Math.max(0.02, (e.clientY - r.top) / r.height));

      // Detect double-tap on touch/pen since dblclick is inconsistent on mobile browsers.
      if (e.pointerType !== 'mouse') {
        const now = performance.now();
        const dist = Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY);
        if (now - lastTapTs < 320 && dist < 36) {
          lastTapTs = 0;
          triggerResetOrSwap();
          return;
        }
        lastTapTs = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
      }

      if (modeRef.current === 'automata') paintGol(e);
      else if (modeRef.current === 'rlc') setRlc(sim.px, sim.py);
      else if (modeRef.current === 'bench') sim.pulse = 1.0;
      else if (modeRef.current === 'june') {
        sim.petX = sim.px;
        sim.petY = sim.py;
        sim.pulse = 1.0;
        sim.pets = readJunePets() + 1;
        writeJunePets(sim.pets);
      } else if (modeRef.current === 'magnetic') {
        sim.wires.push({
          x: sim.px,
          y: sim.py,
          i: sim.wires.length % 2 === 0 ? 1 : -1,
        });
        if (sim.wires.length > 6) sim.wires.shift();
      }
      if (reducedMotion) drawFrame(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointerId !== null && activePointerId !== e.pointerId) return;
      const r = plate.getBoundingClientRect();
      sim.px = Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width));
      sim.py = Math.min(0.98, Math.max(0.02, (e.clientY - r.top) / r.height));
      if (sim.drag && modeRef.current === 'automata') paintGol(e);
      else if (sim.drag && modeRef.current === 'rlc') setRlc(sim.px, sim.py);
      if (reducedMotion) drawFrame(performance.now());
    };

    const onPointerUp = (e: PointerEvent) => {
      if (activePointerId !== null && activePointerId !== e.pointerId) return;
      if (activePointerId !== null) {
        try {
          if (plate.hasPointerCapture(activePointerId)) {
            plate.releasePointerCapture(activePointerId);
          }
        } catch {
          // ignore if capture was already released
        }
      }
      activePointerId = null;
      sim.drag = false;
    };

    const onDoubleClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('[data-bench-modes]')) return;
      triggerResetOrSwap();
    };

    let rafId = 0;
    let startTimer = 0;
    let lastDraw = 0;
    const loop = (ts: number) => {
      const minInterval = modeRef.current === 'automata' ? 16 : 40;
      if (!document.hidden && ts - lastDraw >= minInterval) {
        lastDraw = ts;
        drawFrame(ts);
      }
      rafId = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame(performance.now());
    });
    ro.observe(plate);
    resize();

    const mo = new MutationObserver(() => {
      if (reducedMotion) drawFrame(performance.now());
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-pigment'],
    });

    plate.addEventListener('pointerdown', onPointerDown);
    plate.addEventListener('pointermove', onPointerMove);
    plate.addEventListener('dblclick', onDoubleClick);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    drawFrame(performance.now());
    if (!reducedMotion) {
      // Wait briefly after hydration so the continuous animation loop never hurts TBT.
      startTimer = window.setTimeout(() => {
        rafId = requestAnimationFrame(loop);
      }, 900);
    }

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mo.disconnect();
      plate.removeEventListener('pointerdown', onPointerDown);
      plate.removeEventListener('pointermove', onPointerMove);
      plate.removeEventListener('dblclick', onDoubleClick);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      renderOnceRef.current = null;
    };
  }, []);

  const currentModeMeta =
    mode === 'june'
      ? {
          id: 'june' as const,
          label: 'june',
          pigment: 'sage' as Pigment,
          hint: 'CLICK PET · DBL-CLICK SWAP PHOTO',
        }
      : (MODES.find((m) => m.id === mode) ?? MODES[0]);

  return (
    <div
      ref={plateRef}
      className="relative h-[340px] w-full touch-none overscroll-contain overflow-hidden cursor-crosshair select-none sm:h-[400px] lg:h-auto lg:min-h-[280px] lg:flex-1"
    >
      <canvas
        ref={baseCanvasRef}
        className="absolute inset-0 z-1 block h-full w-full"
        style={{ imageRendering: 'pixelated' }}
        aria-hidden="true"
      />
      <canvas
        ref={overlayCanvasRef}
        className="pointer-events-none absolute inset-0 z-2 block h-full w-full"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute left-4 right-4 top-3 z-4 flex flex-wrap items-center justify-between gap-2">
        <div
          data-bench-modes
          role="tablist"
          aria-label="Interactive bench mode"
          className="pointer-events-auto inline-flex touch-manipulation flex-wrap gap-1"
        >
          {MODES.map((m) => {
            const active = m.id === mode;
            const dotColor =
              m.pigment === 'crimson'
                ? '#F04B52'
                : m.pigment === 'sage'
                  ? '#CFEFA0'
                  : m.pigment === 'cobalt'
                    ? '#5B8CFF'
                    : '#E2DC52';
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setMode(m.id);
                  onSelectModePigment(m.pigment);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] backdrop-blur-xs transition-colors sm:px-2 sm:py-1 sm:text-[10px] ${
                  active
                    ? 'border-[var(--fg)] bg-[var(--bg)]/85 text-[var(--fg)]'
                    : 'border-[var(--line)] bg-[var(--bg)]/70 text-[var(--muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]'
                }`}
              >
                <span
                  className="inline-block h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: dotColor }}
                  aria-hidden="true"
                />
                <span>{m.label}</span>
              </button>
            );
          })}
          {mode === 'june' && (
            <button
              type="button"
              role="tab"
              aria-selected="true"
              onClick={(e) => {
                e.stopPropagation();
                simRef.current.juneIdx =
                  (simRef.current.juneIdx + 1) % JUNE_PHOTOS.length;
                simRef.current.pulse = 1.0;
                renderOnceRef.current?.(performance.now());
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--fg)] bg-[var(--bg)]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] text-[var(--fg)] backdrop-blur-xs transition-colors sm:px-2 sm:py-1 sm:text-[10px]"
            >
              <span
                className="inline-block h-1.5 w-1.5 shrink-0"
                style={{ backgroundColor: '#CFEFA0' }}
                aria-hidden="true"
              />
              <span>june</span>
            </button>
          )}
        </div>
        <span
          ref={teleRef}
          className="bg-[var(--bg)]/80 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[var(--muted)] tabular-nums backdrop-blur-xs"
        >
          fc=1.00 Q=1.62 f=4.4Hz
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-4 z-4 flex flex-col items-end gap-1.5">
        {mode === 'automata' && (
          <div
            data-bench-modes
            className="pointer-events-auto flex items-center gap-2 border border-[var(--line)] bg-[var(--bg)]/85 px-2 py-1 backdrop-blur-xs"
          >
            <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]">
              RATE
            </span>
            <input
              type="range"
              min={1}
              max={60}
              step={1}
              value={golRate}
              aria-label="Automata tick rate"
              onChange={(e) => setGolRate(Number(e.currentTarget.value))}
              className="h-1 w-24 touch-auto cursor-pointer accent-[var(--spot)]"
            />
            <span className="min-w-[32px] text-right font-mono text-[10px] tabular-nums text-[var(--fg)]">
              {golRate >= 60 ? 'RT' : `${golRate}/s`}
            </span>
          </div>
        )}
        <span className="hidden font-mono text-[9px] tracking-[0.08em] text-[var(--muted)] sm:block">
          {currentModeMeta.hint}
        </span>
      </div>

      <h1 className="pointer-events-none absolute bottom-3 left-3 z-3 font-sans text-[clamp(44px,11vw,116px)] font-bold leading-[1.02] tracking-normal text-[var(--spot-text)] transition-colors duration-200 sm:left-3.5 lg:bottom-4 lg:text-[clamp(56px,7.5vw,116px)]">
        {nativeName}.
      </h1>
    </div>
  );
}
