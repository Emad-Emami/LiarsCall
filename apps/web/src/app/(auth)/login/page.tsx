export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border-default bg-bg-surface p-8 shadow-lg">
        <h1 className="font-display text-lg font-bold text-text-primary text-center mb-6">
          Sign in to Liars Call
        </h1>

        <div className="flex flex-col gap-3">
          <form action="/api/auth/signin/google" method="POST">
            <button
              type="submit"
              className="w-full rounded-lg border border-border-default bg-bg-elevated px-4 py-3 text-sm font-semibold text-text-primary hover:bg-bg-elevated/80 transition-colors duration-fast"
            >
              Continue with Google
            </button>
          </form>
          <form action="/api/auth/signin/facebook" method="POST">
            <button
              type="submit"
              className="w-full rounded-lg border border-border-default bg-bg-elevated px-4 py-3 text-sm font-semibold text-text-primary hover:bg-bg-elevated/80 transition-colors duration-fast"
            >
              Continue with Facebook
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
