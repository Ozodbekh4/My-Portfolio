import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Briefcase, Code, Cpu, Calendar } from "lucide-react";

const stats = [
  { icon: Briefcase, label: "Projects Built", value: 15, suffix: "+" },
  { icon: Code, label: "Lines of Code", value: 20000, suffix: "+" },
  { icon: Cpu, label: "Technologies Used", value: 10, suffix: "+" },
  { icon: Calendar, label: "Years Coding", value: 3, suffix: "+" },
];

const AnimatedCounter = ({ target, inView, suffix }: { target: number; inView: boolean; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

const StatsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, label, value, suffix }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-6 text-center card-hover"
            >
              <div className="inline-flex p-3 rounded-xl gradient-bg mb-4">
                <Icon size={24} className="text-primary-foreground" />
              </div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter target={value} inView={inView} suffix={suffix} />
              </div>
              <p className="text-muted-foreground text-sm">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
