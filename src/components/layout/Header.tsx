"use client";

import { ListIcon, UserIcon } from "@phosphor-icons/react";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="-ml-2 rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary lg:hidden"
        aria-label="Open navigation"
      >
        <ListIcon size={22} aria-hidden="true" />
      </button>

      <div className="ml-auto flex items-center gap-2.5">
        <div
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-primary"
        >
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
