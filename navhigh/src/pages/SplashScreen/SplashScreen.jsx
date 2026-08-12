import React, { useEffect, useRef, useState } from "react";
import "./SplashScreen.css";
import logo from "../../assets/logo.png";


const SplashScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);

  // ============================================
  // LOADING PROGRESS
  // ============================================
  useEffect(() => {
    const duration = 3500;
    const intervalTime = 40;
    const increment = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            if (onFinish) {
              onFinish();
            }
          }, 300);

          return 100;
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onFinish]);

  // ============================================
  // 3D DOTTED TERRAIN CANVAS
  // ============================================
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let animationFrame;
    let width;
    let height;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const drawMesh = (time) => {
      ctx.clearRect(0, 0, width, height);

      const columns = Math.max(45, Math.floor(width / 20));
      const rows = 25;

      const spacingX = width / columns;
      const spacingY = height / rows;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const x = col * spacingX;

          const normalizedX = col / columns;
          const normalizedY = row / rows;

          // Smooth wave movement
          const wave1 =
            Math.sin(normalizedX * 10 + time * 0.0012) *
            18 *
            (1 - normalizedY);

          const wave2 =
            Math.sin(normalizedX * 18 - time * 0.0018) *
            8 *
            (1 - normalizedY);

          const wave3 =
            Math.cos(normalizedX * 5 + time * 0.0008) *
            12 *
            (1 - normalizedY);

          const y =
            height -
            row * spacingY +
            wave1 +
            wave2 +
            wave3;

          // Perspective
          const perspective = 0.35 + normalizedY * 0.9;

          const dotSize = Math.max(
            0.7,
            1.4 * perspective
          );

          const opacity =
            (1 - normalizedY) * 0.75 + 0.12;

          ctx.beginPath();

          ctx.arc(
            x,
            y,
            dotSize,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = `rgba(0, 210, 255, ${opacity})`;

          ctx.shadowBlur = 7;
          ctx.shadowColor = "rgba(0, 210, 255, 0.7)";

          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;

      animationFrame = requestAnimationFrame(drawMesh);
    };

    animationFrame = requestAnimationFrame(drawMesh);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // ============================================
  // WAVEFORM BARS
  // ============================================
  const waveformBars = Array.from(
    { length: 110 },
    (_, index) => {
      const centerDistance = Math.abs(index - 55);

      const height =
        10 +
        Math.max(0, 55 - centerDistance) *
          1.4;

      return {
        id: index,
        height: `${height}px`,
        animationDelay: `${(index % 15) * 0.08}s`,
      };
    }
  );

  // ============================================
  // PARTICLES
  // ============================================
  const particles = Array.from(
    { length: 35 },
    (_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 70}%`,
      size: `${1 + Math.random() * 2.5}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${4 + Math.random() * 4}s`,
    })
  );

  return (
    <div className="splash-container">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="bg-layer-radial"></div>

      <div className="bg-vignette"></div>

      <div className="bg-center-glow"></div>

      <div className="bg-hotspot-flare"></div>


      {/* =========================================
          AUDIO WAVEFORM
      ========================================= */}

      <div className="waveform-container">

        <div className="waveform-glow-line"></div>

        {waveformBars.map((bar) => (
          <div
            key={bar.id}
            className="waveform-bar"
            style={{
              height: bar.height,
              animationDelay: bar.animationDelay,
            }}
          />
        ))}

      </div>


      {/* =========================================
          FLOATING PARTICLES
      ========================================= */}

      <div className="particles-layer">

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}

      </div>


      {/* =========================================
          BOTTOM 3D DOT MESH
      ========================================= */}

      <div className="bottom-mesh-container">
        <canvas
          ref={canvasRef}
          className="wave-canvas"
        />
      </div>


      {/* =========================================
          CENTER CONTENT
      ========================================= */}

      <main className="splash-center">

        <div className="logo-wrapper">

          <img
            src={logo}
            alt="NavHigh Logo"
            className="splash-logo"
          />

          <div className="logo-base-flare"></div>

        </div>


        {/* TITLE */}

        <h1 className="splash-title">
          Welcome to
          <span className="title-gradient">
            {" "}NavHigh
          </span>
        </h1>


        {/* SUBTITLE */}

        <p className="splash-subtitle">
          Connect. Explore.{" "}
          <span className="subtitle-cyan">
            Go Higher.
          </span>
        </p>


        {/* PROGRESS BAR */}

        <div className="progress-bar-container">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>


        {/* LOADING TEXT */}

        <p className="loading-text">
          Loading {Math.floor(progress)}%
        </p>

      </main>

    </div>
  );
};

export default SplashScreen;