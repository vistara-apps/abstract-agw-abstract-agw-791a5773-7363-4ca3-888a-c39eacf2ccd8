'use client';

import { CheckCircleIcon } from '@heroicons/react/24/solid';

const features = [
  {
    title: 'Multi-Factor Analysis',
    description: 'Combines technical indicators, on-chain data, and macroeconomic factors',
  },
  {
    title: 'Customizable Alerts',
    description: 'Set your risk tolerance and receive personalized signal notifications',
  },
  {
    title: 'Historical Backtesting',
    description: 'View detailed performance metrics and win rates from past signals',
  },
  {
    title: 'Gasless Transactions',
    description: 'Powered by Abstract&apos;s account abstraction for seamless subscriptions',
  },
  {
    title: 'Social Login',
    description: 'Connect with email, passkeys, or social accounts via Abstract Global Wallet',
  },
  {
    title: 'Real-Time Updates',
    description: 'Get instant notifications when new signals are generated',
  },
];

export function Features() {
  return (
    <div className="bg-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Trade Smarter
          </h2>
          <p className="text-xl text-gray-400">
            Built on Abstract L2 for scalability and seamless user experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
