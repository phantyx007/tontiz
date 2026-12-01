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
        names: { free: string; pro: string; standard: string; premium: string };
        available: string;
        recommended: string;
        launch: string;
        perPeriod: string;
        tontineOne: string;
        tontines: string;
        members: string;
        features: string[];
        ctaFree: string;
        ctaPaid: string;
        note: string;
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
                    icon: "🔗",
                    title: "Lien de suivi partageable",
                    text: "Les membres voient qui a payé, sans compte et sans pouvoir rien modifier.",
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
                    text: "Marquez les paiements, relancez les retardataires sur WhatsApp et partagez le lien de suivi.",
                },
            ],
        },
        pricing: {
            title: "Des tarifs selon la taille de votre groupe",
            subtitle:
                "Commencez gratuitement, passez à un plan supérieur quand votre groupe grandit.",
            names: {
                free: "Gratuit",
                pro: "Pro",
                standard: "Standard",
                premium: "Premium",
            },
            available: "Disponible",
            recommended: "Recommandé",
            launch: "Offre de lancement",
            perPeriod: "/ 30 jours",
            tontineOne: "1 tontine",
            tontines: "{n} tontines",
            members: "Jusqu'à {m} membres par tontine",
            features: [
                "Suivi des cotisations",
                "Relance WhatsApp en un clic",
                "Lien de suivi partageable",
                "Nouveaux cycles de tontine",
            ],
            ctaFree: "Commencer gratuitement",
            ctaPaid: "Choisir ce plan",
            note: "Chaque paiement couvre 30 jours et n'est pas renouvelé automatiquement. Le prix barré est le tarif normal, appliqué après la période de lancement.",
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
                    a: "Oui. Vous pouvez essayer sans compte, puis utiliser le plan Gratuit : 1 tontine et jusqu'à 5 membres. Les plans Pro, Standard et Premium sont pour les groupes plus grands.",
                },
                {
                    q: "Comment payer un abonnement ?",
                    a: "Depuis la page Mon abonnement, vous choisissez un plan et payez en ligne sur une page de paiement sécurisée. Le plan est actif pour 30 jours. Il n'est pas renouvelé automatiquement : vous repayez quand la période se termine.",
                },
                {
                    q: "Tontiz convient-il aux associations et aux entreprises ?",
                    a: "Oui. Les plans Standard et Premium sont prévus pour les associations, les coopératives et les entreprises qui gèrent plusieurs groupes et beaucoup de membres.",
                },
                {
                    q: "Tontiz garde-t-il l'argent de ma tontine ?",
                    a: "Non. Tontiz est un outil de suivi : il ne détient ni ne transfère l'argent des cotisations. Les paiements restent entre vous et les membres. Seul l'abonnement à Tontiz se paie en ligne.",
                },
                {
                    q: "Mes membres doivent-ils avoir un compte ?",
                    a: "Non. Il suffit d'ajouter leur nom et leur numéro de téléphone. Seul le gestionnaire a besoin d'un compte. Les membres suivent la situation avec un lien en lecture seule.",
                },
                {
                    q: "Comment fonctionnent les relances ?",
                    a: "Pour chaque membre qui n'a pas payé, un bouton ouvre WhatsApp avec un message déjà rédigé. Vous n'avez plus qu'à l'envoyer.",
                },
                {
                    q: "Que se passe-t-il quand mon abonnement se termine ?",
                    a: "Vos tontines et vos membres sont conservés. Vous revenez simplement aux limites du plan Gratuit : vous ne pouvez plus en ajouter au-delà, jusqu'à votre prochain paiement.",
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
                    icon: "🔗",
                    title: "Shareable tracking link",
                    text: "Members see who has paid, with no account and no way to edit anything.",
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
                    text: "Mark payments, remind late members on WhatsApp and share the tracking link.",
                },
            ],
        },
        pricing: {
            title: "Pricing that fits your group size",
            subtitle:
                "Start for free, move up a plan as your group grows.",
            names: {
                free: "Free",
                pro: "Pro",
                standard: "Standard",
                premium: "Premium",
            },
            available: "Available",
            recommended: "Recommended",
            launch: "Launch offer",
            perPeriod: "/ 30 days",
            tontineOne: "1 tontine",
            tontines: "{n} tontines",
            members: "Up to {m} members per tontine",
            features: [
                "Contribution tracking",
                "One-click WhatsApp reminders",
                "Shareable tracking link",
                "New tontine cycles",
            ],
            ctaFree: "Start for free",
            ctaPaid: "Choose this plan",
            note: "Each payment covers 30 days and is not renewed automatically. The crossed-out price is the regular rate, applied after the launch period.",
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
                    a: "Yes. You can try it without an account, then use the Free plan: 1 tontine and up to 5 members. The Pro, Standard and Premium plans are for larger groups.",
                },
                {
                    q: "How do I pay for a subscription?",
                    a: "From the My subscription page, you pick a plan and pay online on a secure payment page. The plan is active for 30 days. It is not renewed automatically: you pay again when the period ends.",
                },
                {
                    q: "Is Tontiz suitable for associations and companies?",
                    a: "Yes. The Standard and Premium plans are designed for associations, cooperatives and companies that manage several groups and many members.",
                },
                {
                    q: "Does Tontiz hold my tontine's money?",
                    a: "No. Tontiz is a tracking tool: it neither holds nor transfers the contribution money. Payments stay between you and your members. Only the Tontiz subscription is paid online.",
                },
                {
                    q: "Do my members need an account?",
                    a: "No. Just add their name and phone number. Only the manager needs an account. Members follow the situation with a read-only link.",
                },
                {
                    q: "How do reminders work?",
                    a: "For each member who hasn't paid, a button opens WhatsApp with a ready-written message. You just have to send it.",
                },
                {
                    q: "What happens when my subscription ends?",
                    a: "Your tontines and members are kept. You simply go back to the Free plan limits: you can't add more beyond them until your next payment.",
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