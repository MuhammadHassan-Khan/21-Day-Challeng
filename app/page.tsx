'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import GoalForm from '@/components/GoalForm'
import Dashboard from '@/components/Dashboard'
import { Challenge, DailyProgress } from '@/lib/types'
import { getRandomQuote } from '@/lib/motivationalData'

export default function Home() {
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [dailyProgress, setDailyProgress] = useState<DailyProgress[]>([])
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentQuote, setCurrentQuote] = useState(getRandomQuote())

  // Load data from localStorage on mount
  useEffect(() => {
    const savedChallenge = localStorage.getItem('challenge')
    const savedProgress = localStorage.getItem('dailyProgress')
    
    if (savedChallenge) {
      setChallenge(JSON.parse(savedChallenge))
    }
    if (savedProgress) {
      setDailyProgress(JSON.parse(savedProgress))
    }
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (challenge) {
      localStorage.setItem('challenge', JSON.stringify(challenge))
    }
  }, [challenge])

  useEffect(() => {
    if (dailyProgress.length > 0) {
      localStorage.setItem('dailyProgress', JSON.stringify(dailyProgress))
    }
  }, [dailyProgress])

  // Update quote every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(getRandomQuote())
    }, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  const handleGoalSubmit = (newChallenge: Challenge) => {
    setChallenge(newChallenge)
    setDailyProgress([])
  }

  const handleProgressUpdate = (updatedProgress: DailyProgress[]) => {
    setDailyProgress(updatedProgress)
  }

  const handleChallengeReset = () => {
    setChallenge(null)
    setDailyProgress([])
    localStorage.removeItem('challenge')
    localStorage.removeItem('dailyProgress')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header 
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        isMenuOpen={isMenuOpen}
      />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!challenge ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Hero Section */}
            <div className="text-center mb-12">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Transform Your Life in{' '}
                <span className="text-gradient">21 Days</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Build lasting habits and achieve your goals with our interactive challenge dashboard. 
                Track your progress, stay motivated, and celebrate your success.
              </motion.p>

              {/* Motivational Quote */}
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 max-w-2xl mx-auto"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <blockquote className="text-lg italic text-gray-700 dark:text-gray-300 mb-2">
                  "{currentQuote.text}"
                </blockquote>
                <cite className="text-sm text-gray-500 dark:text-gray-400">
                  — {currentQuote.author}
                </cite>
              </motion.div>
            </div>

            {/* Goal Form */}
            <GoalForm onSubmit={handleGoalSubmit} />
          </motion.div>
        ) : (
          <Dashboard 
            challenge={challenge}
            dailyProgress={dailyProgress}
            onProgressUpdate={handleProgressUpdate}
            onChallengeReset={handleChallengeReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            Built with ❤️ using Next.js, React, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}