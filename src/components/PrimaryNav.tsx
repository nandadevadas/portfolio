import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BookOpenCheck,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  MessagesSquare,
  NotebookPen,
  Sparkles,
  UsersRound,
  Home
} from 'lucide-react';

type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const navLinks: NavLink[] = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/philosophy', label: 'Philosophy', icon: Sparkles },
  { href: '/units', label: 'Units', icon: NotebookPen },
  { href: '/assessment', label: 'Assessment', icon: ClipboardList },
  { href: '/classroom', label: 'Classroom', icon: GraduationCap },
  { href: '/student-support', label: 'Support', icon: HeartHandshake },
  { href: '/ontario-curriculum', label: 'Curriculum', icon: BookOpenCheck },
  { href: '/collaboration-pd', label: 'Collaboration & PD', icon: UsersRound },
  { href: '/parent-communication', label: 'Parents', icon: MessagesSquare },
  { href: '/resume', label: 'Resume', icon: FileText },
  { href: '/contact', label: 'Contact', icon: Compass }
];

const PrimaryNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [isDesktop, setIsDesktop] = useState(false);
  const bodyOverflowRef = useRef<string | null>(null);
  const menuId = 'primary-navigation-menu';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => {
      const matches = mediaQuery.matches;
      setIsDesktop(matches);
      if (matches) {
        setIsMenuOpen(false);
      }
    };

    handleChange();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    setActiveLink(window.location.pathname);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const body = document.body;
    if (!body) {
      return;
    }

    if (bodyOverflowRef.current === null) {
      bodyOverflowRef.current = body.style.overflow;
    }

    if (isMenuOpen && !isDesktop) {
      body.style.overflow = 'hidden';
    } else if (bodyOverflowRef.current !== null) {
      body.style.overflow = bodyOverflowRef.current;
    }

    return () => {
      if (bodyOverflowRef.current !== null) {
        body.style.overflow = bodyOverflowRef.current;
      }
    };
  }, [isMenuOpen, isDesktop]);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <a
            className="group flex items-center gap-3 text-gray-900 hover:text-blue-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg p-1"
            href="/"
            aria-label="Nanda home"
            onClick={() => setActiveLink('/')}
          >
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white font-bold text-lg shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-focus:ring-2 group-focus:ring-blue-500 group-focus:ring-offset-2">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-blue-600 transition-colors">Nanda</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-medium hidden sm:block">Science Educator</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className={`group relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeLink === href
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setActiveLink(href)}
                aria-current={activeLink === href ? 'page' : undefined}
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    activeLink === href ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'
                  }`}
                  aria-hidden="true"
                />
                <span>{label}</span>
                {activeLink === href && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
                )}
              </a>
            ))}
            <div className="ml-4 pl-4 border-l border-gray-200">
              <a
                className="group inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                href="/contact"
                onClick={() => setActiveLink('/contact')}
                aria-current={activeLink === '/contact' ? 'page' : undefined}
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Let's Connect
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-3 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
          >
            <div className="relative w-6 h-6">
              <span
                className={`absolute top-1 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 top-2.5' : ''
                }`}
              ></span>
              <span
                className={`absolute top-2.5 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`absolute top-4 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 top-2.5' : ''
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id={menuId}
          className={`lg:hidden transition-all duration-300 overflow-hidden overflow-y-auto ${
            isMenuOpen ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0'
          }`}
          aria-hidden={!isMenuOpen}
        >
          <div className="px-2 pt-2 pb-4 space-y-1 bg-white/95 backdrop-blur-md rounded-xl mt-2 border border-gray-200 shadow-lg">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeLink === href
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => {
                  setActiveLink(href);
                  setIsMenuOpen(false);
                }}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={activeLink === href ? 'page' : undefined}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-gray-200">
              <a
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                href="/contact"
                onClick={() => {
                  setActiveLink('/contact');
                  setIsMenuOpen(false);
                }}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={activeLink === '/contact' ? 'page' : undefined}
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PrimaryNav;
