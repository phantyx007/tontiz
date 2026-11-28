type Content = {
    nav: {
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
        plans: {
            name: string;
            price: string;
            tag: string;
            items: string[];
            cta: string;
        }[];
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
            features: "Fonctionnalités",
            how: "Comment ça marche",
            pricing: "Tarifs",
            faq: "FAQ",
            contact: "Contact",
            login: "Connexion",
        },
        hero: {
            badge: "Pour les tontines et groupes d'épargne",
            title: "Gérez votre tontine sans cahier, sans disputes.",
            subtitle:
                "Tontiz suit les cotisations, affiche qui a payé et qui est en retard, et vous aide à relancer en un clic. Fini les oublis et le manque de confiance.",
            cta: "Créer ma tontine gratuitement",
            secondary: "Voir comment ça marche",
            note: "Gratuit pour commencer · Fonctionne sur téléphone",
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
                    title: "Créez votre tontine",
                    text: "Donnez un nom, le montant de la cotisation, la fréquence et la date de début.",
                },
                {
                    title: "Ajoutez vos membres",
                    text: "Saisissez leur nom et leur numéro, puis générez les tours en un clic.",
                },
                {
                    title: "Suivez et relancez",
                    text: "Marquez les paiements et relancez les retardataires sur WhatsApp.",
                },
            ],
        },
        pricing: {
            title: "Des tarifs simples",
            subtitle: "Commencez gratuitement. Les prix de l'offre Pro sont indicatifs.",
            plans: [
                {
                    name: "Gratuit",
                    price: "0 FCFA",
                    tag: "Disponible",
                    items: [
                        "1 tontine",
                        "Jusqu'à 10 membres",
                        "Suivi des cotisations",
                        "Relance WhatsApp en un clic",
                    ],
                    cta: "Commencer",
                },
                {
                    name: "Pro",
                    price: "À partir de 2 000 FCFA / mois",
                    tag: "Bientôt",
                    items: [
                        "Plusieurs tontines",
                        "Membres illimités",
                        "Rappels SMS automatiques",
                        "Paiement Mobile Money",
                        "Export PDF",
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
                    a: "Oui, vous pouvez créer une tontine gratuitement et suivre vos cotisations. Une offre Pro avec plus de fonctionnalités arrivera plus tard.",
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
            features: "Features",
            how: "How it works",
            pricing: "Pricing",
            faq: "FAQ",
            contact: "Contact",
            login: "Log in",
        },
        hero: {
            badge: "For tontines and savings groups",
            title: "Run your tontine without notebooks or disputes.",
            subtitle:
                "Tontiz tracks contributions, shows who has paid and who is late, and helps you send reminders in one click. No more forgotten payments or lack of trust.",
            cta: "Create my tontine for free",
            secondary: "See how it works",
            note: "Free to start · Works on your phone",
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
                    title: "Create your tontine",
                    text: "Give it a name, the contribution amount, the frequency and the start date.",
                },
                {
                    title: "Add your members",
                    text: "Enter their name and number, then generate the rounds in one click.",
                },
                {
                    title: "Track and remind",
                    text: "Mark payments and remind late members on WhatsApp.",
                },
            ],
        },
        pricing: {
            title: "Simple pricing",
            subtitle: "Start for free. Pro plan prices are indicative.",
            plans: [
                {
                    name: "Free",
                    price: "0 FCFA",
                    tag: "Available",
                    items: [
                        "1 tontine",
                        "Up to 10 members",
                        "Contribution tracking",
                        "One-click WhatsApp reminders",
                    ],
                    cta: "Get started",
                },
                {
                    name: "Pro",
                    price: "From 2,000 FCFA / month",
                    tag: "Coming soon",
                    items: [
                        "Multiple tontines",
                        "Unlimited members",
                        "Automatic SMS reminders",
                        "Mobile Money payments",
                        "PDF export",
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
                    a: "Yes, you can create one tontine for free and track your contributions. A Pro plan with more features will come later.",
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