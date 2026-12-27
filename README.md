# ci-cd-webapp - Portfolio avec CI/CD Automatisé

Ce projet implémente un pipeline CI/CD complet pour déployer automatiquement un portfolio personnel sur GitHub Pages à chaque push.

## 🚀 Architecture

```
Push vers main
    ↓
GitHub Actions Workflow déclenché
    ↓
Build & Upload Artifacts
    ↓
Deploy sur GitHub Pages
    ↓
Portfolio accessible en ligne
```

## 📋 Comment ça fonctionne

### 1. **GitHub Actions Workflow**
Le fichier `.github/workflows/deploy.yml` définit le pipeline CI/CD:

```yaml
- Déclenché automatiquement à chaque push sur la branche `main`
- Vérifie le code
- Configure GitHub Pages
- Déploie les fichiers sur GitHub Pages
```

### 2. **GitHub Pages Configuration**
- **Source:** Branch `main` (ou `gh-pages` si tu veux une branche dédiée)
- **Build:** Automatique via GitHub Actions
- **URL:** `https://hibanahri.github.io/ci-cd-webapp/`

### 3. **Workflow étape par étape**

#### Étape 1: Build
```bash
- Checkout du code
- Configuration de GitHub Pages
- Upload des artifacts
```

#### Étape 2: Deploy
```bash
- Déploiement sur GitHub Pages
- Site en ligne instantanément
```

## 🔧 Configuration Requise

### 1. **Repository Settings**
Va dans GitHub → Ton repo → **Settings** → **Pages**

Configure comme suit:
- **Source:** Deploy from a branch
- **Branch:** `main` / `root`

### 2. **Vérifier le Workflow**
Va dans **Actions** pour voir l'historique des déploiements

## 📝 Utilisation

### Pour mettre à jour le portfolio:

1. **Modifie le code** (index.html, CSS, images, etc.)
2. **Commit et push:**
   ```bash
   git add .
   git commit -m "Update portfolio with new projects"
   git push origin main
   ```
3. **GitHub Actions s'exécute automatiquement** ✅
4. **Portfolio mis à jour en ligne** 🎉

### Pour voir le statut du déploiement:

1. Accède à **Actions** dans ton repository
2. Vois le dernier workflow qui a s'est exécuté
3. Clique pour voir les logs

## 🛠️ Structure du Projet

```
ci-cd-webapp/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline CI/CD
├── .gitignore
├── .nojekyll                   # Pour GitHub Pages
├── index.html                  # Portfolio principal
├── profile.jpg                 # Photo de profil
├── README.md
└── portfolio.html              # Page alternative
```

## 📚 Projets dans le Portfolio

1. **Cluster Kubernetes sur OpenShift Virtualization** (2026)
   - Terraform, k3s, Ansible, Kubernetes
   - [GitHub](https://github.com/hibanahri/openshift-k8s-lab)

2. **Système de Prédiction de Température IIoT** (2024)
   - Python, Flask, TensorFlow, XGBoost, LSTM
   - [GitHub](https://github.com/hibanahri/Temperature-Intelligence-Platform)

3. **ChriOnline - E-commerce Sécurisée** (2025)
   - Java, JavaFX, MySQL, RSA, AES
   - [GitHub](https://github.com/hibanahri)

4. **Pipeline CI/CD** (2026)
   - GitHub Actions, GitHub Pages
   - [GitHub](https://github.com/hibanahri/ci-cd-webapp)

5. **QAM Implementation** (2024)
   - Python, Signal Processing
   - [GitHub](https://github.com/hibanahri/QAM-Conception-and-Implementation)

6. **Wi-Fi Coverage Analysis** (2023)
   - NetSpot, Networking Analysis
   - [GitHub](https://github.com/hibanahri/Etude-sur-NETSPOT)

## 🎓 Expérience Professionnelle

**Ingénieur DevOps (Stage)** - Cires Technologies, Tanger
- Août 2026 - Septembre 2026
- Infrastructure as Code avec Terraform
- Automatisation Kubernetes avec Ansible
- Supervision avec Prometheus & Grafana

## 💡 Technologies Principales

- **Cloud & IaC:** AWS, Terraform, Ansible
- **Containers:** Docker, Kubernetes, OpenShift
- **CI/CD:** GitHub Actions, GitHub Pages
- **Monitoring:** Prometheus, Grafana
- **Languages:** Python, Java, JavaScript, Bash
- **ML/AI:** TensorFlow, XGBoost, LSTM

## 🌐 Accès au Portfolio

- **URL:** https://hibanahri.github.io/ci-cd-webapp/
- **Email:** hibanahri264@gmail.com
- **LinkedIn:** linkedin.com/in/hiba-nahri
- **GitHub:** github.com/hibanahri

## 📈 DevOps Benefits

✅ **Automatisation:** Pas besoin de déployer manuellement
✅ **Rapidité:** Mise à jour instantanée après chaque push
✅ **Fiabilité:** Processus standardisé et reproductible
✅ **Traçabilité:** Historique complet dans Git
✅ **Scalabilité:** Peut être étendu avec tests, linting, etc.

## 🔐 Sécurité

- Repository avec branches protégées (si tu le souhaites)
- `.nojekyll` pour éviter les injections Jekyll
- Pas de secrets stockés en clair

## 📞 Support

Pour des questions sur le pipeline CI/CD:
- Consulte la [documentation GitHub Actions](https://docs.github.com/en/actions)
- Vérifie les logs dans l'onglet **Actions** de ton repo

---

**Future Ingénieure DevOps & Cloud** 🚀

