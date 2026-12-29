import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState, type MouseEvent } from "react";
import MobileMenu, { ChevronIcon } from "./MobileMenu";
import NavigationIcon from "./NavigationIcon";
import { navigationItems, type NavigationItem } from "@/data/navigationData";

const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  root.dataset.bsTheme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
};

function NavigationLink({ item, className }: { item: NavigationItem; className: string }) {
  return (
    <Link className={className} href={item.href!}>
      <NavigationIcon label={item.label} />
      <span>{item.label}</span>
    </Link>
  );
}

function DropdownItem({ item, defaultOpen }: { item: NavigationItem; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  if (!item.children) {
    return (
      <li>
        <NavigationLink item={item} className="navigation-dropdown-link" />
      </li>
    );
  }

  return (
    <li className={open ? "navigation-dropdown-group navigation-dropdown-group-open" : "navigation-dropdown-group"}>
      <div className="navigation-dropdown-group-row">
        <NavigationLink item={item} className="navigation-dropdown-link" />
        <button type="button" className="navigation-dropdown-group-toggle-button" aria-expanded={open} aria-label={`Toggle ${item.label}`} onClick={() => setOpen(!open)}>
          <ChevronIcon />
        </button>
      </div>
      <div className="navigation-dropdown-group-panel">
        <ul className="navigation-dropdown-nested-list">
          {item.children.map((child) => (
            <li key={child.label}>
              <NavigationLink item={child} className="navigation-dropdown-nested-link" />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function LinkList({ items }: { items: NavigationItem[] }) {
  return (
    <ul className="navigation-dropdown-list">
      {items.map((item, index) => (
        <DropdownItem key={item.label} item={item} defaultOpen={index === 0} />
      ))}
    </ul>
  );
}

function DropdownPanel({ item }: { item: NavigationItem }) {
  const isMega = item.children!.some((child) => child.children);

  return (
    <>
      {isMega ? (
        <div className="navigation-mega-menu-grid">
          {item.children!.map((hub) => (
            <div key={hub.label} className="navigation-dropdown-column">
              <NavigationLink item={hub} className="navigation-dropdown-column-title" />
              <LinkList items={hub.children!} />
            </div>
          ))}
        </div>
      ) : (
        <LinkList items={item.children!} />
      )}
    </>
  );
}

export default function Header() {
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const close = () => {
      setOpenMenu(null);
      setMobileOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 992px)");

    router.events.on("routeChangeStart", close);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      router.events.off("routeChangeStart", close);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [router.events]);

  useEffect(() => {
    document.body.classList.toggle("navigation-scroll-locked", mobileOpen);
    return () => document.body.classList.remove("navigation-scroll-locked");
  }, [mobileOpen]);

  // touch screens have no hover: the first tap opens the dropdown, the second follows the link
  const onTriggerClick = (event: MouseEvent, label: string) => {
    if (!window.matchMedia("(hover: hover)").matches && openMenu !== label) {
      event.preventDefault();
      setOpenMenu(label);
    }
  };

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header-inner">
          <Link className="site-header-logo" href="/" aria-label="Martech Space Castle home">
            <Image className="site-header-logo-light" src="/assets/img/logo/Martech-Black-Logo.png" alt="Martech Space Castle" width={180} height={52} priority />
            <Image className="site-header-logo-dark" src="/assets/img/logo/Martech-White-Logo.png" alt="Martech Space Castle" width={180} height={52} priority />
          </Link>

          <nav className="navigation-desktop" aria-label="Main menu">
            <ul className="navigation-menu-list">
              {navigationItems.map((item) => {
                if (!item.children) {
                  return (
                    <li key={item.label} className="navigation-menu-item">
                      <NavigationLink item={item} className="navigation-menu-link" />
                    </li>
                  );
                }

                const isOpen = openMenu === item.label;
                const isMega = item.children.some((child) => child.children);

                return (
                  <li
                    key={item.label}
                    className={[
                      "navigation-menu-item",
                      isMega ? "navigation-menu-item-mega" : "",
                      isOpen ? "navigation-menu-item-open" : "",
                    ].join(" ")}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setOpenMenu(item.label)}
                    onPointerLeave={(event) => event.pointerType === "mouse" && setOpenMenu(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setOpenMenu((current) => (current === item.label ? null : current));
                      }
                    }}
                  >
                    <Link
                      href={item.href!}
                      className="navigation-menu-link"
                      aria-expanded={isOpen}
                      onClick={(event) => onTriggerClick(event, item.label)}
                      onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpenMenu(item.label)}
                    >
                      {item.label}
                      <ChevronIcon />
                    </Link>
                    <div
                      className={
                        item.label === "Products"
                          ? "navigation-dropdown-panel navigation-dropdown-panel-two-columns"
                          : "navigation-dropdown-panel"
                      }
                    >
                      <DropdownPanel item={item} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header-actions">
            <button type="button" className="site-header-theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
              <span className="site-header-theme-option site-header-theme-option-moon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              </span>
              <span className="site-header-theme-option site-header-theme-option-sun">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </span>
            </button>
            <Link className="site-header-call-to-action" href="/contact">
              Let&apos;s Talk
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
            <button
              type="button"
              className="site-header-icon-button site-header-hamburger-button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="navigation-mobile"
              aria-label="Menu"
            >
              <span className="site-header-hamburger-lines" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}
