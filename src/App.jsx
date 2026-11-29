import { BrowserRouter } from '@/lib/router'
import ScrollToTop from '@/components/layout/ScrollToTop'
import AppRoutes from '@/routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  )
}
