import React from 'react'
import { Bot, User } from 'lucide-react'

export default function ChatBubble({ message, type = 'user' }) {
  const isBot = type === 'assistant'
  
  return (
    <div className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        isBot ? 'bg-purple-100' : 'bg-blue-100'
      }`}>
        {isBot ? (
          <Bot size={16} className="text-purple-600" />
        ) : (
          <User size={16} className="text-blue-600" />
        )}
      </div>
      
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isBot 
          ? 'bg-gray-100 text-gray-900' 
          : 'bg-purple-600 text-white'
      }`}>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  )
}