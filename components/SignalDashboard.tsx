'use client';

import { useState } from 'react';
import { SignalCard } from './SignalCard';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

interface Signal {
  id: string;
  direction: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  predictedPrice: number;
  timestamp: string;
  currentPrice: number;
}

const mockSignals: Signal[] = [
  {
    id: '1',
    direction: 'BUY',
    confidence: 87,
    predictedPrice: 48500,
    timestamp: new Date().toISOString(),
    currentPrice: 47200,
  },
  {
    id: '2',
    direction: 'SELL',
    confidence: 72,
    predictedPrice: 46800,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    currentPrice: 47200,
  },
  {
    id: '3',
    direction: 'BUY',
    confidence: 91,
    predictedPrice: 49200,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    currentPrice: 47200,
  },
];

export function SignalDashboard() {
  const [signals] = useState<Signal[]>(mockSignals);
  const [filter, setFilter] = useState<'ALL' | 'BUY' | 'SELL'>('ALL');

  const filteredSignals = signals.filter(
    (signal) => filter === 'ALL' || signal.direction === filter
  );

  const buySignals = signals.filter((s) => s.direction === 'BUY').length;
  const sellSignals = signals.filter((s) => s.direction === 'SELL').length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Signal Dashboard</h1>
        <p className="text-gray-400">
          AI-generated trading signals for Bitcoin
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Total Signals</p>
              <p className="text-3xl font-bold text-white">{signals.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <ArrowTrendingUpIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Buy Signals</p>
              <p className="text-3xl font-bold text-green-500">{buySignals}</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <ArrowTrendingUpIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Sell Signals</p>
              <p className="text-3xl font-bold text-red-500">{sellSignals}</p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <ArrowTrendingDownIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recent Signals</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'ALL'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('BUY')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'BUY'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setFilter('SELL')}
              className={`px-4 py-2 rounded-lg ${
                filter === 'SELL'
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Sell
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredSignals.map((signal) => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>
      </div>
    </div>
  );
}
