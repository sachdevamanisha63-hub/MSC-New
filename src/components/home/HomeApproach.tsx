import { FiSearch, FiTool, FiTrendingUp } from "react-icons/fi";
import { LuLightbulb, LuRocket } from "react-icons/lu";
import type { HomeApproachData } from "@/data/home/homeApproachData";
import { homeBadgeFont, homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

const stepIcons = [FiSearch, LuLightbulb, FiTool, LuRocket, FiTrendingUp];

export default function HomeApproach({ data }: { data: HomeApproachData }) {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section className="home-section home-approach" ref={sectionRef}>
      <div className="container">
        <div className="home-approach-header">
          <span className={`home-section-badge ${homeBadgeFont.className}`}>{data.badge}</span>
          <h2 className={`home-section-title ${homeHeadingFont.className}`}>
            {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
          </h2>
        </div>

        <ol className="home-approach-steps">
          {data.steps.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
              <li key={step.title} className="home-approach-step home-reveal-item" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="home-approach-column">
                  <span className="home-approach-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className={`home-approach-title ${homeHeadingFont.className}`}>
                    {index + 1}. {step.title}
                  </h3>
                  <p className="home-approach-text">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
