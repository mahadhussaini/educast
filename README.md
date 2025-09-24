# 🎓 EduCast - Live Class Portal

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A comprehensive, enterprise-grade **Live Learning Management System** built with modern web technologies. EduCast provides a complete educational platform with real-time video classes, interactive features, and advanced management tools for both instructors and students.

## 🌟 Key Features

### 📚 **Core Learning Platform**
- **Real-time Video Classes** - WebRTC-powered live streaming with screen sharing
- **Interactive Whiteboard** - Collaborative drawing and annotation tools
- **Live Chat & Reactions** - Real-time messaging with emoji reactions
- **Hand Raising System** - Student participation controls
- **Recording & Playback** - Automated session recording with on-demand viewing

### 👨‍🏫 **Instructor Dashboard**
- **Class Management** - Create, schedule, and manage live sessions
- **Assignment System** - Create, grade, and track student assignments
- **Analytics & Insights** - Comprehensive performance metrics and reporting
- **Student Progress** - Track individual and class-wide progress
- **Calendar Integration** - Sync with Google Calendar, Outlook, and more

### 🎓 **Student Experience**
- **Course Enrollment** - Browse and enroll in available classes
- **Live Participation** - Join interactive live sessions
- **Assignment Submission** - Upload and submit coursework
- **Progress Tracking** - Monitor learning progress and achievements
- **Certificate Generation** - Earn and download completion certificates

### 💬 **Community Features**
- **Discussion Forums** - Threaded discussions for each class
- **Resource Library** - Shared study materials and references
- **Peer Interaction** - Connect with fellow learners
- **Q&A Sessions** - Ask questions and get instructor responses

### 📊 **Advanced Analytics**
- **Performance Metrics** - Detailed analytics for instructors
- **Engagement Tracking** - Monitor student participation
- **Revenue Analytics** - Track platform monetization
- **Progress Reports** - Comprehensive learning analytics

## 🛠️ Technology Stack

### **Frontend**
- **React 18.3** - Modern React with hooks and concurrent features
- **TypeScript 5.6** - Full type safety and enhanced developer experience
- **Vite 7.1** - Fast build tool with HMR and optimized production builds
- **Tailwind CSS 3.4** - Utility-first CSS framework for responsive design
- **React Router 6** - Client-side routing with protected routes

### **Real-time Features**
- **WebRTC** - Peer-to-peer video/audio communication
- **Socket.io** - Real-time bidirectional communication
- **WebSocket** - Low-latency real-time updates

### **State Management**
- **React Context API** - Global state management
- **Custom Hooks** - Reusable stateful logic
- **Local Storage** - Persistent user sessions

### **UI/UX**
- **Responsive Design** - Mobile-first approach with full device support
- **Accessibility** - WCAG compliant with keyboard navigation
- **Dark/Light Themes** - Theme system ready for implementation
- **Custom Components** - Reusable UI component library

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm (comes with Node.js)
- **Git** for version control
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/educast.git
   cd educast
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📖 Usage Guide

### For Students
1. **Sign Up/Login** - Create account or login with existing credentials
2. **Browse Classes** - Explore available live classes and courses
3. **Enroll** - Join classes that interest you
4. **Join Live Sessions** - Participate in real-time video classes
5. **Complete Assignments** - Submit coursework and track progress
6. **Earn Certificates** - Receive completion certificates

### For Instructors
1. **Create Account** - Register as an instructor
2. **Set Up Classes** - Create and schedule live sessions
3. **Manage Content** - Upload resources and create assignments
4. **Host Live Sessions** - Conduct interactive video classes
5. **Grade & Feedback** - Review submissions and provide feedback
6. **Track Analytics** - Monitor student progress and engagement

## 📁 Project Structure

```
educast/
├── public/                    # Static assets
│   ├── logo.svg              # Main logo
│   ├── favicon.svg           # Browser favicon
│   └── logo@2x.svg           # High-res logo
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Base UI components
│   │   ├── layout/          # Layout components
│   │   ├── auth/            # Authentication components
│   │   ├── calendar/        # Calendar components
│   │   ├── assignments/     # Assignment components
│   │   ├── certificates/    # Certificate components
│   │   ├── forum/           # Discussion forum components
│   │   ├── notifications/   # Notification components
│   │   └── chat/            # Chat components
│   ├── contexts/            # React contexts
│   ├── pages/               # Page components
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
├── index.html               # HTML template
└── README.md               # This file
```

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow
1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/your-feature-name`)
3. **Make your changes**
4. **Run tests and linting** (`npm run lint`)
5. **Commit with clear messages**
6. **Push and create PR**

### Code Style
- **TypeScript**: Strict type checking enabled
- **ESLint**: Airbnb config with React rules
- **Prettier**: Consistent code formatting
- **Conventional Commits**: Standard commit message format

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

Built with ❤️ for educators and learners worldwide

[🌐 Visit EduCast](https://educast.com) | [📧 Contact Us](mailto:hello@educast.com)
