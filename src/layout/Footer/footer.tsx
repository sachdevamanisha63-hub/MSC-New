import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowUp, FaChevronDown, FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaLocationDot, FaPhone, FaPinterestP, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";

import { footerData, type FooterData, type FooterLink, type SocialPlatform } from "@/data/footerData";

const socialIcons: Record<SocialPlatform, IconType> = {
    facebook: FaFacebookF,
    instagram: FaInstagram,
    linkedin: FaLinkedinIn,
    x: FaXTwitter,
    youtube: FaYoutube,
    pinterest: FaPinterestP,
};

function FooterLinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
    const [open, setOpen] = useState(false);

    return (
        <nav className={open ? "site-footer-column site-footer-accordion-open" : "site-footer-column"} aria-label={title}>
            <h2 className="site-footer-heading">
                <span className="site-footer-heading-text">{title}</span>
                <button type="button" className="site-footer-accordion-button" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {title}
                    <FaChevronDown className="site-footer-accordion-icon animation-icon-float" aria-hidden="true" />
                </button>
            </h2>
            <div className="site-footer-accordion-panel">
                <ul className="site-footer-link-list">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link className="site-footer-link" href={link.href}>{link.label}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

// loads the map only once its card is on screen and already has its final size
function FooterMap({ embedUrl, companyName }: { embedUrl: string; companyName: string }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && entry.boundingClientRect.width > 0) {
                setVisible(true);
                observer.disconnect();
            }
        });
        observer.observe(cardRef.current!);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="site-footer-map-card" ref={cardRef}>
            {visible && (
                <iframe
                    className="site-footer-map"
                    src={embedUrl}
                    title={`${companyName} office on Google Maps`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            )}
        </div>
    );
}

export default function Footer({ data = footerData }: { data?: FooterData }) {
    const yearRef = useRef<HTMLSpanElement>(null);

    // keeps the year current even if the site was built last year
    useEffect(() => {
        if (yearRef.current) yearRef.current.textContent = String(new Date().getFullYear());
    }, []);

    const scrollToTop = () => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    };

    return (
        <footer className="site-footer">
            <div className="container">
                <div className="site-footer-grid">
                    <div className="site-footer-column">
                        <Link className="site-footer-logo" href="/" aria-label={`${data.companyName} home`}>
                            <Image className="site-footer-logo-light" src={data.logoLight} alt={data.companyName} width={180} height={52} />
                            <Image className="site-footer-logo-dark" src={data.logoDark} alt={data.companyName} width={180} height={52} />
                        </Link>
                        <address className="site-footer-contact">
                            <a className="site-footer-contact-link" href={`tel:${data.phone.replace(/\s/g, "")}`}>
                                <FaPhone className="site-footer-contact-icon animation-icon-float" aria-hidden="true" />
                                <span>{data.phone}</span>
                            </a>
                            <a className="site-footer-contact-link" href={`mailto:${data.email}`}>
                                <FaEnvelope className="site-footer-contact-icon animation-icon-float" aria-hidden="true" />
                                <span>{data.email}</span>
                            </a>
                            <span className="site-footer-address">
                                <FaLocationDot className="site-footer-contact-icon animation-icon-float" aria-hidden="true" />
                                <span>{data.address}</span>
                            </span>
                        </address>
                        <ul className="site-footer-social-list">
                            {data.socialLinks.map((social) => {
                                const SocialIcon = socialIcons[social.platform];

                                return (
                                    <li key={social.platform}>
                                        <a className={`site-footer-social-link site-footer-social-link-${social.platform}`} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                                            <SocialIcon className="animation-icon-float" size={18} aria-hidden="true" />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <FooterLinkColumn title="Quick Links" links={data.quickLinks} />
                    <FooterLinkColumn title="Our Services" links={data.serviceLinks} />

                    <div className="site-footer-column">
                        <h2 className="site-footer-heading">Office Location</h2>
                        <FooterMap embedUrl={data.mapEmbedUrl} companyName={data.companyName} />
                    </div>
                </div>

                <div className="site-footer-bottom-bar">
                    <p className="site-footer-copyright">
                        © <span ref={yearRef} suppressHydrationWarning>{new Date().getFullYear()}</span> {data.companyName}. All rights reserved.
                    </p>
                    <button type="button" className="site-footer-back-to-top-button" onClick={scrollToTop} aria-label="Back to top">
                        <FaArrowUp className="animation-icon-float" size={18} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </footer>
    );
}