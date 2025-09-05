import { Challenge, DailyProgress, ChallengeStats } from './types';

export const calculateChallengeStats = (
  challenge: Challenge,
  dailyProgress: DailyProgress[]
): ChallengeStats => {
  const totalDays = 21;
  const completedDays = dailyProgress.filter(progress => progress.completed).length;
  const completionRate = (completedDays / totalDays) * 100;
  
  // Calculate current streak
  let currentStreak = 0;
  for (let i = totalDays - 1; i >= 0; i--) {
    const dayProgress = dailyProgress.find(p => p.day === i + 1);
    if (dayProgress?.completed) {
      currentStreak++;
    } else {
      break;
    }
  }
  
  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 0;
  for (let i = 1; i <= totalDays; i++) {
    const dayProgress = dailyProgress.find(p => p.day === i);
    if (dayProgress?.completed) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }
  
  // Calculate average rating
  const completedWithRatings = dailyProgress.filter(p => p.completed && p.rating);
  const averageRating = completedWithRatings.length > 0
    ? completedWithRatings.reduce((sum, p) => sum + (p.rating || 0), 0) / completedWithRatings.length
    : 0;
  
  return {
    totalDays,
    completedDays,
    currentStreak,
    longestStreak,
    averageRating,
    completionRate
  };
};

export const getDaysRemaining = (endDate: string): number => {
  const today = new Date();
  const end = new Date(endDate);
  const diffTime = end.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};

export const isChallengeActive = (startDate: string, endDate: string): boolean => {
  const today = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  return today >= start && today <= end;
};

export const isChallengeCompleted = (endDate: string): boolean => {
  const today = new Date();
  const end = new Date(endDate);
  return today > end;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getDayOfWeek = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
};

export const generateChallengeId = (): string => {
  return `challenge_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateProgressId = (challengeId: string, day: number): string => {
  return `progress_${challengeId}_day_${day}`;
};

export const exportToPDF = async (challenge: Challenge, stats: ChallengeStats, dailyProgress: DailyProgress[]) => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(20);
  doc.text('21-Day Challenge Report', 20, 20);
  
  // Challenge details
  doc.setFontSize(12);
  doc.text(`Challenge: ${challenge.title}`, 20, 40);
  doc.text(`Description: ${challenge.description}`, 20, 50);
  doc.text(`Start Date: ${formatDate(challenge.startDate)}`, 20, 60);
  doc.text(`End Date: ${formatDate(challenge.endDate)}`, 20, 70);
  
  // Stats
  doc.text(`Completion Rate: ${stats.completionRate.toFixed(1)}%`, 20, 90);
  doc.text(`Days Completed: ${stats.completedDays}/21`, 20, 100);
  doc.text(`Current Streak: ${stats.currentStreak} days`, 20, 110);
  doc.text(`Longest Streak: ${stats.longestStreak} days`, 20, 120);
  doc.text(`Average Rating: ${stats.averageRating.toFixed(1)}/5`, 20, 130);
  
  // Daily progress
  doc.text('Daily Progress:', 20, 150);
  let yPos = 160;
  for (let day = 1; day <= 21; day++) {
    const progress = dailyProgress.find(p => p.day === day);
    const status = progress?.completed ? '✓' : '✗';
    const rating = progress?.rating ? ` (${progress.rating}/5)` : '';
    doc.text(`Day ${day}: ${status}${rating}`, 20, yPos);
    yPos += 5;
  }
  
  doc.save(`challenge-report-${challenge.title.replace(/\s+/g, '-').toLowerCase()}.pdf`);
};