import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { AnnouncementBar } from './AnnouncementBar';
import { useStore } from '../../context/StoreContext';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  Shield,
  Truck,
  Sparkles,
  ArrowRight,
  LogOut,
  PackageCheck
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const { cartCount, wishlist, user, isAdmin, settings, categories, setIsCartDrawerOpen, setIsSearchOpen } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rawMenuLinks = settings.menuLinks && settings.menuLinks.length > 0
    ? settings.menuLinks
    : [
        { id: '1', label: 'Home', path: '/', isActive: true },
        { id: '2', label: 'Shop All', path: '/shop', isActive: true },
        { id: '3', label: 'Bath Mats', path: '/category/bath-mats', isActive: true },
        { id: '4', label: 'Carpets', path: '/category/carpets', isActive: true },
        { id: '5', label: 'Rugs', path: '/category/rugs', isActive: true },
        { id: '6', label: 'Door Mats', path: '/category/door-mats', isActive: true },
        { id: '7', label: 'Kitchen Mats', path: '/category/kitchen-mats', isActive: true },
        { id: '8', label: 'New Arrivals', path: '/new-arrivals', badge: 'New', isActive: true },
        { id: '9', label: 'Best Sellers', path: '/best-sellers', badge: 'Hot', isActive: true },
        { id: '10', label: 'Offers', path: '/offers', highlight: true, isActive: true },
      ];

  const activeNavLinks = rawMenuLinks.filter((l) => l.isActive !== false);

  const handleNav = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = currentPath === '/' || currentPath === '';

  // Mobile App screen title calculation
  const getMobileTitle = (path: string): string => {
    const [pathOnly] = path.split('?');
    if (pathOnly.startsWith('/product/')) return 'Product Details';
    if (pathOnly.startsWith('/category/')) {
      const slug = pathOnly.replace('/category/', '');
      const cat = categories.find((c) => c.slug === slug);
      return cat ? cat.name : 'Category';
    }
    if (pathOnly === '/shop') return 'All Furnishings';
    if (pathOnly === '/cart') return 'Shopping Bag';
    if (pathOnly === '/checkout') return 'Checkout';
    if (pathOnly.startsWith('/order-success')) return 'Order Confirmed';
    if (pathOnly.startsWith('/track-order')) return 'Track Parcel';
    if (pathOnly === '/wishlist') return 'Saved Wishlist';
    if (pathOnly.startsWith('/account')) return 'My Account';
    if (pathOnly === '/new-arrivals') return 'New Arrivals';
    if (pathOnly === '/best-sellers') return 'Best Sellers';
    if (pathOnly === '/offers') return 'Deals & Offers';
    if (pathOnly === '/faq') return 'Help & FAQ';
    if (pathOnly === '/about') return 'About Us';
    if (pathOnly === '/contact') return 'Contact Us';
    if (pathOnly === '/shipping-policy') return 'Shipping Policy';
    if (pathOnly === '/returns') return 'Return Policy';
    if (pathOnly === '/privacy') return 'Privacy Policy';
    if (pathOnly === '/terms') return 'Terms of Service';
    return settings.storeName || 'Mansha Texo';
  };

  return (
    <>
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip bg-white/95 backdrop-blur-md transition-shadow duration-300">
      {/* Top Announcement Bar (Shown on desktop & home screen) */}
      <div className={isHome ? 'block' : 'hidden lg:block'}>
        <AnnouncementBar onNavigate={handleNav} />
      </div>

      {/* MOBILE APP SUBPAGE HEADER (When not on Home) */}
      {!isHome && (
        <div className="lg:hidden flex items-center justify-between px-2.5 py-2.5 bg-white border-b border-gray-100 shadow-xs w-full max-w-full min-w-0">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            <button
              onClick={() => {
                if (window.history.length > 1) {
                  window.history.back();
                } else {
                  handleNav('/');
                }
              }}
              className="p-1.5 -ml-1 text-gray-700 hover:text-[#257335] active:scale-90 rounded-full transition-transform cursor-pointer flex-shrink-0"
              aria-label="Go Back"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </button>
            <h1 className="text-sm font-bold text-gray-900 truncate max-w-[180px] sm:max-w-[240px]">
              {getMobileTitle(currentPath)}
            </h1>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 text-gray-700 hover:text-[#257335] rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => handleNav('/wishlist')}
              className="relative p-1.5 text-gray-700 hover:text-[#E87244] rounded-full hover:bg-orange-50 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#E87244] text-white text-[8px] font-black rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-1.5 text-[#257335] hover:text-[#1E5C2B] rounded-full hover:bg-emerald-50 transition-colors cursor-pointer"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#257335] text-white text-[8px] font-black rounded-full flex items-center justify-center shadow-xs animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* MAIN HEADER CONTAINER (Desktop always, Mobile on Home) */}
      <div
        className={`border-b border-gray-100 transition-all duration-200 w-full max-w-full ${
          !isHome ? 'hidden lg:block' : ''
        } ${isScrolled ? 'shadow-xs py-2 sm:py-2.5' : 'py-2 sm:py-3.5'}`}
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 sm:gap-4 w-full min-w-0">
          {/* Left: Mobile Hamburger & Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 text-gray-700 hover:text-[#257335] rounded-lg transition-colors cursor-pointer flex-shrink-0"
              aria-label="Open mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>

            {/* Official Brand Logo */}
            <button
              onClick={() => handleNav('/')}
              className="flex items-center gap-2 cursor-pointer focus:outline-none min-w-0"
              aria-label="Mansha Texo Home"
            >
              <Logo size="sm" className="sm:hidden" />
              <Logo size="md" className="hidden sm:inline-flex" />
            </button>
          </div>

          {/* Desktop Search Bar Trigger */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full flex items-center justify-between px-4 py-2 bg-gray-50 hover:bg-gray-100/80 border border-gray-200/80 rounded-full text-sm text-gray-400 hover:text-gray-600 transition-all shadow-inner cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-gray-400 group-hover:text-[#257335] transition-colors" />
                <span className="text-gray-500 font-normal">Search bath mats, rugs, carpets...</span>
              </div>
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold text-gray-400 bg-white border border-gray-200 rounded">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Action Icons (Track, Admin link, Account, Wishlist, Cart) */}
          <div className="flex items-center gap-1 sm:gap-2.5 flex-shrink-0">
            {/* Quick Track Order icon link */}
            <button
              onClick={() => handleNav('/track-order')}
              title="Track Your Order"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-[#257335] hover:bg-emerald-50/60 rounded-full transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4 text-[#257335]" />
              <span className="hidden xl:inline">Track Order</span>
            </button>

            {/* Admin Dashboard Quick Link */}
            <button
              onClick={() => handleNav('/admin')}
              className={`flex items-center gap-1 px-2 py-1.5 sm:px-2.5 sm:py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                currentPath.startsWith('/admin')
                  ? 'bg-[#257335] text-white shadow-sm'
                  : 'bg-emerald-50 text-[#257335] hover:bg-[#257335] hover:text-white border border-emerald-200'
              }`}
              title="Open Store Admin Dashboard"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => handleNav('/wishlist')}
              className="relative p-1.5 sm:p-2 text-gray-700 hover:text-[#E87244] rounded-full hover:bg-orange-50 transition-colors cursor-pointer"
              aria-label="View Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#E87244] text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center animate-scaleIn shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 text-white bg-[#257335] hover:bg-[#1E5C2B] rounded-full shadow-sm transition-all cursor-pointer"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline text-xs font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 sm:w-5 sm:h-5 bg-[#E87244] text-white text-[10px] sm:text-xs font-bold rounded-full flex items-center justify-center shadow-inner">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Dropdown (Desktop only - mobile users access via bottom nav Profile tab or drawer) */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-1.5 sm:p-2 text-gray-700 hover:text-[#257335] rounded-full hover:bg-gray-100 transition-colors cursor-pointer flex items-center gap-1.5"
                aria-label="User Account"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-[#257335]/30"
                  />
                ) : (
                  <User className="w-5 h-5" />
                )}
                <ChevronDown className="w-3 h-3 text-gray-400 hidden sm:block" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                  {user ? (
                    <>
                      <div className="px-4 py-2.5 border-b border-gray-100 flex items-center gap-2.5">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-9 h-9 rounded-full object-cover ring-2 ring-[#257335]"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#257335] font-bold flex items-center justify-center text-sm">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="overflow-hidden">
                          <div className="flex items-center gap-1">
                            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                            {user.provider === 'google' && (
                              <span className="px-1.5 py-0.2 bg-blue-50 text-blue-700 text-[9px] font-bold rounded">Google</span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleNav('/account')}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#257335] flex items-center gap-2 cursor-pointer"
                      >
                        <User className="w-4 h-4" /> My Profile
                      </button>
                      <button
                        onClick={() => handleNav('/account?tab=orders')}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#257335] flex items-center gap-2 cursor-pointer"
                      >
                        <PackageCheck className="w-4 h-4" /> My Orders
                      </button>
                      <button
                        onClick={() => handleNav('/track-order')}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#257335] flex items-center gap-2 cursor-pointer"
                      >
                        <Truck className="w-4 h-4" /> Track Order
                      </button>
                      <button
                        onClick={() => handleNav('/admin')}
                        className="w-full text-left px-4 py-2 text-sm text-emerald-800 font-medium hover:bg-emerald-100/60 flex items-center gap-2 border-t border-gray-50 mt-1 cursor-pointer"
                      >
                        <Shield className="w-4 h-4 text-[#257335]" /> Admin Dashboard
                      </button>
                      <button
                        onClick={() => handleNav('/account')}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-gray-100 mt-1 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-2">
                        <p className="text-sm font-semibold text-gray-900">Welcome to {settings.storeName}</p>
                        <p className="text-xs text-gray-500">Sign in for saved orders & wishlist</p>
                      </div>
                      <div className="px-3 py-1.5">
                        <button
                          onClick={() => handleNav('/account')}
                          className="w-full py-2 bg-[#257335] hover:bg-[#1E5C2B] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors text-center cursor-pointer"
                        >
                          Sign In / Register
                        </button>
                      </div>
                      <button
                        onClick={() => handleNav('/admin')}
                        className="w-full text-left px-4 py-2 text-xs text-gray-600 hover:bg-emerald-50 hover:text-[#257335] flex items-center gap-2 border-t border-gray-100 mt-1 cursor-pointer"
                      >
                        <Shield className="w-3.5 h-3.5" /> Admin Portal
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE APP IN-HEADER SEARCH BAR (Only on mobile home view) */}
        {isHome && (
          <div className="lg:hidden px-2.5 sm:px-3 pt-2 pb-0.5 w-full max-w-full">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full flex items-center justify-between px-3 py-2 bg-gray-100/80 active:bg-gray-200/80 border border-gray-200/80 rounded-2xl text-xs text-gray-500 shadow-inner transition-colors cursor-pointer gap-2"
              aria-label="Search items"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Search className="w-4 h-4 text-[#257335] flex-shrink-0" />
                <span className="text-gray-500 font-normal truncate text-[11px] sm:text-xs">Search bath mats, rugs, carpets...</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md flex-shrink-0">
                Search
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Desktop Secondary Category Navigation Bar */}
      <nav className="hidden lg:block bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-between gap-1 py-2 overflow-x-auto no-scrollbar text-xs font-medium uppercase tracking-wider text-gray-700">
            {activeNavLinks.map((link) => {
              const isActive =
                currentPath === link.path ||
                (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <li key={link.id || link.path}>
                  <button
                    onClick={() => handleNav(link.path)}
                    className={`px-3 py-1.5 rounded-md transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'text-[#257335] font-bold bg-emerald-50/70 border-b-2 border-[#257335]'
                        : link.highlight
                        ? 'text-[#E87244] font-bold hover:bg-orange-50'
                        : 'hover:text-[#257335] hover:bg-gray-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase rounded bg-[#E87244] text-white">
                        {link.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>

      {/* Mobile Drawer Menu (Sidebar) - rendered outside header so backdrop-blur doesn't clip fixed inset-0 */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs animate-fadeIn"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Content panel */}
          <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain z-10 animate-slideRight">
            <div>
              {/* Drawer User Card */}
              <div className="p-4 bg-gradient-to-r from-[#18241F] to-[#257335] text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white/50"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-white/20 text-white font-bold flex items-center justify-center">
                      {user ? user.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-white">
                      {user ? `Hello, ${user.name}` : 'Welcome, Guest!'}
                    </p>
                    <p className="text-[11px] text-emerald-200">
                      {user ? user.email : 'Sign in to track orders'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-white/80 hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Actions Bar */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 border-b border-gray-100 text-xs">
                <button
                  onClick={() => handleNav('/track-order')}
                  className="p-2.5 bg-white rounded-xl border border-gray-200 flex items-center gap-2 font-bold text-gray-800 shadow-xs cursor-pointer"
                >
                  <Truck className="w-4 h-4 text-[#257335]" />
                  <span>Track Parcel</span>
                </button>
                <button
                  onClick={() => handleNav('/wishlist')}
                  className="p-2.5 bg-white rounded-xl border border-gray-200 flex items-center gap-2 font-bold text-gray-800 shadow-xs cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[#E87244]" />
                  <span>Wishlist ({wishlist.length})</span>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-4">
                <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-2">
                  Shop Categories
                </p>
                <div className="space-y-1">
                  {activeNavLinks.map((link) => (
                    <button
                      key={link.id || link.path}
                      onClick={() => handleNav(link.path)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left cursor-pointer ${
                        currentPath === link.path
                          ? 'bg-emerald-50 text-[#257335] font-bold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-[#E87244] text-white">
                          {link.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Support & Admin */}
              <div className="p-4 border-t border-gray-100">
                <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-2">
                  Customer Support
                </p>
                <div className="space-y-1 text-sm">
                  <button
                    onClick={() => handleNav('/faq')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-left cursor-pointer"
                  >
                    Help & FAQs
                  </button>
                  <button
                    onClick={() => handleNav('/contact')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-left cursor-pointer"
                  >
                    Contact Us
                  </button>
                  <button
                    onClick={() => handleNav('/shipping-policy')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-left cursor-pointer"
                  >
                    Shipping & Delivery
                  </button>
                  <button
                    onClick={() => handleNav('/returns')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-left cursor-pointer"
                  >
                    Return & Refund Policy
                  </button>
                  <button
                    onClick={() => handleNav('/admin')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-emerald-800 bg-emerald-50 rounded-xl text-left font-bold cursor-pointer mt-2"
                  >
                    <Shield className="w-4 h-4 text-[#257335]" /> Store Admin Portal
                  </button>
                </div>
              </div>
            </div>

            {/* Footer in Drawer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500">
              <p className="font-semibold text-gray-800">{settings.storeName}</p>
              <p className="mt-0.5">{settings.cityState || settings.address}</p>
              <p className="mt-0.5 font-medium text-[#257335]">{settings.email}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
