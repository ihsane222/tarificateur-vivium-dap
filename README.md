# Tarificateur VIVIUM Building — Pack BE STRONGER

Outil interne DAP pour tarifer en < 3 min le pack Immo VIVIUM négocié via BE STRONGER. Ce n'est **pas** un remplaçant de Connect Value — c'est un **funnel amont** (pré-vente + pédagogie + reporting).

## Fichiers

| Fichier | Rôle |
|---|---|
| `tarificateur-vivium-building.html` | UI complète (5 écrans wizard) |
| `tarificateur-vivium-building.config.js` | Toutes les tables de taux VIVIUM isolées |
| `README-tarificateur-vivium.md` | Ce fichier |

## Déploiement

Ouvrir le `.html` dans un navigateur. Le fichier est standalone, aucune dépendance serveur. Les deux libs CDN (jsPDF + autotable) sont chargées à la demande.

Pour publication web : déposer les 2 fichiers au même endroit (l'HTML charge le `.config.js` par chemin relatif).

## Mettre à jour les taux VIVIUM

**Toujours éditer uniquement `tarificateur-vivium-building.config.js`**, jamais le HTML. Incrémenter le champ `version` à chaque révision (affiché dans l'en-tête de l'outil et dans chaque devis PDF).

Sections principales :
- `property.type1` / `property.type2` — tables de taux par tranche de capital
- `property.options` — franchises, abandon recours, bris machine, PJ bâtiment
- `liability.tranches` — RC ACP par nombre d'appartements
- `pj.first` / `pj.allin` — Protection Juridique ARCES
- `taxes` — placeholder 9,25 %, **à valider avec DAP**

## Reporting n8n

Chaque devis envoyé via le bouton « Envoyer au suivi DAP » POST un JSON sur :
```
https://n8n.srv1387885.hstgr.cloud/webhook/tarificateur-vivium-building
```

Workflow n8n créé : **Tarificateur VIVIUM Building — Logging devis** (ID `oF4f3F10fqHvES7g`).

État : **inactif** — à activer dans n8n et à compléter avec une étape de stockage (Google Sheet, DataTable n8n ou Supabase) selon préférence. Utile pour :
- Suivre la cible BE STRONGER (400 k€ de prime nouvelle en 2026)
- Auditer les dérogations au tableau indicatif (motifs)
- Analyser le taux de conversion devis → souscription

## Règles métier implémentées

Extraites du document signé BE STRONGER ↔ VIVIUM du **06/03/2026**.

### Éligibilité bloquante
- ≥ 4 entités de logement/travail
- Capital bâtiment : 500 k€ < C ≤ 40 M€
- Matériaux incombustibles
- ≤ 20 % surface commerciale (hors pharmacie), pas d'ateliers/entrepôts
- Risque pas déjà assuré VIVIUM/P&V

### Property Type 1 vs Type 2
- **Type 1** : ≤ 20 ans OU rénovation structurelle dans les 10 dernières années. S/P < 30 %.
- **Type 2** : > 20 ans sans rénovation. S/P < 30 %.
- **S/P ≥ 30 %** → hors scope, consultation VIVIUM obligatoire.

### Garde-fous
- **Plancher absolu 0,35 ‰** — jamais en dessous
- **Dérogation vs tableau indicatif** → motif obligatoire
- **Warning si taux < taux actuel client − 15 %** (conseil BE STRONGER)

### Bonus Business Deal
10 % de remboursement annuel si Property + Liability souscrits ensemble et S/P ≤ 30 %. Affiché comme estimation dans le récap.

## Scénarios de test

| # | Input | Attendu |
|---|---|---|
| 1 | Capital 600 k€, Type 1, taux indicatif | 0,80 ‰ × 600 000 = 480 € |
| 2 | Capital 3 M€, Type 2 | 0,58 ‰ × 3 000 000 = 1 740 € |
| 3 | Capital 12 M€, Type 2 + franchise ×5 + abandon recours 25 % + bris machine | 0,46 ‰ × 12 M × 0,85 × 1,25 + 100 ≈ 5 965 € |
| 4 | S/P 35 % | Bloque et affiche "hors scope" |
| 5 | Taux override 0,20 ‰ | Bloqué par plancher |
| 6 | Capital 400 k€ | Bloqué par capital min |
| 7 | Grille BE STRONGER : 500 m² × ABEX 830 × 1,80 × 1,00 | 747 000 € |

## Limites v1 — à traiter en v2

1. **Taxes à 9,25 %** = placeholder. Valeur exacte à confirmer (catégories différentes possibles pour incendie / RC / accidents / PJ).
2. **Multi-compagnies** : VIVIUM uniquement. AXA à intégrer quand BAT aura le fichier Word.
3. **Un devis = un bâtiment.** Les lots multi-immeubles arrivent en v2.
4. **Upload stats sinistres** non connecté : actuellement le courtier saisit le S/P à la main. L'upload PDF + extraction via Claude Vision est une amélioration ciblée pour v2.
5. **Dashboard cible BE STRONGER** (cumul prime 2026) : à construire après 2-3 semaines de données réelles dans n8n.
6. **Auth** : outil actuellement ouvert. Ajouter un login si diffusion large envisagée.

## Contact

Hors scope BE STRONGER : `boasupport@portima.com` (contact Portima / VIVIUM).
