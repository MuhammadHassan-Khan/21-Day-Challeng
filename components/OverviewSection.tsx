'use client'

import { motion } from 'framer-motion'
import { Challenge, DailyProgress, ChallengeStats } from '@/lib/types'
import { getDaysRemaining, isChallengeActive } from '@/lib/utils'
import { Target, Calendar, TrendingUp, Award, Clock, CheckCircle } from 'lucide-react'

interface OverviewSectionProps {
  challenge: Challenge
  stats: ChallengeStats
  dailyProgress: DailyProgress[]
  onDayToggle: (day: number, completed: boolean, rating?: number, notes?: string) => void
}

export default function OverviewSection({ 
  challenge, 
  stats, 
  dailyProgress, 
  onDayToggle 
}: OverviewSectionProps) {
  const isActive = isChallengeActive(challenge.startDate, challenge.endDate)
  const daysRemaining = getDaysRemaining(challenge.endDate)
  const today = new Date()
  const startDate = new Date(challenge.startDate)
  const daysSinceStart = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1
  const currentDay = Math.min(Math.max(daysSinceStart, 1), 21)

  const getCurrentDayProgress = () => {
    return dailyProgress.find(p => p.day === currentDay)
  }

  const currentDayProgress = getCurrentDayProgress()

  const statCards = [
    {
      title: 'Completion Rate',
      value: `${stats.completionRate.toFixed(1)}%`,
      icon: Target,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
      description: `${stats.completedDays} of 21 days completed`
    },
    {
      title: 'Current Streak',
      value: `${stats.currentStreak} days`,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      description: 'Consecutive days completed'
    },
    {
      title: 'Days Remaining',
      value: `${daysRemaining} days`,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      description: isActive ? 'Until challenge ends' : 'Challenge not started yet'
    },
    {
      title: 'Average Rating',
      value: stats.averageRating > 0 ? `${stats.averageRating.toFixed(1)}/5` : 'N/A',
      icon: Award,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      description: 'Based on daily ratings'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
              {stat.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Overall Progress
          </h3>
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {stats.completedDays} / 21 days
          </span>
        </div>
        
        <div className="progress-bar mb-4">
          <motion.div 
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${stats.completionRate}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
          <span>Start</span>
          <span className="font-medium">{stats.completionRate.toFixed(1)}% Complete</span>
          <span>Finish</span>
        </div>
      </motion.div>

      {/* Today's Check-in */}
      {isActive && (
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Day {currentDay} Check-in
            </h3>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <strong>Today's Goal:</strong> {challenge.title}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {challenge.description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => onDayToggle(currentDay, !currentDayProgress?.completed)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                currentDayProgress?.completed
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CheckCircle className="w-5 h-5" />
              {currentDayProgress?.completed ? 'Completed!' : 'Mark as Complete'}
            </motion.button>
            
            {currentDayProgress?.completed && (
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Completed at {new Date(currentDayProgress.completedAt!).toLocaleTimeString()}
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3">
            {dailyProgress
              .filter(p => p.completed)
              .sort((a, b) => b.day - a.day)
              .slice(0, 5)
              .map((progress) => (
                <div key={progress.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 dark:text-white">
                      Day {progress.day} completed
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {progress.rating && `Rating: ${progress.rating}/5`}
                      {progress.notes && ` • ${progress.notes}`}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(progress.completedAt!).toLocaleDateString()}
                  </div>
                </div>
              ))}
            {dailyProgress.filter(p => p.completed).length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No completed days yet. Start your journey today!
              </p>
            )}
          </div>
        </motion.div>

        {/* Challenge Info */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Challenge Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Start Date:</span>
              <span className="font-medium">{new Date(challenge.startDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">End Date:</span>
              <span className="font-medium">{new Date(challenge.endDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Duration:</span>
              <span className="font-medium">21 days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Status:</span>
              <span className={`font-medium ${
                isActive ? 'text-green-600' : 'text-gray-600'
              }`}>
                {isActive ? 'Active' : 'Not started'}
              </span>
            </div>
            {challenge.notes && (
              <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Notes:</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{challenge.notes}</div>
              </div>
            )}
            {challenge.motivation && (
              <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Motivation:</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 italic">"{challenge.motivation}"</div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}