export interface Skill {
  category: string
  items: string[]
}

export const skills: Skill[] = [
  {
    category: 'Cloud & Infrastructure as Code',
    items: ['AWS', 'Terraform', 'Ansible', 'CloudFormation', 'Infrastructure as Code (IaC)'],
  },
  {
    category: 'Conteneurs & Orchestration',
    items: ['Docker', 'Kubernetes', 'k3s', 'OpenShift Virtualization', 'KubeVirt', 'Helm', 'Container Registry'],
  },
  {
    category: 'CI/CD & Versioning',
    items: ['Git', 'GitHub', 'GitHub Actions', 'GitLab', 'Pipeline Automation', 'DevOps'],
  },
  {
    category: 'Supervision & Monitoring',
    items: ['Prometheus', 'Grafana', 'ELK Stack', 'Logging', 'Alerting', 'Performance Monitoring'],
  },
  {
    category: 'Langages de Programmation',
    items: ['Python', 'Java', 'C++', 'C', 'JavaScript', 'Bash', 'PowerShell', 'YAML'],
  },
  {
    category: 'Web & Backend',
    items: ['Flask', 'Node.js', 'REST APIs', 'HTML/CSS', 'React', 'Next.js'],
  },
  {
    category: 'Machine Learning & Data Science',
    items: ['TensorFlow', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'LSTM', 'CNN', 'ARIMA', 'Deep Learning'],
  },
  {
    category: 'Bases de Données',
    items: ['MySQL', 'Oracle Database', 'PL/SQL', 'JDBC', 'SQL', 'Database Design'],
  },
  {
    category: 'Réseaux & Sécurité',
    items: ['TCP/IP', 'LAN/WAN', 'VLAN', 'Routage (OSPF, EIGRP, BGP)', 'DNS', 'DHCP', 'NAT', 'VPN', 'Pare-feu', 'Cisco Packet Tracer', 'Wireshark', 'RSA', 'AES', 'SHA-256', 'Chiffrement'],
  },
  {
    category: 'Systèmes & Linux',
    items: ['Linux Administration', 'Windows Server', 'Shell Scripting', 'System Administration', 'KubeVirt'],
  },
]
