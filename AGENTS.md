# Regles Agent - Portfoliov2

Ce fichier reprend les regles de `.cursor/rules` et `.cursor/agents` dans un format directement utilisable par les agents.

## Portee

- S'applique a tout le repo.
- En cas de conflit avec une demande explicite de l'utilisateur, confirmer puis suivre la demande utilisateur.

## Standards du projet

- Gestion d'erreurs: pas de `catch` vide. Logger et/ou remonter avec contexte utile.
- Secrets: jamais en dur. Utiliser des variables d'environnement pour toute info sensible.
- Typage: privilegier TypeScript strict et des types explicites.
- Simplicite: eviter les abstractions prematures, dossiers vides, hooks inutiles et sur-architecture.
- Validation: verifier les changements avant de considerer la tache terminee (build/lint/tests selon impact).

## Tests (Vitest)

- Vitest est la reference pour les tests unitaires et composants.
- Ajouter/mettre a jour les tests sur la logique et les composants critiques modifies.
- Tester le comportement, pas les details d'implementation.
- Couvrir cas nominal, erreurs et edge cases si pertinent.

## Clean Code et Atomic Design

- Un fichier = une responsabilite principale.
- Les composants React affichent et orchestrent l'interaction.
- La logique reutilisable va dans hooks/services/utils.

Niveaux Atomic:
- Atoms: UI primitive, sans logique metier.
- Molecules: assemblage d'atoms, logique UI seulement.
- Organisms: blocs de fonctionnalite avec orchestration legere.
- Pages/Templates: composition finale et orchestration de page.

## Shared vs Domaine (Rule of 2)

- Garder en domaine si specifique metier.
- Mutualiser dans `shared` seulement en cas de duplication reelle:
  - 1 usage: local
  - 2 usages: evaluer
  - 3+ usages: proposer passage en shared
- `shared` doit rester agnostique et ne pas dependre de `features`.

## Conventions de nommage

- Fichiers `.ts`: `camelCase` (sauf conventions framework).
- Fichiers composants `.tsx`: `PascalCase`, nom du fichier = nom du composant.
- Hooks: `useQuelqueChose.ts` et fonction `useQuelqueChose`.
- Dans le code:
  - composants/types/interfaces: `PascalCase`
  - variables/fonctions: `camelCase`
  - constantes: `UPPER_SNAKE_CASE`
  - classes CSS/attributs HTML: `kebab-case`
- Exceptions framework conservees: `index.ts`, `page.tsx`, `layout.tsx`, etc.

## Patterns Frontend

- Composants fonctionnels.
- Styles colocalises si possible.
- Accessibilite minimale: labels, hierarchie semantique, contraste.
- Performance: eviter les rerenders inutiles; optimiser quand justifie.

## Usage des subagents

Utiliser les subagents des que la tache correspond:

- `code-reviewer`: revue qualite, securite, maintenabilite apres modif.
- `refactor-advisor`: refactor, Atomic Design, decisions shared vs domaine.
- `test-writer`: ecriture/maj de tests Vitest (unitaires/composants).

Regle pratique:
- Si la demande parle de review, refactor ou tests, invoquer le subagent adapte sans attendre.
- En cas de doute entre review/refactor/tests, privilegier l'usage des subagents.

## Checklist de livraison

- Nommage clair
- Responsabilite unique
- Dependances minimales
- Pas de logique metier cachee dans les composants bas niveau
- Verification technique adaptee effectuee (build/lint/tests)
