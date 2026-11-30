"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/content/portfolio";

const sectionLinks = Object.values(sections);
type SectionId = (typeof sectionLinks)[number]["id"];

export function SectionNavigation({ label, labels }: { label: string; labels: Record<SectionId, string> }) {
  const isHome = usePathname() === "/";
  const navigationRef = useRef<HTMLElement>(null);
  const selectAnchor = useRef<((id: SectionId) => void) | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!isHome) return;

    const header = navigationRef.current?.closest("header");
    const scrollRoot = document.scrollingElement;
    if (!header || !scrollRoot) return;

    const targets = sectionLinks.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let frame: number | null = null;
    let requestedAnchor: { id: SectionId; reached: boolean } | null = null;

    const updateActiveSection = () => {
      frame = null;

      const { scrollTop, scrollHeight, clientHeight } = scrollRoot;
      const maxScroll = scrollHeight - clientHeight;
      const headerBottom = header.getBoundingClientRect().bottom;
      const scrollPadding = Number.parseFloat(getComputedStyle(scrollRoot).scrollPaddingTop) || headerBottom;
      const positions = targets.map(({ id, element }) => ({ id, top: element.getBoundingClientRect().top }));

      if (requestedAnchor) {
        const target = positions.find(({ id }) => id === requestedAnchor?.id);
        // Different anchors can land at the same position near the end of a short page.
        if (target) {
          const destination = Math.min(maxScroll, Math.max(0, scrollTop + target.top - scrollPadding));
          if (Math.abs(scrollTop - destination) <= 2) {
            requestedAnchor.reached = true;
            setActiveSection(target.id);
            return;
          }
        }
        if (requestedAnchor.reached) requestedAnchor = null;
      }

      if (scrollTop > 0 && maxScroll - scrollTop <= 2) {
        setActiveSection(sections.contact.id);
        return;
      }

      const readingLine = Math.max(scrollPadding + 2, headerBottom + (clientHeight - headerBottom) * 0.3);
      const current = positions.findLast(({ top }) => top <= readingLine);
      setActiveSection(current?.id ?? null);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    const syncHash = () => {
      const target = sectionLinks.find(({ id }) => window.location.hash === `#${id}`);
      requestedAnchor = target ? { id: target.id, reached: false } : null;
      scheduleUpdate();
    };

    selectAnchor.current = (id) => {
      requestedAnchor = { id, reached: false };
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(header);
    for (const { element } of targets) resizeObserver.observe(element);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", syncHash);
    syncHash();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      selectAnchor.current = null;
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [isHome]);

  return (
    <nav
      ref={navigationRef}
      aria-label={label}
      className="flex min-w-0 items-center gap-x-3 overflow-x-auto sm:gap-x-5 md:gap-x-8 lg:overflow-visible"
    >
      {sectionLinks.map(({ id }) => {
        const linkProps = {
          className:
            "inline-flex min-h-11 items-center text-sm font-semibold decoration-2 underline-offset-8 hover:text-accent aria-[current=location]:text-accent aria-[current=location]:underline sm:text-base",
          children: labels[id],
        };

        return isHome ? (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={(event) => {
              if (!event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
                selectAnchor.current?.(id);
              }
            }}
            {...linkProps}
          />
        ) : (
          <Link key={id} href={`/#${id}`} {...linkProps} />
        );
      })}
    </nav>
  );
}
