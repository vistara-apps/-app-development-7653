import React from 'react'
import { TrendingUp, Calendar, Clock, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { format, subDays, startOfDay } from 'date-fns'

export default function Progress() {
  const { state } = useApp()

  // Generate mock data for charts (in a real app, this would come from your database)
  const generateProgressData = () => {
    const days = 30
    const data = []
    
    for (let i = days; i >= 0; i--) {
      const date = subDays(new Date(), i)
      const completed = state.fastingSessions.filter(session => 
        session.endTime && 
        startOfDay(new Date(session.startTime)).getTime() === startOfDay(date).getTime()
      )
      
      const totalHours = completed.reduce((acc, session) => acc + (session.duration / 3600), 0)
      
      data.push({
        date: format(date, 'MMM d'),
        hours: Math.round(totalHours * 10) / 10,
        target: state.user?.profile_data?.fastingHours || 16,
        sessions: completed.length
      })
    }
    
    return data
  }

  const generateWeeklyData = () => {
    const weeks = 8
    const data = []
    
    for (let i = weeks; i >= 0; i--) {
      const weekStart = subDays(new Date(), i * 7)
      const weekEnd = subDays(new Date(), (i - 1) * 7)
      
      const weeklySessions = state.fastingSessions.filter(session => {
        const sessionDate = new Date(session.startTime)
        return session.endTime && sessionDate >= weekStart && sessionDate < weekEnd
      })
      
      const avgHours = weeklySessions.length > 0 
        ? weeklySessions.reduce((acc, session) => acc + (session.duration / 3600), 0) / weeklySessions.length
        : 0
      
      data.push({
        week: `Week ${weeks - i}`,
        avgHours: Math.round(avgHours * 10) / 10,
        completedSessions: weeklySessions.length
      })
    }
    
    return data
  }

  const progressData = generateProgressData()
  const weeklyData = generateWeeklyData()

  // Calculate statistics
  const totalSessions = state.fastingSessions.filter(s => s.endTime).length
  const totalHours = state.fastingSessions.reduce((acc, session) => acc + (session.duration || 0), 0) / 3600
  const avgDuration = totalSessions > 0 ? totalHours / totalSessions : 0
  const longestFast = Math.max(...state.fastingSessions.map(s => s.duration || 0)) / 3600

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Your Progress</h1>
        <div className="text-white/70 text-sm">
          Last 30 days
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Sessions</p>
              <p className="text-2xl font-bold text-gray-900">{totalSessions}</p>
            </div>
            <Calendar className="text-purple-600" size={24} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Hours</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(totalHours)}</p>
            </div>
            <Clock className="text-blue-600" size={24} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Avg Duration</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(avgDuration * 10) / 10}h</p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Longest Fast</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(longestFast * 10) / 10}h</p>
            </div>
            <Target className="text-orange-600" size={24} />
          </div>
        </Card>
      </div>

      {/* Daily Progress Chart */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Daily Fasting Hours</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px' 
              }}
            />
            <Line 
              type="monotone" 
              dataKey="hours" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="target" 
              stroke="#d1d5db" 
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Weekly Averages */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Weekly Averages</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px' 
              }}
            />
            <Bar dataKey="avgHours" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Check-ins */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Check-ins</h3>
        {state.dailyCheckins.length > 0 ? (
          <div className="space-y-4">
            {state.dailyCheckins.slice(-5).reverse().map((checkin, index) => (
              <div key={checkin.checkinId} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  checkin.userSentiment === 'good' ? 'bg-green-500' :
                  checkin.userSentiment === 'bad' ? 'bg-red-500' :
                  'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold capitalize">{checkin.userSentiment} Day</span>
                    <span className="text-sm text-gray-500">
                      {format(new Date(checkin.timestamp), 'MMM d, h:mm a')}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm">{checkin.userFeedback}</p>
                  {checkin.aiAdjustmentSuggestion?.response && (
                    <div className="mt-2 p-2 bg-purple-50 rounded border-l-4 border-purple-500">
                      <p className="text-sm text-purple-700">
                        <strong>AI Suggestion:</strong> {checkin.aiAdjustmentSuggestion.response}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No check-ins yet</p>
            <p className="text-sm text-gray-400">
              Start checking in daily to track your mood and get AI suggestions
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}