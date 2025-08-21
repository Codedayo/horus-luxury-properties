# Horus Luxury Properties - Real-Time Platform

A modern, real-time luxury property booking platform built with React, TypeScript, and Supabase. Features live property updates, real-time availability, and instant booking confirmations.

## 🚀 Real-Time Features

- **Live Property Updates**: Properties update in real-time across all connected clients
- **Instant Availability**: Real-time booking availability and conflict detection
- **Live Statistics**: Global stats update automatically
- **Real-Time Search**: Instant search results with live filtering
- **Live Notifications**: Real-time booking confirmations and updates
- **WebSocket Integration**: Full real-time communication via Supabase Realtime

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Real-Time**: Supabase Realtime
- **Authentication**: Supabase Auth
- **Testing**: Vitest + React Testing Library
- **Build**: Vite

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd horus-dwell-ai-main
npm install
```

### 2. Set Up Supabase

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Configure Environment**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Set Up Database**
   ```bash
   # Run the initial schema migration
   # Copy the SQL from supabase/migrations/001_initial_schema.sql
   # Paste into Supabase SQL Editor and run
   
   # Seed the database with sample data
   # Copy the SQL from supabase/seed.sql
   # Paste into Supabase SQL Editor and run
   ```

### 3. Start Development

```bash
npm run dev
```

Visit `http://localhost:8082` to see the application.

## 🗄️ Database Schema

### Core Tables

- **properties**: Luxury property listings with real-time updates
- **property_images**: Property photos with ordering
- **property_amenities**: Property features and amenities
- **bookings**: Real-time booking management
- **users**: Extended user profiles

### Real-Time Features

- **Row Level Security (RLS)**: Secure data access
- **Real-time subscriptions**: Live updates via WebSocket
- **Automatic timestamps**: Created/updated tracking
- **Data validation**: Comprehensive constraints

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:ui      # Run tests with UI
npm run lint         # Lint code
npm run type-check   # TypeScript type checking
```

### Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn/ui components
│   ├── modals/         # Modal components
│   └── __tests__/      # Component tests
├── contexts/           # React contexts
├── hooks/              # Custom hooks
├── integrations/       # External integrations
│   └── supabase/       # Supabase client & types
├── pages/              # Page components
├── services/           # Business logic services
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## 🌐 Real-Time Architecture

### WebSocket Subscriptions

The application uses Supabase Realtime for:

1. **Property Updates**: Live property changes (price, availability, etc.)
2. **Booking Updates**: Real-time booking status changes
3. **User Activity**: Live user interactions
4. **Global Stats**: Real-time statistics updates

### Real-Time Events

```typescript
// Subscribe to property updates
realPropertyService.subscribeToPropertyUpdates((payload) => {
  // Handle INSERT, UPDATE, DELETE events
});

// Subscribe to booking updates
bookingService.subscribeToBookingUpdates((payload) => {
  // Handle booking status changes
});
```

## 🔐 Authentication

### Features

- **Supabase Auth**: Secure authentication
- **Social Login**: Google, GitHub, etc.
- **Email Verification**: Automatic email verification
- **Password Reset**: Secure password recovery
- **Session Management**: Automatic session handling

### User Roles

- **Guest**: Browse properties, view details
- **Authenticated**: Book properties, manage profile
- **Host**: Manage properties, view bookings
- **Admin**: Full system access

## 📊 Real-Time Statistics

Live global statistics include:

- **Total Properties**: Real-time property count
- **Average Rating**: Live rating updates
- **Total Bookings**: Instant booking statistics
- **Total Guests**: Live guest count

## 🧪 Testing

### Test Coverage

- **Unit Tests**: Component and service testing
- **Integration Tests**: API and database testing
- **E2E Tests**: Full application flow testing

### Running Tests

```bash
npm test              # Run all tests
npm run test:coverage # Run with coverage
npm run test:ui       # Interactive test UI
```

## 🚀 Deployment

### Production Build

```bash
npm run build
```

### Environment Variables

Ensure these are set in production:

```env
VITE_SUPABASE_URL=your-production-supabase-url
VITE_SUPABASE_ANON_KEY=your-production-anon-key
```

### Deployment Platforms

- **Vercel**: Recommended for React apps
- **Netlify**: Alternative deployment option
- **AWS Amplify**: Enterprise deployment
- **Docker**: Containerized deployment

## 🔧 Configuration

### Supabase Setup

1. **Enable Realtime**: In Supabase dashboard, enable realtime for all tables
2. **Configure RLS**: Row Level Security is pre-configured
3. **Set up Auth**: Configure authentication providers
4. **Enable Edge Functions**: For advanced features

### Real-Time Configuration

```typescript
// Configure real-time parameters
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10, // Adjust based on needs
    },
  },
});
```

## 📈 Performance

### Optimization Features

- **Lazy Loading**: Components load on demand
- **Image Optimization**: Responsive images with CDN
- **Caching**: Intelligent data caching
- **Bundle Splitting**: Optimized code splitting

### Real-Time Performance

- **WebSocket Connection**: Efficient real-time updates
- **Debounced Updates**: Prevent excessive re-renders
- **Optimistic Updates**: Immediate UI feedback
- **Error Recovery**: Automatic reconnection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- **Documentation**: Check the code comments
- **Issues**: Create a GitHub issue
- **Discussions**: Use GitHub discussions

## 🎯 Roadmap

### Upcoming Features

- **Real-Time Chat**: Live messaging between hosts and guests
- **Live Pricing**: Dynamic pricing based on demand
- **Real-Time Analytics**: Live dashboard with real-time metrics
- **Push Notifications**: Real-time mobile notifications
- **Live Video Tours**: Real-time property tours
- **AI-Powered Recommendations**: Real-time personalized suggestions

### Real-Time Enhancements

- **WebRTC Integration**: Live video calls
- **Real-Time Maps**: Live property location updates
- **Live Reviews**: Real-time review system
- **Dynamic Availability**: Real-time calendar updates
