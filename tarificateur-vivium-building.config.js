/**
 * CONFIG VIVIUM BUILDING — Pack Immo BE STRONGER
 * Source : document signé BE STRONGER ↔ VIVIUM du 06/03/2026 (V4)
 *
 * ⚠️ POUR METTRE À JOUR LES TAUX : éditer UNIQUEMENT ce fichier.
 * Ne pas toucher au HTML. Incrémenter "version" à chaque révision.
 */
const VIVIUM_CONFIG = {
  version: "2026-07-09.2",
  flotte: "800032",
  // Souscription incendie dédiée DAP (source : fiche Vivium guide courtier)
  contactHorsScope: "henri.marroy@vivium.be",

  commission: {
    property: 0.27,
    liability: 0.20,
    accidents: 0.20, // non précisée dans l'accord V4 — hypothèse à confirmer
    pj: 0.20
  },

  eligibility: {
    minEntites: 4,
    capitalMin: 500_000,
    capitalMax: 40_000_000,
    maxCommercialPct: 0.20
  },

  property: {
    tauxMinAbsolu: 0.00035, // 0,35 ‰ — plancher absolu

    // Tranches capital → taux en ‰ (per mille)
    // Lecture : si capital <= tranche.max, taux s'applique
    type1: [
      { max: 750_000, taux: 0.00080 },
      { max: 1_000_000, taux: 0.00075 },
      { max: 1_500_000, taux: 0.00065 },
      { max: 2_500_000, taux: 0.00055 },
      { max: 5_000_000, taux: 0.00050 },
      { max: 10_000_000, taux: 0.00045 },
      { max: 15_000_000, taux: 0.00040 },
      { max: Infinity, taux: 0.00035 }
    ],
    type2: [
      { max: 750_000, taux: 0.00092 },
      { max: 1_000_000, taux: 0.00086 },
      { max: 1_500_000, taux: 0.00075 },
      { max: 2_500_000, taux: 0.00063 },
      { max: 5_000_000, taux: 0.00058 },
      { max: 10_000_000, taux: 0.00052 },
      { max: 15_000_000, taux: 0.00046 },
      { max: Infinity, taux: 0.00040 }
    ],

    options: {
      franchise: {
        normale: { label: "Franchise normale", coef: 1.00 },
        double: { label: "Franchise × 2 (−5 %)", coef: 0.95 },
        quintuple: { label: "Franchise × 5 (−15 %)", coef: 0.85 },
        anglaise: { label: "Franchise anglaise (conseil surprime ≥ 5 %)", coef: 1.05 }
      },
      abandonRecours: {
        proprietairesMinoritaires: { label: "Propriétaires occupent ≤ 50 % des entités", coef: 1.25 },
        proprietairesMajoritaires: { label: "Propriétaires occupent > 50 % des entités", coef: 1.125 }
      },
      brisMachine: { label: "Bris de machine", surprimeFixe: 100 },
      pjBuilding: {
        tauxBase: 0.00005,        // 0,050 ‰
        tauxGrosCapital: 0.00003, // 0,030 ‰ dès 5 M€
        seuilCapital: 5_000_000,
        primeMinimum: 15
      }
    }
  },

  // Table RC ACP — prime fixe HT par tranche de nb d'appartements
  liability: {
    tranches: [
      { maxApt: 5, prime: 65 },
      { maxApt: 10, prime: 80 },
      { maxApt: 25, prime: 105 },
      { maxApt: 50, prime: 130 },
      { maxApt: 75, prime: 160 },
      { maxApt: 100, prime: 190 },
      { maxApt: 150, prime: 220 },
      { maxApt: 200, prime: 250 }
    ],
    majorations: {
      pjLiee: 0.10,           // +10 % si PJ liée
      syndicNonPro: 0.50      // +50 % si syndic non professionnel
    }
  },

  accidents: {
    primeParPersonne: 30
  },

  pj: {
    first: {
      primeMin: 130,
      tranches: [
        { minCapital: 0, taux: 0.00010 },
        { minCapital: 3_000_000, taux: 0.00009 },
        { minCapital: 4_000_000, taux: 0.00008 },
        { minCapital: 5_000_000, taux: 0.00007 }
      ]
    },
    allin: {
      primeMin: 180,
      tranches: [
        { minCapital: 0, taux: 0.00013 },
        { minCapital: 3_000_000, taux: 0.00012 },
        { minCapital: 4_000_000, taux: 0.00011 },
        { minCapital: 5_000_000, taux: 0.00010 }
      ]
    }
  },

  businessDeal: {
    bonusPct: 0.10,           // 10 % des primes acquises
    seuilSP: 0.30             // si S/P ≤ 30 %
  },

  // Clauses référencées dans les contrats (pour affichage devis)
  clauses: {
    masterBuilding: "1420",
    pertesIndirectes: "1764-1765",
    tousRisquesSauf: "1820",
    abandonRecours: "1051",
    connectValue: "1819",
    grilleAutre: "1360",
    expertiseAutre: "1361",
    evaluationProcuration: "1311",
    premierRisque: "1348",
    inspectionRCC: "1310"
  },

  // Taxes & cotisations Belgique
  // Incendie : 9,25 % taxe + 6,56 % cotisation INAMI = 15,81 % (sources : SPF Finances, INAMI)
  // RC / accidents / PJ : à faire confirmer par la compta (avis d'échéance VIVIUM)
  taxes: {
    incendie: 0.1581,
    rc: 0.0925,
    accidents: 0.0440,
    pj: 0.0925
  },

  // Grille d'évaluation capital BE STRONGER (réimplémentation de l'Excel Immo Pack)
  grilleCapital: {
    abexParDefaut: 1056, // indice S1/2026 — mettre à jour à chaque révision semestrielle (janvier/juillet)
    coefType: {
      simple: 1.80,
      luxueux: 1.95
    },
    coefFacades: {
      "2": 1.00,
      "3": 1.05,
      "4": 1.15
    }
  }
};

// Export si utilisé en module, sinon dispo sur window
if (typeof module !== "undefined" && module.exports) {
  module.exports = VIVIUM_CONFIG;
}
