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
        "login.show": "Afficher le mot de passe",
        "login.hide": "Masquer le mot de passe",
        "login.wait": "Patiente...",
        "login.submit": "Se connecter",
        "signup.submit": "S'inscrire",
        "login.toSignup": "Pas de compte ? Créer un compte",
        "signup.toLogin": "Déjà un compte ? Se connecter",
        "error.server": "Impossible de joindre le serveur. Vérifie ta connexion.",

        "common.back": "← Retour",
        "common.loading": "Chargement...",

        "freq.weekly": "Chaque semaine",
        "freq.biweekly": "Toutes les 2 semaines",
        "freq.monthly": "Chaque mois",

        "dashboard.welcome": "Bienvenue {name} 👋",
        "dashboard.new": "+ Nouvelle tontine",
        "dashboard.mine": "Mes tontines",
        "dashboard.empty": "Tu n'as pas encore de tontine. Crée la première !",

        "upgrade.title": "Passe à l'offre Pro",
        "upgrade.text":
            "Le plan gratuit permet 1 tontine. Pour en créer d'autres, il faut l'offre Pro (2 000 FCFA / mois, bientôt disponible). Contacte-nous pour être prévenu dès son ouverture.",
        "upgrade.seePlans": "Voir les offres",
        "upgrade.notify": "Me prévenir",
        "upgrade.close": "Fermer",

        "new.title": "Nouvelle tontine",
        "new.name": "Nom (ex : Tontine des amis)",
        "new.amount": "Montant de la cotisation (FCFA)",
        "new.startDate": "Date de début",
        "new.fillAll": "Remplis tous les champs.",
        "new.submit": "Créer la tontine",
        "new.creating": "Création...",
        "new.createError": "Erreur lors de la création.",

        "tontine.limit":
            "Le plan gratuit est limité à {n} tontine. Supprime-la ou contacte-nous pour passer à une offre Pro.",
        "tontine.dangerTitle": "Zone dangereuse",
        "tontine.delete": "Supprimer cette tontine",
        "tontine.deleting": "Suppression...",
        "tontine.confirmDelete":
            "Supprimer la tontine « {name} » ? Les membres, les tours et les cotisations seront effacés définitivement.",
        "tontine.deleteError":
            "Suppression impossible. Seul l'administrateur peut supprimer la tontine.",

        "detail.perRound": "Cagnotte par tour : {amount} FCFA",

        "members.title": "Membres ({n})",
        "member.admin": "(admin)",
        "member.edit": "Modifier",
        "member.delete": "Supprimer",
        "member.confirmDelete": "Supprimer ce membre ?",
        "member.save": "Enregistrer",
        "member.cancel": "Annuler",
        "member.nameRequired": "Le nom est obligatoire.",
        "member.addTitle": "Ajouter un membre",
        "member.namePh": "Nom complet",
        "member.phonePh": "Téléphone (ex : +228 90 00 00 00)",
        "member.addBtn": "Ajouter",
        "member.adding": "Ajout...",
        "member.limit":
            "Le plan gratuit est limité à {n} membres. Les offres Pro arrivent bientôt : contactez-nous pour être prévenu.",

        "rounds.title": "Calendrier des tours",
        "rounds.round": "Tour {n} : {name}",
        "rounds.due": "Date limite : ",
        "rounds.generate": "Générer les tours",
        "rounds.generating": "Génération...",
        "rounds.min2": "Ajoute au moins 2 membres avant de générer les tours.",
        "rounds.confirm":
            "Générer {n} tours ? Les membres ne pourront plus changer d'ordre facilement ensuite.",

        "cycle.title": "Cycle {n}",
        "cycle.text":
            "Tous les tours de ce cycle sont terminés. Tu peux lancer un nouveau cycle avec les mêmes membres : les tours continuent à la suite et l'historique est conservé.",
        "cycle.new": "Nouveau cycle",
        "cycle.creating": "Création du cycle...",
        "cycle.confirm":
            "Lancer le cycle {n} avec {m} membres ? Les nouveaux tours seront ajoutés à la suite.",
        "cycle.error": "Impossible de créer le nouveau cycle.",

        "round.status.open": "En cours",
        "round.status.upcoming": "À venir",
        "round.status.closed": "Clôturé",

        "pay.collected": "Collecté : {paid} / {total} FCFA",
        "pay.paid": "Payé",
        "pay.pending": "En attente",
        "pay.late": "En retard",
        "pay.markPaid": "Marquer payé",
        "pay.undo": "Annuler",
        "pay.noContrib": "Aucune cotisation pour ce tour.",

        "pay.remind": "Relancer sur WhatsApp",
        "remind.message":
            "Bonjour {name}, petit rappel : ta cotisation de {amount} FCFA pour la tontine « {tontine} » (tour {round}) est attendue pour le {date}. Merci de régler dès que possible. Message envoyé via Tontiz.",

        "share.title": "Partager le suivi",
        "share.text":
            "Envoie ce lien aux membres : ils voient qui a payé et qui est en retard, sans compte et sans pouvoir rien modifier. Les numéros de téléphone ne sont pas affichés.",
        "share.whatsapp": "Envoyer sur WhatsApp",
        "share.copy": "Copier le lien",
        "share.copied": "Lien copié ✓",
        "share.copyError":
            "Copie impossible. Sélectionne le lien et copie-le à la main.",
        "share.regenerate": "Nouveau lien",
        "share.confirmRegenerate":
            "Créer un nouveau lien ? L'ancien lien ne fonctionnera plus.",
        "share.error": "Impossible de créer un nouveau lien.",
        "share.message":
            "Suis les cotisations de la tontine « {name} » sur Tontiz : {url}",

        "public.readOnly": "Suivi en lecture seule",
        "public.members": "{n} membres",
        "public.notFound":
            "Ce lien n'est pas valide ou a été remplacé. Demande le nouveau lien au gestionnaire de la tontine.",
        "public.cta": "Gérer ma tontine avec Tontiz",
    },
    en: {
        "home.subtitle": "Manage your tontines simply and transparently.",
        "home.start": "Get started",

        "login.title": "Log in to Tontiz",
        "signup.title": "Create a Tontiz account",
        "login.fullName": "Full name",
        "login.email": "Email",
        "login.password": "Password (6 characters minimum)",
        "login.show": "Show password",
        "login.hide": "Hide password",
        "login.wait": "Please wait...",
        "login.submit": "Log in",
        "signup.submit": "Sign up",
        "login.toSignup": "No account? Create one",
        "signup.toLogin": "Already have an account? Log in",
        "error.server": "Cannot reach the server. Check your connection.",

        "common.back": "← Back",
        "common.loading": "Loading...",

        "freq.weekly": "Every week",
        "freq.biweekly": "Every 2 weeks",
        "freq.monthly": "Every month",

        "dashboard.welcome": "Welcome {name} 👋",
        "dashboard.new": "+ New tontine",
        "dashboard.mine": "My tontines",
        "dashboard.empty": "You don't have a tontine yet. Create your first one!",

        "upgrade.title": "Upgrade to Pro",
        "upgrade.text":
            "The free plan allows 1 tontine. To create more, you need the Pro plan (2,000 FCFA / month, coming soon). Contact us to be notified as soon as it opens.",
        "upgrade.seePlans": "See plans",
        "upgrade.notify": "Notify me",
        "upgrade.close": "Close",

        "new.title": "New tontine",
        "new.name": "Name (e.g. Friends' tontine)",
        "new.amount": "Contribution amount (FCFA)",
        "new.startDate": "Start date",
        "new.fillAll": "Fill in all fields.",
        "new.submit": "Create tontine",
        "new.creating": "Creating...",
        "new.createError": "Error while creating.",

        "tontine.limit":
            "The free plan is limited to {n} tontine. Delete it or contact us to move to a Pro plan.",
        "tontine.dangerTitle": "Danger zone",
        "tontine.delete": "Delete this tontine",
        "tontine.deleting": "Deleting...",
        "tontine.confirmDelete":
            "Delete the tontine \"{name}\"? Members, rounds and contributions will be permanently erased.",
        "tontine.deleteError":
            "Cannot delete. Only the administrator can delete the tontine.",

        "detail.perRound": "Pot per round: {amount} FCFA",

        "members.title": "Members ({n})",
        "member.admin": "(admin)",
        "member.edit": "Edit",
        "member.delete": "Delete",
        "member.confirmDelete": "Delete this member?",
        "member.save": "Save",
        "member.cancel": "Cancel",
        "member.nameRequired": "Name is required.",
        "member.addTitle": "Add a member",
        "member.namePh": "Full name",
        "member.phonePh": "Phone (e.g. +228 90 00 00 00)",
        "member.addBtn": "Add",
        "member.adding": "Adding...",
        "member.limit":
            "The free plan is limited to {n} members. Pro plans are coming soon: contact us to be notified.",

        "rounds.title": "Round schedule",
        "rounds.round": "Round {n}: {name}",
        "rounds.due": "Due date: ",
        "rounds.generate": "Generate rounds",
        "rounds.generating": "Generating...",
        "rounds.min2": "Add at least 2 members before generating rounds.",
        "rounds.confirm":
            "Generate {n} rounds? Members' order will be harder to change afterwards.",

        "cycle.title": "Cycle {n}",
        "cycle.text":
            "All rounds of this cycle are over. You can start a new cycle with the same members: rounds continue right after and the history is kept.",
        "cycle.new": "New cycle",
        "cycle.creating": "Creating cycle...",
        "cycle.confirm":
            "Start cycle {n} with {m} members? The new rounds will be added after the current ones.",
        "cycle.error": "Could not create the new cycle.",

        "round.status.open": "In progress",
        "round.status.upcoming": "Upcoming",
        "round.status.closed": "Closed",

        "pay.collected": "Collected: {paid} / {total} FCFA",
        "pay.paid": "Paid",
        "pay.pending": "Pending",
        "pay.late": "Late",
        "pay.markPaid": "Mark as paid",
        "pay.undo": "Undo",
        "pay.noContrib": "No contributions for this round.",

        "pay.remind": "Remind on WhatsApp",
        "remind.message":
            "Hello {name}, a quick reminder: your contribution of {amount} FCFA for the tontine \"{tontine}\" (round {round}) is due on {date}. Please pay as soon as possible. Sent via Tontiz.",

        "share.title": "Share tracking",
        "share.text":
            "Send this link to your members: they can see who paid and who is late, with no account and no way to edit anything. Phone numbers are not shown.",
        "share.whatsapp": "Send on WhatsApp",
        "share.copy": "Copy link",
        "share.copied": "Link copied ✓",
        "share.copyError": "Copy failed. Select the link and copy it manually.",
        "share.regenerate": "New link",
        "share.confirmRegenerate":
            "Create a new link? The old link will stop working.",
        "share.error": "Could not create a new link.",
        "share.message":
            "Follow the contributions of the tontine \"{name}\" on Tontiz: {url}",

        "public.readOnly": "Read-only tracking",
        "public.members": "{n} members",
        "public.notFound":
            "This link is not valid or has been replaced. Ask the tontine manager for the new link.",
        "public.cta": "Manage my tontine with Tontiz",
    },
} as const;

export type TranslationKey = keyof (typeof dictionary)["fr"];