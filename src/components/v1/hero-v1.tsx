import { projects } from "@/data/projects.ts";

const sideProjectCount = projects.filter((p) => p.kind === "side").length;

export default function HeroV1() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="font-mono text-sm text-ocean-primary">
                <span className="text-slate-400">const</span>{" "}
                <span className="text-ocean-warning">developer</span>{" "}
                <span className="text-slate-400">=</span>{" "}
                <span className="text-ocean-success">{"{"}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold">
                <span className="text-slate-100">Artfred</span>
                <br />
                <span className="text-laravel-red">Dela Cruz</span>
              </h1>
              <div className="font-mono text-sm text-slate-400 ml-6">
                <div>
                  name: <span className="text-ocean-success">"Artfred Dela Cruz"</span>,
                </div>
                <div>
                  role: <span className="text-ocean-success">"Full Stack Developer"</span>,
                </div>
                <div>
                  passion: <span className="text-ocean-success">"Building Web Solutions"</span>
                </div>
              </div>
              <div className="font-mono text-sm text-ocean-success">{"}"}</div>
            </div>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              Experienced Laravel and Vue.js developer based in the Philippines, focused on building scalable web applications that solve real business problems. Outside work, I make and release my own apps with AI-assisted development: {sideProjectCount} so far, for desktop, mobile and Chrome.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const element = document.getElementById("projects");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-primary"
              >
                View My Work
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-secondary"
              >
                Get In Touch
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("side-projects");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-secondary"
              >
                See My Apps
              </button>
            </div>
            
            <div className="flex space-x-6 pt-4">
              <a
                href="mailto:artfred16delacruz@gmail.com"
                className="text-slate-400 hover:text-ocean-primary transition-colors"
              >
                <i className="fas fa-envelope text-xl"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/artfred-dela-cruz-983437177"
                className="text-slate-400 hover:text-ocean-primary transition-colors"
              >
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a
                href="https://github.com/artfred16"
                className="text-slate-400 hover:text-ocean-primary transition-colors"
              >
                <i className="fab fa-github text-xl"></i>
              </a>
            </div>
          </div>
          
          {/* Code Animation */}
          <div className="bg-ocean-surface rounded-lg p-6 border border-ocean-outline">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 bg-ocean-error rounded-full"></div>
              <div className="w-3 h-3 bg-ocean-warning rounded-full"></div>
              <div className="w-3 h-3 bg-ocean-success rounded-full"></div>
              <span className="text-slate-400 text-sm ml-4">artfred.php</span>
            </div>
            <div className="font-mono text-sm space-y-2">
              <div>
                <span className="text-ocean-secondary">&lt;?php</span>
              </div>
              <div className="ml-4">
                <span className="text-ocean-secondary">namespace</span>{" "}
                <span className="text-ocean-warning">App\Developer</span>
                <span className="text-slate-400">;</span>
              </div>
              <div className="ml-4">
                <span className="text-ocean-secondary">class</span>{" "}
                <span className="text-ocean-primary">ArtfredDelaCruz</span>
              </div>
              <div className="ml-4 text-slate-400">{"{"}</div>
              <div className="ml-8">
                <span className="text-ocean-secondary">public function</span>{" "}
                <span className="text-ocean-warning">getSkills</span>
                <span className="text-slate-400">(): </span>
                <span className="text-ocean-primary">array</span>
              </div>
              <div className="ml-8 text-slate-400">{"{"}</div>
              <div className="ml-12">
                <span className="text-ocean-secondary">return</span>{" "}
                <span className="text-slate-400">[</span>
              </div>
              <div className="ml-16">
                <span className="text-ocean-success">'PHP'</span>
                <span className="text-slate-400">,</span>{" "}
                <span className="text-ocean-success">'Laravel'</span>
                <span className="text-slate-400">,</span>
              </div>
              <div className="ml-16">
                <span className="text-ocean-success">'Vue.js'</span>
                <span className="text-slate-400">,</span>{" "}
                <span className="text-ocean-success">'MySQL'</span>
                <span className="text-slate-400">,</span>
              </div>
              <div className="ml-16">
                <span className="text-ocean-success">'TypeScript'</span>
                <span className="text-slate-400">,</span>{" "}
                <span className="text-ocean-success">'AI-Assisted Dev'</span>
              </div>
              <div className="ml-12 text-slate-400">];</div>
              <div className="ml-8 text-slate-400">{"}"}</div>
              <div className="ml-4 text-slate-400">{"}"}</div>
              <div>
                <span className="text-ocean-secondary">?&gt;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
