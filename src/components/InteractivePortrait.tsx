import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { isSoundEnabled, playPortraitSound, setSoundEnabled } from '../utils/sound';

interface InteractivePortraitProps {
  docked?: boolean;
  activeSection?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform vec2 u_origin;
  uniform vec2 u_offset;
  uniform float u_radius;
  uniform vec2 u_imgAspect;
  varying vec2 v_uv;

  void main() {
    vec2 uv = v_uv;
    vec2 delta = uv - u_origin;
    float distSq = dot(delta, delta);
    float falloff = exp(-distSq / max(0.002, u_radius * u_radius));

    // Subtle organic bulge + directional elastic pull
    vec2 warped = uv - u_offset * falloff;

    // Cover crop matching object-position: center 18%
    vec2 coverUv = (warped - vec2(0.5, 0.18)) * u_imgAspect + vec2(0.5, 0.18);

    // Clamp cleanly to avoid edge artifacts
    coverUv = clamp(coverUv, vec2(0.001), vec2(0.999));
    gl_FragColor = texture2D(u_tex, coverUv);
  }
`;

const SPEECH_LINES = {
  ar: {
    hover: [
      'أهلاً! جرّب تسحب الصورة أو تضغط عليها 👋',
      'فحصت الموقع ده؟ مفيش ولا Bug واحد!',
      'Postman شغال والـ API راجع 200 OK ✓',
      'التفاصيل الصغيرة هي اللي بتفرق في الجودة.',
    ],
    pull: [
      'إيه ده! بتعمل Stress Testing للصورة؟ 😂',
      'على مهلك! دي مرونة عالية مش Bug!',
      'شد كمان، الـ Regression Test هيعدي برضه!',
    ],
    release: [
      'بووينج! رجعت سليمة 100% — Passed ✓',
      'أحلى Elastic UI test شفته النهاردة 😄',
      'ثابتة ومستقرة زي الـ Production Build!',
    ],
    poke: [
      'أحلى نقرة! الـ UI Test شغال بنجاح ✓',
      'كشف الأخطاء شغال 24/7 بدون توقف ⚡',
      'جرّب تسحب الصورة بالماوس كمان! 👇',
    ],
    wake: ['صحيت! فيه Build جديد محتاج اختبار؟ ⚡'],
    sections: {
      experience: 'دي رحلتي العملية في ضمان الجودة 👇',
      projects: 'مشاريع حقيقية اختبرتها من البداية للنهاية 🚀',
      skills: 'الأدوات والمهارات اللي بشتغل بيها كل يوم 🛠️',
      contact: 'مستني رسالتك.. ابعتلي ونتكلم في مشروعك ✉️',
    } as Record<string, string>,
  },
  en: {
    hover: [
      'Hey! Try dragging or poking my photo 👋',
      'Zero critical bugs escaped on my watch!',
      'Postman says 200 OK — all systems green ✓',
      'Great software lives in the edge cases.',
    ],
    pull: [
      'Whoa! Running a Stress Test on me? 😂',
      'Easy there — that elasticity is a feature, not a bug!',
      'Stretch all you want, regression still passes!',
    ],
    release: [
      'Boing! Snapped right back — Status: PASSED ✓',
      'Smooth elastic physics verified 😄',
      'As resilient as a well-tested production release!',
    ],
    poke: [
      'Nice poke! UI responsiveness: PASSED ✓',
      'Bug-hunting radar is always online ⚡',
      'Try dragging the photo too for elastic physics! 👇',
    ],
    wake: ['I am awake! Got a new build to test? ⚡'],
    sections: {
      experience: 'Here is my QA/QC journey so far 👇',
      projects: 'Real products tested end-to-end 🚀',
      skills: 'My daily QA toolkit & methodologies 🛠️',
      contact: 'Got a role or project? Drop me a message ✉️',
    } as Record<string, string>,
  },
};

interface WarpEngine {
  render: (originX: number, originY: number, offsetX: number, offsetY: number, radius: number) => void;
  resize: (w: number, h: number) => void;
  setImage: (img: HTMLImageElement) => boolean;
  dispose: () => void;
}

function createWebGLWarp(canvas: HTMLCanvasElement): WarpEngine | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uOrigin = gl.getUniformLocation(prog, 'u_origin');
  const uOffset = gl.getUniformLocation(prog, 'u_offset');
  const uRadius = gl.getUniformLocation(prog, 'u_radius');
  const uImgAspect = gl.getUniformLocation(prog, 'u_imgAspect');

  let naturalW = 1;
  let naturalH = 1;
  let viewW = 1;
  let viewH = 1;
  let hasImage = false;

  const updateAspect = () => {
    const imgRatio = naturalW / Math.max(1, naturalH);
    const viewRatio = viewW / Math.max(1, viewH);
    let sx = 1;
    let sy = 1;
    if (imgRatio > viewRatio) {
      sx = viewRatio / imgRatio;
    } else {
      sy = imgRatio / viewRatio;
    }
    gl.useProgram(prog);
    gl.uniform2f(uImgAspect, sx, sy);
  };

  return {
    setImage(img: HTMLImageElement) {
      if (!img.complete || img.naturalWidth === 0) return false;
      naturalW = img.naturalWidth;
      naturalH = img.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      hasImage = true;
      updateAspect();
      return true;
    },
    resize(w: number, h: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = Math.max(1, Math.round(w * dpr));
      viewH = Math.max(1, Math.round(h * dpr));
      canvas.width = viewW;
      canvas.height = viewH;
      gl.viewport(0, 0, viewW, viewH);
      updateAspect();
    },
    render(ox: number, oy: number, dx: number, dy: number, radius: number) {
      if (!hasImage) return;
      gl.useProgram(prog);
      gl.uniform2f(uOrigin, ox, oy);
      gl.uniform2f(uOffset, dx, dy);
      gl.uniform1f(uRadius, radius);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

export const InteractivePortrait: React.FC<InteractivePortraitProps> = ({
  docked = false,
  activeSection,
}) => {
  const { data, lang, trackPortraitInteraction } = usePortfolio();
  const { portraitSettings, profile } = data;

  const stageRef = useRef<HTMLDivElement>(null);
  const playLayerRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [speech, setSpeech] = useState<string | null>(null);
  const [sleeping, setSleeping] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [dragging, setDragging] = useState(false);

  const speechTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const lineIndexRef = useRef(0);
  const lastSectionRef = useRef<string | undefined>(undefined);

  const showSpeech = useCallback((text: string, duration = 3200) => {
    setSpeech(text);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => {
      setSpeech(null);
    }, duration);
  }, []);

  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    setSleeping((wasSleeping) => {
      if (wasSleeping) {
        playPortraitSound('wake');
        showSpeech(SPEECH_LINES[lang].wake[0], 2800);
      }
      return false;
    });

    if (portraitSettings.idleSleepEnabled && !docked) {
      idleTimerRef.current = window.setTimeout(() => {
        setSleeping(true);
      }, 15000);
    }
  }, [lang, portraitSettings.idleSleepEnabled, docked, showSpeech]);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    };
  }, [resetIdleTimer]);

  // Contextual docked companion reactions when scrolling sections
  useEffect(() => {
    if (!docked || !activeSection || activeSection === lastSectionRef.current) return;
    lastSectionRef.current = activeSection;
    const msg = SPEECH_LINES[lang].sections[activeSection];
    if (msg) {
      showSpeech(msg, 3400);
    }
  }, [docked, activeSection, lang, showSpeech]);

  // WebGL Elastic Warp + 3D Tilt Loop
  useEffect(() => {
    const stage = stageRef.current;
    const playLayer = playLayerRef.current;
    const figure = figureRef.current;
    const img = imgRef.current;
    if (!stage || !playLayer || !figure || !img) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const enableWarp = portraitSettings.warpEnabled && !reducedMotion;
    const intensity = portraitSettings.warpIntensity || 1;

    let canvas: HTMLCanvasElement | null = null;
    let engine: WarpEngine | null = null;
    let rafId = 0;

    // Physics state
    let originX = 0.5;
    let originY = 0.35;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let velX = 0;
    let velY = 0;

    // 3D tilt state
    let tiltTargetX = 0;
    let tiltTargetY = 0;
    let tiltX = 0;
    let tiltY = 0;

    let isPointerDown = false;
    let isDragged = false;
    let startClientX = 0;
    let startClientY = 0;
    let startNormX = 0.5;
    let startNormY = 0.5;
    let lastNormX = 0.5;
    let lastNormY = 0.5;
    let lastPullSound = 0;

    const initWebGL = () => {
      if (!enableWarp || engine) return;
      canvas = document.createElement('canvas');
      canvas.className = 'portrait-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      playLayer.appendChild(canvas);
      engine = createWebGLWarp(canvas);
      if (!engine) {
        canvas.remove();
        canvas = null;
        return;
      }
      engine.resize(playLayer.clientWidth, playLayer.clientHeight);
      if (engine.setImage(img)) {
        stage.dataset.warpReady = 'true';
        engine.render(0.5, 0.35, 0, 0, 0.36);
      }
    };

    const onImgLoad = () => {
      if (engine && engine.setImage(img)) {
        stage.dataset.warpReady = 'true';
        engine.render(originX, originY, curX, curY, 0.36);
      } else if (enableWarp) {
        initWebGL();
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      initWebGL();
    } else {
      img.addEventListener('load', onImgLoad);
    }

    const resizeObs = new ResizeObserver(() => {
      if (engine && playLayer) {
        engine.resize(playLayer.clientWidth, playLayer.clientHeight);
      }
    });
    resizeObs.observe(playLayer);

    const getNorm = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };
    };

    const hitEl = stage.querySelector<HTMLButtonElement>('.portrait-hit');
    if (!hitEl) return;

    const onPointerEnter = (e: PointerEvent) => {
      resetIdleTimer();
      const n = getNorm(e);
      lastNormX = n.x;
      lastNormY = n.y;
      if (e.pointerType !== 'touch' && !docked) {
        const lines = SPEECH_LINES[lang].hover;
        showSpeech(lines[lineIndexRef.current++ % lines.length], 2600);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const n = getNorm(e);
      tiltTargetY = (n.x - 0.5) * 12;
      tiltTargetX = (0.5 - n.y) * 12;

      if (isPointerDown) {
        const dist = Math.hypot(e.clientX - startClientX, e.clientY - startClientY);
        if (!isDragged && dist > 6) {
          isDragged = true;
          setDragging(true);
          stage.dataset.dragging = 'true';
          const pullLines = SPEECH_LINES[lang].pull;
          showSpeech(pullLines[lineIndexRef.current++ % pullLines.length], 2400);
        }

        if (isDragged) {
          originX = startNormX;
          originY = startNormY;
          const dx = n.x - startNormX;
          const dy = n.y - startNormY;
          const maxPull = 0.28 * intensity;
          targetX = maxPull * Math.tanh(dx / 0.32);
          targetY = maxPull * Math.tanh(dy / 0.32);

          const now = performance.now();
          if (now - lastPullSound > 130) {
            playPortraitSound('pull', Math.min(1, Math.hypot(dx, dy) / 0.35));
            lastPullSound = now;
          }
        }
      } else if (enableWarp && e.pointerType !== 'touch') {
        // Subtle tactile cursor ripple on hover
        originX = n.x;
        originY = n.y;
        const vx = n.x - lastNormX;
        const vy = n.y - lastNormY;
        targetX = 0.065 * intensity * Math.tanh(vx * 18);
        targetY = 0.065 * intensity * Math.tanh(vy * 18);
      }

      lastNormX = n.x;
      lastNormY = n.y;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      resetIdleTimer();
      isPointerDown = true;
      isDragged = false;
      const n = getNorm(e);
      startClientX = e.clientX;
      startClientY = e.clientY;
      startNormX = n.x;
      startNormY = n.y;
      lastNormX = n.x;
      lastNormY = n.y;
      try {
        hitEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      try {
        hitEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      if (isDragged) {
        const pullMag = Math.hypot(targetX, targetY);
        playPortraitSound('release', Math.min(1, pullMag / 0.25));
        const relLines = SPEECH_LINES[lang].release;
        showSpeech(relLines[lineIndexRef.current++ % relLines.length], 2800);
        trackPortraitInteraction();
      } else {
        // Click / poke elastic bounce impulse!
        originX = startNormX;
        originY = startNormY;
        velX += (startNormX < 0.5 ? 1 : -1) * 2.1 * intensity;
        velY += -1.7 * intensity;
        trackPortraitInteraction();
        playPortraitSound('pop');
        const pokeLines = SPEECH_LINES[lang].poke;
        showSpeech(pokeLines[lineIndexRef.current++ % pokeLines.length], 2800);
      }

      isDragged = false;
      setDragging(false);
      delete stage.dataset.dragging;
      targetX = 0;
      targetY = 0;
    };

    const onPointerLeave = () => {
      if (!isPointerDown) {
        targetX = 0;
        targetY = 0;
        tiltTargetX = 0;
        tiltTargetY = 0;
      }
    };

    hitEl.addEventListener('pointerenter', onPointerEnter);
    hitEl.addEventListener('pointermove', onPointerMove);
    hitEl.addEventListener('pointerdown', onPointerDown);
    hitEl.addEventListener('pointerup', onPointerUp);
    hitEl.addEventListener('pointercancel', onPointerUp);
    hitEl.addEventListener('pointerleave', onPointerLeave);

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;

      // Spring-damper physics for elastic snap-back
      const stiffness = isDragged ? 320 : 210;
      const damping = isDragged ? 24 : 11;

      const ax = (targetX - curX) * stiffness - velX * damping;
      const ay = (targetY - curY) * stiffness - velY * damping;
      velX += ax * dt;
      velY += ay * dt;
      curX += velX * dt;
      curY += velY * dt;

      // Decay hover target gently
      if (!isDragged) {
        targetX *= Math.pow(0.08, dt);
        targetY *= Math.pow(0.08, dt);
      }

      // Smooth 3D tilt
      tiltX += (tiltTargetX - tiltX) * Math.min(1, dt * 10);
      tiltY += (tiltTargetY - tiltY) * Math.min(1, dt * 10);

      if (!reducedMotion && figure) {
        const stretchScale = isDragged ? 1.02 : 1;
        figure.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(
          2
        )}deg) scale(${stretchScale})`;
      }

      if (engine) {
        engine.render(originX, originY, curX, curY, isDragged ? 0.42 : 0.34);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      img.removeEventListener('load', onImgLoad);
      hitEl.removeEventListener('pointerenter', onPointerEnter);
      hitEl.removeEventListener('pointermove', onPointerMove);
      hitEl.removeEventListener('pointerdown', onPointerDown);
      hitEl.removeEventListener('pointerup', onPointerUp);
      hitEl.removeEventListener('pointercancel', onPointerUp);
      hitEl.removeEventListener('pointerleave', onPointerLeave);
      if (engine) {
        engine.dispose();
        engine = null;
      }
      if (canvas) {
        canvas.remove();
      }
      delete stage.dataset.warpReady;
    };
  }, [
    profile.avatarUrl,
    portraitSettings.warpEnabled,
    portraitSettings.warpIntensity,
    lang,
    docked,
    resetIdleTimer,
    showSpeech,
    trackPortraitInteraction,
  ]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playPortraitSound('pop');
  };

  return (
    <div
      ref={stageRef}
      className={`portrait-stage ${docked ? 'portrait-docked' : ''}`}
      data-dragging={dragging ? 'true' : undefined}
    >
      {/* Speech Bubble */}
      {speech && (
        <div className="portrait-speech" role="status" aria-live="polite">
          {speech}
        </div>
      )}

      {/* Sleeping Zzz */}
      {sleeping && !docked && (
        <div className="portrait-sleep" aria-hidden="true">
          <i>Z</i>
          <i>z</i>
          <i>Z</i>
        </div>
      )}

      {/* 3D Tilting Frame */}
      <div ref={figureRef} className="portrait-figure">
        <div
          ref={playLayerRef}
          className="portrait-play-layer"
          data-effect={sleeping ? 'sleeping' : undefined}
        >
          <img
            ref={imgRef}
            src={profile.avatarUrl}
            alt={profile.name[lang]}
            className="portrait-photo"
            draggable={false}
          />
        </div>

        {/* Interactive Drag/Click Surface */}
        <button
          type="button"
          className="portrait-hit"
          aria-label={
            lang === 'ar'
              ? 'اسحب أو اضغط على صورة السعيد للتفاعل معها'
              : 'Drag or click Elsaeed portrait to interact'
          }
        />

        {/* Sound Toggle Button */}
        <button
          type="button"
          onClick={toggleSound}
          className="portrait-sound-toggle"
          title={
            soundOn
              ? lang === 'ar'
                ? 'كتم صوت التفاعل'
                : 'Mute interaction sounds'
              : lang === 'ar'
              ? 'تشغيل صوت التفاعل'
              : 'Enable interaction sounds'
          }
          aria-pressed={soundOn}
        >
          {soundOn ? <Volume2 size={docked ? 13 : 15} /> : <VolumeX size={docked ? 13 : 15} />}
        </button>

        {/* Subtle interactive badge on full portrait */}
        {!docked && (
          <div
            className="pointer-events-none absolute bottom-3 inset-inline-end-3 z-10 flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] shadow-[var(--shadow-ink-sm)]"
          >
            <Sparkles size={12} className="text-[var(--accent)]" />
            <span>{lang === 'ar' ? 'اسحبني أو اضغط!' : 'Drag or poke me!'}</span>
          </div>
        )}
      </div>
    </div>
  );
};
