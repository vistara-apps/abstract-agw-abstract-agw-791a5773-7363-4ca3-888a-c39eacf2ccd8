'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function PerformancePage() {
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, router]);

  if (!isConnected) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Performance &amp; Backtesting
          </h1>
          <p className="text-xl text-gray-400">
            Historical signal performance and model accuracy metrics
          </p>
        </div>
        <PerformanceMetrics />
      </main>
      <Footer />
    </div>
  );
}
