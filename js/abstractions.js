// 3D Monochrome Stipple / Point-Cloud Hero Abstractions (SYNRA-inspired)
// Modes:
//   "eclipse"  — 3D luminous stipple sphere / orbital core with converging data particles
//   "manifold" — 3D folded stipple topography / sculptural ribbon mesh in darkness
//   "lattice"  — 3D morphing stipple cloud -> structured 3-layer enterprise systems matrix

class HeroAbstraction {
  constructor(canvas, mode = "eclipse") {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.mode = mode;
    this.raf = null;
    this.time = 0;
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.points = this.buildPoints(mode);

    this._onResize = this.resize.bind(this);
    this._onMove = this.onPointerMove.bind(this);
    window.addEventListener("resize", this._onResize, { passive: true });
    window.addEventListener("pointermove", this._onMove, { passive: true });

    this.resize();
    this.start();
  }

  // Deterministic PRNG so visuals are repeatable and balanced
  rand(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  buildPoints(mode) {
    const pts = [];

    if (mode === "eclipse") {
      // 4,400 stipple micro-particles: crisp luminous halo sphere + subtle outer converging stream
      const total = 4400;
      for (let i = 0; i < total; i++) {
        const u = this.rand(i * 3 + 1);
        const v = this.rand(i * 3 + 2);
        const w = this.rand(i * 3 + 3);
        const isStream = i > 3850;

        // Spherical distribution concentrated gently near shell with organic stipple thickness
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const shellJitter = (w - 0.5) * 0.14 + (this.rand(i * 7 + 5) - 0.5) * 0.08;
        const r = isStream ? 1.18 + w * 0.42 : 0.96 + shellJitter;

        let x = r * Math.sin(phi) * Math.cos(theta);
        let y = r * Math.cos(phi);
        let z = r * Math.sin(phi) * Math.sin(theta);

        if (isStream) {
          // Subtle equatorial orbital dust halo
          y *= 0.24;
        }

        pts.push({
          x,
          y,
          z,
          phase: u * Math.PI * 2,
          size: isStream ? 0.8 + w * 0.65 : 0.72 + w * 0.95,
          isStream,
          shimmer: v
        });
      }
      return pts;
    }

    if (mode === "manifold") {
      // 5,200 stipple micro-particles forming an airy, sculptural 3D folded silk/architectural surface
      const cols = 104;
      const rows = 50;
      for (let r = 0; r < rows; r++) {
        const rv = r / (rows - 1); // 0..1 across width
        for (let c = 0; c < cols; c++) {
          const cu = c / (cols - 1); // 0..1 along length
          const idx = r * cols + c;
          const j1 = (this.rand(idx * 5 + 1) - 0.5) * 0.045;
          const j2 = (this.rand(idx * 5 + 2) - 0.5) * 0.045;
          const j3 = this.rand(idx * 5 + 3);

          pts.push({
            u: cu * 2 - 1, // -1..1
            v: rv * 2 - 1, // -1..1
            j1,
            j2,
            size: 0.68 + j3 * 0.9,
            shimmer: j3
          });
        }
      }
      return pts;
    }

    // "lattice": 3,800 stipple particles morphing smoothly between scattered nodes and 3 precision enterprise layers
    const layers = [-0.62, 0.0, 0.62]; // Data · Platform · Applied AI
    const grid = 28; // 28 x 28 x 3 = 2,352 plane points + vertical connectors & halo
    let idx = 0;
    for (let l = 0; l < layers.length; l++) {
      for (let gx = 0; gx < grid; gx++) {
        for (let gz = 0; gz < grid; gz++) {
          idx++;
          const tx = (gx / (grid - 1) - 0.5) * 1.55;
          const tz = (gz / (grid - 1) - 0.5) * 1.55;
          const ty = layers[l];

          // Edge & diagonal emphasis for architectural clarity
          const edge = Math.max(Math.abs(tx), Math.abs(tz)) > 0.64;
          const jitter = this.rand(idx * 3 + 1);
          if (!edge && jitter > 0.72) continue;

          // Dispersed legacy cloud coordinates
          const a1 = this.rand(idx * 7 + 2) * Math.PI * 2;
          const a2 = Math.acos(2 * this.rand(idx * 7 + 3) - 1);
          const cr = 0.75 + this.rand(idx * 7 + 4) * 0.95;

          pts.push({
            tx,
            ty,
            tz,
            cx: cr * Math.sin(a2) * Math.cos(a1),
            cy: cr * Math.cos(a2),
            cz: cr * Math.sin(a2) * Math.sin(a1),
            layer: l,
            edge,
            size: edge ? 1.05 + jitter * 0.55 : 0.72 + jitter * 0.65,
            phase: a1
          });
        }
      }
    }

    // Vertical governance spine connecting the 3 layers
    for (let i = 0; i < 420; i++) {
      const u = this.rand(i * 11 + 3);
      const ang = this.rand(i * 11 + 5) * Math.PI * 2;
      const rad = 0.04 + this.rand(i * 11 + 7) * 0.14;
      const ty = (u - 0.5) * 1.48;
      pts.push({
        tx: Math.cos(ang) * rad,
        ty,
        tz: Math.sin(ang) * rad,
        cx: Math.cos(ang) * (0.9 + u * 0.5),
        cy: ty * 1.2,
        cz: Math.sin(ang) * (0.9 + u * 0.5),
        layer: 3,
        edge: true,
        size: 0.9 + u * 0.6,
        phase: ang
      });
    }

    return pts;
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.w = Math.max(rect.width, 320);
    this.h = Math.max(rect.height, 260);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.reducedMotion) this.draw(0.8);
  }

  onPointerMove(e) {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    this.pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  draw(t) {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, w, h);

    this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.04;
    this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.04;

    const isWide = w > 880;
    const cx = isWide ? w * 0.74 : w * 0.52;
    const cy = isWide ? h * 0.45 : h * 0.42;
    const scale = isWide ? Math.min(w * 0.215, h * 0.37) : Math.min(w * 0.36, h * 0.28);

    // Subtle dark ambient halo behind sculpture
    const bgGlow = ctx.createRadialGradient(cx - scale * 0.22, cy - scale * 0.25, scale * 0.06, cx, cy, scale * 1.55);
    bgGlow.addColorStop(0, "rgba(210, 224, 255, 0.055)");
    bgGlow.addColorStop(0.55, "rgba(120, 145, 200, 0.018)");
    bgGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    if (this.mode === "eclipse") {
      this.drawEclipse(ctx, cx, cy, scale, t);
    } else if (this.mode === "manifold") {
      this.drawManifold(ctx, cx, cy, scale, t);
    } else {
      this.drawLattice(ctx, cx, cy, scale, t);
    }

    // Soft left protection so text always stays ultra-crisp on narrow viewports
    if (!isWide) {
      const mask = ctx.createLinearGradient(0, 0, 0, h);
      mask.addColorStop(0, "rgba(0,0,0,0.45)");
      mask.addColorStop(1, "rgba(0,0,0,0.75)");
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, w, h);
    }
  }

  drawEclipse(ctx, cx, cy, scale, t) {
    const rotY = t * 0.16 + this.pointer.x * 0.32;
    const rotX = 0.22 + this.pointer.y * 0.22;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    // Light vector from upper-left (SYNRA Image 2 crescent illumination)
    const lx = -0.62;
    const ly = -0.68;
    const lz = 0.4;

    const pts = this.points;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];

      // Subtle breathing micro-drift
      const pulse = 1 + Math.sin(t * 0.65 + p.phase) * (p.isStream ? 0.045 : 0.016);
      const x0 = p.x * pulse;
      const y0 = p.y * pulse;
      const z0 = p.z * pulse;

      // Rotate Y then X
      const x1 = x0 * cosY - z0 * sinY;
      const z1 = x0 * sinY + z0 * cosY;
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;

      const persp = 3.2 / (3.2 - z2 * 0.85);
      const sx = cx + x1 * scale * persp;
      const sy = cy + y2 * scale * persp;

      // Radial distance from center in screen space creates the signature hollow eclipse rim!
      const r2d = Math.hypot(x1, y2);
      const rimFactor = Math.pow(Math.min(1, r2d / 0.98), 2.15);

      // Directional crescent highlight (bright upper-left, deep shadowed lower-right)
      const dot = Math.max(0, x1 * lx + y2 * ly + z2 * lz);
      const depth = (z2 + 1.3) * 0.42;

      let alpha = (0.04 + rimFactor * 0.56) * (0.38 + dot * 1.15) * Math.max(0.22, depth);
      if (p.isStream) {
        alpha *= 0.58;
      }
      alpha = Math.min(0.95, Math.max(0.02, alpha));

      // Subtle cool-white tint on brightest rim particles
      const blueShift = dot > 0.65 && p.shimmer > 0.72;
      ctx.fillStyle = blueShift
        ? `rgba(186, 214, 255, ${alpha.toFixed(3)})`
        : `rgba(244, 245, 248, ${alpha.toFixed(3)})`;

      const sz = p.size * persp;
      ctx.fillRect(sx, sy, sz, sz);
    }
  }

  drawManifold(ctx, cx, cy, scale, t) {
    const rotY = -0.35 + Math.sin(t * 0.14) * 0.22 + this.pointer.x * 0.26;
    const rotX = 0.42 + Math.cos(t * 0.11) * 0.12 + this.pointer.y * 0.2;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const pts = this.points;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const u = p.u;
      const v = p.v;

      // Sculptural folded architectural ribbon surface (SYNRA Image 4 stipple aesthetic)
      const twist = u * 1.55 + Math.sin(u * 2.1 + t * 0.35) * 0.45;
      const fold = Math.sin(u * 3.1 - t * 0.42 + v * 1.4) * 0.34;
      const arch = Math.cos(v * Math.PI * 0.55) * 0.72;

      const x0 = u * 1.18 + Math.sin(twist) * v * 0.26 + p.j1;
      const y0 = v * 0.78 * Math.cos(twist * 0.65) + fold * 0.75 + p.j2;
      const z0 = Math.sin(twist) * arch + Math.cos(u * 2.4 + t * 0.3) * v * 0.36;

      // 3D rotation
      const x1 = x0 * cosY - z0 * sinY;
      const z1 = x0 * sinY + z0 * cosY;
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;

      const persp = 3.4 / (3.4 - z2 * 0.75);
      const sx = cx + x1 * scale * 0.92 * persp;
      const sy = cy + y2 * scale * 0.95 * persp;

      // Highlight bright ridges along fold crests, deep darkness in valleys
      const crest = Math.pow(Math.max(0, 0.5 + 0.5 * Math.cos(u * 3.1 - t * 0.42 + v * 1.4)), 1.9);
      const edgeFade = (1 - Math.pow(Math.abs(u), 2.4)) * (1 - Math.pow(Math.abs(v), 2.8));
      const depth = Math.max(0.18, (z2 + 1.4) * 0.42);

      let alpha = (0.06 + crest * 0.78) * Math.max(0.12, edgeFade) * depth;
      alpha = Math.min(0.95, Math.max(0.015, alpha));

      const cool = crest > 0.74 && p.shimmer > 0.76;
      ctx.fillStyle = cool
        ? `rgba(174, 206, 255, ${alpha.toFixed(3)})`
        : `rgba(246, 247, 250, ${alpha.toFixed(3)})`;

      const sz = p.size * (0.8 + crest * 0.45) * persp;
      ctx.fillRect(sx, sy, sz, sz);
    }
  }

  drawLattice(ctx, cx, cy, scale, t) {
    // Slow smooth morph between structured 3-layer architecture (mostly ordered) & breathing expansion
    const morphRaw = 0.5 + 0.5 * Math.sin(t * 0.38 - 0.6);
    const ordered = 0.72 + 0.28 * (morphRaw * morphRaw * (3 - 2 * morphRaw));
    const scatter = 1 - ordered;

    const rotY = 0.78 + t * 0.14 + this.pointer.x * 0.3;
    const rotX = 0.48 + this.pointer.y * 0.2;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const pts = this.points;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];

      const wave = Math.sin(t * 0.9 + p.phase) * 0.03 * (p.layer === 3 ? 0.5 : 1);
      const x0 = p.tx * ordered + p.cx * scatter;
      const y0 = (p.ty + wave) * ordered + p.cy * scatter;
      const z0 = p.tz * ordered + p.cz * scatter;

      const x1 = x0 * cosY - z0 * sinY;
      const z1 = x0 * sinY + z0 * cosY;
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;

      const persp = 3.5 / (3.5 - z2 * 0.75);
      const sx = cx + x1 * scale * 0.95 * persp;
      const sy = cy + y2 * scale * 0.95 * persp;

      const depth = Math.max(0.2, (z2 + 1.6) * 0.38);
      const isSpine = p.layer === 3;
      const alpha = Math.min(
        0.95,
        (isSpine ? 0.78 : p.edge ? 0.68 : 0.36) * depth * (0.75 + ordered * 0.3)
      );

      ctx.fillStyle = isSpine
        ? `rgba(130, 182, 255, ${alpha.toFixed(3)})`
        : `rgba(244, 245, 248, ${alpha.toFixed(3)})`;

      const sz = p.size * persp;
      ctx.fillRect(sx, sy, sz, sz);
    }
  }

  start() {
    if (this.reducedMotion) {
      this.draw(0.8);
      return;
    }
    const loop = () => {
      this.time += 0.012;
      this.draw(this.time);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("pointermove", this._onMove);
  }
}

window.HeroAbstraction = HeroAbstraction;
