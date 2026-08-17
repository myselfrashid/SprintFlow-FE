"use client";

import {
  FolderIcon,
  GearSixIcon,
  HouseIcon,
  KanbanIcon,
  ListChecksIcon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { selectProjects } from "@/src/features/projects/store/selectors";
import { useAppSelector } from "@/src/store/hooks";

const mainNavigation = [
  { label: "Dashboard", href: "/dashboard", icon: HouseIcon },
  { label: "Projects", href: "/projects", icon: FolderIcon },
  { label: "Issues", href: "/issues", icon: ListChecksIcon },
  { label: "Board", href: "/board", icon: KanbanIcon },
];

interface SidebarProps {
  isOpen?: boolean;
  onNavigate?: () => void;
}

const Sidebar = ({ isOpen = false, onNavigate }: SidebarProps) => {
  const pathname = usePathname();
  const projects = useAppSelector(selectProjects);

  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-full w-60 shrink-0 flex-col bg-sidebar text-text-sidebar transition-transform duration-200 lg:static lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-14 items-center px-4">
        <Image
          src="/images/logo-icon.png"
          alt=""
          width={32}
          height={32}
          priority
        />
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="ml-2 font-dm-sans text-lg font-semibold tracking-tight"
        >
          SprintFlow
        </Link>
      </div>

      <div className="h-px w-full bg-white/5" />

      <nav aria-label="Main navigation" className="flex min-h-0 flex-1 flex-col px-3 py-4">
        <ul className="space-y-1">
          {mainNavigation.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sidebar-active text-text-sidebar"
                      : "text-text-sidebar-muted hover:bg-sidebar-hover hover:text-text-sidebar"
                  }`}
                >
                  <Icon size={19} weight={active ? "fill" : "regular"} />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-7 min-h-0 overflow-y-auto">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-text-sidebar-muted">
            Projects
          </p>
          <ul className="mt-2 space-y-1">
            {projects.map((project) => {
              const href = `/projects/${project.id}`;
              const active = pathname === href;

              return (
                <li key={project.id}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-sidebar-active text-text-sidebar"
                        : "text-text-sidebar-muted hover:bg-sidebar-hover hover:text-text-sidebar"
                    }`}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: project.color }}
                    />
                    <span className="truncate">{project.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-auto border-t border-white/5 pt-3">
          <Link
            href="/settings"
            onClick={onNavigate}
            aria-current={pathname === "/settings" ? "page" : undefined}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/settings"
                ? "bg-sidebar-active text-text-sidebar"
                : "text-text-sidebar-muted hover:bg-sidebar-hover hover:text-text-sidebar"
            }`}
          >
            <GearSixIcon size={19} />
            <span>Settings</span>
          </Link>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
