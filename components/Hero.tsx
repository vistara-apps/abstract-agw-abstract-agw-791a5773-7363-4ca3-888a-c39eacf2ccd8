'use client';

import { useConnect } from 'wagmi';
import { ChartBarIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AI-Powered BTC Signals for
            <span className="text-green-500"> Optimal Trading</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Make informed trading decisions with advanced AI models analyzing macroeconomic data, 
            on-chain metrics, and market sentiment to deliver actionable buy/sell signals.
          </p>
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
          >
            Get Started with Abstract Wallet
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI Predictions</h3>
            <p className="text-gray-400">
              Advanced LSTM and Transformer models analyze market data to forecast BTC price movements
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <BoltIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real-Time Signals</h3>
            <p className="text-gray-400">
              Receive instant buy/sell alerts with confidence scores and actionable insights
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Proven Performance</h3>
            <p className="text-gray-400">
              Transparent backtesting results and historical performance metrics you can trust
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
