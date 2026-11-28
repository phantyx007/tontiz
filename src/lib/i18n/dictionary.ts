export type Lang = "fr" | "en";

export const dictionary = {
    fr: {
        "home.subtitle": "Gérez vos tontines simplement et en toute transparence.",
        "home.start": "Commencer",

        "login.title": "Connexion à Tontiz",
        "signup.title": "Créer un compte Tontiz",
        "login.fullName": "Nom complet",
        "login.email": "Email",
        "login.password": "Mot de passe (6 caractères minimum)",
        "login.wait": "Patiente...",
        "login.submit": "Se connecter",
        "signup.submit": "S'inscrire",
        "login.toSignup": "Pas de compte ? Créer un compte",
        "signup.toLogin": "Déjà un compte ? Se connecter",
        "error.server": "Impossible de joindre le serveur. Vérifie ta connexion.",
    },
    en: {
        "home.subtitle": "Manage your tontines simply and transparently.",
        "home.start": "Get started",

        "login.title": "Log in to Tontiz",
        "signup.title": "Create a Tontiz account",
        "login.fullName": "Full name",
        "login.email": "Email",
        "login.password": "Password (6 characters minimum)",
        "login.wait": "Please wait...",
        "login.submit": "Log in",
        "signup.submit": "Sign up",
        "login.toSignup": "No account? Create one",
        "signup.toLogin": "Already have an account? Log in",
        "error.server": "Cannot reach the server. Check your connection.",
    },
} as const;

export type TranslationKey = keyof (typeof dictionary)["fr"];