'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SubscriptionPlans } from '@/components/SubscriptionPlans';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SubscriptionPage() {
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
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-400">
            Select the subscription tier that fits your trading needs
          </p>
        </div>
        <SubscriptionPlans />
      </main>
      <Footer />
    </div>
  );
}
