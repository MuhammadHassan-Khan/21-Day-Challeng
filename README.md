# 21-Day Challenge Dashboard

A modern, interactive web application for tracking personal 21-day challenges and building lasting habits. Built with Next.js, React, Tailwind CSS, and Firebase.

![21-Day Challenge Dashboard](https://via.placeholder.com/800x400/0ea5e9/ffffff?text=21-Day+Challenge+Dashboard)

## 🌟 Features

### Core Functionality
- **Goal Setting**: Create detailed 21-day challenges with descriptions, start dates, and motivational notes
- **Daily Tracking**: Interactive 21-day grid to mark daily progress with ratings and notes
- **Progress Visualization**: Beautiful charts and analytics showing completion rates, streaks, and trends
- **Real-time Updates**: Instant feedback and progress tracking

### User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Smooth Animations**: Engaging micro-interactions powered by Framer Motion
- **Accessibility**: Built with ARIA labels and keyboard navigation support

### Motivational Features
- **Achievement Badges**: Unlock badges for milestones like 7-day streaks, perfect weeks, and completion
- **Daily Quotes**: Inspirational quotes that update automatically
- **Progress Messages**: Personalized encouragement based on your progress
- **Streak Tracking**: Visual streak counters to maintain momentum

### Analytics & Insights
- **Completion Charts**: Bar charts showing daily completion status
- **Rating Trends**: Line graphs tracking your daily satisfaction ratings
- **Weekly Performance**: Overview of progress across the 3-week period
- **Detailed Statistics**: Comprehensive breakdown of your challenge performance

### Additional Features
- **PDF Export**: Generate and download progress reports
- **Social Sharing**: Share your progress with others
- **Local Storage**: Data persists between sessions (demo mode)
- **Firebase Integration**: Ready for real-time data synchronization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Firebase account (optional, for data persistence)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 21-day-challenge-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables** (optional)
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Configure Firebase** (optional)
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication and Firestore
   - Copy your config to `lib/firebase.ts`

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### Creating a Challenge
1. Click "Start My 21-Day Challenge" on the homepage
2. Fill in your goal details:
   - **Goal Title**: What you want to achieve (e.g., "Exercise for 30 minutes daily")
   - **Description**: Detailed explanation of your goal
   - **Start Date**: When you want to begin
   - **Notes**: Additional requirements or tips
   - **Motivation**: What drives you to achieve this goal

### Tracking Progress
1. **Daily Check-in**: Mark each day as complete when you've done your goal
2. **Rate Your Day**: Give yourself a 1-5 star rating for how well you did
3. **Add Notes**: Record thoughts, challenges, or wins for the day
4. **View Progress**: Check your completion rate, streaks, and analytics

### Understanding Analytics
- **Overview Tab**: Quick stats and today's check-in
- **Daily Progress Tab**: 21-day grid with detailed day tracking
- **Analytics Tab**: Charts and insights about your performance

## 🛠️ Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: UI library with hooks and functional components
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth interactions

### Data Visualization
- **Chart.js**: Charting library for analytics
- **React Chart.js 2**: React wrapper for Chart.js

### Backend & Storage
- **Firebase**: Authentication and real-time database
- **Local Storage**: Fallback for demo mode

### UI Components
- **Lucide React**: Beautiful icon library
- **React Hot Toast**: Notification system
- **Next Themes**: Dark/light mode support

### Utilities
- **jsPDF**: PDF generation for reports
- **html2canvas**: Screenshot capture for sharing

## 📁 Project Structure

```
21-day-challenge-dashboard/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Dashboard.tsx      # Main dashboard
│   ├── GoalForm.tsx       # Goal creation form
│   ├── ChecklistGrid.tsx  # 21-day tracking grid
│   ├── OverviewSection.tsx # Overview stats
│   ├── ProgressAnalytics.tsx # Charts and analytics
│   ├── MotivationalSection.tsx # Badges and quotes
│   └── Header.tsx         # Navigation header
├── lib/                   # Utility functions
│   ├── firebase.ts        # Firebase configuration
│   ├── types.ts           # TypeScript interfaces
│   ├── utils.ts           # Helper functions
│   └── motivationalData.ts # Quotes and badges
├── public/                # Static assets
└── README.md             # This file
```

## 🎨 Customization

### Themes
The app supports light and dark themes. You can customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom primary colors
      }
    }
  }
}
```

### Motivational Content
Add your own quotes and badges in `lib/motivationalData.ts`:

```typescript
export const motivationalQuotes: MotivationalQuote[] = [
  {
    text: "Your custom quote",
    author: "Author Name",
    category: "motivation"
  }
]
```

### Challenge Duration
To change from 21 days to a different duration, update the constants in `lib/utils.ts` and `components/ChecklistGrid.tsx`.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure redirects for client-side routing

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style
- ESLint configuration included
- TypeScript strict mode enabled
- Prettier recommended for code formatting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Chart.js](https://www.chartjs.org/) for beautiful data visualization
- [Lucide](https://lucide.dev/) for the beautiful icons

## 📞 Support

If you have any questions or need help, please:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed description
3. Contact the maintainers

---

**Happy habit building! 🎯**