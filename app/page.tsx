'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { SignalDashboard } from '@/components/SignalDashboard';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        {!isConnected ? (
          <>
            <Hero />
            <Features />
          </>
        ) : (
          <SignalDashboard />
        )}
      </main>
      <Footer />
    </div>
  );
}
