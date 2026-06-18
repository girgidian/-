import { Home, Database, BarChart3 } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-secondary-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-secondary-900">House Price Prediction</h1>
              <p className="text-xs text-secondary-500">Machine Learning Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-sm"
            >
              <Database className="w-4 h-4" />
              <span className="hidden sm:inline">Dataset</span>
            </a>
            <div className="stat-badge bg-accent-100 text-accent-700">
              <BarChart3 className="w-3 h-3" />
              BDA-2501
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
