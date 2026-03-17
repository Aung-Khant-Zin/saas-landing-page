function Hero() {
  return (
    <section className="hero" id="home" data-reveal>
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__content">
        <p className="eyebrow">Project Management SaaS</p>
        <h1>Manage projects smarter with FlowTask</h1>
        <p className="lead">
          FlowTask brings planning, tracking, and automation into one modern
          workspace so your team stays focused on the work that matters most.
        </p>
        <div className="hero__actions">
          <button className="cta hero__cta">Start Free Trial</button>
          <button className="ghost hero__ghost">View Demo</button>
        </div>
        <div className="hero__stats">
          <div>
            <span>25k+</span>
            <p>teams onboarded</p>
          </div>
          <div>
            <span>2.4M</span>
            <p>tasks shipped</p>
          </div>
          <div>
            <span>99.9%</span>
            <p>uptime last year</p>
          </div>
        </div>
      </div>
      <div className="hero__mockup" aria-hidden="true">
        <div className="mockup__header">
          <div className="badge">FlowTask Dashboard</div>
          <span>Team Velocity</span>
        </div>
        <div className="mockup__body">
          <div className="mockup__chart">
            {[60, 80, 45, 95, 70, 100].map((value, idx) => (
              <span key={idx} style={{ height: `${value}%` }} />
            ))}
          </div>
          <div className="mockup__panel">
            {[
              { label: "Sprint", value: "Q2-Alpha" },
              { label: "Owner", value: "Sarah Chen" },
              { label: "Status", value: "On Track" },
            ].map((item) => (
              <div key={item.label}>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
