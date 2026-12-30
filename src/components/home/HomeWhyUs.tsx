import { FiCpu, FiLayers, FiMessageCircle, FiTarget, FiTrendingUp, FiUsers } from "react-icons/fi";
import type { HomeWhyUsData } from "@/data/home/homeWhyUsData";
import { homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

const pointIcons = [FiLayers, FiTarget, FiCpu, FiMessageCircle, FiUsers, FiTrendingUp];

export default function HomeWhyUs({ data }: { data: HomeWhyUsData }) {
  const introRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLDivElement>();

  return (
    <section className="home-section home-why-us">
      <div className="container">
        <div className="home-why-us-layout">
          <div className="home-why-us-intro" ref={introRef}>
            <div className="home-reveal-item">
              <h2 className={`home-section-title ${homeHeadingFont.className}`}>
                {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
              </h2>
              <p className="home-section-description">{data.description}</p>
            </div>
          </div>

          <div ref={listRef}>
            <ul className="home-why-us-list">
              {data.points.map((point, index) => {
                const Icon = pointIcons[index % pointIcons.length];
                return (
                  <li key={point} className="home-why-us-item home-reveal-item" style={{ animationDelay: `${index * 0.12}s` }}>
                    <div className="home-why-us-card">
                      <span className="home-why-us-icon"><Icon aria-hidden="true" /></span>
                      <span className={`home-why-us-text ${homeHeadingFont.className}`}>{point}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
