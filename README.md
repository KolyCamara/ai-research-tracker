# AI Research Tracker

Application de démonstration qui explore des données bibliométriques en direct depuis [OpenAlex](https://openalex.org), en s’inspirant de la méthode de [Liu, Shapira & Yue (2021)](https://doi.org/10.1007/s11192-021-03868-4).

> **Important — portée scientifique :** les requêtes du tableau de bord et le Hit Ratio du laboratoire sont des adaptations limitées pour respecter les contraintes de l’API OpenAlex. Ils ne reproduisent pas exactement les recherches Web of Science de l’article et leurs ratios ne sont pas directement comparables.

## Fonctionnalités

- **Tableau de bord** : évolution annuelle des articles et classements par pays, établissement, financeur et domaine.
- **Laboratoire du Hit Ratio** : calcul exploratoire d’un terme et échantillon de notices à examiner manuellement.
- **Stratégie** : 204 termes candidats transcrits des tableaux 2 à 4, avec seuils ajustables.
- **Générateur de requêtes** : adaptations pour Web of Science, Scopus et OpenAlex; vérifiez toute requête avant une recherche formelle.
- **Méthode et limites** : définitions des métriques, différences par rapport à l’étude et limites des données.
- **Thèmes clair et sombre** : préférence conservée dans le navigateur.
- **Interface bilingue** : anglais par défaut, français disponible depuis l’en-tête; la langue choisie est mémorisée dans le navigateur.

## Exécution locale

1. Installer [Node.js](https://nodejs.org) 20.9 ou plus récent.
2. Créer une clé OpenAlex depuis https://openalex.org/settings/api.
3. Créer `.env.local` à la racine et y ajouter `OPENALEX_API_KEY=votre_cle`.
4. Lancer :
   ```bash
   npm install
   npm run dev
   ```
5. Ouvrir http://localhost:3000.

Ne partagez pas la clé et ne commitez jamais `.env.local`. Pour la production, configurez `OPENALEX_API_KEY` dans les variables secrètes de l’hébergeur. Toute clé déjà exposée doit être révoquée et remplacée.

## Vérification

```bash
npm test
npm run build
```

Le test des formes de requêtes réelles est facultatif et consomme l’API :

```powershell
$env:OPENALEX_API_KEY="votre_cle"; npm run check:live
```

## Données, quota et limites opérationnelles

- La période va de 2015 à l’année en cours; l’année en cours est incomplète.
- Les réponses OpenAlex sont mises en cache jusqu’à 24 heures.
- Une limitation locale et une file de requêtes réduisent les rafales et les erreurs 429. La limitation en mémoire n’est **pas partagée entre instances** et ne protège pas à elle seule une application à grande échelle. Pour une mise en production publique, configurez une limitation distribuée (par exemple Redis ou l’outil de l’hébergeur), des alertes de quota et un budget de requêtes.
- Les classements par pays et établissement peuvent se chevaucher lorsqu’un article possède plusieurs affiliations; ne les interprétez pas comme des parts exclusives.
- OpenAlex (CC0) et Web of Science n’ont pas la même couverture, indexation ni taxonomie.

## Publication

Sur Vercel, importez le dépôt et ajoutez `OPENALEX_API_KEY` dans les variables d’environnement avant le déploiement. Gardez `.env.local` hors de Git et contrôlez les fichiers suivis avant tout push.

## Référence

Liu, N., Shapira, P., & Yue, X. (2021), *Scientometrics*. Les tableaux de mots-clés sont transcrits et adaptés sous licence CC BY 4.0.
