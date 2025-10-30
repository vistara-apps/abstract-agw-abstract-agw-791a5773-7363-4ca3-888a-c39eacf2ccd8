'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import Link from 'next/link';
import { WalletIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-white text-xl font-bold">SignalSage AI</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {isConnected && (
              <>
                <Link href="/" className="text-gray-300 hover:text-white">
                  Dashboard
                </Link>
                <Link href="/subscription" className="text-gray-300 hover:text-white">
                  Subscription
                </Link>
                <Link href="/performance" className="text-gray-300 hover:text-white">
                  Performance
                </Link>
                <Link href="/settings" className="text-gray-300 hover:text-white">
                  <Cog6ToothIcon className="w-5 h-5" />
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="flex items-center space-x-2 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                <WalletIcon className="w-5 h-5" />
                <span>Connect Wallet</span>
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="hidden sm:block bg-gray-700 px-4 py-2 rounded-lg">
                  <p className="text-gray-400 text-sm">Connected</p>
                  <p className="text-white text-sm font-mono">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
