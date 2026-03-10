import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const skills = [
  { name: "HTML", level: 95, color: "hsl(var(--primary))" },
  { name: "CSS", level: 90, color: "hsl(var(--primary))" },
  { name: "JavaScript", level: 85, color: "hsl(var(--accent))" },
  { name: "React", level: 75, color: "hsl(var(--accent))" },
  { name: "Python", level: 70, color: "hsl(var(--primary))" },
];

const RadarChart = ({ inView }: { inView: boolean }) => {
  const size = 250;
  const center = size / 2;
  const levels = 5;
  const angleStep = (2 * Math.PI) / skills.length;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * (center - 30);
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  };

  const polygonPoints = skills.map((s, i) => {
    const p = getPoint(i, inView ? s.level : 0);
    return `${p.x},${p.y}`;
  }).join(" ");

  return (
    <svg width={size} height={size} className="mx-auto">
      {/* Grid */}
      {Array.from({ length: levels }).map((_, l) => {
        const pts = skills.map((_, i) => {
          const p = getPoint(i, ((l + 1) / levels) * 100);
          return `${p.x},${p.y}`;
        }).join(" ");
        return <polygon key={l} points={pts} fill="none" stroke="hsl(var(--border))" strokeWidth="1" />;
      })}
      {/* Axes */}
      {skills.map((s, i) => {
        const p = getPoint(i, 100);
        return (
          <g key={s.name}>
            <line x1={center} y1={center} x2={p.x} y2={p.y} stroke="hsl(var(--border))" strokeWidth="1" />
            <text
              x={p.x + (p.x > center ? 8 : p.x < center ? -8 : 0)}
              y={p.y + (p.y > center ? 16 : p.y < center ? -8 : 0)}
              textAnchor={p.x > center + 5 ? "start" : p.x < center - 5 ? "end" : "middle"}
              className="fill-muted-foreground text-xs font-mono"
            >
              {s.name}
            </text>
          </g>
        );
      })}
      {/* Data */}
      <polygon
        points={polygonPoints}
        fill="hsl(var(--primary) / 0.2)"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        className="transition-all duration-1000"
      />
      {skills.map((s, i) => {
        const p = getPoint(i, inView ? s.level : 0);
        return (
          <circle
            key={s.name}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="hsl(var(--primary))"
            className="transition-all duration-1000"
          />
        );
      })}
    </svg>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Progress bars */}
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-sm">{skill.name}</span>
                  <span className="font-mono text-sm text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ delay: i * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full gradient-bg"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass rounded-2xl p-8"
          >
            <RadarChart inView={inView} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
