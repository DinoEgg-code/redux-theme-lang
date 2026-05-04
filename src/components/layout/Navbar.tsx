'use client';
import { useSettings } from '@/hooks/useSettings';
import Link from 'next/link';

export default function Navbar() {
  const { theme, lang, handleToggleTheme, handleSetLanguage } = useSettings();

  return (
    <nav
      style={{
        padding: '1rem',
        borderBottom: '1px solid #ccc',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}
    >
      <button onClick={handleToggleTheme}>모드: {theme}</button>
      <button
        onClick={() => handleSetLanguage('ko')}
        style={{ fontWeight: lang === 'ko' ? 'bold' : 'normal' }}
      >
        KO
      </button>
      <button
        onClick={() => handleSetLanguage('en')}
        style={{ fontWeight: lang === 'en' ? 'bold' : 'normal' }}
      >
        EN
      </button>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '15px' }}>
        <Link href="/">홈</Link>
        <Link href="/about">소개</Link>
      </div>
    </nav>
  );
}
