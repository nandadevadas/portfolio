import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  ClipboardList,
  FlaskConical,
  Lightbulb,
  NotebookPen,
  Sparkles,
  UsersRound,
  Waves,
  Leaf,
  BookOpen,
  Award,
  Target,
  Heart,
  TrendingUp,
  Star,
  FileText,
  GraduationCap,
  Megaphone
} from 'lucide-react';

const heroHighlights: Array<{ title: string; description: string; icon: LucideIcon }> = [
  {
    title: 'Inquiry arcs',
    description: 'Phenomena anchor labs, dialogue protocols, and evolving models across each unit.',
    icon: Lightbulb
  },
  {
    title: 'Assessment loops',
    description: 'Co-authored success criteria, single-point rubrics, and joyful feedback conferences.',
    icon: ClipboardList
  },
  {
    title: 'Care networks',
    description: 'IEP-aligned scaffolds, multilingual pathways, and community storytelling.',
    icon: UsersRound
  }
];

const resourceCards: Array<{ title: string; description: string; details: string; icon: LucideIcon; badge: string }> = [
  {
    title: 'Photosynthesis inquiry cards',
    description: 'Tiered lab prompts, gallery walk stems, and phenomena to spark curiosity.',
    details: 'SBI3U anchor experience with visible thinking routines and data captures.',
    icon: FlaskConical,
    badge: 'Biology'
  },
  {
    title: 'Single-point rubric toolkit',
    description: 'Feedback loops, conference trackers, and self-monitoring dashboards.',
    details: 'Assessment as / for learning routines with co-created success criteria.',
    icon: ClipboardCheck,
    badge: 'Assessment'
  },
  {
    title: 'Family communication studio',
    description: 'Celebration prompts, translation-friendly updates, and progress snapshots.',
    details: 'Templates aligned to progress windows and student storytelling.',
    icon: Waves,
    badge: 'Community'
  }
];

const focusItems = [
  'SNC2D climate narratives with data storytelling stations.',
  'SBI3U photosynthesis lab refresh with multi-modal evidence.',
  'Grade 9 reflection protocol for daily feedback check-ins.'
];

const practicePillars: Array<{ title: string; blurb: string; icon: LucideIcon }> = [
  {
    title: 'Launch with wonder',
    blurb: 'Anchor experiences and slow-looking routines keep questions at the center of learning.',
    icon: Sparkles
  },
  {
    title: 'Design for every learner',
    blurb: 'Choice boards, sentence stems, and multilingual supports nurture belonging.',
    icon: Leaf
  },
  {
    title: 'Celebrate evidence',
    blurb: 'Students track progress with co-authored goals and joyful reflection rituals.',
    icon: NotebookPen
  },
  {
    title: 'Partner beyond the classroom',
    blurb: 'Families and colleagues co-create experiences through open studio sessions.',
    icon: UsersRound
  }
];

const heroStats = [
  { value: '120+', label: 'Students co-designing inquiry journals' },
  { value: '18', label: 'Community partners' },
  { value: '4', label: 'Climate storytelling units' }
];

const educatorPhoto = '/images/nanda-portrait.svg';

const HomeLanding = () => {
  return (
    <div className="space-y-28 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-10 top-16 h-28 w-28 rounded-full bg-indigo-500/40 blur-3xl" />
          <div className="absolute right-12 top-24 hidden h-32 w-32 rounded-full bg-purple-400/30 blur-3xl sm:block" />
          <div className="absolute -bottom-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-blue-500/30 blur-3xl" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22140%22%20height%3D%22140%22%20viewBox%3D%220%200%20140%20140%22%20xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%238190f9%22%20stroke-opacity%3D%220.15%22%20stroke-width%3D%221.5%22%3E%3Ccircle%20cx%3D%2270%22%20cy%3D%2270%22%20r%3D%2268%22/%3E%3Ccircle%20cx%3D%2270%22%20cy%3D%2270%22%20r%3D%2240%22/%3E%3C/g%3E%3C/svg%3E')]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-16 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr),minmax(0,420px)] lg:px-10 lg:py-24">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-blue-50">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              Student-first science education
            </div>
            <div className="space-y-6">
              <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Building joyful inquiry experiences in{' '}
                <span className="bg-gradient-to-r from-sky-200 via-indigo-200 to-violet-200 bg-clip-text text-transparent">
                  Grades 8-12 science
                </span>
              </h1>
              <p className="max-w-2xl text-lg text-blue-100/90 sm:text-xl">
                I design calm, curiosity-filled classrooms where students investigate phenomena, visualize thinking, and grow confidence through feedback that feels human. Each unit moves from wonder to evidence with partnerships that extend beyond the lab.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-900 shadow-xl shadow-indigo-700/30 transition hover:-translate-y-1 hover:shadow-2xl"
                href="/philosophy"
              >
                Teaching Philosophy
                <ArrowRight className="h-4 w-4 text-indigo-500 transition group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                className="group inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
                href="/units"
              >
                Explore Units
                <BookOpen className="h-4 w-4 text-white/80 transition group-hover:-translate-y-0.5 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300/70 bg-emerald-400/20 px-5 py-3 text-sm font-semibold text-emerald-100"
                href="/assessment"
              >
                Assessment Journey
                <Target className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <li
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center shadow-lg shadow-black/10 backdrop-blur"
                >
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-blue-100/80">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -translate-y-6 translate-x-4 rounded-3xl bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-transparent blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 px-6 py-4">
                <div className="flex items-center gap-3 text-sm text-white/80">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/40 text-white">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">Nanda</p>
                    <p className="text-xs text-blue-100/70">Science Educator</p>
                  </div>
                </div>
                <a
                  className="inline-flex items-center gap-1 rounded-full border border-white/30 px-3 py-1 text-xs font-medium text-white/80 transition hover:border-white/60 hover:text-white"
                  href="/contact"
                >
                  Let's connect
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <img
                src={educatorPhoto}
                alt="Portrait of Nanda smiling in a classroom setting"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="space-y-3 px-6 py-5">
                <p className="text-sm text-blue-100/80">
                  “Students build scientific literacy when classrooms feel like creative studios. I love planning inquiry pathways that start with awe and end with advocacy.”
                </p>
                <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-blue-100/60">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/30 text-emerald-200">
                    <Heart className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span>Joyful lab culture advocate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> Signature moves
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              What makes my approach different
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Three core principles guide every lesson, assessment, and interaction so students feel curious, calm, and confident.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {heroHighlights.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-900/5 transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-white to-slate-50 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <div className="relative space-y-6">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600">{description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Current Focus */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 shadow-xl">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)]">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-600/30">
                  <Leaf className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Current focus</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Designing with storytelling, climate literacy, and joyful lab habits
                  </h2>
                </div>
              </div>
              <ul className="space-y-4">
                {focusItems.map((item, index) => (
                  <li key={item} className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm shadow-emerald-900/5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-semibold text-emerald-700">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-slate-700">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white/70 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <div className="inline-flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" /> Impact by the numbers
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-emerald-500">
                  <Megaphone className="h-3.5 w-3.5" aria-hidden="true" /> 2025 focus
                </span>
              </div>

              <dl className="grid gap-6 sm:grid-cols-3" aria-label="Impact metrics">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-lg shadow-emerald-900/10">
                    <dd className="text-3xl font-semibold text-emerald-600">{stat.value}</dd>
                    <dt className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">{stat.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="space-y-4 rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-lg shadow-emerald-900/10">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Assessment glow moments</h3>
                <p className="text-sm text-slate-600">
                  Families praise the clarity of progress logs, and students request reassessments with annotated evidence ready to share. I coach learners to name the strategies that helped them grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-purple-700">
              <Star className="h-4 w-4" aria-hidden="true" /> Featured resources
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Latest resources in the studio</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Explore fresh curriculum designs, assessment tools, and student engagement strategies ready for classroom use.
            </p>
          </div>

          <ul className="grid gap-6 md:grid-cols-3">
            {resourceCards.map(({ title, description, details, icon: Icon, badge }) => (
              <li
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-900/5 transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-blue-50 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-600">
                      {badge}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600">{description}</p>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{details}</p>
                  </div>
                  <a
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-700"
                    href="/units"
                  >
                    Browse full artifact
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Practice Pillars */}
      <section className="px-4 sm:px-6 lg:px-10" aria-labelledby="practice-heading">
        <div className="mx-auto max-w-7xl space-y-12 rounded-3xl border border-slate-100 bg-slate-50/70 p-8 shadow-inner sm:p-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-100">
              <Award className="h-4 w-4" aria-hidden="true" /> Practice pillars
            </span>
            <h2 id="practice-heading" className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              How we bring science to life every day
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
              Four foundational practices create meaningful, inclusive learning experiences in every lesson.
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              href="/classroom"
            >
              Visit the classroom
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="grid gap-6 md:grid-cols-2">
            {practicePillars.map(({ title, blurb, icon: Icon }) => (
              <li
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-teal-50 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <div className="relative flex gap-6">
                  <span className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600">{blurb}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 p-10 text-white shadow-2xl">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                <Heart className="h-4 w-4" aria-hidden="true" /> Community partnerships
              </span>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Ready to transform science education together?
              </h2>
              <p className="max-w-2xl text-lg text-indigo-100">
                Let’s co-create engaging, inclusive science experiences that empower the next generation of learners. I partner with schools, districts, and community organizations.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-base font-semibold text-indigo-700 shadow-xl shadow-indigo-900/20 transition hover:-translate-y-1 hover:shadow-2xl"
                  href="/contact"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/10 px-6 py-3 text-base font-semibold text-white transition hover:border-white/80 hover:bg-white/20"
                  href="/resume"
                >
                  View resume
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-2xl border border-white/30 bg-white/10 p-6 text-sm text-indigo-100 shadow-lg shadow-black/20">
                <p className="font-semibold uppercase tracking-wide text-white/90">Collaboration highlights</p>
                <ul className="mt-4 space-y-2 text-indigo-100">
                  <li>• Co-led climate justice inquiry weaving Indigenous science perspectives.</li>
                  <li>• Facilitated department moderation cycles using single-point rubrics.</li>
                  <li>• Paired media arts storytelling with biology for community action briefs.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/5 p-6 text-sm text-indigo-100 shadow-lg shadow-black/10">
                <p className="font-semibold uppercase tracking-wide text-white/90">Let’s collaborate on</p>
                <ul className="mt-4 space-y-2 text-indigo-100">
                  <li>• Inquiry unit design coaching</li>
                  <li>• Responsive assessment systems</li>
                  <li>• Family communication studios</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeLanding;
