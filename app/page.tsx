export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-4 sm:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            AI-POWERED SOLUTIONS
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Transform your business with cutting-edge artificial intelligence and machine learning. We build intelligent systems that drive growth and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Start Your Project
            </a>
            <a
              href="#projects"
              className="border border-gray-600 hover:border-gray-400 px-8 py-3 rounded-full font-semibold transition-colors"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 px-4 sm:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">OUR SAAS PROJECTS</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* SaaS Project 1 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3">AgentFlow</h3>
              <p className="text-gray-400">
                No-code platform for building, deploying, and managing autonomous AI agents for business automation and workflow orchestration.
              </p>
            </div>

            {/* SaaS Project 2 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">CodeAssistant Pro</h3>
              <p className="text-gray-400">
                AI-powered code generation and review platform with real-time suggestions, bug detection, and architecture recommendations.
              </p>
            </div>

            {/* SaaS Project 3 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-bold mb-3">AIDocGen</h3>
              <p className="text-gray-400">
                Intelligent documentation generator that auto-creates API docs, technical specifications, and user guides from your codebase.
              </p>
            </div>

            {/* SaaS Project 4 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3">CodeAnalytics</h3>
              <p className="text-gray-400">
                AI-driven code quality analytics providing insights on technical debt, performance bottlenecks, and optimization opportunities.
              </p>
            </div>

            {/* SaaS Project 5 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-3">DeployMate</h3>
              <p className="text-gray-400">
                Agentic AI platform for automated deployment pipelines, infrastructure management, and continuous optimization across environments.
              </p>
            </div>

            {/* SaaS Project 6 */}
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-3">SecureAI</h3>
              <p className="text-gray-400">
                Autonomous security agent platform for vulnerability detection, code scanning, and real-time threat mitigation in applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">OUR RECENT PROJECTS</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-4xl">
                🎯
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">AI-Powered Customer Analytics</h3>
                <p className="text-gray-400 mb-4">
                  Real-time customer behavior analysis and predictive insights for e-commerce platform generating 40% revenue increase.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">ML</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">Python</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">Analytics</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="h-48 bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center text-4xl">
                🤖
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Smart Chatbot Platform</h3>
                <p className="text-gray-400 mb-4">
                  Multi-language NLP chatbot with 95% customer satisfaction, handling 10k+ queries daily with zero human intervention.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">NLP</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">GPT</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">React</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-4xl">
                👁️
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Computer Vision for Manufacturing</h3>
                <p className="text-gray-400 mb-4">
                  Quality control system using computer vision reducing defects by 85% and improving production efficiency.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">CV</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">TensorFlow</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">IoT</span>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="h-48 bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center text-4xl">
                📊
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Predictive Maintenance System</h3>
                <p className="text-gray-400 mb-4">
                  ML-powered predictive analytics reducing downtime by 70% and maintenance costs by 50% for logistics company.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">ML</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">Forecasting</span>
                  <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">AWS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDERS SECTION */}
      <section className="py-20 px-4 sm:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">MEET OUR FOUNDERS</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Founder 1 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-6xl">
                NS
              </div>
              <h3 className="text-2xl font-bold mb-2">Niladri Sadhu</h3>
              <p className="text-gray-400 mb-4">Co-Founder & AI Specialist</p>
              <p className="text-gray-300 max-w-sm mx-auto">
                Expert in machine learning, deep learning, and building scalable AI systems. Passionate about solving complex business problems with innovative AI solutions.
              </p>
            </div>

            {/* Founder 2 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-6xl">
                SM
              </div>
              <h3 className="text-2xl font-bold mb-2">Soumik Mitra</h3>
              <p className="text-gray-400 mb-4">Co-Founder & Full Stack Developer</p>
              <p className="text-gray-300 max-w-sm mx-auto">
                Specialized in building robust full-stack applications and integrating AI with production systems. Committed to delivering high-quality, scalable solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">READY TO TRANSFORM YOUR BUSINESS?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Let's discuss how our AI solutions can help you achieve your goals and drive innovation.
          </p>
          <div className="bg-gray-900 p-12 rounded-lg border border-gray-800">
            <p className="text-gray-400 mb-4">📧 Get in touch with us:</p>
            <a
              href="mailto:stacknova45@gmail.com"
              className="text-3xl font-bold text-blue-400 hover:text-blue-300 transition-colors break-all"
            >
              stacknova45@gmail.com
            </a>
            <p className="text-gray-400 mt-6">
              We'll respond to your inquiry within 24 hours with a personalized AI solution proposal.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 border-t border-gray-800 py-12 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Stacknova</h4>
              <p className="text-gray-400 text-sm">
                Pioneering AI solutions for the future.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">AI & ML</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NLP Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Computer Vision</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">
                <a href="mailto:stacknova45@gmail.com" className="hover:text-white transition-colors">
                  stacknova45@gmail.com
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Stacknova. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
