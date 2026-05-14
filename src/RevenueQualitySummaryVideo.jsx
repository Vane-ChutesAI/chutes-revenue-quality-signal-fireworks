import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const DURATION_IN_FRAMES = 540;

const TAU = Math.PI * 2;
const BPM = 125;
const BEAT_FRAMES = (FPS * 60) / BPM;

const palette = {
  bg: "#050709",
  bgSoft: "#0B0F14",
  surface: "rgba(17,23,38,0.82)",
  surfaceStrong: "rgba(9,13,18,0.92)",
  surfaceLight: "rgba(20,32,48,0.88)",
  border: "rgba(255,255,255,0.08)",
  text: "#F3F4F6",
  textSoft: "#D1D5DB",
  muted: "#9CA3AF",
  moss: "#63D297",
  papaya: "#FA5D19",
  violet: "#8B5CF6",
  blue: "#7EA8FF",
  amber: "#FCD34D",
};

const impactFrames = [86, 120, 173, 221, 322, 422, 504];
const fireworkMoments = [
  {start: 86, x: "78%", y: "22%", size: 280, colors: [palette.blue, palette.violet, palette.amber]},
  {start: 120, x: "26%", y: "41%", size: 240, colors: [palette.moss, palette.blue, palette.violet]},
  {start: 173, x: "51%", y: "43%", size: 240, colors: [palette.blue, palette.moss, palette.amber]},
  {start: 221, x: "75%", y: "43%", size: 240, colors: [palette.papaya, palette.amber, palette.violet]},
  {start: 322, x: "77%", y: "63%", size: 320, colors: [palette.moss, palette.blue, palette.violet]},
  {start: 422, x: "20%", y: "20%", size: 280, colors: [palette.amber, palette.papaya, palette.moss]},
  {start: 504, x: "50%", y: "26%", size: 420, colors: [palette.moss, palette.blue, palette.violet, palette.amber]},
];

const tokenTrend = [0.92, 0.82, 0.70, 0.61, 0.55, 0.49, 0.47, 0.45, 0.44, 0.43];
const revenueTrend = [0.24, 0.28, 0.34, 0.40, 0.49, 0.57, 0.63, 0.70, 0.76, 0.82];

const chartWidth = 640;
const chartHeight = 270;
const chartPadding = 28;

const floatingChips = [
  {label: "Inventory", value: "≈33% of Dec", accent: palette.blue},
  {label: "Rev / trillion", value: "≈$299K", accent: palette.moss},
  {label: "Tokens / day", value: "54.7B", accent: palette.amber},
];

const finaleChips = [
  {label: "Revenue quality", value: "> token volume", accent: palette.moss},
  {label: "Inventory", value: "down ~2/3", accent: palette.blue},
  {label: "Efficiency", value: "near ~$305K peak", accent: palette.papaya},
  {label: "Narrative", value: "execution → vision", accent: palette.violet},
];

const sparkSeeds = new Array(26).fill(true).map((_, i) => ({
  id: i,
  left: 5 + ((i * 17) % 90),
  top: 6 + ((i * 23) % 84),
  size: 2 + (i % 4),
  hue:
    i % 4 === 0
      ? palette.moss
      : i % 4 === 1
        ? palette.blue
        : i % 4 === 2
          ? palette.violet
          : "rgba(255,255,255,0.85)",
}));

const clamp = (value) => Math.max(0, Math.min(1, value));

const ease = (frame, start, duration) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

const pop = (frame, start, fps, stiffness = 170) =>
  spring({
    frame: Math.max(0, frame - start),
    fps,
    config: {damping: 14, mass: 0.7, stiffness},
  });

const beatGlow = (frame, phase = 0) => 0.5 + 0.5 * Math.sin(((frame + phase) / BEAT_FRAMES) * TAU);

const impactStrength = (frame) => {
  return impactFrames.reduce((acc, impact) => {
    const dist = Math.abs(frame - impact);
    return acc + Math.max(0, 1 - dist / 9);
  }, 0);
};

const formatK = (value) => `$${Math.round(value).toLocaleString()}K`;

const buildPath = (points) => {
  const step = (chartWidth - chartPadding * 2) / (points.length - 1);
  return points
    .map((point, index) => {
      const x = chartPadding + step * index;
      const y = chartPadding + (1 - point) * (chartHeight - chartPadding * 2);
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
};

const buildArea = (points) => {
  const line = buildPath(points);
  const lastX = chartWidth - chartPadding;
  const bottomY = chartHeight - chartPadding;
  return `${line} L ${lastX} ${bottomY} L ${chartPadding} ${bottomY} Z`;
};

const tokenPath = buildPath(tokenTrend);
const revenuePath = buildPath(revenueTrend);
const revenueArea = buildArea(revenueTrend);

const LogoMark = ({size = 58}) => (
  <svg width={size} height={Math.round(size * 0.66)} viewBox="0 0 62 41" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M38.01 39.6943C37.1263 41.1364 35.2525 41.4057 34.0442 40.2642L28.6738 35.1904C27.4656 34.049 27.4843 32.0273 28.7133 30.9115L34.1258 25.9979C40.1431 20.5352 48.069 18.406 55.6129 20.2255L59.6853 21.2078C59.8306 21.2428 59.9654 21.3165 60.0771 21.422C60.6663 21.9787 60.3364 23.0194 59.552 23.078L59.465 23.0845C52.0153 23.6409 45.1812 27.9913 40.9759 34.8542L38.01 39.6943Z" fill="currentColor" />
    <path d="M15.296 36.5912C14.1726 37.8368 12.2763 37.7221 11.2913 36.349L0.547139 21.3709C-0.432786 20.0048 -0.0547272 18.0273 1.34794 17.1822L22.7709 4.27482C29.6029 0.158495 37.7319 -0.277291 44.8086 3.0934L60.3492 10.4956C60.5897 10.6101 60.7997 10.7872 60.9599 11.0106C61.8149 12.2025 60.8991 13.9056 59.5058 13.7148L50.2478 12.4467C42.8554 11.4342 35.4143 14.2848 30.1165 20.1587L15.296 36.5912Z" fill="currentColor" />
  </svg>
);

const GlassPanel = ({children, style}) => (
  <div
    style={{
      position: "relative",
      overflow: "hidden",
      borderRadius: 30,
      border: `1px solid ${palette.border}`,
      background: "linear-gradient(180deg, rgba(17,23,38,0.82), rgba(10,15,22,0.94))",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04), 0 22px 80px rgba(0,0,0,0.22)",
      backdropFilter: "blur(22px)",
      ...style,
    }}
  >
    {children}
  </div>
);

const LabelPill = ({label, accent, filled = false}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: filled ? "10px 16px" : "9px 14px",
      borderRadius: 999,
      background: filled ? `linear-gradient(90deg, rgba(99,210,151,0.16), rgba(126,168,255,0.12))` : "rgba(126,168,255,0.10)",
      border: filled ? "1px solid rgba(99,210,151,0.22)" : "1px solid rgba(126,168,255,0.18)",
      color: accent,
      fontSize: 14,
      letterSpacing: "0.02em",
      boxShadow: filled ? `0 0 20px rgba(126,168,255,0.16)` : "none",
    }}
  >
    <span style={{width: 9, height: 9, borderRadius: 999, background: accent, boxShadow: `0 0 12px ${accent}`}} />
    {label}
  </div>
);

const SparkBackground = ({frame}) => {
  return (
    <>
      {sparkSeeds.map((spark) => {
        const pulse = 0.18 + Math.max(0, Math.sin(frame / 12 + spark.id) * 0.38);
        return (
          <div
            key={spark.id}
            style={{
              position: "absolute",
              left: `${spark.left}%`,
              top: `${spark.top}%`,
              width: spark.size,
              height: spark.size,
              borderRadius: 999,
              background: spark.hue,
              boxShadow: `0 0 18px ${spark.hue}`,
              opacity: pulse,
              transform: `translateY(${Math.sin(frame / 18 + spark.id) * 11}px) translateX(${Math.cos(frame / 27 + spark.id) * 5}px)`,
            }}
          />
        );
      })}
    </>
  );
};

const FireworkBurst = ({frame, start, x, y, size, colors}) => {
  const elapsed = frame - start;
  if (elapsed < 0 || elapsed > 54) {
    return null;
  }

  const progress = clamp(elapsed / 54);
  const easeOut = 1 - (1 - progress) ** 3;
  const opacity = 1 - progress;
  const center = size / 2;
  const ringRadius = 24 + easeOut * size * 0.28;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) scale(${0.9 + easeOut * 0.18})`,
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{overflow: "visible"}}>
        <circle cx={center} cy={center} r={ringRadius * 0.92} fill="rgba(255,255,255,0.04)" />
        <circle cx={center} cy={center} r={ringRadius * 0.68} fill="rgba(126,168,255,0.05)" />
        <circle cx={center} cy={center} r={ringRadius} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.2" />
        <circle cx={center} cy={center} r={ringRadius * 0.56} fill="none" stroke="rgba(99,210,151,0.22)" strokeWidth="1.6" />
        {new Array(22).fill(true).map((_, index) => {
          const angle = (TAU / 22) * index + (index % 2 === 0 ? 0.08 : -0.08);
          const distance = size * (0.18 + 0.22 * ((index * 7) % 5) / 4) * (0.55 + easeOut * 0.7);
          const x2 = center + Math.cos(angle) * distance;
          const y2 = center + Math.sin(angle) * distance;
          const midX = center + Math.cos(angle) * distance * 0.48;
          const midY = center + Math.sin(angle) * distance * 0.48;
          const color = colors[index % colors.length];
          return (
            <g key={`${start}-${index}`}>
              <line x1={center} y1={center} x2={x2} y2={y2} stroke={color} strokeOpacity={0.86} strokeWidth={3.6 - (index % 3) * 0.45} strokeLinecap="round" />
              <circle cx={midX} cy={midY} r={3.4 - (index % 2) * 0.45} fill={color} fillOpacity={0.80} />
              <circle cx={x2} cy={y2} r={6.4 - (index % 3) * 0.7} fill={color} fillOpacity={0.92} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const FloatingChip = ({frame, start, index, label, value, accent}) => {
  const reveal = pop(frame, start + index * 9, FPS, 175);
  const yWave = Math.sin(frame / 18 + index) * 6;

  return (
    <GlassPanel
      style={{
        padding: "16px 18px",
        minWidth: 210,
        opacity: clamp(reveal),
        transform: `translateY(${(1 - reveal) * 28 + yWave}px) scale(${0.94 + reveal * 0.06})`,
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 10, color: palette.muted, fontSize: 12.5, textTransform: "uppercase", letterSpacing: "0.12em"}}>
        <span style={{width: 10, height: 10, borderRadius: 999, background: accent, boxShadow: `0 0 16px ${accent}`}} />
        {label}
      </div>
      <div style={{marginTop: 10, color: palette.text, fontSize: 25, lineHeight: 1.02, fontWeight: 600}}>{value}</div>
    </GlassPanel>
  );
};

const HeroOrb = ({frame}) => {
  const pulse = 0.94 + beatGlow(frame, 4) * 0.1;
  const spin = frame * 0.9;
  return (
    <div
      style={{
        position: "relative",
        width: 360,
        height: 360,
        borderRadius: 999,
        alignSelf: "center",
        justifySelf: "center",
        transform: `scale(${pulse})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 999,
          background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.20), rgba(126,168,255,0.16) 26%, rgba(139,92,246,0.16) 48%, rgba(99,210,151,0.12) 66%, transparent 76%)",
          filter: "blur(10px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 34,
          borderRadius: 999,
          border: `1px solid ${palette.border}`,
          background: "radial-gradient(circle at 28% 26%, rgba(126,168,255,0.40), rgba(139,92,246,0.16) 38%, rgba(5,7,9,0.24) 64%, rgba(5,7,9,0.72) 88%)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04), 0 0 70px rgba(126,168,255,0.16)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "14%",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.14)",
            transform: `rotate(${spin}deg) scaleY(0.68)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "20%",
            borderRadius: 999,
            border: "1px solid rgba(99,210,151,0.26)",
            transform: `rotate(${-spin * 1.35}deg) scaleX(0.64)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "30%",
            borderRadius: 999,
            background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), rgba(99,210,151,0.28) 26%, rgba(126,168,255,0.18) 56%, transparent 75%)",
            filter: "blur(12px)",
            opacity: 0.76,
          }}
        />
      </div>
    </div>
  );
};

const ReframeGraphic = ({frame, start, fps}) => {
  const reveal = pop(frame, start + 8, fps, 180);
  return (
    <div style={{display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap"}}>
      <div
        style={{
          padding: "10px 16px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.05)",
          border: `1px solid ${palette.border}`,
          color: palette.muted,
          fontSize: 17,
          textDecoration: reveal > 0.5 ? "line-through" : "none",
          opacity: 0.95 - reveal * 0.32,
        }}
      >
        token volume
      </div>
      <div style={{fontSize: 28, color: palette.blue, opacity: clamp(reveal)}}>→</div>
      <div
        style={{
          padding: "10px 16px",
          borderRadius: 999,
          background: "rgba(99,210,151,0.12)",
          border: "1px solid rgba(99,210,151,0.24)",
          color: palette.moss,
          fontSize: 17,
          boxShadow: "0 0 20px rgba(99,210,151,0.16)",
          transform: `translateY(${(1 - reveal) * 16}px)`,
          opacity: clamp(reveal),
        }}
      >
        revenue quality
      </div>
    </div>
  );
};

const InventoryGraphic = ({frame, start}) => {
  const reveal = pop(frame, start + 9, FPS, 180);
  return (
    <div style={{display: "grid", gap: 12}}>
      <div style={{display: "grid", gap: 8}}>
        <div style={{display: "flex", justifyContent: "space-between", color: palette.muted, fontSize: 14}}>
          <span>December inventory</span>
          <span style={{fontFamily: "JetBrains Mono, monospace"}}>100</span>
        </div>
        <div style={{height: 12, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden"}}>
          <div style={{width: "100%", height: "100%", background: `linear-gradient(90deg, ${palette.blue}, rgba(126,168,255,0.66))`}} />
        </div>
      </div>
      <div style={{display: "grid", gap: 8}}>
        <div style={{display: "flex", justifyContent: "space-between", color: palette.textSoft, fontSize: 14}}>
          <span>Now</span>
          <span style={{fontFamily: "JetBrains Mono, monospace"}}>≈33</span>
        </div>
        <div style={{height: 12, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden"}}>
          <div
            style={{
              width: `${33 * clamp(reveal)}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${palette.moss}, rgba(99,210,151,0.70))`,
              boxShadow: "0 0 18px rgba(99,210,151,0.36)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

const EfficiencyGraphic = ({frame, start}) => {
  const latest = interpolate(frame, [start + 6, start + 42], [0, 299], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const peak = interpolate(frame, [start + 14, start + 50], [0, 305], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const ring = clamp((frame - start) / 38);
  return (
    <div style={{display: "flex", alignItems: "center", gap: 18}}>
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 999,
          border: "1px solid rgba(250,93,25,0.20)",
          background: "radial-gradient(circle at 40% 35%, rgba(250,93,25,0.20), rgba(139,92,246,0.10) 48%, rgba(5,7,9,0.0) 72%)",
          position: "relative",
          boxShadow: "0 0 24px rgba(250,93,25,0.16)",
        }}
      >
        <svg width="104" height="104" viewBox="0 0 104 104" style={{position: "absolute", inset: 0}}>
          <circle cx="52" cy="52" r="38" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="6" />
          <circle
            cx="52"
            cy="52"
            r="38"
            fill="none"
            stroke={palette.papaya}
            strokeWidth="6"
            strokeDasharray={239}
            strokeDashoffset={239 - 239 * ring * 0.98}
            strokeLinecap="round"
            transform="rotate(-90 52 52)"
          />
        </svg>
        <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "JetBrains Mono, monospace", fontSize: 16}}>~peak</div>
      </div>
      <div style={{display: "grid", gap: 8}}>
        <div style={{color: palette.muted, fontSize: 14}}>Revenue / trillion tokens</div>
        <div style={{fontFamily: "JetBrains Mono, monospace", fontSize: 29, color: palette.text}}>{formatK(latest)}</div>
        <div style={{display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 11px", borderRadius: 999, background: "rgba(250,93,25,0.10)", border: "1px solid rgba(250,93,25,0.18)", color: palette.papaya, fontSize: 13}}>
          peak ≈ {formatK(peak)}
        </div>
      </div>
    </div>
  );
};

const ProofCard = ({frame, start, accent, glow, label, title, copy, children, index, fps}) => {
  const reveal = pop(frame, start, fps, 182 + index * 10);
  const beatLift = Math.sin(frame / 18 + index) * 5;
  return (
    <GlassPanel
      style={{
        padding: 24,
        minHeight: 248,
        opacity: clamp(reveal),
        transform: `translateY(${(1 - reveal) * 42 + beatLift}px) scale(${0.93 + reveal * 0.07})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "auto auto -60px -32px",
          width: 220,
          height: 220,
          borderRadius: 999,
          background: `radial-gradient(circle at 50% 50%, ${glow}, transparent 70%)`,
          filter: "blur(24px)",
          opacity: 0.42,
        }}
      />
      <div style={{position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 14, height: "100%"}}>
        <div style={{display: "flex", alignItems: "center", gap: 10, color: palette.muted, fontSize: 12.5, letterSpacing: "0.12em", textTransform: "uppercase"}}>
          <span style={{width: 10, height: 10, borderRadius: 999, background: accent, boxShadow: `0 0 16px ${accent}`}} />
          {label}
        </div>
        <div style={{fontSize: 44, lineHeight: 0.96, fontWeight: 600, letterSpacing: "-0.04em"}}>{title}</div>
        <div style={{color: palette.textSoft, fontSize: 19, lineHeight: 1.32}}>{copy}</div>
        <div style={{marginTop: "auto"}}>{children}</div>
      </div>
    </GlassPanel>
  );
};

const TrendChart = ({frame, start}) => {
  const reveal = pop(frame, start, FPS, 170);
  const drawRevenue = ease(frame, start + 18, 54);
  const drawTokens = ease(frame, start + 26, 54);
  const tokens = interpolate(frame, [start + 24, start + 68], [0, 54.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <GlassPanel
      style={{
        padding: 26,
        minHeight: 310,
        opacity: clamp(reveal),
        transform: `translateY(${(1 - reveal) * 34}px) scale(${0.96 + reveal * 0.04})`,
      }}
    >
      <div style={{display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 22, alignItems: "stretch", height: "100%"}}>
        <div style={{display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0}}>
          <div>
            <LabelPill label="What the charts reinforce" accent={palette.blue} />
            <div style={{marginTop: 16, fontSize: 44, lineHeight: 1.02, fontWeight: 600, letterSpacing: "-0.04em", maxWidth: 610}}>
              Monetization keeps climbing while supply tightens.
            </div>
            <div style={{marginTop: 14, color: palette.textSoft, fontSize: 20, lineHeight: 1.42, maxWidth: 620}}>
              Latest <span style={{fontFamily: "JetBrains Mono, monospace", color: palette.text}}>LLM tokens/day ≈ {tokens.toFixed(1)}B</span>, while the smoothed revenue trend still rises. That is the punchline.
            </div>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 18}}>
            {[
              {label: "Inventory", value: "≈33% of Dec", accent: palette.blue},
              {label: "Efficiency", value: "≈$299K / T", accent: palette.moss},
              {label: "Direction", value: "Up and right", accent: palette.papaya},
            ].map((item) => (
              <div key={item.label} style={{borderRadius: 22, border: `1px solid ${palette.border}`, background: "rgba(9,13,18,0.72)", padding: "14px 15px"}}>
                <div style={{display: "flex", alignItems: "center", gap: 9, color: palette.muted, fontSize: 13}}>
                  <span style={{width: 9, height: 9, borderRadius: 999, background: item.accent, boxShadow: `0 0 12px ${item.accent}`}} />
                  {item.label}
                </div>
                <div style={{marginTop: 10, fontSize: 21, lineHeight: 1.1, color: palette.text}}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{borderRadius: 24, border: `1px solid ${palette.border}`, background: "linear-gradient(180deg, rgba(9,13,18,0.78), rgba(5,7,9,0.92))", padding: 18, overflow: "hidden"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14}}>
            <div>
              <div style={{color: palette.text, fontSize: 18}}>Inventory vs revenue signal</div>
              <div style={{color: palette.muted, fontSize: 13, marginTop: 6}}>Normalized from the quoted takeaways</div>
            </div>
            <div style={{display: "flex", gap: 12, fontSize: 13, color: palette.textSoft}}>
              <span style={{display: "inline-flex", alignItems: "center", gap: 7}}><span style={{width: 9, height: 9, borderRadius: 999, background: palette.blue}} />Tokens/day</span>
              <span style={{display: "inline-flex", alignItems: "center", gap: 7}}><span style={{width: 9, height: 9, borderRadius: 999, background: palette.moss}} />Revenue</span>
            </div>
          </div>
          <svg width={chartWidth} height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            <defs>
              <linearGradient id="revenueAreaGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(99,210,151,0.34)" />
                <stop offset="100%" stopColor="rgba(99,210,151,0.02)" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((line) => {
              const y = chartPadding + ((chartHeight - chartPadding * 2) / 3) * line;
              return <line key={line} x1={chartPadding} x2={chartWidth - chartPadding} y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />;
            })}
            {tokenTrend.map((_, index) => {
              const x = chartPadding + ((chartWidth - chartPadding * 2) / (tokenTrend.length - 1)) * index;
              return <line key={`vertical-${index}`} x1={x} x2={x} y1={chartPadding} y2={chartHeight - chartPadding} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />;
            })}
            <path d={revenueArea} fill="url(#revenueAreaGradient)" opacity={drawRevenue} />
            <path d={tokenPath} pathLength="1" fill="none" stroke={palette.blue} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - drawTokens} />
            <path d={revenuePath} pathLength="1" fill="none" stroke={palette.moss} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - drawRevenue} />
            <circle cx={chartWidth - chartPadding} cy={chartPadding + (1 - revenueTrend[revenueTrend.length - 1]) * (chartHeight - chartPadding * 2)} r="6" fill={palette.moss} />
            <circle cx={chartWidth - chartPadding} cy={chartPadding + (1 - tokenTrend[tokenTrend.length - 1]) * (chartHeight - chartPadding * 2)} r="6" fill={palette.blue} />
          </svg>
          <div style={{display: "flex", justifyContent: "space-between", marginTop: 8, color: palette.muted, fontSize: 13}}>
            <span>December</span>
            <span>Latest</span>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
};

const FinaleChip = ({frame, start, index, label, value, accent}) => {
  const reveal = pop(frame, start + index * 8, FPS, 185);
  return (
    <div
      style={{
        borderRadius: 24,
        border: `1px solid ${palette.border}`,
        background: "rgba(17,23,38,0.72)",
        padding: "16px 18px",
        opacity: clamp(reveal),
        transform: `translateY(${(1 - reveal) * 24}px) scale(${0.94 + reveal * 0.06})`,
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 9, color: palette.muted, fontSize: 12.5, textTransform: "uppercase", letterSpacing: "0.12em"}}>
        <span style={{width: 10, height: 10, borderRadius: 999, background: accent, boxShadow: `0 0 14px ${accent}`}} />
        {label}
      </div>
      <div style={{marginTop: 10, fontSize: 23, lineHeight: 1.08, color: palette.text}}>{value}</div>
    </div>
  );
};

export const RevenueQualitySummaryVideo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const intro = ease(frame, 0, 24);
  const heroReveal = ease(frame, 10, 30);
  const cardsReveal = ease(frame, 106, 26);
  const chartReveal = ease(frame, 296, 28);
  const finaleReveal = ease(frame, 404, 28);
  const beat = beatGlow(frame, 0);
  const shock = impactStrength(frame);
  const cameraScale = 0.985 + intro * 0.02 + beat * 0.012 + shock * 0.016;
  const cameraX = Math.sin(frame / 19) * 5 + shock * Math.sin(frame * 1.5) * 8;
  const cameraY = Math.cos(frame / 24) * 4 - shock * 7;
  const finalePulse = 0.74 + beatGlow(frame, 10) * 0.12;

  return (
    <AbsoluteFill
      style={{
        background: [
          `radial-gradient(ellipse 58% 44% at ${12 + frame * 0.028}% 10%, rgba(99,210,151,0.14) 0%, rgba(126,168,255,0.10) 36%, transparent 72%)`,
          `radial-gradient(ellipse 52% 46% at 88% ${82 - frame * 0.012}%, rgba(250,93,25,0.14) 0%, rgba(139,92,246,0.11) 40%, transparent 76%)`,
          `linear-gradient(180deg, ${palette.bgSoft} 0%, ${palette.bg} 100%)`,
        ].join(","),
        color: palette.text,
        fontFamily: "Tomato Grotesk, Inter, system-ui, sans-serif",
      }}
    >
      <Audio src={staticFile("revenue-quality-fireworks.wav")} volume={0.92} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          opacity: 0.32,
        }}
      />

      <SparkBackground frame={frame} />
      {fireworkMoments.map((burst) => (
        <FireworkBurst key={`${burst.start}-${burst.x}-${burst.y}`} frame={frame} {...burst} />
      ))}

      <div
        style={{
          position: "absolute",
          left: -120,
          top: -120,
          width: 430,
          height: 430,
          borderRadius: 999,
          background: "radial-gradient(circle at 50% 50%, rgba(99,210,151,0.38), rgba(126,168,255,0.14) 56%, transparent 74%)",
          filter: "blur(34px)",
          transform: `translate(${Math.sin(frame / 21) * 24}px, ${Math.cos(frame / 30) * 20}px) scale(${1 + beat * 0.03})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 140,
          width: 420,
          height: 420,
          borderRadius: 999,
          background: "radial-gradient(circle at 30% 30%, rgba(126,168,255,0.60), rgba(139,92,246,0.28) 46%, rgba(250,93,25,0.12) 72%, transparent 78%)",
          filter: "blur(36px)",
          transform: `translate(${Math.cos(frame / 18) * 22}px, ${Math.sin(frame / 23) * 16}px) scale(${1 + beatGlow(frame, 7) * 0.03})`,
        }}
      />

      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: 44}}>
        <div
          style={{
            width: 1620,
            height: 930,
            borderRadius: 36,
            border: "1px solid rgba(255,255,255,0.06)",
            background: "linear-gradient(180deg, rgba(11,15,20,0.88), rgba(5,7,9,0.97))",
            boxShadow: "0 36px 90px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
            padding: "30px 32px 28px",
            transform: `translate(${cameraX}px, ${cameraY}px) scale(${cameraScale})`,
            opacity: intro,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
            <div style={{position: "absolute", right: 110, top: 88, width: 300, height: 300, borderRadius: 999, background: "radial-gradient(circle at 50% 50%, rgba(126,168,255,0.16), transparent 70%)", filter: "blur(32px)", opacity: 0.6}} />
            <div style={{position: "absolute", left: 40, bottom: -10, width: 280, height: 280, borderRadius: 999, background: "radial-gradient(circle at 50% 50%, rgba(99,210,151,0.12), transparent 70%)", filter: "blur(32px)", opacity: 0.7}} />
          </div>

          <div style={{position: "relative", zIndex: 1, display: "grid", gridTemplateRows: "auto auto auto auto auto", gap: 18, height: "100%"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", opacity: intro, transform: `translateY(${(1 - intro) * 18}px)`}}>
              <div style={{display: "flex", alignItems: "center", gap: 14}}>
                <div style={{width: 58, height: 58, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(17,23,38,0.9)", border: `1px solid ${palette.border}`, color: palette.text}}>
                  <LogoMark size={50} />
                </div>
                <div>
                  <div style={{fontSize: 22, fontWeight: 600, lineHeight: 1}}>Chutes</div>
                  <div style={{marginTop: 6, color: palette.muted, fontSize: 13}}>Revenue-quality cut / fireworks edition</div>
                </div>
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  borderRadius: 999,
                  padding: "10px 16px",
                  background: "rgba(99,210,151,0.10)",
                  border: "1px solid rgba(99,210,151,0.22)",
                  color: palette.moss,
                  fontSize: 13.5,
                  boxShadow: `0 0 22px rgba(99,210,151,${finalePulse * 0.22})`,
                }}
              >
                <span style={{width: 10, height: 10, borderRadius: 999, background: palette.moss, boxShadow: `0 0 16px rgba(99,210,151,${finalePulse})`}} />
                Signal over volume
              </div>
            </div>

            <div style={{display: "grid", gridTemplateColumns: "1.14fr 0.86fr", gap: 18, alignItems: "center"}}>
              <div style={{opacity: heroReveal, transform: `translateY(${(1 - heroReveal) * 32}px)`}}>
                <LabelPill label="What the post actually argues" accent={palette.blue} />
                <div style={{marginTop: 18, fontSize: 86, lineHeight: 0.92, letterSpacing: "-0.06em", fontWeight: 600, maxWidth: 720}}>
                  Revenue <span style={{background: "linear-gradient(90deg, #C4B5FD 0%, #7EA8FF 34%, #63D297 70%, #FCD34D 100%)", WebkitBackgroundClip: "text", color: "transparent"}}>quality</span> &gt; token volume
                </div>
                <div style={{marginTop: 18, color: palette.textSoft, fontSize: 23, lineHeight: 1.4, maxWidth: 780}}>
                  Better monetization. Stronger revenue quality. Execution that keeps compounding even while inventory tightens.
                </div>
                <div style={{display: "flex", gap: 14, flexWrap: "wrap", marginTop: 22}}>
                  {floatingChips.map((chip, index) => (
                    <FloatingChip key={chip.label} frame={frame} start={42} index={index} {...chip} />
                  ))}
                </div>
              </div>

              <div style={{display: "grid", gap: 16, justifyItems: "stretch", opacity: heroReveal, transform: `translateY(${(1 - heroReveal) * 22}px)`}}>
                <HeroOrb frame={frame} />
                <GlassPanel style={{padding: 22, minHeight: 156}}>
                  <div style={{color: palette.violet, fontSize: 54, lineHeight: 1, fontFamily: "Power Grotesk, Tomato Grotesk, sans-serif"}}>“</div>
                  <div style={{marginTop: 4, fontSize: 28, lineHeight: 1.18}}>
                    Inventory is down by roughly two-thirds since December, but revenue is still stable to higher.
                  </div>
                  <div style={{marginTop: 14, color: palette.textSoft, fontSize: 19, lineHeight: 1.34}}>
                    Better signal than any vanity metric.
                  </div>
                </GlassPanel>
              </div>
            </div>

            <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, opacity: cardsReveal}}>
              <ProofCard
                frame={frame}
                start={120}
                fps={fps}
                index={0}
                accent={palette.moss}
                glow="rgba(99,210,151,0.52)"
                label="Reframe"
                title="Not volume"
                copy={<span>Shift the story from throughput to <strong>monetization quality</strong>.</span>}
              >
                <ReframeGraphic frame={frame} start={120} fps={fps} />
              </ProofCard>

              <ProofCard
                frame={frame}
                start={173}
                fps={fps}
                index={1}
                accent={palette.blue}
                glow="rgba(126,168,255,0.48)"
                label="Hard proof"
                title="~2/3 lower"
                copy="Less inventory. No monetization break. That is the signal."
              >
                <InventoryGraphic frame={frame} start={173} />
              </ProofCard>

              <ProofCard
                frame={frame}
                start={221}
                fps={fps}
                index={2}
                accent={palette.papaya}
                glow="rgba(250,93,25,0.42)"
                label="Chart signal"
                title="≈$299K"
                copy={<span>Rev / trillion stays close to the <strong>≈$305K peak</strong>.</span>}
              >
                <EfficiencyGraphic frame={frame} start={221} />
              </ProofCard>
            </div>

            <div style={{opacity: chartReveal}}>
              <TrendChart frame={frame} start={322} />
            </div>

            <GlassPanel
              style={{
                padding: 24,
                marginTop: -2,
                opacity: finaleReveal,
                transform: `translateY(${(1 - finaleReveal) * 26}px) scale(${0.97 + finaleReveal * 0.03})`,
                background: "linear-gradient(180deg, rgba(17,23,38,0.86), rgba(8,12,18,0.96))",
              }}
            >
              <div style={{display: "flex", justifyContent: "space-between", gap: 18, alignItems: "flex-start"}}>
                <div>
                  <div style={{display: "inline-flex", alignItems: "center", gap: 10, color: palette.amber, fontSize: 14, padding: "8px 12px", borderRadius: 999, background: "rgba(252,211,77,0.10)", border: "1px solid rgba(252,211,77,0.16)"}}>
                    <span style={{width: 9, height: 9, borderRadius: 999, background: palette.amber, boxShadow: `0 0 14px ${palette.amber}`}} />
                    Why it lands
                  </div>
                  <div style={{marginTop: 16, fontSize: 50, lineHeight: 0.98, letterSpacing: "-0.045em", fontWeight: 600, maxWidth: 900}}>
                    Near-term execution is now backing the long-term vision.
                  </div>
                  <div style={{marginTop: 14, color: palette.textSoft, fontSize: 21, lineHeight: 1.42, maxWidth: 900}}>
                    Lower inventory. Stable-to-up revenue. Efficiency still near peak. The cut is supposed to feel like the data earned its own fireworks.
                  </div>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: 10, minWidth: 170}}>
                  <LabelPill label="Punchier cut" accent={palette.moss} filled />
                  <div style={{color: palette.muted, fontSize: 14, lineHeight: 1.4}}>Music + impacts + brand-color bursts timed to the proof beats.</div>
                </div>
              </div>
              <div style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 20}}>
                {finaleChips.map((chip, index) => (
                  <FinaleChip key={chip.label} frame={frame} start={428} index={index} {...chip} />
                ))}
              </div>
            </GlassPanel>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
