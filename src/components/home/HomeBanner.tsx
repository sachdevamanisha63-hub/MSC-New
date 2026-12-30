import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import type { HomeBannerData } from "@/data/home/homeBannerData";
import { homeHeadingFont } from "@/types/homeHeadingFont";

export default function HomeBanner({ data }: { data: HomeBannerData }) {
  return (
    <section className="home-banner">
      <div className="container">
        <div className="home-banner-content">
          <h1 className={`home-banner-title ${homeHeadingFont.className}`}>
            <span className="home-banner-title-line">{data.title}</span>
            <em className="home-banner-title-accent">{data.titleHighlight}</em>
          </h1>
          <p className="home-banner-description">
            {data.description} <strong>{data.descriptionHighlight}</strong>
          </p>
          <div className="home-banner-actions">
            <Link className="home-banner-primary-button" href={data.primaryButton.href}>
              <span className="home-banner-button-label">
                <span>{data.primaryButton.label}</span>
              </span>
              <span className="home-banner-button-circle">
                <FiArrowUpRight aria-hidden="true" />
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <Link className="home-banner-secondary-button" href={data.secondaryButton.href}>
              <span className="home-banner-secondary-label">{data.secondaryButton.label}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
