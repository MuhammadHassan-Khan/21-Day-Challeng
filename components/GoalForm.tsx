'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Calendar, FileText, Heart, ArrowRight } from 'lucide-react'
import { Challenge } from '@/lib/types'
import { generateChallengeId } from '@/lib/utils'

interface GoalFormProps {
  onSubmit: (challenge: Challenge) => void
}

export default function GoalForm({ onSubmit }: GoalFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    notes: '',
    motivation: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Goal title is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Goal description is required'
    }
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required'
    } else {
      const startDate = new Date(formData.startDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (startDate < today) {
        newErrors.startDate = 'Start date cannot be in the past'
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const startDate = new Date(formData.startDate)
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 20) // 21 days total

    const challenge: Challenge = {
      id: generateChallengeId(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      notes: formData.notes.trim() || undefined,
      motivation: formData.motivation.trim() || undefined,
      createdAt: new Date().toISOString(),
      userId: 'demo-user' // In a real app, this would come from auth
    }

    onSubmit(challenge)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const getMinDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="max-w-2xl mx-auto"
    >
      <div className="card">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mx-auto mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Set Your 21-Day Challenge
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Define your goal and start your transformation journey
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Goal Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What's your main goal? *
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="e.g., Exercise for 30 minutes daily"
              className={`input-field ${errors.title ? 'border-red-500 focus:ring-red-500' : ''}`}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && (
              <p id="title-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.title}
              </p>
            )}
          </div>

          {/* Goal Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Describe your goal in detail *
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Be specific about what you want to achieve and why it matters to you..."
              rows={3}
              className={`input-field resize-none ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
              aria-describedby={errors.description ? 'description-error' : undefined}
            />
            {errors.description && (
              <p id="description-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.description}
              </p>
            )}
          </div>

          {/* Start Date */}
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              When do you want to start? *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                id="startDate"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                min={getMinDate()}
                className={`input-field pl-10 ${errors.startDate ? 'border-red-500 focus:ring-red-500' : ''}`}
                aria-describedby={errors.startDate ? 'startDate-error' : undefined}
              />
            </div>
            {errors.startDate && (
              <p id="startDate-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.startDate}
              </p>
            )}
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Additional notes (optional)
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Any specific requirements, tips, or reminders..."
                rows={2}
                className="input-field pl-10 resize-none"
              />
            </div>
          </div>

          {/* Motivation */}
          <div>
            <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What motivates you? (optional)
            </label>
            <div className="relative">
              <Heart className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                id="motivation"
                value={formData.motivation}
                onChange={(e) => handleInputChange('motivation', e.target.value)}
                placeholder="Write down what drives you to achieve this goal..."
                rows={2}
                className="input-field pl-10 resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full btn-primary flex items-center justify-center space-x-2 py-3 text-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Start My 21-Day Challenge</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </form>

        {/* Tips */}
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h3 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
            💡 Tips for Success
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Be specific and measurable with your goal</li>
            <li>• Choose a realistic start date</li>
            <li>• Write down your motivation to stay focused</li>
            <li>• Break down complex goals into daily actions</li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}