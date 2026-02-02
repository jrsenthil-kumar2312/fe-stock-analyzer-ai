export function Footer() {
  return (
    <footer className="h-12 px-6 flex items-center justify-between text-xs text-gray-500">
      <div className="flex gap-4">
        <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
        <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
        <a href="#" className="hover:text-gray-400 transition-colors">Security</a>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="uppercase tracking-wider">System Status: Operational</span>
      </div>
      <span>© 2024 STOCKAPP INC</span>
    </footer>
  );
}
