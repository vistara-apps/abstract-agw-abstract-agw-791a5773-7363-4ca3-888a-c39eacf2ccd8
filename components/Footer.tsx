'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="text-white font-bold">SignalSage AI</span>
            </div>
            <p className="text-gray-400 text-sm">
              AI-powered BTC trading signals built on Abstract L2
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/subscription" className="text-gray-400 hover:text-white text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/performance" className="text-gray-400 hover:text-white text-sm">
                  Performance
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://docs.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Abstract Docs
                </a>
              </li>
              <li>
                <a
                  href="https://explorer.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Block Explorer
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Network</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                Chain ID: <span className="text-white">11124</span>
              </li>
              <li className="text-gray-400">
                Network: <span className="text-white">Abstract Testnet</span>
              </li>
              <li className="text-gray-400">
                Wallet: <span className="text-white">AGW</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 SignalSage AI. Built on Abstract Global Wallet.
          </p>
        </div>
      </div>
    </footer>
  );
}
