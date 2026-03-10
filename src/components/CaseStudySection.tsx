import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Lightbulb, ArrowRight } from "lucide-react";

const CaseStudySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Case Study</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <div className="inline-flex p-3 rounded-xl bg-destructive/10 mb-4">
              <AlertTriangle size={24} className="text-destructive" />
            </div>
            <h3 className="text-xl font-bold mb-3">Problem</h3>
            <p className="text-muted-foreground leading-relaxed">
              Students don't know which topic they are weak at after taking exams. Traditional grading systems only provide a final score without detailed analysis.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass rounded-2xl p-8 gradient-border"
          >
            <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
              <Lightbulb size={24} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Solution</h3>
            <p className="text-muted-foreground leading-relaxed">
              An AI-powered platform that analyzes test results, identifies knowledge gaps, and provides personalized study recommendations for each student.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-8"
        >
          <ArrowRight size={24} className="text-primary animate-float" />
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudySection;
