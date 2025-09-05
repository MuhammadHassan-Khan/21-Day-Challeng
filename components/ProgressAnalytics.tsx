'use client'

import { motion } from 'framer-motion'
import { Challenge, DailyProgress, ChallengeStats } from '@/lib/types'
import { Bar, Line, Chart } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { TrendingUp, Calendar, Star, Target, Award } from 'lucide-react'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface ProgressAnalyticsProps {
  challenge: Challenge
  stats: ChallengeStats
  dailyProgress: DailyProgress[]
}

export default function ProgressAnalytics({ 
  challenge, 
  stats, 
  dailyProgress 
}: ProgressAnalyticsProps) {
  // Prepare data for charts
  const completionData = Array.from({ length: 21 }, (_, i) => {
    const day = i + 1
    const progress = dailyProgress.find(p => p.day === day)
    return {
      day,
      completed: progress?.completed ? 1 : 0,
      rating: progress?.rating || 0
    }
  })

  const weeklyData = Array.from({ length: 3 }, (_, week) => {
    const startDay = week * 7 + 1
    const endDay = Math.min(startDay + 6, 21)
    const weekProgress = dailyProgress.filter(p => p.day >= startDay && p.day <= endDay)
    const completedDays = weekProgress.filter(p => p.completed).length
    const averageRating = weekProgress.length > 0 
      ? weekProgress.reduce((sum, p) => sum + (p.rating || 0), 0) / weekProgress.length 
      : 0
    
    return {
      week: week + 1,
      completedDays,
      averageRating: Math.round(averageRating * 10) / 10
    }
  })

  // Chart configurations
  const completionChartData = {
    labels: completionData.map(d => `Day ${d.day}`),
    datasets: [
      {
        label: 'Completed',
        data: completionData.map(d => d.completed),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  }

  const ratingChartData = {
    labels: completionData.map(d => `Day ${d.day}`),
    datasets: [
      {
        label: 'Daily Rating',
        data: completionData.map(d => d.rating),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  }

  const weeklyCompletionData = {
    labels: ['Week 1', 'Week 2', 'Week 3'],
    datasets: [
      {
        label: 'Completed Days',
        data: weeklyData.map(w => w.completedDays),
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgba(168, 85, 247, 1)',
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  }

  const weeklyRatingData = {
    labels: ['Week 1', 'Week 2', 'Week 3'],
    datasets: [
      {
        label: 'Average Rating',
        data: weeklyData.map(w => w.averageRating),
        borderColor: 'rgba(245, 158, 11, 1)',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(245, 158, 11, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: 'rgb(107, 114, 128)'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 1,
        ticks: {
          stepSize: 1,
          callback: function(value: any) {
            return value === 1 ? 'Yes' : 'No'
          }
        }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        min: 0,
        max: 5,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const ratingChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const weeklyCompletionOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 7,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const weeklyRatingOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  const insights = [
    {
      title: 'Best Performance Week',
      value: weeklyData.reduce((best, week, index) => 
        week.completedDays > best.completedDays ? { ...week, week: index + 1 } : best
      ).week,
      icon: Award,
      color: 'text-purple-600',
      description: 'Most consistent week'
    },
    {
      title: 'Average Daily Rating',
      value: stats.averageRating > 0 ? `${stats.averageRating.toFixed(1)}/5` : 'N/A',
      icon: Star,
      color: 'text-yellow-600',
      description: 'Overall satisfaction'
    },
    {
      title: 'Completion Streak',
      value: `${stats.currentStreak} days`,
      icon: TrendingUp,
      color: 'text-green-600',
      description: 'Current momentum'
    },
    {
      title: 'Days to Go',
      value: `${21 - stats.completedDays} days`,
      icon: Target,
      color: 'text-blue-600',
      description: 'Remaining challenge'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Progress Analytics
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Detailed insights into your challenge performance
        </p>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                <insight.icon className={`w-5 h-5 ${insight.color}`} />
              </div>
              <div>
                <div className={`text-xl font-bold ${insight.color}`}>
                  {insight.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {insight.description}
                </div>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {insight.title}
            </h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Completion Chart */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Daily Completion Status
          </h3>
          <div className="h-64">
            <Bar data={completionChartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Daily Rating Trend */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Daily Rating Trend
          </h3>
          <div className="h-64">
            <Line data={ratingChartData} options={ratingChartOptions} />
          </div>
        </motion.div>

        {/* Weekly Completion */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Completion
          </h3>
          <div className="h-64">
            <Bar data={weeklyCompletionData} options={weeklyCompletionOptions} />
          </div>
        </motion.div>

        {/* Weekly Rating */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Average Rating
          </h3>
          <div className="h-64">
            <Line data={weeklyRatingData} options={weeklyRatingOptions} />
          </div>
        </motion.div>
      </div>

      {/* Detailed Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Completion Timeline */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Completion Timeline
          </h3>
          <div className="space-y-3">
            {completionData.map((day, index) => (
              <div key={day.day} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  day.completed 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {day.day}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    Day {day.day}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    {day.completed ? 'Completed' : 'Not completed'}
                    {day.rating > 0 && ` • Rating: ${day.rating}/5`}
                  </div>
                </div>
                {day.completed && (
                  <div className="text-green-500">
                    ✓
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Performance Summary */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Performance Summary
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Total Days:</span>
              <span className="font-semibold text-gray-900 dark:text-white">21</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Completed:</span>
              <span className="font-semibold text-green-600">{stats.completedDays}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Remaining:</span>
              <span className="font-semibold text-blue-600">{21 - stats.completedDays}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Completion Rate:</span>
              <span className="font-semibold text-purple-600">{stats.completionRate.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Current Streak:</span>
              <span className="font-semibold text-orange-600">{stats.currentStreak} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Longest Streak:</span>
              <span className="font-semibold text-indigo-600">{stats.longestStreak} days</span>
            </div>
            {stats.averageRating > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Average Rating:</span>
                <span className="font-semibold text-yellow-600">{stats.averageRating.toFixed(1)}/5</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}