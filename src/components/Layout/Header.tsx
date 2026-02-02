import { TrendingUp } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <TrendingUp className="text-emerald-500" size={24} />
        <span className="text-white font-semibold tracking-wide">STOCKAPP</span>
      </div>
      <nav className="flex gap-6 text-sm text-gray-400">
        <a href="#" className="hover:text-white transition-colors">Market Data</a>
        <a href="#" className="hover:text-white transition-colors">AI Insights</a>
        <a href="#" className="hover:text-white transition-colors">Pricing</a>
      </nav>
    </header>
  );
}
