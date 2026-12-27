'use client'

import Image from 'next/image'

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Picture */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-56 h-56 rounded-full overflow-hidden border-4 border-blue-600 dark:border-blue-400 shadow-2xl hover:shadow-3xl transition-shadow animate-fadeIn">
            <Image
              src="/images/profile.jpg"
              alt="Hiba Nahri"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Name and Headline */}
        <h1 className="text-6xl sm:text-7xl font-bold text-slate-900 dark:text-white mb-4 animate-slideUp">
          Hiba Nahri
        </h1>

        <div className="inline-block mb-6 px-6 py-2 bg-blue-100 dark:bg-blue-900 rounded-full">
          <p className="text-lg text-blue-900 dark:text-blue-100 font-semibold">
            Future Ingénieure DevOps & Cloud
          </p>
        </div>

        <p className="text-2xl sm:text-3xl text-slate-700 dark:text-slate-200 mb-6 font-semibold animate-slideUp">
          Infrastructure as Code • Kubernetes • CI/CD
        </p>

        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed animate-slideUp">
          Étudiante en 4ème année d'Ingénierie Réseaux & Télécommunications à l'ENSA Tétouan. 
          Passionnée par l'automatisation, le cloud et la création de systèmes scalables et fiables.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slideUp">
          <button
            onClick={scrollToProjects}
            className="px-8 py-4 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Voir mes projets
          </button>
          <a
            href="#contact"
            className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Me contacter
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 animate-slideUp">
          <a
            href="https://github.com/hibanahri"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-12 h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full hover:scale-110 transition-transform"
            title="GitHub"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.016 12.016 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/in/hiba-nahri"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 dark:bg-blue-500 text-white rounded-full hover:scale-110 transition-transform"
            title="LinkedIn"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.736 0-9.643h3.554v1.364c.429-.663 1.197-1.608 2.905-1.608 2.122 0 3.714 1.388 3.714 4.373v5.514zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.759 1.939 1.71 0 .951-.752 1.71-1.982 1.71zm1.581 11.597H3.635V9.665h3.283v10.787zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
            </svg>
          </a>
          <a
            href="mailto:hibanahri264@gmail.com"
            className="inline-flex items-center justify-center w-12 h-12 bg-red-600 dark:bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
            title="Email"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
