'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

interface SignalCardProps {
  signal: {
    id: string;
    direction: 'BUY' | 'SELL' | 'HOLD';
    confidence: number;
    predictedPrice: number;
    timestamp: string;
    currentPrice: number;
  };
}

export function SignalCard({ signal }: SignalCardProps) {
  const isBuy = signal.direction === 'BUY';
  const priceChange = ((signal.predictedPrice - signal.currentPrice) / signal.currentPrice) * 100;

  return (
    <div className="bg-gray-700 p-6 rounded-lg border border-gray-600 hover:border-gray-500 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              isBuy ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {isBuy ? (
              <ArrowUpIcon className="w-6 h-6 text-white" />
            ) : (
              <ArrowDownIcon className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <h3
              className={`text-xl font-bold ${
                isBuy ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {signal.direction}
            </h3>
            <p className="text-gray-400 text-sm">
              {new Date(signal.timestamp).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-gray-400 text-sm mb-1">Confidence</p>
          <p className="text-2xl font-bold text-white">{signal.confidence}%</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-600">
        <div>
          <p className="text-gray-400 text-sm mb-1">Current Price</p>
          <p className="text-white font-semibold">
            ${signal.currentPrice.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-gray-400 text-sm mb-1">Predicted Price</p>
          <p className="text-white font-semibold">
            ${signal.predictedPrice.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-gray-400 text-sm mb-1">Expected Change</p>
          <p
            className={`font-semibold ${
              priceChange > 0 ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {priceChange > 0 ? '+' : ''}
            {priceChange.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
}
