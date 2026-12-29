import React, { useRef, useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import logoDark from "../../assets/mittura.png";
import logoWhite from "../../assets/mitturafooter.png";
import { NAVIGATION_ITEMS } from "../../data/navigationData";
import "./Navbar.css";

const dropdownHeadings = {
  about: "About Mittura",
  portfolio: "Our Portfolio",
  expertise: "Our Expertise",
  projects: "Our Projects",
  contact: "Contact & Careers",
};

export default function Navbar() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState({ id: null, path: null });
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileState, setMobileState] = useState({ open: false, path: null });
  const [mobileExpanded, setMobileExpanded] = useState("about");

  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const triggerRefs = useRef({});

  const currentRouteKey = `${location.pathname}${location.hash}`;
  const activeMenuId =
    menuState.path === currentRouteKey ? menuState.id : null;
  const mobileOpen =
    mobileState.open && mobileState.path === currentRouteKey;

  const isLightPage =
    location.pathname.startsWith("/projects/") &&
    !["/projects/ongoing", "/projects/completed", "/projects/upcoming"].includes(
      location.pathname
    );

  const isTransparentOverHero =
    !scrolled && !activeMenuId && !mobileOpen && !isLightPage;

  const setActiveMenuId = useCallback(
    (updater) => {
      setMenuState((prev) => {
        const currentId = prev.path === currentRouteKey ? prev.id : null;
        const nextId =
          typeof updater === "function" ? updater(currentId) : updater;
        return { id: nextId, path: currentRouteKey };
      });
    },
    [currentRouteKey]
  );

  const setMobileOpen = useCallback(
    (updater) => {
      setMobileState((prev) => {
        const isCurrentlyOpen = prev.open && prev.path === currentRouteKey;
        const nextOpen =
          typeof updater === "function" ? updater(isCurrentlyOpen) : updater;
        return { open: nextOpen, path: currentRouteKey };
      });
    },
    [currentRouteKey]
  );

  const isSectionActive = useCallback(
    (id) => {
      const p = location.pathname;
      if (id === "about") return p.startsWith("/about");
      if (id === "portfolio")
        return (
          p === "/portfolio" ||
          p.startsWith("/construction") ||
          p.startsWith("/hospitality")
        );
      if (id === "expertise") return p.startsWith("/expertise");
      if (id === "projects") return p.startsWith("/projects");
      if (id === "contact")
        return p.startsWith("/contact") || p.startsWith("/careers");
      return false;
    },
    [location.pathname]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (activeMenuId) {
          const prevId = activeMenuId;
          setActiveMenuId(null);
          triggerRefs.current[prevId]?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMenuId, mobileOpen, setActiveMenuId, setMobileOpen]);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id) => {
    cancelCloseTimer();
    setActiveMenuId(id);
    setHoveredId(id);
  };

  const scheduleCloseMenu = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenuId(null);
      setHoveredId(null);
    }, 160);
  };

  const handleHeaderBlur = (e) => {
    if (headerRef.current && !headerRef.current.contains(e.relatedTarget)) {
      setActiveMenuId(null);
      setHoveredId(null);
    }
  };

  const closeAllMenus = () => {
    cancelCloseTimer();
    setActiveMenuId(null);
    setHoveredId(null);
  };

  const activeNavItem = NAVIGATION_ITEMS.find((item) => item.id === activeMenuId);
  const highlightId =
    hoveredId ||
    activeMenuId ||
    NAVIGATION_ITEMS.find((item) => isSectionActive(item.id))?.id ||
    null;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleCloseMenu}
        onBlur={handleHeaderBlur}
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 font-sans ${isTransparentOverHero
          ? "bg-gradient-to-b from-[#1E0809]/45 to-transparent text-white"
          : "bg-white/95 backdrop-blur-md text-black border-b border-black/10"
          }`}
      >
        <div
          className={`w-full px-6 sm:px-10 lg:px-16 xl:px-24 transition-all duration-300 ${scrolled ? "py-3" : "py-4"
            }`}
        >
          <div className="flex items-center justify-between gap-6">
            {/* LOGO */}
            <Link
              to="/"
              onClick={closeAllMenus}
              className="navbar-focus-ring flex items-center py-1 shrink-0 transition-opacity hover:opacity-80"
              aria-label="Mittura Home"
            >
              <img
                src={isTransparentOverHero ? logoWhite : logoDark}
                alt="MITTURA"
                className="h-9 sm:h-10 lg:h-11 w-auto object-contain select-none"
              />
            </Link>

            {/* DESKTOP MINIMAL NAV */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center justify-center"
            >
              <ul className="flex items-center gap-8 xl:gap-11">
                {NAVIGATION_ITEMS.map((item) => {
                  const isOpen = activeMenuId === item.id;
                  const isCurrent = isSectionActive(item.id);
                  const showBar = highlightId === item.id;

                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() => {
                        if (window.matchMedia("(hover: hover)").matches) {
                          openMenu(item.id);
                        }
                      }}
                      className="relative"
                    >
                      <Link
                        ref={(el) => {
                          triggerRefs.current[item.id] = el;
                        }}
                        to={item.to}
                        aria-expanded={isOpen}
                        aria-controls={`mega-menu-${item.id}`}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={closeAllMenus}
                        onFocus={() => setHoveredId(item.id)}
                        className={`navbar-focus-ring inline-block relative py-2 text-[12px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap ${isOpen || isCurrent
                          ? "text-[#8b2626] font-semibold"
                          : isTransparentOverHero
                            ? "text-white/95 hover:text-white"
                            : "text-black/85 hover:text-[#8b2626]"
                          }`}
                      >
                        {item.label}

                        {showBar && (
                          <motion.span
                            layoutId="navbar-active-indicator"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 450, damping: 35 }
                            }
                            className="navbar-active-indicator absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8b2626]"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* RIGHT MINIMAL ACTION */}
            <div className="hidden lg:flex items-center gap-5 shrink-0">
              <a
                href="tel:+97142800334"
                className={`navbar-focus-ring inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] transition-colors whitespace-nowrap ${isTransparentOverHero
                  ? "text-white/90 hover:text-white"
                  : "text-black/75 hover:text-[#8b2626]"
                  }`}
              >
                <Phone
                  className={`w-3.5 h-3.5 ${isTransparentOverHero ? "text-white" : "text-[#8b2626]"
                    }`}
                />
                <span>+971 4 280 0334</span>
              </a>

              <Link
                to="/contact"
                onClick={closeAllMenus}
                className={`navbar-focus-ring px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase border transition-colors ${isTransparentOverHero
                  ? "border-white/70 text-white hover:bg-white hover:text-black"
                  : "border-[#8b2626] bg-mittura-gradient text-white hover:bg-[#40181A]"
                  }`}
              >
                Inquire
              </Link>
            </div>

            {/* MOBILE CONTROLS */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="tel:+97142800334"
                className={`p-2 ${isTransparentOverHero ? "text-white" : "text-black"
                  }`}
                aria-label="Call Mittura"
              >
                <Phone
                  className={`w-4 h-4 ${isTransparentOverHero ? "text-white" : "text-[#8b2626]"
                    }`}
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-fullwidth-drawer"
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className={`navbar-focus-ring p-2 transition-colors ${isTransparentOverHero
                  ? "text-white"
                  : "text-black hover:text-[#8b2626]"
                  }`}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH MINIMAL DROPDOWN OVERLAY */}
        <AnimatePresence>
          {activeNavItem && (
            <motion.div
              id={`mega-menu-${activeNavItem.id}`}
              key={activeNavItem.id}
              onMouseEnter={cancelCloseTimer}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute inset-x-0 top-full w-full bg-white/95 backdrop-blur-xl border-t border-black/10 border-b border-b-black/10 z-50"
            >
              <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-14">
                <div className="max-w-4xl mx-auto">
                  <Link
                    to={activeNavItem.to}
                    onClick={closeAllMenus}
                    className="navbar-focus-ring inline-block font-editorial text-3xl font-normal text-black hover:text-[#8b2626] transition-colors mb-8"
                  >
                    {dropdownHeadings[activeNavItem.id] || activeNavItem.label}
                  </Link>

                  {activeNavItem.layout === "divisions" ? (
                    <div className="grid grid-cols-2 gap-x-16 gap-y-8">
                      {activeNavItem.divisions.map((divBlock) => (
                        <div key={divBlock.number}>
                          <Link
                            to={divBlock.to}
                            onClick={closeAllMenus}
                            className="navbar-focus-ring inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8b2626] hover:text-black transition-colors mb-4"
                          >
                            {divBlock.number}. {divBlock.title}
                          </Link>

                          <ul className="space-y-3">
                            {divBlock.links.map((sub, idx) => (
                              <motion.li
                                key={sub.to}
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 4 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.15, delay: idx * 0.02 }}
                              >
                                <Link
                                  to={sub.to}
                                  onClick={closeAllMenus}
                                  aria-current={
                                    location.pathname === sub.to
                                      ? "page"
                                      : undefined
                                  }
                                  className={`navbar-focus-ring inline-block text-[12px] tracking-[0.12em] uppercase transition-colors ${location.pathname === sub.to
                                    ? "text-[#8b2626] font-semibold"
                                    : "text-black/70 hover:text-black font-medium"
                                    }`}
                                >
                                  {sub.label}
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="grid grid-cols-2 gap-x-16 gap-y-3.5 max-w-2xl">
                      {activeNavItem.links.map((sub, idx) => {
                        const isActiveLink = location.pathname === sub.to;
                        return (
                          <motion.li
                            key={sub.to}
                            initial={
                              shouldReduceMotion ? false : { opacity: 0, y: 4 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.15, delay: idx * 0.02 }}
                          >
                            <Link
                              to={sub.to}
                              onClick={closeAllMenus}
                              aria-current={isActiveLink ? "page" : undefined}
                              className={`navbar-focus-ring inline-block text-[12px] tracking-[0.12em] uppercase transition-colors ${isActiveLink
                                ? "text-[#8b2626] font-semibold"
                                : "text-black/70 hover:text-black font-medium"
                                }`}
                            >
                              {sub.label}
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* BACKDROP */}
      <AnimatePresence>
        {activeNavItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeAllMenus}
            className="hidden lg:block fixed inset-0 top-[64px] bg-[#8b2626]/20 z-40"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-fullwidth-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-x-0 top-[60px] bottom-0 bg-white z-40 overflow-y-auto border-t border-black/10"
          >
            <nav aria-label="Mobile Primary" className="px-6 py-8 space-y-2">
              {NAVIGATION_ITEMS.map((item) => {
                const isExpanded = mobileExpanded === item.id;
                const isCurrent = isSectionActive(item.id);

                return (
                  <div key={item.id} className="border-b border-black/10 pb-2">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] ${isCurrent ? "text-[#8b2626]" : "text-black"
                          }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.id)
                        }
                        className="p-3 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded
                            ? "rotate-180 text-[#8b2626]"
                            : "text-black/40"
                            }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          {item.layout === "divisions" ? (
                            <div className="pb-4 pt-1 space-y-4">
                              {item.divisions.map((divBlock) => (
                                <div key={divBlock.number}>
                                  <Link
                                    to={divBlock.to}
                                    onClick={() => setMobileOpen(false)}
                                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b2626] mb-2"
                                  >
                                    {divBlock.number}. {divBlock.title}
                                  </Link>
                                  <ul className="space-y-2 pl-3">
                                    {divBlock.links.map((sub) => (
                                      <li key={sub.to}>
                                        <Link
                                          to={sub.to}
                                          onClick={() => setMobileOpen(false)}
                                          className="block py-0.5 text-[11px] uppercase tracking-[0.12em] text-black/70 hover:text-[#8b2626]"
                                        >
                                          {sub.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <ul className="pb-4 pt-1 space-y-2 pl-2">
                              {item.links.map((sub) => (
                                <li key={sub.to}>
                                  <Link
                                    to={sub.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block py-1 text-[11px] uppercase tracking-[0.12em] ${location.pathname === sub.to
                                      ? "text-[#8b2626] font-semibold"
                                      : "text-black/70 hover:text-[#8b2626]"
                                      }`}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-6 flex items-center justify-between gap-4">
                <a
                  href="tel:+97142800334"
                  className="inline-flex items-center gap-2 text-xs font-medium text-black"
                >
                  <Phone
                    className={`w-3.5 h-3.5 ${isTransparentOverHero ? "text-white" : "text-[#8b2626]"
                      }`}
                  />
                  <span>+971 4 280 0334</span>
                </a>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 bg-mittura-gradient text-white text-[11px] font-semibold uppercase tracking-[0.14em]"
                >
                  Inquire
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
