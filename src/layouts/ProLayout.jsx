import { Outlet } from 'react-router-dom'
import ProNav from '../components/site-b/ProNav'
import ProFooter from '../components/site-b/ProFooter'

export default function ProLayout() {
  return (
    <div className="min-h-screen bg-off-white text-charcoal font-sans" data-theme="solutions">
      <ProNav />
      <main>
        <Outlet />
      </main>
      <ProFooter />
    </div>
  )
}
