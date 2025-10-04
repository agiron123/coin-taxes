import Link from 'next/link';
import { Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-12 bg-background px-6 py-16">
      <div className="flex w-full max-w-3xl justify-end">
        <Link href="/login" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Log in
        </Link>
      </div>
      <div className="flex w-full max-w-3xl flex-col items-center gap-10 text-center">
        <span className="flex items-center gap-2 rounded-full border border-dashed border-primary/40 bg-primary/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-primary">Coin Taxes</span>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Estimate taxes for any Solana wallet in minutes</h1>
        <p className="max-w-2xl text-muted-foreground">
          Paste a wallet address to pull token transfers, compute realized gains, and export a tax-ready summary. Results stay local until you choose to sync with the API backend.
        </p>
        <form className="flex w-full flex-col gap-4 rounded-lg border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
          <label className="flex w-full flex-col gap-2 text-left text-sm font-medium text-foreground">
            Wallet address
            <Input name="address" placeholder="4Nd1m4Vrb7z9sWsQ8Xyz6JXxyP1kV1aSMh5vPR9mXPo2" aria-label="Solana wallet address" />
          </label>
          <Button type="submit" variant="default" className="w-full sm:w-auto">
            <Wallet className="mr-2 h-4 w-4" />
            Analyze wallet
          </Button>
        </form>
        <div className="grid w-full gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4 text-left">
            <h3 className="text-sm font-semibold text-foreground">Real-time pricing</h3>
            <p className="mt-2 text-sm text-muted-foreground">API service normalizes Solana transactions with historical USD pricing for accurate gain estimates.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-left">
            <h3 className="text-sm font-semibold text-foreground">Export ready</h3>
            <p className="mt-2 text-sm text-muted-foreground">Download CSV summaries organized by tax lot, wallet, and timeframe.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-left">
            <h3 className="text-sm font-semibold text-foreground">Secure defaults</h3>
            <p className="mt-2 text-sm text-muted-foreground">Keep secrets in environment variables; only send what the API needs to calculate liabilities.</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground sm:flex-row">
          <span>Want to explore the API?</span>
          <Link href="/docs" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            Read the integration guide
          </Link>
        </div>
      </div>
    </main>
  );
}
