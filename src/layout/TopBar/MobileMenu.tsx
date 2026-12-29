import Link from "next/link";
import { useState } from "react";
import NavigationIcon from "./NavigationIcon";
import { navigationItems, type NavigationItem } from "@/data/navigationData";

export function ChevronIcon() {
  return (
    <svg className="navigation-chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function AccordionItem({ item, onNavigate }: { item: NavigationItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <li className="navigation-accordion-item">
        <Link className="navigation-accordion-link" href={item.href!} onClick={onNavigate}>
          <span className="navigation-accordion-label">
            <NavigationIcon label={item.label} />
            {item.label}
          </span>
        </Link>
      </li>
    );
  }

  return (
    <li className={open ? "navigation-accordion-item navigation-accordion-item-open" : "navigation-accordion-item"}>
      <div className="navigation-accordion-row">
        {item.href ? (
          <>
            <Link className="navigation-accordion-link" href={item.href} onClick={onNavigate}>
              <span className="navigation-accordion-label">
                <NavigationIcon label={item.label} />
                {item.label}
              </span>
            </Link>
            <button type="button" className="navigation-accordion-toggle-button" aria-expanded={open} aria-label={`Toggle ${item.label}`} onClick={() => setOpen(!open)}>
              <ChevronIcon />
            </button>
          </>
        ) : (
          <button type="button" className="navigation-accordion-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="navigation-accordion-label">
              <NavigationIcon label={item.label} />
              {item.label}
            </span>
            <ChevronIcon />
          </button>
        )}
      </div>
      <div className="navigation-accordion-panel">
        <ul className="navigation-accordion-list">
          {item.children.map((child) => (
            <AccordionItem key={child.label} item={child} onNavigate={onNavigate} />
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <nav
      id="navigation-mobile"
      className={open ? "navigation-mobile navigation-mobile-open" : "navigation-mobile"}
      aria-label="Mobile menu"
    >
      <ul className="navigation-mobile-list">
        {navigationItems.map((item) => (
          <AccordionItem key={item.label} item={item} onNavigate={onNavigate} />
        ))}
      </ul>
      <Link className="navigation-mobile-call-to-action" href="/contact" onClick={onNavigate}>
        Let&apos;s Talk
      </Link>
    </nav>
  );
}
