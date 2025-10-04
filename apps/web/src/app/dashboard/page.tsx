import Link from 'next/link';

const accountHistory = [
  { date: '2024-09-01', value: 8200 },
  { date: '2024-10-01', value: 9400 },
  { date: '2024-11-01', value: 10100 },
  { date: '2024-12-01', value: 9800 },
  { date: '2025-01-01', value: 11250 },
  { date: '2025-02-01', value: 11840 },
  { date: '2025-03-01', value: 12410 },
  { date: '2025-04-01', value: 13100 },
  { date: '2025-05-01', value: 13875 }
];

const assets = [
  { symbol: 'BTC', name: 'Bitcoin', price: 70321.44, marketCap: 1_389_000_000_000 },
  { symbol: 'ETH', name: 'Ethereum', price: 3521.87, marketCap: 422_000_000_000 },
  { symbol: 'SOL', name: 'Solana', price: 168.31, marketCap: 76_400_000_000 },
  { symbol: 'USDT', name: 'Tether', price: 1.0, marketCap: 112_000_000_000 },
  { symbol: 'USDC', name: 'USD Coin', price: 1.0, marketCap: 34_500_000_000 }
].sort((a, b) => b.marketCap - a.marketCap);

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const shortNumber = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1
});

function buildPolyline(values: typeof accountHistory, width: number, height: number) {
  const max = Math.max(...values.map((item) => item.value));
  const min = Math.min(...values.map((item) => item.value));
  const delta = max - min || 1;

  return values
    .map((point, index) => {
      const x = (index / (values.length - 1 || 1)) * width;
      const y = height - ((point.value - min) / delta) * height;
      return `${x},${y}`;
    })
    .join(' ');
}

export default function DashboardPage() {
  const polylinePoints = buildPolyline(accountHistory, 100, 40);

  return (
    <main className="flex min-h-screen flex-col items-center bg-background px-6 py-16">
      <div className="flex w-full max-w-5xl flex-col gap-10">
        <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">CoinTaxes</p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Portfolio overview</h1>
            <p className="text-sm text-muted-foreground">
              Consolidated market value for the wallets you&apos;ve synced. Data refreshes every 15 minutes.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to home
          </Link>
        </header>

        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <article className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-muted-foreground">Combined account value</h2>
                <p className="text-3xl font-semibold text-foreground">{currency.format(accountHistory.at(-1)?.value ?? 0)}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                +12.7% last 90 days
              </span>
            </div>
            <div className="mt-6">
              <svg viewBox="0 0 100 40" className="h-48 w-full">
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  points={polylinePoints}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polygon
                  points={`0,40 ${polylinePoints} 100,40`}
                  fill="url(#chartFill)"
                />
              </svg>
              <div className="mt-4 grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                {accountHistory.slice(-3).map((point) => (
                  <div key={point.date} className="rounded-md border border-border bg-muted/40 p-3">
                    <p className="font-medium text-foreground">{new Date(point.date).toLocaleDateString(undefined, { month: 'short' })}</p>
                    <p>{currency.format(point.value)}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <aside className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-muted-foreground">Top markets by cap</h2>
            <ol className="mt-4 space-y-4">
              {assets.map((asset, index) => (
                <li key={asset.symbol} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-muted-foreground">{index + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium text-foreground">{currency.format(asset.price)}</p>
                    <p className="text-xs text-muted-foreground">MCap {shortNumber.format(asset.marketCap)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </section>
      </div>
    </main>
  );
}
