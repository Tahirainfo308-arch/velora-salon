import { useMemo, useState } from 'react'
import { CalendarDays, CircleHelp, CreditCard, Search, Users } from 'lucide-react'
import { Card, FaqAccordion, Input, PageHeader } from '@/components/common'

const faqGroups = [
  {
    category: 'Getting started',
    icon: CircleHelp,
    items: [
      {
        question: 'Is this a live platform I can use today?',
        answer:
          'This is a premium frontend concept for VELORA. All screens, forms and interactions work in the browser, while backend services are planned for a later phase.',
      },
      {
        question: 'How many screens are included?',
        answer:
          'Twenty-eight product screens are mapped across the public website, authentication, salon onboarding, admin dashboard and customer booking journey.',
      },
      {
        question: 'Can I explore without creating an account?',
        answer:
          'Yes. Every page uses demo data and no real account, payment or API request is required to explore the experience.',
      },
      {
        question: 'Is the design responsive?',
        answer:
          'Yes. Layouts, navigation, forms and dashboard views adapt across desktop, tablet and mobile screen sizes.',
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
          'The admin calendar and appointment views are structured for daily scheduling, with realistic demo records ready for future backend data.',
      },
      {
        question: 'Are reminders real?',
        answer:
          'Reminder messaging is represented in the interface as demo content. No emails, SMS or push notifications are sent in this phase.',
      },
      {
        question: 'Can clients rebook easily?',
        answer:
          'Client profiles include visit history and preferences, providing the structure needed for quick rebooking in a later phase.',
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
          'Profiles include contact details, visit history, notes, preferences and spend, all presented as clearly labelled demo records.',
      },
      {
        question: 'Can staff roles and specialties be managed?',
        answer:
          'Yes. The staff pages include roles, specialties, schedules and performance views within the frontend structure.',
      },
      {
        question: 'Does onboarding save my progress?',
        answer:
          'Yes. The six-step salon onboarding flow stores entered details locally in the browser so a refresh does not lose your progress.',
      },
      {
        question: 'Are team profiles real people?',
        answer:
          'No. Team members, testimonials and client records are realistic demo content created for this design preview.',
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
          'Yes. The pricing page includes a monthly and yearly toggle that updates the displayed demo prices instantly.',
      },
      {
        question: 'Are the prices final?',
        answer:
          'No. They are illustrative frontend demo values used to show how plan choices and comparisons will work.',
      },
      {
        question: 'Does Enterprise support multiple locations?',
        answer:
          'The Enterprise plan is structured for multi-location teams with custom permissions, dedicated onboarding and priority support.',
      },
      {
        question: 'Will I be charged?',
        answer:
          'Never in this frontend phase. No payment details are collected and no account is created.',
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
