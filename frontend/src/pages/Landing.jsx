import { Link } from 'react-router-dom';
import { buildWhatsAppInquiryLink } from '../utils/whatsapp';
import { BUSINESS_WHATSAPP_NUMBER } from '../constants';
import Seo from '../components/Seo';

const TRUST_BADGES = ['100% Preservatives Free', '100% Fresh Milk', '100% Homemade', '100% Natural Sweetener'];

const OFFERINGS = [
  {
    emoji: '🍨',
    title: 'Solo Treats',
    description:
      'Individual parfait cups for whenever a craving hits. Grab one for yourself, no order minimum, no waiting on a crowd.',
    message: "Hi, I'd like to order a parfait for myself.",
  },
  {
    emoji: '🎉',
    title: 'Private Gatherings',
    description:
      "Birthdays, get-togethers, family celebrations: tell us the headcount and the vibe, and we'll put together a spread that fits.",
    message: "Hi, I'm planning a private gathering and would like to know more about your packages.",
  },
  {
    emoji: '🥂',
    title: 'Event Catering',
    description:
      'Weddings, corporate events, large parties: bulk parfait platters and custom packaging, made fresh for the date that matters.',
    message: "Hi, I'm looking into catering for an upcoming event. Could you tell me more?",
  },
];

const ORDER_STEPS = [
  {
    title: 'Pick your parfait',
    description: 'Browse the menu and choose what you like, or tell us what you have in mind.',
  },
  {
    title: 'Message us on WhatsApp',
    description: 'Send us your order, the date you need it, and your location in Lagos or Ibadan.',
  },
  {
    title: 'Enjoy it fresh',
    description: "We confirm the details, make your parfait fresh, and get it to you.",
  },
];

const SERVICE_AREAS = [
  { city: 'Lagos', note: 'Message us your area to confirm delivery or pickup.' },
  { city: 'Ibadan', note: 'Message us your area to confirm delivery or pickup.' },
];

const FAQS = [
  {
    question: 'How do I place an order?',
    answer:
      'Browse the menu, then message us on WhatsApp with what you would like, the date you need it, and your location. We will confirm the details with you.',
  },
  {
    question: 'Where do you deliver?',
    answer:
      'We make parfaits for customers in Lagos and Ibadan. Delivery depends on your location, so message us your area and we will confirm what is possible.',
  },
  {
    question: 'How far ahead should I order for an event or gathering?',
    answer:
      'As early as you can. For weddings, corporate events and large parties, message us the date and the number of guests so we can plan your order properly.',
  },
  {
    question: 'What are your parfaits made with?',
    answer:
      'Everything is homemade with fresh milk and a natural sweetener, and we use no preservatives.',
  },
  {
    question: 'Do you have allergen information?',
    answer:
      'Our parfaits contain dairy because they are made with fresh milk. If you have an allergy or dietary need, tell us before you order and we will advise you.',
  },
  {
    question: 'Can I ask for a custom order?',
    answer:
      'Yes. Tell us what you have in mind, whether it is a gathering or a custom packaging request, and we will let you know what we can do.',
  },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

function TrustBadges({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {TRUST_BADGES.map((badge) => (
        <span
          key={badge}
          className="rounded-full bg-brand-sky-light px-3 py-1 text-xs font-medium text-brand-navy"
        >
          {badge}
        </span>
      ))}
    </div>
  );
}

function Landing() {
  const generalInquiryLink = buildWhatsAppInquiryLink(
    BUSINESS_WHATSAPP_NUMBER,
    "Hi, I'd like to know more about Take n Go Confectionery."
  );

  return (
    <main>
      <Seo
        title="Homemade Fruit Parfaits in Lagos & Ibadan"
        description="Fresh homemade fruit parfaits in Lagos and Ibadan, made with fresh milk, natural sweetener and no preservatives. Solo treats, private gatherings and event catering."
        path="/"
      />
      <section className="mx-auto max-w-5xl px-6 py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-navy sm:text-5xl">
              Fruit parfaits and healthy treats made just for you
            </h1>
            <p className="mt-4 text-lg text-stone-600">
              Take n Go Confectionery makes fruit parfaits, yoghurt and its products, and other healthy treats in
              Lagos and Ibadan, whether it's one cup for yourself, a spread for a private gathering, or catering for your next event.
            </p>
            <TrustBadges className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
              >
                View Menu
              </Link>
              <a
                href={generalInquiryLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-brand-navy px-5 py-2.5 text-sm font-medium text-brand-navy transition hover:bg-brand-sky-light"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-sm">
            <img
              src="/hero.jpg"
              alt="Take n Go Confectionery fruit parfait"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-navy">
            What We Offer
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-stone-500">
            Same homemade parfait, three ways to enjoy it.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {OFFERINGS.map((offering) => {
              const link = buildWhatsAppInquiryLink(BUSINESS_WHATSAPP_NUMBER, offering.message);
              return (
                <article
                  key={offering.title}
                  className="flex flex-col rounded-xl border border-stone-200 p-6 text-center"
                >
                  <span className="text-4xl">{offering.emoji}</span>
                  <h3 className="mt-3 text-lg font-semibold text-brand-navy">{offering.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-stone-600">{offering.description}</p>
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-brand-sky-light px-4 py-2 text-sm font-medium text-brand-navy transition hover:bg-brand-sky hover:text-white"
                  >
                    Ask about this
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-navy">How to Order</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-stone-500">Ordering takes three simple steps.</p>
        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {ORDER_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-stone-200 bg-white p-6 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-brand-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-stone-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-navy">
            Where We Deliver
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-stone-500">
            We make parfaits for customers in Lagos and Ibadan.
          </p>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            {SERVICE_AREAS.map((area) => (
              <div key={area.city} className="rounded-xl border border-stone-200 p-6 text-center">
                <h3 className="text-lg font-semibold text-brand-navy">{area.city}</h3>
                <p className="mt-2 text-sm text-stone-600">{area.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href={generalInquiryLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-brand-navy px-5 py-2.5 text-sm font-medium text-brand-navy transition hover:bg-brand-sky-light"
            >
              Check your area on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-navy">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-brand-navy">
                {faq.question}
                <span className="text-brand transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-sm text-stone-600">{faq.answer}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-navy">Your Tummy's Delight</h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-600">
          Every parfait is made fresh to order, no shortcuts, no preservatives. Ready to see
          what's on the menu today?
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
          >
            View Menu
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Landing;
