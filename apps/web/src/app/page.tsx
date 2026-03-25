import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4">
      <div className="text-center">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-text-primary">
          Liars Call
        </h1>
        <p className="mt-3 text-md text-text-secondary max-w-md">
          Bluffing card games with live face-tracked avatars. No download required.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/lobby/new"
          className="rounded-lg bg-brand-primary px-6 py-3 text-base font-semibold text-white transition-colors duration-fast hover:bg-brand-primary-hover"
        >
          Create Room
        </Link>
        <Link
          href="/login"
          className="rounded-lg border border-border-default px-6 py-3 text-base font-semibold text-text-primary transition-colors duration-fast hover:bg-bg-elevated"
        >
          Sign In
        </Link>
      </div>
    </main>
  )
}
