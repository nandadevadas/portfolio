import { motion } from 'framer-motion';
import { Compass, Lightbulb, Users, Target, Heart, BookOpen } from 'lucide-react';

const Philosophy = () => {
  const principles = [
    {
      icon: Compass,
      title: 'Inquiry-Driven Learning',
      description: 'Every unit begins with a phenomenon that unsettles assumptions and invites students to predict, investigate, analyze, and communicate what they notice.'
    },
    {
      icon: Users,
      title: 'Universal Design',
      description: 'Multiple entry points, tools, and representations that fit diverse learning strengths, ensuring every student can access and engage with the content.'
    },
    {
      icon: Target,
      title: 'Visible Learning',
      description: 'Learning goals, co-created success criteria, and feedback moves stay visible so students know where they are going next.'
    },
    {
      icon: Heart,
      title: 'Inclusive Assessment',
      description: 'Assessment that grows confident, independent learners through feedback that feels human and builds agency.'
    }
  ];

  const practices = [
    {
      icon: BookOpen,
      title: 'Accommodations & Modifications',
      description: 'I plan for accommodations and modifications with IEP teams before a unit launches, then refine supports daily with multilingual learners and caregivers.'
    },
    {
      icon: Lightbulb,
      title: 'Multimodal Learning',
      description: 'Sentence frames, leveled texts, and multimodal response options keep cognitive demand high while reducing language barriers.'
    },
    {
      icon: Users,
      title: 'Classroom Norms',
      description: 'Silent signals, accountable talk stems, and conference rotations ensure every voice is heard and valued in our learning community.'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-3 text-sm font-semibold text-blue-700 border border-blue-200/50 shadow-lg mb-8">
              <Compass className="h-4 w-4" />
              Teaching Philosophy
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Student-centered science education that builds{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                confident learners
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              My approach centers on inquiry, universal design, and assessment that grows confident, 
              independent learners who see themselves as capable scientists.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Core Principles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four foundational beliefs that guide every decision in my classroom.
            </p>
          </motion.div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-gray-100/50 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-6">
                    <motion.div 
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-xl flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <principle.icon className="h-8 w-8" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {principle.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {principle.description}
                      </p>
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

      {/* Detailed Philosophy */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="card p-8 sm:p-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Every unit begins with a phenomenon that unsettles assumptions and invites students to predict, 
                  investigate, analyze, and communicate what they notice. This inquiry cycle is paired with universal 
                  design and differentiated instruction routines so learners choose entry points, tools, and 
                  representations that fit their strengths.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Learning goals, co-created success criteria, and feedback moves from Growing Success stay visible 
                  on anchor charts, digital organizers, and progress logs so students know where they are going next. 
                  I plan for accommodations and modifications with IEP teams before a unit launches, then refine 
                  supports daily with multilingual learners and caregivers.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  Sentence frames, leveled texts, and multimodal response options keep cognitive demand high while 
                  reducing language barriers. Classroom norms include silent signals, accountable talk stems, and 
                  conference rotations that ensure every voice is heard. When students see themselves in the 
                  investigations, track their growth, and feel safe to revise thinking publicly, they build the 
                  confidence and agency that sustain scientific literacy.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Implementation Practices */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Implementation Practices
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              How these principles come to life in daily classroom practice.
            </p>
          </motion.div>
          
          <div className="grid gap-8 lg:grid-cols-3">
            {practices.map((practice, index) => (
              <motion.div
                key={practice.title}
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-gray-100/50 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-teal-50/20 to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative z-10">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <motion.div 
                      className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-xl"
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <practice.icon className="h-10 w-10" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                        {practice.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {practice.description}
                      </p>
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
    </div>
  );
};

export default Philosophy;
