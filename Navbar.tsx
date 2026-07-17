import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/", label: t("navbar.home") },
    { to: "/about", label: t("navbar.about") },
    { to: "/services", label: t("navbar.services") },
    { to: "/avis", label: t("navbar.avis") },
    { to: "/blog", label: t("navbar.blog") },
    { to: "/faq", label: t("navbar.faq") },
    { to: "/contact", label: t("navbar.contact") },
  ] as const;

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-ink/5 bg-paper/8/">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex size-8 items-center justify-center rounded-full border border-ink/10 font-serif text-sm font-semibold tracking-tighter text-brass">
            HL
          </div>
          <span className="font-serif text-lg font-medium tracking-tight">Maître Lajmi</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-sm font-semibold text-brass" }}
              inactiveProps={{ className: "text-sm font-medium text-ink/60 transition-colors hover:text-brass" }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Language selector (always visible) */}
        <div className="flex items-center gap-2 text-sm font-medium ml-auto">
          <button
            onClick={() => changeLanguage("fr")}
            className={`px-2 py-1 rounded border border-ink/20 ${i18n.language === "fr" ? "text-brass" : "text-ink/60 hover:text-brass"}`}
          >
            FR
          </button>
          <button
            onClick={() => changeLanguage("ar")}
            className={`px-2 py-1 rounded border border-ink/20 ${i18n.language === "ar" ? "text-brass" : "text-ink/60 hover:text-brass"}`}
          >
            AR
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/reservation"
            className="hidden rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper ring-1 ring-ink transition-transform hover:bg-ink/90 active:scale-95 sm:block"
          >
            {t("buttons.reservation") || "Réserver un constat"}
          </Link>
          <button
            type="button"
            aria-label={open ? t("common.close") : t("common.open")}
            className="flex size-9 items-center justify-center rounded-md border border-ink/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/5 bg-paper px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-base font-semibold text-brass" }}
                inactiveProps={{ className: "text-base font-medium text-ink/70" }}
              >
                {item.label}
              </Link>
            ))}

            {/* Language selector in mobile menu */}
            <div className="flex items-center gap-2 text-base font-medium">
              <button
                onClick={() => changeLanguage("fr")}
                className={`px-2 py-1 rounded border border-ink/20 ${i18n.language === "fr" ? "text-brass" : "text-ink/60 hover:text-brass"}`}
              >
                FR
              </button>
              <button
                onClick={() => changeLanguage("ar")}
                className={`px-2 py-1 rounded border border-ink/20 ${i18n.language === "ar" ? "text-brass" : "text-ink/60 hover:text-brass"}`}
              >
                AR
              </button>
            </div>

            <Link
              to="/reservation"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-paper"
            >
              {t("buttons.reservation") || "Réserver un constat"}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}