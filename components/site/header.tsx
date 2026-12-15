"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { switchLocalePath } from "@/data/routes";

export function Header() {
  const path = usePathname() || "/";
  const en = path === "/en" || path.startsWith("/en/");
  const prefix = en ? "/en" : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = [
    ["/services", "Services"],
    [en ? "/projects" : "/projets", en ? "Projects" : "Réalisations"],
    [en ? "/about" : "/a-propos", en ? "About" : "À propos"],
    [en ? "/nonprofit-commitment" : "/engagement-associatif", en ? "Nonprofits" : "Associations"],
    ["/blog", "Blog"],
    ["/contact", "Contact"],
  ];
  useEffect(() => {
    const media = window.matchMedia?.("(min-width: 1024px)");
    const close = () => {
      if (media?.matches) dialog.current?.close();
    };
    media?.addEventListener("change", close);
    return () => media?.removeEventListener("change", close);
  }, []);
  useEffect(() => {
    dialog.current?.close?.();
  }, [path]);
  function navigation(mobile: boolean) {
    const close = () => {
      if (mobile) dialog.current?.close();
    };
    return (
      <nav
        aria-label={en ? "Main navigation" : "Navigation principale"}
        className={mobile ? "grid gap-1" : "hidden items-center gap-5 lg:flex"}
      >
        {links.map(([href, label]) => (
          <Link
            key={href}
            className="rounded-md py-2 hover:text-primary"
            aria-current={path === prefix + href ? "page" : undefined}
            href={prefix + href}
            onClick={close}
          >
            {label}
          </Link>
        ))}
        <Link
          className="rounded-full border px-3 py-2"
          aria-label={en ? "Basculer en français" : "Switch to English"}
          href={switchLocalePath(path)}
          onClick={close}
        >
          {en ? "FR" : "EN"}
        </Link>
      </nav>
    );
  }
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link className="flex items-center gap-2 font-heading font-semibold" href={prefix || "/"}>
          <img src="/logo-noir.png" width="32" height="32" alt="" />
          Smarter Logic Web
        </Link>
        {navigation(false)}
        <button
          type="button"
          ref={trigger}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          onClick={() => dialog.current?.showModal()}
          className="rounded-md border p-2 lg:hidden"
          aria-label={en ? "Open menu" : "Ouvrir le menu"}
        >
          <Menu />
        </button>
      </div>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-labelledby="menu-title"
        onClose={() => trigger.current?.focus()}
        className="m-auto max-h-[90dvh] w-[min(24rem,92vw)] overflow-auto rounded-2xl border bg-background p-5 text-foreground backdrop:bg-black/60"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="menu-title">Menu</h2>
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label={en ? "Close menu" : "Fermer le menu"}
            className="rounded-md border p-2"
          >
            <X />
          </button>
        </div>
        {navigation(true)}
      </dialog>
    </header>
  );
}
