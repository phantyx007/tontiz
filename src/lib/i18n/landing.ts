type Plan = {
    name: string;
    price: string;
    tag: string;
    items: string[];
    cta: string;
};

type Content = {
    nav: {
        demo: string;
        features: string;
        how: string;
        pricing: string;
        faq: string;
        contact: string;
        login: string;
    };
    hero: {
        badge: string;
        title: string;
        subtitle: string;
        cta: string;
        secondary: string;
        note: string;
    };
    demo: {
        title: string;
        subtitle: string;
        name: string;
        amount: string;
        members: string;
        frequency: string;
        weekly: string;
        biweekly: string;
        monthly: string;
        startDate: string;
        submit: string;
        error: string;
        pot: string;
        scheduleTitle: string;
        round: string;
        member: string;
        cycle: string;
        more: string;
        cta: string;
        ctaNote: string;
    };
    problem: {
        title: string;
        problemTitle: string;
        problem: string;
        solutionTitle: string;
        solution: string;
    };
    features: {
        title: string;
        subtitle: string;
        items: { icon: string; title: string; text: string }[];
    };
    steps: {
        title: string;
        items: { title: string; text: string }[];
    };
    pricing: {
        title: string;
        subtitle: string;
        plans: Plan[];
    };
    faq: {
        title: string;
        items: { q: string; a: string }[];
    };
    contact: {
        title: string;
        text: string;
        whatsapp: string;
        email: string;
    };
    footer: string;
};

export const landing: Record<"fr" | "en", Content> = {
    fr: {
        nav: {
            demo: "Essayer",
            features: "Fonctionnalités",
            how: "Comment ça marche",
            pricing: "Tarifs",
            faq: "FAQ",
            contact: "Contact",
            login: "Connexion",
        },
        hero: {
            badge: "Pour les tontines, associations et groupes d'épargne",
            title: "Gérez votre tontine sans cahier, sans disputes.",
            subtitle:
                "Voyez en 30 secondes votre cagnotte et votre calendrier, sans créer de compte. Puis suivez qui a payé et relancez en un clic.",
            cta: "Voir mon calendrier",
            secondary: "Comment ça marche",
            note: "Sans inscription pour essayer · Fonctionne sur téléphone",
        },
        demo: {
            title: "Essayez avec votre tontine",
            subtitle: "Remplissez 4 champs. Aucun compte nécessaire.",
            name: "Nom de la tontine (facultatif)",
            amount: "Cotisation par membre (FCFA)",
            members: "Nombre de membres",
            frequency: "Fréquence",
            weekly: "Chaque semaine",
            biweekly: "Toutes les 2 semaines",
            monthly: "Chaque mois",
            startDate: "Date de début",
            submit: "Voir mon calendrier",
            error: "Indique un montant, un nombre de membres (2 à 50) et une date.",
            pot: "Cagnotte à chaque tour : {amount} FCFA",
            scheduleTitle: "Votre calendrier",
            round: "Tour {n}",
            member: "Membre {n}",
            cycle: "{n} tours · fin prévue le {date}",
            more: "+ {n} autres tours",
            cta: "Enregistrer cette tontine gratuitement",
            ctaNote:
                "Vous créez votre compte ensuite : vos informations sont déjà prêtes.",
        },
        problem: {
            title: "Pourquoi Tontiz ?",
            problemTitle: "Le problème",
            problem:
                "Les cotisations sont notées dans un cahier ou sur WhatsApp : oublis, disputes, relances gênantes et manque de confiance entre les membres.",
            solutionTitle: "La solution",
            solution:
                "Un suivi clair et transparent : qui a payé, qui est en retard, à qui est le tour. Tout le monde voit la même information, et les relances se font en un clic.",
        },
        features: {
            title: "Tout ce qu'il faut pour gérer votre tontine",
            subtitle: "Simple, rapide, pensé pour le téléphone.",
            items: [
                {
                    icon: "👥",
                    title: "Gestion des membres",
                    text: "Ajoutez vos membres avec leur nom et leur numéro. Pas besoin qu'ils aient un compte.",
                },
                {
                    icon: "📅",
                    title: "Calendrier des tours",
                    text: "L'ordre de passage et les dates limites sont générés automatiquement selon la fréquence.",
                },
                {
                    icon: "✅",
                    title: "Suivi des cotisations",
                    text: "Marquez les paiements en un clic et voyez le total collecté pour chaque tour.",
                },
                {
                    icon: "🔴",
                    title: "Retards visibles",
                    text: "Les cotisations non payées après la date limite passent automatiquement en retard.",
                },
                {
                    icon: "💬",
                    title: "Relance WhatsApp",
                    text: "Un message de rappel déjà écrit, prêt à envoyer à chaque membre en retard.",
                },
                {
                    icon: "🌍",
                    title: "Français et anglais",
                    text: "Changez de langue à tout moment. Les noms restent écrits comme vous les tapez.",
                },
            ],
        },
        steps: {
            title: "Comment ça marche",
            items: [
                {
                    title: "Simulez votre tontine",
                    text: "Montant, nombre de membres, fréquence : votre calendrier s'affiche tout de suite.",
                },
                {
                    title: "Enregistrez-la",
                    text: "Créez votre compte gratuit. Vos informations sont déjà remplies. Ajoutez ensuite vos membres.",
                },
                {
                    title: "Suivez et relancez",
                    text: "Marquez les paiements et relancez les retardataires sur WhatsApp.",
                },
            ],
        },
        pricing: {
            title: "Des tarifs selon la taille de votre groupe",
            subtitle:
                "Commencez gratuitement, passez à un palier supérieur quand votre groupe grandit. Prix et limites indicatifs.",
            plans: [
                {
                    name: "Gratuit",
                    price: "0 FCFA",
                    tag: "Disponible",
                    items: [
                        "1 tontine",
                        "Jusqu'à 5 membres",
                        "Suivi des cotisations",
                        "Relance WhatsApp en un clic",
                    ],
                    cta: "Commencer",
                },
                {
                    name: "Pro",
                    price: "2 000 FCFA / mois",
                    tag: "Bientôt",
                    items: [
                        "Jusqu'à 3 tontines",
                        "Jusqu'à 30 membres par tontine",
                        "Historique complet",
                        "Export PDF",
                    ],
                    cta: "Me prévenir",
                },
                {
                    name: "Standard",
                    price: "5 000 FCFA / mois",
                    tag: "Bientôt",
                    items: [
                        "Jusqu'à 10 groupes",
                        "Jusqu'à 100 membres par groupe",
                        "Plusieurs gestionnaires",
                        "Rapports par tour",
                        "Cotisations par Mobile Money",
                    ],
                    cta: "Me prévenir",
                },
                {
                    name: "Premium",
                    price: "15 000 FCFA / mois",
                    tag: "Bientôt",
                    items: [
                        "Jusqu'à 50 groupes",
                        "Jusqu'à 300 membres par groupe",
                        "Tout le palier Standard",
                        "Export des données",
                        "Support prioritaire",
                    ],
                    cta: "Me prévenir",
                },
            ],
        },
        faq: {
            title: "Questions fréquentes",
            items: [
                {
                    q: "Qu'est-ce qu'une tontine ?",
                    a: "C'est un groupe d'épargne : chaque membre cotise régulièrement, et à chaque tour, la cagnotte est remise à un membre différent, jusqu'à ce que tout le monde ait reçu son tour.",
                },
                {
                    q: "Est-ce vraiment gratuit ?",
                    a: "Oui. Vous pouvez essayer sans compte, puis créer une tontine gratuitement. Des offres Pro, Standard et Premium arriveront pour les groupes plus grands.",
                },
                {
                    q: "Tontiz convient-il aux associations et aux entreprises ?",
                    a: "Oui. Les paliers Standard et Premium sont prévus pour les associations, les coopératives et les entreprises qui gèrent plusieurs groupes et beaucoup de membres.",
                },
                {
                    q: "Tontiz garde-t-il mon argent ?",
                    a: "Non. Tontiz est un outil de suivi : il ne détient ni ne transfère aucun argent. Les paiements restent entre vous et les membres.",
                },
                {
                    q: "Mes membres doivent-ils avoir un compte ?",
                    a: "Non. Il suffit d'ajouter leur nom et leur numéro de téléphone. Seul le gestionnaire a besoin d'un compte.",
                },
                {
                    q: "Comment fonctionnent les relances ?",
                    a: "Pour chaque membre qui n'a pas payé, un bouton ouvre WhatsApp avec un message déjà rédigé. Vous n'avez plus qu'à l'envoyer.",
                },
                {
                    q: "Mes données sont-elles protégées ?",
                    a: "Oui. Seuls les membres de la tontine ont accès à ses informations, grâce à des règles de sécurité strictes sur la base de données.",
                },
            ],
        },
        contact: {
            title: "Une question ? Écrivez-nous",
            text: "Nous répondons rapidement. Dites-nous ce dont vous avez besoin.",
            whatsapp: "Écrire sur WhatsApp",
            email: "Envoyer un email",
        },
        footer: "© Tontiz. Tous droits réservés.",
    },
    en: {
        nav: {
            demo: "Try it",
            features: "Features",
            how: "How it works",
            pricing: "Pricing",
            faq: "FAQ",
            contact: "Contact",
            login: "Log in",
        },
        hero: {
            badge: "For tontines, associations and savings groups",
            title: "Run your tontine without notebooks or disputes.",
            subtitle:
                "See your pot and your schedule in 30 seconds, no account needed. Then track who paid and send reminders in one click.",
            cta: "See my schedule",
            secondary: "How it works",
            note: "No sign-up to try · Works on your phone",
        },
        demo: {
            title: "Try it with your tontine",
            subtitle: "Fill in 4 fields. No account needed.",
            name: "Tontine name (optional)",
            amount: "Contribution per member (FCFA)",
            members: "Number of members",
            frequency: "Frequency",
            weekly: "Every week",
            biweekly: "Every 2 weeks",
            monthly: "Every month",
            startDate: "Start date",
            submit: "See my schedule",
            error: "Enter an amount, a number of members (2 to 50) and a date.",
            pot: "Pot at each round: {amount} FCFA",
            scheduleTitle: "Your schedule",
            round: "Round {n}",
            member: "Member {n}",
            cycle: "{n} rounds · expected end on {date}",
            more: "+ {n} more rounds",
            cta: "Save this tontine for free",
            ctaNote: "You create your account next: your details are already filled in.",
        },
        problem: {
            title: "Why Tontiz?",
            problemTitle: "The problem",
            problem:
                "Contributions are written in a notebook or on WhatsApp: forgotten payments, disputes, awkward reminders and a lack of trust between members.",
            solutionTitle: "The solution",
            solution:
                "Clear, transparent tracking: who paid, who is late, whose turn it is. Everyone sees the same information, and reminders take one click.",
        },
        features: {
            title: "Everything you need to run your tontine",
            subtitle: "Simple, fast, built for your phone.",
            items: [
                {
                    icon: "👥",
                    title: "Member management",
                    text: "Add your members with their name and number. They don't need an account.",
                },
                {
                    icon: "📅",
                    title: "Round schedule",
                    text: "The payout order and due dates are generated automatically from the frequency.",
                },
                {
                    icon: "✅",
                    title: "Contribution tracking",
                    text: "Mark payments in one click and see the total collected for each round.",
                },
                {
                    icon: "🔴",
                    title: "Late payments visible",
                    text: "Unpaid contributions automatically show as late after the due date.",
                },
                {
                    icon: "💬",
                    title: "WhatsApp reminders",
                    text: "A ready-written reminder message, one click away for each late member.",
                },
                {
                    icon: "🌍",
                    title: "French and English",
                    text: "Switch language anytime. Names stay written exactly as you type them.",
                },
            ],
        },
        steps: {
            title: "How it works",
            items: [
                {
                    title: "Simulate your tontine",
                    text: "Amount, number of members, frequency: your schedule appears right away.",
                },
                {
                    title: "Save it",
                    text: "Create your free account. Your details are already filled in. Then add your members.",
                },
                {
                    title: "Track and remind",
                    text: "Mark payments and remind late members on WhatsApp.",
                },
            ],
        },
        pricing: {
            title: "Pricing that fits your group size",
            subtitle:
                "Start for free, move up a tier as your group grows. Prices and limits are indicative.",
            plans: [
                {
                    name: "Free",
                    price: "0 FCFA",
                    tag: "Available",
                    items: [
                        "1 tontine",
                        "Up to 5 members",
                        "Contribution tracking",
                        "One-click WhatsApp reminders",
                    ],
                    cta: "Get started",
                },
                {
                    name: "Pro",
                    price: "2,000 FCFA / month",
                    tag: "Coming soon",
                    items: [
                        "Up to 3 tontines",
                        "Up to 30 members per tontine",
                        "Full history",
                        "PDF export",
                    ],
                    cta: "Notify me",
                },
                {
                    name: "Standard",
                    price: "5,000 FCFA / month",
                    tag: "Coming soon",
                    items: [
                        "Up to 10 groups",
                        "Up to 100 members per group",
                        "Multiple managers",
                        "Reports per round",
                        "Contributions via Mobile Money",
                    ],
                    cta: "Notify me",
                },
                {
                    name: "Premium",
                    price: "15,000 FCFA / month",
                    tag: "Coming soon",
                    items: [
                        "Up to 50 groups",
                        "Up to 300 members per group",
                        "Everything in Standard",
                        "Data export",
                        "Priority support",
                    ],
                    cta: "Notify me",
                },
            ],
        },
        faq: {
            title: "Frequently asked questions",
            items: [
                {
                    q: "What is a tontine?",
                    a: "It's a savings group: each member contributes regularly, and each round the pot goes to a different member, until everyone has received their turn.",
                },
                {
                    q: "Is it really free?",
                    a: "Yes. You can try it without an account, then create a tontine for free. Pro, Standard and Premium plans will come for larger groups.",
                },
                {
                    q: "Is Tontiz suitable for associations and companies?",
                    a: "Yes. The Standard and Premium tiers are designed for associations, cooperatives and companies that manage several groups and many members.",
                },
                {
                    q: "Does Tontiz hold my money?",
                    a: "No. Tontiz is a tracking tool: it neither holds nor transfers any money. Payments stay between you and your members.",
                },
                {
                    q: "Do my members need an account?",
                    a: "No. Just add their name and phone number. Only the manager needs an account.",
                },
                {
                    q: "How do reminders work?",
                    a: "For each member who hasn't paid, a button opens WhatsApp with a ready-written message. You just have to send it.",
                },
                {
                    q: "Is my data protected?",
                    a: "Yes. Only the members of a tontine can access its information, thanks to strict database security rules.",
                },
            ],
        },
        contact: {
            title: "A question? Write to us",
            text: "We reply quickly. Tell us what you need.",
            whatsapp: "Write on WhatsApp",
            email: "Send an email",
        },
        footer: "© Tontiz. All rights reserved.",
    },
};