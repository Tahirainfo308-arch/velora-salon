import { Link } from '@/lib/router'
import { ArrowLeft } from '@/components/common/Icon'
import { Button } from '@/components/common'

export default function NotFoundPage() {
  return (
    <section className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-display text-5xl text-charcoal sm:text-6xl">This page has wandered.</h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-charcoal/55">
        The page you are looking for is not part of this VELORA structure. Let’s return you to a
        familiar place.
      </p>
      <Button as={Link} to="/" className="mt-8" leftIcon={ArrowLeft}>
        Back to home
      </Button>
    </section>
  )
}
