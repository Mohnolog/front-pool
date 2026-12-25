# BagPool – calcul des excédents bagages (front-end)

Application web née sur le terrain, à l'escale d'une grande compagnie aérienne française à Paris-CDG : elle calcule en quelques secondes l'excédent de poids et le montant à facturer quand un passager voyage avec plusieurs bagages en soute. Elle a été présentée au service Vente d'une grande compagnie aérienne française en mars 2025.

**Démo :** https://front-pool.netlify.app/ (bouton « Essayer la démo », sans inscription)
**API :** [Mohnolog/pool-back](https://github.com/Mohnolog/pool-back)

## Le besoin

Au comptoir, le calcul d'un excédent sur plusieurs bagages se fait souvent à la main : poids de chaque bagage, franchise selon la cabine, tolérance, tranches de prix. C'est lent quand la file d'attente s'allonge, et source d'erreurs. BagPool fait ce calcul à partir des seuls poids saisis.

## Fonctionnalités

- Saisie des poids de 1 à 10 bagages en cabine économique (YBag) et de 1 à 10 bagages avec une franchise plus élevée (JBag)
- Calcul automatique de l'excédent de poids et du prix correspondant, avec tolérance d'1 kg sur la franchise
- Historique des calculs : consultation, modification et suppression d'un ticket
- Compte de démonstration accessible en un clic, avec des tickets d'exemple
- Comptes utilisateurs avec deux rôles (Utilisateur, Admin) : un administrateur voit tous les tickets et gère les comptes
- Inscription avec photo de profil (hébergée sur Cloudinary)

## Stack

- React 18 + Vite
- React Router 6, React Hook Form
- Axios, js-cookie
- Font Awesome
- Déploiement : Netlify

## Lancer le projet en local

```bash
git clone https://github.com/Mohnolog/front-pool.git
cd front-pool
yarn install
```

Créer un fichier `.env` à la racine :

```
VITE_REACT_APP_BASE_URL=http://localhost:3000
```

Puis :

```bash
yarn dev
```

L'API ([pool-back](https://github.com/Mohnolog/pool-back)) doit tourner en parallèle.

## Auteur

**Mohamed Zaoui**, développeur full stack JavaScript et agent d'escale à Paris-CDG
[LinkedIn](https://www.linkedin.com/in/mohamed-z-10336a174/) · [GitHub](https://github.com/Mohnolog)
