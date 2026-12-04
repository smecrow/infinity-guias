"use client";

import { useEffect, useState } from "react";
import type { FocusEvent } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clapperboard,
  CreditCard,
  Gauge,
  Gift,
  Home,
  Info,
  Lock,
  Menu,
  Phone,
  Smartphone,
  Star,
  Tv,
  UserPlus,
  X,
  HeartPulse,
} from "lucide-react";

type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
  submenu?: Array<{ name: string; href: string; icon: LucideIcon }>;
};

const navLinks: NavItem[] = [
  { name: "Início", href: "/", icon: Home },
  {
    name: "Minha Infinity Go",
    href: "/tutoriais/minhainfinitygo",
    icon: Smartphone,
    submenu: [
      { name: "Como usar", href: "/tutoriais/minhainfinitygo", icon: Info },
      { name: "Desbloqueio", href: "/tutoriais/minhainfinitygo?tab=desbloqueio", icon: Lock },
      { name: "Pagar faturas", href: "/tutoriais/minhainfinitygo?tab=faturas", icon: CreditCard },
      { name: "Benefícios", href: "/tutoriais/minhainfinitygo?tab=beneficios", icon: Star },
    ],
  },
  {
    name: "ITTV Plus",
    href: "/tutoriais/ittv-plus",
    icon: Tv,
    submenu: [
      { name: "Como usar", href: "/tutoriais/ittv-plus", icon: Info },
      { name: "Criar uma conta", href: "/tutoriais/ittv-plus/criacao", icon: UserPlus },
    ],
  },
  { name: "Teste de velocidade", href: "/tutoriais/speedtest", icon: Gauge },
  { name: "WatchTV", href: "/tutoriais/watchtv", icon: Clapperboard },
  { name: "Clube InfinityGO", href: "/tutoriais/clube-infinitygo", icon: Gift },
  { name: "MediQuo", href: "/tutoriais/mediquo", icon: HeartPulse },
  { name: "Contato", href: "/contato", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setOpenSubmenu(null);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]);
  const closeMenus = () => {
    setIsOpen(false);
    setOpenSubmenu(null);
  };
  const closeAfterBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpenSubmenu(null);
  };

  return (
    <nav aria-label="Navegação principal" className="fixed top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary" aria-label="InfinityGO - início">
            INFINITY<span className="text-foreground">GO</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              const expanded = openSubmenu === link.name;
              const menuId = `submenu-${link.name.toLowerCase().replaceAll(" ", "-")}`;

              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.submenu && setOpenSubmenu(link.name)}
                  onMouseLeave={() => link.submenu && setOpenSubmenu(null)}
                  onFocusCapture={() => link.submenu && setOpenSubmenu(link.name)}
                  onBlurCapture={closeAfterBlur}
                >
                  <div className={link.submenu
                    ? `group flex items-center rounded-xl transition-all duration-200 hover:bg-muted hover:text-primary ${active ? "bg-primary/10 text-primary" : "text-muted-foreground"}`
                    : "flex items-center"
                  }>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={link.submenu
                        ? "flex items-center gap-2 py-2 pl-3 text-sm font-medium text-inherit"
                        : `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-muted hover:text-primary ${active ? "bg-primary/10 text-primary" : "text-muted-foreground"}`
                      }
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                      {link.name}
                    </Link>
                    {link.submenu ? (
                      <button
                        type="button"
                        onClick={() => setOpenSubmenu(expanded ? null : link.name)}
                        aria-label={`${expanded ? "Fechar" : "Abrir"} submenu ${link.name}`}
                        aria-expanded={expanded}
                        aria-controls={menuId}
                        className="rounded-r-xl p-2 text-inherit"
                      >
                        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition ${expanded ? "rotate-180" : ""}`} />
                      </button>
                    ) : null}
                  </div>

                  {link.submenu && expanded ? (
                    <div id={menuId} className="animate-scale-in absolute left-0 top-full w-60 origin-top-left pt-2">
                      <div className="overflow-hidden rounded-2xl border border-border bg-background p-2 shadow-xl shadow-black/10">
                        {link.submenu.map((sub) => {
                          const SubIcon = sub.icon;
                          return (
                            <Link key={sub.href} href={sub.href} onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
                              <SubIcon aria-hidden="true" className="h-4 w-4" />
                              {sub.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary lg:hidden"
            aria-label={`${isOpen ? "Fechar" : "Abrir"} menu`}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div id="mobile-navigation" className="animate-fade-up max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border bg-background lg:hidden">
          <div className="space-y-1 px-3 py-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              const expanded = openSubmenu === link.name;
              const menuId = `mobile-submenu-${link.name.toLowerCase().replaceAll(" ", "-")}`;

              return (
                <div key={link.name}>
                  {link.submenu ? (
                    <>
                      <div className="flex items-center">
                        <Link href={link.href} onClick={closeMenus} aria-current={active ? "page" : undefined} className={`flex flex-1 items-center gap-3 rounded-xl px-3 py-3 font-medium transition-colors hover:bg-muted ${active ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}>
                          <Icon aria-hidden="true" className="h-4 w-4" /> {link.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setOpenSubmenu(expanded ? null : link.name)}
                          aria-label={`${expanded ? "Fechar" : "Abrir"} submenu ${link.name}`}
                          aria-expanded={expanded}
                          aria-controls={menuId}
                          className="p-3 text-muted-foreground"
                        >
                          <ChevronDown aria-hidden="true" className={`h-4 w-4 transition ${expanded ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                      {expanded ? (
                        <div id={menuId} className="ml-8 border-l border-border pl-2">
                          {link.submenu.map((sub) => {
                            const SubIcon = sub.icon;
                            return (
                              <Link key={sub.href} href={sub.href} onClick={closeMenus} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
                                <SubIcon aria-hidden="true" className="h-4 w-4" /> {sub.name}
                              </Link>
                            );
                          })}
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <Link href={link.href} onClick={closeMenus} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition-colors hover:bg-muted ${active ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}>
                      <Icon aria-hidden="true" className="h-4 w-4" /> {link.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
