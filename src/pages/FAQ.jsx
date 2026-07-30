import { useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Search, HelpCircle, MessageSquare } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../data/faq'

export default function FAQ() {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeFaq, setActiveFaq] = useState(null)

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
      if (query.trim()) {
        const q = query.toLowerCase()
        return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
      }
      return true
    })
  }, [query, selectedCategory])

  return (
    <PageTransition>
      <Helmet>
        <title>Frequently Asked Questions — Lagi Hotel</title>
        <meta
          name="description"
          content="Find answers to questions about check-in times, cancellation policies, airport transfers, Wi-Fi, and amenities."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-12 sm:pt-44 sm:pb-16 text-center">
        <SectionHeading
          eyebrow="Help & Knowledge Base"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about your stay, policies, and resort amenities."
          align="center"
        />

        {/* Search Bar */}
        <div className="mt-8 max-w-xl mx-auto relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions e.g. check-in, wifi, cancellation..."
            className="w-full rounded-2xl border border-champagne/30 bg-charcoal pl-12 pr-4 py-3.5 text-xs sm:text-sm text-ivory placeholder-ivory/40 focus:border-champagne focus:outline-none"
          />
        </div>

        {/* Categories */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-champagne text-obsidian font-semibold'
                  : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="container-lux pb-28 max-w-4xl mx-auto">
        {filteredFaqs.length > 0 ? (
          <div className="flex flex-col gap-4">
            {filteredFaqs.map((faq) => {
              const isOpen = activeFaq === faq.id
              return (
                <div
                  key={faq.id}
                  className="rounded-3xl border border-ivory/10 bg-charcoal/70 overflow-hidden transition-colors hover:border-champagne/30"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between p-6 text-left text-sm sm:text-base font-medium text-ivory hover:text-champagne transition-colors gap-4"
                  >
                    <span>{faq.question}</span>
                    <span className="text-champagne font-bold text-xl shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-ivory/75 leading-relaxed border-t border-ivory/5 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-ivory/10 bg-charcoal p-12 text-center text-ivory/60">
            No FAQs match your search query. Please try searching another term or contact our concierge directly.
          </div>
        )}

        {/* Prompt Banner */}
        <div className="mt-16 text-center rounded-3xl border border-champagne/30 bg-obsidian-soft p-8">
          <h3 className="font-display text-2xl text-ivory">Have a Specific Question?</h3>
          <p className="mt-2 text-xs sm:text-sm text-ivory/70 max-w-md mx-auto">
            Our concierge team is available 24/7 to assist with bespoke requests.
          </p>
          <div className="mt-6">
            <Button to="/contact" variant="primary">
              Contact Concierge Desk
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
