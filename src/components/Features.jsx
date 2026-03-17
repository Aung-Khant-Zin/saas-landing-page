import { useState } from "react";

const features = [
  {
    title: "Task Management",
    description: "Break work into boards, assign owners, and automate alerts.",
    icon: "🗂",
    details:
      "Prioritize sprint-critical work with swimlanes, custom fields, and timeline views that sync with your source of truth.",
    highlights: [
      "Spin up board templates for every team in seconds.",
      "Spot blockers with dependency lines and workload heatmaps.",
      "AI-generated status recaps so stakeholders never ping you.",
    ],
    metrics: [
      { label: "Hours saved / week", value: "12h" },
      { label: "Automation coverage", value: "85%" },
      { label: "Playbooks shipped", value: "34" },
    ],
  },
  {
    title: "Team Collaboration",
    description: "Comment in real time, share updates, and keep context in place.",
    icon: "🤝",
    details:
      "Async-first updates, lightweight approvals, and shared timelines make it effortless for distributed teams to stay aligned.",
    highlights: [
      "Threads stay attached to the task, even after handoffs.",
      "Approvals route to the right reviewer based on workload.",
      "Meeting-free standups with auto-collected snippets.",
    ],
    metrics: [
      { label: "Feedback latency", value: "-48%" },
      { label: "Stakeholder NPS", value: "+62" },
      { label: "Teams collaborating", value: "220+" },
    ],
  },
  {
    title: "Workflow Automation",
    description: "Trigger actions with rules, templates, and AI suggestions.",
    icon: "⚡",
    details:
      "Chain together no-code rules, webhooks, and AI copilots to move work forward without manual pings.",
    highlights: [
      "Ship-ready automations built from best-practice recipes.",
      "Route tasks, update statuses, and alert channels automatically.",
      "AI copilots suggest next steps based on historical wins.",
    ],
    metrics: [
      { label: "Manual steps removed", value: "63%" },
      { label: "Rules deployed", value: "140+" },
      { label: "Incidents prevented", value: "98%" },
    ],
  },
  {
    title: "Smart Analytics",
    description: "Track velocity, capacity, and forecast delivery confidence.",
    icon: "📊",
    details:
      "Forecast runway, capacity, and delivery risk with live dashboards synced to the data your exec team cares about.",
    highlights: [
      "Auto-generated burndown, burnup, and scope change charts.",
      "Executive-ready scorecards export directly to slides.",
      "Capacity alerts keep you ahead of staffing crunches.",
    ],
    metrics: [
      { label: "Forecast accuracy", value: "95%" },
      { label: "Insights refreshed", value: "Realtime" },
      { label: "Dashboards shared", value: "480" },
    ],
  },
];

function Features() {
  const [activeFeature, setActiveFeature] = useState(features[0]);

  const cycleFeature = () => {
    const currentIndex = features.findIndex(
      (feature) => feature.title === activeFeature.title
    );
    const nextIndex = (currentIndex + 1) % features.length;
    setActiveFeature(features[nextIndex]);
  };

  return (
    <section className="section" id="features" data-reveal>
      <div className="section__header">
        <p className="eyebrow">Why teams choose FlowTask</p>
        <h2>Build unstoppable momentum</h2>
        <p>
          Everything you need to keep work visible, collaborative, and aligned
          without switching tools.
        </p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => {
          const isActive = activeFeature.title === feature.title;
          return (
            <article
              className={`feature-card ${isActive ? "is-active" : ""}`}
              key={feature.title}
            >
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <button
                type="button"
                className="link link--button"
                onClick={() => setActiveFeature(feature)}
                aria-pressed={isActive}
              >
                {isActive ? "Now spotlighted" : "Learn more →"}
              </button>
            </article>
          );
        })}
      </div>
      <div
        className="feature-spotlight"
        id="feature-spotlight"
        aria-live="polite"
      >
        <div className="spotlight-meta">
          <div className="spotlight-icon" aria-hidden="true">
            {activeFeature.icon}
          </div>
          <div>
            <p className="eyebrow">Feature spotlight</p>
            <h3>{activeFeature.title}</h3>
          </div>
        </div>
        <p className="spotlight-lead">{activeFeature.details}</p>
        <ul className="spotlight-list">
          {activeFeature.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="spotlight-metrics">
          {activeFeature.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="spotlight-actions">
          <button type="button" className="cta">
            Book live demo
          </button>
          <button type="button" className="ghost" onClick={cycleFeature}>
            Next highlight
          </button>
        </div>
      </div>
    </section>
  );
}

export default Features;
