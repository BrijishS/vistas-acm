"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  radius: number; opacity: number; targetOpacity: number;
  activated: boolean; activateAt: number; pulsePhase: number;
}

interface Connection {
  from: number; to: number; opacity: number;
  dataFlow: number; hasPacket: boolean; packetOpacity: number;
}

const TOTAL_DURATION = 7000;
const SKIP_KEY = "vistas_acm_intro_seen";

export default function NeuralIntro({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const connectionsRef = useRef<Connection[]>([]);

  const [phase, setPhase] = useState<"init" | "network" | "activate" | "reveal" | "done">("init");
  const [showSkip, setShowSkip] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const [taglineVisible, setTaglineVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const skip = () => {
    cancelAnimationFrame(rafRef.current);
    sessionStorage.setItem(SKIP_KEY, "1");
    onComplete();
  };

  useEffect(() => {
    if (sessionStorage.getItem(SKIP_KEY)) { onComplete(); return; }

    const skipTimer = setTimeout(() => setShowSkip(true), 1000);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) { onComplete(); return; }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const W = canvas.width; const H = canvas.height;
      const isMobile = W < 768;
      const count = isMobile ? 60 : 150;
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2.5 + 1,
          opacity: 0, targetOpacity: Math.random() * 0.8 + 0.2,
          activated: false, activateAt: Math.random() * 2000 + 400,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
      particlesRef.current = particles;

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
        nearest.sort((a, b) => a.dist - b.dist).slice(0, 3).forEach(({ idx }) => {
          if (!conns.find((c) => c.from === idx && c.to === i)) {
            conns.push({ from: i, to: idx, opacity: 0, dataFlow: Math.random(), hasPacket: Math.random() > 0.6, packetOpacity: 0 });
          }
        });
      }
      connectionsRef.current = conns;
    };

    window.addEventListener("resize", resize);
    resize();

    const draw = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const W = canvas.width; const H = canvas.height;
      const cx = W / 2; const cy = H / 2;

      // Update progress bar (0-100 over total duration)
      const rawProgress = Math.min(100, Math.round((elapsed / TOTAL_DURATION) * 100));
      setProgress(rawProgress);

      ctx.fillStyle = `rgba(0, 0, 0, ${elapsed < 300 ? 1 : 0.14})`;
      ctx.fillRect(0, 0, W, H);

      const particles = particlesRef.current;
      const connections = connectionsRef.current;

      const networkStart = 1000;
      const activateStart = 2800;
      const revealStart = 4500;

      const networkProgress = Math.max(0, Math.min(1, (elapsed - networkStart) / (activateStart - networkStart)));
      const activateProgress = Math.max(0, Math.min(1, (elapsed - activateStart) / (revealStart - activateStart)));
      const revealProgress = Math.max(0, Math.min(1, (elapsed - revealStart) / (TOTAL_DURATION - revealStart)));

      if (elapsed > networkStart && phase === "init") setPhase("network");
      if (elapsed > activateStart && phase === "network") setPhase("activate");
      if (elapsed > revealStart && phase !== "reveal" && phase !== "done") {
        setPhase("reveal");
        setLogoVisible(true);
        setTimeout(() => setTaglineVisible(true), 500);
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        if (revealProgress > 0) {
          p.vx += (cx - p.x) * revealProgress * 0.00008;
          p.vy += (cy - p.y) * revealProgress * 0.00008;
        }

        if (elapsed > p.activateAt) {
          p.opacity = Math.min(p.opacity + 0.018, p.targetOpacity * networkProgress);
          p.activated = true;
        }
        if (p.opacity <= 0.01) return;

        const pulse = Math.sin(timestamp * 0.002 + p.pulsePhase) * 0.3 + 0.7;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 5);
        grd.addColorStop(0, `rgba(25, 168, 255, ${p.opacity * pulse * 0.4})`);
        grd.addColorStop(1, "rgba(25, 168, 255, 0)");
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd; ctx.fill();

        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(25, 168, 255, ${p.opacity})`; ctx.fill();
      });

      // Draw connections + data packets
      connections.forEach((conn) => {
        const pA = particles[conn.from]; const pB = particles[conn.to];
        if (!pA || !pB || pA.opacity < 0.05 || pB.opacity < 0.05) return;
        const target = Math.min(pA.opacity, pB.opacity) * networkProgress * 0.4;
        conn.opacity += (target - conn.opacity) * 0.05;
        if (conn.opacity < 0.01) return;

        ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y);
        ctx.strokeStyle = `rgba(25, 168, 255, ${conn.opacity})`; ctx.lineWidth = 0.5; ctx.stroke();

        if (conn.hasPacket && activateProgress > 0) {
          conn.dataFlow = (conn.dataFlow + 0.005) % 1;
          conn.packetOpacity = Math.min(conn.packetOpacity + 0.05, activateProgress * 0.9);
          const px = pA.x + (pB.x - pA.x) * conn.dataFlow;
          const py = pA.y + (pB.y - pA.y) * conn.dataFlow;
          ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${conn.packetOpacity})`; ctx.fill();
        }
      });

      // Central glow on reveal
      if (revealProgress > 0) {
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 350 * revealProgress);
        grd.addColorStop(0, `rgba(25, 168, 255, ${0.15 * revealProgress})`);
        grd.addColorStop(0.5, `rgba(8, 123, 255, ${0.06 * revealProgress})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath(); ctx.arc(cx, cy, 350 * revealProgress, 0, Math.PI * 2);
        ctx.fillStyle = grd; ctx.fill();
      }

      if (elapsed >= TOTAL_DURATION) {
        sessionStorage.setItem(SKIP_KEY, "1");
        setPhase("done");
        setTimeout(onComplete, 600);
        return;
      }
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); clearTimeout(skipTimer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)" }} />

        {/* Center content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 select-none w-full max-w-lg">

          {/* Phase: INIT / NETWORK / ACTIVATE */}
          <AnimatePresence mode="wait">
            {!logoVisible && (
              <motion.div key="pre-reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="flex flex-col items-center gap-6 w-full">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#19a8ff] animate-pulse" />
                  <p className="font-mono text-xs text-[#19a8ff] uppercase tracking-[0.4em]">VISTAS ACM</p>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#19a8ff] animate-pulse" style={{ animationDelay: "0.3s" }} />
                </div>

                <p className="font-mono text-[10px] text-[#6b8aaa] uppercase tracking-widest">
                  {phase === "init" && "SYSTEM INITIALIZING..."}
                  {phase === "network" && "FORMING NEURAL NETWORK..."}
                  {phase === "activate" && "NEURAL NETWORK ACTIVE"}
                </p>

                {/* Progress bar */}
                <div className="w-full max-w-xs">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">Loading</span>
                    <span className="font-mono text-sm text-[#19a8ff] font-bold">{progress}%</span>
                  </div>
                  <div className="w-full h-px bg-[rgba(25,168,255,0.1)] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#19a8ff] to-[#087bff] rounded-full"
                      style={{ width: `${progress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                  <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-[rgba(25,168,255,0.4)] to-transparent" />
                </div>

                {/* System status readouts */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 mt-2">
                  {[
                    { label: "NODES", value: phase === "init" ? "0" : phase === "network" ? "72" : "150" },
                    { label: "CONNECTIONS", value: phase === "init" ? "0" : phase === "network" ? "189" : "412" },
                    { label: "STATUS", value: phase === "init" ? "BOOT" : phase === "network" ? "FORMING" : "ACTIVE" },
                    { label: "SYSTEM", value: "VISTAS ACM" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between gap-3">
                      <span className="font-mono text-[8px] text-[#6b8aaa] uppercase tracking-widest">{item.label}</span>
                      <span className="font-mono text-[8px] text-[#19a8ff]">{item.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Phase: REVEAL */}
            {logoVisible && (
              <motion.div key="reveal" initial={{ opacity: 0, scale: 0.85, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center gap-5">
                {/* ACM ring */}
                <div className="relative w-24 h-24 mb-2">
                  <div className="absolute inset-0 rounded-full border border-[rgba(25,168,255,0.2)] animate-ping opacity-20" />
                  <div className="absolute inset-0 rounded-full border-2 border-[rgba(25,168,255,0.15)]" />
                  <div className="absolute inset-3 rounded-full border border-[rgba(25,168,255,0.4)] bg-[rgba(25,168,255,0.03)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-mono text-xl font-bold text-[#19a8ff] text-glow">ACM</span>
                  </div>
                </div>

                <h1 className="font-display font-black text-5xl sm:text-7xl text-white tracking-tight">
                  VISTAS ACM
                </h1>

                <AnimatePresence>
                  {taglineVisible && (
                    <motion.div key="tagline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col items-center gap-3">
                      <p className="font-mono text-xs sm:text-sm text-[#19a8ff] uppercase tracking-[0.5em]">
                        INNOVATION · TECHNOLOGY · COMMUNITY
                      </p>
                      <div className="flex items-center gap-6 mt-2">
                        {["BUILD", "LEAD", "CREATE", "CONNECT"].map((w, i) => (
                          <motion.span key={w} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="font-mono text-[9px] text-[#6b8aaa] uppercase tracking-widest">
                            {w}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skip */}
        <AnimatePresence>
          {showSkip && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={skip} className="absolute bottom-8 right-8 font-mono text-[10px] text-[#6b8aaa] hover:text-[#19a8ff] uppercase tracking-widest transition-colors flex items-center gap-2 z-20">
              Skip Intro →
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
