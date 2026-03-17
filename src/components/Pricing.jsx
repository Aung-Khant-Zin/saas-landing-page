import { useEffect, useState } from "react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "For individuals exploring FlowTask",
    features: ["Up to 2 projects", "Basic automations", "Community support"],
    highlighted: false,
    tagline: "Personal planning unlocked",
    responseTime: "Email support in under 24h",
    modalLead:
      "Spin up a workspace, invite collaborators, and test-drive automations without a credit card.",
    valueProps: [
      "Unlimited viewers and guests",
      "Integrations: Slack + Google Calendar",
      "Export-ready progress recaps",
    ],
  },
  {
    name: "Pro",
    price: "$18",
    description: "For growing teams that need collaboration",
    features: [
      "Unlimited projects",
      "Unlimited collaborators",
      "Advanced analytics",
      "Priority support",
    ],
    highlighted: true,
    tagline: "Most popular for product squads",
    responseTime: "Live chat replies in 2h",
    modalLead:
      "Align sprints, shipping velocity, and leadership expectations with advanced automations and reporting.",
    valueProps: [
      "Timeline + workload + portfolio view",
      "AI standups & executive-ready scorecards",
      "SOC2 + SSO + advanced permissions",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with security needs",
    features: [
      "Dedicated success manager",
      "SSO & audit logs",
      "Custom SLAs",
      "Onboarding services",
    ],
    highlighted: false,
    tagline: "Tailored control & governance",
    responseTime: "Dedicated channel, <30 min SLA",
    modalLead:
      "Design an internal operating system with data residency, private networking, and experts on call.",
    valueProps: [
      "Security reviews & compliance support",
      "Solutions engineers + migration team",
      "Custom procurement & billing terms",
    ],
  },
];

function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        setSelectedPlan(null);
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  return (
    <section className="section pricing" id="pricing" data-reveal>
      <div className="section__header">
        <p className="eyebrow">Pricing</p>
        <h2>Simple plans for every stage</h2>
        <p>No credit card required to start your 14-day free trial.</p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`pricing-card ${plan.highlighted ? "is-featured" : ""}`}
          >
            <div>
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              <p className="price">
                {plan.price}
                {plan.price !== "Custom" && <span>/month</span>}
              </p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className={plan.highlighted ? "cta" : "ghost"}
              onClick={() => setSelectedPlan(plan)}
            >
              {plan.highlighted ? "Get Pro" : "Choose Plan"}
            </button>
          </article>
        ))}
      </div>

      {selectedPlan && (
        <div className="plan-modal" onClick={() => setSelectedPlan(null)}>
          <div className="plan-modal__backdrop" />
          <div
            className="plan-modal__content"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPlan.name} plan preview`}
            tabIndex="-1"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="plan-modal__close"
              onClick={() => setSelectedPlan(null)}
              aria-label="Close plan preview"
            >
              ×
            </button>
            <div className="plan-modal__chip">{selectedPlan.tagline}</div>
            <h3>{selectedPlan.name}</h3>
            <p className="plan-modal__lead">{selectedPlan.modalLead}</p>
            <div className="plan-modal__stats">
              <div>
                <span>Investment</span>
                <strong>
                  {selectedPlan.price}
                  {selectedPlan.price !== "Custom" && <span>/mo</span>}
                </strong>
              </div>
              <div>
                <span>Response time</span>
                <strong>{selectedPlan.responseTime}</strong>
              </div>
            </div>
            <ul className="plan-modal__list">
              {selectedPlan.valueProps.map((prop) => (
                <li key={prop}>{prop}</li>
              ))}
            </ul>
            <div className="plan-modal__actions">
              <button type="button" className="cta">
                {selectedPlan.name === "Enterprise" ? "Talk to sales" : "Start trial"}
              </button>
              <button
                type="button"
                className="ghost"
                onClick={() => setSelectedPlan(null)}
              >
                Keep browsing
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Pricing;
