import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2, UserRound, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MyProfileButton from '@/components/MyProfileButton';
import { useAuth } from '@/context/AuthContext';

const internationalLinks = [
  { path: '/afrique', label: 'Afrique' },
  { path: '/caraibes', label: 'Caraïbes' },
  { path: '/amerique-du-sud', label: 'Amérique du Sud' },
];

const compactNavPaths = ['/hub', '/outils-airbnb', '/faq', '/contact'];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/conciergeries', label: 'Conciergeries' },
    { path: '/hub', label: 'Créer sa conciergerie' },
    { path: '/outils-airbnb', label: 'Outils Airbnb' },
    { path: '/devis', label: 'Devis' },
    { path: '/blog', label: 'Blog' },
    { path: '/faq', label: 'FAQ' },
    { path: '/devenir-partenaire', label: 'Devenir partenaire' },
    { path: '/contact', label: 'Contact' },
  ];

  const desktopNavLinks = navLinks.filter((l) => l.path !== '/devenir-partenaire');

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group min-w-0 shrink-0" onClick={closeMobileMenu}>
            <div className="w-10 h-10 shrink-0 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-base sm:text-lg leading-tight text-gray-900 block truncate">
                Conciergeries
              </span>
              <span className="block text-xs text-blue-600">France</span>
            </div>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center gap-0.5 min-w-0" aria-label="Navigation principale">
            {desktopNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  compactNavPaths.includes(link.path) ? 'hidden 2xl:inline-flex' : ''
                } ${
                  isActive(link.path)
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="relative group 2xl:hidden">
              <button
                type="button"
                className="px-2.5 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600 inline-flex items-center gap-1 whitespace-nowrap"
                aria-haspopup="true"
              >
                Plus
                <ChevronDown className="w-4 h-4" aria-hidden />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 absolute left-0 top-full z-50 min-w-52 pt-1">
                <div className="rounded-lg border border-gray-100 bg-white py-1 shadow-lg">
                  {desktopNavLinks
                    .filter((link) => compactNavPaths.includes(link.path))
                    .map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                      >
                        {link.label}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0 ml-auto">
            <div className="relative group">
              <Link
                to="/internationale"
                className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-all inline-flex items-center gap-1 whitespace-nowrap ${
                  isActive('/internationale') || isActive('/afrique') || isActive('/caraibes') || isActive('/amerique-du-sud')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                }`}
                aria-haspopup="true"
              >
                Internationale
                <ChevronDown className="w-4 h-4" aria-hidden />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 absolute right-0 top-full z-50 min-w-52 pt-1">
                <div className="rounded-lg border border-gray-100 bg-white py-1 shadow-lg">
                  {internationalLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <MyProfileButton />
            {!user && (
              <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600 hover:bg-gray-100">
                <Link to="/compte">Connexion</Link>
              </Button>
            )}
            {user && (
              <Button asChild variant="ghost" className="text-gray-700 hover:text-blue-600 hover:bg-gray-100">
                <Link to="/espace-partenaire">Espace partenaire</Link>
              </Button>
            )}
            <Button
              asChild
              variant="outline"
              className="shadow-lg hover:shadow-xl transition-all border-emerald-200 text-emerald-800 hover:bg-emerald-50"
            >
              <Link to="/pms">PMS Cleanbnb</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="shadow-lg hover:shadow-xl transition-all border-gray-200 text-gray-800 hover:bg-gray-100"
            >
              <Link to="/devenir-partenaire">Devenir partenaire</Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="lg:hidden ml-auto inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <>
          <button
            type="button"
            className="lg:hidden fixed inset-0 top-16 z-40 bg-black/40"
            aria-label="Fermer le menu"
            onClick={closeMobileMenu}
          />
          <div
            id="mobile-nav"
            className="lg:hidden absolute left-0 right-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white border-t shadow-xl"
          >
            <nav className="flex flex-col p-4 space-y-1" aria-label="Navigation mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMobileMenu}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-all min-h-11 flex items-center ${
                    isActive(link.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/internationale"
                onClick={closeMobileMenu}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-all min-h-11 flex items-center ${
                  isActive('/internationale') || isActive('/afrique') || isActive('/caraibes') || isActive('/amerique-du-sud')
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                }`}
              >
                Internationale
              </Link>
              {internationalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMobileMenu}
                  className={`px-4 py-3 pl-8 rounded-lg text-base font-medium transition-all min-h-11 flex items-center ${
                    isActive(link.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-gray-100 my-2 pt-2 space-y-1">
                {user ? (
                  <>
                    <Link
                      to="/espace-partenaire"
                      onClick={closeMobileMenu}
                      className={`px-4 py-3 rounded-lg text-base font-medium transition-all min-h-11 flex items-center gap-2 ${
                        isActive('/espace-partenaire')
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                      }`}
                    >
                      <UserRound className="w-5 h-5 shrink-0" />
                      Espace partenaire
                    </Link>
                    <div className="px-1" onClick={closeMobileMenu}>
                      <MyProfileButton className="w-full justify-start shadow-none border-0 bg-gray-50 hover:bg-gray-100 h-11" />
                    </div>
                  </>
                ) : (
                  <Link
                    to="/compte"
                    onClick={closeMobileMenu}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-all min-h-11 flex items-center gap-2 ${
                      isActive('/compte')
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                    }`}
                  >
                    <UserRound className="w-5 h-5 shrink-0" />
                    Connexion / Inscription
                  </Link>
                )}
                <Link
                  to="/pms"
                  onClick={closeMobileMenu}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-all min-h-11 flex items-center ${
                    isActive('/pms')
                      ? 'bg-emerald-700 text-white'
                      : 'text-emerald-800 bg-emerald-50 hover:bg-emerald-100'
                  }`}
                >
                  PMS Cleanbnb
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
