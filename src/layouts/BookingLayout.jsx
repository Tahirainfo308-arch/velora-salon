import { Link, Outlet } from '@/lib/router'
import { ArrowLeft, Phone } from '@/components/common/Icon'
import { Button, Logo } from '@/components/common'
import BookingStepper from '@/components/layout/BookingStepper'

export default function BookingLayout() {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-charcoal/10 bg-white">
        <div className="container-shell flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 text-charcoal/50 transition-colors hover:text-charcoal">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.14em] sm:inline">Back to site</span>
          </Link>
          <Logo />
          <Button as={Link} to="/contact" variant="outline" size="sm" leftIcon={Phone}>
            Need help?
          </Button>
        </div>
        <div className="border-t border-charcoal/5">
          <div className="container-shell py-3">
            <BookingStepper />
          </div>
        </div>
      </header>

      <main className="container-shell py-10 sm:py-14">
        <Outlet />
      </main>
    </div>
  )
}
