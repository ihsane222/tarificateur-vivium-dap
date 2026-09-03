/**
 * CONFIG VIVIUM BUILDING — Pack Immo BE STRONGER
 * Source tarifaire : accord signé BE STRONGER ↔ VIVIUM du 06/03/2026 (V4)
 * Source clausier  : « Clauses IMMO PACK by BE STRONGER » (DB, version def 1.0)
 *
 * ⚠️ POUR METTRE À JOUR LES TAUX : éditer UNIQUEMENT ce fichier.
 * Ne pas toucher au HTML. Incrémenter "version" à chaque révision.
 */
const VIVIUM_CONFIG = {
  version: "2026-09-03.1",
  flotte: "800032",
  // Souscription incendie dédiée DAP (source : fiche Vivium guide courtier)
  contactHorsScope: "henri.marroy@vivium.be",

  /* ---------------------------------------------------------------------
     CONTACTS VIVIUM — canal direct communiqué par Nelly Van de Pontsele
     (mails du 19/08/2026 et du 03/09/2026)
  --------------------------------------------------------------------- */
  contacts: [
    {
      nom: "Henri Marroy",
      role: "Souscription Building — contact n° 1",
      email: "henri.marroy@vivium.be",
      tel: "02/406.85.62",
      primaire: true
    },
    {
      nom: "Eve Hupe",
      role: "Souscription copropriétés — contact n° 2",
      detail: "Underwriter PE/KO — Small Companies · Business Operations Non-Life",
      email: "Eve.Hupe@pvgroup.be",
      tel: "02/406.35.11"
    },
    {
      nom: "Cécile Vandenborre",
      role: "Souscription Building — back-up",
      email: "cecile.vandenborre@vivium.be",
      tel: "02/250.92.96"
    },
    {
      nom: "Justine Daniaux",
      role: "Souscription Building — back-up",
      email: "justine.daniaux@pv.be",
      tel: "02/406.35.11"
    },
    {
      nom: "Thibaut Vastersaegher",
      role: "Flotte RC ACP — BE STRONGER",
      email: "thibaut.vastersaegher@pvgroup.be",
      tel: "02/250.92.71",
      scope: "liability"
    }
  ],

  /* ---------------------------------------------------------------------
     DOCUMENTS DE RÉFÉRENCE joints à l'outil
  --------------------------------------------------------------------- */
  documents: [
    {
      titre: "Accord spécial de coopération « Building » — V4",
      detail: "BE STRONGER ↔ VIVIUM, signé le 06/03/2026. Document en vigueur : il annule et remplace toutes les versions précédentes. Connexion Microsoft DAP requise.",
      // Confidentiel (commissions 27 %/20 %, cibles de production, engagement S/P) :
      // servi depuis OneDrive DAP, jamais depuis outils.dap.be ni le repo public.
      // Accès réservé aux personnes de Degauquier & Partners disposant du lien.
      fichier: "https://degauquier-my.sharepoint.com/personal/ife_dap_be/Documents/Formation%20interne%20BS%20DAP%20SO/Fiches%20BeStronger/Accord-BE-STRONGER-VIVIUM-Building-V4-20260306.pdf",
      disponible: true,
      externe: true,
      icone: "📕",
      confidentiel: true
    },
    {
      titre: "Clausier « Clauses IMMO PACK by BE STRONGER »",
      detail: "Texte intégral des clauses 1354, 1420, 1820, 1829-1830 (Immo Pack), 1764-1765, 1051, 1310, 1311, 1348, 1819 et franchises. Consultable directement ; l'original .docx est lié en haut de page.",
      // Version consultable servie par outils.dap.be (texte de clause repris
      // tel quel dans les conditions particulières du client). L'original .docx
      // reste sur OneDrive DAP, lié depuis l'en-tête de la page.
      fichier: "clausier-be-stronger.html",
      disponible: true,
      icone: "📘",
      confidentiel: true
    },
    {
      titre: "Grille d'expertise Immo Pack",
      detail: "Grille officielle d'évaluation du capital bâtiment (superficie × ABEX × coefficients).",
      fichier: "Grille_d_expertise_Immo_Pack.pdf",
      disponible: true,
      icone: "📗"
    }
  ],

  commission: {
    property: 0.27,
    liability: 0.20,
    accidents: 0.20, // non précisée dans l'accord V4 — hypothèse à confirmer
    pj: 0.20
  },

  eligibility: {
    minEntites: 4,
    capitalMin: 500_000,   // borne INCLUSIVE (arbitrage Guillaume Sanders 19/08/2026)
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
        normale: { label: "Franchise normale", coef: 1.00, clause: null },
        double: { label: "Franchise × 2 (−5 %)", coef: 0.95, clause: "FR2" },
        quintuple: { label: "Franchise × 5 (−15 %)", coef: 0.85, clause: "FR5" },
        anglaise: { label: "Franchise anglaise (conseil surprime ≥ 5 %)", coef: 1.05, clause: "FRA" }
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

  /* ---------------------------------------------------------------------
     CLAUSIER — résumé de ce qui est couvert au regard de la convention.
     Alimente les fenêtres « ⓘ » affichées partout où une clause est citée.
     Texte condensé du clausier « Clauses IMMO PACK by BE STRONGER ».
  --------------------------------------------------------------------- */
  clausier: {
    "1420": {
      num: "1420",
      titre: "Masterclause « Building »",
      resume: "Extensions de garantie propres aux immeubles à appartements, greffées sur les conditions générales VIVIUM Immeuble (produit 293). Montants à l'indice ABEX 730.",
      points: [
        "<strong>Heurt</strong> : pas de recours contre l'assuré si le dommage au bâtiment est causé par son propre véhicule (sauf s'il est lui-même couvert en RC). Tiers non identifié → déclaration à la Police obligatoire.",
        "<strong>Vandalisme / vol de parties du bâtiment</strong> : 12 000 € par sinistre, ramenés à 6 000 € pour les graffitis.",
        "<strong>Tempête / grêle / neige</strong> : pare-soleil, enceintes de terrasse et brise-vent ancrés couverts jusqu'à 6 000 € par assuré et 18 000 € par sinistre ; carports 12 000 € par sinistre (contenu exclu).",
        "<strong>Dégâts des eaux</strong> : infiltration par murs, balcons et terrasses ; fuites des installations de chauffage central et d'eau chaude. Perte d'eau indemnisée jusqu'à 6 000 € par sinistre. Les dégâts liés à des travaux ne sont exclus que s'il y a lien de cause à effet, et l'exclusion reste limitée à l'appartement concerné.",
        "<strong>Mazout</strong> : 6 000 € pour le mazout écoulé, 18 000 € pour l'assainissement du sol.",
        "<strong>Bris de vitrages</strong> : sanitaires inclus ; vitraux d'art jusqu'à 6 000 € par sinistre.",
        "<strong>RC bâtiment</strong> : couvre aussi les dommages causés à des tiers par des bénévoles travaillant occasionnellement pour la copropriété. Dommages aux parties communes : 6 000 € par sinistre.",
        "<strong>Accident mortel</strong> : 6 000 € par assuré (max 50 000 € par sinistre) en cas de décès suite à un sinistre couvert ou à une intoxication au CO.",
        "<strong>Hospitalisation</strong> : 36 €/jour pendant 90 jours maximum.",
        "<strong>Déménagements</strong> : dégâts aux parties communes causés à l'entrée ou à la sortie d'un occupant, 6 000 € par sinistre (franchise doublée).",
        "<strong>Contenu des parties communes</strong> appartenant aux copropriétaires en indivision : 6 000 € par sinistre (vol/vandalisme uniquement avec traces d'effraction).",
        "<strong>Moins-value esthétique</strong> déterminée par l'expert : 3 000 € par sinistre."
      ],
      condition: "Reprise systématiquement en Type 1 et en Type 2."
    },
    "1354": {
      num: "1354",
      titre: "Pertes indirectes 10 %",
      resume: "Majoration forfaitaire de 10 % de l'indemnité contractuellement due, avec un maximum de 24 000 € (ABEX 730), pour couvrir les frais annexes non chiffrables.",
      points: [
        "S'applique aux « Garanties de base » et à la garantie « Catastrophes naturelles ».",
        "<strong>N'entrent pas</strong> dans le calcul : les garanties de responsabilité (responsabilité locative, RC bâtiment, recours des tiers), la garantie « dégradations immobilières à l'occasion d'un vol / vandalisme » (art. 18), l'Assistance habitation et les frais d'expertise de l'article 34."
      ],
      condition: "Reprise systématiquement en Type 1 et en Type 2.",
      alerte: "L'accord V4 mentionne par erreur « clauses 1764-1765 » pour les pertes indirectes. Le clausier est clair : <strong>1354 = pertes indirectes</strong>, <strong>1764-1765 = bris de machine</strong>."
    },
    "1820": {
      num: "1820",
      titre: "Tous Risques Sauf",
      resume: "Bascule la police d'une logique de périls dénommés vers une logique « tout ce qui n'est pas exclu est couvert » : tout dégât matériel ou disparition dû à un événement soudain, imprévisible ou irrésistible, hors périls déjà visés aux articles 12-24 et 26-28 des CG.",
      points: [
        "Complétée par l'Assistance Habitation, le Recours des tiers et les garanties complémentaires / dommages indirects. Idem pour Pertes indirectes et Protection juridique si souscrites.",
        "Biens couverts uniquement à la situation du risque (art. 11.1). Pas de couverture aux endroits de l'art. 11.2.",
        "<strong>Biens exclus</strong> : bâches, tentes et structures gonflables, biens en transport, biens non réceptionnés, véhicules soumis à l'assurance RC auto, le sol.",
        "<strong>Exclusions principales</strong> : détérioration progressive, usure, oxydation, moisissure, vermine, pollution, vices de conception ou de matériaux, bris d'équipements électroniques et de machines (les dommages consécutifs restent couverts), cyber, disparition simple, fissures sans atteinte à la stabilité, dépréciations esthétiques, humidité ascendante et infiltrations par le sol, faits intentionnels, vol et extorsion, dommages immatériels."
      ],
      condition: "<strong>Type 1</strong> : accordée systématiquement.<br><strong>Type 2</strong> : accordée <strong>uniquement si S/P &lt; 20 %</strong> sur les 5 dernières années.",
      alerte: "En Type 2 avec un S/P ≥ 20 %, la clause n'est pas disponible — l'offre doit être présentée en périls dénommés."
    },
    "BS": {
      num: "1829-1830",
      titre: "Clause « Immo Pack by BE STRONGER »",
      resume: "La clause différenciante de l'accord : elle empile sur la masterclause 1420 une série d'extensions négociées par BE STRONGER. C'est l'argument commercial principal face à AG, AXA ou Aedes.",
      points: [
        "<strong>Contrat non-mandatable</strong> : il ne peut pas être transféré tel quel à un autre courtier par simple avis de changement d'intermédiaire.",
        "<strong>Interprétation</strong> : en cas de doute sur une clause, l'interprétation la plus favorable au preneur (ou à l'assuré) prévaut toujours.",
        "<strong>Définition élargie du bâtiment</strong> : annexes et dépendances, trottoirs, piscines, signalisations, barrières, antennes TV, tentes solaires ancrées, panneaux solaires, domotique, vidéosurveillance et systèmes de sécurité — plus les améliorations immobilières des propriétaires (cuisine équipée, salle d'eau, revêtements, portes, sécurité).",
        "<strong>Réunions d'ACP</strong> : responsabilité locative ou d'occupant couverte partout en Belgique pour un local utilisé temporairement pour une AG, jusqu'à 840 000 € par sinistre.",
        "<strong>Vandalisme</strong> : relevé de 12 000 € à <strong>25 000 €</strong> par sinistre (graffitis : 15 000 € au lieu de 6 000 €). Dégradations causées par les forces de l'ordre ou les services d'urgence également couvertes, même hors périls garantis. Vol ou perte de clés : serrurier et remplacement des serrures jusqu'à 6 500 €.",
        "<strong>Vitrages isolants</strong> de moins de 10 ans : la condensation de l'ensemble des vitrages compte pour un seul sinistre.",
        "<strong>RC bâtiment — parties communes</strong> : relevé de 6 000 € à <strong>11 000 €</strong> par sinistre, plus 25 000 € par sinistre pour les dommages immatériels consécutifs.",
        "<strong>Moins-value esthétique</strong> : relevée de 3 000 € à <strong>6 000 €</strong> par sinistre.",
        "<strong>Jardin et jardins-toitures</strong> : remise en état après heurt, tempête, grêle, neige ou catastrophe naturelle jusqu'à 25 000 € par sinistre et 1 200 € par arbre. Frais d'ouverture et de remise en état du jardin pris en charge pour réparer les conduites, même sans dégât apparent. Vol de plantations couvert jusqu'à 10 000 € si le jardin est clôturé et qu'il y a effraction.",
        "<strong>Frais d'expertise</strong> : si le preneur mandate son propre expert, VIVIUM intervient à hauteur de 5 % de l'indemnité, plafonné à 64 000 €.",
        "<strong>Frais de logement</strong> : acquis pendant toute la durée normale de reconstruction (et non plus limités dans le temps).",
        "<strong>Chômage immobilier</strong> : étendu de la déclaration du sinistre jusqu'à la signature du PV d'expertise amiable, en plus de la période normale de reconstruction.",
        "<strong>Panneaux photovoltaïques</strong> : perte de revenu et perte de certificats verts indemnisées pendant 3 mois maximum, selon une formule kWc / heures d'ensoleillement (référence Uccle). Franchise de 7 jours, rétroactive dès le 1<sup>er</sup> jour au-delà.",
        "<strong>Frais de syndic</strong> : 10 % de l'indemnité bâtiment, plafonnés à 9 000 €, pour les prestations du syndic liées au sinistre.",
        "<strong>Bris de machine étendu</strong> : la garantie couvre aussi les installations de cogénération, y compris quand elles ne sont pas la propriété du preneur (renonciation à recours contre le tiers propriétaire).",
        "<strong>Ondes de choc</strong> dues au passage du mur du son : couvertes."
      ],
      condition: "Reprise systématiquement dans les contrats souscrits sous l'accord BE STRONGER. Éditée en deux clauses : <strong>1829</strong> (partie 1/2) et <strong>1830</strong> (partie 2/2).",
      alerte: "Le clausier et l'accord V4 la désignent encore par « Clause XXXX ». Les numéros réels sont <strong>1829</strong> et <strong>1830</strong> — relevés sur l'offre VIVIUM IMMEUBLE n° 12.161.011 du 06/07/2026."
    },
    "1764-1765": {
      num: "1764-1765",
      titre: "Bris de machine (option)",
      resume: "Couvre le risque électrique et le bris de machine des équipements techniques du bâtiment, à concurrence de 50 000 € par sinistre (ABEX 744) pour l'ensemble des équipements. Surprime fixe de 100 € HT.",
      points: [
        "<strong>Équipements visés</strong> : ascenseurs et monte-charges à usage privé, chauffage et conditionnement d'air, épuration / drainage / évacuation d'eau, protection et domotique, hydrothérapie et relaxation, installations dites « d'énergie verte ».",
        "<strong>Risque électrique</strong> : court-circuit, surintensité, surtension, surcharge accidentelle, foudre et électricité atmosphérique ; incendie ou explosion né à l'intérieur de l'appareil.",
        "<strong>Bris de machine</strong> : vice de matière / construction / montage, vibration, déréglage, desserrage, fatigue moléculaire, survitesse, échauffement, grippage, manque de graissage, coup d'eau, surchauffe, manque d'eau.",
        "<strong>Prévention obligatoire</strong> : conformité légale et <strong>contrat d'entretien en vigueur au moment du sinistre</strong>. À défaut, pas d'indemnisation s'il y a lien causal.",
        "<strong>Indemnisation</strong> : facture de réparation sans vétusté, plafonnée à la valeur à neuf jusqu'à 4 ans d'âge, puis valeur conventionnelle = valeur à neuf − 10 % par année d'âge (vétusté plafonnée à 90 %).",
        "<strong>Exclusions notables</strong> : vices connus à la souscription, essais, remise en service avant réparation définitive, fautes du réparateur, outils interchangeables, pièces à usure accélérée (câbles, chaînes, courroies, joints, pneus, batteries), consommables, revêtements réfractaires et parties en verre."
      ],
      condition: "Option — surprime de 100 € hors taxes."
    },
    "1051": {
      num: "1051",
      titre: "Abandon de recours contre locataires et occupants",
      resume: "VIVIUM renonce au recours qu'elle pourrait exercer contre les (sous-)locataires ou occupants du bâtiment sur base des articles 1732, 1733 et 1735 du Code civil.",
      points: [
        "Exception : la malveillance reste toujours susceptible de recours.",
        "VIVIUM conserve son recours dans la mesure où la responsabilité de la personne est <strong>effectivement garantie par un contrat d'assurance</strong>.",
        "La garantie « Recours des tiers » est également acquise aux (sous-)locataires et occupants."
      ],
      condition: "Surprime de 25 % si les propriétaires occupent ≤ 50 % des entités, 12,5 % s'ils en occupent > 50 %. Sur base d'une déclaration sur l'honneur du courtier à la souscription — sans conséquence sur le règlement des sinistres."
    },
    "FR2": {
      num: "Franchise × 2",
      titre: "Franchise doublée (option)",
      resume: "La franchise des garanties de base est portée à <strong>430,34 €</strong> (indice des prix à la consommation de janvier 2008 = 207,69, base 100 en 1981), en échange d'une réduction de prime de 5 %.",
      points: [],
      condition: "Option — réduction de 5 % sur la prime Property."
    },
    "FR5": {
      num: "Franchise × 5",
      titre: "Franchise quintuplée (option)",
      resume: "La franchise des garanties de base est portée à <strong>1 075,85 €</strong> (indice des prix à la consommation de janvier 2008 = 207,69, base 100 en 1981), en échange d'une réduction de prime de 15 %.",
      points: [],
      condition: "Option — réduction de 15 % sur la prime Property."
    },
    "FRA": {
      num: "Franchise anglaise",
      titre: "Franchise anglaise « building » (option)",
      resume: "Franchise fixée à <strong>1 000 € non indexés</strong>, qui disparaît intégralement dès que le dommage la dépasse.",
      points: [
        "Si les dégâts matériels HT sont <strong>supérieurs</strong> à 1 000 € : aucune franchise n'est retenue.",
        "Si les dégâts matériels HT sont <strong>inférieurs</strong> à 1 000 € : la franchise s'applique intégralement — donc aucune indemnisation."
      ],
      condition: "Option. VIVIUM <strong>conseille vivement</strong> de demander une surprime d'au moins 5 %."
    },
    "1310": {
      num: "1310",
      titre: "Évaluation par un représentant ou un expert de la compagnie",
      resume: "Le bâtiment a été évalué par un représentant VIVIUM (Risk Control Consultant) ou un expert agréé. En contrepartie, l'assuré obtient un double avantage.",
      points: [
        "<strong>Pas de règle proportionnelle</strong> sur les dégâts au bâtiment.",
        "<strong>Indemnisation en valeur à neuf</strong> (propriétaire) ou en valeur réelle (locataire / occupant) même si les dégâts dépassent le capital assuré.",
        "Obligation : si des travaux de transformation, réaménagement ou agrandissement dépassent 10 % du montant assuré, une nouvelle évaluation doit être demandée sous peine de perdre ces deux avantages."
      ],
      condition: "Inspection obligatoire par un Risk Control Consultant VIVIUM dès que le capital dépasse 15 000 000 € ou que le bâtiment compte plus de 10 niveaux (rez + 9)."
    },
    "1311": {
      num: "1311",
      titre: "Évaluation par un intermédiaire de la compagnie (procuration)",
      resume: "Le bâtiment a été évalué par le courtier via un système basé sur la superficie ou le volume. Mêmes avantages que la clause 1310.",
      points: [
        "<strong>Pas de règle proportionnelle</strong> sur les dégâts au bâtiment.",
        "<strong>Indemnisation en valeur à neuf</strong> (propriétaire) ou réelle (locataire / occupant) même au-delà du capital assuré.",
        "Nouvelle évaluation obligatoire si des travaux dépassent 10 % du montant assuré."
      ],
      condition: "Applicable jusqu'à 10 niveaux et 15 000 000 € de capital."
    },
    "1819": {
      num: "1819",
      titre: "Évaluation via Connect Value",
      resume: "Le bâtiment a été évalué avec Connect Value, l'outil mis à disposition par VIVIUM. Mêmes avantages que les clauses 1310 et 1311.",
      points: [
        "<strong>Pas de règle proportionnelle</strong> sur les dégâts au bâtiment.",
        "<strong>Indemnisation en valeur à neuf</strong> (propriétaire) ou réelle (locataire / occupant) même au-delà du capital assuré.",
        "Nouvelle évaluation obligatoire si des travaux dépassent 10 % du montant assuré."
      ],
      condition: "Méthode <strong>recommandée par VIVIUM</strong>. Nécessite d'avoir suivi la formation Connect Value offerte par la compagnie."
    },
    "1348": {
      num: "1348",
      titre: "Premier risque bâtiment",
      resume: "Le bâtiment est assuré au premier risque : les dommages sont indemnisés sans règle proportionnelle, mais uniquement jusqu'à concurrence du montant assuré.",
      points: [
        "⚠️ Contrairement aux clauses 1310 / 1311 / 1819, il n'y a <strong>pas</strong> d'indemnisation au-delà du capital assuré. Le plafond est ferme."
      ],
      condition: "Applicable jusqu'à 10 niveaux et 15 000 000 € de capital."
    },
    "1360": {
      num: "1360",
      titre: "Reprise de la grille d'une autre compagnie",
      resume: "Le capital est repris d'une grille d'évaluation établie par une compagnie n'appartenant pas au groupe P&V.",
      points: [],
      condition: "Prévue par l'accord V4 (§ Détermination du capital). ⚠️ Le texte de cette clause ne figure pas dans le clausier « Immo Pack by BE STRONGER » — à demander à VIVIUM avant de s'en prévaloir auprès d'un client."
    },
    "1361": {
      num: "1361",
      titre: "Reprise de l'expertise d'une autre compagnie",
      resume: "Le capital est repris d'une expertise réalisée par une compagnie n'appartenant pas au groupe P&V.",
      points: [],
      condition: "Prévue par l'accord V4 (§ Détermination du capital). ⚠️ Le texte de cette clause ne figure pas dans le clausier « Immo Pack by BE STRONGER » — à demander à VIVIUM avant de s'en prévaloir auprès d'un client."
    }
  },

  // Clauses référencées dans les contrats (pour affichage devis)
  clauses: {
    masterBuilding: "1420",
    immoPackBeStronger: "BS",
    pertesIndirectes: "1354",
    tousRisquesSauf: "1820",
    brisMachine: "1764-1765",
    abandonRecours: "1051",
    connectValue: "1819",
    grilleAutre: "1360",
    expertiseAutre: "1361",
    evaluationProcuration: "1311",
    premierRisque: "1348",
    inspectionRCC: "1310"
  },

  /* ---------------------------------------------------------------------
     GARANTIES DES PRODUITS COMPLÉMENTAIRES (étape 4)
     Source : accord V4 du 06/03/2026
  --------------------------------------------------------------------- */
  garanties: {
    property: {
      cg: "Conditions générales « VIVIUM Immeuble » — produit commercial 293",
      preneur: "L'association des copropriétaires ou le propriétaire de l'immeuble",
      lignes: [
        ["Structure contractuelle", "CG VIVIUM Immeuble (293) + masterclause Building (1420) + pertes indirectes 10 % (1354) + Tous Risques Sauf (1820) + clause Immo Pack by BE STRONGER"],
        ["Pertes indirectes", "+10 % de l'indemnité, max. 24 000 € (ABEX 730)"],
        ["Frais de syndic", "10 % de l'indemnité bâtiment, max. 9 000 € (ABEX 730)"],
        ["Frais d'expertise du preneur", "5 % de l'indemnité, max. 64 000 € (ABEX 730)"],
        ["RC bâtiment — parties communes", "11 000 € par sinistre + 25 000 € de dommages immatériels consécutifs"],
        ["Vandalisme / graffitis", "25 000 € / 15 000 € par sinistre (ABEX 730)"],
        ["Jardin", "25 000 € par sinistre, 1 200 € par arbre"],
        ["Chômage immobilier", "Jusqu'à la signature du PV d'expertise amiable, en plus de la reconstruction"],
        ["Franchise de base", "Normale, × 2 (430,34 €), × 5 (1 075,85 €) ou anglaise (1 000 € non indexés)"]
      ]
    },
    liability: {
      cg: "Conditions générales « VIVIUM Business Liability » — produit commercial 594",
      preneur: "L'association des copropriétaires",
      assures: "L'ACP, l'assemblée générale, les membres du conseil de copropriété, le commissaire aux comptes non professionnel, les préposés de l'ACP (concierge, femme de ménage, jardinier) et — en option — le syndic non professionnel.",
      activite: "Gestion en copropriété du bâtiment",
      lignes: [
        ["RC Exploitation — par sinistre", "1 500 000 € (corporels, matériels et immatériels consécutifs confondus) — franchise 175 €"],
        ["dont pollution accidentelle / troubles de voisinage (art. 3.101 Livre 3 C. civ.)", "450 000 €"],
        ["dont feu, fumée, explosion, incendie, eau", "450 000 €"],
        ["Responsabilité professionnelle", "125 000 € par année d'assurance — base claims made, franchise 750 €"],
        ["Protection juridique incluse", "50 000 € par sinistre"]
      ],
      exclusions: "Pas de couverture « objet confié » ni de RC après livraison."
    },
    accidents: {
      cg: "Conditions générales « VIVIUM Assurance collective » — produit commercial 523",
      preneur: "L'association des copropriétaires",
      assures: "Les personnes habitant l'immeuble et le copropriétaire non résident, lorsqu'ils accomplissent des tâches dans les parties communes. Extension à un occupant, copropriétaire, locataire ou usufruitier qui nettoie sa partie commune.",
      activite: "Accidents de la vie privée survenus « in situ », en Belgique uniquement",
      lignes: [
        ["Décès", "10 000 €"],
        ["Invalidité permanente", "20 000 €"],
        ["Incapacité temporaire", "Non couverte"],
        ["Frais médicaux", "1 250 € — franchise 50 € par sinistre et par personne"]
      ],
      obligation: "Le syndic ou l'ACP doit tenir à jour la liste des personnes couvertes et pouvoir la produire à tout moment. La prime est calculée sur le nombre de personnes figurant sur cette liste."
    },
    pj: {
      cg: "Conditions générales « ARCES Assurance protection juridique copropriété »",
      preneur: "L'association des copropriétaires",
      colonnes: ["Garantie", "First", "All-in", "Délai d'attente"],
      lignes: [
        ["Défense pénale", "50 000 €", "65 000 €", "aucun"],
        ["Recours civil (extracontractuel)", "50 000 €", "65 000 €", "aucun"],
        ["Défense civile (extracontractuel)", "50 000 €", "65 000 €", "aucun"],
        ["Concours de responsabilités", "50 000 €", "65 000 €", "3 mois"],
        ["Conflits avec l'assureur incendie", "50 000 €", "65 000 €", "3 mois"],
        ["État des lieux avant travaux", "500 €", "500 €", "aucun"],
        ["Avance de la franchise RC", "50 000 €", "65 000 €", "aucun"],
        ["Insolvabilité de tiers", "15 000 €", "25 000 €", "aucun"],
        ["Caution pénale", "20 000 €", "25 000 €", "aucun"],
        ["Avance de fonds sur indemnités", "20 000 €", "25 000 €", "aucun"],
        ["Frais de recherche", "1 500 €", "1 500 €", "aucun"],
        ["Droit du travail et droit social", "—", "25 000 €", "12 mois"],
        ["Droit fiscal", "—", "25 000 €", "12 mois"],
        ["Droit administratif", "—", "25 000 €", "12 mois"],
        ["Conflits avec assureurs", "—", "65 000 €", "3 mois"],
        ["Litiges contractuels", "—", "25 000 €", "3 mois"],
        ["Recouvrement de charges", "—", "25 000 €", "3 mois"],
        ["Droit réel", "—", "25 000 €", "3 mois"],
        ["Assistance litiges de construction", "—", "1 000 €", "24 mois"]
      ]
    }
  },

  /* ---------------------------------------------------------------------
     TAXES & COTISATIONS
     Taux relevés sur une offre VIVIUM IMMEUBLE réelle postérieure à la
     hausse : projet n° 12.161.011 du 06/07/2026 (ACP Les Palombes,
     bureau Honoré). Décomposition net → total ligne par ligne :

       Garanties de base      2 208,36 → 2 563,91   = 16,10 %
       Pertes indirectes        123,49 →   143,38   = 16,10 %
       Catastrophes naturelles  261,48 →   303,58   = 16,10 %
       Pack Jardin               40,00 →    46,44   = 16,10 %
       Frais de syndic           44,17 →    51,28   = 16,10 %
       Protection juridique     162,86 →   178,49   =  9,60 %

     16,10 % = 9,60 % (taxe annuelle sur les opérations d'assurance,
     relevée de 9,25 % au 01/07/2026) + 6,50 % (cotisation INAMI due sur
     l'assurance incendie). Les deux prélèvements s'additionnent, ils ne
     se composent pas.

     La protection juridique ne supporte que la taxe de 9,60 % — c'est
     vrai aussi bien pour la PJ bâtiment (option de la police incendie)
     que pour la PJ ACP ARCES.
  --------------------------------------------------------------------- */
  taxeAssurance: 0.096,   // taxe annuelle sur les opérations d'assurance
  cotisationInami: 0.065, // due sur l'incendie uniquement
  taxes: {
    incendie: 0.161,  // 9,60 % + 6,50 % — vérifié sur offre 12.161.011
    rc: 0.096,        // taux standard, ex-9,25 % — à confirmer sur une police RC ACP
    accidents: 0.044, // taux réduit historique — NON confirmé, à vérifier
    pj: 0.096         // vérifié sur offre 12.161.011
  },
  noteTaxes: "Incendie : 16,10 % = taxe annuelle 9,60 % (relevée de 9,25 % au 01/07/2026) + cotisation INAMI 6,50 %. Protection juridique : 9,60 %. Taux relevés sur l'offre VIVIUM IMMEUBLE n° 12.161.011 du 06/07/2026. RC copropriété (9,60 %) et accidents vie privée (4,40 %) restent à confirmer sur une police réelle.",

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
