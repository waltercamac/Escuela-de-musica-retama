import Link from "next/link"
import Head from 'next/head'




export default function page() {
  return (
    <div>
        <Head>
        <title>Retama | En construcción</title>
      </Head>
      <main className="flex items-center justify-center min-h-screen px-6 bg-[oklch(0.98_0.01_90)] text-[oklch(0.18_0.04_265)] font-sans">
        <div className="max-w-xl text-center">
          <div className="mb-6">
            <svg
              className="mx-auto h-16 w-16 text-[oklch(0.32_0.06_145)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M12 20h.01M4 4l16 16"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-4">🚧 Página en construcción</h1>
          <p className="text-lg text-[oklch(0.65_0.02_265)] mb-6">
            Estamos preparando algo especial para ti. Esta sección estará disponible muy pronto.
          </p>
          <Link
            href="/inicio"
            className="inline-block px-6 py-2 rounded-full bg-[oklch(0.32_0.06_145)] text-[oklch(0.98_0.01_90)] hover:bg-[oklch(0.85_0.18_90)] hover:text-[oklch(0.18_0.04_265)] transition"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  )
}
