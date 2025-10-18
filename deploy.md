# Guide de Déploiement - Le Gourmet

Ce guide vous explique comment déployer le site web du restaurant Le Gourmet sur différents hébergeurs.

## 🚀 Options de Déploiement

### 1. Hébergement Web Traditionnel

#### Préparation des fichiers
```bash
# Créer un dossier de déploiement
mkdir restaurant-deploy
cp -r * restaurant-deploy/

# Optimiser les images (optionnel)
# Utiliser des outils comme ImageOptim, TinyPNG, ou Squoosh

# Minifier les fichiers CSS/JS (optionnel)
# Utiliser des outils comme UglifyJS, CleanCSS
```

#### Configuration serveur
- **Apache** : Utiliser le fichier `.htaccess` fourni
- **Nginx** : Configurer la compression et le cache
- **IIS** : Utiliser `web.config` pour la configuration

### 2. Hébergement Cloud

#### Netlify
1. Connecter votre repository GitHub
2. Configurer les paramètres de build :
   - Build command: `echo "No build needed"`
   - Publish directory: `.`
3. Ajouter les variables d'environnement si nécessaire

#### Vercel
1. Installer Vercel CLI : `npm i -g vercel`
2. Déployer : `vercel --prod`
3. Configurer les domaines personnalisés

#### GitHub Pages
1. Activer GitHub Pages dans les paramètres du repository
2. Choisir la branche source
3. Le site sera disponible à `https://username.github.io/repository-name`

### 3. CDN et Optimisations

#### Cloudflare
1. Ajouter votre domaine à Cloudflare
2. Activer les optimisations :
   - Auto Minify (HTML, CSS, JS)
   - Brotli Compression
   - Rocket Loader
   - Mirage (optimisation images)

#### Configuration CDN
```javascript
// Exemple de configuration pour un CDN
const CDN_CONFIG = {
    baseUrl: 'https://cdn.example.com',
    images: '/images/',
    css: '/css/',
    js: '/js/'
};
```

## 🔧 Configuration Avancée

### Variables d'Environnement
Créer un fichier `.env` pour les configurations sensibles :
```env
# Google Maps API
GOOGLE_MAPS_API_KEY=your_api_key_here

# Configuration email
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_password

# Configuration base de données (si nécessaire)
DB_HOST=localhost
DB_NAME=restaurant_db
DB_USER=db_user
DB_PASS=db_password
```

### Configuration SSL
```apache
# .htaccess - Redirection HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### Configuration Cache
```apache
# .htaccess - Cache des ressources statiques
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

## 📊 Monitoring et Analytics

### Google Analytics
```html
<!-- Ajouter dans le <head> de chaque page -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Google Search Console
1. Vérifier la propriété du site
2. Soumettre le sitemap
3. Surveiller les erreurs d'indexation

### Monitoring des Performances
```javascript
// Exemple de monitoring avec Web Vitals
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🔒 Sécurité

### Headers de Sécurité
```apache
# .htaccess - Headers de sécurité
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://maps.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;"
</IfModule>
```

### Protection contre les attaques
- Validation côté serveur des formulaires
- Limitation du taux de requêtes
- Protection CSRF
- Chiffrement des données sensibles

## 📱 PWA (Progressive Web App)

### Manifest.json
```json
{
  "name": "Le Gourmet Restaurant",
  "short_name": "Le Gourmet",
  "description": "Restaurant gastronomique d'exception",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1a1a1a",
  "theme_color": "#d4af37",
  "icons": [
    {
      "src": "assets/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "assets/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker
```javascript
// sw.js - Service Worker basique
const CACHE_NAME = 'le-gourmet-v1';
const urlsToCache = [
  '/',
  '/css/style.css',
  '/js/main.js',
  '/assets/images/hero-dish.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

## 🧪 Tests de Déploiement

### Checklist Pré-Déploiement
- [ ] Tous les liens fonctionnent
- [ ] Images optimisées et chargent correctement
- [ ] Formulaires fonctionnent
- [ ] Site responsive sur tous les appareils
- [ ] Temps de chargement acceptable
- [ ] SSL configuré
- [ ] Analytics configuré
- [ ] Sitemap généré
- [ ] Robots.txt configuré

### Tests Post-Déploiement
- [ ] Vérifier toutes les pages
- [ ] Tester les formulaires
- [ ] Vérifier les performances
- [ ] Tester sur différents navigateurs
- [ ] Vérifier l'indexation Google

## 📈 Optimisations Post-Déploiement

### Performance
- Analyser avec Google PageSpeed Insights
- Optimiser les images avec WebP
- Implémenter le lazy loading
- Utiliser un CDN

### SEO
- Optimiser les meta descriptions
- Ajouter des données structurées
- Créer un sitemap XML
- Optimiser les URLs

### Conversion
- A/B tester les formulaires
- Optimiser les call-to-action
- Améliorer l'expérience mobile
- Ajouter des témoignages

## 🆘 Dépannage

### Problèmes Courants

**Site ne se charge pas**
- Vérifier la configuration DNS
- Vérifier les permissions de fichiers
- Vérifier les logs d'erreur

**Images ne s'affichent pas**
- Vérifier les chemins des images
- Vérifier les permissions
- Vérifier la compression

**Formulaires ne fonctionnent pas**
- Vérifier la configuration email
- Vérifier les scripts côté serveur
- Vérifier les logs d'erreur

### Support
- Consulter les logs du serveur
- Utiliser les outils de développement du navigateur
- Tester avec différents navigateurs
- Vérifier la console JavaScript

---

**Note** : Ce guide est un exemple. Adaptez les configurations selon votre hébergeur et vos besoins spécifiques.

