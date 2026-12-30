import type { HomeInsightsData } from "@/data/home/homeInsightsData";
import { homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

export default function HomeInsights({ data }: { data: HomeInsightsData }) {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section className="home-section home-insights" ref={sectionRef}>
      <div className="container">
        <div className="home-insights-header home-reveal-item">
          <h2 className={`home-section-title ${homeHeadingFont.className}`}>
            {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
          </h2>
          <p className="home-section-description">{data.description}</p>
        </div>
      </div>
    </section>
  );
}