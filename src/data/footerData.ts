export type FooterLink = { label: string; href: string };

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "x" | "youtube" | "pinterest";

export type FooterData = {
  companyName: string;
  logoLight: string;
  logoDark: string;
  phone: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  socialLinks: { platform: SocialPlatform; name: string; href: string }[];
  quickLinks: FooterLink[];
  serviceLinks: FooterLink[];
};

export const footerData: FooterData = {
  companyName: "Martech Space Castle",
  logoLight: "/assets/img/logo/Martech-Black-Logo.png",
  logoDark: "/assets/img/logo/Martech-White-Logo.png",
  phone: "+91 6239845962",
  email: "support@martechspacecastle.com",
  address:
    "Mohali Citi Center 2, 242-4th floor, F Block, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Punjab 140306",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13731.694909811249!2d76.7579084105961!3d30.63610706110996!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb9c738e87f5%3A0x34e1a734f1f783b!2sMartech%20Space%20Castle!5e0!3m2!1sen!2sin!4v1798546081658!5m2!1sen!2sin",
  socialLinks: [
    { platform: "facebook", name: "Facebook", href: "https://www.facebook.com/MartechSpaceCastle/" },
    { platform: "instagram", name: "Instagram", href: "https://www.instagram.com/martechspacecast" },
    { platform: "linkedin", name: "LinkedIn", href: "#" },
    { platform: "x", name: "X", href: "#" },
    { platform: "youtube", name: "YouTube", href: "https://www.youtube.com/@MarTechSpaceCastle" },
    { platform: "pinterest", name: "Pinterest", href: "https://in.pinterest.com/martechspacecastle/" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Blogs", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  serviceLinks: [
    { label: "Digital Marketing", href: "/digital-marketing" },
    { label: "Web Development", href: "/web-development" },
    { label: "Software & App Development", href: "/software-and-app-development" },
    { label: "AI Solutions", href: "/ai-solutions" },
    { label: "Products", href: "/products" },
    { label: "Industries", href: "/industries" },
  ],
};