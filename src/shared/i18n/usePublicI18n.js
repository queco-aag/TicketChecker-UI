import { useContext } from 'react';
import { PublicI18nContext } from './PublicI18nContext';

export const usePublicI18n = () => {
  const context = useContext(PublicI18nContext);
  if (!context) {
    throw new Error('usePublicI18n must be used within PublicI18nProvider');
  }
  return context;
};
