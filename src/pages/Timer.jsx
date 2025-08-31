import React, { useState, useEffect } from 'react'
import { Play, Pause, Square, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressCircle from '../components/ProgressCircle'
import { formatDistanceToNow, format } from 'date-fns'

export default function Timer() {
  const { state, dispatch } = useApp()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const getCurrentFastProgress = () => {
    if (!state.currentSession) return { progress: 0, timeElapsed: 0, timeRemaining: 0 }
    
    const startTime = new Date(state.currentSession.startTime)
    const timeElapsed = Math.floor((currentTime - startTime) / 1000)
    const targetDuration = (state.user?.profile_data?.fastingHours || 16) * 3600
    const progress = Math.min((timeElapsed / targetDuration) * 100, 100)
    const timeRemaining = Math.max(targetDuration - timeElapsed, 0)
    
    return { progress, timeElapsed, timeRemaining }
  }

  const { progress, timeElapsed, timeRemaining } = getCurrentFastProgress()

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const formatTimeSimple = (seconds) => {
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

  const getEstimatedEndTime = () => {
    if (!state.currentSession) return null
    const startTime = new Date(state.currentSession.startTime)
    const targetDuration = (state.user?.profile_data?.fastingHours || 16) * 3600 * 1000
    return new Date(startTime.getTime() + targetDuration)
  }

  const estimatedEndTime = getEstimatedEndTime()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Main Timer */}
      <Card className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Fasting Timer</h1>
        
        <div className="flex justify-center mb-8">
          <ProgressCircle progress={progress} size={300} strokeWidth={12}>
            <div className="text-center">
              <div className="text-4xl font-mono font-bold text-gray-900 mb-2">
                {formatDuration(timeElapsed)}
              </div>
              <div className="text-gray-600">
                {state.currentSession ? 'Fasting' : 'Ready to start'}
              </div>
              {state.currentSession && (
                <div className="text-sm text-gray-500 mt-2">
                  {formatTimeSimple(timeRemaining)} remaining
                </div>
              )}
            </div>
          </ProgressCircle>
        </div>

        <div className="flex justify-center space-x-4">
          {state.currentSession ? (
            <Button onClick={handleEndFast} variant="secondary" size="lg">
              <Square className="mr-2" size={20} />
              End Fast
            </Button>
          ) : (
            <Button onClick={handleStartFast} size="lg">
              <Play className="mr-2" size={20} />
              Start Fast
            </Button>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Session Details */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="mr-2 text-purple-600" size={20} />
            Session Details
          </h3>
          
          {state.currentSession ? (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Started</span>
                <span className="font-semibold">
                  {format(new Date(state.currentSession.startTime), 'h:mm a')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span className="font-semibold">{formatTimeSimple(timeElapsed)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Target</span>
                <span className="font-semibold">
                  {state.user?.profile_data?.fastingHours || 16} hours
                </span>
              </div>
              {estimatedEndTime && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Est. End Time</span>
                  <span className="font-semibold">
                    {format(estimatedEndTime, 'h:mm a')}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t">
                <div className="flex justify-between">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold text-purple-600">
                    {Math.round(progress)}%
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No active fasting session</p>
              <p className="text-sm text-gray-400">
                Start a fast to track your progress
              </p>
            </div>
          )}
        </Card>

        {/* Today's Goal */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Today's Goal</h3>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {state.user?.profile_data?.fastingHours || 16}h
            </div>
            <p className="text-gray-600 mb-4">Target fasting duration</p>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-2">
                Recommended eating window
              </div>
              <div className="font-semibold">
                {24 - (state.user?.profile_data?.fastingHours || 16)} hours
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Sessions */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Sessions</h3>
        
        {state.fastingSessions.length > 0 ? (
          <div className="space-y-3">
            {state.fastingSessions
              .filter(session => session.endTime)
              .slice(-5)
              .reverse()
              .map((session, index) => (
                <div key={session.sessionId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-semibold">
                      {format(new Date(session.startTime), 'MMM d, yyyy')}
                    </div>
                    <div className="text-sm text-gray-600">
                      {format(new Date(session.startTime), 'h:mm a')} - {format(new Date(session.endTime), 'h:mm a')}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-purple-600">
                      {formatTimeSimple(session.duration)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {Math.round((session.duration / 3600 / (state.user?.profile_data?.fastingHours || 16)) * 100)}% of goal
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No completed sessions yet</p>
            <p className="text-sm text-gray-400">
              Your fasting history will appear here
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}