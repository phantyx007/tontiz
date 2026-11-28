import Link from "next/link";
import { T } from "@/lib/i18n/LanguageProvider";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4 text-center">
            <h1 className="text-4xl font-bold">Tontiz</h1>
            <p className="text-lg">
                <T k="home.subtitle" />
            </p>
            <Link
                href="/login"
                className="rounded bg-green-600 px-6 py-3 font-semibold text-white"
            >
                <T k="home.start" />
            </Link>
        </main>
    );
}