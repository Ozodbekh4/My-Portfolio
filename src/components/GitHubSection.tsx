import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Star, GitCommit, FolderGit2 } from "lucide-react";

const ghStats = [
  { icon: FolderGit2, label: "Public Repos", value: "23" },
  { icon: Star, label: "Stars", value: "54" },
  { icon: GitCommit, label: "Commits", value: "1,200+" },
];

const GitHubSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <Github size={28} className="text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">GitHub Activity</h2>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {ghStats.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.5 }}
                className="text-center"
              >
                <Icon size={24} className="mx-auto mb-3 text-primary" />
                <div className="text-2xl md:text-3xl font-bold mb-1">{value}</div>
                <p className="text-muted-foreground text-sm">{label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;
