

import { useState } from "react";
import {
  Sparkles,
  BrainCircuit,
  ArrowRight,
  LoaderCircle,
  Lightbulb,
  Code2,
  Cloud,
  Target,
  AlertCircle,
  FolderKanban
} from "lucide-react";

import { demoProject } from "../demoProject";
import "./Analyzer.css";

export default function Analyzer({
  initialIdea = "",
  initialCategory = "Artificial Intelligence",
  initialLevel = "Intermediate",
  initialResult = null,
  initialSaved = false,
  onSaveProject
}) {
  const [idea, setIdea] = useState(initialIdea);
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState(initialLevel);
  const [result, setResult] = useState(initialResult);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(Boolean(initialResult && initialSaved));
  const [saveError, setSaveError] = useState("");
  const hasApiUrl = Boolean(import.meta.env.VITE_API_URL);
  const isDemoResult = Boolean(result?.demo);

  function resetResult() {
    setResult(null);
    setSaved(false);
    setError("");
    setSaveError("");
  }

  function saveAnalysis() {
    try {
      if (typeof onSaveProject !== "function") {
        throw new Error("Project saving is not available.");
      }

      onSaveProject({ idea, category, level, blueprint: result });
      setSaved(true);
      setSaveError("");
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Project could not be saved.");
    }
  }

  async function analyzeProject(e) {
    e.preventDefault();

    if (!idea.trim()) {
      setError("Please describe your project idea first.");
      return;
    }

    const apiUrl = import.meta.env.VITE_API_URL;

    if (!apiUrl) {
      setError("Live Bedrock analysis is not deployed yet. Explore the sample blueprint to see the full experience.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setSaved(false);
    setSaveError("");

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idea,
          category,
          level
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          (data && (data.message || data.error)) ||
            `AI analysis failed (HTTP ${response.status}).`
        );
      }

      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("The AI backend returned an invalid response.");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="analyzer-page">

      <div className="analyzer-heading">
        <div>
          <div className="analyzer-eyebrow">
            <Sparkles size={15} />
            NEXUS INTELLIGENCE ENGINE
          </div>

          <h1>AI Project <span>Analyzer</span></h1>

          <p>
            Give your idea a direction. Let AI transform it
            into a structured development blueprint.
          </p>
          <div className={`backend-status ${hasApiUrl ? "configured" : "preview"}`} role="status">
            <span />
            {hasApiUrl
              ? "Backend URL configured · availability is checked when you analyze"
              : "Preview mode · live Bedrock backend is not connected"}
          </div>
        </div>

        <div className="analyzer-symbol">
          <BrainCircuit size={42} />
        </div>
      </div>

      <div className="analyzer-layout">

        <form className="analyzer-form" onSubmit={analyzeProject}>

          <div className="form-heading">
            <Lightbulb size={20} />
            <h2>Tell us about your idea</h2>
          </div>

          <label htmlFor="project-idea">
            Project description
          </label>

          <textarea
            id="project-idea"
            value={idea}
            onChange={(e) => {
              setIdea(e.target.value);
              resetResult();
            }}
            placeholder="Example: I want to build an AI-powered platform that helps students find internships based on their skills, interests and career goals..."
            rows={7}
            maxLength={3000}
          />

          <div className="character-count">
            {idea.length}/3000 characters
          </div>

          <label htmlFor="category">
            Project category
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              resetResult();
            }}
          >
            <option>Artificial Intelligence</option>
            <option>Web Development</option>
            <option>Cloud Computing</option>
            <option>Cybersecurity</option>
            <option>Data Analytics</option>
            <option>Internet of Things</option>
            <option>Other</option>
          </select>

          <label htmlFor="level">
            Development experience
          </label>

          <select
            id="level"
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              resetResult();
            }}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          {error && (
            <div className="analyzer-error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <button
            className="analyze-button"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle className="spin" size={19} />
                Analyzing your idea...
              </>
            ) : (
              <>
                <Sparkles size={19} />
                {hasApiUrl ? "Generate AI Analysis" : "Live AI not connected"}
                <ArrowRight size={18} />
              </>
            )}
          </button>

          <button
            className="demo-button"
            type="button"
            onClick={() => {
              setIdea(demoProject.idea);
              setCategory(demoProject.category);
              setLevel(demoProject.level);
              setResult(demoProject.blueprint);
              setSaved(false);
              setError("");
              setSaveError("");
            }}
          >
            <BrainCircuit size={17} />
            Open sample blueprint
          </button>

          <p className="privacy-note">
            <Cloud size={14} />
            {hasApiUrl
              ? "Analysis requests are sent to the configured AWS backend."
              : "Preview mode makes no request to AWS and uses clearly labeled sample content."}
          </p>

        </form>

        <aside className="analyzer-info">

          <div className="info-header">
            <BrainCircuit size={23} />
            <h3>What you'll discover</h3>
          </div>

          <div className="analysis-item">
            <div><Target size={19} /></div>
            <section>
              <h4>Problem & Solution</h4>
              <p>Understand the problem and identify a practical solution.</p>
            </section>
          </div>

          <div className="analysis-item">
            <div><Code2 size={19} /></div>
            <section>
              <h4>Technology Stack</h4>
              <p>Discover suitable programming languages and frameworks.</p>
            </section>
          </div>

          <div className="analysis-item">
            <div><Cloud size={19} /></div>
            <section>
              <h4>Cloud Architecture</h4>
              <p>Explore AWS services suitable for your application.</p>
            </section>
          </div>

          <div className="analysis-item">
            <div><Lightbulb size={19} /></div>
            <section>
              <h4>Development Strategy</h4>
              <p>Get a structured plan to turn your idea into a product.</p>
            </section>
          </div>

          <div className="analyzer-tip">
            <Sparkles size={17} />
            <p>
              <strong>Pro tip:</strong> Describe who will use
              your application and what problem it solves.
              More context leads to more useful analysis.
            </p>
          </div>

        </aside>
      </div>

      {result && (
        <section className="analysis-results">
          <div className="result-heading">
            <Sparkles size={22} />
            <h2>{isDemoResult ? "Sample project blueprint" : "Your AI-generated project blueprint"}</h2>
            {isDemoResult && <span className="sample-badge">Illustrative preview · not generated live</span>}
            <button
              className="save-project-button"
              type="button"
              onClick={saveAnalysis}
              disabled={saved}
            >
              <FolderKanban size={16} />
              {saved ? "Saved to My Projects" : "Save to My Projects"}
            </button>
          </div>

          <div className="blueprint-grid">
            {typeof result.problem === "string" && (
              <article className="blueprint-card">
                <h3>Problem</h3>
                <p>{result.problem}</p>
              </article>
            )}

            {typeof result.solution === "string" && (
              <article className="blueprint-card">
                <h3>Proposed solution</h3>
                <p>{result.solution}</p>
              </article>
            )}

            <ResultList title="Target users" items={result.targetUsers} />

            {result.technologyStack &&
              typeof result.technologyStack === "object" &&
              !Array.isArray(result.technologyStack) && (
                <article className="blueprint-card">
                  <h3>Technology stack</h3>
                  <div className="technology-stack">
                    {Object.entries(result.technologyStack)
                      .filter(([, items]) => Array.isArray(items) && items.length > 0)
                      .map(([area, items]) => (
                        <div className="technology-group" key={area}>
                          <h4>{area.replace(/([A-Z])/g, " $1")}</h4>
                          <ul>
                            {items.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      ))}
                  </div>
                </article>
              )}

            <ResultList title="Cloud architecture" items={result.cloudArchitecture} />
            <ResultList title="Development strategy" items={result.developmentStrategy} />
            <ResultList title="Risks and mitigations" items={result.risks} />
            <ResultList title="MVP features" items={result.mvpFeatures} />
          </div>

          {saveError && (
            <div className="analyzer-error" role="alert">
              <AlertCircle size={18} />
              {saveError}
            </div>
          )}
        </section>
      )}

    </div>
  );
}

function ResultList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <article className="blueprint-card">
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
