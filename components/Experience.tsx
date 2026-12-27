'use client'

import { experience } from '@/lib/experience'

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-white dark:bg-slate-900 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Expérience Professionnelle
        </h2>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className="p-8 bg-slate-50 dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-blue-600 dark:border-blue-400"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                    {exp.company}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    📍 {exp.location}
                  </p>
                </div>
                <div className="mt-4 sm:mt-0 text-right">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    {exp.startDate} - {exp.endDate}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                {exp.description}
              </p>

              {/* Tasks */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                  Tâches et Responsabilités:
                </h4>
                <ul className="space-y-2 ml-4">
                  {exp.tasks.map((task, idx) => (
                    <li
                      key={idx}
                      className="text-slate-700 dark:text-slate-300 flex items-start"
                    >
                      <span className="text-blue-600 dark:text-blue-400 mr-3 font-bold">
                        •
                      </span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                  Accomplissements:
                </h4>
                <ul className="space-y-2 ml-4">
                  {exp.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="text-slate-700 dark:text-slate-300 flex items-start"
                    >
                      <span className="text-green-600 dark:text-green-400 mr-3 font-bold">
                        ✓
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
