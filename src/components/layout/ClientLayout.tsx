"use client";

import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAppDispatch } from '@/lib/store/hooks';
import { setLanguage } from '@/lib/store/appSlice';
import { SupportedLanguage } from '@/lib/i18n/translations';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  const handleLanguageChange = (language: SupportedLanguage) => {
    dispatch(setLanguage(language));
  };

  return (
    <>
      <Navbar onLanguageChange={handleLanguageChange} />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <LayoutContent>{children}</LayoutContent>
    </Provider>
  );
}