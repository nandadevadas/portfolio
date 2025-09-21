import { ArrowUpRight, HeartHandshake, Mail, Linkedin } from 'lucide-react';

const currentYear = new Date().getFullYear();
const lastUpdated = 2025;

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 border-t border-gray-200">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white font-bold text-lg shadow-lg">
                N
              </div>
              <div>
                <span className="font-bold text-xl text-gray-900">Nanda</span>
                <p className="text-sm text-gray-500">Science Educator</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Building joyful inquiry experiences in Grades 8-12 science through student-centered learning, 
              inclusive assessment, and community partnerships.
            </p>
            <div className="flex gap-4">
              <a
                href="mailto:hello@nanda-teaches.ca"
                className="group flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/nanda-teaches"
                rel="noreferrer"
                target="_blank"
                className="group flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Connect Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">Let's Connect</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Ready to collaborate on science education?
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I partner with educators, families, and community organizations to build inquiry-rich experiences. 
              Reach out for unit shares, coaching, or speaking opportunities.
            </p>
            <div className="flex flex-col gap-3">
              <a
                className="group inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                href="mailto:hello@nanda-teaches.ca"
              >
                <Mail className="h-4 w-4" />
                Email Me
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a
                className="group inline-flex items-center gap-3 px-6 py-3 bg-white text-gray-700 text-sm font-semibold rounded-xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-blue-300"
                href="https://www.linkedin.com/in/nanda-teaches"
                rel="noreferrer"
                target="_blank"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Quick Links</h3>
            <div className="grid gap-3">
              <a href="/philosophy" className="text-gray-600 hover:text-blue-600 transition-colors">Teaching Philosophy</a>
              <a href="/units" className="text-gray-600 hover:text-blue-600 transition-colors">Units & Artifacts</a>
              <a href="/assessment" className="text-gray-600 hover:text-blue-600 transition-colors">Assessment Journey</a>
              <a href="/classroom" className="text-gray-600 hover:text-blue-600 transition-colors">Classroom</a>
              <a href="/resume" className="text-gray-600 hover:text-blue-600 transition-colors">Resume</a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col gap-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {currentYear} Nanda. All rights reserved.</p>
            <p>Last updated {lastUpdated}. Happy to share full unit plans upon request.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
