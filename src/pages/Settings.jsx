import React from 'react'
import { Bell, Volume2, Moon, Sun, User, CreditCard } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Settings() {
  const { state, dispatch } = useApp()

  const handleSettingChange = (setting, value) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { [setting]: value }
    })
  }

  const handleUpgrade = () => {
    // In a real app, this would integrate with Stripe
    dispatch({
      type: 'UPDATE_SUBSCRIPTION',
      payload: { tier: 'premium', active: true }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
      </div>

      {/* Profile Settings */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <User className="mr-2 text-purple-600" size={20} />
          Profile
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={state.user?.profile_data?.name || ''}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              readOnly
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                value={state.user?.profile_data?.age || ''}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
              <input
                type="text"
                value={state.user?.profile_data?.goal || ''}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                readOnly
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fasting Duration: {state.user?.profile_data?.fastingHours || 16} hours
            </label>
            <input
              type="range"
              min="12"
              max="20"
              value={state.user?.profile_data?.fastingHours || 16}
              className="w-full"
              readOnly
            />
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <Bell className="mr-2 text-purple-600" size={20} />
          Notifications
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Push Notifications</p>
              <p className="text-sm text-gray-600">Get notified about your fasting progress</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={state.settings.notifications}
                onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Sound Effects</p>
              <p className="text-sm text-gray-600">Play sounds for timer events</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={state.settings.soundEnabled}
                onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
        </div>
      </Card>

      {/* Theme */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          {state.settings.theme === 'dark' ? <Moon className="mr-2 text-purple-600" size={20} /> : <Sun className="mr-2 text-purple-600" size={20} />}
          Appearance
        </h3>
        
        <div className="space-y-4">
          <div>
            <p className="font-medium text-gray-900 mb-3">Theme</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSettingChange('theme', 'light')}
                className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${
                  state.settings.theme === 'light' 
                    ? 'border-purple-600 bg-purple-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Sun size={20} />
                <span>Light</span>
              </button>
              <button
                onClick={() => handleSettingChange('theme', 'dark')}
                className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${
                  state.settings.theme === 'dark' 
                    ? 'border-purple-600 bg-purple-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Moon size={20} />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Subscription */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <CreditCard className="mr-2 text-purple-600" size={20} />
          Subscription
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Current Plan</p>
              <p className="text-sm text-gray-600">
                {state.subscription.tier === 'free' ? 'Free Plan' : 'Premium Plan'}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">
                {state.subscription.tier === 'free' ? '$0/month' : '$9.99/month'}
              </p>
              <p className="text-sm text-gray-600">
                {state.subscription.active ? 'Active' : 'Inactive'}
              </p>
            </div>
          </div>
          
          {state.subscription.tier === 'free' && (
            <div className="p-4 border border-purple-200 rounded-lg bg-purple-50">
              <h4 className="font-semibold text-purple-900 mb-2">Upgrade to Premium</h4>
              <ul className="text-sm text-purple-800 space-y-1 mb-4">
                <li>• Advanced AI insights and personalization</li>
                <li>• Voice journaling with transcription</li>
                <li>• Detailed progress analytics</li>
                <li>• Priority customer support</li>
              </ul>
              <Button onClick={handleUpgrade}>
                Upgrade Now - $9.99/month
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Data & Privacy */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Data & Privacy</h3>
        
        <div className="space-y-4">
          <Button variant="outline" className="w-full">
            Export My Data
          </Button>
          <Button variant="outline" className="w-full text-red-600 border-red-600 hover:bg-red-50">
            Delete Account
          </Button>
        </div>
        
        <div className="mt-6 text-sm text-gray-600">
          <p>Your data is securely stored and never shared with third parties. 
          Read our <a href="#" className="text-purple-600 hover:underline">Privacy Policy</a> for more information.</p>
        </div>
      </Card>
    </div>
  )
}