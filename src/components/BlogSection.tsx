import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const posts = [
  { title: "How I Built My Portfolio", preview: "A deep dive into the design decisions, tech stack, and animations behind this portfolio site.", date: "Mar 2026" },
  { title: "Best CSS Animations", preview: "Exploring modern CSS animation techniques including keyframes, transitions, and scroll-driven animations.", date: "Feb 2026" },
  { title: "JavaScript Tips & Tricks", preview: "Essential JavaScript patterns every developer should know for cleaner, more efficient code.", date: "Jan 2026" },
];

const BlogSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Blog</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass rounded-2xl p-6 card-hover group cursor-pointer"
            >
              <span className="text-xs font-mono text-primary">{post.date}</span>
              <h3 className="text-lg font-bold mt-2 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.preview}</p>
              <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                Read More <ArrowRight size={14} />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
