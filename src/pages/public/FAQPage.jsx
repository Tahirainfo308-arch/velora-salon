import { useMemo, useState } from 'react'
import { CalendarDays, CircleHelp, CreditCard, Search, Users } from '@/components/common/Icon'
import { Card, FaqAccordion, Input, PageHeader } from '@/components/common'

const faqGroups = [
  {
    category: 'Getting started',
    icon: CircleHelp,
    items: [
      {
        question: 'Can I start using VELORA today?',
        answer:
          'Yes. VELORA is a complete salon management platform with a 14-day free trial. Set up your workspace, invite your team and start taking bookings right away.',
      },
      {
        question: 'What is included in the platform?',
        answer:
          'Everything from guided onboarding and daily admin to client records, team schedules, payments, reports and a polished booking journey for your clients.',
      },
      {
        question: 'Can I try VELORA before committing?',
        answer:
          'Yes. Your 14-day free trial gives you full access to the platform, with setup that takes just a few minutes.',
      },
      {
        question: 'Is the design responsive?',
        answer:
          'Yes. Layouts, navigation, forms and dashboard views adapt beautifully across desktop, tablet and mobile.',
      },
    ],
  },
  {
    category: 'Appointments & booking',
    icon: CalendarDays,
    items: [
      {
        question: 'How does the customer booking journey work?',
        answer:
          'Clients choose a salon, service, specialist, date and time, then review everything on a final confirmation screen.',
      },
      {
        question: 'Can availability be managed by the salon?',
        answer:
          'Yes. The admin calendar gives your team a live view of every specialist, chair and service, with availability updated as bookings are made.',
      },
      {
        question: 'Are reminders automatic?',
        answer:
          'Yes. Automated email and SMS reminders keep clients informed and reduce no-shows, with timing and messaging you can tailor to each service.',
      },
      {
        question: 'Can clients rebook easily?',
        answer:
          'Yes. Client profiles keep visit history and preferences together, making every rebooking quick and personal.',
      },
    ],
  },
  {
    category: 'Clients & team',
    icon: Users,
    items: [
      {
        question: 'What client information is shown?',
        answer:
          'Profiles bring together contact details, visit history, notes, preferences and spend, so your team always has the full picture.',
      },
      {
        question: 'Can staff roles and specialties be managed?',
        answer:
          'Yes. Staff profiles include roles, specialties, schedules and performance views, so you can plan your team with confidence.',
      },
      {
        question: 'Does onboarding save my progress?',
        answer:
          'Yes. The guided six-step setup saves your details as you go, so you can come back without losing your progress.',
      },
      {
        question: 'Who are the people featured on the site?',
        answer:
          'The team you meet here brings together salon owners, designers and operators who build and support VELORA every day.',
      },
    ],
  },
  {
    category: 'Pricing & plans',
    icon: CreditCard,
    items: [
      {
        question: 'Can I switch between monthly and yearly pricing?',
        answer:
          'Yes. You can switch between monthly and yearly billing at any time, with yearly plans including two months on us.',
      },
      {
        question: 'Are the prices final?',
        answer:
          'Yes. These are our standard subscription rates with no setup fees. Enterprise pricing is tailored to your locations.',
      },
      {
        question: 'Does Enterprise support multiple locations?',
        answer:
          'Yes. Enterprise is built for multi-location teams with custom permissions, dedicated onboarding and priority support.',
      },
      {
        question: 'Will I be charged?',
        answer:
          'Not during your 14-day free trial. You are only charged if you choose to continue once the trial ends.',
      },
    ],
  },
]

export default function FAQPage() {
  const [query, setQuery] = useState('')

  const filteredGroups = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return faqGroups

    return faqGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.question.toLowerCase().includes(term) || item.answer.toLowerCase().includes(term),
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [query])

  const resultCount = filteredGroups.reduce((total, group) => total + group.items.length, 0)

  return (
    <>
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-shell">
          <PageHeader
            eyebrow="FAQ"
            title="Answers, beautifully simple."
            description="Browse the essentials by category, or search for exactly what you need."
          />
          <div className="mt-10 max-w-xl">
            <Input
              label="Search questions"
              placeholder="Try “booking” or “onboarding”"
              leftIcon={Search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <p className="mt-3 text-xs text-charcoal/45">
              {resultCount} {resultCount === 1 ? 'answer' : 'answers'} found
              {query.trim() ? ` for “${query.trim()}”` : ''}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell space-y-14">
          {filteredGroups.length ? (
            filteredGroups.map((group) => {
              const Icon = group.icon
              return (
                <div key={group.category} className="grid gap-8 lg:grid-cols-[0.5fr_1.5fr]">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h2 className="mt-5 font-display text-2xl text-charcoal">{group.category}</h2>
                    <p className="mt-2 text-xs uppercase tracking-[0.14em] text-charcoal/40">
                      {group.items.length} {group.items.length === 1 ? 'question' : 'questions'}
                    </p>
                  </div>
                  <FaqAccordion items={group.items} defaultOpen={null} />
                </div>
              )
            })
          ) : (
            <Card className="mx-auto max-w-2xl p-10 text-center">
              <Search className="mx-auto h-6 w-6 text-champagne-dark" />
              <h2 className="mt-5 font-display text-2xl text-charcoal">No answers found</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
                Try another word, or browse all categories by clearing the search field.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-6 text-sm font-medium text-burgundy hover:text-burgundy-dark"
              >
                Clear search
              </button>
            </Card>
          )}
        </div>
      </section>
    </>
  )
}
