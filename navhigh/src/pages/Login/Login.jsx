import React, { useEffect, useState, useMemo, useRef } from "react";
import "./Login.css";
import google from "../../assets/google.png";
import logo from "../../assets/logo.png";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

// High-performance 2D Perlin Noise + FBM + Ridged Noise Generator for Figma-quality dunes
class ProceduralTerrainGenerator {
  constructor(seed = 101) {
    this.p = new Uint8Array(512);
    const p256 = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p256[i] = i;
    let s = seed;
    for (let i = 255; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = Math.floor((s / 2147483647) * (i + 1));
      const t = p256[i];
      p256[i] = p256[j];
      p256[j] = t;
    }
    for (let i = 0; i < 512; i++) {
      this.p[i] = p256[i & 255];
    }
  }

  fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  lerp(t, a, b) {
    return a + t * (b - a);
  }

  grad(hash, x, y) {
    const h = hash & 7;
    const u = h < 4 ? x : y;
    const v = h < 4 ? y : x;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }

  noise(x, y) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    x -= Math.floor(x);
    y -= Math.floor(y);

    const u = this.fade(x);
    const v = this.fade(y);

    const A = this.p[X] + Y;
    const B = this.p[X + 1] + Y;

    return this.lerp(
      v,
      this.lerp(u, this.grad(this.p[A], x, y), this.grad(this.p[B], x - 1, y)),
      this.lerp(
        u,
        this.grad(this.p[A + 1], x, y - 1),
        this.grad(this.p[B + 1], x - 1, y - 1),
      ),
    );
  }

  // Fractal Brownian Motion (FBM) with octaves
  fbm(x, y, octaves = 4, persistence = 0.5) {
    let total = 0;
    let freq = 1.0;
    let amp = 1.0;
    let maxVal = 0;
    for (let i = 0; i < octaves; i++) {
      total += this.noise(x * freq, y * freq) * amp;
      maxVal += amp;
      amp *= persistence;
      freq *= 2.0;
    }
    return total / maxVal;
  }

  // Ridged Noise for sharp sand dune ridge lines
  ridged(x, y, octaves = 4) {
    let total = 0;
    let freq = 1.0;
    let amp = 1.0;
    let weight = 1.0;
    for (let i = 0; i < octaves; i++) {
      let n = Math.abs(this.noise(x * freq, y * freq));
      n = 1.0 - n;
      n = n * n * weight;
      weight = Math.min(1.0, Math.max(0.0, n * 2.0));
      total += n * amp;
      amp *= 0.5;
      freq *= 2.1;
    }
    return total;
  }
}

function Login({ onLoginSuccess, onNavigateToSignUp, onForgotPassword }) {
  const [showPassword, setShowPassword] = useState(false);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) onLoginSuccess();
  };

  // Interactive Procedural FBM & Ridged Noise Dune Terrain Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const cols = 96;
    const rows = 42;

    const terrainGen = new ProceduralTerrainGenerator(101);

    // Physics grid state for harmonic spring-damper dynamic wave interaction
    const gridPhysics = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        row.push({ currentY: 0, vy: 0 });
      }
      gridPhysics.push(row);
    }

    let step = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      // Extremely slow procedural drift for natural wind/breathing dune movement
      step += 0.005;

      const gridScaleX = width / cols;
      const gridScaleZ = 14;

      const fov = 370;
      const cameraY = -115;
      const cameraZ = -70;
      const centerY = height * 0.64;

      const points = [];
      const mouse = mouseRef.current;

      for (let r = 0; r < rows; r++) {
        const rowPoints = [];
        const normZ = r / rows;
        const z = (r + 1) * gridScaleZ;

        for (let c = 0; c < cols; c++) {
          const normX = c / cols;
          const x = (c - cols / 2) * (gridScaleX * 1.28);

          // Multi-octave FBM + Ridged Noise Sand Dune Terrain Math
          const xNoise = normX * 3.6;
          const zNoise = normZ * 2.6 + step * 0.35;

          // 1. Primary desert dune ridges (Ridged noise)
          const ridge1 = terrainGen.ridged(
            xNoise * 0.95 + 0.4,
            zNoise * 1.1,
            4,
          );

          // 2. Secondary overlapping hill terrain (FBM)
          const fbmTerrain = terrainGen.fbm(
            xNoise * 1.6 + 2.1,
            zNoise * 1.5 + step * 0.15,
            4,
          );

          // 3. Micro ripples
          const ripples = Math.sin(normX * 24 + zNoise * 14 + step * 1.5) * 2.2;

          // Asymmetrical dune profile mask matching Figma landscape
          const duneMask =
            Math.exp(-Math.pow((normX - 0.14) * 3.5, 2)) * 60 +
            Math.exp(-Math.pow((normX - 0.86) * 3.5, 2)) * 64 -
            Math.sin(normX * Math.PI) * 14;

          const targetElevation =
            ridge1 * 44 + fbmTerrain * 22 + ripples - 18 + duneMask * 0.45;

          const node = gridPhysics[r][c];

          // Calculate projected 2D coordinates for mouse force physics
          const depth = z - cameraZ;
          const scale = fov / (fov + depth);
          const projX = width / 2 + x * scale;
          const projY =
            centerY +
            (targetElevation + node.currentY + cameraY) * scale +
            (rows - r) * 3.0;

          // Interactive physics force on mouse hover
          if (mouse.active) {
            const dx = projX - mouse.x;
            const dy = projY - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 130;
            if (dist < radius) {
              const force =
                (1 - dist / radius) * 28 * Math.sin(dist * 0.08 - step * 5);
              node.vy += force * 0.08;
            }
          }

          // Spring stiffness & damping physics simulation
          const springK = 0.05;
          const damping = 0.88;
          node.vy += -springK * node.currentY;
          node.vy *= damping;
          node.currentY += node.vy;

          const finalElevation = targetElevation + node.currentY;
          const finalY =
            centerY + (finalElevation + cameraY) * scale + (rows - r) * 3.0;

          const alpha = Math.min(1, Math.max(0.03, scale * 1.4 - r * 0.022));

          rowPoints.push({
            x: projX,
            y: finalY,
            scale,
            alpha,
            elevation: finalElevation,
            r,
            c,
          });
        }
        points.push(rowPoints);
      }

      // Render 3D Grid mesh lines and particle dots with #0f5ffa palette
      for (let r = rows - 1; r >= 0; r--) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];

          // Horizontal grid stroke along wave lines
          if (c < cols - 1) {
            const nextP = points[r][c + 1];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nextP.x, nextP.y);
            ctx.strokeStyle = `rgba(15, 95, 250, ${p.alpha * 0.42})`; // #0f5ffa electric blue
            ctx.lineWidth = Math.max(0.4, 0.85 * p.scale);
            ctx.stroke();
          }

          // Vertical grid connection between depth rows
          if (r < rows - 1) {
            const nextR = points[r + 1][c];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nextR.x, nextR.y);
            ctx.strokeStyle = `rgba(0, 160, 255, ${p.alpha * 0.22})`;
            ctx.lineWidth = Math.max(0.3, 0.7 * p.scale);
            ctx.stroke();
          }

          // Particle dot
          const dotRadius = Math.max(0.6, 2.2 * p.scale);
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);

          // Dynamic color palette matching Figma: #00e5ff highlights, #0f5ffa primary blue, #0044cc base
          if (p.elevation > 24 && r < 16) {
            ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha * 0.95})`; // Cyan highlight on dune peaks
          } else if (r < 16) {
            ctx.fillStyle = `rgba(15, 95, 250, ${p.alpha * 0.92})`; // #0f5ffa Electric Blue
          } else if (r < 28) {
            ctx.fillStyle = `rgba(10, 80, 230, ${p.alpha * 0.75})`;
          } else {
            ctx.fillStyle = `rgba(4, 50, 180, ${p.alpha * 0.45})`;
          }
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Generate 80 vertical bars for left section audio waveform
  const waveformBars = useMemo(() => {
    const totalBars = 80;
    return Array.from({ length: totalBars }).map((_, i) => {
      const distFromCenter = Math.abs(i - totalBars / 2) / (totalBars / 2);
      const centerFactor = Math.cos(distFromCenter * Math.PI * 0.5);

      const baseHeight = Math.max(
        10,
        (Math.sin(i * 0.3) * 30 +
          Math.cos(i * 0.12) * 20 +
          Math.sin(i * 0.05) * 15 +
          35) *
          centerFactor,
      );
      const delay = (i % 20) * 0.08;
      const duration = 1.2 + (i % 9) * 0.15;

      return {
        id: i,
        height: Math.min(100, Math.max(8, baseHeight)),
        delay,
        duration,
      };
    });
  }, []);

  // Generate 40 floating ambient particles
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => {
      const top = Math.floor(Math.sin(i * 99) * 35 + 45);
      const left = (i * 2.5 + Math.cos(i * 12) * 5) % 100;
      const size = (i % 3) + 1.2;
      const opacity = 0.15 + (i % 5) * 0.12;
      const duration = 4 + (i % 6) * 1.5;
      const delay = (i % 8) * 0.5;

      return {
        id: i,
        top: `${Math.min(90, Math.max(5, top))}%`,
        left: `${Math.min(98, Math.max(2, left))}%`,
        size: `${size}px`,
        opacity,
        duration: `${duration}s`,
        delay: `${delay}s`,
      };
    });
  }, []);

  return (
    <div className="login-page">
      {/* LAYER 1: Deep radial gradient & vignette background */}
      <div className="bg-layer-radial"></div>
      <div className="bg-vignette"></div>

      {/* LAYER 2: Subtle Blue center halo & bright cyan hotspot flare */}
      <div className="bg-center-glow"></div>
      <div className="bg-hotspot-flare"></div>

      {/* LAYER 3: Animated horizontal audio waveform on left side */}
      <div className="left-waveform-container">
        <div className="waveform-glow-line"></div>
        {waveformBars.map((bar) => (
          <div
            key={bar.id}
            className="waveform-bar"
            style={{
              height: `${bar.height}%`,
              animationDelay: `${bar.delay}s`,
              animationDuration: `${bar.duration}s`,
            }}
          ></div>
        ))}
      </div>

      {/* LAYER 4: Floating glowing blue particles */}
      <div className="particles-layer">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          ></div>
        ))}
      </div>

      {/* LAYER 5: Interactive Physics 3D Dotted Mesh Waves Canvas matching Figma terrain 100% */}
      <div className="bottom-mesh-container">
        <canvas ref={canvasRef} className="wave-canvas" />
      </div>

      {/* MAIN CONTAINER CONTENT */}
      <div className="login-container">
        {/* LEFT SECTION (BRANDING & LOGO) */}
        <div className="left-section">
          <div className="logo-wrapper">
            <img src={logo} alt="NavHigh Logo" className="logo" />
            <div className="logo-base-flare"></div>
          </div>
          <h1>
            <span className="white">Nav</span>
            <span className="blue">High</span>
          </h1>
          <p>
            Share Your Voice.{" "}
            <span className="subtitle-cyan">Reach New Heights.</span>
          </p>
        </div>

        {/* RIGHT SECTION (FORM CONTROLS) */}
        <div className="right-section">
          <form onSubmit={handleLoginSubmit}>
            <div className="input-box">
              <FaUser className="input-icon" />
              <input type="text" placeholder="Username or email" required />
            </div>

            <div className="input-box">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              {showPassword ? (
                <FaEye className="eye" onClick={() => setShowPassword(false)} />
              ) : (
                <FaEyeSlash
                  className="eye"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>

            <button type="submit" className="login-btn">
              Log In
            </button>
          </form>

          <button
            type="button"
            className="forgot-password"
            onClick={onForgotPassword}
          >
            Forgot password?
          </button>

          <div className="divider">
            <span></span>
            OR
            <span></span>
          </div>

          <button type="button" className="google-btn">
            <img src={google} alt="Google" />
            Continue with Google
          </button>

          <button
            type="button"
            className="create-btn"
            onClick={onNavigateToSignUp}
          >
            Create new account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
