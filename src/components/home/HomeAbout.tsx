import type { HomeAboutData } from "@/data/home/homeAboutData";
import { homeBadgeFont, homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

export default function HomeAbout({ data }: { data: HomeAboutData }) {
  const sectionRef = useReveal<HTMLElement>();
  const hubRef = useReveal<HTMLDivElement>();
  const linkDelay = 0.8 + data.pillars.length * 0.4;
  const columnWidth = 440 / data.pillars.length;

  return (
    <section className="home-section home-about" ref={sectionRef}>
      <div className="container">
        <div className="home-about-layout">
          <div className="home-about-content home-reveal-item">
            <span className={`home-section-badge ${homeBadgeFont.className}`}>{data.badge}</span>
            <h2 className={`home-section-title ${homeHeadingFont.className}`}>
              {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
            </h2>
            <p className="home-section-description">
              {data.description} <strong>{data.descriptionHighlight}</strong> {data.descriptionEnd}
            </p>
          </div>

          <div className="home-about-hub" ref={hubRef} aria-hidden="true">
            <div className={`home-about-hub-center ${homeHeadingFont.className}`}>
              {data.descriptionHighlight.replace(".", "")}
            </div>
            <svg className="home-about-hub-streams" viewBox="0 0 440 128">
              {data.pillars.map((pillar, index) => {
                const start = columnWidth * (index + 0.5);
                return (
                  <path
                    key={pillar}
                    className="home-about-hub-stream"
                    style={{ animationDelay: `0s, ${linkDelay}s` }}
                    d={`M${start} 128C${start} 56 220 56 220 0`} />
                );
              })}
            </svg>
            <ul
              className="home-about-hub-pillars"
              style={{ gridTemplateColumns: `repeat(${data.pillars.length}, minmax(0, 1fr))` }}
            >
              {data.pillars.map((pillar, index) => (
                <li
                  key={pillar}
                  className="home-about-hub-pillar"
                  style={{ animationDelay: `${0.8 + index * 0.4}s` }}
                >{pillar}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
