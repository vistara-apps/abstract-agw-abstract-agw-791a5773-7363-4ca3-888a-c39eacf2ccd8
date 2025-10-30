'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SettingsForm } from '@/components/SettingsForm';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SettingsPage() {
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
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Signal Preferences
          </h1>
          <p className="text-xl text-gray-400">
            Customize your signal alerts and notification settings
          </p>
        </div>
        <SettingsForm />
      </main>
      <Footer />
    </div>
  );
}
