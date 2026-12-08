'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import Brand from './Brand';
// import { REGISTER_URL } from '@/lib/api';

const REGISTRATION_OPTIONS = [
  { to: '/registration', label: 'Professional' },
  { to: '/register', label: 'Student' },
];

// Navigation links aligned with the page section order
const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#what', label: 'What?' },
  { to: '/#journey', label: 'Student journey' },
  { to: '/#companies', label: 'Industries' },
  { to: '/#about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, '');
  const isRegisterPage = normalizedPath === '/register' || normalizedPath === '/registration';

  const closeMobileMenu = () => {
    setOpen(false);
    setRegisterOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-950/10 bg-cream/95 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
        aria-label="Main"
      >
        <Brand />

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link
                href={l.to}
                className="font-heading text-sm font-medium text-navy-950 transition-colors hover:text-navy-500"
              >
                {l.label}
              </Link>
            </li>
          ))}
          {!isRegisterPage && (
            <li
              className="relative"
              onBlur={(event) => {
                if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                  setRegisterOpen(false);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setRegisterOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={registerOpen}
                aria-haspopup="menu"
                aria-controls="desktop-registration-menu"
                onClick={() => setRegisterOpen((isOpen) => !isOpen)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-5 py-2.5 font-heading text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-200"
              >
                Register
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${registerOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <ul
                id="desktop-registration-menu"
                role="menu"
                aria-label="Registration options"
                aria-hidden={!registerOpen}
                className={`absolute right-0 top-full mt-2 min-w-40 origin-top-right rounded-xl border border-navy-950/10 bg-cream p-2 shadow-lg transition duration-200 ease-out ${
                  registerOpen
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'pointer-events-none -translate-y-1 scale-95 opacity-0'
                }`}
              >
                {REGISTRATION_OPTIONS.map((option) => (
                  <li key={option.to} role="none">
                    <Link
                      href={option.to}
                      role="menuitem"
                      tabIndex={registerOpen ? 0 : -1}
                      onClick={() => setRegisterOpen(false)}
                      className="block rounded-lg px-4 py-2.5 font-heading text-sm font-medium text-navy-950 transition-colors hover:bg-gold-200 focus-visible:bg-gold-200"
                    >
                      {option.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-navy-950 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => {
            setOpen((isOpen) => !isOpen);
            setRegisterOpen(false);
          }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-navy-950/10 bg-cream px-5 transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          open ? 'max-h-[32rem] pb-5 opacity-100' : 'max-h-0 pb-0 opacity-0'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col py-2">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link
                href={l.to}
                onClick={closeMobileMenu}
                className="block py-3 font-heading text-lg font-medium text-navy-950"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        {!isRegisterPage && (
          <div>
            <button
              type="button"
              aria-expanded={registerOpen}
              aria-controls="mobile-registration-menu"
              onClick={() => setRegisterOpen((isOpen) => !isOpen)}
              className="mt-2 inline-flex w-fit items-center gap-4 rounded-full bg-gold-400 px-5 py-3 font-heading text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-200"
            >
              Register
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${registerOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <ul
              id="mobile-registration-menu"
              aria-hidden={!registerOpen}
              className={`overflow-hidden pl-3 transition-[max-height,opacity] duration-200 ease-out ${
                registerOpen ? 'mt-2 max-h-32 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              {REGISTRATION_OPTIONS.map((option) => (
                <li key={option.to}>
                  <Link
                    href={option.to}
                    tabIndex={registerOpen ? 0 : -1}
                    onClick={closeMobileMenu}
                    className="block rounded-lg px-4 py-3 font-heading text-base font-medium text-navy-950 transition-colors hover:bg-gold-200"
                  >
                    {option.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}