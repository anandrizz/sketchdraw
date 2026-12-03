"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Loader2 } from "lucide-react";
import axios from "axios";
import { saveToken } from "../../lib/auth";
import { HTTP_BACKEND_URL } from "../../config/config";
import ThemeToggle from "../../components/theme/ThemeToggle";

export default function SignIn() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.post(`${HTTP_BACKEND_URL}/user/signin`, form);

      saveToken(res.data.token);
      router.push("/dashboard");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? "Sign-in failed. Try again.");
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Bar */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={16} />
            Back
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#FF4D00]" />
              sketchdraw.
            </Link>
          </div>
        </div>
      </header>

      {/* Auth container */}
      <div className="m-auto w-full max-w-md px-6 py-14">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-xs sm:p-9">
          {/* Heading */}
          <div className="mb-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              Welcome back
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Continue thinking.
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Sign in to your Sketchdraw account and get back to your boards.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-2xl border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3 text-sm text-[var(--error-text)]">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label
                htmlFor="signin-username"
                className="mb-2 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Username
              </label>

              <input
                id="signin-username"
                name="username"
                type="text"
                placeholder="your_username"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                autoFocus
                className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:bg-[var(--bg-surface)]"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="signin-password"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs text-[var(--text-secondary)] transition hover:text-[#FF4D00]"
                >
                  Forgot password?
                </Link>
              </div>

              <input
                id="signin-password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:bg-[var(--bg-surface)]"
              />
            </div>

            {/* Submit */}
            <button
              id="signin-submit"
              type="submit"
              disabled={loading}
              className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] text-sm font-medium text-[var(--btn-primary-text)] transition hover:bg-[var(--btn-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-7 border-t border-[var(--border-subtle)] pt-5 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-[#FF4D00] transition hover:text-[#E04400]"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-[var(--text-muted)]">
          Your ideas deserve a place to grow.
        </p>
      </div>
    </main>
  );
}
