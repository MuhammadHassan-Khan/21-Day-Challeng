'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Challenge, DailyProgress, ChallengeStats } from '@/lib/types'
import { getRandomQuote, badges } from '@/lib/motivationalData'
import { Trophy, Star, Target, Zap, Heart, Award } from 'lucide-react'

interface MotivationalSectionProps {
  challenge: Challenge
  stats: ChallengeStats
  dailyProgress: DailyProgress[]
}

export default function MotivationalSection({ 
  challenge, 
  stats, 
  dailyProgress 
}: MotivationalSectionProps) {
  const [currentQuote, setCurrentQuote] = useState(getRandomQuote())
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([])

  // Check for unlocked badges
  useEffect(() => {
    const unlocked: string[] = []
    
    badges.forEach(badge => {
      let isUnlocked = false
      
      switch (badge.requirement.type) {
        case 'completion':
          isUnlocked = stats.completedDays >= badge.requirement.value
          break
        case 'streak':
          isUnlocked = stats.currentStreak >= badge.requirement.value
          break
        case 'rating':
          isUnlocked = stats.averageRating >= badge.requirement.value
          break
      }
      
      if (isUnlocked) {
        unlocked.push(badge.id)
      }
    })
    
    setUnlockedBadges(unlocked)
  }, [stats])

  // Update quote periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(getRandomQuote())
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const getMotivationalMessage = () => {
    const completionRate = stats.completionRate
    
    if (completionRate === 100) {
      return {
        title: "🎉 Congratulations!",
        message: "You've completed your 21-day challenge! You're a true champion!",
        color: "text-green-600",
        bgColor: "bg-green-50 dark:bg-green-900/20"
      }
    } else if (completionRate >= 80) {
      return {
        title: "🔥 Almost There!",
        message: "You're in the final stretch! Keep pushing forward!",
        color: "text-orange-600",
        bgColor: "bg-orange-50 dark:bg-orange-900/20"
      }
    } else if (completionRate >= 50) {
      return {
        title: "💪 Great Progress!",
        message: "You're halfway through! You've got this!",
        color: "text-blue-600",
        bgColor: "bg-blue-50 dark:bg-blue-900/20"
      }
    } else if (completionRate >= 25) {
      return {
        title: "🚀 Building Momentum!",
        message: "You're getting into the groove! Keep it up!",
        color: "text-purple-600",
        bgColor: "bg-purple-50 dark:bg-purple-900/20"
      }
    } else if (stats.completedDays > 0) {
      return {
        title: "🌟 Getting Started!",
        message: "Every journey begins with a single step. You're on your way!",
        color: "text-indigo-600",
        bgColor: "bg-indigo-50 dark:bg-indigo-900/20"
      }
    } else {
      return {
        title: "🎯 Ready to Begin?",
        message: "Your 21-day transformation starts today!",
        color: "text-gray-600",
        bgColor: "bg-gray-50 dark:bg-gray-800"
      }
    }
  }

  const motivational = getMotivationalMessage()

  const getStreakMessage = () => {
    if (stats.currentStreak === 0) {
      return "Start your streak today!"
    } else if (stats.currentStreak === 1) {
      return "Great start! Keep it going!"
    } else if (stats.currentStreak < 7) {
      return "Building momentum! Don't break the chain!"
    } else if (stats.currentStreak < 14) {
      return "One week strong! You're on fire!"
    } else if (stats.currentStreak < 21) {
      return "Two weeks in! Almost there!"
    } else {
      return "Perfect streak! You're unstoppable!"
    }
  }

  return (
    <div className="space-y-8">
      {/* Motivational Quote */}
      <motion.div 
        className="card text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-4">
          <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Daily Motivation
          </h3>
        </div>
        
        <blockquote className="text-xl italic text-gray-700 dark:text-gray-300 mb-4">
          "{currentQuote.text}"
        </blockquote>
        <cite className="text-sm text-gray-500 dark:text-gray-400">
          — {currentQuote.author}
        </cite>
      </motion.div>

      {/* Progress Message */}
      <motion.div 
        className={`card ${motivational.bgColor} border-2 border-current`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-center">
          <h3 className={`text-2xl font-bold ${motivational.color} mb-2`}>
            {motivational.title}
          </h3>
          <p className={`text-lg ${motivational.color} mb-4`}>
            {motivational.message}
          </p>
          
          {stats.currentStreak > 0 && (
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-gray-700 dark:text-gray-300">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>{stats.currentStreak} day streak</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {getStreakMessage()}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Badges Section */}
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Achievements
          </h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({unlockedBadges.length}/{badges.length})
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id)
            
            return (
              <motion.div
                key={badge.id}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  isUnlocked
                    ? 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-300 dark:border-yellow-700'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`text-2xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
                    {badge.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${
                      isUnlocked 
                        ? 'text-gray-900 dark:text-white' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {badge.name}
                    </h4>
                    <p className={`text-sm ${
                      isUnlocked 
                        ? 'text-gray-600 dark:text-gray-300' 
                        : 'text-gray-400 dark:text-gray-500'
                    }`}>
                      {badge.description}
                    </p>
                  </div>
                  {isUnlocked && (
                    <Star className="w-5 h-5 text-yellow-500" />
                  )}
                </div>
                
                <div className={`text-xs ${
                  isUnlocked 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {badge.requirement.type === 'completion' && `${badge.requirement.value} days completed`}
                  {badge.requirement.type === 'streak' && `${badge.requirement.value} day streak`}
                  {badge.requirement.type === 'rating' && `${badge.requirement.value} star average`}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Tips and Encouragement */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {/* Success Tips */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Success Tips
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Set a specific time each day for your goal</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Track your progress daily to stay motivated</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Celebrate small wins along the way</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Don't worry about perfection, focus on consistency</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">•</span>
              <span>Share your progress with others for accountability</span>
            </li>
          </ul>
        </div>

        {/* Encouragement */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              You're Doing Great!
            </h3>
          </div>
          <div className="space-y-3">
            <p className="text-gray-600 dark:text-gray-300">
              Remember, building habits takes time and patience. Every day you complete 
              your goal is a step closer to making it a permanent part of your life.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              If you miss a day, don't give up! The key is to get back on track as 
              soon as possible and keep moving forward.
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-3">
              <p className="text-sm text-primary-800 dark:text-primary-200 font-medium">
                💡 Pro tip: The first week is usually the hardest. Once you get past 
                day 7, you'll start to feel the momentum building!
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}