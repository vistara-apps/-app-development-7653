import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Pause, Clock, TrendingUp, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressCircle from '../components/ProgressCircle'
import ChatBubble from '../components/ChatBubble'
import { formatDistanceToNow } from 'date-fns'

export default function Dashboard() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showCheckin, setShowCheckin] = useState(false)
  const [checkinInput, setCheckinInput] = useState('')
  const [chatMessages, setChatMessages] = useState([])

  // Redirect to onboarding if user is not set up
  useEffect(() => {
    if (!state.user?.profile_data) {
      navigate('/onboarding')
    }
  }, [state.user, navigate])

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Calculate current fast progress
  const getCurrentFastProgress = () => {
    if (!state.currentSession) return { progress: 0, timeElapsed: 0, timeRemaining: 0 }
    
    const startTime = new Date(state.currentSession.startTime)
    const timeElapsed = Math.floor((currentTime - startTime) / 1000)
    const targetDuration = (state.user?.profile_data?.fastingHours || 16) * 3600 // 16 hours default
    const progress = Math.min((timeElapsed / targetDuration) * 100, 100)
    const timeRemaining = Math.max(targetDuration - timeElapsed, 0)
    
    return { progress, timeElapsed, timeRemaining }
  }

  const { progress, timeElapsed, timeRemaining } = getCurrentFastProgress()

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  const handleStartFast = () => {
    dispatch({ type: 'START_FASTING_SESSION' })
  }

  const handleEndFast = () => {
    dispatch({ type: 'END_FASTING_SESSION' })
  }

  const handleCheckinSubmit = async () => {
    if (!checkinInput.trim()) return
    
    // Add user message
    const newMessages = [...chatMessages, { type: 'user', message: checkinInput }]
    setChatMessages(newMessages)
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(checkinInput)
      setChatMessages(prev => [...prev, { type: 'assistant', message: aiResponse }])
      
      // Save checkin
      dispatch({
        type: 'ADD_DAILY_CHECKIN',
        payload: {
          sentiment: analyzeSentiment(checkinInput),
          feedback: checkinInput,
          aiSuggestion: { response: aiResponse }
        }
      })
    }, 1000)
    
    setCheckinInput('')
  }

  const generateAIResponse = (input) => {
    const responses = [
      "Great to hear you're feeling good! Keep up the momentum with your current fasting schedule.",
      "I understand you might be feeling a bit low energy. Consider shortening your fast by 1 hour tomorrow.",
      "Hunger is normal during fasting. Try drinking more water or herbal tea to help manage it.",
      "Your consistency is impressive! Your body is adapting well to the fasting routine.",
      "Consider adjusting your eating window slightly based on how you're feeling today."
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const analyzeSentiment = (text) => {
    const positiveWords = ['good', 'great', 'amazing', 'excellent', 'wonderful']
    const negativeWords = ['bad', 'terrible', 'awful', 'tired', 'hungry', 'difficult']
    
    const lowerText = text.toLowerCase()
    const hasPositive = positiveWords.some(word => lowerText.includes(word))
    const hasNegative = negativeWords.some(word => lowerText.includes(word))
    
    if (hasPositive && !hasNegative) return 'good'
    if (hasNegative && !hasPositive) return 'bad'
    return 'neutral'
  }

  if (!state.user?.profile_data) {
    return null // Will redirect to onboarding
  }

  return (
    <div className="space-y-6">
      {/* Current Fast Status */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Current Fast</h2>
          <div className="text-sm text-gray-500">
            {state.currentSession ? 'Fasting since ' + formatDistanceToNow(new Date(state.currentSession.startTime)) + ' ago' : 'Not fasting'}
          </div>
        </div>
        
        <div className="flex items-center justify-center mb-6">
          <ProgressCircle progress={progress} size={200}>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {formatDuration(timeElapsed)}
              </div>
              <div className="text-sm text-gray-500">
                {state.currentSession ? formatDuration(timeRemaining) + ' left' : 'Ready to start'}
              </div>
            </div>
          </ProgressCircle>
        </div>
        
        <div className="flex justify-center">
          {state.currentSession ? (
            <Button onClick={handleEndFast} variant="secondary">
              <Pause className="mr-2" size={16} />
              End Fast
            </Button>
          ) : (
            <Button onClick={handleStartFast}>
              <Play className="mr-2" size={16} />
              Start Fast
            </Button>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Today's Stats */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Today's Stats</h3>
            <Clock className="text-purple-600" size={20} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Hours Fasted</span>
              <span className="font-semibold">{Math.floor(timeElapsed / 3600)}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Target</span>
              <span className="font-semibold">{state.user.profile_data.fastingHours || 16}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Progress</span>
              <span className="font-semibold text-purple-600">{Math.round(progress)}%</span>
            </div>
          </div>
        </Card>

        {/* Weekly Progress */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">This Week</h3>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Fasts Completed</span>
              <span className="font-semibold">{state.fastingSessions.filter(s => s.endTime).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Duration</span>
              <span className="font-semibold">
                {state.fastingSessions.length > 0 
                  ? formatDuration(state.fastingSessions.reduce((acc, s) => acc + (s.duration || 0), 0) / state.fastingSessions.length)
                  : '0h 0m'
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Streak</span>
              <span className="font-semibold text-green-600">3 days</span>
            </div>
          </div>
        </Card>

        {/* Daily Check-in */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Daily Check-in</h3>
            <MessageCircle className="text-blue-600" size={20} />
          </div>
          {!showCheckin ? (
            <div className="text-center">
              <p className="text-gray-600 mb-4">How are you feeling today?</p>
              <Button onClick={() => setShowCheckin(true)} size="sm">
                Start Check-in
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="max-h-40 overflow-y-auto space-y-2">
                {chatMessages.map((msg, index) => (
                  <ChatBubble key={index} message={msg.message} type={msg.type} />
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={checkinInput}
                  onChange={(e) => setCheckinInput(e.target.value)}
                  placeholder="Tell me how you're feeling..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleCheckinSubmit()}
                />
                <Button onClick={handleCheckinSubmit} size="sm">
                  Send
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button variant="outline" onClick={() => navigate('/timer')}>
            <Timer className="mr-2" size={16} />
            Timer
          </Button>
          <Button variant="outline" onClick={() => navigate('/progress')}>
            <TrendingUp className="mr-2" size={16} />
            Progress
          </Button>
          <Button variant="outline" onClick={() => navigate('/journal')}>
            <BookOpen className="mr-2" size={16} />
            Journal
          </Button>
          <Button variant="outline" onClick={() => setShowCheckin(true)}>
            <MessageCircle className="mr-2" size={16} />
            Check-in
          </Button>
        </div>
      </Card>
    </div>
  )
}