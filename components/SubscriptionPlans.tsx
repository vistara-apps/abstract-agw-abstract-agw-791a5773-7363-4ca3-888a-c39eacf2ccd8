'use client';

import { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';

interface Plan {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Free Trial',
    price: '$0',
    period: '7 days',
    features: [
      '5 signals per week',
      'Basic performance metrics',
      'Email notifications',
      'Community support',
    ],
  },
  {
    name: 'Basic',
    price: '$29',
    period: 'per month',
    features: [
      'Unlimited signals',
      'Full performance dashboard',
      'Real-time notifications',
      'Email & in-app alerts',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$79',
    period: 'per month',
    features: [
      'Everything in Basic',
      'Advanced AI models',
      'Custom signal parameters',
      'API access',
      'Dedicated support',
      'Early access to features',
    ],
  },
];

export function SubscriptionPlans() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async (planName: string) => {
    setSelectedPlan(planName);
    setIsProcessing(true);

    // Simulate transaction processing
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Subscription to ${planName} plan initiated! In production, this would trigger a gasless transaction via Abstract AGW.`);
    }, 2000);
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`bg-gray-800 rounded-lg p-8 border-2 ${
            plan.popular
              ? 'border-green-500'
              : 'border-gray-700'
          } relative`}
        >
          {plan.popular && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>
          )}

          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              <span className="text-gray-400 ml-2">/ {plan.period}</span>
            </div>
          </div>

          <ul className="space-y-4 mb-8">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-3">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleSubscribe(plan.name)}
            disabled={isProcessing && selectedPlan === plan.name}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              plan.popular
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing && selectedPlan === plan.name
              ? 'Processing...'
              : 'Subscribe Now'}
          </button>
        </div>
      ))}
    </div>
  );
}
