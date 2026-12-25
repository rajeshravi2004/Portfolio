"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, CloseIcon, GithubIcon, LinkedinIcon, MailIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/content";
import { PortfolioChat } from "@/components/PortfolioChat";
import faceImage from "@/src/assets/rajesh-face.webp";

const nav = [
  ["About", "about"], ["Experience", "experience"], ["Work", "work"], ["Stack", "skills"], ["Quotes", "words"], ["Habits", "habits"], ["Contact", "contact"],
] as const;

type Theme = "light" | "dark";

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [motionPaused, setMotionPaused] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMotionPaused(document.documentElement.dataset.motion === "paused" || reduced.matches);
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => reduced.removeEventListener("change", syncMotion);
  }, []);

  // The active tab is the last section that has scrolled past the upper part of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = nav.filter(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive(atEnd ? nav[nav.length - 1][1] : passed.at(-1)?.[1] ?? "");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", closeOnEscape); };
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Rajesh R, home">
        <Image className="brand-mark" src={faceImage} alt="" width={36} height={36} priority />
        <span className="brand-word">Rajesh</span><span className="brand-dot">.</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <PortfolioChat onOpen={() => setOpen(false)} />
        <button
          className="theme-toggle"
          type="button"
          onClick={() => {
            const nextTheme: Theme = theme === "light" ? "dark" : "light";
            document.documentElement.dataset.theme = nextTheme;
            try { localStorage.setItem("portfolio-theme", nextTheme); } catch { /* Theme works without storage. */ }
            setTheme(nextTheme);
          }}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
          {theme === "light" ? <MoonIcon /> : <SunIcon />}
        </button>
        <button className="motion-toggle" type="button" aria-label={motionPaused ? "Enable animations" : "Pause animations"} title={motionPaused ? "Enable animations (respects reduced motion)" : "Pause animations"} aria-pressed={motionPaused} onClick={() => {
          const next = !motionPaused;
          document.documentElement.dataset.motion = next ? "paused" : "full";
          try { localStorage.setItem("portfolio-motion", next ? "paused" : "full"); } catch { /* Motion works without storage. */ }
          setMotionPaused(next || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        }}>
          <svg viewBox="0 0 20 20" aria-hidden="true">{motionPaused ? <path d="m7 4 9 6-9 6Z" /> : <><path d="M7 4v12M13 4v12" /><circle cx="10" cy="10" r="9" strokeWidth=".6" /></>}</svg>
        </button>
        <div className="socials compact" aria-label="Social links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={`mailto:${siteConfig.email}`} aria-label="Email"><MailIcon /></a>
        </div>
        <a className="button button-small desktop-talk" href="#contact">Let&apos;s talk <ArrowUpRight /></a>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {nav.map(([label, id], index) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</a>)}
        </nav>
        <a className="button" href="#contact" onClick={() => setOpen(false)}>Let&apos;s work together <ArrowUpRight /></a>
      </div>
    </header>
  );
}
