import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Locale = 'zh_hans' | 'zh_hant' | 'en';

export const LANGUAGE_OPTIONS: { value: Locale; flag: string; nameKey: string }[] = [
    { value: 'en', flag: '🇺🇸', nameKey: 'settings.language.en' },
    { value: 'zh_hans', flag: '🇨🇳', nameKey: 'settings.language.zh_hans' },
    { value: 'zh_hant', flag: '🇭🇰', nameKey: 'settings.language.zh_hant' },
];

interface SettingState {
    locale: Locale;
    setLocale: (locale: Locale) => void;
}

export const useSettingStore = create<SettingState>()(
    persist(
        (set) => ({
            locale: 'zh_hans',
            setLocale: (locale) => set({ locale }),
        }),
        {
            name: 'octopus-settings',
        }
    )
);

