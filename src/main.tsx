import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initializeErrorTracking } from './utils/errorTracking'
import { initializeAnalytics } from './utils/analytics'

// Initialize monitoring
initializeErrorTracking();
initializeAnalytics();

createRoot(document.getElementById("root")!).render(<App />);
