import { useAppSelector } from '@/lib/store/hooks';
import { getTranslation, TranslationKey } from '@/lib/i18n/translations';

export function useTranslation() {
  const currentLanguage = useAppSelector((state) => state.app.currentLanguage);

  const t = (key: TranslationKey): string => {
    return getTranslation(key, currentLanguage);
  };

  return { t, currentLanguage };
}