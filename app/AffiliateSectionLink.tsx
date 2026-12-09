"use client";

import { ArrowDownIcon } from "@heroicons/react/24/outline";
import type { MouseEvent } from "react";
import s from "./home.module.css";

const href = "#como-funciona";

function scrollToAffiliateSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const section = document.getElementById(href.slice(1));
  if (!section) return;

  event.preventDefault();
  if (window.location.hash !== href) window.history.pushState(null, "", href);
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function AffiliateSectionLink() {
  return (
    <a className={`${s.button} ${s.secondaryButton}`} href={href} onClick={scrollToAffiliateSection}>
      Quiero ser afiliado <ArrowDownIcon className={s.arrow} aria-hidden="true" />
    </a>
  );
}
