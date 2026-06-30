# CivicHeroAI

CivicHeroAI is a modern, AI-powered community civic reporting and engagement platform. It allows citizens to report local infrastructure issues (like potholes, broken streetlights, or trash accumulation), track issue progress, view reports on an interactive map, and earn badges or points for contributing to their communities.

## Features

- **Interactive Dashboard**: View recent issues, stats, and active reporters.
- **Report Issues**: Form to easily report new civic issues with descriptions, categories, severity, and photo uploads.
- **Interactive Issue Map**: View all reported issues dynamically mapped based on their location.
- **Community Leaderboard**: Gamification tracking points and badges earned by civic-minded citizens.
- **Analytics & Insights**: Graphical representation of issue statuses, category distributions, and monthly reports.
- **User Authentication**: Integrated with Supabase Auth for secure login and registration.

## Tech Stack

- **Frontend Framework**: React with TypeScript and Vite
- **Styling**: Tailwind CSS
- **Database / Backend**: Supabase
- **Icons**: Lucide React

---

## Getting Started

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### 2. Installation

Clone this repository and install the dependencies:

```bash
npm install
```

### 3. Environment Variables Setup

The application communicates with Supabase. To configure it:

1. Copy `.env.example` to create a `.env` file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your Supabase connection parameters:
   ```env
   VITE_SUPABASE_URL=https://your-supabase-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

### 4. Running the App Locally

To start the development server:

```bash
npm run dev
```
