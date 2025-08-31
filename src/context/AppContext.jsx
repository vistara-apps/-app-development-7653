import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  currentSession: null,
  fastingSessions: [],
  dailyCheckins: [],
  journalEntries: [],
  subscription: { tier: 'free', active: false },
  settings: {
    notifications: true,
    soundEnabled: true,
    theme: 'dark'
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload }
    
    case 'START_FASTING_SESSION':
      const newSession = {
        sessionId: uuidv4(),
        userId: state.user?.userId,
        startTime: new Date().toISOString(),
        endTime: null,
        duration: 0,
        sessionType: 'fast',
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        currentSession: newSession,
        fastingSessions: [...state.fastingSessions, newSession]
      }
    
    case 'END_FASTING_SESSION':
      if (!state.currentSession) return state
      
      const endTime = new Date().toISOString()
      const duration = Math.floor((new Date(endTime) - new Date(state.currentSession.startTime)) / 1000)
      
      const updatedSession = {
        ...state.currentSession,
        endTime,
        duration
      }
      
      return {
        ...state,
        currentSession: null,
        fastingSessions: state.fastingSessions.map(session =>
          session.sessionId === state.currentSession.sessionId ? updatedSession : session
        )
      }
    
    case 'ADD_DAILY_CHECKIN':
      const checkin = {
        checkinId: uuidv4(),
        userId: state.user?.userId,
        timestamp: new Date().toISOString(),
        userSentiment: action.payload.sentiment,
        userFeedback: action.payload.feedback,
        aiAdjustmentSuggestion: action.payload.aiSuggestion,
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        dailyCheckins: [...state.dailyCheckins, checkin]
      }
    
    case 'ADD_JOURNAL_ENTRY':
      const entry = {
        journalEntryId: uuidv4(),
        userId: state.user?.userId,
        timestamp: new Date().toISOString(),
        audioUrl: action.payload.audioUrl,
        transcription: action.payload.transcription,
        sentimentFromTranscription: action.payload.sentiment,
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        journalEntries: [...state.journalEntries, entry]
      }
    
    case 'UPDATE_SUBSCRIPTION':
      return {
        ...state,
        subscription: { ...state.subscription, ...action.payload }
      }
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('fastingflow_user')
    const savedSessions = localStorage.getItem('fastingflow_sessions')
    const savedCheckins = localStorage.getItem('fastingflow_checkins')
    const savedJournal = localStorage.getItem('fastingflow_journal')
    
    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) })
    }
    
    if (savedSessions) {
      const sessions = JSON.parse(savedSessions)
      sessions.forEach(session => {
        dispatch({ type: 'START_FASTING_SESSION' })
        if (session.endTime) {
          dispatch({ type: 'END_FASTING_SESSION' })
        }
      })
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('fastingflow_user', JSON.stringify(state.user))
    }
    localStorage.setItem('fastingflow_sessions', JSON.stringify(state.fastingSessions))
    localStorage.setItem('fastingflow_checkins', JSON.stringify(state.dailyCheckins))
    localStorage.setItem('fastingflow_journal', JSON.stringify(state.journalEntries))
  }, [state.user, state.fastingSessions, state.dailyCheckins, state.journalEntries])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}