export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  links: {
    github?: string
    demo?: string
  }
  year?: number
  highlights?: string[]
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Cluster Kubernetes sur OpenShift Virtualization',
    description: 'Création et gestion d\'un cluster Kubernetes 2 nœuds avec infrastructure as code, automatisation complète et supervision en temps réel.',
    technologies: ['Terraform', 'OpenShift Virtualization', 'k3s', 'Ansible', 'Kubernetes', 'Prometheus', 'Grafana', 'PowerShell', 'YAML'],
    year: 2026,
    highlights: [
      'Infrastructure entièrement codifiée avec Terraform',
      'Automatisation du déploiement avec Ansible',
      'Autoscaling horizontal (HPA) configuré',
      'Supervision des ressources avec Prometheus + Grafana',
      'Déploiement d\'applications nginx'
    ],
    links: {
      github: 'https://github.com/hibanahri/openshift-k8s-lab',
    },
  },
  {
    id: '2',
    title: 'Système de prédiction de température IIoT',
    description: 'Plateforme web complète de suivi et de prédiction de température industrielle avec 97 000+ points de données, alertes automatiques et modèles ML avancés.',
    technologies: ['Python', 'Flask', 'TensorFlow', 'XGBoost', 'LSTM', 'CNN', 'ARIMA', 'SARIMA', 'Pandas', 'Scikit-learn', 'JavaScript', 'HTML/CSS', 'Node.js'],
    year: 2024,
    highlights: [
      'Modèle XGBoost meilleur performant (RMSE: 0,545)',
      '97 000+ données temporelles traitées',
      'Chiffrement AES-256-GCM et RSA-3072-OAEP',
      'Interface web temps réel',
      'Système d\'alertes automatiques'
    ],
    links: {
      github: 'https://github.com/hibanahri/Temperature-Intelligence-Platform',
    },
  },
  {
    id: '3',
    title: 'ChriOnline - Plateforme E-commerce Sécurisée',
    description: 'Application client-serveur de vente de produits technologiques avec architecture sécurisée et chiffrement bout-à-bout.',
    technologies: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'Sockets', 'RSA', 'AES', 'SHA-256'],
    year: 2025,
    highlights: [
      'Interface GUI avec JavaFX',
      'Sécurité renforcée (RSA + AES)',
      'Base de données MySQL',
      'Communication sécurisée par sockets',
      'Hachage SHA-256 pour les mots de passe'
    ],
    links: {
      github: 'https://github.com/hibanahri',
    },
  },
  {
    id: '4',
    title: 'Pipeline CI/CD pour Portfolio',
    description: 'Pipeline d\'automatisation complète pour déploiement continu du portfolio sur GitHub Pages avec validation automatique.',
    technologies: ['Git', 'GitHub Actions', 'GitHub Pages', 'CI/CD', 'YAML'],
    year: 2026,
    highlights: [
      'Déploiement automatique à chaque push',
      'Tests et validation automatisés',
      'Zéro downtime deployment',
      'Workflow YAML optimisé'
    ],
    links: {
      github: 'https://github.com/hibanahri/ci-cd-webapp',
    },
  },
  {
    id: '5',
    title: 'QAM Implementation',
    description: 'Implémentation et conception du schéma de modulation Quadrature Amplitude Modulation pour le traitement de signaux.',
    technologies: ['Python', 'Signal Processing', 'Modulation'],
    year: 2024,
    highlights: [
      'Code bien documenté et structuré',
      'Traitement de signaux avancé',
      'Visualisation des modulations'
    ],
    links: {
      github: 'https://github.com/hibanahri/QAM-Conception-and-Implementation',
    },
  },
  {
    id: '6',
    title: 'Wi-Fi Coverage Analysis',
    description: 'Analyse complète de la couverture Wi-Fi et optimisation des performances réseau.',
    technologies: ['NetSpot', 'Networking', 'Performance Analysis'],
    year: 2023,
    highlights: [
      'Analyse détaillée de la couverture',
      'Optimisation des performances',
      'Rapports de signal'
    ],
    links: {
      github: 'https://github.com/hibanahri/Etude-sur-NETSPOT',
    },
  },
]
