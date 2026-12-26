import { Button } from '@/components/ui/button';

const REPO_URL = 'https://github.com/ytirumala/react-bond-trading-app';

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Bond Trading</h1>
      <p>Search bond offerings and place orders.</p>
      <p className="text-sm text-muted-foreground">
        Sample data for a portfolio project. No real trading.
      </p>
      <Button asChild variant="outline">
        <a href={REPO_URL}>View source on GitHub</a>
      </Button>
    </main>
  );
}
