"use client";
import { UserIcon } from '@phosphor-icons/react';

const Header = () => {
  return (
    <header>
      <nav className="bg-white p-3 shadow-xs flex align-center justify-end">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-gray-200 p-1">
            <UserIcon size={24} />
          </div>
          <p className="lg:text-sm">Rashid Ali</p>
        </div>
      </nav>
    </header>
  )
}

export default Header
