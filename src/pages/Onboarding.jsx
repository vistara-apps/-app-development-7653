import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, ChevronLeft, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import { v4 as uuidv4 } from 'uuid'

export default function Onboarding() {
  const { dispatch } = useApp()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    goal: '',
    experience: '',
    sleepTime: '',
    wakeTime: '',
    fastingHours: 16
  })

  const steps = [
    {
      title: 'Welcome to FastingFlow',
      subtitle: 'Your personalized intermittent fasting AI coach',
      content: (
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <Zap size={48} className="text-white" />
          </div>
          <p className="text-gray-600 text-lg leading-relaxed">
            FastingFlow uses AI to create personalized fasting schedules that adapt to your lifestyle and goals. 
            Let's set up your profile to get started.
          </p>
        </div>
      )
    },
    {
      title: 'Tell us about yourself',
      subtitle: 'Basic information to personalize your experience',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">What's your name?</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter your name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="25"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Your fasting goals',
      subtitle: 'What do you hope to achieve with intermittent fasting?',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Goal</label>
            <div className="grid grid-cols-1 gap-3">
              {['Weight Loss', 'Better Energy', 'Improved Focus', 'Gut Health', 'Longevity'].map((goal) => (
                <label key={goal} className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value={goal}
                    checked={formData.goal === goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                    className="mr-3 text-purple-600"
                  />
                  <span>{goal}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fasting Experience</label>
            <select
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Select your experience level</option>
              <option value="beginner">Beginner (New to fasting)</option>
              <option value="intermediate">Intermediate (Some experience)</option>
              <option value="advanced">Advanced (Regular faster)</option>
            </select>
          </div>
        </div>
      )
    },
    {
      title: 'Your schedule',
      subtitle: 'Help us create a fasting plan that fits your lifestyle',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usual Bedtime</label>
              <input
                type="time"
                value={formData.sleepTime}
                onChange={(e) => setFormData({...formData, sleepTime: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usual Wake Time</label>
              <input
                type="time"
                value={formData.wakeTime}
                onChange={(e) => setFormData({...formData, wakeTime: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Fasting Duration: {formData.fastingHours} hours
            </label>
            <input
              type="range"
              min="12"
              max="20"
              value={formData.fastingHours}
              onChange={(e) => setFormData({...formData, fastingHours: parseInt(e.target.value)})}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>12h (Beginner)</span>
              <span>16h (Popular)</span>
              <span>20h (Advanced)</span>
            </div>
          </div>
        </div>
      )
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      const user = {
        userId: uuidv4(),
        email: `${formData.name.toLowerCase()}@example.com`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        profile_data: formData
      }
      
      dispatch({ type: 'SET_USER', payload: user })
      navigate('/')
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return true
      case 1: return formData.name && formData.age && formData.gender
      case 2: return formData.goal && formData.experience
      case 3: return formData.sleepTime && formData.wakeTime
      default: return false
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step content */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-gray-600 mb-6">
            {steps[currentStep].subtitle}
          </p>
          {steps[currentStep].content}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            variant="secondary" 
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={currentStep === 0 ? 'invisible' : ''}
          >
            <ChevronLeft className="mr-2" size={16} />
            Previous
          </Button>
          
          <Button 
            onClick={handleNext}
            disabled={!isStepValid()}
          >
            {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
            <ChevronRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}