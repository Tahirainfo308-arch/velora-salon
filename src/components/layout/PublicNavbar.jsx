import { useEffect, useState } from 'react'
import { Link, useLocation } from '@/lib/router'
import { AnimatePresence, motion } from '@/components/common/Motion'
import { ArrowUpRight, Menu, X } from '@/components/common/Icon'
import { Button, Logo } from '@/components/common'
import { publicNavLinks } from '@/data/navigation'
import { cn } from '@/utils/cn'

export default function PublicNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (to) => {
    if (to === '/about') return location.pathname === '/about'
    if (to === '/#home') return location.pathname === '/' && !location.hash
    return location.pathname === '/' && location.hash === to.slice(1)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-charcoal/10 bg-ivory/95 shadow-soft backdrop-blur-sm'
          : 'border-b border-transparent bg-ivory',
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Logo to="/#home" />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {publicNavLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'relative py-2 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-champagne after:transition-all after:duration-300',
                isActive(link.to)
                  ? 'text-burgundy after:w-full'
                  : 'text-charcoal/60 after:w-0 hover:text-charcoal hover:after:w-full',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            to="/login"
            className="text-sm font-medium text-charcoal/60 transition-colors hover:text-burgundy"
          >
            Login
          </Link>
          <Button as={Link} to="/onboarding" size="sm" rightIcon={ArrowUpRight}>
            Get Started
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-control border border-charcoal/10 bg-white text-charcoal transition-colors hover:border-champagne lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-charcoal/10 bg-ivory lg:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-5">
              {publicNavLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-control px-4 py-3 text-sm font-medium transition-colors',
                    isActive(link.to)
                      ? 'bg-rose/60 text-burgundy'
                      : 'text-charcoal/65 hover:bg-white hover:text-charcoal',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Button as={Link} to="/login" variant="outline" onClick={() => setOpen(false)}>
                  Login
                </Button>
                <Button as={Link} to="/onboarding" onClick={() => setOpen(false)}>
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
