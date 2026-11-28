import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import LanguageSwitcher from "@/lib/i18n/LanguageSwitcher";

export const metadata = {
  title: "Tontiz - Gérez vos tontines simplement",
  description:
    "Suivi des cotisations, rappels automatiques et transparence pour vos tontines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" translate="no">
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body>
        <LanguageProvider>
          <LanguageSwitcher />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}