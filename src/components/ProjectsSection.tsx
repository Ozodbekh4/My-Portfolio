import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X, Code2 } from "lucide-react";
import projectAi from "@/assets/project-ai-platform.jpg";
import projectLanding from "@/assets/project-landing-page.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";

const projects = [
  {
    title: "AI Test Analysis Platform",
    desc: "An intelligent platform that analyzes student test results and provides detailed insights on weak areas using AI.",
    techs: ["React", "Python", "Django", "TensorFlow"],
    image: projectAi,
    demo: "#",
    github: "#",
    code: `// AI Analysis Engine
async function analyzeTest(answers) {
  const results = await model.predict(answers);
  return results.map(r => ({
    topic: r.topic,
    score: r.confidence,
    recommendation: generateTip(r)
  }));
}`,
  },
  {
    title: "Modern Landing Page",
    desc: "A sleek, conversion-optimized landing page with smooth animations, glassmorphism, and responsive design.",
    techs: ["HTML", "CSS", "JavaScript", "GSAP"],
    image: projectLanding,
    demo: "#",
    github: "#",
    code: `<!-- Hero Section -->
<section class="hero">
  <h1 class="gradient-text">
    Build Something Amazing
  </h1>
  <p>Modern design meets performance</p>
  <button class="cta-btn">
    Get Started
  </button>
</section>`,
  },
  {
    title: "Dashboard UI",
    desc: "A comprehensive analytics dashboard with real-time data visualization, interactive charts, and dark mode.",
    techs: ["React", "Chart.js", "Tailwind", "REST API"],
    image: projectDashboard,
    demo: "#",
    github: "#",
    code: `// Dashboard Widget
const StatsWidget = ({ data }) => (
  <Card className="glass">
    <h3>{data.title}</h3>
    <span className="text-3xl font-bold">
      {data.value.toLocaleString()}
    </span>
    <TrendChart data={data.trend} />
  </Card>
);`,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [codeModal, setCodeModal] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group glass rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                  <a href={project.demo} className="p-3 rounded-xl glass hover:glow transition-all">
                    <ExternalLink size={18} />
                  </a>
                  <a href={project.github} className="p-3 rounded-xl glass hover:glow transition-all">
                    <Github size={18} />
                  </a>
                  <button onClick={() => setCodeModal(i)} className="p-3 rounded-xl glass hover:glow transition-all">
                    <Code2 size={18} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techs.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-md bg-secondary text-xs font-mono text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Code Modal */}
        {codeModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4"
            onClick={() => setCodeModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-strong rounded-2xl p-6 max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">{projects[codeModal].title}</h3>
                <button onClick={() => setCodeModal(null)} className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <pre className="bg-background rounded-xl p-4 overflow-x-auto text-sm font-mono text-muted-foreground leading-relaxed">
                <code>{projects[codeModal].code}</code>
              </pre>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
