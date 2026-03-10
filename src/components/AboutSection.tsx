import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Zap } from "lucide-react";

const techs = ["HTML", "CSS", "JavaScript", "React", "Python", "Django"];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a passionate web developer who loves creating beautiful, functional, and user-centric digital experiences. With a keen eye for design and a love for clean code, I strive to build applications that are both visually stunning and technically robust.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My focus is on delivering modern UI/UX with attention to detail, performance, and accessibility. I believe great software should feel effortless to use.
            </p>
            <div className="flex flex-wrap gap-2 pt-4">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-lg glass text-sm font-mono text-primary hover:glow transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid gap-4"
          >
            {[
              { icon: Code2, title: "Clean Code", desc: "Writing maintainable, scalable and well-documented code." },
              { icon: Palette, title: "UI/UX Design", desc: "Crafting intuitive interfaces with modern design principles." },
              { icon: Zap, title: "Performance", desc: "Optimizing for speed, accessibility and best practices." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-xl p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg gradient-bg">
                    <Icon size={20} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{title}</h3>
                    <p className="text-muted-foreground text-sm">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
