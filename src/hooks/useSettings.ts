import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { toggleTheme, setLanguage } from '@/store/settingsSlice';
import { UserSettings } from '@/types/settings';

export const useSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme, lang } = useSelector((state: RootState) => state.settings);

  return {
    theme,
    lang,
    handleToggleTheme: () => dispatch(toggleTheme()),
    handleSetLanguage: (newLang: UserSettings['lang']) => dispatch(setLanguage(newLang)),
  };
};
