export interface Experience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  description: string
  tasks: string[]
  technologies: string[]
  achievements: string[]
}

export const experience: Experience[] = [
  {
    id: '1',
    title: 'Ingénieur DevOps (Stage)',
    company: 'Cires Technologies',
    location: 'Tanger, Maroc',
    startDate: 'Août 2026',
    endDate: 'Septembre 2026',
    description: 'Stage de fin d\'études en tant qu\'ingénieur DevOps, focalisé sur l\'infrastructure as code et l\'automatisation du déploiement Kubernetes.',
    tasks: [
      'Concevoir une solution Infrastructure as Code (IaC) avec Terraform pour créer des VM sur OpenShift Virtualization',
      'Automatiser le déploiement d\'un cluster Kubernetes (maître et workers) avec Ansible',
      'Développer des modules Terraform réutilisables pour le cycle de vie complet des VM',
      'Effectuer des tests de validation des VM et de la configuration réseau',
      'Appliquer une supervision des ressources déployées avec Prometheus et Grafana',
      'Documenter l\'architecture globale et les procédures',
    ],
    technologies: ['Terraform', 'Kubernetes', 'OpenShift Virtualization', 'KubeVirt', 'Ansible', 'Linux', 'YAML', 'Prometheus', 'Grafana'],
    achievements: [
      'Réduction significative du temps de provisionnement manuel',
      'Infrastructure entièrement codifiée et versionnable',
      'Automatisation complète du cycle de déploiement',
      'Documentation complète de l\'architecture',
      'Supervision en temps réel configurée et opérationnelle',
    ],
  },
]
