'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';

interface SignalPreferences {
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  signalFrequency: 'realtime' | 'hourly' | 'daily';
  notificationEmail: boolean;
  notificationInApp: boolean;
  minConfidence: number;
}

export function SettingsForm() {
  const { address } = useAccount();
  const [preferences, setPreferences] = useState<SignalPreferences>({
    riskTolerance: 'moderate',
    signalFrequency: 'realtime',
    notificationEmail: true,
    notificationInApp: true,
    minConfidence: 70,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate API call to save preferences
    setTimeout(() => {
      setIsSaving(false);
      alert('Preferences saved successfully!');
    }, 1500);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
      <div className="space-y-8">
        <div>
          <label className="block text-white font-semibold mb-4">
            Risk Tolerance
          </label>
          <div className="grid grid-cols-3 gap-4">
            {(['conservative', 'moderate', 'aggressive'] as const).map((level) => (
              <button
                key={level}
                onClick={() =>
                  setPreferences({ ...preferences, riskTolerance: level })
                }
                className={`p-4 rounded-lg border-2 transition-colors ${
                  preferences.riskTolerance === level
                    ? 'border-green-500 bg-green-500 bg-opacity-10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <p className="text-white font-semibold capitalize">{level}</p>
                <p className="text-gray-400 text-sm mt-1">
                  {level === 'conservative' && 'Lower risk, fewer signals'}
                  {level === 'moderate' && 'Balanced approach'}
                  {level === 'aggressive' && 'Higher risk, more signals'}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white font-semibold mb-4">
            Signal Frequency
          </label>
          <div className="grid grid-cols-3 gap-4">
            {(['realtime', 'hourly', 'daily'] as const).map((freq) => (
              <button
                key={freq}
                onClick={() =>
                  setPreferences({ ...preferences, signalFrequency: freq })
                }
                className={`p-4 rounded-lg border-2 transition-colors ${
                  preferences.signalFrequency === freq
                    ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <p className="text-white font-semibold capitalize">{freq}</p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white font-semibold mb-4">
            Minimum Confidence Score: {preferences.minConfidence}%
          </label>
          <input
            type="range"
            min="50"
            max="95"
            step="5"
            value={preferences.minConfidence}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                minConfidence: parseInt(e.target.value),
              })
            }
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-gray-400 text-sm mt-2">
            <span>50%</span>
            <span>95%</span>
          </div>
        </div>

        <div>
          <label className="block text-white font-semibold mb-4">
            Notification Preferences
          </label>
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.notificationEmail}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    notificationEmail: e.target.checked,
                  })
                }
                className="w-5 h-5 rounded border-gray-600 text-green-500 focus:ring-green-500"
              />
              <span className="text-white">Email notifications</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.notificationInApp}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    notificationInApp: e.target.checked,
                  })
                }
                className="w-5 h-5 rounded border-gray-600 text-green-500 focus:ring-green-500"
              />
              <span className="text-white">In-app notifications</span>
            </label>
          </div>
        </div>

        <div className="bg-gray-700 p-4 rounded-lg">
          <p className="text-gray-400 text-sm">
            <strong className="text-white">Connected Wallet:</strong>{' '}
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Your preferences are saved to your Abstract Global Wallet address
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
}
