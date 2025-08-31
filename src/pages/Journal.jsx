import React, { useState } from 'react'
import { Mic, MicOff, Save, Play, Pause } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import { format } from 'date-fns'

export default function Journal() {
  const { state, dispatch } = useApp()
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [textEntry, setTextEntry] = useState('')

  const handleStartRecording = () => {
    // In a real app, you would start recording audio here
    setIsRecording(true)
    console.log('Starting voice recording...')
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    
    // Simulate saving a voice journal entry
    const mockTranscription = "Today I'm feeling really good about my fasting progress. I had a bit of hunger around hour 14, but I pushed through and feel more energized now."
    
    dispatch({
      type: 'ADD_JOURNAL_ENTRY',
      payload: {
        audioUrl: null, // In real app, this would be the audio file URL
        transcription: mockTranscription,
        sentiment: 'good'
      }
    })
    
    console.log('Voice recording saved')
  }

  const handleSaveTextEntry = () => {
    if (!textEntry.trim()) return
    
    dispatch({
      type: 'ADD_JOURNAL_ENTRY',
      payload: {
        audioUrl: null,
        transcription: textEntry,
        sentiment: 'neutral'
      }
    })
    
    setTextEntry('')
  }

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'good': return 'text-green-600 bg-green-50'
      case 'bad': return 'text-red-600 bg-red-50'
      default: return 'text-yellow-600 bg-yellow-50'
    }
  }

  const getSentimentEmoji = (sentiment) => {
    switch (sentiment) {
      case 'good': return '😊'
      case 'bad': return '😔'
      default: return '😐'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Voice Journal</h1>
        <div className="text-white/70 text-sm">
          Track your daily feelings and progress
        </div>
      </div>

      {/* Voice Recording */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Record Your Thoughts</h3>
        
        <div className="text-center mb-6">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-200 ${
            isRecording 
              ? 'bg-red-500 animate-pulse' 
              : 'bg-purple-500 hover:bg-purple-600 cursor-pointer'
          }`}>
            <button
              onClick={isRecording ? handleStopRecording : handleStartRecording}
              className="text-white"
            >
              {isRecording ? <MicOff size={48} /> : <Mic size={48} />}
            </button>
          </div>
          
          <p className="text-gray-600">
            {isRecording 
              ? 'Recording... Tap to stop' 
              : 'Tap to start recording your thoughts'
            }
          </p>
          
          {isRecording && (
            <div className="mt-4">
              <div className="flex justify-center space-x-1">
                {[1,2,3,4,5].map((i) => (
                  <div 
                    key={i}
                    className="w-1 bg-red-500 rounded animate-pulse"
                    style={{ 
                      height: `${Math.random() * 20 + 10}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-3">Or write your thoughts</h4>
          <textarea
            value={textEntry}
            onChange={(e) => setTextEntry(e.target.value)}
            placeholder="How are you feeling about your fasting journey today?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={4}
          />
          <div className="flex justify-end mt-4">
            <Button onClick={handleSaveTextEntry} disabled={!textEntry.trim()}>
              <Save className="mr-2" size={16} />
              Save Entry
            </Button>
          </div>
        </div>
      </Card>

      {/* Journal Entries */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Journal Entries</h3>
        
        {state.journalEntries.length > 0 ? (
          <div className="space-y-4">
            {state.journalEntries.slice().reverse().map((entry, index) => (
              <div key={entry.journalEntryId} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">
                      {getSentimentEmoji(entry.sentimentFromTranscription)}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getSentimentColor(entry.sentimentFromTranscription)}`}>
                      {entry.sentimentFromTranscription || 'neutral'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {format(new Date(entry.timestamp), 'MMM d, yyyy • h:mm a')}
                  </span>
                </div>
                
                {entry.audioUrl && (
                  <div className="flex items-center space-x-2 mb-3 p-2 bg-gray-50 rounded">
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1 text-purple-600 hover:text-purple-700"
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <div className="flex-1 h-1 bg-gray-200 rounded">
                      <div className="h-1 bg-purple-600 rounded" style={{ width: '30%' }} />
                    </div>
                    <span className="text-xs text-gray-500">2:34</span>
                  </div>
                )}
                
                <p className="text-gray-700 leading-relaxed">
                  {entry.transcription}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="text-gray-400" size={24} />
            </div>
            <p className="text-gray-500 text-lg mb-2">No journal entries yet</p>
            <p className="text-gray-400 text-sm">
              Start recording your thoughts and feelings about your fasting journey
            </p>
          </div>
        )}
      </Card>

      {/* Tips */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Journaling Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-purple-600">What to record:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• How you're feeling physically</li>
              <li>• Your energy levels</li>
              <li>• Any challenges you faced</li>
              <li>• Hunger patterns</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-purple-600">Benefits:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Track patterns over time</li>
              <li>• Identify what works best</li>
              <li>• Stay motivated</li>
              <li>• Better AI recommendations</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}