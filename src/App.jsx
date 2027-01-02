import { useState } from "react";
import {
  AlertCircle,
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
import { demoProject } from "./demoProject";
import "./App.css";

const savedProjectsKey = "nexus-ai.saved-projects";

function readSavedProjects() {
  try {
    const stored = window.localStorage.getItem(savedProjectsKey);
    if (!stored) return { projects: [], loadError: "", writeError: "" };

    const savedProjects = JSON.parse(stored);
    if (
      !Array.isArray(savedProjects) ||
      savedProjects.some((project) =>
        !project ||
        typeof project.id !== "string" ||
        typeof project.name !== "string" ||
        !project.blueprint ||
        typeof project.blueprint !== "object"
      )
    ) {
      throw new Error("Saved project data has an unexpected format.");
    }

    return { projects: savedProjects, loadError: "", writeError: "" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown storage error.";
    return {
      projects: [],
      loadError: `Saved projects could not be loaded: ${message}`,
      writeError: ""
    };
  }
}

function App() {
  const demoRequested = new URLSearchParams(window.location.search).get("demo") === "1";
  const [active, setActive] = useState(demoRequested ? "AI Analyzer" : "Overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [idea, setIdea] = useState(demoRequested ? demoProject.idea : "");
  const [savedProjectState, setSavedProjectState] = useState(readSavedProjects);
  const [projectToOpen, setProjectToOpen] = useState(demoRequested ? demoProject : null);
  const allProjects = savedProjectState.projects;
  const analysisCount = allProjects.filter((project) => project.blueprint).length;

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
    setProjectToOpen(null);
    setActive("AI Analyzer");
  };

  function openDemoProject() {
    setIdea(demoProject.idea);
    setProjectToOpen(demoProject);
    setActive("AI Analyzer");
    setMobileMenu(false);
  }

  function saveProject({ idea: projectIdea, category, level, blueprint }) {
    if (savedProjectState.loadError) {
      throw new Error(savedProjectState.loadError);
    }

    const firstSentence = projectIdea.trim().split(/[.!?\r\n]/)[0].trim();
    const project = {
      id: window.crypto.randomUUID(),
      name: firstSentence.length > 60
        ? `${firstSentence.slice(0, 57).trimEnd()}...`
        : firstSentence || "New project",
      category,
      level,
      idea: projectIdea.trim(),
      blueprint,
      status: "Planning",
      progress: 0,
      iconName: "BrainCircuit",
      createdAt: new Date().toISOString()
    };
    const nextProjects = [project, ...savedProjectState.projects];

    try {
      window.localStorage.setItem(savedProjectsKey, JSON.stringify(nextProjects));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown storage error.";
      const writeError = `Project could not be saved in this browser: ${message}`;
      setSavedProjectState((current) => ({ ...current, writeError }));
      throw new Error(writeError, { cause: error });
    }

    setSavedProjectState({
      projects: nextProjects,
      loadError: "",
      writeError: ""
    });
  }

  function openSavedProject(project) {
    setProjectToOpen(project);
    setActive("AI Analyzer");
  }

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
                  if (item.label === "AI Analyzer") setProjectToOpen(null);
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
            <div className={`status-indicator ${import.meta.env.VITE_API_URL ? "api-configured" : "preview-ready"}`}>
              <span />
              {import.meta.env.VITE_API_URL ? "API URL configured" : "Preview mode"}
            </div>
            <button
              className="icon-button"
              aria-label="Search projects"
              onClick={() => setActive("My Projects")}
            >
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
            <Analyzer
              initialIdea={projectToOpen ? projectToOpen.idea : idea}
              initialCategory={projectToOpen ? projectToOpen.category : "Artificial Intelligence"}
              initialLevel={projectToOpen ? projectToOpen.level : "Intermediate"}
              initialResult={projectToOpen ? projectToOpen.blueprint : null}
              initialSaved={Boolean(projectToOpen?.id)}
              onSaveProject={saveProject}
            />
          ) : active === "My Projects" ? (
            <ProjectsPage
              projects={allProjects}
              storageError={savedProjectState.loadError || savedProjectState.writeError}
              onNewProject={() => {
                setProjectToOpen(null);
                setActive("AI Analyzer");
              }}
              onOpenProject={openSavedProject}
            />
          ) : ["Architecture", "Roadmap", "Risk Radar"].includes(active) ? (
            <ProjectInsightsPage
              section={active}
              projects={savedProjectState.projects}
              onAnalyze={() => {
                setProjectToOpen(null);
                setActive("AI Analyzer");
              }}
            />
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
              <button className="demo-link" type="button" onClick={openDemoProject}>
                Explore a complete sample blueprint <ArrowUpRight size={15} />
              </button>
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
              value={String(allProjects.length).padStart(2, "0")}
              detail="Your project portfolio"
              color="purple"
            />
            <StatCard
              icon={Zap}
              label="Completed"
              value={String(allProjects.filter((project) => project.status === "Completed").length).padStart(2, "0")}
              detail="Successfully completed"
              color="blue"
            />
            <StatCard
              icon={BrainCircuit}
              label="AI Analyses"
              value={String(analysisCount).padStart(2, "0")}
              detail="Project insights generated"
              color="pink"
            />
            <StatCard
              icon={Clock3}
              label="Build Activity"
              value={allProjects.length > 0 ? "Started" : "None"}
              detail={allProjects.length > 0 ? "Projects saved in this browser" : "No saved projects yet"}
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

            {allProjects.length > 0 ? (
              <div className="projects-grid">
                {allProjects.slice(0, 3).map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    showExplore
                    onExplore={() => setActive("My Projects")}
                  />
                ))}
              </div>
            ) : (
              <div className="insights-empty-state">
                <FolderKanban size={28} />
                <h2>No saved projects yet</h2>
                <p>Analyze and save an idea to start building your project portfolio.</p>
                <button className="primary-button" onClick={() => setActive("AI Analyzer")}>
                  <Sparkles size={17} />
                  Start with an idea
                </button>
                <button className="text-button demo-empty-action" onClick={openDemoProject}>
                  Explore the sample project <ArrowUpRight size={15} />
                </button>
              </div>
            )}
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

function ProjectsPage({ projects, storageError, onNewProject, onOpenProject }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.category} ${project.status} ${project.idea || ""}`
      .toLowerCase()
      .includes(normalizedQuery)
  );

  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <FolderKanban size={14} />
            PROJECT WORKSPACE
          </div>
          <h1>Your <span>projects.</span></h1>
          <p>Track progress and revisit ideas saved in this browser.</p>
        </div>
        <button className="primary-button" onClick={onNewProject}>
          <Plus size={18} />
          New project
        </button>
      </section>

      <section className="projects-section">
        {storageError && (
          <div className="analyzer-error" role="alert">
            <AlertCircle size={18} />
            {storageError}
          </div>
        )}
        {projects.length > 0 ? (
          <>
            <div className="section-heading">
              <div>
                <h2>Project portfolio</h2>
                <p>{projects.length} projects in your workspace</p>
              </div>
            </div>
            <label className="project-search">
              <Search size={17} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects by name, category, or idea"
                aria-label="Search projects by name, category, or idea"
              />
            </label>
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  showExplore
                  onExplore={() => onOpenProject(project)}
                />
              ))}
            </div>
            {filteredProjects.length === 0 && (
              <p className="project-search-empty">No projects match “{query}”.</p>
            )}
          </>
        ) : (
          <div className="insights-empty-state">
            <FolderKanban size={28} />
            <h2>No saved projects yet</h2>
            <p>Analyze and save a project to see it in your portfolio.</p>
            <button className="primary-button" onClick={onNewProject}>
              <Plus size={18} />
              Create your first project
            </button>
          </div>
        )}
      </section>

      <footer>
        <span>© 2026 NEXUS AI. Built for innovators.</span>
        <span>Powered by intelligence. Designed for builders.</span>
      </footer>
    </>
  );
}

function ProjectInsightsPage({ section, projects, onAnalyze }) {
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || "");
  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) || projects[0];
  const blueprint = selectedProject ? selectedProject.blueprint : null;
  const pageDetails = {
    Architecture: {
      icon: Network,
      description: "Review the technology stack and cloud services for a saved project."
    },
    Roadmap: {
      icon: Route,
      description: "Follow the implementation steps generated for a saved project."
    },
    "Risk Radar": {
      icon: ShieldCheck,
      description: "Review the risks and mitigations identified in a saved project."
    }
  }[section];
  const Icon = pageDetails.icon;

  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <Icon size={14} />
            {section.toUpperCase()}
          </div>
          <h1>{section} <span>insights.</span></h1>
          <p>{pageDetails.description}</p>
        </div>
      </section>

      {selectedProject ? (
        <>
          <div className="insights-controls">
            <label htmlFor="insights-project">Saved project</label>
            <select
              id="insights-project"
              value={selectedProject.id}
              onChange={(event) => setSelectedProjectId(event.target.value)}
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>

          {section === "Architecture" ? (
            <div className="insights-grid">
              <article className="insight-card">
                <h2>Technology stack</h2>
                {blueprint.technologyStack &&
                typeof blueprint.technologyStack === "object" &&
                !Array.isArray(blueprint.technologyStack) &&
                Object.values(blueprint.technologyStack).some(
                  (items) => Array.isArray(items) && items.length > 0
                ) ? (
                  <div className="technology-stack">
                    {Object.entries(blueprint.technologyStack)
                      .filter(([, items]) => Array.isArray(items) && items.length > 0)
                      .map(([area, items]) => (
                        <div className="technology-group" key={area}>
                          <h3>{area.replace(/([A-Z])/g, " $1")}</h3>
                          <InsightList items={items} emptyMessage="" />
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="insight-empty-copy">No technology stack was included in this blueprint.</p>
                )}
              </article>
              <article className="insight-card">
                <h2>Cloud architecture</h2>
                <InsightList
                  items={blueprint.cloudArchitecture}
                  emptyMessage="No cloud architecture recommendations were included."
                />
              </article>
            </div>
          ) : section === "Roadmap" ? (
            <article className="insight-card roadmap-card">
              <h2>Development strategy</h2>
              <InsightList
                items={blueprint.developmentStrategy}
                ordered
                emptyMessage="No development steps were included in this blueprint."
              />
            </article>
          ) : (
            <article className="insight-card roadmap-card">
              <h2>Risks and mitigations</h2>
              <InsightList
                items={blueprint.risks}
                emptyMessage="No risks were included in this blueprint."
              />
            </article>
          )}
        </>
      ) : (
        <div className="insights-empty-state">
          <Icon size={28} />
          <h2>No saved blueprints yet</h2>
          <p>Analyze and save a project to see its {section.toLowerCase()} insights here.</p>
          <button className="primary-button" onClick={onAnalyze}>
            <Sparkles size={17} />
            Analyze an idea
          </button>
        </div>
      )}

      <footer>
        <span>© 2026 NEXUS AI. Built for innovators.</span>
        <span>Powered by intelligence. Designed for builders.</span>
      </footer>
    </>
  );
}

function InsightList({ items, ordered = false, emptyMessage }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="insight-empty-copy">{emptyMessage}</p>;
  }

  const List = ordered ? "ol" : "ul";
  return (
    <List className="insight-list">
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </List>
  );
}

function ProjectCard({ project, showExplore = false, onExplore }) {
  const icons = { BrainCircuit, Cloud, Code2 };
  const Icon = project.icon || icons[project.iconName] || BrainCircuit;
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
          {project.blueprint ? "View blueprint" : "Explore project"}
          <ArrowUpRight size={16} />
        </button>
      )}
    </article>
  );
}

export default App;
