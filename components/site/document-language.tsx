"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { siteLanguage } from "@/lib/site-language";

export function DocumentLanguage() {
  const language = siteLanguage(usePathname());
  // Next preserves the root layout when a visitor switches languages.
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return null;
}
