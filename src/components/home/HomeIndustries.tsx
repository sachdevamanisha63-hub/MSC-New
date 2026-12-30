import { LuBriefcase, LuBuilding2, LuCar, LuClapperboard, LuDumbbell, LuFactory, LuGraduationCap, LuHandHeart, LuHeartPulse, LuHotel, LuLandmark, LuMonitor, LuPlane, LuRocket, LuShoppingBag, LuSparkles, LuTruck, LuUtensils } from "react-icons/lu";
import type { HomeIndustriesData } from "@/data/home/homeIndustriesData";
import { homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

const industryIcons = [LuHeartPulse, LuGraduationCap, LuBuilding2, LuShoppingBag, LuFactory, LuMonitor, LuLandmark, LuHotel, LuUtensils, LuCar, LuBriefcase, LuSparkles, LuDumbbell, LuTruck, LuRocket, LuClapperboard, LuPlane, LuHandHeart];

export default function HomeIndustries({ data }: { data: HomeIndustriesData }) {
  const sectionRef = useReveal<HTMLElement>();
  return (
    <section className="home-section home-industries" ref={sectionRef}>
      <div className="container">
        <div className="home-industries-header home-reveal-item">
          <h2 className={`home-section-title ${homeHeadingFont.className}`}>
            {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
          </h2>
          <p className="home-section-description">{data.description}</p>
        </div>
      </div>

      <div className="container">
        <ul className="home-industries-honeycomb home-reveal-item">
          {data.industries.map((industry, index) => {
            const Icon = industryIcons[index % industryIcons.length];
            return (
              <li key={industry} className="home-industries-cell">
                <div className="home-industries-hexagon">
                  <span className="home-industries-icon"><Icon aria-hidden="true" /></span>
                  <span className="home-industries-name">{industry}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}