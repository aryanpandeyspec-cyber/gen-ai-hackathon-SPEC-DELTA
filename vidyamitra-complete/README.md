# VidyaMitra: The Intelligent Career Agent

A complete full-stack TypeScript application for intelligent career guidance, skill assessment, and interview preparation.

## 🎯 Quick Start Guide

### Prerequisites
- **Node.js 18+** installed on your system
- **VS Code** (recommended) or any code editor
- **Terminal/Command Prompt**

### Step 1: Extract & Open

1. Extract the ZIP file to your desired location
2. Open the folder in VS Code:
   ```bash
   cd vidyamitra-complete
   code .
   ```

### Step 2: Install Dependencies

Open the integrated terminal in VS Code (`Ctrl + ``) and run:

```bash
npm install
```

This will install all dependencies for both client and server.

### Step 3: Run the Application

```bash
npm run dev
```

This single command starts:
- **Backend API** on `http://localhost:3000`
- **Frontend** on `http://localhost:5173`

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### Demo Credentials

```
Email: demo@vidyamitra.com
Password: demo123
```

Or create a new account using the Register page.

## 📁 Project Structure

```
vidyamitra-complete/
├── client/               # React frontend
│   └── src/
│       ├── components/   # Reusable UI components
│       │   ├── layout/   # Layout components
│       │   └── common/   # Common components
│       ├── pages/        # Page components
│       ├── services/     # API services
│       ├── utils/        # Utility functions
│       ├── App.tsx       # Main app
│       └── main.tsx      # Entry point
├── server/               # Express backend
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── models/           # Data models
│   ├── middleware/       # Auth middleware
│   └── index.ts          # Server entry
├── shared/               # Shared types
│   └── types.ts          # TypeScript interfaces
└── package.json          # Dependencies & scripts
```

## 🚀 Features

### ✅ Implemented Features

1. **Authentication**
   - Email/password registration and login
   - JWT-based session management
   - Protected routes

2. **Dashboard**
   - Overview of career journey
   - Quick access to all modules
   - Recent activity tracking

3. **Resume Management**
   - Upload existing resume (PDF/DOCX)
   - Build resume from scratch
   - AI-powered resume analysis
   - Template selection

4. **Career Planning**
   - Domain selection (IT, Finance, etc.)
   - Job role exploration
   - Eligibility assessment
   - Personalized learning plans

5. **Quiz Module**
   - Topic selection
   - Difficulty levels
   - Instant feedback
   - Performance tracking

6. **Mock Interview**
   - Multi-round practice
   - Technical, Managerial, HR rounds
   - Real-time feedback
   - Improvement suggestions

7. **Progress Tracking**
   - Quiz history
   - Interview analytics
   - Learning streak
   - Skill acquisition

8. **Job Opportunities**
   - Matched job listings
   - Detailed job descriptions
   - Application links

## 🛠️ Development

### Available Scripts

```bash
# Development (runs both client and server)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Preview production build
npm run preview
```

### Environment Variables

The application works out-of-the-box with default settings. For customization, create a `.env` file:

```env
PORT=3000
JWT_SECRET=your-secret-key
NODE_ENV=development

# Optional API keys (not required, mock data used)
OPENAI_API_KEY=
YOUTUBE_API_KEY=
NEWS_API_KEY=
```

## 📝 Usage Guide

### 1. First Time Setup

1. **Register**: Create a new account
2. **Login**: Access the dashboard
3. **Start Career Journey**: Choose to upload resume or build one

### 2. Resume Analysis

- Upload your resume (PDF/DOCX) OR
- Build a new resume using the step-by-step form
- Get AI-powered analysis with:
  - Overall profile score
  - Identified skills
  - Strengths
  - Recommendations

### 3. Career Path Selection

1. Select your domain (IT, Finance, etc.)
2. Choose a job role
3. View eligibility check results
4. Get personalized recommendations

### 4. Learning Plan

- 4-week structured learning journey
- Weekly objectives and tasks
- Curated learning resources
- Progress tracking

### 5. Take Quizzes

1. Select topic (JavaScript, Python, React, etc.)
2. Choose difficulty (Easy/Medium/Hard)
3. Set number of questions
4. Take quiz and get instant results

### 6. Practice Interviews

1. Start interview session
2. Answer questions in 3 rounds:
   - Technical Round
   - Managerial Round
   - HR Round
3. Get detailed feedback after each answer
4. Review overall performance summary

### 7. Track Progress

- View quiz history and scores
- See interview practice results
- Monitor learning streak
- Track skill acquisition

### 8. Browse Jobs

- View matched job opportunities
- See match scores based on your skills
- Access application links

## 🎨 Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Data visualization

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 🔧 Configuration

### Port Configuration

**Frontend** (Vite): Port 5173 (configured in `vite.config.ts`)  
**Backend** (Express): Port 3000 (configured in `.env` or defaults to 3000)

To change ports:
1. Backend: Edit `PORT` in `.env`
2. Frontend: Edit `server.port` in `vite.config.ts`

### API Proxy

Frontend API calls are proxied to the backend automatically. Configuration in `vite.config.ts`:

```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true,
  },
}
```

## 🧪 Mock Data

The application uses realistic mock data for all features:

- **Resume Analysis**: Simulated AI analysis with scores and recommendations
- **Learning Plans**: Pre-structured 4-week learning journeys
- **Quiz Questions**: Question banks for multiple topics
- **Interview Feedback**: Intelligent feedback based on answer characteristics
- **Job Listings**: Sample job opportunities with match scores

To integrate real APIs later, update the service files in `server/services/`.

## 🔐 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Input validation
- CORS configuration
- Environment variable management

## 📦 Building for Production

```bash
# Build both client and server
npm run build

# This creates:
# - dist/client/ - Frontend production build
# - dist/server/ - Compiled TypeScript server

# Start production server
npm start
```

The production server serves both API and static frontend files.

## 🆘 Troubleshooting

### Port Already in Use

If ports 3000 or 5173 are occupied:

1. Change backend port in `.env`: `PORT=3001`
2. Change frontend port in `vite.config.ts`: `server: { port: 5174 }`
3. Update proxy target in `vite.config.ts` to match new backend port

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### TypeScript Errors

```bash
# Ensure you're using Node 18+
node --version

# Clean and rebuild
npm run build
```

### Cannot Access After Build

Make sure you're in the project root when running:
```bash
npm start
```

And access via `http://localhost:3000` (backend port) in production mode.

## 🚧 Future Enhancements

### Ready for Integration

The codebase is structured to easily integrate:

1. **Real AI Services**
   - OpenAI API for resume analysis
   - Interview question generation
   - Personalized feedback

2. **Database**
   - PostgreSQL or MongoDB
   - User data persistence
   - Analytics storage

3. **External APIs**
   - YouTube API for learning resources
   - Job boards (LinkedIn, Indeed)
   - News APIs for industry updates

4. **Advanced Features**
   - Voice interview mode
   - Video responses
   - Collaborative features
   - Real-time notifications

## 📄 License

MIT License - Free to use and modify for your projects.

## 💡 Tips for Best Experience

1. **Use Chrome/Firefox** for best compatibility
2. **Keep Dev Tools open** to see API calls and debug
3. **Try all features** - they're all fully functional with mock data
4. **Check the console** for helpful development logs
5. **Experiment with code** - it's well-structured for learning

## 🙋 Support

For issues or questions:
1. Check this README thoroughly
2. Review code comments
3. Inspect browser console for errors
4. Check VS Code terminal for server errors

---

**Happy Learning with VidyaMitra! 🎓**
