import { useState, type FormEvent } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Laptop,
  Menu,
  MessageCircle,
  Users,
  X,
} from 'lucide-react'

/**
 * ============================================================================
 * COURSE_CONFIG — Edit all course copy, pricing, dates, and WhatsApp details
 * in one place. Updates here immediately reflect across the entire page.
 * ============================================================================
 */
export const COURSE_CONFIG = {
  // International format without '+' or spaces (e.g. '2348012345678' or '15551234567')
  WHATSAPP_NUMBER: '2348068095923',

  brand: {
    name: 'trazdev',
    courseTitle: 'Introduction to Software Development',
    contactEmail: 'creativitytraz22@gmail.com',
    copyrightYear: '2026',
  },

  nav: {
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'Course Plan', href: '#course-plan' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaLabel: 'Register Now',
  },

  hero: {
    eyebrow: 'ONLINE COURSE FOR TEENS',
    headlineLeading: 'Give Your Teen',
    headlineAccent: 'a Head Start in Tech.',
    subtitle:
      'No experience needed. Our guided, beginner-friendly online course teaches teens the fundamentals of software development, problem-solving, and how to use AI responsibly to build real apps.',
    primaryCta: 'Register Your Teen',
    secondaryCta: 'View Course Plan',
    registrationNote: 'Registration open now – Jan 31 · Course starts in February',
    imageSrc: '/hero-teen-laptop.jpg',
    imageAlt: 'Teenager focused on learning software development on a laptop at a tidy desk',
  },

  infoStrip: [
    {
      id: 'age',
      label: 'Age Range',
      value: '13 – 17 Years',
      subtext: 'Grouped by age & pace',
      icon: 'users' as const,
    },
    {
      id: 'duration',
      label: 'Duration',
      value: '3 Months',
      subtext: 'Live Guided Sessions',
      icon: 'clock' as const,
    },
    {
      id: 'level',
      label: 'Experience Level',
      value: 'Complete Beginner',
      subtext: 'Zero coding required',
      icon: 'graduation' as const,
    },
    {
      id: 'format',
      label: 'Format',
      value: '100% Online',
      subtext: 'Laptop + Internet required',
      icon: 'laptop' as const,
    },
  ],

  curriculum: {
    eyebrow: 'COURSE PLAN',
    title: 'A Structured 3-Month Learning Path',
    subtitle:
      'From core coding fundamentals and AI-assisted app building to an introduction to React, Backend, React Native, and Databases — preparing every graduate to choose their next-level path.',
    weeks: [
      {
        week: 'Weeks 1–2',
        title: 'How Software Works & Logical Thinking',
        outcomes: [
          'Understand how websites, apps, and everyday software operate behind the scenes.',
          'Practice breaking real-world problems into clear, step-by-step instructions.',
          'Set up a clean, beginner-friendly coding workspace on their laptop.',
        ],
      },
      {
        week: 'Weeks 3–4',
        title: 'Building Web Structure with HTML',
        outcomes: [
          'Learn semantic HTML elements to organize headings, text, links, and media.',
          'Build their first multi-section webpage from scratch with clean structure.',
          'Develop good habits for readable, well-organized code.',
        ],
      },
      {
        week: 'Weeks 5–6',
        title: 'Styling & Modern Design with CSS',
        outcomes: [
          'Style layouts, colors, typography, and spacing for clean, modern pages.',
          'Use Flexbox and responsive rules so pages look great on phones and laptops.',
          'Apply practical visual hierarchy principles used by real product teams.',
        ],
      },
      {
        week: 'Weeks 7–8',
        title: 'Intro to Programming Logic & JavaScript',
        outcomes: [
          'Master core programming concepts: variables, conditions, loops, and functions.',
          'Make webpages interactive by responding to clicks, inputs, and user actions.',
          'Build confidence debugging simple errors step by step.',
        ],
      },
      {
        week: 'Weeks 9–10',
        title: 'Building Apps with AI & Guided Mini-Project',
        outcomes: [
          'Use modern AI tools responsibly to plan, prototype, and accelerate app development.',
          'Combine HTML, CSS, JavaScript, and AI-assisted workflows to build a real personal app.',
          'Learn how to review, test, and understand AI-assisted code with 1-on-1 instructor feedback.',
        ],
      },
      {
        week: 'Week 11',
        title: 'Intro to React, Backend, React Native & Databases',
        outcomes: [
          'Explore how modern web and mobile apps are built using React and React Native.',
          'Understand how Backend servers, APIs, and Databases power real-world applications.',
          'See how each specialization works in practice to usher students smoothly into the next level.',
        ],
      },
      {
        week: 'Week 12',
        title: 'Project Polish, Path Selection & Graduation',
        outcomes: [
          'Refine usability, polish their final project, and present it in a supportive demo session.',
          'Guide every graduand to select their preferred next-level specialization path (Frontend/React, Mobile/React Native, or Backend & Databases).',
          'Graduate with a verified trazdev Certificate of Completion and a personalized next-level roadmap.',
        ],
      },
    ],
    graduationPaths: {
      label: 'NEXT-LEVEL PATHWAYS FOR GRADUANDS',
      description:
        'After completing the final module, every graduand selects their preferred specialization track to advance into the next level:',
      tracks: [
        { name: 'Frontend Web (React)', detail: 'Modern interactive web applications' },
        { name: 'Mobile Apps (React Native)', detail: 'iOS & Android app development' },
        { name: 'Backend & Databases', detail: 'APIs, servers, and data systems' },
      ],
    },
  },

  pricing: {
    eyebrow: 'TRANSPARENT TUITION',
    title: 'Flexible, All-Inclusive Cohort Tuition',
    subtitle:
      'Choose a one-time payment to save ₦10,000, or spread tuition cleanly across 3 monthly payments.',
    cohortLabel: 'Course Starts: February · Registration Closes Jan 31',
    scheduleNote: '3 months · 2 live sessions per week (Weekends or Weekday Evenings)',
    plans: {
      oneTime: {
        id: 'oneTime' as const,
        label: 'Pay Once',
        badge: 'Save ₦10,000',
        amount: '₦50,000',
        caption: 'One-time payment (full 3 months)',
        summaryText: 'One-Time Payment (₦50,000 — Save ₦10,000)',
        altNote: 'Or pay ₦20,000 / month for 3 months',
      },
      monthly: {
        id: 'monthly' as const,
        label: 'Monthly',
        badge: '3 Months',
        amount: '₦20,000',
        caption: 'per month × 3 months (₦60,000 total)',
        summaryText: 'Monthly Plan (₦20,000 / month for 3 months)',
        altNote: 'Pay once at ₦50,000 and save ₦10,000',
      },
    },
    includedItems: [
      'Live instructor-led classes',
      'Hands-on AI app-building workflows',
      'Recorded session replays',
      'Guided project feedback',
      'Parent progress updates',
      'Certificate of completion',
    ],
    ctaLabel: 'Reserve a Spot',
  },

  faq: {
    eyebrow: 'PARENT FAQ',
    title: 'Questions Parents Commonly Ask',
    subtitle: 'Everything you need to know before enrolling your teen.',
    items: [
      {
        question: 'Does my teen need prior coding experience?',
        answer:
          'Not at all. The course is designed specifically for complete beginners. We start from first principles—explaining how software works in plain language—and guide every student step by step at a comfortable, encouraging pace.',
      },
      {
        question: 'What device do they need?',
        answer:
          'Your teen needs a Windows, Mac, or Chromebook laptop with a reliable internet connection, working microphone, and a modern web browser (like Chrome). A tablet or phone is not recommended for coding exercises.',
      },
      {
        question: 'What if my teen misses a live class?',
        answer:
          'Every live session is recorded and shared promptly after class along with lesson notes. Your teen can watch the replay at their convenience and ask questions before the next session so they never fall behind.',
      },
      {
        question: 'How are classes supervised?',
        answer:
          'All sessions are led live by vetted, experienced instructors in small, structured cohorts. We maintain a focused, respectful classroom environment and send regular progress updates directly to parents and guardians.',
      },
    ],
  },

  registration: {
    eyebrow: 'FEBRUARY COHORT ENROLLMENT',
    title: 'Reserve Your Teen’s Spot',
    subtitle:
      'Registration is open now until the end of January for our February cohort. Complete the short form below to send your details directly to our admissions team on WhatsApp.',
    scheduleOptions: ['Weekends', 'Weekday Evenings'] as const,
  },
}

/**
 * Refined motion tokens — restrained, editorial deceleration curve.
 */
const EASE_OUT = [0.22, 1, 0.36, 1] as const
const VIEWPORT = { once: true, amount: 0.15 } as const

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

type ScheduleOption = (typeof COURSE_CONFIG.registration.scheduleOptions)[number]
type PaymentPlanId = keyof typeof COURSE_CONFIG.pricing.plans

interface RegistrationFormData {
  parentName: string
  email: string
  whatsappPhone: string
  teenNameAndAge: string
  preferredSchedule: ScheduleOption
  paymentPlan: PaymentPlanId
}

const INITIAL_FORM_STATE: RegistrationFormData = {
  parentName: '',
  email: '',
  whatsappPhone: '',
  teenNameAndAge: '',
  preferredSchedule: COURSE_CONFIG.registration.scheduleOptions[0],
  paymentPlan: 'oneTime',
}

function InfoIcon({ name }: { name: 'users' | 'clock' | 'graduation' | 'laptop' }) {
  const className = 'h-5 w-5 text-[#2563EB]'
  switch (name) {
    case 'users':
      return <Users className={className} aria-hidden="true" />
    case 'clock':
      return <Clock className={className} aria-hidden="true" />
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />
    case 'laptop':
      return <Laptop className={className} aria-hidden="true" />
  }
}

function BrandBadge() {
  return (
    <span className="font-display inline-flex items-center rounded-full bg-[#0F172A] px-4 py-1.5 text-sm font-bold tracking-tight text-white">
      {COURSE_CONFIG.brand.name}
    </span>
  )
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openWeekIndex, setOpenWeekIndex] = useState<number | null>(0)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [heroImgError, setHeroImgError] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlanId>('oneTime')

  const [formData, setFormData] = useState<RegistrationFormData>(INITIAL_FORM_STATE)
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const activePlan = COURSE_CONFIG.pricing.plans[selectedPlan]

  const handleSelectPlan = (plan: PaymentPlanId) => {
    setSelectedPlan(plan)
    setFormData((prev) => ({ ...prev, paymentPlan: plan }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (
      !formData.parentName.trim() ||
      !formData.email.trim() ||
      !formData.whatsappPhone.trim() ||
      !formData.teenNameAndAge.trim()
    ) {
      setFormError('Please fill in all required fields before continuing.')
      return
    }

    setFormError(null)
    const cleanedData: RegistrationFormData = {
      parentName: formData.parentName.trim(),
      email: formData.email.trim(),
      whatsappPhone: formData.whatsappPhone.trim(),
      teenNameAndAge: formData.teenNameAndAge.trim(),
      preferredSchedule: formData.preferredSchedule,
      paymentPlan: formData.paymentPlan,
    }
    setSubmittedData(cleanedData)

    // Open pre-filled WhatsApp chat immediately on submit so details drop straight into WhatsApp
    const whatsappUrl = buildWhatsAppLink(cleanedData)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const buildWhatsAppLink = (data: RegistrationFormData) => {
    const planText = COURSE_CONFIG.pricing.plans[data.paymentPlan].summaryText
    const message = [
      `Hello ${COURSE_CONFIG.brand.name} team,`,
      `I would like to register my teen for "${COURSE_CONFIG.brand.courseTitle}".`,
      '',
      `Parent / Guardian: ${data.parentName}`,
      `Email: ${data.email}`,
      `WhatsApp Phone: ${data.whatsappPhone}`,
      `Teen's Name & Age: ${data.teenNameAndAge}`,
      `Preferred Schedule: ${data.preferredSchedule}`,
      `Payment Option: ${planText}`,
    ].join('\n')

    const cleanNumber = COURSE_CONFIG.WHATSAPP_NUMBER.replace(/[^\d]/g, '')
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A]">
        {/* 1. Sticky Navbar */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm"
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a
              href="#overview"
              className="rounded-full transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              aria-label={`${COURSE_CONFIG.brand.name} home`}
            >
              <BrandBadge />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
              {COURSE_CONFIG.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  {link.label}
                </a>
              ))}
              <motion.a
                href="#register"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                {COURSE_CONFIG.nav.ctaLabel}
              </motion.a>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-[#334155] transition-colors hover:bg-[#F8FAFC] md:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
              >
                <nav className="flex flex-col space-y-1 px-4 py-4" aria-label="Mobile navigation">
                  {COURSE_CONFIG.nav.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="pt-2">
                    <a
                      href="#register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      {COURSE_CONFIG.nav.ctaLabel}
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        <main>
          {/* 2. Hero Section */}
          <section id="overview" className="bg-white py-14 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-6"
                >
                  <motion.p
                    variants={fadeUp}
                    className="text-xs font-semibold tracking-[0.2em] text-[#475569] uppercase"
                  >
                    {COURSE_CONFIG.hero.eyebrow}
                  </motion.p>

                  <motion.h1
                    variants={fadeUp}
                    className="mt-4 text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
                  >
                    {COURSE_CONFIG.hero.headlineLeading}{' '}
                    <span className="text-[#2563EB]">{COURSE_CONFIG.hero.headlineAccent}</span>
                  </motion.h1>

                  <motion.p
                    variants={fadeUp}
                    className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg"
                  >
                    {COURSE_CONFIG.hero.subtitle}
                  </motion.p>

                  <motion.div
                    variants={fadeUp}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <motion.a
                      href="#register"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:text-base"
                    >
                      {COURSE_CONFIG.hero.primaryCta}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </motion.a>
                    <motion.a
                      href="#course-plan"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 sm:text-base"
                    >
                      {COURSE_CONFIG.hero.secondaryCta}
                    </motion.a>
                  </motion.div>

                  <motion.p
                    variants={fadeUp}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#475569]"
                  >
                    <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>{COURSE_CONFIG.hero.registrationNote}</span>
                  </motion.p>
                </motion.div>

                {/* Clean, clutter-free hero photo card */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                  className="lg:col-span-6"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
                    {!heroImgError ? (
                      <img
                        src={COURSE_CONFIG.hero.imageSrc}
                        alt={COURSE_CONFIG.hero.imageAlt}
                        onError={() => setHeroImgError(true)}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F8FAFC] p-8 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                          <Laptop className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />
                        </div>
                        <p className="mt-4 text-sm font-medium text-[#334155]">
                          Guided Online Software Development Sessions
                        </p>
                        <p className="mt-1 text-xs text-[#475569]">
                          Small cohorts, live instruction, practical projects
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 3. At-a-Glance Info Strip */}
          <section
            aria-label="Course overview details"
            className="border-y border-slate-200/80 bg-[#F8FAFC] py-12 sm:py-16"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
              >
                {COURSE_CONFIG.infoStrip.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={fadeUp}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10">
                      <InfoIcon name={item.icon} />
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-wider text-[#475569] uppercase">
                      {item.label}
                    </p>
                    <p className="font-display mt-1.5 text-lg font-bold tracking-tight text-[#0F172A]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-[#475569]">{item.subtext}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 4. Course Plan / Curriculum */}
          <section id="course-plan" className="scroll-mt-16 bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="text-center"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.curriculum.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                  {COURSE_CONFIG.curriculum.title}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
                  {COURSE_CONFIG.curriculum.subtitle}
                </p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="mt-12 space-y-3"
              >
                {COURSE_CONFIG.curriculum.weeks.map((item, index) => {
                  const isOpen = openWeekIndex === index
                  const panelId = `curriculum-panel-${index}`
                  const buttonId = `curriculum-button-${index}`

                  return (
                    <motion.div
                      key={item.week}
                      variants={fadeUp}
                      className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                        isOpen ? 'border-[#2563EB]/30 shadow-xs' : 'border-slate-200'
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpenWeekIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] sm:px-6"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                          <span className="inline-flex w-fit items-center rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#2563EB]">
                            {item.week}
                          </span>
                          <span className="font-display text-base font-semibold tracking-tight text-[#0F172A] sm:text-lg">
                            {item.title}
                          </span>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.24, ease: EASE_OUT }}
                          className="shrink-0"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-colors ${
                              isOpen ? 'text-[#2563EB]' : 'text-[#475569]'
                            }`}
                            aria-hidden="true"
                          />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-200/80 bg-[#F8FAFC]/60 px-5 py-5 sm:px-6">
                              <ul className="space-y-2.5">
                                {item.outcomes.map((outcome, outcomeIndex) => (
                                  <motion.li
                                    key={outcome}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      duration: 0.25,
                                      delay: outcomeIndex * 0.05,
                                      ease: EASE_OUT,
                                    }}
                                    className="flex items-start gap-3 text-sm leading-relaxed text-[#334155] sm:text-base"
                                  >
                                    <span
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                                      aria-hidden="true"
                                    />
                                    <span>{outcome}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </motion.div>

              {/* Next-Level Graduation Pathways */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.curriculum.graduationPaths.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {COURSE_CONFIG.curriculum.graduationPaths.description}
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {COURSE_CONFIG.curriculum.graduationPaths.tracks.map((track) => (
                    <div
                      key={track.name}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="font-display text-sm font-semibold text-[#0F172A]">
                        {track.name}
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">{track.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 5. Pricing & What's Included */}
          <section
            id="pricing"
            className="scroll-mt-16 border-y border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="text-center"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.pricing.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                  {COURSE_CONFIG.pricing.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
                  {COURSE_CONFIG.pricing.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="mx-auto mt-10 max-w-lg rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {COURSE_CONFIG.pricing.cohortLabel}
                    </span>
                    <p className="mt-1 text-sm text-[#475569]">
                      {COURSE_CONFIG.pricing.scheduleNote}
                    </p>
                  </div>
                </div>

                {/* Payment Plan Switcher */}
                <div
                  role="tablist"
                  aria-label="Payment options"
                  className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1"
                >
                  {(['oneTime', 'monthly'] as const).map((planId) => {
                    const plan = COURSE_CONFIG.pricing.plans[planId]
                    const isSelected = selectedPlan === planId
                    return (
                      <button
                        key={planId}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectPlan(planId)}
                        className={`relative flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                          isSelected ? 'text-[#0F172A]' : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="pricing-tab-pill"
                            transition={{ duration: 0.25, ease: EASE_OUT }}
                            className="absolute inset-0 rounded-lg border border-slate-200/80 bg-white shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{plan.label}</span>
                        {planId === 'oneTime' && (
                          <span className="relative z-10 rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                            {plan.badge}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-6 min-h-[5.25rem]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePlan.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
                          {activePlan.amount}
                        </span>
                        <span className="text-sm font-medium text-[#475569]">
                          {activePlan.caption}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#475569]">{activePlan.altNote}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8">
                  <p className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
                    What’s Included
                  </p>
                  <motion.ul
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT}
                    className="mt-4 space-y-3.5"
                  >
                    {COURSE_CONFIG.pricing.includedItems.map((feature) => (
                      <motion.li
                        key={feature}
                        variants={fadeUp}
                        className="flex items-center gap-3 text-sm font-medium text-[#334155] sm:text-base"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>

                <motion.a
                  href="#register"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  {COURSE_CONFIG.pricing.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.a>
              </motion.div>
            </div>
          </section>

          {/* 6. Parent FAQ */}
          <section id="faq" className="scroll-mt-16 bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="text-center"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.faq.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                  {COURSE_CONFIG.faq.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
                  {COURSE_CONFIG.faq.subtitle}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="mt-12 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                {COURSE_CONFIG.faq.items.map((item, index) => {
                  const isOpen = openFaqIndex === index
                  const panelId = `faq-panel-${index}`
                  const buttonId = `faq-button-${index}`

                  return (
                    <div key={item.question}>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] sm:px-6"
                      >
                        <span className="font-display text-base font-semibold tracking-tight text-[#0F172A]">
                          {item.question}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.24, ease: EASE_OUT }}
                          className="shrink-0"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-colors ${
                              isOpen ? 'text-[#2563EB]' : 'text-[#475569]'
                            }`}
                            aria-hidden="true"
                          />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 text-sm leading-relaxed text-[#475569] sm:px-6 sm:text-base">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </motion.div>

              {/* Next-Level Graduation Pathways */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.curriculum.graduationPaths.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {COURSE_CONFIG.curriculum.graduationPaths.description}
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {COURSE_CONFIG.curriculum.graduationPaths.tracks.map((track) => (
                    <div
                      key={track.name}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="font-display text-sm font-semibold text-[#0F172A]">
                        {track.name}
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">{track.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 7. Simple Registration Section (WhatsApp + Form Fallback) */}
          <section
            id="register"
            className="scroll-mt-16 border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="text-center"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {COURSE_CONFIG.registration.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
                  {COURSE_CONFIG.registration.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
                  {COURSE_CONFIG.registration.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <AnimatePresence mode="wait">
                  {submittedData ? (
                    <motion.div
                      key="confirmation"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="py-2 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]"
                      >
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </motion.div>
                      <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A]">
                        Registration Details Ready
                      </h3>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
                        Thank you,{' '}
                        <span className="font-semibold text-[#0F172A]">
                          {submittedData.parentName}
                        </span>
                        . Tap the button below to send your teen’s registration directly to our team
                        on WhatsApp to finalize enrollment.
                      </p>

                      <dl className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-left text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">Parent / Guardian</dt>
                          <dd className="font-medium text-[#0F172A]">{submittedData.parentName}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">Email</dt>
                          <dd className="font-medium text-[#0F172A]">{submittedData.email}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">WhatsApp Phone</dt>
                          <dd className="font-medium text-[#0F172A]">
                            {submittedData.whatsappPhone}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">Teen’s Name & Age</dt>
                          <dd className="font-medium text-[#0F172A]">
                            {submittedData.teenNameAndAge}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">Preferred Schedule</dt>
                          <dd className="font-medium text-[#0F172A]">
                            {submittedData.preferredSchedule}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#475569]">Payment Option</dt>
                          <dd className="text-right font-medium text-[#0F172A]">
                            {COURSE_CONFIG.pricing.plans[submittedData.paymentPlan].summaryText}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-col gap-3">
                        <motion.a
                          href={buildWhatsAppLink(submittedData)}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                        >
                          <MessageCircle className="h-5 w-5" aria-hidden="true" />
                          Send Details via WhatsApp
                        </motion.a>

                        <button
                          type="button"
                          onClick={() => setSubmittedData(null)}
                          className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        >
                          Edit Registration Details
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <AnimatePresence>
                        {formError && (
                          <motion.div
                            role="alert"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_OUT }}
                            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                          >
                            {formError}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <label
                          htmlFor="parentName"
                          className="block text-sm font-medium text-[#334155]"
                        >
                          Parent / Guardian Full Name
                        </label>
                        <input
                          id="parentName"
                          name="parentName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="e.g. Amina Okafor"
                          value={formData.parentName}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, parentName: e.target.value }))
                          }
                          className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#334155]"
                          >
                            Email Address
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="parent@example.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, email: e.target.value }))
                            }
                            className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="whatsappPhone"
                            className="block text-sm font-medium text-[#334155]"
                          >
                            WhatsApp Phone Number
                          </label>
                          <input
                            id="whatsappPhone"
                            name="whatsappPhone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+234 800 000 0000"
                            value={formData.whatsappPhone}
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, whatsappPhone: e.target.value }))
                            }
                            className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="teenNameAndAge"
                          className="block text-sm font-medium text-[#334155]"
                        >
                          Teen’s Name & Age
                        </label>
                        <input
                          id="teenNameAndAge"
                          name="teenNameAndAge"
                          type="text"
                          required
                          placeholder="e.g. David, 15"
                          value={formData.teenNameAndAge}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, teenNameAndAge: e.target.value }))
                          }
                          className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>

                      <fieldset>
                        <legend className="block text-sm font-medium text-[#334155]">
                          Preferred Schedule
                        </legend>
                        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {COURSE_CONFIG.registration.scheduleOptions.map((option) => {
                            const isSelected = formData.preferredSchedule === option
                            return (
                              <label
                                key={option}
                                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                                  isSelected
                                    ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#0F172A]'
                                    : 'border-slate-200 bg-white text-[#475569] hover:bg-[#F8FAFC]'
                                }`}
                              >
                                <span>{option}</span>
                                <input
                                  type="radio"
                                  name="preferredSchedule"
                                  value={option}
                                  checked={isSelected}
                                  onChange={() =>
                                    setFormData((prev) => ({ ...prev, preferredSchedule: option }))
                                  }
                                  className="h-4 w-4 accent-[#2563EB]"
                                />
                              </label>
                            )
                          })}
                        </div>
                      </fieldset>

                      <fieldset>
                        <legend className="block text-sm font-medium text-[#334155]">
                          Payment Plan
                        </legend>
                        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {(['oneTime', 'monthly'] as const).map((planId) => {
                            const plan = COURSE_CONFIG.pricing.plans[planId]
                            const isSelected = formData.paymentPlan === planId
                            return (
                              <label
                                key={planId}
                                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all ${
                                  isSelected
                                    ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#0F172A]'
                                    : 'border-slate-200 bg-white text-[#475569] hover:bg-[#F8FAFC]'
                                }`}
                              >
                                <div>
                                  <span className="block font-semibold text-[#0F172A]">
                                    {plan.label} — {plan.amount}
                                  </span>
                                  <span className="text-xs text-[#475569]">
                                    {planId === 'oneTime' ? 'Save ₦10,000 (3 months)' : 'Per month × 3 months'}
                                  </span>
                                </div>
                                <input
                                  type="radio"
                                  name="paymentPlan"
                                  value={planId}
                                  checked={isSelected}
                                  onChange={() => handleSelectPlan(planId)}
                                  className="h-4 w-4 accent-[#2563EB]"
                                />
                              </label>
                            )
                          })}
                        </div>
                      </fieldset>

                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                      >
                        Continue to Confirmation
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>
        </main>

        {/* 8. Minimal Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="border-t-2 border-[#2563EB] bg-white"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <BrandBadge />
              <span className="text-sm text-[#475569]">
                © {COURSE_CONFIG.brand.copyrightYear} {COURSE_CONFIG.brand.name}. All rights
                reserved.
              </span>
            </div>

            <a
              href={`mailto:${COURSE_CONFIG.brand.contactEmail}`}
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#2563EB]"
            >
              {COURSE_CONFIG.brand.contactEmail}
            </a>
          </div>
        </motion.footer>
      </div>
    </MotionConfig>
  )
}
