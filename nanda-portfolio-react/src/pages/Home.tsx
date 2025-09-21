import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  BookOpen, 
  Target, 
  Sparkles,
  FlaskConical,
  Lightbulb,
  NotebookPen,
  UsersRound,
  Waves,
  Leaf,
  Award,
  TrendingUp,
  Star,
  Heart,
  FileText
} from 'lucide-react';

const Home = () => {
  const heroHighlights = [
    {
      title: 'Inquiry arcs',
      description: 'Phenomena anchor labs, dialogue protocols, and evolving models across each unit.',
      icon: FlaskConical
    },
    {
      title: 'Universal design',
      description: 'Multiple entry points, tools, and representations that fit diverse learning strengths.',
      icon: Lightbulb
    },
    {
      title: 'Assessment that grows',
      description: 'Visible learning goals, co-created success criteria, and feedback that builds confidence.',
      icon: NotebookPen
    }
  ];

  const focusItems = [
    'Storytelling in Science: Using narrative structures to make complex concepts memorable and engaging.',
    'Climate Literacy: Integrating environmental awareness into every unit with local connections.',
    'Joyful Lab Habits: Creating routines that make experimentation feel like play, not work.'
  ];

  const featuredResources = [
    {
      title: 'Climate Storytelling Unit',
      description: 'A comprehensive unit that uses narrative to explore climate science through local phenomena.',
      details: 'Grade 10 Science • 6 weeks',
      icon: UsersRound,
      badge: 'Featured'
    },
    {
      title: 'Inquiry Journal Template',
      description: 'A student-centered tool for documenting scientific thinking and reflection.',
      details: 'All Grades • Assessment Tool',
      icon: NotebookPen,
      badge: 'Popular'
    },
    {
      title: 'Lab Safety Protocols',
      description: 'Interactive safety guidelines that make lab work engaging and memorable.',
      details: 'Grade 8-12 • Safety',
      icon: Waves,
      badge: 'Essential'
    }
  ];

  const practicePillars = [
    {
      title: 'Phenomena-First Learning',
      blurb: 'Every lesson begins with an observable event that sparks curiosity and drives investigation.'
    },
    {
      title: 'Student Voice & Choice',
      blurb: 'Learners choose how to engage, what tools to use, and how to demonstrate understanding.'
    },
    {
      title: 'Collaborative Inquiry',
      blurb: 'Students work together to build knowledge through dialogue, debate, and shared discovery.'
    },
    {
      title: 'Real-World Connections',
      blurb: 'Learning extends beyond the classroom through community partnerships and authentic applications.'
    }
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 -z-10">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full filter blur-3xl"
            animate={{ 
              y: [0, -20, 0],
              x: [0, 10, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-100/30 rounded-full filter blur-3xl"
            animate={{ 
              y: [0, 20, 0],
              x: [0, -10, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-purple-100/20 rounded-full filter blur-3xl"
            animate={{ 
              y: [0, -15, 0],
              x: [0, 5, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4
            }}
          />
        </div>
        
        <div className="text-center relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Badge */}
            <motion.div 
              className="inline-flex items-center gap-3 rounded-full bg-white/80 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-blue-700 border border-blue-200/50 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Student-first science education
            </motion.div>
            
            {/* Main Heading */}
            <motion.h1 
              className="text-4xl font-bold text-gray-900 sm:text-5xl lg:text-6xl xl:text-7xl text-balance leading-[1.1]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              Building joyful inquiry experiences in{' '}
              <span className="relative">
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Grades 8-12 science
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 rounded-full opacity-60"></div>
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p 
              className="mx-auto max-w-4xl text-lg sm:text-xl text-gray-600 text-balance leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              I design calm, curiosity-filled classrooms where students investigate phenomena, visualize thinking, 
              and grow confidence through feedback that feels human. Each unit moves from wonder to evidence with 
              partnerships that extend beyond the lab.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            >
              <Link 
                to="/philosophy"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10">Teaching Philosophy</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" aria-hidden="true" />
              </Link>
              <Link 
                to="/units"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 text-lg font-semibold rounded-2xl border-2 border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:border-blue-300/50"
              >
                <BookOpen className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
                Explore Units
              </Link>
              <Link 
                to="/assessment"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 text-lg font-semibold rounded-2xl border-2 border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:border-blue-300/50"
              >
                <Target className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
                Assessment Journey
              </Link>
            </motion.div>
            
            {/* Scroll Indicator */}
            <motion.div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <div className="flex flex-col items-center gap-2 text-gray-400">
                <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
                <motion.div 
                  className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What makes my approach different
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three core principles that guide every lesson, assessment, and interaction in my classroom.
            </p>
          </motion.div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {heroHighlights.map(({ title, description, icon: Icon }, index) => (
              <motion.div 
                key={title} 
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-gray-100/50 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:border-blue-200/50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <motion.div 
                      className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="h-10 w-10" aria-hidden="true" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{title}</h3>
                      <p className="text-gray-600 leading-relaxed">{description}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Focus */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 sm:p-12 border border-emerald-100/50 shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2310B981%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
            <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <motion.div 
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Leaf className="h-8 w-8" aria-hidden="true" />
                  </motion.div>
                  <div>
                    <span className="text-sm font-bold text-emerald-600 uppercase tracking-wider">Current Focus</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mt-1">
                      Designing with storytelling, climate literacy, and joyful lab habits
                    </h2>
                  </div>
                </div>
                <ul className="space-y-6">
                  {focusItems.map((item, index) => (
                    <motion.li 
                      key={item} 
                      className="group flex items-start gap-4 p-4 rounded-xl bg-white/60 border border-emerald-100/50 hover:bg-white/80 hover:border-emerald-200/50 transition-all duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <motion.div 
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700 flex-shrink-0"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <span className="text-sm font-bold">{index + 1}</span>
                      </motion.div>
                      <span className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <div className="text-center lg:text-right">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-gray-700 border border-gray-200/50 shadow-lg">
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                    Impact by the numbers
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-3">
                  {[
                    { number: "120+", label: "Students co-designing inquiry journals" },
                    { number: "18", label: "Community partners" },
                    { number: "4", label: "Climate storytelling units" }
                  ].map((stat, index) => (
                    <motion.div 
                      key={stat.label}
                      className="group text-center p-6 rounded-2xl bg-white/70 border border-gray-100/50 hover:bg-white/90 hover:border-emerald-200/50 transition-all duration-300 hover:shadow-lg"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{stat.number}</div>
                      <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-3 text-sm font-semibold text-purple-700 border border-purple-200/50 shadow-lg mb-6">
              <Star className="h-4 w-4" />
              Featured Resources
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Latest resources in the studio
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Explore my latest curriculum designs, assessment tools, and student engagement strategies.
            </p>
            <Link 
              to="/units"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 text-lg font-semibold rounded-2xl border-2 border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:border-purple-300/50"
            >
              Browse all units
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {featuredResources.map(({ title, description, details, icon: Icon, badge }, index) => (
              <motion.div 
                key={title} 
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-gray-100/50 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:border-purple-200/50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-pink-50/20 to-indigo-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <motion.div 
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 text-white shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="h-8 w-8" aria-hidden="true" />
                    </motion.div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">{badge}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">{title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{description}</p>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{details}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Pillars */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-3 text-sm font-semibold text-emerald-700 border border-emerald-200/50 shadow-lg mb-6">
              <Award className="h-4 w-4" />
              Practice Pillars
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How we bring science to life every day
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Four foundational practices that create meaningful learning experiences in every lesson.
            </p>
            <Link 
              to="/philosophy"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 text-lg font-semibold rounded-2xl border-2 border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:border-emerald-300/50"
            >
              Learn more
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2">
            {practicePillars.map(({ title, blurb }, index) => (
              <motion.div 
                key={title} 
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-gray-100/50 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:border-emerald-200/50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-teal-50/20 to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-6">
                    <motion.div 
                      className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Award className="h-8 w-8" aria-hidden="true" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">{title}</h3>
                      <p className="text-gray-600 leading-relaxed">{blurb}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 sm:p-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
            <div className="relative z-10 space-y-8">
              <motion.div 
                className="flex justify-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm text-white shadow-2xl">
                  <Heart className="h-12 w-12" />
                </div>
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Ready to transform science education together?
              </h2>
              <p className="mx-auto max-w-2xl text-lg sm:text-xl text-blue-100 leading-relaxed">
                Let's collaborate to create engaging, inclusive science experiences that inspire the next generation of learners.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <Link 
                  to="/contact"
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="relative z-10">Start a Conversation</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" aria-hidden="true" />
                </Link>
                <Link 
                  to="/resume"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-2xl border-2 border-white/20 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 hover:bg-white/20"
                >
                  <FileText className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
                  View Resume
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
