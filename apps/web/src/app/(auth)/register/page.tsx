'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({ type: 'idle' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email')?.toString() ?? '';
    const password = formData.get('password')?.toString() ?? '';

    setIsSubmitting(true);
    setStatus({ type: 'idle' });

    try {
      const response = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setStatus({ type: 'error', message: data?.message ?? 'Unable to create account.' });
        return;
      }

      setStatus({ type: 'success', message: 'Account created successfully. Redirecting to your dashboard...' });
      event.currentTarget.reset();
      router.replace('/dashboard');
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md space-y-6 rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="text-left">
          <Link
            href="/"
            className="text-sm font-semibold uppercase tracking-[0.35em] text-primary hover:underline"
          >
            CoinTaxes
          </Link>
        </div>
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold text-foreground">Create your Coin Taxes account</h1>
          <p className="text-sm text-muted-foreground">Save wallet imports and access reports from any device.</p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            Email
            <Input name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            Password
            <Input name="password" type="password" placeholder="At least 8 characters" required autoComplete="new-password" minLength={8} />
          </label>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
        {status.type === 'error' && <p className="text-sm text-destructive">{status.message}</p>}
        {status.type === 'success' && <p className="text-sm text-primary">{status.message}</p>}
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link className="font-medium text-primary underline-offset-4 hover:underline" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
