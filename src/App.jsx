import { useState } from "react";
import {
  LayoutDashboard,
  Sparkles,
  FolderKanban,
  Network,
  Route,
  ShieldCheck,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Cloud,
  Zap,
  Clock3,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

import Analyzer from "./pages/Analyzer";
import "./App.css";

const projects = [
  {
    name: "Smart Waste Management",
    category: "Artificial Intelligence",
    status: "In progress",
    progress: 72,
    icon: BrainCircuit
  },
  {
    name: "Cloud Expense Tracker",
    category: "Cloud Computing",
    status: "Planning",
    progress: 35,
    icon: Cloud
  },
  {
    name: "Student Connect Platform",
    category: "Web Development",
    status: "Completed",
    progress: 100,
    icon: Code2
  }
];

function App() {
  const [active, setActive] = useState("Overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [idea, setIdea] = useState("");

  const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "AI Analyzer", icon: Sparkles },
    { label: "My Projects", icon: FolderKanban },
    { label: "Architecture", icon: Network },
    { label: "Roadmap", icon: Route },
    { label: "Risk Radar", icon: ShieldCheck }
  ];

  const analyzeIdea = () => {
    if (!idea.trim()) return;
    setActive("AI Analyzer");
  };

  return (
    <div className="app-shell">

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit size={25} />
          </div>
          <div>
            <h2>NEXUS<span>AI</span></h2>
            <p>INTELLIGENCE STUDIO</p>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">N</div>
          <div>
            <strong>Personal Workspace</strong>
            <small>Free workspace</small>
          </div>
          <ChevronRight size={16} />
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${
                  active === item.label ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.label);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "AI Analyzer" && (
                  <span className="new-label">AI</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            Settings
          </button>

          <div className="profile">
            <div className="profile-avatar">N</div>
            <div>
              <strong>NEXUS Builder</strong>
              <small>Project Creator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={22} />
            </button>
            <span className="breadcrumb">Workspace</span>
            <ChevronRight size={15} />
            <strong>{active}</strong>
          </div>

          <div className="topbar-right">
            <div className="status-indicator">
              <span />
              System online
            </div>
            <button className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="top-avatar">N</div>
          </div>
        </header>

        <div className="dashboard">
          {active === "AI Analyzer" ? (
            <Analyzer initialIdea={idea} />
          ) : active === "My Projects" ? (
            <ProjectsPage onNewProject={() => setActive("AI Analyzer")} />
          ) : (
            <>

          <section className="welcome-section">
            <div>
              <div className="eyebrow">
                <Sparkles size={14} />
                YOUR AI DEVELOPMENT COMMAND CENTER
              </div>
              <h1>Build something <span>extraordinary.</span></h1>
              <p>
                Transform your ideas into intelligent, structured
                software projects. Your next big thing starts here.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setActive("AI Analyzer")}
            >
              <Plus size={18} />
              New project
            </button>
          </section>

          <section className="hero-card">
            <div className="hero-content">
              <div className="hero-tag">
                <Sparkles size={14} />
                INTELLIGENCE ENGINE
              </div>

              <h2>Have an idea?<br />
                <span>Let's make it real.</span>
              </h2>

              <p>
                Describe your idea. Our AI-powered project
                intelligence engine will help transform it into
                a development blueprint.
              </p>

              <div className="idea-input">
                <input
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="Describe your next big idea..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") analyzeIdea();
                  }}
                />
                <button onClick={analyzeIdea}>
                  Analyze idea <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="suggestions">
                <span>Try:</span>
                <button onClick={() => setIdea("AI-powered education platform")}>
                  AI Education
                </button>
                <button onClick={() => setIdea("Smart healthcare application")}>
                  Smart Healthcare
                </button>
                <button onClick={() => setIdea("Cloud-based finance tracker")}>
                  Cloud Finance
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="core-glow">
                <BrainCircuit size={65} strokeWidth={1.3} />
              </div>
              <div className="floating-node node-one">
                <Code2 size={19} />
              </div>
              <div className="floating-node node-two">
                <Cloud size={19} />
              </div>
              <div className="floating-node node-three">
                <Zap size={19} />
              </div>
              <div className="floating-node node-four">
                <Network size={19} />
              </div>
              <span className="visual-caption">AI CORE ACTIVE</span>
            </div>
          </section>

          <section className="stats-grid">
            <StatCard
              icon={FolderKanban}
              label="Total Projects"
              value="03"
              detail="Your project portfolio"
              color="purple"
            />
            <StatCard
              icon={Zap}
              label="Completed"
              value="01"
              detail="Successfully completed"
              color="blue"
            />
            <StatCard
              icon={BrainCircuit}
              label="AI Analyses"
              value="12"
              detail="Project insights generated"
              color="pink"
            />
            <StatCard
              icon={Clock3}
              label="Build Activity"
              value="Active"
              detail="Keep moving forward"
              color="green"
            />
          </section>

          <section className="projects-section">
            <div className="section-heading">
              <div>
                <h2>Recent projects</h2>
                <p>Your ideas, becoming reality.</p>
              </div>
              <button
                className="text-button"
                onClick={() => setActive("My Projects")}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  showExplore
                  onExplore={() => setActive("My Projects")}
                />
              ))}
            </div>
          </section>

          <section className="bottom-grid">
            <div className="info-card">
              <div className="info-icon purple-icon">
                <BrainCircuit size={21} />
              </div>
              <div>
                <h3>AI Project Intelligence</h3>
                <p>
                  Turn an unstructured idea into a clear
                  development strategy.
                </p>
                <button onClick={() => setActive("AI Analyzer")}>
                  Explore analyzer <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon blue-icon">
                <Cloud size={21} />
              </div>
              <div>
                <h3>Cloud-ready thinking</h3>
                <p>
                  Plan scalable solutions with cloud architecture
                  recommendations.
                </p>
                <button onClick={() => setActive("Architecture")}>
                  Explore architecture <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </section>

          <footer>
            <span>© 2026 NEXUS AI. Built for innovators.</span>
            <span>Powered by intelligence. Designed for builders.</span>
          </footer>
            </>
          )}

        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, detail, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={20} />
      </div>
      <p>{label}</p>
      <h2>{value}</h2>
      <small>{detail}</small>
    </div>
  );
}

function ProjectsPage({ onNewProject }) {
  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <FolderKanban size={14} />
            PROJECT WORKSPACE
          </div>
          <h1>Your <span>projects.</span></h1>
          <p>Track progress and revisit the ideas you are building.</p>
        </div>
        <button className="primary-button" onClick={onNewProject}>
          <Plus size={18} />
          New project
        </button>
      </section>

      <section className="projects-section">
        <div className="section-heading">
          <div>
            <h2>Project portfolio</h2>
            <p>{projects.length} projects in your workspace</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <footer>
        <span>© 2026 NEXUS AI. Built for innovators.</span>
        <span>Powered by intelligence. Designed for builders.</span>
      </footer>
    </>
  );
}

function ProjectCard({ project, showExplore = false, onExplore }) {
  const Icon = project.icon;
  const statusClass =
    project.status === "Completed"
      ? "completed"
      : project.status === "Planning"
      ? "planning"
      : "";

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon">
          <Icon size={22} />
        </div>
        <span className={`project-status ${statusClass}`}>{project.status}</span>
      </div>

      <h3>{project.name}</h3>
      <p>{project.category}</p>

      <div className="progress-heading">
        <span>Progress</span>
        <strong>{project.progress}%</strong>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${project.progress}%` }} />
      </div>

      {showExplore && (
        <button className="project-open" onClick={onExplore}>
          Explore project <ArrowUpRight size={16} />
        </button>
      )}
    </article>
  );
}

export default App;
