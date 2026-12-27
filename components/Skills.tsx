'use client'

import { skills } from '@/lib/skills'

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-slate-800 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Compétences Techniques
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className="p-8 bg-white dark:bg-slate-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-2 border-blue-600 dark:border-blue-400"
            >
              <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-600 dark:bg-blue-400 text-white dark:text-slate-900 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-blue-200 rounded-lg text-sm font-semibold hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors cursor-default border border-blue-200 dark:border-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="p-6 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-lg text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-300 mb-2">10+</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Catégories de Compétences</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900 dark:to-green-800 rounded-lg text-center">
            <div className="text-4xl font-bold text-green-600 dark:text-green-300 mb-2">50+</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Technologies Maîtrisées</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900 dark:to-purple-800 rounded-lg text-center">
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-300 mb-2">3</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Certifications Actives</p>
          </div>
        </div>
      </div>
    </section>
  )
}
