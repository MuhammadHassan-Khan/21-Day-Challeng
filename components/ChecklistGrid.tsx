'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Challenge, DailyProgress } from '@/lib/types'
import { isChallengeActive, isChallengeCompleted } from '@/lib/utils'
import { CheckCircle, Circle, Star, FileText, Calendar } from 'lucide-react'

interface ChecklistGridProps {
  challenge: Challenge
  dailyProgress: DailyProgress[]
  onDayToggle: (day: number, completed: boolean, rating?: number, notes?: string) => void
}

export default function ChecklistGrid({ 
  challenge, 
  dailyProgress, 
  onDayToggle 
}: ChecklistGridProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [rating, setRating] = useState<number>(5)
  const [notes, setNotes] = useState('')

  const isActive = isChallengeActive(challenge.startDate, challenge.endDate)
  const isCompleted = isChallengeCompleted(challenge.endDate)

  const handleDayClick = (day: number) => {
    const progress = dailyProgress.find(p => p.day === day)
    setSelectedDay(day)
    setRating(progress?.rating || 5)
    setNotes(progress?.notes || '')
  }

  const handleSave = () => {
    if (selectedDay) {
      const progress = dailyProgress.find(p => p.day === selectedDay)
      onDayToggle(selectedDay, !progress?.completed, rating, notes)
      setSelectedDay(null)
      setRating(5)
      setNotes('')
    }
  }

  const handleCancel = () => {
    setSelectedDay(null)
    setRating(5)
    setNotes('')
  }

  const getDayStatus = (day: number) => {
    const progress = dailyProgress.find(p => p.day === day)
    if (progress?.completed) return 'completed'
    
    const today = new Date()
    const startDate = new Date(challenge.startDate)
    const dayDate = new Date(startDate)
    dayDate.setDate(dayDate.getDate() + day - 1)
    
    if (dayDate < today) return 'missed'
    if (dayDate.toDateString() === today.toDateString()) return 'today'
    return 'upcoming'
  }

  const renderDayCard = (day: number) => {
    const progress = dailyProgress.find(p => p.day === day)
    const status = getDayStatus(day)
    const dayDate = new Date(challenge.startDate)
    dayDate.setDate(dayDate.getDate() + day - 1)

    return (
      <motion.div
        key={day}
        className={`card cursor-pointer transition-all duration-200 ${
          selectedDay === day 
            ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20' 
            : 'hover:shadow-lg'
        }`}
        onClick={() => handleDayClick(day)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: (day - 1) * 0.05 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              Day {day}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              status === 'completed' 
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                : status === 'missed'
                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  : status === 'today'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            }`}>
              {status === 'completed' ? 'Done' : 
               status === 'missed' ? 'Missed' :
               status === 'today' ? 'Today' : 'Upcoming'}
            </span>
          </div>
          
          <div className="flex items-center gap-1">
            {progress?.completed ? (
              <CheckCircle className="w-6 h-6 text-green-500" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400" />
            )}
          </div>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
          {dayDate.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          })}
        </div>

        {progress?.completed && (
          <div className="space-y-2">
            {progress.rating && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < progress.rating! 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 dark:text-gray-300 ml-1">
                  {progress.rating}/5
                </span>
              </div>
            )}
            
            {progress.notes && (
              <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 rounded p-2">
                <FileText className="w-4 h-4 inline mr-1" />
                {progress.notes}
              </div>
            )}
          </div>
        )}

        {status === 'missed' && (
          <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded p-2">
            This day was missed
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Daily Progress Tracker
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Click on any day to mark it complete and add your thoughts
        </p>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {dailyProgress.filter(p => p.completed).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-red-600 mb-1">
            {21 - dailyProgress.filter(p => p.completed).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Remaining</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {Math.round((dailyProgress.filter(p => p.completed).length / 21) * 100)}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Complete</div>
        </div>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 21 }, (_, i) => i + 1).map(renderDayCard)}
      </div>

      {/* Day Details Modal */}
      {selectedDay && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="card max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Day {selectedDay} Details
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  How did it go? (1-5 stars)
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How did you feel? Any challenges or wins?"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                className="flex-1 btn-primary"
              >
                {dailyProgress.find(p => p.day === selectedDay)?.completed ? 'Update' : 'Mark Complete'}
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}