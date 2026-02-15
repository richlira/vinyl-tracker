# Vinyl Collection Tracker

A modern web application to track and manage your vinyl record collection, built with Next.js 15, TypeScript, and shadcn/ui.

## Features

- 📀 **Vinyl Management**: Add, view, and delete vinyl records from your collection
- 📊 **Statistics Dashboard**: View total vinyls, top genre, and collection growth timeline
- 🎨 **Filtering**: Filter by genre and decade
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 🎯 **Modern UI**: Beautiful, responsive design with shadcn/ui components

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/vinyl-tracker.git
cd vinyl-tracker
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
vinyl-tracker/
├── data/
│   └── vinyls.json          # Vinyl collection data
├── src/
│   ├── app/
│   │   ├── api/vinyls/      # API routes for CRUD operations
│   │   ├── layout.tsx       # Root layout with theme provider
│   │   └── page.tsx         # Main page
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── DarkModeToggle.tsx
│   │   ├── FilterBar.tsx
│   │   ├── StatsDashboard.tsx
│   │   ├── VinylCard.tsx
│   │   ├── VinylForm.tsx
│   │   └── theme-provider.tsx
│   └── lib/
│       ├── types.ts         # TypeScript type definitions
│       └── utils.ts         # Utility functions
└── package.json
\`\`\`

## API Routes

- `GET /api/vinyls` - Get all vinyls
- `POST /api/vinyls` - Add a new vinyl
- `GET /api/vinyls/[id]` - Get a specific vinyl
- `PUT /api/vinyls/[id]` - Update a vinyl
- `DELETE /api/vinyls/[id]` - Delete a vinyl

## License

MIT
