# Le Gourmet - Site Web Restaurant

Un site web moderne et responsive pour restaurant gastronomique, développé avec HTML5, CSS3, JavaScript et des bibliothèques modernes.

## 🍽️ Fonctionnalités

### Pages Principales
- **Accueil** - Présentation du restaurant avec hero section et aperçu des spécialités
- **Menu** - Carte complète avec filtres par catégorie et animations
- **À propos** - Histoire du restaurant, équipe et valeurs
- **Galerie** - Photos du restaurant avec lightbox et carrousel
- **Réservation** - Formulaire de réservation avec validation en temps réel
- **Contact** - Informations de contact, formulaire et carte Google Maps

### Fonctionnalités Techniques
- ✅ Design responsive (mobile-first)
- ✅ Animations fluides avec AOS et GSAP
- ✅ Carrousels interactifs avec Swiper.js
- ✅ Validation de formulaires en temps réel
- ✅ Lightbox pour la galerie photos
- ✅ Filtres dynamiques pour le menu et la galerie
- ✅ Navigation sticky avec effet de scroll
- ✅ Optimisation des performances
- ✅ Accessibilité (ARIA, contraste, navigation clavier)

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** - Structure sémantique et SEO-friendly
- **CSS3** - Flexbox, Grid, animations et transitions
- **JavaScript ES6+** - Interactivité et logique métier

### Bibliothèques
- **AOS (Animate On Scroll)** - Animations au scroll
- **Swiper.js** - Carrousels et sliders
- **GSAP** - Animations avancées
- **Animate.css** - Animations CSS prêtes à l'emploi
- **Font Awesome** - Icônes vectorielles
- **Google Fonts** - Typographies (Playfair Display, Poppins)

### APIs
- **Google Maps API** - Carte interactive pour la page contact

## 📁 Structure du Projet

```
restaurant-website/
│
├── index.html              # Page d'accueil
├── menu.html               # Page menu
├── about.html              # Page à propos
├── gallery.html            # Page galerie
├── reservation.html        # Page réservation
├── contact.html            # Page contact
│
├── assets/
│   ├── images/             # Images du site
│   ├── fonts/              # Polices personnalisées
│   └── icons/              # Icônes SVG
│
├── css/
│   ├── style.css           # Styles principaux
│   ├── animations.css      # Animations personnalisées
│   ├── menu.css            # Styles spécifiques au menu
│   ├── about.css           # Styles spécifiques à la page à propos
│   ├── gallery.css         # Styles spécifiques à la galerie
│   ├── reservation.css     # Styles spécifiques à la réservation
│   └── contact.css         # Styles spécifiques au contact
│
├── js/
│   ├── main.js             # JavaScript principal
│   ├── menu.js             # Logique du menu
│   ├── about.js            # Logique de la page à propos
│   ├── gallery.js          # Logique de la galerie
│   ├── reservation.js      # Logique de la réservation
│   └── contact.js          # Logique du contact
│
└── libs/                   # Bibliothèques externes
```

## 🚀 Installation et Utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel pour le développement)

### Installation
1. Clonez ou téléchargez le projet
2. Ouvrez le fichier `index.html` dans votre navigateur
3. Ou utilisez un serveur web local :
   ```bash
   # Avec Python
   python -m http.server 8000
   
   # Avec Node.js (http-server)
   npx http-server
   
   # Avec PHP
   php -S localhost:8000
   ```

### Configuration Google Maps
1. Obtenez une clé API Google Maps
2. Remplacez `YOUR_API_KEY` dans `contact.html` par votre clé
3. Activez l'API Maps JavaScript dans la console Google Cloud

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `css/style.css` :
```css
:root {
    --primary-color: #d4af37;    /* Or */
    --secondary-color: #8b0000;  /* Rouge foncé */
    --accent-color: #ff6b35;     /* Orange */
    --dark-color: #1a1a1a;       /* Noir */
    --light-color: #f8f8f8;      /* Gris clair */
}
```

### Typographies
- **Titres** : Playfair Display (serif élégant)
- **Corps de texte** : Poppins (sans-serif moderne)

### Images
Remplacez les images dans le dossier `assets/images/` par vos propres photos :
- `hero-dish.jpg` - Photo principale de la page d'accueil
- `chef.jpg` - Photo du chef
- `restaurant-*.jpg` - Photos du restaurant
- `dish-*.jpg` - Photos des plats
- etc.

## 📱 Responsive Design

Le site est optimisé pour tous les appareils :
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px
- **Desktop** : > 1024px

### Breakpoints CSS
```css
@media (max-width: 768px) { /* Mobile */ }
@media (max-width: 480px) { /* Petit mobile */ }
```

## ⚡ Optimisations

### Performance
- Lazy loading des images
- Minification des fichiers CSS/JS (recommandé en production)
- Compression des images (WebP recommandé)
- Mise en cache des ressources statiques

### SEO
- Balises meta optimisées
- Structure HTML sémantique
- Schema.org pour les données structurées
- URLs propres et descriptives

### Accessibilité
- Navigation au clavier
- Contraste de couleurs respecté
- Attributs ARIA
- Texte alternatif pour les images

## 🔧 Fonctionnalités Avancées

### Formulaire de Réservation
- Validation en temps réel
- Vérification des disponibilités
- Génération de confirmation
- Sauvegarde locale des données

### Galerie Photos
- Lightbox avec navigation
- Filtres par catégorie
- Lazy loading
- Partage social

### Menu Interactif
- Filtres dynamiques
- Animations au survol
- Système de favoris
- Recherche dans le menu

## 🐛 Dépannage

### Problèmes Courants

**La carte Google Maps ne s'affiche pas**
- Vérifiez que votre clé API est correcte
- Assurez-vous que l'API Maps JavaScript est activée

**Les animations ne fonctionnent pas**
- Vérifiez que les bibliothèques AOS et GSAP sont chargées
- Assurez-vous que JavaScript est activé

**Problèmes de responsive**
- Vérifiez la balise viewport dans le HTML
- Testez sur différents appareils

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Ajouter de nouvelles fonctionnalités

## 📞 Support

Pour toute question ou support :
- Email : contact@legourmet.fr
- Téléphone : +33 1 23 45 67 89

---

**Le Gourmet** - Restaurant gastronomique d'exception depuis 1985

