import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import projectAi from "@/assets/project-ai-platform.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";

const DevicePreviewSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Device Preview</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* MacBook */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative"
          >
            <div className="glass rounded-xl p-2 pb-4 max-w-md">
              {/* Top bar */}
              <div className="flex items-center gap-2 px-3 py-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <div className="flex-1 mx-4">
                  <div className="h-5 rounded-md bg-secondary flex items-center justify-center">
                    <span className="text-[10px] text-muted-foreground font-mono">ozodbek.dev</span>
                  </div>
                </div>
              </div>
              <img src={projectAi} alt="MacBook preview" className="rounded-lg w-full" loading="lazy" />
            </div>
            {/* Stand */}
            <div className="mx-auto w-24 h-3 bg-border/50 rounded-b-lg" />
            <div className="mx-auto w-36 h-1 bg-border/30 rounded-b-lg" />
            <p className="text-center text-muted-foreground text-xs mt-3 font-mono">MacBook Pro</p>
          </motion.div>

          {/* iPhone */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="relative"
          >
            <div className="glass rounded-[2rem] p-3 w-48">
              {/* Notch */}
              <div className="mx-auto w-20 h-5 bg-background rounded-b-xl mb-2" />
              <img src={projectDashboard} alt="iPhone preview" className="rounded-2xl w-full aspect-[9/16] object-cover" loading="lazy" />
              {/* Home indicator */}
              <div className="mx-auto w-16 h-1 bg-muted-foreground/30 rounded-full mt-3" />
            </div>
            <p className="text-center text-muted-foreground text-xs mt-3 font-mono">iPhone 15 Pro</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DevicePreviewSection;
