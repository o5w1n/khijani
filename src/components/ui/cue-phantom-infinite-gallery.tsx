"use client";

/**
 * Tailored from Cue Foundations · Phantom Infinite Gallery (cue129)
 * Adapted for Khijani Africa's warm light editorial aesthetic (#f4f1ea paper,
 * #11482a deep forest green, #c89116 gold) with no dark background, spotlight,
 * or vignette.
 */

import { useEffect, useMemo, useRef } from "react";

export type PhantomGalleryItem = {
  src: string;
  title: string;
  subtitle: string;
  desc: string;
  chapterId: string;
};

const CFG = {
  desktopCellSize: 236,
  mobileCellSize: 176,
  cellGutter: 14,
  cellPadding: 10,
  metaGap: 10,
  arcAmount: 0.52,
  arcMaxAngleDeg: 22,
  arcAxis: "horizontal" as "horizontal" | "vertical",
  edgeFade: 0.2,
  parallaxEnabled: true,
  parallaxStrength: 0.08,
  parallaxEase: 0.12,
  parallaxWhileDragging: false,
  inertiaEnabled: true,
  throwFriction: 0.92,
  throwVelocityScale: 1,
  throwMinSpeed: 80,
  throwMaxSpeed: 2400,
  zoomValue: 0.72,
  DRAG_THRESHOLD: 4,
  PRESS_ZOOM_DELAY: 140,
};

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

const toRad = (d: number) => (d * Math.PI) / 180;

function computePinnedOffset(
  prevSize: number,
  nextSize: number,
  pivot: { x: number; y: number },
  prevOffset: { x: number; y: number }
) {
  const worldX = (pivot.x - prevOffset.x) / prevSize;
  const worldY = (pivot.y - prevOffset.y) / prevSize;
  return { x: pivot.x - worldX * nextSize, y: pivot.y - worldY * nextSize };
}

function calcArcTransform(opts: {
  cellCenterX: number;
  cellCenterY: number;
  viewportW: number;
  viewportH: number;
  arcAxis: "horizontal" | "vertical";
  arcMaxAngleDeg: number;
  arcAmount: number;
}) {
  const {
    cellCenterX,
    cellCenterY,
    viewportW,
    viewportH,
    arcAxis,
    arcMaxAngleDeg,
    arcAmount,
  } = opts;
  const maxAngle = toRad(arcMaxAngleDeg) * clamp(arcAmount, 0, 1);
  if (maxAngle === 0 || viewportW === 0 || viewportH === 0) {
    return { z: 0, yawDeg: 0, pitchDeg: 0, edgeFactor: 0 };
  }
  if (arcAxis === "horizontal") {
    const dx = (cellCenterX - viewportW / 2) / (viewportW / 2);
    const angle = dx * maxAngle;
    const radius = viewportW / (2 * Math.sin(Math.max(0.001, maxAngle)));
    const z = -radius * (Math.cos(angle) - 1);
    const yawDeg = -(angle * 180) / Math.PI;
    return { z, yawDeg, pitchDeg: 0, edgeFactor: Math.min(1, Math.abs(dx)) };
  }
  const dy = (cellCenterY - viewportH / 2) / (viewportH / 2);
  const angle = dy * maxAngle;
  const radius = viewportH / (2 * Math.sin(Math.max(0.001, maxAngle)));
  const z = -radius * (Math.cos(angle) - 1);
  const pitchDeg = (angle * 180) / Math.PI;
  return { z, yawDeg: 0, pitchDeg, edgeFactor: Math.min(1, Math.abs(dy)) };
}

function rotateItemsForChapter(
  items: PhantomGalleryItem[],
  initialChapterId?: string
): PhantomGalleryItem[] {
  if (!initialChapterId || items.length === 0) return items;
  const idx = items.findIndex((item) => item.chapterId === initialChapterId);
  if (idx <= 0) return items;
  return [...items.slice(idx), ...items.slice(0, idx)];
}

export default function PhantomGallery({
  items,
  initialChapterId,
}: {
  items: PhantomGalleryItem[];
  initialChapterId?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const focusCardRef = useRef<HTMLDivElement>(null);
  const focusDimRef = useRef<HTMLDivElement>(null);
  const focusImgRef = useRef<HTMLImageElement>(null);
  const focusTitleRef = useRef<HTMLSpanElement>(null);
  const focusSubtitleRef = useRef<HTMLSpanElement>(null);
  const focusDescRef = useRef<HTMLSpanElement>(null);
  const focusCaretRef = useRef<HTMLSpanElement>(null);

  const orderedItems = useMemo(
    () => rotateItemsForChapter(items, initialChapterId),
    [items, initialChapterId]
  );

  useEffect(() => {
    if (orderedItems.length === 0) return;

    const stage = stageRef.current!;
    const grid = gridRef.current!;
    const focusDim = focusDimRef.current!;
    const focusCard = focusCardRef.current!;
    const focusImg = focusImgRef.current!;
    const focusTitle = focusTitleRef.current!;
    const focusSubtitle = focusSubtitleRef.current!;
    const focusDesc = focusDescRef.current!;
    const focusCaret = focusCaretRef.current!;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const getBaseCellSize = () =>
      stage.clientWidth < 640 ? CFG.mobileCellSize : CFG.desktopCellSize;

    let baseCellSize = getBaseCellSize();
    let viewport = {
      w: stage.clientWidth || window.innerWidth,
      h: stage.clientHeight || window.innerHeight,
    };

    /* Center tile (0, 0) in the stage on mount so the selected chapter leads cleanly. */
    const initialOffset = {
      x: viewport.w / 2 - baseCellSize / 2,
      y: viewport.h / 2 - baseCellSize / 2,
    };

    let offset = { ...initialOffset };
    let targetOffset = { ...initialOffset };
    let inertia = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };
    const mouseOffset = { x: 0, y: 0 };
    let targetMouseOff = { x: 0, y: 0 };
    let currentCellSize = baseCellSize;
    let targetCellSize = baseCellSize;
    let isPressing = false;
    let isDragging = false;
    let inertiaActive = false;
    let pressPos = { x: 0, y: 0 };
    let startOffset = { x: 0, y: 0 };
    let lastMove = { x: 0, y: 0, t: performance.now() };
    let pressTimer: number | null = null;
    let lastTime = performance.now();
    let rafId = 0;
    let tiltRafId = 0;

    const cellCache: Record<string, HTMLDivElement> = {};

    function ensureCell(gx: number, gy: number) {
      const key = `${gx}-${gy}`;
      let el = cellCache[key];
      if (!el) {
        el = document.createElement("div");
        el.className = "pg-cell";
        const thumb = document.createElement("div");
        thumb.className = "pg-thumb";
        const meta = document.createElement("div");
        meta.className = "pg-meta";
        const title = document.createElement("span");
        title.className = "pg-title";
        const subtitle = document.createElement("span");
        subtitle.className = "pg-subtitle";
        meta.appendChild(title);
        meta.appendChild(subtitle);
        el.appendChild(thumb);
        el.appendChild(meta);
        grid.appendChild(el);
        cellCache[key] = el;
      }
      return el;
    }

    function render() {
      const cellStride = currentCellSize;
      const cardExtent = Math.max(80, cellStride - CFG.cellGutter);
      const halfGutter = CFG.cellGutter / 2;

      const visibleCols = Math.ceil(viewport.w / cellStride) + 6;
      const visibleRows = Math.ceil(viewport.h / cellStride) + 6;
      const effectiveOffsetX = offset.x + mouseOffset.x + inertia.x;
      const effectiveOffsetY = offset.y + mouseOffset.y + inertia.y;
      const startX = Math.floor(-effectiveOffsetX / cellStride) - 3;
      const startY = Math.floor(-effectiveOffsetY / cellStride) - 3;
      const active = new Set<string>();
      const count = orderedItems.length;

      for (let y = startY; y < startY + visibleRows; y++) {
        for (let x = startX; x < startX + visibleCols; x++) {
          const rawIdx = (x + y * 5) % count;
          const idx = rawIdx < 0 ? rawIdx + count : rawIdx;
          const item = orderedItems[idx];
          const key = `${x}-${y}`;
          active.add(key);
          const el = ensureCell(x, y);

          const tileLeft = x * cellStride + effectiveOffsetX + halfGutter;
          const tileTop = y * cellStride + effectiveOffsetY + halfGutter;
          const cx = tileLeft + cardExtent / 2;
          const cy = tileTop + cardExtent / 2;

          const { z, yawDeg, pitchDeg, edgeFactor } = reducedMotion
            ? { z: 0, yawDeg: 0, pitchDeg: 0, edgeFactor: 0 }
            : calcArcTransform({
                cellCenterX: cx,
                cellCenterY: cy,
                viewportW: viewport.w,
                viewportH: viewport.h,
                arcAxis: CFG.arcAxis,
                arcMaxAngleDeg: CFG.arcMaxAngleDeg,
                arcAmount: CFG.arcAmount,
              });
          const scale = reducedMotion
            ? 1
            : 1 - CFG.edgeFade * (edgeFactor * edgeFactor);
          const opacity = reducedMotion
            ? 1
            : 1 - 0.32 * (edgeFactor * CFG.arcAmount);

          el.style.left = tileLeft + "px";
          el.style.top = tileTop + "px";
          el.style.width = cardExtent + "px";
          el.style.height = cardExtent + "px";
          el.style.padding = CFG.cellPadding + "px";
          el.style.transform = `translate3d(0, 0, ${z}px) rotateY(${yawDeg}deg) rotateX(${pitchDeg}deg) scale(${scale})`;
          el.style.opacity = String(opacity);

          if (el.dataset.src !== item.src) {
            el.dataset.src = item.src;
            el.dataset.title = item.title;
            el.dataset.subtitle = item.subtitle;
            el.dataset.desc = item.desc;

            const thumb = el.querySelector<HTMLDivElement>(".pg-thumb")!;
            thumb.style.backgroundImage = `url("${encodeURI(item.src)}")`;
            thumb.style.marginBottom = CFG.metaGap + "px";
            const titleEl = el.querySelector<HTMLSpanElement>(".pg-title");
            const subtitleEl = el.querySelector<HTMLSpanElement>(".pg-subtitle");
            if (titleEl) titleEl.textContent = item.title;
            if (subtitleEl) subtitleEl.textContent = item.subtitle;
          }
        }
      }

      for (const key in cellCache) {
        if (!active.has(key)) {
          cellCache[key].remove();
          delete cellCache[key];
        }
      }
    }

    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      currentCellSize += (targetCellSize - currentCellSize) * 0.15;
      if (Math.abs(currentCellSize - targetCellSize) < 0.05) {
        currentCellSize = targetCellSize;
      }

      if (!isDragging) {
        offset.x += (targetOffset.x - offset.x) * 0.15;
        offset.y += (targetOffset.y - offset.y) * 0.15;
        if (Math.abs(offset.x - targetOffset.x) < 0.1) offset.x = targetOffset.x;
        if (Math.abs(offset.y - targetOffset.y) < 0.1) offset.y = targetOffset.y;
      }

      if (CFG.inertiaEnabled && !reducedMotion && inertiaActive) {
        const f = Math.pow(CFG.throwFriction, dt * 60);
        velocity.x *= f;
        velocity.y *= f;
        const speed = Math.hypot(velocity.x, velocity.y);
        if (speed < 1) {
          inertiaActive = false;
          velocity = { x: 0, y: 0 };
        }
        inertia.x += velocity.x * dt;
        inertia.y += velocity.y * dt;
      }

      const applyPa =
        !reducedMotion &&
        CFG.parallaxEnabled &&
        (CFG.parallaxWhileDragging || !isDragging);
      const paTx = applyPa ? targetMouseOff.x : 0;
      const paTy = applyPa ? targetMouseOff.y : 0;
      mouseOffset.x += (paTx - mouseOffset.x) * CFG.parallaxEase;
      mouseOffset.y += (paTy - mouseOffset.y) * CFG.parallaxEase;

      render();
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    function commitInertiaToBase() {
      offset = { x: offset.x + inertia.x, y: offset.y + inertia.y };
      targetOffset = { ...offset };
      inertia = { x: 0, y: 0 };
      inertiaActive = false;
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (inertiaActive || inertia.x !== 0 || inertia.y !== 0) {
        commitInertiaToBase();
      }
      stage.setPointerCapture(e.pointerId);
      isPressing = true;
      isDragging = false;
      stage.classList.remove("dragging");
      lastMove = { x: e.clientX, y: e.clientY, t: performance.now() };
      velocity = { x: 0, y: 0 };
      pressPos = { x: e.clientX, y: e.clientY };
      startOffset = { ...offset };

      if (pressTimer) clearTimeout(pressTimer);
      pressTimer = window.setTimeout(() => {
        if (!isDragging && isPressing) {
          const pivot = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
          const newSize = baseCellSize * CFG.zoomValue;
          const visibleOff = {
            x: offset.x + inertia.x,
            y: offset.y + inertia.y,
          };
          const pinned = computePinnedOffset(
            currentCellSize,
            newSize,
            pivot,
            visibleOff
          );
          targetCellSize = newSize;
          targetOffset = pinned;
        }
      }, CFG.PRESS_ZOOM_DELAY);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isPressing) {
        const now = performance.now();
        const dt = Math.max(0.001, (now - lastMove.t) / 1000);
        const dx = e.clientX - lastMove.x;
        const dy = e.clientY - lastMove.y;
        const vx = clamp(
          (dx / dt) * CFG.throwVelocityScale,
          -CFG.throwMaxSpeed,
          CFG.throwMaxSpeed
        );
        const vy = clamp(
          (dy / dt) * CFG.throwVelocityScale,
          -CFG.throwMaxSpeed,
          CFG.throwMaxSpeed
        );
        velocity.x = vx * 0.6 + velocity.x * 0.4;
        velocity.y = vy * 0.6 + velocity.y * 0.4;
        lastMove = { x: e.clientX, y: e.clientY, t: now };
      }

      const suppressPa = isPressing || isDragging;
      if (
        !reducedMotion &&
        CFG.parallaxEnabled &&
        (CFG.parallaxWhileDragging || !isDragging) &&
        !suppressPa
      ) {
        const rect = stage.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        targetMouseOff.x = (cx - mx) * CFG.parallaxStrength;
        targetMouseOff.y = (cy - my) * CFG.parallaxStrength;
      }

      if (!isPressing) return;
      const dx = e.clientX - pressPos.x;
      const dy = e.clientY - pressPos.y;
      if (!isDragging && Math.hypot(dx, dy) > CFG.DRAG_THRESHOLD) {
        isDragging = true;
        stage.classList.add("dragging");
        startOffset = { ...offset };
      }
      if (isDragging) {
        offset.x = startOffset.x + dx;
        offset.y = startOffset.y + dy;
        targetOffset = { ...offset };
      }
    };

    let focusOn = false;
    let focusCell: HTMLDivElement | null = null;
    let typeTimer: number | null = null;

    const stopTypewriter = () => {
      if (typeTimer) {
        clearTimeout(typeTimer);
        typeTimer = null;
      }
      focusCaret.hidden = true;
    };

    const typewriter = (snap: {
      title: string;
      subtitle: string;
      desc: string;
    }) => {
      stopTypewriter();
      if (reducedMotion) {
        focusTitle.textContent = snap.title;
        focusSubtitle.textContent = snap.subtitle;
        focusDesc.textContent = snap.desc;
        return;
      }
      focusTitle.textContent = "";
      focusSubtitle.textContent = "";
      focusDesc.textContent = "";
      focusCaret.hidden = false;
      const parts = [
        { el: focusTitle, text: snap.title, speed: 38 },
        { el: focusSubtitle, text: snap.subtitle, speed: 32 },
        { el: focusDesc, text: snap.desc, speed: 18 },
      ];
      let pi = 0;
      let ci = 0;
      const step = () => {
        if (pi >= parts.length) {
          typeTimer = window.setTimeout(() => {
            focusCaret.hidden = true;
          }, 400);
          return;
        }
        const p = parts[pi];
        if (ci < p.text.length) {
          p.el.textContent += p.text[ci++];
          typeTimer = window.setTimeout(step, p.speed + Math.random() * 16);
        } else {
          pi++;
          ci = 0;
          typeTimer = window.setTimeout(step, 120);
        }
      };
      step();
    };

    function computeFinalSize() {
      const w =
        window.innerWidth < 640
          ? Math.min(window.innerWidth * 0.88, 360)
          : Math.min(window.innerWidth * 0.5, 520);
      const h = Math.min(window.innerHeight * 0.78, w * 1.12);
      return { w, h };
    }

    function openFocus(cell: HTMLDivElement) {
      const rect = cell.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const { w: finalW, h: finalH } = computeFinalSize();
      const initScale = rect.width / finalW;

      const snap = {
        src: cell.dataset.src || "",
        title: cell.dataset.title || "",
        subtitle: cell.dataset.subtitle || "",
        desc: cell.dataset.desc || "",
      };
      focusImg.src = snap.src;
      focusImg.alt = snap.desc
        ? `${snap.title} — ${snap.desc}`
        : snap.title;
      focusTitle.textContent = "";
      focusSubtitle.textContent = "";
      focusDesc.textContent = "";

      focusCard.style.width = finalW + "px";
      focusCard.style.height = finalH + "px";
      focusCard.style.transition = "none";
      focusCard.style.left = cx + "px";
      focusCard.style.top = cy + "px";
      focusCard.style.transform = `translate(-50%, -50%) scale(${initScale})`;
      focusCard.style.opacity = "0";
      void focusCard.offsetHeight;
      focusCard.style.transition = reducedMotion
        ? "opacity 0.15s ease"
        : "left 0.55s cubic-bezier(0.22, 1, 0.36, 1), " +
          "top 0.55s cubic-bezier(0.22, 1, 0.36, 1), " +
          "transform 0.6s cubic-bezier(0.34, 1.25, 0.64, 1), " +
          "opacity 0.3s ease";
      focusCard.style.opacity = "1";
      focusCard.style.left = window.innerWidth / 2 + "px";
      focusCard.style.top = window.innerHeight / 2 + 16 + "px";
      focusCard.style.transform = "translate(-50%, -50%) scale(1)";

      focusDim.classList.add("on");
      focusCard.classList.add("on");
      document.body.classList.add("pg-focused");
      focusOn = true;
      focusCell = cell;

      window.setTimeout(
        () => {
          if (!focusOn) return;
          typewriter(snap);
        },
        reducedMotion ? 0 : 420
      );
    }

    function closeFocus() {
      if (!focusOn) return;
      stopTypewriter();
      cancelAnimationFrame(tiltRafId);
      const finalW = parseFloat(focusCard.style.width) || 400;
      let toLeft: number;
      let toTop: number;
      let toScale: number;
      if (focusCell && document.body.contains(focusCell)) {
        const rect = focusCell.getBoundingClientRect();
        toLeft = rect.left + rect.width / 2;
        toTop = rect.top + rect.height / 2;
        toScale = rect.width / finalW;
      } else {
        toLeft = window.innerWidth / 2;
        toTop = window.innerHeight / 2;
        toScale = 0.35;
      }
      focusCard.style.left = toLeft + "px";
      focusCard.style.top = toTop + "px";
      focusCard.style.transform = `translate(-50%, -50%) scale(${toScale})`;
      focusCard.style.opacity = "0";
      focusDim.classList.remove("on");
      document.body.classList.remove("pg-focused");
      window.setTimeout(() => focusCard.classList.remove("on"), 400);
      focusOn = false;
      focusCell = null;
    }

    function handleClick(e: PointerEvent) {
      if (focusOn) {
        closeFocus();
        return;
      }
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const cell = hit?.closest(".pg-cell");
      if (cell) openFocus(cell as HTMLDivElement);
    }

    const endPress = (e?: PointerEvent) => {
      const wasDragging = isDragging;
      isPressing = false;
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      const speed = Math.hypot(velocity.x, velocity.y);
      if (CFG.inertiaEnabled && !reducedMotion && speed >= CFG.throwMinSpeed) {
        inertiaActive = true;
      } else {
        inertiaActive = false;
        inertia = { x: 0, y: 0 };
      }
      isDragging = false;
      stage.classList.remove("dragging");

      const pivot = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
      const visibleOff = {
        x: offset.x + inertia.x,
        y: offset.y + inertia.y,
      };
      const pinnedBack = computePinnedOffset(
        currentCellSize,
        baseCellSize,
        pivot,
        visibleOff
      );
      targetMouseOff = { x: 0, y: 0 };
      targetCellSize = baseCellSize;
      targetOffset = pinnedBack;

      if (!wasDragging && e && e.type === "pointerup") {
        handleClick(e);
      }
    };

    const onPointerLeave = () => {
      targetMouseOff = { x: 0, y: 0 };
    };

    let tiltRX = 0;
    let tiltRY = 0;
    let tiltTX = 0;
    let tiltTY = 0;

    function tiltTick() {
      if (!focusOn || reducedMotion) return;
      tiltRX += (tiltTX - tiltRX) * 0.14;
      tiltRY += (tiltTY - tiltRY) * 0.14;
      focusCard.style.transform = `translate(-50%, -50%) rotateX(${tiltRX}deg) rotateY(${tiltRY}deg) scale(1)`;
      tiltRafId = requestAnimationFrame(tiltTick);
    }

    const onTiltMove = (e: MouseEvent) => {
      if (!focusOn || reducedMotion) return;
      const rect = focusCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const cl = (v: number) => Math.max(-1.2, Math.min(1.2, v));
      tiltTY = cl(dx) * 8;
      tiltTX = -cl(dy) * 8;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusOn) {
        closeFocus();
      }
    };

    const onResize = () => {
      baseCellSize = getBaseCellSize();
      targetCellSize = baseCellSize;
      viewport = {
        w: stage.clientWidth || window.innerWidth,
        h: stage.clientHeight || window.innerHeight,
      };
    };

    const focusObserver = new MutationObserver(() => {
      if (focusCard.classList.contains("on") && focusOn && !reducedMotion) {
        tiltRX = 0;
        tiltRY = 0;
        tiltTX = 0;
        tiltTY = 0;
        tiltRafId = requestAnimationFrame(tiltTick);
      }
    });
    focusObserver.observe(focusCard, {
      attributes: true,
      attributeFilter: ["class"],
    });

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endPress);
    stage.addEventListener("pointercancel", endPress);
    stage.addEventListener("pointerleave", onPointerLeave);
    focusCard.addEventListener("click", closeFocus);
    focusDim.addEventListener("click", closeFocus);
    window.addEventListener("mousemove", onTiltMove);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(tiltRafId);
      stopTypewriter();
      focusObserver.disconnect();
      document.body.classList.remove("pg-focused");
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endPress);
      stage.removeEventListener("pointercancel", endPress);
      stage.removeEventListener("pointerleave", onPointerLeave);
      focusCard.removeEventListener("click", closeFocus);
      focusDim.removeEventListener("click", closeFocus);
      window.removeEventListener("mousemove", onTiltMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      for (const key in cellCache) {
        cellCache[key].remove();
      }
    };
  }, [orderedItems]);

  return (
    <>
      <div
        id="pg-stage"
        ref={stageRef}
        aria-label="Interactive journey photo archive"
      >
        <div id="pg-grid" ref={gridRef} />
      </div>

      <div id="pg-focus-dim" ref={focusDimRef} aria-hidden="true" />
      <div
        id="pg-focus-card"
        ref={focusCardRef}
        role="dialog"
        aria-modal="true"
        aria-label="Expanded gallery frame"
      >
        <div className="pg-focus-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="pg-focus-img" ref={focusImgRef} alt="" />
        </div>
        <div className="pg-cap">
          <div className="pg-cap-head">
            <span ref={focusTitleRef} className="pg-cap-title" />
            <span ref={focusSubtitleRef} className="pg-cap-subtitle" />
          </div>
          <div className="pg-cap-desc">
            <span ref={focusDescRef} />
            <span ref={focusCaretRef} className="pg-caret" hidden />
          </div>
        </div>
      </div>

      <style>{`
        #pg-stage {
          position: relative;
          width: 100%;
          height: calc(100dvh - 4rem);
          background: var(--paper, #f4f1ea);
          overflow: hidden;
          touch-action: none;
          cursor: grab;
          user-select: none;
          perspective: 1100px;
          transform-style: preserve-3d;
        }
        #pg-stage.dragging { cursor: grabbing; }
        #pg-grid {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
        }
        .pg-cell {
          position: absolute;
          background-color: var(--paper-deep, #ebe5d8);
          border: 1px solid rgba(24, 28, 24, 0.12);
          border-radius: 2px;
          cursor: pointer;
          transition: background-color 0.25s ease, border-color 0.25s ease;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          transform-style: preserve-3d;
          will-change: transform, opacity;
        }
        .pg-cell:hover {
          background-color: rgba(17, 72, 42, 0.12);
          border-color: var(--green-deep, #11482a);
        }
        .pg-thumb {
          flex: 1;
          background-size: cover;
          background-position: center;
          border-radius: 1px;
        }
        .pg-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .pg-title {
          font-weight: 700;
          color: var(--green-deep, #11482a);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pg-subtitle {
          color: var(--ink-faint, #596057);
          flex-shrink: 0;
        }

        #pg-focus-dim {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 60;
          background: rgba(244, 241, 234, 0.84);
          backdrop-filter: blur(6px);
          opacity: 0;
          transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #pg-focus-dim.on {
          opacity: 1;
          pointer-events: auto;
          cursor: pointer;
        }

        #pg-focus-card {
          position: fixed;
          z-index: 65;
          display: flex;
          flex-direction: column;
          border-radius: 2px;
          overflow: hidden;
          background: var(--green-deep, #11482a);
          border: 1px solid rgba(24, 28, 24, 0.16);
          opacity: 0;
          pointer-events: none;
          box-shadow: 0 28px 70px -20px rgba(17, 72, 42, 0.28);
          transform-style: preserve-3d;
        }
        #pg-focus-card.on {
          pointer-events: auto;
          cursor: pointer;
        }
        .pg-focus-media {
          position: relative;
          flex: 1;
          min-height: 0;
          background: var(--paper-deep, #ebe5d8);
          overflow: hidden;
        }
        #pg-focus-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transform: translateZ(0);
        }
        .pg-cap {
          padding: 14px 18px 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-family: var(--font-mono), ui-monospace, monospace;
          border-top: 1px solid rgba(244, 241, 234, 0.15);
        }
        .pg-cap-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .pg-cap-title {
          font-weight: 700;
          color: var(--gold, #c89116);
        }
        .pg-cap-subtitle {
          color: rgba(244, 241, 234, 0.72);
        }
        .pg-cap-desc {
          font-size: 12px;
          line-height: 1.55;
          color: rgba(244, 241, 234, 0.92);
          min-height: 1.55em;
        }
        .pg-caret {
          display: inline-block;
          width: 6px;
          height: 12px;
          background: var(--gold, #c89116);
          vertical-align: middle;
          margin-left: 3px;
          animation: pg-caret-blink 0.8s steps(1) infinite;
        }
        @keyframes pg-caret-blink { 50% { opacity: 0; } }

        body.pg-focused { perspective: 1400px; }

        @media (prefers-reduced-motion: reduce) {
          .pg-cell { transition: none !important; }
        }
      `}</style>
    </>
  );
}
