"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { setLanguage } from '@/lib/store/appSlice';
import { SupportedLanguage } from '@/lib/i18n/translations';
import { useTranslation } from '@/lib/hooks/useTranslation';

interface NavbarProps {
  onLanguageChange?: (language: SupportedLanguage) => void;
}

export function Navbar({ onLanguageChange }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { digitalId, currentLanguage } = useAppSelector((state) => state.app);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const handleLanguageChange = (language: SupportedLanguage) => {
    dispatch(setLanguage(language));
    onLanguageChange?.(language);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Main navigation items (always visible)
  const mainNavItems = [
    { name: t('home'), href: '/', icon: '🏠' },
    { name: t('services'), href: '/services', icon: '⚡' },
    { name: t('emergency'), href: '/emergency', icon: '🚨' },
  ];

  // Platform dropdown items
  const platformItems = [
    { name: t('dashboard'), href: '/dashboard', icon: '📊' },
    { name: t('kyc_verification'), href: '/kyc', icon: '🆔' },
  ];

  // Admin dropdown items
  const adminItems = [
    { name: t('authority_panel'), href: '/authority', icon: '🛡️' },
    { name: t('incident_vault'), href: '/incident-vault', icon: '🗃️' },
  ];

  // Info dropdown items
  const infoItems = [
    { name: t('about'), href: '/about', icon: '🌐' },
    { name: t('contact'), href: '/contact', icon: '💬' },
  ];

  return (
    <>
      {/* Floating Navigation */}
      <nav className={`neural-nav transition-all duration-500 ${
        scrolled 
          ? 'backdrop-blur-2xl bg-black/40 shadow-2xl' 
          : 'backdrop-blur-xl bg-black/20'
      }`}>
        <div className="max-w-7xl mx-auto px-3 lg:px-4">
          <div className="flex justify-between items-center h-16 min-w-0">
            {/* Logo with Neural Glow */}
            <Link href="/" className="flex items-center space-x-2 group flex-shrink-0">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <span className="text-white font-bold text-sm">ST</span>
                </div>
                <div className="absolute inset-0 w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300 -z-10"></div>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold neural-heading">
                  {t('smart_tourist_platform').split(' ').slice(0, 2).join(' ')}
                </span>
                <div className="text-xs text-purple-400 font-medium hidden xl:block">
                  {t('neural_network')}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-0.5 flex-1 justify-center max-w-xl mx-2">
              {/* Main Navigation Items */}
              {mainNavItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="neural-nav-item group relative px-2 py-1"
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-sm group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </span>
                    <span className="text-xs">{item.name}</span>
                  </div>
                </Link>
              ))}

              {/* Platform Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="neural-nav-item group relative flex items-center space-x-1 px-2 py-1">
                    <span className="text-sm group-hover:scale-110 transition-transform duration-300">
                      🚀
                    </span>
                    <span className="text-xs">{t('platform')}</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-black/90 backdrop-blur-xl border border-white/20">
                  {platformItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="flex items-center space-x-2 p-2 text-white hover:bg-white/10 rounded-lg cursor-pointer">
                        <span className="text-sm">{item.icon}</span>
                        <span className="text-xs">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Admin Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="neural-nav-item group relative flex items-center space-x-1 px-2 py-1">
                    <span className="text-sm group-hover:scale-110 transition-transform duration-300">
                      🛡️
                    </span>
                    <span className="text-xs">{t('admin')}</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-black/90 backdrop-blur-xl border border-white/20">
                  {adminItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="flex items-center space-x-2 p-2 text-white hover:bg-white/10 rounded-lg cursor-pointer">
                        <span className="text-sm">{item.icon}</span>
                        <span className="text-xs">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Info Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="neural-nav-item group relative flex items-center space-x-1 px-2 py-1">
                    <span className="text-sm group-hover:scale-110 transition-transform duration-300">
                      ℹ️
                    </span>
                    <span className="text-xs">{t('info')}</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-black/90 backdrop-blur-xl border border-white/20">
                  {infoItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="flex items-center space-x-2 p-2 text-white hover:bg-white/10 rounded-lg cursor-pointer">
                        <span className="text-sm">{item.icon}</span>
                        <span className="text-xs">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center justify-center space-x-1 flex-shrink-0">
              {/* Language Selector - More compact */}
              <div className="hidden xl:block scale-75">
                <LanguageSelector
                  currentLanguage={currentLanguage}
                  onLanguageChange={handleLanguageChange}
                />
              </div>

              {/* User Status with Neural Glow */}
              {digitalId && (
                <div className="hidden lg:flex items-center space-x-1 bg-white/10 backdrop-blur-lg rounded-lg px-1.5 py-0.5 border border-white/20">
                  <div className="relative">
                    <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                    </div>
                    <div className="absolute inset-0 w-4 h-4 bg-emerald-500 rounded-full blur opacity-50 animate-pulse"></div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-white">
                      {digitalId.touristInfo.firstName}
                    </div>
                  </div>
                </div>
              )}

              {/* Emergency Button with Pulsing Effect */}
              <Button className="relative bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold px-1.5 py-0.5 rounded-lg transition-all duration-300 transform hover:scale-105">
                <span className="relative z-10 flex items-center">
                  <span className="text-xs animate-pulse">🚨</span>
                  <span className="hidden 2xl:inline text-xs ml-1">SOS</span>
                </span>
                <div className="absolute inset-0 bg-red-500 rounded-lg blur opacity-0 hover:opacity-50 transition-opacity duration-300 animate-pulse"></div>
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                className="xl:hidden p-0.5 text-white hover:bg-white/10 rounded-lg transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <div className="w-4 h-4 relative">
                  {!isMobileMenuOpen ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 right-0 z-40">
            <div className="bg-black/95 backdrop-blur-2xl border-t border-white/10 shadow-2xl">
              <div className="px-6 py-6 space-y-6">
                {/* Main Navigation */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold px-4">{t('home')}</h3>
                  {mainNavItems.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 p-4 text-white hover:bg-white/10 rounded-2xl transition-all duration-300 transform hover:scale-105"
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Platform Features */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold px-4">{t('platform')}</h3>
                  {platformItems.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 p-4 text-white hover:bg-white/10 rounded-2xl transition-all duration-300 transform hover:scale-105"
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ animationDelay: `${(mainNavItems.length + index) * 100}ms` }}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Admin Features */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold px-4">{t('admin')}</h3>
                  {adminItems.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 p-4 text-white hover:bg-white/10 rounded-2xl transition-all duration-300 transform hover:scale-105"
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ animationDelay: `${(mainNavItems.length + platformItems.length + index) * 100}ms` }}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Information */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider text-gray-400 font-semibold px-4">{t('info')}</h3>
                  {infoItems.map((item, index) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-3 p-4 text-white hover:bg-white/10 rounded-2xl transition-all duration-300 transform hover:scale-105"
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ animationDelay: `${(mainNavItems.length + platformItems.length + adminItems.length + index) * 100}ms` }}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>
                
                {/* Mobile Language Selector */}
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <LanguageSelector
                    currentLanguage={currentLanguage}
                    onLanguageChange={handleLanguageChange}
                  />
                </div>

                {/* Mobile User Info */}
                {digitalId && (
                  <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                      <div className="w-5 h-5 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <div className="text-white font-medium">
                        {digitalId.touristInfo.firstName}
                      </div>
                      <div className="text-emerald-400 text-sm">
                        {t('neural_network_active')}
                      </div>
                    </div>
                  </div>
                )}

                {/* Mobile CTA */}
                {!digitalId && (
                  <Link href="/kyc" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full neural-btn-primary text-center justify-center">
                      <span className="mr-2">🚀</span>
                      Launch Neural Hub
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}