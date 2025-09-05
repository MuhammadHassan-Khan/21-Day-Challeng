'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Challenge, DailyProgress } from '@/lib/types'
import { calculateChallengeStats, getDaysRemaining, isChallengeActive, isChallengeCompleted } from '@/lib/utils'
import OverviewSection from './OverviewSection'
import ChecklistGrid from './ChecklistGrid'
import ProgressAnalytics from './ProgressAnalytics'
import MotivationalSection from './MotivationalSection'
import { RotateCcw, Download, Share2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface DashboardProps {
  challenge: Challenge
  dailyProgress: DailyProgress[]
  onProgressUpdate: (progress: DailyProgress[]) => void
  onChallengeReset: () => void
}

export default function Dashboard({ 
  challenge, 
  dailyProgress, 
  onProgressUpdate, 
  onChallengeReset 
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'analytics'>('overview')
  const [stats, setStats] = useState(calculateChallengeStats(challenge, dailyProgress))

  // Update stats whenever progress changes
  useEffect(() => {
    setStats(calculateChallengeStats(challenge, dailyProgress))
  }, [challenge, dailyProgress])

  const handleDayToggle = (day: number, completed: boolean, rating?: number, notes?: string) => {
    const existingProgress = dailyProgress.find(p => p.day === day)
    
    if (existingProgress) {
      // Update existing progress
      const updatedProgress = dailyProgress.map(p => 
        p.day === day 
          ? { 
              ...p, 
              completed, 
              rating: completed ? rating : undefined,
              notes: completed ? notes : undefined,
              completedAt: completed ? new Date().toISOString() : undefined
            }
          : p
      )
      onProgressUpdate(updatedProgress)
    } else {
      // Create new progress
      const newProgress: DailyProgress = {
        id: `progress_${challenge.id}_day_${day}`,
        challengeId: challenge.id,
        day,
        completed,
        rating: completed ? rating : undefined,
        notes: completed ? notes : undefined,
        completedAt: completed ? new Date().toISOString() : undefined
      }
      onProgressUpdate([...dailyProgress, newProgress])
    }

    // Show toast notification
    if (completed) {
      toast.success(`Day ${day} completed! 🎉`)
    } else {
      toast(`Day ${day} marked as incomplete`, {
        icon: 'ℹ️',
      })
    }
  }

  const handleExportPDF = async () => {
    try {
      const { exportToPDF } = await import('@/lib/utils')
      await exportToPDF(challenge, stats, dailyProgress)
      toast.success('PDF exported successfully!')
    } catch (error) {
      toast.error('Failed to export PDF')
      console.error('Export error:', error)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My 21-Day Challenge: ${challenge.title}`,
          text: `I'm ${stats.completionRate.toFixed(1)}% through my 21-day challenge!`,
          url: window.location.href
        })
      } catch (error) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `I'm ${stats.completionRate.toFixed(1)}% through my 21-day challenge: "${challenge.title}"! Check out my progress.`
      )
      toast.success('Progress copied to clipboard!')
    }
  }

  const isActive = isChallengeActive(challenge.startDate, challenge.endDate)
  const isCompleted = isChallengeCompleted(challenge.endDate)
  const daysRemaining = getDaysRemaining(challenge.endDate)

  return (
    <div className="max-w-7xl mx-auto">
      {/* Challenge Header */}
      <motion.div 
        className="card mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                {challenge.title}
              </h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                isCompleted 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : isActive 
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
              }`}>
                {isCompleted ? 'Completed' : isActive ? 'Active' : 'Upcoming'}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {challenge.description}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>Start: {new Date(challenge.startDate).toLocaleDateString()}</span>
              <span>End: {new Date(challenge.endDate).toLocaleDateString()}</span>
              {isActive && <span>Days left: {daysRemaining}</span>}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <motion.button
              onClick={handleExportPDF}
              className="btn-secondary flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              Export PDF
            </motion.button>
            
            <motion.button
              onClick={handleShare}
              className="btn-secondary flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Share2 className="w-4 h-4" />
              Share
            </motion.button>
            
            <motion.button
              onClick={onChallengeReset}
              className="btn-secondary flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { id: 'overview', label: 'Overview', icon: '📊' },
          { id: 'progress', label: 'Daily Progress', icon: '✅' },
          { id: 'analytics', label: 'Analytics', icon: '📈' }
        ].map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'overview' && (
          <OverviewSection 
            challenge={challenge}
            stats={stats}
            dailyProgress={dailyProgress}
            onDayToggle={handleDayToggle}
          />
        )}
        
        {activeTab === 'progress' && (
          <ChecklistGrid 
            challenge={challenge}
            dailyProgress={dailyProgress}
            onDayToggle={handleDayToggle}
          />
        )}
        
        {activeTab === 'analytics' && (
          <ProgressAnalytics 
            challenge={challenge}
            stats={stats}
            dailyProgress={dailyProgress}
          />
        )}
      </motion.div>

      {/* Motivational Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-12"
      >
        <MotivationalSection 
          stats={stats}
          challenge={challenge}
          dailyProgress={dailyProgress}
        />
      </motion.div>
    </div>
  )
}