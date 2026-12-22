
import type { SiteContent } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SITE CONTENT — RENOVISION GROUP
 *
 * All website copy, links, images and contact details live here.
 * Original HAVEN content has been adapted for Renovision Group Sàrl-S.
 *
 * Primary language: French
 * Business location: Rodange, Luxembourg
 * Service area: All Luxembourg
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site: SiteContent = {
  meta: {
    title:
      "Renovision Group | Maintenance, Rénovation & Aménagement au Luxembourg",
    description:
      "Renovision Group accompagne les professionnels, syndics et particuliers au Luxembourg dans la maintenance technique, la rénovation et l'aménagement de leurs espaces. Un interlocuteur unique pour tous vos projets.",
  },

  brand: {
  name: "RENOVISION GROUP",
  legalName: "Renovision Group Sàrl-S",
  tagline: "Maintenance, rénovation & aménagement au Luxembourg.",
  signIn: {
    label: "Demander un devis",
    action: { type: "modal", modal: "contact" },
  },
},

  nav: [
    { label: "Accueil", href: "/" },
    { label: "Nos services", href: "#services" },
    { label: "Notre approche", href: "#approche" },
    {
      label: "Nos solutions",
      children: [
        { label: "Maintenance technique", href: "#maintenance" },
        { label: "Rénovation complète", href: "#renovation" },
        { label: "Aménagement intérieur", href: "#amenagement" },
        { label: "Espaces extérieurs", href: "#exterieur" },
        { label: "Coordination de chantier", href: "#coordination" },
        { label: "Sécurité des bâtiments", href: "#securite" },
      ],
    },
    { label: "Témoignages", href: "#temoignages" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    title: "Vos espaces, notre expertise",
    subtitle: "Un interlocuteur unique.",
    subtitleEm:
      "Tous vos travaux et votre maintenance, coordonnés avec exigence.",
    cta: {
      label: "Parlons de votre projet",
      action: { type: "modal", modal: "contact" },
    },
    background: {
      src: "/renovision/imgi_55_b40a95b221f646bc8d6c8b7e4201329d.jpg",
      alt: "Intérieur contemporain rénové avec poutres en béton apparent et éclairage architectural",
      width: 1000,
      height: 668,
    },
    house: {
      src: "/renovision/imgi_3_bf0a3617-e325-4422-8ad6-1b9e793cb501.jpg",
      alt: "Espace professionnel aménagé par Renovision Group avec éclairage LED hexagonal",
      width: 800,
      height: 443,
    },
    houseIsCutout: false,
  },

  why: {
    label: "Pourquoi Renovision",
    text:
      "Un bâtiment bien entretenu est un patrimoine préservé.",
    textEm:
      "Nous coordonnons chaque intervention avec rigueur, réactivité et attention aux détails pour assurer la performance, la sécurité et la durabilité de vos espaces.",
    video: {
      src: "",
      poster: {
        src: "/renovision/imgi_57_da4d65fe7e7c40f293277918c73ac8aa.jpg",
        alt: "Coordination centrale des interventions de maintenance et de rénovation de bâtiments",
        width: 1000,
        height: 666,
      },
    },
  },

  arrows: {
    title: "Bien plus que",
    titleEm: "des travaux.",
    images: [
      {
        src: "/renovision/imgi_6_0ed99e17-534b-464a-af7a-d7faa8837c77.jpg",
        alt: "Aménagement intérieur moderne avec luminaires suspendus et finitions soignées",
        width: 800,
        height: 600,
      },
      {
        src: "/renovision/imgi_7_bd95796d-a85b-4d8e-9282-4d045ec6676d.jpg",
        alt: "Maintenance technique et suivi préventif des installations",
        width: 800,
        height: 534,
      },
      {
        src: "/renovision/imgi_5_d07c2015-48d1-4f9c-bdd1-1b1a04cf6c07.jpg",
        alt: "Aménagement paysager et entretien des espaces verts",
        width: 800,
        height: 484,
      },
      {
        src: "/renovision/imgi_4_5bf8586f-4aa0-43fe-83ca-3cbf33bf9525.jpg",
        alt: "Installation de systèmes de sécurité et équipements de bâtiments",
        width: 800,
        height: 534,
      },
    ],
    text:
      "C'est une vision globale de votre bâtiment. Un projet, plusieurs métiers, une seule coordination.",
    textEm:
      "De la maintenance quotidienne à la rénovation complète, nous veillons à chaque détail pour vous simplifier la gestion de vos espaces.",
  },

  rewired: {
    headlineLine1: "Un projet,",
    headlineLine2: "une seule équipe.",
    cta: {
      label: "Découvrir notre approche",
      action: { type: "link", href: "#approche" },
    },
    stepsLabel: "Notre méthode :",
    steps: [
      {
        title: "Écoutons vos besoins.",
        text:
          "Nous échangeons avec vous pour comprendre votre bâtiment, vos priorités, vos contraintes et vos objectifs.",
      },
      {
        title: "Organisons chaque intervention.",
        text:
          "Nous coordonnons les différents métiers et prestataires, planifions les interventions et assurons le suivi du projet.",
      },
      {
        title: "Livrons un travail soigné.",
        text:
          "Nous veillons à la qualité d'exécution, au respect des délais annoncés et au bon déroulement des interventions.",
      },
    ],
  },

  forAgents: {
    label: "Pour les professionnels",
    title: "Votre bâtiment.",
    titleEm: "Notre responsabilité.",
    smallImage: {
      src: "/renovision/imgi_54_4e1efbd581a947208b9ec7c01bac2ea8.jpg",
      alt: "Gestion technique et maintenance connectée des bâtiments professionnels",
      width: 1000,
      height: 668,
    },
    image: {
      src: "/renovision/imgi_57_da4d65fe7e7c40f293277918c73ac8aa.jpg",
      alt: "Interlocuteur unique coordonnant les équipes techniques pour les professionnels",
      width: 1000,
      height: 666,
    },
    text:
      "Nous accompagnons les entreprises, commerces, bureaux, syndics et copropriétés dans la gestion et l'entretien de leurs bâtiments.",
    textEm:
      "Grâce à un interlocuteur unique, vous bénéficiez d'une coordination centralisée des interventions, d'un suivi organisé et d'une approche adaptée à vos besoins.",
    cta: {
      label: "Parlons de vos besoins",
      action: { type: "modal", modal: "contact" },
    },
  },

  testimonials: {
    title: "Ils nous font",
    titleEm: "confiance.",
    items: [
      {
        quote:
          "J'ai fait appel à Renovision pour l'installation de panneaux rainurés dans mon magasin. Ils se sont occupés de tout. Ils ont été réactifs et professionnels. Je suis très satisfait de leurs services.",
        author: "Alexandre Theobald",
        rating: 5,
      },
      {
        quote:
          "Un grand merci pour votre professionnalisme. Une équipe au top, une prestation réalisée dans les délais et un travail effectué avec soin. Je recommande vivement cette entreprise.",
        author: "Wallis Sahi",
        rating: 5,
      },
      {
        quote:
          "Si vous recherchez une entreprise qui réalise un travail de qualité et qui se soucie réellement de vos besoins, vous êtes au bon endroit. Je recommande à 100 %.",
        author: "Julie Delauney",
        rating: 5,
      },
      {
        quote:
          "Des prestations de grande qualité, réalisées avec sérieux et professionnalisme. Un travail soigné, des délais respectés et des finitions impeccables.",
        author: "Lola P.",
        rating: 5,
      },
      {
        quote:
          "Un travail réalisé avec beaucoup de soin et un chantier toujours maintenu propre.",
        author: "Benjamin S.",
        rating: 5,
      },
      {
        quote:
          "Une expérience fluide, du premier contact et du devis jusqu'à la fin du projet. Le contrat d'entretien de notre habitation est sérieux, bien organisé et professionnel.",
        author: "Frédérique H.",
        rating: 5,
      },
      {
        quote:
          "Un grand professionnalisme, des délais respectés, une excellente qualité de finition et de précieux conseils pour améliorer le résultat final.",
        author: "Borger L.",
        rating: 5,
      },
      {
        quote:
          "Une équipe organisée et attentive aux détails, avec un chantier parfaitement suivi du début à la fin.",
        author: "Anais C.",
        rating: 5,
      },
    ],
    image: {
      src: "/renovision/imgi_3_bf0a3617-e325-4422-8ad6-1b9e793cb501.jpg",
      alt: "Réalisation intérieure signée Renovision Group avec mur en pierre et éclairage LED",
      width: 800,
      height: 443,
    },
  },

  services: {
    caption: "Nos expertises",
    title: "Des solutions",
    titleEm: "pour chaque espace.",
    items: [
      {
        dealType: "buy",
        label: "Maintenance",
        text:
          "Maintenance technique globale, interventions préventives et correctives, gestion technique des bâtiments et contrats d'entretien pour les espaces résidentiels et professionnels.",
        image: {
          src: "/renovision/imgi_7_bd95796d-a85b-4d8e-9282-4d045ec6676d.jpg",
          alt: "Technicien réalisant des opérations de maintenance préventive et corrective",
          width: 800,
          height: 534,
        },
      },
      {
        dealType: "sell",
        label: "Rénovation",
        text:
          "Rénovation intérieure et extérieure, rénovation complète et coordination des différents corps de métier pour transformer et valoriser vos espaces.",
        image: {
          src: "/renovision/imgi_55_b40a95b221f646bc8d6c8b7e4201329d.jpg",
          alt: "Espace commercial rénové avec matériaux contemporains et éclairage intégré",
          width: 1000,
          height: 668,
        },
      },
      {
        dealType: "rent",
        label: "Aménagement",
        text:
          "Aménagement de bureaux, optimisation des espaces commerciaux, installations personnalisées et conception d'espaces adaptés à vos activités.",
        image: {
          src: "/renovision/imgi_6_0ed99e17-534b-464a-af7a-d7faa8837c77.jpg",
          alt: "Aménagement intérieur sur mesure avec mobilier contemporain et luminaires",
          width: 800,
          height: 600,
        },
      },
    ],
    brief:
      "Une coordination complète de vos travaux et de votre maintenance.",
    briefEm:
      "Un seul interlocuteur pour simplifier vos projets, du premier échange jusqu'à leur réalisation.",
    cta: {
      label: "Demander un devis",
      action: { type: "modal", modal: "contact" },
    },
  },

  features: {
    title: "Une expertise",
    titleEm: "qui va plus loin.",
    text:
      "Chaque bâtiment possède ses propres contraintes et exigences.",
    textEm:
      "Nous proposons des solutions complémentaires pour accompagner durablement les professionnels et les particuliers.",
    cta: {
      label: "Discutons de votre projet",
      action: { type: "modal", modal: "contact" },
    },
    items: [
      {
        title: "Espaces extérieurs",
        text:
          "Aménagement extérieur, entretien des espaces verts, nettoyage et entretien général de vos propriétés.",
        image: {
          src: "/renovision/imgi_59_5726cfb6d5a14668a847a9974655607d.jpg",
          alt: "Entretien d'espaces verts, haies taillées et allée en pierre",
          width: 1000,
          height: 668,
        },
        cta: {
          label: "En savoir plus",
          action: { type: "link", href: "#exterieur" },
        },
      },
      {
        title: "Coordination de chantier",
        text:
          "Coordination générale de chantier, organisation des interventions et gestion des différents prestataires.",
        image: {
          src: "/renovision/imgi_57_da4d65fe7e7c40f293277918c73ac8aa.jpg",
          alt: "Coordination générale de chantier et gestion des corps de métier",
          width: 1000,
          height: 666,
        },
        cta: {
          label: "En savoir plus",
          action: { type: "link", href: "#coordination" },
        },
      },
      {
        title: "Sécurité des bâtiments",
        text:
          "Équipements de sécurité, systèmes de protection et éclairage de sécurité et de secours pour vos bâtiments.",
        image: {
          src: "/renovision/imgi_61_df93c8f3def74244b3abd9b010bf4882.jpg",
          alt: "Système de vidéosurveillance et équipements de sécurité des bâtiments",
          width: 1000,
          height: 666,
        },
        cta: {
          label: "En savoir plus",
          action: { type: "link", href: "#securite" },
        },
      },
    ],
  },

  posts: {
    title: "Nos solutions",
    titleEm: "pour chaque client.",
    text:
      "Des prestations adaptées aux besoins des professionnels, des gestionnaires immobiliers et des particuliers.",
    cta: {
      label: "Contacter notre équipe",
      action: { type: "modal", modal: "contact" },
    },
    items: [
      {
        date: "2026-03-10",
        title: "Syndics & copropriétés",
        excerpt:
          "Une gestion technique coordonnée pour faciliter l'entretien, les interventions et le suivi de vos immeubles et copropriétés.",
        image: {
          src: "/renovision/imgi_54_4e1efbd581a947208b9ec7c01bac2ea8.jpg",
          alt: "Gestion technique et entretien régulier pour syndics et copropriétés",
          width: 1000,
          height: 668,
        },
        href: "#contact",
        readMoreLabel: "Nous contacter",
      },
      {
        date: "2026-03-10",
        title: "Commerces & entreprises",
        excerpt:
          "Maintenance, rénovation et aménagement de vos locaux commerciaux, bureaux et espaces professionnels.",
        image: {
          src: "/renovision/imgi_3_bf0a3617-e325-4422-8ad6-1b9e793cb501.jpg",
          alt: "Aménagement et maintenance de locaux commerciaux et professionnels",
          width: 800,
          height: 443,
        },
        href: "#contact",
        readMoreLabel: "Nous contacter",
      },
      {
        date: "2026-03-10",
        title: "Particuliers & propriétaires",
        excerpt:
          "Des solutions pour entretenir, rénover et améliorer votre habitation, avec un accompagnement adapté à votre projet.",
        image: {
          src: "/renovision/imgi_5_d07c2015-48d1-4f9c-bdd1-1b1a04cf6c07.jpg",
          alt: "Entretien extérieur et rénovation d'espaces pour particuliers",
          width: 800,
          height: 484,
        },
        href: "#contact",
        readMoreLabel: "Nous contacter",
      },
    ],
  },

  outro: {
    title: "Votre projet.",
    titleEm: "Notre engagement.",
    cta: {
      label: "Parlons-en",
      action: { type: "modal", modal: "contact" },
    },
    background: {
      src: "/renovision/imgi_55_b40a95b221f646bc8d6c8b7e4201329d.jpg",
      alt: "Espace architectural rénové avec finitions haut de gamme",
      width: 1000,
      height: 668,
    },
  },

  footer: {
    newsletter: {
      title: "Un projet à nous confier ?",
      placeholder: "Votre adresse e-mail",
      submitLabel: "Nous contacter",
      successText: "Merci. Nous reviendrons vers vous prochainement.",
    },
    quickLinks: [
      { label: "Accueil", href: "/" },
      { label: "Nos services", href: "#services" },
      { label: "Notre approche", href: "#approche" },
      { label: "Témoignages", href: "#temoignages" },
      { label: "Contact", href: "#contact" },
    ],
    socials: [],
    contact: {
      officeLabel: "Notre adresse",
      office: [
        "408 Route de Longwy,",
        "L-4832 Rodange, Luxembourg",
      ],
      emailLabel: "Adresse e-mail",
      email: "renovisiongroup@outlook.com",
      phoneLabel: "Téléphone",
      phone: "+352 661 313 166",
    },
    legal: [
      { label: "Mentions légales", href: "#mentions-legales" },
      { label: "Confidentialité", href: "#confidentialite" },
    ],
    notices: [
      "Renovision Group Sàrl-S",
      "RCS Luxembourg : B306677",
      "Un interlocuteur unique pour vos projets au Luxembourg.",
    ],
    copyright: "Copyright © 2026 Renovision Group",
  },

  modals: {
    findProperties: {
      title: "Parlons de votre projet",
      description:
        "Décrivez-nous votre besoin en maintenance, rénovation ou aménagement. Notre équipe prendra contact avec vous pour échanger sur votre projet.",
      dealTypes: [
        { value: "buy", label: "Maintenance technique" },
        { value: "sell", label: "Rénovation complète" },
        { value: "rent", label: "Aménagement intérieur et extérieur" },
      ],
      fields: [
        {
          name: "name",
          label: "Nom complet",
          placeholder: "Votre nom et prénom",
          type: "text",
          required: true,
          colSpan: 6,
        },
        {
          name: "email",
          label: "Adresse e-mail",
          placeholder: "Votre adresse e-mail",
          type: "email",
          required: true,
          colSpan: 6,
        },
        {
          name: "phone",
          label: "Téléphone",
          placeholder: "+352 ...",
          type: "tel",
          required: true,
          colSpan: 6,
        },
        {
          name: "clientType",
          label: "Vous êtes",
          placeholder: "Sélectionnez votre profil",
          type: "select",
          options: [
            "Particulier",
            "Entreprise",
            "Commerce",
            "Syndic",
            "Copropriété",
            "Gestionnaire immobilier",
            "Autre",
          ],
          colSpan: 6,
        },
        {
          name: "service",
          label: "Type de prestation",
          placeholder: "Choisissez votre besoin",
          type: "select",
          options: [
            "Maintenance technique",
            "Maintenance préventive",
            "Maintenance corrective",
            "Rénovation complète",
            "Rénovation intérieure",
            "Rénovation extérieure",
            "Aménagement de bureaux",
            "Aménagement commercial",
            "Espaces verts et extérieurs",
            "Coordination de chantier",
            "Sécurité des bâtiments",
            "Autre",
          ],
          colSpan: 12,
        },
        {
          name: "location",
          label: "Localisation du projet",
          placeholder: "Ville ou commune au Luxembourg",
          type: "text",
          colSpan: 12,
        },
        {
          name: "message",
          label: "Décrivez votre projet",
          placeholder:
            "Parlez-nous de votre bâtiment, de vos besoins et de vos attentes...",
          type: "textarea",
          required: true,
          colSpan: 12,
        },
      ],
      submitLabel: "Envoyer ma demande",
      successTitle: "Demande envoyée.",
      successText:
        "Merci pour votre intérêt. Notre équipe reviendra vers vous prochainement.",
    },

    contact: {
      title: "Contactez Renovision",
      description:
        "Vous avez un projet de rénovation, un besoin de maintenance ou une question ? Échangeons ensemble.",
      fields: [
        {
          name: "name",
          label: "Nom complet",
          placeholder: "Votre nom et prénom",
          type: "text",
          required: true,
          colSpan: 6,
        },
        {
          name: "email",
          label: "Adresse e-mail",
          placeholder: "Votre adresse e-mail",
          type: "email",
          required: true,
          colSpan: 6,
        },
        {
          name: "phone",
          label: "Téléphone",
          placeholder: "+352 ...",
          type: "tel",
          required: true,
          colSpan: 6,
        },
        {
          name: "company",
          label: "Entreprise (facultatif)",
          placeholder: "Nom de votre entreprise",
          type: "text",
          colSpan: 6,
        },
        {
          name: "message",
          label: "Votre message",
          placeholder:
            "Comment pouvons-nous vous accompagner ?",
          type: "textarea",
          required: true,
          colSpan: 12,
        },
      ],
      submitLabel: "Envoyer le message",
      successTitle: "Merci pour votre message.",
      successText:
        "Votre demande a bien été prise en compte. Nous vous répondrons dans les meilleurs délais.",
    },

    agentJoin: {
      title: "Contrat de maintenance",
      description:
        "Vous recherchez un partenaire pour l'entretien régulier de votre bâtiment ? Présentez-nous vos besoins.",
      fields: [
        {
          name: "name",
          label: "Nom complet",
          placeholder: "Votre nom et prénom",
          type: "text",
          required: true,
          colSpan: 6,
        },
        {
          name: "email",
          label: "Adresse e-mail",
          placeholder: "Votre adresse e-mail",
          type: "email",
          required: true,
          colSpan: 6,
        },
        {
          name: "phone",
          label: "Téléphone",
          placeholder: "+352 ...",
          type: "tel",
          required: true,
          colSpan: 6,
        },
        {
          name: "clientType",
          label: "Type de client",
          placeholder: "Sélectionnez votre profil",
          type: "select",
          options: [
            "Entreprise",
            "Syndic",
            "Copropriété",
            "Gestionnaire immobilier",
            "Particulier",
            "Autre",
          ],
          colSpan: 6,
        },
        {
          name: "propertyType",
          label: "Type de bâtiment",
          placeholder: "Sélectionnez le type de bâtiment",
          type: "select",
          options: [
            "Immeuble résidentiel",
            "Bureaux",
            "Commerce",
            "Bâtiment professionnel",
            "Maison individuelle",
            "Autre",
          ],
          colSpan: 12,
        },
        {
          name: "message",
          label: "Vos besoins en maintenance",
          placeholder:
            "Décrivez votre bâtiment, les équipements concernés et la fréquence d'entretien souhaitée...",
          type: "textarea",
          colSpan: 12,
        },
      ],
      submitLabel: "Demander un échange",
      successTitle: "Demande reçue.",
      successText:
        "Merci pour votre demande. Nous vous contacterons pour discuter de vos besoins en maintenance.",
    },
  },
};

export default site;
