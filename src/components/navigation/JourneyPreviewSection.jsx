import { ArrowUpRight } from "lucide-react";
import { journeyPreviews } from "../../data/navigation";

function JourneyPreviewSection() {
  return (
    <section className="journey-preview section-pad" aria-labelledby="journey-preview-title">
      <div className="journey-preview-heading">
        <p className="section-index">A SHORTCUT THROUGH MY WORK</p>
        <h2 id="journey-preview-title">Explore my journey.</h2>
      </div>
      <div className="journey-preview-grid">
        {journeyPreviews.map(({ number, label, title, description, href, Icon }) => (
          <a className="journey-preview-card" href={href} key={href}>
            <span className="journey-preview-number">{number}</span>
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            <span className="journey-preview-label">{label}</span>
            <strong>{title}</strong>
            <span className="journey-preview-description">{description}</span>
            <ArrowUpRight className="journey-preview-arrow" size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default JourneyPreviewSection;
