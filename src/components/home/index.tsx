import HomeAbout from "@/components/home/HomeAbout";
import HomeApproach from "@/components/home/HomeApproach";
import HomeBanner from "@/components/home/HomeBanner";
import HomeFaqs from "@/components/home/HomeFaqs";
import HomeIndustries from "@/components/home/HomeIndustries";
import HomeInsights from "@/components/home/HomeInsights";
import HomeProjects from "@/components/home/HomeProjects";
import HomeServices from "@/components/home/HomeServices";
import HomeWhyUs from "@/components/home/HomeWhyUs";
import { homeAboutData } from "@/data/home/homeAboutData";
import { homeApproachData } from "@/data/home/homeApproachData";
import { homeBannerData } from "@/data/home/homeBannerData";
import { homeFaqsData } from "@/data/home/homeFaqsData";
import { homeIndustriesData } from "@/data/home/homeIndustriesData";
import { homeInsightsData } from "@/data/home/homeInsightsData";
import { homeProjectsData } from "@/data/home/homeProjectsData";
import { homeServicesData } from "@/data/home/homeServicesData";
import { homeWhyUsData } from "@/data/home/homeWhyUsData";

export default function HomePage() {
  return (
    <main>
      <HomeBanner data={homeBannerData} />
      <HomeAbout data={homeAboutData} />
      <HomeServices data={homeServicesData} />
      <HomeWhyUs data={homeWhyUsData} />
      <HomeIndustries data={homeIndustriesData} />
      <HomeProjects data={homeProjectsData} />
      <HomeApproach data={homeApproachData} />
      <HomeInsights data={homeInsightsData} />
      <HomeFaqs data={homeFaqsData} />
    </main>
  );
}
