import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-purple-600 via-violet-600 to-pink-500 opacity-90"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float delay-200"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float delay-400"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-down">
            Sultan Rio
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 mb-4 animate-slide-down delay-100">
            Full Stack Developer & Creative Designer
          </p>
          <p className="text-lg sm:text-xl text-white/80 mb-12 max-w-2xl mx-auto animate-slide-down delay-200">
            Crafting beautiful digital experiences with modern technologies
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
            <a
              href="#projects"
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 gradient-text">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="relative group">
              <div className="glass-strong rounded-2xl p-8 transform group-hover:scale-105 transition-all duration-300">
                <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white text-6xl font-bold">
                  SR
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-6">
              <p className="text-lg text-foreground/80 leading-relaxed">
                Hello! I'm Sultan Rio, a passionate full-stack developer and creative designer with a love for building beautiful, functional digital experiences. I specialize in modern web technologies and enjoy turning complex problems into simple, elegant solutions.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                With expertise in React, Next.js, TypeScript, and modern design principles, I create applications that not only look stunning but also deliver exceptional user experiences.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center p-4 glass rounded-xl">
                  <div className="text-3xl font-bold text-primary">5+</div>
                  <div className="text-sm text-foreground/60 mt-1">Years Exp</div>
                </div>
                <div className="text-center p-4 glass rounded-xl">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-foreground/60 mt-1">Projects</div>
                </div>
                <div className="text-center p-4 glass rounded-xl">
                  <div className="text-3xl font-bold text-primary">30+</div>
                  <div className="text-sm text-foreground/60 mt-1">Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-purple-950/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 gradient-text">
            Skills & Expertise
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Frontend */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Frontend Development</h3>
              <p className="text-foreground/70 mb-4">Building responsive, interactive user interfaces</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">TypeScript</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Tailwind</span>
              </div>
            </div>

            {/* Backend */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Backend Development</h3>
              <p className="text-foreground/70 mb-4">Creating robust server-side applications</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Node.js</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Express</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">PostgreSQL</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">MongoDB</span>
              </div>
            </div>

            {/* Design */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">UI/UX Design</h3>
              <p className="text-foreground/70 mb-4">Designing beautiful user experiences</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">Figma</span>
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">Adobe XD</span>
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">Sketch</span>
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">Framer</span>
              </div>
            </div>

            {/* DevOps */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">DevOps & Cloud</h3>
              <p className="text-foreground/70 mb-4">Deploying and scaling applications</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Docker</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">AWS</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Vercel</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">CI/CD</span>
              </div>
            </div>

            {/* Mobile */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Mobile Development</h3>
              <p className="text-foreground/70 mb-4">Building cross-platform mobile apps</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">React Native</span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">Expo</span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">Flutter</span>
              </div>
            </div>

            {/* Tools */}
            <div className="glass-strong rounded-xl p-6 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Tools & Workflow</h3>
              <p className="text-foreground/70 mb-4">Efficient development workflow</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">Git</span>
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">VS Code</span>
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">Postman</span>
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">Jira</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 gradient-text">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">E-Commerce Platform</h3>
                <p className="text-foreground/70 mb-4">A modern e-commerce solution with real-time inventory and payment integration</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">Next.js</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">Stripe</span>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">PostgreSQL</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">Analytics Dashboard</h3>
                <p className="text-foreground/70 mb-4">Real-time analytics dashboard with interactive charts and data visualization</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">React</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">D3.js</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">Node.js</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">Mobile Fitness App</h3>
                <p className="text-foreground/70 mb-4">Cross-platform fitness tracking app with workout plans and progress tracking</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">React Native</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">Expo</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">Firebase</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">Chat Application</h3>
                <p className="text-foreground/70 mb-4">Real-time messaging app with group chats, file sharing, and video calls</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded text-xs">Next.js</span>
                  <span className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded text-xs">Socket.io</span>
                  <span className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded text-xs">WebRTC</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>

            {/* Project 5 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">Design System</h3>
                <p className="text-foreground/70 mb-4">Comprehensive component library with documentation and Storybook integration</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs">React</span>
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs">Storybook</span>
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs">Tailwind</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>

            {/* Project 6 */}
            <div className="group relative glass-strong rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">Security Platform</h3>
                <p className="text-foreground/70 mb-4">Enterprise security monitoring with threat detection and incident response</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs">TypeScript</span>
                  <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs">GraphQL</span>
                  <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs">AWS</span>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="text-primary hover:text-primary-dark transition-colors">Live Demo →</a>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">GitHub →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-violet-600 to-pink-500 opacity-90"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>

          {/* Contact Methods */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <a href="mailto:sultan.rio@example.com" className="glass-strong rounded-xl p-6 hover:scale-105 transition-all duration-300 group">
              <svg className="w-8 h-8 text-white mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div className="text-white font-semibold">Email</div>
              <div className="text-white/70 text-sm mt-1">sultan.rio@example.com</div>
            </a>

            <a href="tel:+1234567890" className="glass-strong rounded-xl p-6 hover:scale-105 transition-all duration-300 group">
              <svg className="w-8 h-8 text-white mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div className="text-white font-semibold">Phone</div>
              <div className="text-white/70 text-sm mt-1">+1 (234) 567-890</div>
            </a>

            <a href="#" className="glass-strong rounded-xl p-6 hover:scale-105 transition-all duration-300 group">
              <svg className="w-8 h-8 text-white mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div className="text-white font-semibold">Location</div>
              <div className="text-white/70 text-sm mt-1">San Francisco, CA</div>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-foreground/10 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-foreground/60">
          <p>&copy; 2024 Sultan Rio. All rights reserved.</p>
          <p className="mt-2 text-sm">Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}
