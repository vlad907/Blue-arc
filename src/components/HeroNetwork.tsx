"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/lenis";

/**
 * Hero visual: a small business network coming online, drawn on a 2D canvas
 * with a hand-rolled 3D projection. A core rack sits in the middle of a floor
 * plan; cables route out to workstations, a POS terminal, an NVR, a display,
 * access points (coverage rings) and cameras (sweeping view cones), then data
 * packets run along them. The scene leans with the pointer.
 *
 * It is an illustration, not telemetry — the ticker in Hero.tsx labels it DEMO.
 */

type Vec3 = [number, number, number];
type Kind = "ws" | "pos" | "srv" | "ap" | "cam" | "disp";
type Device = { kind: Kind; x: number; z: number; label: string; via: "x" | "z" };

const DEVICES: Device[] = [
  { kind: "ws", x: -4.3, z: 2.5, label: "WS-01", via: "z" },
  { kind: "ap", x: -2.7, z: -2.4, label: "AP-01", via: "x" },
  { kind: "srv", x: 4.5, z: -3.3, label: "NVR", via: "z" },
  { kind: "cam", x: 5.7, z: -4.2, label: "CAM-01", via: "x" },
  { kind: "ws", x: -2.1, z: 3.3, label: "WS-02", via: "x" },
  { kind: "pos", x: 4.0, z: 2.7, label: "POS", via: "z" },
  { kind: "disp", x: -0.4, z: -4.55, label: "DISPLAY", via: "z" },
  { kind: "ap", x: 3.3, z: 0.2, label: "AP-02", via: "x" },
  { kind: "cam", x: -5.7, z: -4.2, label: "CAM-02", via: "z" },
  { kind: "ws", x: -4.6, z: -0.3, label: "WS-03", via: "x" },
  { kind: "cam", x: 5.7, z: 4.2, label: "CAM-03", via: "z" },
];

const ROOM_X = 6.4;
const ROOM_Z = 4.9;
const CAM_DIST = 26;
const BASE_YAW = -0.62;
const BASE_PITCH = 0.6;

const CYAN = "0,212,255";
const BLUE = "47,123,255";
const VIOLET = "124,92,255";
const OKC = "52,211,153";
const WARN = "255,181,71";
const BODY = "20,27,40";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeBack = (t: number) => {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export default function HeroNetwork({
  onOnline,
}: {
  /** Called when the number of devices shown as online changes. */
  onOnline?: (online: number, total: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cbRef = useRef(onOnline);

  useEffect(() => {
    cbRef.current = onOnline;
  }, [onOnline]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = prefersReducedMotion();

    let W = 0;
    let H = 0;
    let dpr = 1;
    let unit = 40;
    let cx = 0;
    let cy = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (W < 900) {
        // phones: the scene sits in the top part, text below
        unit = Math.min(W * 0.062, H * 0.042);
        cx = W * 0.5;
        cy = H * 0.27;
      } else {
        unit = Math.min(W * 0.0335, H * 0.064);
        cx = W * 0.715;
        cy = H * 0.57;
      }
    };

    /* ---------- projection ---------- */
    let yaw = BASE_YAW;
    let pitch = BASE_PITCH;
    let targetYaw = 0;
    let targetPitch = 0;
    let offYaw = 0;
    let offPitch = 0;
    let ca = 1;
    let sa = 0;
    let cb = 1;
    let sb = 0;
    const rot = (x: number, y: number, z: number): Vec3 => {
      const x1 = x * ca + z * sa;
      const z1 = -x * sa + z * ca;
      return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
    };
    const proj = (x: number, y: number, z: number) => {
      const [x1, y2, z2] = rot(x, y, z);
      const s = (unit * CAM_DIST) / (CAM_DIST - z2);
      return { x: cx + x1 * s, y: cy - y2 * s, z: z2, s };
    };
    const faces = (n: Vec3, c: Vec3) => {
      const nc = rot(n[0], n[1], n[2]);
      const cc = rot(c[0], c[1], c[2]);
      return nc[0] * -cc[0] + nc[1] * -cc[1] + nc[2] * (CAM_DIST - cc[2]) > 0;
    };

    /* ---------- drawing helpers ---------- */
    type P2 = { x: number; y: number };
    const quad = (q: P2[], fill: string | CanvasGradient, stroke?: string, lw = 1) => {
      ctx.beginPath();
      ctx.moveTo(q[0].x, q[0].y);
      for (let i = 1; i < q.length; i++) ctx.lineTo(q[i].x, q[i].y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
    };
    const shade = (rgb: string, k: number) =>
      rgb
        .split(",")
        .map((c) => Math.round(+c * k))
        .join(",");

    type BoxOpt = {
      body?: string;
      alpha?: number;
      glow?: "z" | "top" | null;
      glowCol?: string;
      glowA?: number;
    };
    /** Draw an axis-aligned box sitting at y0; returns its +z face (projected) for detail work. */
    const box = (
      x: number,
      y0: number,
      z: number,
      w: number,
      h: number,
      d: number,
      o: BoxOpt = {}
    ) => {
      const hw = w / 2;
      const hd = d / 2;
      const body = o.body ?? BODY;
      const a = o.alpha ?? 0.94;
      const edge = `rgba(255,255,255,${0.16 * a})`;
      const c = (sx: number, top: boolean, sz: number) =>
        proj(x + sx * hw, y0 + (top ? h : 0), z + sz * hd);
      const glowFill = (q: P2[]) => {
        const g = ctx.createLinearGradient(q[3].x, q[3].y, q[1].x, q[1].y);
        const col = o.glowCol ?? CYAN;
        const ga = o.glowA ?? 1;
        g.addColorStop(0, `rgba(${col},${0.95 * ga})`);
        g.addColorStop(0.55, `rgba(${BLUE},${0.85 * ga})`);
        g.addColorStop(1, `rgba(23,48,111,${0.9 * ga})`);
        ctx.save();
        ctx.shadowColor = `rgba(${col},${0.8 * ga})`;
        ctx.shadowBlur = 22 * dpr;
        quad(q, g, `rgba(255,255,255,${0.3 * ga})`, 1);
        ctx.restore();
      };
      let zFace: P2[] | null = null;
      // side faces first, top last
      const side = (n: Vec3, ctr: Vec3, q: P2[], k: number, isZ: boolean) => {
        if (!faces(n, ctr)) return;
        if (isZ) zFace = q;
        if (isZ && o.glow === "z") glowFill(q);
        else quad(q, `rgba(${shade(body, k)},${a})`, edge);
      };
      side([0, 0, -1], [x, y0 + h / 2, z - hd], [c(1, false, -1), c(-1, false, -1), c(-1, true, -1), c(1, true, -1)], 0.6, false);
      side([-1, 0, 0], [x - hw, y0 + h / 2, z], [c(-1, false, -1), c(-1, false, 1), c(-1, true, 1), c(-1, true, -1)], 0.72, false);
      side([1, 0, 0], [x + hw, y0 + h / 2, z], [c(1, false, 1), c(1, false, -1), c(1, true, -1), c(1, true, 1)], 0.72, false);
      side([0, 0, 1], [x, y0 + h / 2, z + hd], [c(-1, false, 1), c(1, false, 1), c(1, true, 1), c(-1, true, 1)], 1, true);
      const top = [c(-1, true, 1), c(1, true, 1), c(1, true, -1), c(-1, true, -1)];
      if (faces([0, 1, 0], [x, y0 + h, z])) {
        if (o.glow === "top") glowFill(top);
        else quad(top, `rgba(${shade(body, 1.5)},${a})`, edge);
      }
      return zFace as P2[] | null;
    };
    /** A point on a projected quad [bl, br, tr, tl]. */
    const onQuad = (q: P2[], u: number, v: number): P2 => {
      const bx = q[0].x + (q[1].x - q[0].x) * u;
      const by = q[0].y + (q[1].y - q[0].y) * u;
      const tx = q[3].x + (q[2].x - q[3].x) * u;
      const ty = q[3].y + (q[2].y - q[3].y) * u;
      return { x: bx + (tx - bx) * v, y: by + (ty - by) * v };
    };
    const line3 = (a: Vec3, b: Vec3, style: string, lw: number) => {
      const p = proj(a[0], a[1], a[2]);
      const q = proj(b[0], b[1], b[2]);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.strokeStyle = style;
      ctx.lineWidth = lw;
      ctx.stroke();
    };
    const floorCircle = (x: number, z: number, r: number, y = 0.02) => {
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * Math.PI * 2;
        const p = proj(x + Math.cos(t) * r, y, z + Math.sin(t) * r);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
    };

    /* ---------- cable paths ---------- */
    const HEIGHT: Record<Kind, number> = { ws: 0, pos: 0, srv: 0, disp: 0, ap: 2.5, cam: 2.05 };
    const paths = DEVICES.map((d) => {
      const pts: Vec3[] = [[0, 0.03, 0]];
      pts.push(d.via === "x" ? [d.x, 0.03, 0] : [0, 0.03, d.z]);
      pts.push([d.x, 0.03, d.z]);
      if (HEIGHT[d.kind] > 0) pts.push([d.x, HEIGHT[d.kind], d.z]);
      const seg: number[] = [];
      let total = 0;
      for (let i = 1; i < pts.length; i++) {
        const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]);
        seg.push(l);
        total += l;
      }
      return { pts, seg, total };
    });
    const pointAt = (pi: number, f: number): Vec3 => {
      const { pts, seg, total } = paths[pi];
      let dist = clamp(f) * total;
      for (let i = 0; i < seg.length; i++) {
        if (dist <= seg[i] || i === seg.length - 1) {
          const k = seg[i] ? clamp(dist / seg[i]) : 0;
          const a = pts[i];
          const b = pts[i + 1];
          return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
        }
        dist -= seg[i];
      }
      return pts[pts.length - 1];
    };
    const strokePath = (pi: number, f: number, style: string, lw: number) => {
      const { pts, seg, total } = paths[pi];
      let dist = clamp(f) * total;
      ctx.beginPath();
      const p0 = proj(pts[0][0], pts[0][1], pts[0][2]);
      ctx.moveTo(p0.x, p0.y);
      for (let i = 0; i < seg.length && dist > 0; i++) {
        const k = seg[i] ? clamp(dist / seg[i]) : 0;
        const a = pts[i];
        const b = pts[i + 1];
        const p = proj(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
        ctx.lineTo(p.x, p.y);
        dist -= seg[i];
      }
      ctx.strokeStyle = style;
      ctx.lineWidth = lw;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    };

    /* ---------- frame ---------- */
    let bootAt = -1; // ms timestamp when the network starts coming up
    let lastOnline = -1;

    const frame = (now: number) => {
      const t = reduce ? 60 : bootAt < 0 ? -1 : (now - bootAt) / 1000;
      const time = reduce ? 0 : now / 1000;

      offYaw += (targetYaw - offYaw) * 0.045;
      offPitch += (targetPitch - offPitch) * 0.045;
      yaw = BASE_YAW + offYaw + (reduce ? 0 : Math.sin(time * 0.22) * 0.07);
      pitch = BASE_PITCH + offPitch;
      ca = Math.cos(yaw);
      sa = Math.sin(yaw);
      cb = Math.cos(pitch);
      sb = Math.sin(pitch);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (t < 0) return;

      const floorA = easeOut(t / 0.9);

      /* floor glow */
      const g0 = proj(0, 0, 0);
      const gr = unit * 9;
      const glow = ctx.createRadialGradient(g0.x, g0.y, 0, g0.x, g0.y, gr);
      glow.addColorStop(0, `rgba(${BLUE},${0.26 * floorA})`);
      glow.addColorStop(0.5, `rgba(${BLUE},${0.07 * floorA})`);
      glow.addColorStop(1, "rgba(47,123,255,0)");
      ctx.save();
      ctx.translate(g0.x, g0.y);
      ctx.scale(1, 0.55);
      ctx.translate(-g0.x, -g0.y);
      ctx.fillStyle = glow;
      ctx.fillRect(g0.x - gr, g0.y - gr, gr * 2, gr * 2);
      ctx.restore();

      /* floor grid + room outline */
      for (let i = -6; i <= 6; i++) {
        line3([i, 0, -ROOM_Z], [i, 0, ROOM_Z], `rgba(255,255,255,${0.045 * floorA})`, 1);
      }
      for (let k = -4; k <= 4; k++) {
        line3([-ROOM_X, 0, k], [ROOM_X, 0, k], `rgba(255,255,255,${0.045 * floorA})`, 1);
      }
      const wall = `rgba(${CYAN},${0.34 * floorA})`;
      const corners: Vec3[] = [
        [-ROOM_X, 0, -ROOM_Z],
        [ROOM_X, 0, -ROOM_Z],
        [ROOM_X, 0, ROOM_Z],
        [-ROOM_X, 0, ROOM_Z],
      ];
      corners.forEach((c, i) => line3(c, corners[(i + 1) % 4], wall, 1.4));
      // partitions (an office and a back room)
      line3([-1.2, 0, -ROOM_Z], [-1.2, 0, -1.4], `rgba(255,255,255,${0.16 * floorA})`, 1.2);
      line3([-ROOM_X, 0, 1.2], [-3.2, 0, 1.2], `rgba(255,255,255,${0.16 * floorA})`, 1.2);
      line3([1.0, 0, -1.6], [ROOM_X, 0, -1.6], `rgba(255,255,255,${0.16 * floorA})`, 1.2);
      // back walls, a little height for depth
      const wallQuad = (a: Vec3, b: Vec3) => {
        const h = 1.1;
        quad(
          [proj(a[0], 0, a[2]), proj(b[0], 0, b[2]), proj(b[0], h, b[2]), proj(a[0], h, a[2])],
          `rgba(${BLUE},${0.05 * floorA})`,
          `rgba(${CYAN},${0.12 * floorA})`
        );
      };
      wallQuad(corners[0], corners[1]);
      if (faces([1, 0, 0], [-ROOM_X, 0.5, 0])) wallQuad(corners[3], corners[0]);
      if (faces([-1, 0, 0], [ROOM_X, 0.5, 0])) wallQuad(corners[1], corners[2]);

      /* per-device boot state */
      const st = DEVICES.map((_, i) => {
        const cable = clamp((t - 0.9 - i * 0.16) / 0.75);
        const since = t - (0.9 + i * 0.16 + 0.75);
        const pop = cable >= 1 ? easeBack(since / 0.5) : 0;
        const online = since > 0.75;
        return { cable, pop, online, since };
      });
      const onlineCount = st.filter((s) => s.online).length;
      if (onlineCount !== lastOnline) {
        lastOnline = onlineCount;
        cbRef.current?.(onlineCount, DEVICES.length);
      }

      /* cables + packets (on the floor, under everything) */
      DEVICES.forEach((d, i) => {
        const s = st[i];
        if (s.cable <= 0) return;
        strokePath(i, s.cable, `rgba(${BLUE},0.16)`, 5);
        strokePath(i, s.cable, `rgba(${BLUE},${s.online ? 0.75 : 0.5})`, 1.5);
        if (s.cable < 1) {
          const h = pointAt(i, s.cable);
          const p = proj(h[0], h[1], h[2]);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.shadowColor = `rgba(${CYAN},1)`;
          ctx.shadowBlur = 14;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        if (s.online && !reduce) {
          const speed = 2.2 / paths[i].total;
          for (let k = 0; k < 2; k++) {
            const dir = (i + k) % 2 === 0;
            const f0 = (time * speed * (0.5 + 0.12 * k) + i * 0.37 + k * 0.5) % 1;
            for (let j = 0; j < 7; j++) {
              const ff = f0 - j * 0.018;
              if (ff < 0) break;
              const f = dir ? ff : 1 - ff;
              const v = pointAt(i, f);
              const p = proj(v[0], v[1], v[2]);
              ctx.beginPath();
              ctx.arc(p.x, p.y, Math.max(0.6, 2.6 - j * 0.3), 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${dir ? CYAN : VIOLET},${1 - j / 7})`;
              ctx.fill();
            }
          }
        }
      });

      /* floor effects: wi-fi coverage, camera view cones */
      DEVICES.forEach((d, i) => {
        const s = st[i];
        if (!s.online) return;
        if (d.kind === "ap") {
          for (let k = 0; k < 3; k++) {
            const ph = reduce ? (k + 1) / 3.2 : (time * 0.32 + k / 3 + i * 0.2) % 1;
            floorCircle(d.x, d.z, 0.3 + ph * 3.3);
            ctx.strokeStyle = `rgba(${CYAN},${(1 - ph) * 0.5})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
          floorCircle(d.x, d.z, 3.4);
          ctx.fillStyle = `rgba(${CYAN},0.035)`;
          ctx.fill();
        }
        if (d.kind === "cam") {
          const aim = Math.atan2(-d.z, -d.x) + (reduce ? 0 : Math.sin(time * 0.55 + i) * 0.42);
          const half = 0.3;
          const R = 5.2;
          const a = proj(d.x, 0.02, d.z);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          for (let k = 0; k <= 10; k++) {
            const ang = aim - half + (k / 10) * half * 2;
            const p = proj(d.x + Math.cos(ang) * R, 0.02, d.z + Math.sin(ang) * R);
            ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
          const far = proj(d.x + Math.cos(aim) * R, 0.02, d.z + Math.sin(aim) * R);
          const cg = ctx.createLinearGradient(a.x, a.y, far.x, far.y);
          cg.addColorStop(0, `rgba(${VIOLET},0.34)`);
          cg.addColorStop(1, `rgba(${VIOLET},0)`);
          ctx.fillStyle = cg;
          ctx.fill();
        }
      });

      /* solids, far to near */
      type Item = { z: number; draw: () => void };
      const items: Item[] = [];
      const depth = (x: number, y: number, z: number) => rot(x, y, z)[2];

      // core rack
      const coreK = easeBack((t - 0.25) / 0.7);
      if (coreK > 0.01) {
        items.push({
          z: depth(0, 1.2, 0),
          draw: () => {
            const h = 2.7 * coreK;
            const zf = box(0, 0, 0, 1.5, h, 1.15, { body: "18,24,38" });
            if (zf) {
              for (let r = 0; r < 7; r++) {
                const v = 0.12 + r * 0.115;
                const a = onQuad(zf, 0.12, v);
                const b = onQuad(zf, 0.88, v);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = "rgba(255,255,255,0.1)";
                ctx.lineWidth = 3;
                ctx.stroke();
                for (let k = 0; k < 4; k++) {
                  const on = reduce ? true : Math.sin(time * (3 + ((r * 7 + k * 3) % 5)) + r * 2.1 + k) > -0.2;
                  const p = onQuad(zf, 0.18 + k * 0.07, v);
                  ctx.beginPath();
                  ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
                  ctx.fillStyle = on ? `rgba(${k === 0 ? OKC : CYAN},0.95)` : "rgba(255,255,255,0.12)";
                  ctx.fill();
                }
              }
            }
            // halo on top
            const tp = proj(0, h + 0.02, 0);
            const hg = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, unit * 1.6);
            hg.addColorStop(0, `rgba(${CYAN},0.28)`);
            hg.addColorStop(1, "rgba(0,212,255,0)");
            ctx.fillStyle = hg;
            ctx.fillRect(tp.x - unit * 2, tp.y - unit * 2, unit * 4, unit * 4);
          },
        });
      }

      const label = (x: number, y: number, z: number, text: string, online: boolean, a: number) => {
        if (W < 700) return;
        const p = proj(x, y, z);
        ctx.font = `500 10px "JetBrains Mono", ui-monospace, monospace`;
        const w = ctx.measureText(text).width + 22;
        const lx = p.x - w / 2;
        const ly = p.y - 22;
        ctx.globalAlpha = a;
        ctx.fillStyle = "rgba(8,11,17,0.78)";
        ctx.beginPath();
        ctx.roundRect(lx, ly, w, 16, 5);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(lx + 8, ly + 8, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${online ? OKC : WARN})`;
        ctx.fill();
        ctx.fillStyle = "rgba(234,240,250,0.9)";
        ctx.textBaseline = "middle";
        ctx.fillText(text, lx + 15, ly + 8.5);
        ctx.globalAlpha = 1;
      };

      DEVICES.forEach((d, i) => {
        const s = st[i];
        if (s.pop <= 0.01) return;
        const k = s.pop;
        const la = clamp((s.since - 0.3) / 0.4) * 0.92;
        const lit = s.online ? 1 : 0.35;
        const flick = reduce ? 1 : 0.9 + Math.sin(time * 2 + i) * 0.1;
        if (d.kind === "ws") {
          items.push({
            z: depth(d.x, 0.6, d.z),
            draw: () => {
              box(d.x, 0, d.z, 1.3 * k, 0.6 * k, 0.72 * k, { alpha: 0.9 });
              box(d.x, 0.6 * k, d.z - 0.12, 0.98 * k, 0.64 * k, 0.07, { glow: "z", glowCol: CYAN, glowA: lit * flick });
              label(d.x, 1.3, d.z, d.label, s.online, la);
            },
          });
        } else if (d.kind === "pos") {
          items.push({
            z: depth(d.x, 0.6, d.z),
            draw: () => {
              box(d.x, 0, d.z, 0.7 * k, 0.95 * k, 0.7 * k, { alpha: 0.92 });
              box(d.x, 0.95 * k, d.z, 0.56 * k, 0.07, 0.5 * k, { glow: "top", glowCol: VIOLET, glowA: lit * flick });
              label(d.x, 1.15, d.z, d.label, s.online, la);
            },
          });
        } else if (d.kind === "srv") {
          items.push({
            z: depth(d.x, 0.4, d.z),
            draw: () => {
              const zf = box(d.x, 0, d.z, 1.0 * k, 0.62 * k, 1.0 * k, { body: "18,24,38" });
              if (zf) {
                for (let n = 0; n < 3; n++) {
                  const p = onQuad(zf, 0.2 + n * 0.14, 0.5);
                  ctx.beginPath();
                  ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
                  ctx.fillStyle = s.online ? `rgba(${n === 2 ? CYAN : OKC},0.95)` : `rgba(${WARN},0.9)`;
                  ctx.fill();
                }
              }
              label(d.x, 0.85, d.z, d.label, s.online, la);
            },
          });
        } else if (d.kind === "disp") {
          items.push({
            z: depth(d.x, 1.6, d.z),
            draw: () => {
              const zf = box(d.x, 0.95, d.z, 3.0 * k, 1.6 * k, 0.08, { glow: "z", glowCol: BLUE, glowA: lit * flick });
              if (zf) {
                // 2×2 video wall seams
                const a1 = onQuad(zf, 0.5, 0);
                const a2 = onQuad(zf, 0.5, 1);
                const b1 = onQuad(zf, 0, 0.5);
                const b2 = onQuad(zf, 1, 0.5);
                ctx.strokeStyle = "rgba(5,7,11,0.85)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(a1.x, a1.y);
                ctx.lineTo(a2.x, a2.y);
                ctx.moveTo(b1.x, b1.y);
                ctx.lineTo(b2.x, b2.y);
                ctx.stroke();
              }
              label(d.x, 2.85, d.z, d.label, s.online, la);
            },
          });
        } else if (d.kind === "ap") {
          items.push({
            z: depth(d.x, 2.5, d.z),
            draw: () => {
              floorCircle(d.x, d.z, 0.42 * k, 2.5);
              ctx.fillStyle = `rgba(${BODY},0.95)`;
              ctx.fill();
              ctx.strokeStyle = `rgba(${CYAN},${0.5 + 0.4 * lit})`;
              ctx.lineWidth = 1.6;
              ctx.stroke();
              const p = proj(d.x, 2.5, d.z);
              ctx.beginPath();
              ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
              ctx.fillStyle = s.online ? "#fff" : `rgb(${WARN})`;
              ctx.shadowColor = `rgba(${CYAN},1)`;
              ctx.shadowBlur = 12;
              ctx.fill();
              ctx.shadowBlur = 0;
              label(d.x, 2.75, d.z, d.label, s.online, la);
            },
          });
        } else {
          items.push({
            z: depth(d.x, 2.05, d.z),
            draw: () => {
              box(d.x, 2.05, d.z, 0.42 * k, 0.3 * k, 0.42 * k, { body: "26,34,52" });
              const p = proj(d.x, 2.2, d.z);
              ctx.beginPath();
              ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
              ctx.fillStyle = s.online ? `rgb(${VIOLET})` : `rgb(${WARN})`;
              ctx.shadowColor = `rgba(${VIOLET},1)`;
              ctx.shadowBlur = 12;
              ctx.fill();
              ctx.shadowBlur = 0;
              label(d.x, 2.55, d.z, d.label, s.online, la);
            },
          });
        }
      });

      items.sort((a, b) => a.z - b.z);
      for (const it of items) it.draw();
    };

    /* ---------- loop control ---------- */
    let raf = 0;
    let running = false;
    let inView = true;
    const loop = (now: number) => {
      frame(now);
      raf = running ? requestAnimationFrame(loop) : 0;
    };
    const setRunning = (on: boolean) => {
      if (reduce) return;
      if (on && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!on && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const boot = () => {
      if (bootAt < 0) bootAt = performance.now() + 250;
      if (reduce) frame(performance.now());
    };
    if (document.documentElement.dataset.preloaded === "1") boot();
    window.addEventListener("preloader:done", boot);
    const bootFallback = window.setTimeout(boot, 2600);

    const onResize = () => {
      resize();
      if (reduce) frame(performance.now());
    };
    resize();
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    const io = new IntersectionObserver((entries) => {
      inView = !!entries[0]?.isIntersecting;
      setRunning(inView && !document.hidden);
    });
    io.observe(canvas);
    const onVis = () => setRunning(inView && !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetYaw = (e.clientX / window.innerWidth - 0.5) * 0.36;
      targetPitch = (e.clientY / window.innerHeight - 0.5) * 0.12;
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    setRunning(true);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(bootFallback);
      window.removeEventListener("preloader:done", boot);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
