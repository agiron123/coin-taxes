import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DocsPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-6 py-16">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">API Docs</p>
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Integrate the tax API</h1>
        <p className="text-muted-foreground">
          The Express backend computes gains using on-chain data and historical Solana pricing. Start by hitting the health endpoint, then post wallet addresses to `/tax/estimate`.
        </p>
      </div>
      <pre className="rounded-lg border border-border bg-muted p-4 text-left text-sm text-muted-foreground">
        {`GET http://localhost:3001/health
POST http://localhost:3001/tax/estimate
body: { "address": "<Solana public key>" }`}
      </pre>
      <div className="flex flex-wrap items-center gap-4">
        <Button asChild>
          <Link href="http://localhost:3001/health">Ping the API</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="https://solana.com/">View Solana docs</Link>
        </Button>
      </div>
    </div>
  );
}
