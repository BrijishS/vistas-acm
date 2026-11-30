"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  targetOpacity: number;
  activated: boolean;
  activateAt: number;
  pulsePhase: number;
}

interface Connection {
  from: number;
  to: number;
  opacity: number;
  dataFlow: number; // 0-1 position of data packet
  hasPacket: boolean;
  packetOpacity: number;
}

const TOTAL_DURATION = 6500; // ms — total intro duration
const SKIP_KEY = "vistas_acm_intro_seen";

export default function NeuralIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const connectionsRef = useRef<Connection[]>([]);

  const [phase, setPhase] = useState<
    "init" | "network" | "activate" | "reveal" | "done"
  >("init");
  const [showSkip, setShowSkip] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const [taglineVisible, setTaglineVisible] = useState(false);

  const skip = () => {
    cancelAnimationFrame(rafRef.current);
    sessionStorage.setItem(SKIP_KEY, "1");
    onComplete();
  };

  useEffect(() => {
    // Check if already seen this session
    if (sessionStorage.getItem(SKIP_KEY)) {
      onComplete();
      return;
    }

    // Show skip button after 1s
    const skipTimer = setTimeout(() => setShowSkip(true), 1000);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onComplete();
      return;
    }

    // Handle resize
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const W = canvas.width;
      const H = canvas.height;
      const isMobile = W < 768;
      const count = isMobile ? 60 : 140;

      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2.5 + 1,
          opacity: 0,
          targetOpacity: Math.random() * 0.8 + 0.2,
          activated: false,
          activateAt: Math.random() * 2000 + 500,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
      particlesRef.current = particles;

      // Build connections (each particle connects to nearest 2-4)
      const conns: Connection[] = [];
      const maxDist = isMobile ? 120 : 160;
      for (let i = 0; i < particles.length; i++) {
        const nearest: { idx: number; dist: number }[] = [];
        for (let j = 0; j < particles.length; j++) {
          if (i === j) continue;
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) nearest.push({ idx: j, dist: d });
        }
        nearest
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 3)
          .forEach(({ idx }) => {
            if (!conns.find((c) => (c.from === idx && c.to === i))) {
              conns.push({
                from: i,
                to: idx,
                opacity: 0,
                dataFlow: Math.random(),
                hasPacket: Math.random() > 0.6,
                packetOpacity: 0,
              });
            }
          });
      }
      connectionsRef.current = conns;
    };

    window.addEventListener("resize", resize);
    resize();

    // Animation loop
    const draw = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;

      // Clear
      ctx.fillStyle = `rgba(0, 0, 0, ${elapsed < 300 ? 1 : 0.15})`;
      ctx.fillRect(0, 0, W, H);

      const particles = particlesRef.current;
      const connections = connectionsRef.current;

      // Phase timing
      const networkStart = 1200;
      const activateStart = 2800;
      const revealStart = 4200;
      const doneAt = TOTAL_DURATION;

      const networkProgress = Math.max(
        0,
        Math.min(1, (elapsed - networkStart) / (activateStart - networkStart))
      );
      const activateProgress = Math.max(
        0,
        Math.min(1, (elapsed - activateStart) / (revealStart - activateStart))
      );
      const revealProgress = Math.max(
        0,
        Math.min(1, (elapsed - revealStart) / (doneAt - revealStart))
      );

      // Update phase state (React side effects)
      if (elapsed > networkStart && phase === "init") setPhase("network");
      if (elapsed > activateStart && phase === "network") setPhase("activate");
      if (elapsed > revealStart) {
        if (phase !== "reveal" && phase !== "done") {
          setPhase("reveal");
          setLogoVisible(true);
          setTimeout(() => setTaglineVisible(true), 400);
        }
      }

      // Update + draw particles
      particles.forEach((p, i) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        // Pull toward center during reveal
        if (revealProgress > 0) {
          const pull = revealProgress * 0.015;
          p.vx += (cx - p.x) * pull * 0.001;
          p.vy += (cy - p.y) * pull * 0.001;
        }

        // Fade in
        if (elapsed > p.activateAt) {
          p.opacity = Math.min(p.opacity + 0.02, p.targetOpacity * networkProgress);
          p.activated = true;
        }

        if (p.opacity <= 0.01) return;

        const pulse =
          Math.sin(timestamp * 0.002 + p.pulsePhase) * 0.3 + 0.7;
        const baseColor =
          p.activated && activateProgress > 0 ? "#19a8ff" : "#19a8ff";

        // Outer glow
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        grd.addColorStop(0, `rgba(25, 168, 255, ${p.opacity * pulse * 0.4})`);
        grd.addColorStop(1, "rgba(25, 168, 255, 0)");
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(25, 168, 255, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      connections.forEach((conn) => {
        const pA = particles[conn.from];
        const pB = particles[conn.to];
        if (!pA || !pB || pA.opacity < 0.05 || pB.opacity < 0.05) return;

        const targetOpacity =
          Math.min(pA.opacity, pB.opacity) * networkProgress * 0.4;
        conn.opacity += (targetOpacity - conn.opacity) * 0.05;

        if (conn.opacity < 0.01) return;

        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.strokeStyle = `rgba(25, 168, 255, ${conn.opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Data packets flowing through connections during activate phase
        if (conn.hasPacket && activateProgress > 0) {
          conn.dataFlow = (conn.dataFlow + 0.004) % 1;
          conn.packetOpacity = Math.min(
            conn.packetOpacity + 0.05,
            activateProgress * 0.9
          );

          const px = pA.x + (pB.x - pA.x) * conn.dataFlow;
          const py = pA.y + (pB.y - pA.y) * conn.dataFlow;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${conn.packetOpacity})`;
          ctx.fill();
        }
      });

      // Central convergence glow during reveal
      if (revealProgress > 0) {
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300 * revealProgress);
        grd.addColorStop(0, `rgba(25, 168, 255, ${0.12 * revealProgress})`);
        grd.addColorStop(0.5, `rgba(8, 123, 255, ${0.05 * revealProgress})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, 300 * revealProgress, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      }

      // End condition
      if (elapsed >= doneAt) {
        sessionStorage.setItem(SKIP_KEY, "1");
        setPhase("done");
        setTimeout(onComplete, 600);
        return;
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      clearTimeout(skipTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        id="neural-intro"
        key="intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
      >
        {/* WebGL Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
          {/* Phase: INIT */}
          <AnimatePresence mode="wait">
            {phase === "init" && (
              <motion.div
                key="init"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="font-mono text-xs text-[#19a8ff] uppercase tracking-[0.4em]">
                  VISTAS ACM
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#19a8ff] animate-pulse" />
                  <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest">
                    SYSTEM INITIALIZING...
                  </p>
                  <div
                    className="w-1 h-1 rounded-full bg-[#19a8ff] animate-pulse"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#19a8ff] to-transparent opacity-60" />
              </motion.div>
            )}

            {(phase === "network" || phase === "activate") && (
              <motion.div
                key="network"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-3"
              >
                <p className="font-mono text-[10px] text-[#19a8ff]/60 uppercase tracking-[0.5em]">
                  {phase === "activate"
                    ? "NEURAL NETWORK ACTIVE"
                    : "FORMING NETWORK..."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase: REVEAL — ACM Identity */}
          <AnimatePresence>
            {logoVisible && (
              <motion.div
                key="logo"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4"
              >
                {/* ACM Ring */}
                <div className="relative w-20 h-20 mb-2">
                  <div className="absolute inset-0 rounded-full border border-[rgba(25,168,255,0.2)] animate-ping opacity-20" />
                  <div className="absolute inset-2 rounded-full border border-[rgba(25,168,255,0.4)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-mono text-lg font-bold text-[#19a8ff]">
                      ACM
                    </span>
                  </div>
                </div>

                <h1 className="font-display font-black text-5xl sm:text-7xl text-white tracking-tight">
                  VISTAS ACM
                </h1>

                <AnimatePresence>
                  {taglineVisible && (
                    <motion.p
                      key="tagline"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="font-mono text-xs sm:text-sm text-[#19a8ff] uppercase tracking-[0.5em]"
                    >
                      INNOVATION · TECHNOLOGY · COMMUNITY
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skip button */}
        <AnimatePresence>
          {showSkip && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={skip}
              className="absolute bottom-8 right-8 font-mono text-[10px] text-[#6b8aaa] hover:text-[#19a8ff] uppercase tracking-widest transition-colors flex items-center gap-2 z-20"
            >
              <span>Skip Intro</span>
              <span className="text-xs">→</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-5"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
