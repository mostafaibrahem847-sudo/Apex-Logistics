'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import TransitionLink from './TransitionLink';
import styles from './Navbar.module.css';

const OPENING_LOADER_KEY = 'apex-opening-loader-seen';

const NAV_LINKS = [
  { label: 'Home', hash: '#home' },
  { label: 'Network', hash: '#network' },
  { label: 'Contact', hash: '#contact' },
];

const SERVICE_LINKS = [
  {
    label: 'Freight Shipping',
    href: '/freight-shipping',
    description: 'Air, ocean, and land freight lanes',
  },
  {
    label: 'Warehousing',
    href: '/warehousing',
    description: 'Secure storage and allocation control',
  },
  {
    label: 'Supply Chain',
    href: '/supply-chain',
    description: 'Connected procurement and distribution',
  },
  {
    label: 'Last-Mile Delivery',
    href: '/last-mile-delivery',
    description: 'Precision dispatch and live telemetry',
  },
];

const COMPANY_LINKS = [
  {
    label: 'About Us',
    href: '/company/about-us',
    description: 'Editorial company profile and operating philosophy',
  },
  {
    label: 'Careers',
    href: '/company/careers',
    description: 'Future recruiting and roles',
  },
  {
    label: 'Partners',
    href: '/company/partners',
    description: 'Alliance and network relationships',
  },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const desktopServicesRef = useRef<HTMLDivElement>(null);
  const desktopCompanyRef = useRef<HTMLDivElement>(null);
  const mobileServicesRef = useRef<HTMLDivElement>(null);
  const mobileCompanyRef = useRef<HTMLDivElement>(null);
  const servicesShellRef = useRef<HTMLDivElement>(null);
  const companyShellRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const shouldSkipOpeningDelay =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem(OPENING_LOADER_KEY) === 'true';

    // Entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: shouldSkipOpeningDelay ? 0.6 : 1,
        ease: 'power3.out',
        delay: shouldSkipOpeningDelay ? 0 : 3.2,
      }
    );
  }, []);

  useEffect(() => {
    if (!menuRef.current) return;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();
      tl.set(menuRef.current, { display: 'flex' });
      tl.fromTo(
        menuRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.inOut' }
      );
      tl.fromTo(
        menuRef.current.querySelectorAll('a, button'),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 },
        '-=0.3'
      );
      menuTl.current = tl;
    } else {
      document.body.style.overflow = '';
      if (menuRef.current) {
        gsap.to(menuRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.6,
          ease: 'power4.inOut',
          onComplete: () => {
            if (menuRef.current) {
              menuRef.current.style.display = 'none';
            }
          },
        });
      }
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!desktopServicesRef.current) return;

    const dropdown = desktopServicesRef.current;
    const items = dropdown.querySelectorAll('a');

    gsap.killTweensOf([dropdown, ...items]);

    if (servicesOpen) {
      gsap.set(dropdown, { display: 'block', pointerEvents: 'auto' });
      const tl = gsap.timeline();
      tl.fromTo(
        dropdown,
        { autoAlpha: 0, y: -10, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' }
      );
      tl.fromTo(
        items,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', stagger: 0.05 },
        '-=0.16'
      );
    } else {
      gsap.to(dropdown, {
        autoAlpha: 0,
        y: -10,
        scale: 0.98,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          if (desktopServicesRef.current) {
            gsap.set(desktopServicesRef.current, { display: 'none', pointerEvents: 'none' });
          }
        },
      });
    }
  }, [servicesOpen]);

  useEffect(() => {
    if (!desktopCompanyRef.current) return;

    const dropdown = desktopCompanyRef.current;
    const items = dropdown.querySelectorAll('a, span');

    gsap.killTweensOf([dropdown, ...items]);

    if (companyOpen) {
      gsap.set(dropdown, { display: 'block', pointerEvents: 'auto' });
      const tl = gsap.timeline();
      tl.fromTo(
        dropdown,
        { autoAlpha: 0, y: -10, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' }
      );
      tl.fromTo(
        items,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', stagger: 0.05 },
        '-=0.16'
      );
    } else {
      gsap.to(dropdown, {
        autoAlpha: 0,
        y: -10,
        scale: 0.98,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          if (desktopCompanyRef.current) {
            gsap.set(desktopCompanyRef.current, { display: 'none', pointerEvents: 'none' });
          }
        },
      });
    }
  }, [companyOpen]);

  useEffect(() => {
    if (!mobileServicesRef.current) return;

    const panel = mobileServicesRef.current;
    const items = panel.querySelectorAll('a');

    gsap.killTweensOf([panel, ...items]);

    if (mobileServicesOpen) {
      gsap.set(panel, { display: 'grid', pointerEvents: 'auto' });
      const tl = gsap.timeline();
      tl.fromTo(
        panel,
        { height: 0, autoAlpha: 0 },
        { height: 'auto', autoAlpha: 1, duration: 0.34, ease: 'power3.out' }
      );
      tl.fromTo(
        items,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', stagger: 0.05 },
        '-=0.14'
      );
    } else {
      gsap.to(panel, {
        height: 0,
        autoAlpha: 0,
        duration: 0.24,
        ease: 'power2.inOut',
        onComplete: () => {
          if (mobileServicesRef.current) {
            gsap.set(mobileServicesRef.current, { display: 'none', pointerEvents: 'none' });
          }
        },
      });
    }
  }, [mobileServicesOpen]);

  useEffect(() => {
    if (!mobileCompanyRef.current) return;

    const panel = mobileCompanyRef.current;
    const items = panel.querySelectorAll('a, span');

    gsap.killTweensOf([panel, ...items]);

    if (mobileCompanyOpen) {
      gsap.set(panel, { display: 'grid', pointerEvents: 'auto' });
      const tl = gsap.timeline();
      tl.fromTo(
        panel,
        { height: 0, autoAlpha: 0 },
        { height: 'auto', autoAlpha: 1, duration: 0.34, ease: 'power3.out' }
      );
      tl.fromTo(
        items,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', stagger: 0.05 },
        '-=0.14'
      );
    } else {
      gsap.to(panel, {
        height: 0,
        autoAlpha: 0,
        duration: 0.24,
        ease: 'power2.inOut',
        onComplete: () => {
          if (mobileCompanyRef.current) {
            gsap.set(mobileCompanyRef.current, { display: 'none', pointerEvents: 'none' });
          }
        },
      });
    }
  }, [mobileCompanyOpen]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        servicesShellRef.current &&
        !servicesShellRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }

      if (
        companyShellRef.current &&
        !companyShellRef.current.contains(event.target as Node)
      ) {
        setCompanyOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setCompanyOpen(false);
        setMobileServicesOpen(false);
        setMobileCompanyOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const getLinkHref = (hash: string) => (isHomePage ? hash : `/${hash}`);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLSpanElement>,
    hash: string
  ) => {
    setMenuOpen(false);
    setServicesOpen(false);
    setCompanyOpen(false);
    setMobileServicesOpen(false);
    setMobileCompanyOpen(false);

    if (!isHomePage) {
      return;
    }

    e.preventDefault();
    const target = document.querySelector(hash);
    if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        style={{ opacity: 0 }}
      >
        <div className={styles.inner}>
          <div className={styles.desktopShell}>
            <TransitionLink href={isHomePage ? '#home' : '/'} className={styles.logo}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 4L44 14V34L24 44L4 34V14L24 4Z"
                  stroke="#C8B89A"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="24" cy="24" r="3" fill="#C8B89A" />
              </svg>
              <span className={styles.logoLabel}>APEX</span>
            </TransitionLink>

            <div className={styles.links}>
              <TransitionLink
                href={getLinkHref('#home')}
                className={styles.link}
                onClick={(e) => handleLinkClick(e, '#home')}
              >
                Home
              </TransitionLink>

	              <div ref={servicesShellRef} className={styles.servicesShell}>
	                <button
	                  type="button"
	                  className={`${styles.link} ${styles.servicesTrigger} ${
	                    servicesOpen ? styles.servicesTriggerOpen : ''
	                  }`}
	                  onClick={() => {
	                    setServicesOpen((prev) => !prev);
	                    setCompanyOpen(false);
	                  }}
	                  aria-expanded={servicesOpen}
	                  aria-controls="navbar-services-menu"
	                >
                  <span>Services</span>
                  <svg
                    className={styles.servicesChevron}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>

                <div
                  id="navbar-services-menu"
                  ref={desktopServicesRef}
                  className={styles.servicesMenu}
                  style={{ display: 'none' }}
                >
                  <div className={styles.servicesMenuHead}>
                    <span>Service Pages</span>
                    <small>Select a destination</small>
                  </div>

                  <div className={styles.servicesMenuList}>
                    {SERVICE_LINKS.map((service) => (
                      <TransitionLink
                        key={service.href}
                        href={service.href}
                        className={styles.serviceItem}
                        onClick={() => setServicesOpen(false)}
                      >
                        <strong>{service.label}</strong>
                        <span>{service.description}</span>
                      </TransitionLink>
                    ))}
                  </div>
                </div>
	              </div>

	              <div ref={companyShellRef} className={styles.servicesShell}>
	                <button
	                  type="button"
	                  className={`${styles.link} ${styles.servicesTrigger} ${
	                    companyOpen ? styles.servicesTriggerOpen : ''
	                  }`}
	                  onClick={() => {
	                    setCompanyOpen((prev) => !prev);
	                    setServicesOpen(false);
	                  }}
	                  aria-expanded={companyOpen}
	                  aria-controls="navbar-company-menu"
	                >
	                  <span>Company</span>
	                  <svg
	                    className={styles.servicesChevron}
	                    width="12"
	                    height="12"
	                    viewBox="0 0 12 12"
	                    fill="none"
	                    xmlns="http://www.w3.org/2000/svg"
	                    aria-hidden="true"
	                  >
	                    <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.2" />
	                  </svg>
	                </button>

	                <div
	                  id="navbar-company-menu"
	                  ref={desktopCompanyRef}
	                  className={styles.servicesMenu}
	                  style={{ display: 'none' }}
	                >
	                  <div className={styles.servicesMenuHead}>
	                    <span>Company</span>
	                    <small>Explore Apex</small>
	                  </div>

	                  <div className={styles.servicesMenuList}>
	                    {COMPANY_LINKS.map((item) =>
	                      item.href ? (
	                        <TransitionLink
	                          key={item.label}
	                          href={item.href}
	                          className={styles.serviceItem}
	                          onClick={() => setCompanyOpen(false)}
	                        >
	                          <strong>{item.label}</strong>
	                          <span>{item.description}</span>
	                        </TransitionLink>
	                      ) : (
	                        <span key={item.label} className={`${styles.serviceItem} ${styles.serviceItemDisabled}`}>
	                          <strong>{item.label}</strong>
	                          <span>{item.description}</span>
	                        </span>
	                      )
	                    )}
	                  </div>
	                </div>
	              </div>

	              {NAV_LINKS.filter((link) => link.hash !== '#home').map((link) => (
                <TransitionLink
                  key={link.hash}
                  href={getLinkHref(link.hash)}
                  className={styles.link}
                  onClick={(e) => handleLinkClick(e, link.hash)}
                >
                  {link.label}
                </TransitionLink>
              ))}
            </div>
          </div>

          <button
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
            onClick={() => {
              const nextOpen = !menuOpen;
              setMenuOpen(nextOpen);

	              if (!nextOpen) {
	                setMobileServicesOpen(false);
	                setMobileCompanyOpen(false);
	              }
	            }}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div ref={menuRef} className={styles.mobileMenu} style={{ display: 'none' }}>
        <div className={styles.mobileMenuInner}>
          <TransitionLink
            href={getLinkHref('#home')}
            className={styles.mobileLink}
            onClick={(e) => handleLinkClick(e, '#home')}
          >
            Home
          </TransitionLink>

	          <div className={styles.mobileServicesShell}>
	            <button
	              type="button"
	              className={`${styles.mobileLink} ${styles.mobileServicesTrigger} ${
	                mobileServicesOpen ? styles.mobileServicesTriggerOpen : ''
	              }`}
	              onClick={() => {
	                setMobileServicesOpen((prev) => !prev);
	                setMobileCompanyOpen(false);
	              }}
	              aria-expanded={mobileServicesOpen}
	              aria-controls="mobile-services-menu"
	            >
              <span>Services</span>
              <svg
                className={styles.mobileServicesChevron}
                width="14"
                height="14"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>

            <div
              id="mobile-services-menu"
              ref={mobileServicesRef}
              className={styles.mobileServicesMenu}
              style={{ display: 'none' }}
            >
              {SERVICE_LINKS.map((service) => (
                <TransitionLink
                  key={service.href}
                  href={service.href}
                  className={styles.mobileServiceItem}
                  onClick={() => {
                    setMobileServicesOpen(false);
                    setMenuOpen(false);
                  }}
                >
                  <strong>{service.label}</strong>
                  <span>{service.description}</span>
                </TransitionLink>
              ))}
            </div>
	          </div>

	          <div className={styles.mobileServicesShell}>
	            <button
	              type="button"
	              className={`${styles.mobileLink} ${styles.mobileServicesTrigger} ${
	                mobileCompanyOpen ? styles.mobileServicesTriggerOpen : ''
	              }`}
	              onClick={() => {
	                setMobileCompanyOpen((prev) => !prev);
	                setMobileServicesOpen(false);
	              }}
	              aria-expanded={mobileCompanyOpen}
	              aria-controls="mobile-company-menu"
	            >
	              <span>Company</span>
	              <svg
	                className={styles.mobileServicesChevron}
	                width="14"
	                height="14"
	                viewBox="0 0 12 12"
	                fill="none"
	                xmlns="http://www.w3.org/2000/svg"
	                aria-hidden="true"
	              >
	                <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.2" />
	              </svg>
	            </button>

	            <div
	              id="mobile-company-menu"
	              ref={mobileCompanyRef}
	              className={styles.mobileServicesMenu}
	              style={{ display: 'none' }}
	            >
	              {COMPANY_LINKS.map((item) =>
	                item.href ? (
	                  <TransitionLink
	                    key={item.label}
	                    href={item.href}
	                    className={styles.mobileServiceItem}
	                    onClick={() => {
	                      setMobileCompanyOpen(false);
	                      setMenuOpen(false);
	                    }}
	                  >
	                    <strong>{item.label}</strong>
	                    <span>{item.description}</span>
	                  </TransitionLink>
	                ) : (
	                  <span
	                    key={item.label}
	                    className={`${styles.mobileServiceItem} ${styles.serviceItemDisabled}`}
	                  >
	                    <strong>{item.label}</strong>
	                    <span>{item.description}</span>
	                  </span>
	                )
	              )}
	            </div>
	          </div>

	          {NAV_LINKS.filter((link) => link.hash !== '#home').map((link) => (
            <TransitionLink
              key={link.hash}
              href={getLinkHref(link.hash)}
              className={styles.mobileLink}
              onClick={(e) => handleLinkClick(e, link.hash)}
            >
              {link.label}
            </TransitionLink>
          ))}
        </div>
      </div>
    </>
  );
}
