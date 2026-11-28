import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PipelineDemoPage } from './pages/PipelineDemoPage'

const App = lazy(() => import('./App.tsx'))
const hasLiveConfiguration = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
)
const isDemoPath = /^\/demo\/?$/.test(window.location.pathname)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {hasLiveConfiguration && !isDemoPath ? (
      <Suspense fallback={<p role="status" className="p-6">Loading pipeline…</p>}>
        <App />
      </Suspense>
    ) : (
      <PipelineDemoPage />
    )}
  </StrictMode>,
)
