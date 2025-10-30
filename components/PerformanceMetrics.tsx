'use client';

import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const performanceData = [
  { month: 'Jan', winRate: 68, profit: 12.5 },
  { month: 'Feb', winRate: 72, profit: 15.2 },
  { month: 'Mar', winRate: 65, profit: 10.8 },
  { month: 'Apr', winRate: 78, profit: 18.4 },
  { month: 'May', winRate: 71, profit: 14.6 },
  { month: 'Jun', winRate: 75, profit: 16.9 },
];

const backtestMetrics = [
  { label: 'Total Signals', value: '1,247' },
  { label: 'Win Rate', value: '72.3%' },
  { label: 'Average Profit', value: '+14.7%' },
  { label: 'Max Drawdown', value: '-8.2%' },
  { label: 'Sharpe Ratio', value: '2.14' },
  { label: 'Total Return', value: '+183.4%' },
];

export function PerformanceMetrics() {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6">
        {backtestMetrics.map((metric, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-lg border border-gray-700"
          >
            <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
            <p className="text-3xl font-bold text-white">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            Historical Performance
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setChartType('line')}
              className={`px-4 py-2 rounded-lg ${
                chartType === 'line'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Line Chart
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-4 py-2 rounded-lg ${
                chartType === 'bar'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Bar Chart
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          {chartType === 'line' ? (
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="winRate"
                stroke="#10B981"
                strokeWidth={2}
                name="Win Rate (%)"
              />
              <Line
                type="monotone"
                dataKey="profit"
                stroke="#3B82F6"
                strokeWidth={2}
                name="Profit (%)"
              />
            </LineChart>
          ) : (
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="winRate" fill="#10B981" name="Win Rate (%)" />
              <Bar dataKey="profit" fill="#3B82F6" name="Profit (%)" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">
          Backtesting Methodology
        </h2>
        <div className="space-y-4 text-gray-300">
          <p>
            Our AI models are rigorously backtested using historical Bitcoin price data 
            from 2020-2024, incorporating over 50,000 data points.
          </p>
          <p>
            The backtesting engine simulates real trading conditions, including:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Transaction fees and slippage</li>
            <li>Market volatility adjustments</li>
            <li>Risk management protocols</li>
            <li>Position sizing optimization</li>
          </ul>
          <p>
            All performance metrics are calculated using industry-standard formulas 
            and verified against multiple timeframes to ensure reliability.
          </p>
        </div>
      </div>
    </div>
  );
}
