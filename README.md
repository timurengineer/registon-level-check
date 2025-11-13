# 🎓 Registon English Level Check

A modern, interactive English proficiency testing platform built with Next.js 15, React 19, and TypeScript. This application helps students assess their English language level through adaptive testing.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19.2-blue)](https://reactjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com/)

## ✨ Features

- 📝 **Adaptive Testing**: Progressive difficulty levels (Beginner → Pre-Intermediate → Intermediate)
- 💾 **State Persistence**: Redux-based state management with localStorage
- 📊 **Google Sheets Integration**: Automatic result saving to Google Sheets
- 🎨 **Responsive Design**: Mobile-first design with Tailwind CSS
- 🌐 **SEO Optimized**: Complete metadata and sitemap configuration
- ⚡ **Fast Performance**: Optimized with Next.js 15 App Router
- 🔒 **Type Safety**: Full TypeScript implementation
- 📱 **PWA Ready**: Includes manifest.json for progressive web app

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun package manager
- Google Cloud account (for Google Sheets integration)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/timurengineer/registon-level-check.git
cd registon-level-check
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-google-sheet-id-here
```

**Setting up Google Sheets API:**

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google Sheets API
4. Create a Service Account
5. Download the JSON credentials file
6. Extract `client_email` and `private_key` from the JSON file
7. Create a Google Sheet and share it with the service account email (Editor access)
8. Copy the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID/edit`

9. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
registon-level-check/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   └── save-result/      # Google Sheets integration
│   ├── result/               # Test results page
│   ├── review/               # Answer review page
│   ├── test/[level]/         # Dynamic test pages
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── providers.tsx         # Redux provider
├── components/               # React components
│   └── ui/                   # Reusable UI components
├── lib/                      # Utility functions
│   ├── questions.ts          # Test questions and logic
│   ├── validation.ts         # Zod schemas
│   ├── localStorage.ts       # State persistence
│   └── env.ts                # Environment validation
├── store/                    # Redux store
│   ├── store.ts              # Store configuration
│   ├── userSlice.ts          # User state slice
│   └── hooks.ts              # Typed Redux hooks
├── public/                   # Static assets
└── .env.local               # Environment variables (create this)
```

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15.5 (App Router)
- **UI Library**: React 19.2
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 4.1
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Notifications**: Sonner (Toast notifications)

### State Management

- **Redux Toolkit**: Global state management
- **React Redux**: React bindings for Redux
- **localStorage**: Client-side persistence

### Backend & Integration

- **API Routes**: Next.js API routes
- **Database**: Google Sheets (via googleapis)
- **Validation**: Zod schema validation

### Development Tools

- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 🎯 How It Works

1. **User Registration**: Enter full name and phone number
2. **Adaptive Testing**: Start with Beginner level
3. **Progress Tracking**: Pass with 75% or higher to advance
4. **Result Saving**: Automatic submission to Google Sheets
5. **Review Answers**: Check correct/incorrect answers
6. **Retry Option**: Restart test anytime

### Test Levels

- **Beginner**: Basic English skills (20 questions)
- **Pre-Intermediate**: Elementary to intermediate (20 questions)
- **Intermediate**: Intermediate level (20 questions)

## 📝 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- Render

## 🔒 Environment Variables

| Variable | Description | Required |
| --- | --- | --- |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account email from Google Cloud | Yes |
| `GOOGLE_PRIVATE_KEY` | Private key from service account JSON | Yes |
| `GOOGLE_SHEET_ID` | Target Google Sheet ID | Yes |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👨‍💻 Author

**Registon Language Center**

- Website: [Registon LC](https://registon-level-check.vercel.app)
- Telegram: [@registan_buxoro](https://t.me/registan_buxoro)
- Instagram: [@registan.bukhara](https://www.instagram.com/registan.bukhara)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Google APIs](https://github.com/googleapis/google-api-nodejs-client) - Google Sheets integration

## 📞 Support

For support, email support@registonlc.com or join our Telegram channel.

---

Made with ❤️ by Registon Language Center
