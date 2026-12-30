import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCode, FiCpu, FiLayout, FiSmartphone, FiTrendingUp } from "react-icons/fi";
import type { HomeServicesData } from "@/data/home/homeServicesData";
import { homeBadgeFont, homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

const serviceIcons = [FiTrendingUp, FiLayout, FiCode, FiSmartphone, FiCpu];
const positions: Record<number, string> = { [-2]: "far-left", [-1]: "left", 0: "center", 1: "right", 2: "far-right" };

export default function HomeServices({ data }: { data: HomeServicesData }) {
  const sectionRef = useReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(0);
  const total = data.services.length;
  const move = (step: number) => setActive((current) => (current + step + total) % total);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % total), 3200);
    return () => window.clearTimeout(timer);
  }, [active, paused, total]);

  const positionOf = (index: number) => {
    let offset = (index - active + total) % total;
    if (offset > total / 2) offset -= total;
    return positions[offset] ?? "hidden";
  };

  return (
    <section className="home-section home-services" ref={sectionRef}>
      <div className="container">
        <div className="home-services-header home-reveal-item">
          <span className={`home-section-badge ${homeBadgeFont.className}`}>{data.badge}</span>
          <p className="home-services-subtitle">{data.subtitle}</p>
          <h2 className={`home-section-title ${homeHeadingFont.className}`}>
            {data.title} <em className="home-section-title-accent">{data.titleHighlight}</em>
          </h2>
        </div>

        <div
          className="home-services-carousel"
          onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
          onTouchEnd={(event) => {
            const distance = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
          }}
        >
          <div className="home-services-stage">
            {data.services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              const position = positionOf(index);
              const isCenter = position === "center";
              return (
                <article
                  key={service.title}
                  className={`home-services-card home-services-card-${position}`}
                  onClick={() => !isCenter && setActive(index)}
                >
                  <span className="home-services-card-icon"><Icon aria-hidden="true" /></span>
                  <h3 className={`home-services-card-title ${homeHeadingFont.className}`}>{service.title}</h3>
                  <p className="home-services-card-description">{service.description}</p>
                  <Link href={service.href} className="home-services-card-button" tabIndex={["left", "center", "right"].includes(position) ? 0 : -1}>
                    {data.buttonLabel} <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="home-services-controls">
            <button type="button" className="home-services-control-button" onClick={() => move(-1)} aria-label="Previous service"><FiArrowLeft /></button>
            <button type="button" className="home-services-control-button" onClick={() => move(1)} aria-label="Next service"><FiArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}