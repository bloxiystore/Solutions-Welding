import { Outlet } from 'react-router-dom'
import ModernNav from '../components/site-a/ModernNav'
import ModernFooter from '../components/site-a/ModernFooter'

export default function ModernLayout() {
  return (
    <div className="min-h-screen bg-charcoal text-white font-sans">
      <ModernNav />
      <main className="relative">
        <Outlet />
      </main>
      <ModernFooter />
    </div>
  )
}
