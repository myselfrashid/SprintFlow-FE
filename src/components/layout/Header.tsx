"use client";

import { ListIcon, MagnifyingGlassIcon, UserIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const router = useRouter();

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        router.push("/issues");
      }
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, [router]);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="-ml-2 rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary lg:hidden"
        aria-label="Open navigation"
      >
        <ListIcon size={22} />
      </button>

      <button
        type="button"
        onClick={() => router.push("/issues")}
        className="hidden w-full max-w-sm items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-left text-sm text-text-muted transition-colors hover:border-border-strong sm:flex"
      >
        <MagnifyingGlassIcon size={17} />
        <span>Search issues and projects</span>
        <kbd className="ml-auto rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-text-subtle">
          ⌘ K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-primary">
          <UserIcon size={18} weight="duotone" />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-medium leading-tight text-text-primary">Rashid Ali</p>
          <p className="text-xs leading-tight text-text-muted">Product team</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
