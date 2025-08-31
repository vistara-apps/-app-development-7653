import React from 'react'
import { Bell, Settings, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const { state } = useApp()
  
  return (
    <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {state.user?.profile_data?.name || 'User'}
          </h1>
          <p className="text-white/70 text-sm">
            Let's continue your fasting journey
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-white/70 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button className="p-2 text-white/70 hover:text-white transition-colors">
            <Settings size={20} />
          </button>
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  )
}