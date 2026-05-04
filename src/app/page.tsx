'use client';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function Home() {
  const { lang } = useSelector((state: RootState) => state.settings);

  return (
    <main>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        {lang === 'ko' ? '환영합니다!' : 'Welcome!'}
      </h1>
      <p>
        {lang === 'ko'
          ? '전역 상태 관리 대시보드 메인 페이지입니다.'
          : 'This is the main page of the global state management dashboard.'}
      </p>
    </main>
  );
}
