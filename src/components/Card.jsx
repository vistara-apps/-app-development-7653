import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-card ${className}`}>
      {children}
    </div>
  )
}