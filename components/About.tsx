'use client'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
          À Propos
        </h2>
        <div className="space-y-6 text-lg text-slate-700 dark:text-slate-300">
          <p>
            Je suis une ingénieure DevOps et Cloud passionnée par l'automatisation, l'infrastructure as code, et la création de systèmes scalables et fiables. Actuellement en 4ème année d'études d'ingénieur en Réseaux et Télécommunications à l'ENSA Tétouan.
          </p>
          <p>
            Mon parcours m'a permis d'acquérir une expertise solide en orchestration Kubernetes, infrastructure cloud (AWS, OpenShift), pipeline CI/CD, et supervision. J'ai une passion particulière pour les technologies d'automatisation et la culture DevOps.
          </p>
          <p>
            Au-delà des compétences techniques, je suis autonome, communicative, et j'aime travailler en équipe pour résoudre des problèmes complexes. Je suis constamment à la recherche de défis qui me permettront de progresser et d'apporter de la valeur.
          </p>
          
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-blue-50 dark:bg-slate-800 rounded-lg border-l-4 border-blue-600">
              <h3 className="font-bold text-blue-600 dark:text-blue-400 mb-3 text-lg">📚 Formation</h3>
              <ul className="space-y-2 text-sm">
                <li className="font-semibold text-slate-900 dark:text-white">
                  Ingénieur d'État en Réseaux & Télécommunications
                </li>
                <li className="text-slate-600 dark:text-slate-400">ENSA Tétouan • 2022 - Présent</li>
                <li className="pt-3 font-semibold text-slate-900 dark:text-white">
                  Baccalauréat Sciences Physiques
                </li>
                <li className="text-slate-600 dark:text-slate-400">Mention Très Bien • 2022</li>
              </ul>
            </div>
            
            <div className="p-6 bg-green-50 dark:bg-slate-800 rounded-lg border-l-4 border-green-600">
              <h3 className="font-bold text-green-600 dark:text-green-400 mb-3 text-lg">🏆 Certifications</h3>
              <ul className="space-y-2 text-sm">
                <li className="font-semibold text-slate-900 dark:text-white">
                  OCI Certified Foundations Associate
                </li>
                <li className="text-slate-600 dark:text-slate-400">2026</li>
                <li className="pt-2 font-semibold text-slate-900 dark:text-white">
                  AWS Cloud Practitioner
                </li>
                <li className="text-slate-600 dark:text-slate-400">En cours...</li>
                <li className="pt-2 font-semibold text-slate-900 dark:text-white">
                  HashiCorp Terraform Associate 004
                </li>
                <li className="text-slate-600 dark:text-slate-400">En cours...</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-purple-50 dark:bg-slate-800 rounded-lg text-center">
              <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Langues</h4>
              <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                <li>🇫🇷 Français (Intermédiaire Avancé)</li>
                <li>🇬🇧 Anglais (Avancé)</li>
                <li>🇪🇸 Espagnol (Débutant)</li>
              </ul>
            </div>
            <div className="p-4 bg-indigo-50 dark:bg-slate-800 rounded-lg text-center">
              <h4 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Spécialité</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Infrastructure, Cloud, DevOps
              </p>
            </div>
            <div className="p-4 bg-pink-50 dark:bg-slate-800 rounded-lg text-center">
              <h4 className="font-semibold text-pink-600 dark:text-pink-400 mb-2">Soft Skills</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Communication, Autonomie, Adaptabilité
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}