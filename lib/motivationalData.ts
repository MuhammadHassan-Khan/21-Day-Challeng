import { MotivationalQuote, Badge } from './types';

export const motivationalQuotes: MotivationalQuote[] = [
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
    category: "motivation"
  },
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
    category: "consistency"
  },
  {
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    category: "action"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    category: "persistence"
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
    category: "courage"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "persistence"
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
    category: "growth"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "dreams"
  },
  {
    text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    author: "Zig Ziglar",
    category: "growth"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "passion"
  }
];

export const badges: Badge[] = [
  {
    id: 'first-day',
    name: 'Getting Started',
    description: 'Complete your first day',
    icon: '🚀',
    requirement: { type: 'completion', value: 1 }
  },
  {
    id: 'three-day-streak',
    name: 'Building Momentum',
    description: 'Complete 3 days in a row',
    icon: '🔥',
    requirement: { type: 'streak', value: 3 }
  },
  {
    id: 'one-week',
    name: 'One Week Warrior',
    description: 'Complete 7 days',
    icon: '💪',
    requirement: { type: 'completion', value: 7 }
  },
  {
    id: 'two-week-streak',
    name: 'Consistency Champion',
    description: 'Complete 14 days in a row',
    icon: '🏆',
    requirement: { type: 'streak', value: 14 }
  },
  {
    id: 'perfect-week',
    name: 'Perfect Week',
    description: 'Complete 7 days with 5-star ratings',
    icon: '⭐',
    requirement: { type: 'rating', value: 5 }
  },
  {
    id: 'challenge-complete',
    name: 'Challenge Master',
    description: 'Complete all 21 days',
    icon: '🎯',
    requirement: { type: 'completion', value: 21 }
  }
];

export const getRandomQuote = (): MotivationalQuote => {
  return motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
};

export const getQuoteByCategory = (category: string): MotivationalQuote => {
  const categoryQuotes = motivationalQuotes.filter(quote => quote.category === category);
  return categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
};