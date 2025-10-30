# SignalSage AI - AI-Powered BTC Trading Signals

A production-ready Next.js dApp built on Abstract L2 with Abstract Global Wallet (AGW) integration.

## Features

- **AI-Powered Predictions**: Advanced LSTM and Transformer models for BTC price forecasting
- **Real-Time Signals**: Instant buy/sell alerts with confidence scores
- **Performance Tracking**: Transparent backtesting results and historical metrics
- **Customizable Alerts**: Personalized signal preferences and notification settings
- **Abstract Global Wallet**: Seamless authentication with social login, email, and passkeys
- **Gasless Transactions**: Native account abstraction for subscription payments
- **Scalable Architecture**: Built to handle 100M+ users

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **State Management**: Wagmi v2 + Viem v2
- **Data Fetching**: TanStack React Query
- **Styling**: Tailwind CSS (standard classes only)
- **Charts**: Recharts
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Abstract Global Wallet account (created on first connection)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for authentication and transactions:

- **Chain**: Abstract Testnet (Chain ID: 11124)
- **RPC**: https://api.abs.xyz/v1
- **Explorer**: https://explorer.abs.xyz
- **Login Methods**: Email, passkeys, social accounts (Google, Apple, etc.)
- **Account Abstraction**: Gasless transactions via smart contract wallet

### Key Components

- `AbstractWalletProvider`: Main provider wrapping the app
- `useAccount`: Get connected wallet address and status
- `useConnect`: Connect to Abstract Global Wallet
- `useDisconnect`: Disconnect wallet
- `useWriteContract`: Interact with smart contracts
- `useSendTransaction`: Send native transactions

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page with dashboard
│   ├── subscription/       # Subscription plans page
│   ├── performance/        # Performance metrics page
│   ├── settings/           # User preferences page
│   ├── providers.tsx       # AGW and React Query providers
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation and wallet connection
│   ├── Hero.tsx            # Landing page hero section
│   ├── Features.tsx        # Feature highlights
│   ├── SignalDashboard.tsx # Main signal dashboard
│   ├── SignalCard.tsx      # Individual signal display
│   ├── SubscriptionPlans.tsx # Pricing tiers
│   ├── PerformanceMetrics.tsx # Charts and metrics
│   ├── SettingsForm.tsx    # User preferences form
│   └── Footer.tsx          # Footer component
└── public/                 # Static assets
```

## Scaling Considerations

Built to scale to 100M+ users with:

- **Efficient State Management**: React Query for caching and deduplication
- **Code Splitting**: Dynamic imports for optimal bundle size
- **Error Boundaries**: Graceful error handling
- **SEO Optimization**: Next.js metadata and server components
- **CDN-Ready**: Static asset optimization
- **Abstract L2**: High throughput blockchain infrastructure

## Environment Variables

No environment variables required for testnet deployment. For production:

```env
NEXT_PUBLIC_ABSTRACT_CHAIN_ID=11124
NEXT_PUBLIC_ABSTRACT_RPC_URL=https://api.abs.xyz/v1
```

## Deployment

Deploy to Vercel, Netlify, or any Next.js-compatible platform:

```bash
npm run build
npm start
```

## License

MIT License - see LICENSE file for details

## Support

- Abstract Docs: https://docs.abs.xyz
- Abstract Global Wallet: https://docs.abs.xyz/abstract-global-wallet
- Block Explorer: https://explorer.abs.xyz
