import { audit } from "../../lib/method.js";
import { BOUNDED_CORE_TERMS, START_YEAR, CURRENT_YEAR } from "../../lib/openalex.js";

export default function Method() {
  const a = audit();
  return (
    <>
      <h1>Méthode et limites</h1>
      <section className="card">
        <h2>Méthode de l’étude de référence</h2>
        <ol>
          <li>Construire un corpus de référence avec l’expression « artificial intelligence » et 19 revues spécialisées.</li>
          <li>Extraire les mots-clés fréquents : 214 termes au total, dont 10 termes centraux et 204 termes à tester.</li>
          <li>Évaluer chaque terme avec le Hit Ratio et examiner manuellement 25 notices pour les ratios entre 30 % et 70 %.</li>
          <li>Ajouter la catégorie Web of Science « Artificial Intelligence ».</li>
        </ol>
      </section>
      <section className="card">
        <h2>Résultats rapportés par l’étude (Web of Science)</h2>
        <ul>
          <li>464 373 articles sur l’IA, de 1991 à mai 2020.</li>
          <li>La Chine représentait un peu moins de 45 % de la production mondiale en 2020; les États-Unis arrivaient en tête pour les indicateurs de citation.</li>
        </ul>
      </section>
      <section className="card">
        <h2>Ce que calcule cette application</h2>
        <ul>
          <li>Le tableau de bord recherche l’expression « artificial intelligence » (ou le sujet saisi) dans les titres et résumés, puis calcule l’union avec les articles de la sous-discipline OpenAlex 1702.</li>
          <li>Le laboratoire calcule le Hit Ratio sur la période {START_YEAR}–{CURRENT_YEAR}. Son noyau de comparaison est volontairement limité à {BOUNDED_CORE_TERMS.length} expressions ({BOUNDED_CORE_TERMS.join(", ")}) pour respecter les limites de requêtes d’OpenAlex.</li>
          <li>Les termes connus utilisent les variantes transcrites dans les tableaux; un terme nouveau est recherché tel qu’il est saisi. Le ratio de cette application n’est donc pas directement comparable au ratio calculé dans l’article.</li>
          <li>L’échantillon manuel est tiré des résultats du terme qui ne correspondent pas au noyau limité ci-dessus. Il aide à examiner le bruit, mais ne remplace pas une validation indépendante.</li>
          <li>La période inclut l’année en cours, dont les données sont nécessairement partielles. Les réponses OpenAlex peuvent rester en cache jusqu’à 24 heures.</li>
        </ul>
      </section>
      <section className="card">
        <h2>Audit des tableaux publiés</h2>
        <ul>
          <li>Lignes transcrites : {a.table2} (tableau 2) + {a.table3} (tableau 3) + {a.table4} (tableau 4) = {a.total}.</li>
          <li>Le tableau 3 indique {a.table3Included} termes « Include », alors que le texte en annonce 61. « Statistical Relational Learning » est marqué « Exclude » malgré un faible bruit, mais figure dans le tableau 5.</li>
          <li>Les colonnes B et A∩B de « Stochastic Gradient Descent » semblent inversées dans le tableau 3; la transcription les corrige.</li>
          <li>Le Hit Ratio de « AI » est de 17,4 % dans le tableau 4 et de 17,8 % dans le texte.</li>
        </ul>
      </section>
      <section className="card">
        <h2>Limites et interprétation</h2>
        <ul>
          <li>OpenAlex n’est pas Web of Science : couverture, indexation et types de documents diffèrent.</li>
          <li>Les jokers de la requête originale sont remplacés par des expressions explicites; la racinisation d’OpenAlex peut modifier les résultats.</li>
          <li>La catégorie 1702 est attribuée par article, pas par revue. Un article peut avoir plusieurs pays ou établissements associés : les classements ne sont donc pas des parts exclusives.</li>
          <li>Les nombres reflètent la version courante d’OpenAlex et peuvent évoluer; ils ne constituent pas une extraction figée et reproductible du corpus original.</li>
          <li>La limitation de débit intégrée est locale à chaque instance du serveur. Un déploiement à grande échelle nécessite une limitation partagée (par exemple via un service Redis) et une surveillance de quota.</li>
        </ul>
      </section>
    </>
  );
}
