const previews = [
  {
    title: "Dashboard Overview",
    description: "Monitor goals, blockers, and team sentiment in one glance.",
  },
  {
    title: "Task Board",
    description: "Drag-and-drop boards with swimlanes, filters, and automations.",
  },
  {
    title: "Analytics Suite",
    description: "Burndown charts, workload heatmaps, and predictive insights.",
  },
];

function ProductPreview() {
  return (
    <section className="section preview" data-reveal>
      <div className="section__header">
        <p className="eyebrow">Product preview</p>
        <h2>See FlowTask in action</h2>
        <p>
          Use these adaptive workspaces to plan sprints, review work, and keep
          leadership informed.
        </p>
      </div>
      <div className="preview-grid">
        {previews.map((preview) => (
          <article key={preview.title} className="preview-card">
            <div className="preview-screenshot">
              <div className="window-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="window-body">
                <div className="window-sidebar" />
                <div className="window-content" />
              </div>
            </div>
            <h3>{preview.title}</h3>
            <p>{preview.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductPreview;
