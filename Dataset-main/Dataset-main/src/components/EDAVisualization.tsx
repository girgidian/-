import { BarChart2, LineChart, ScatterChart, Grid3X3, ImageIcon } from 'lucide-react';

const visualizations = [
  {
    id: 'price_distribution',
    title: 'Price Distribution',
    description: 'Histogram showing the distribution of house prices with mean and median markers.',
    file: 'price_distribution.png',
    icon: BarChart2,
    insights: ['Most prices cluster around $300K-$450K', 'Right-skewed distribution indicates luxury properties', 'Median < Mean confirms positive skew'],
  },
  {
    id: 'correlation_matrix',
    title: 'Correlation Matrix',
    description: 'Heatmap showing Pearson correlation coefficients between all features.',
    file: 'correlation_matrix.png',
    icon: Grid3X3,
    insights: ['All features positively correlated with price', 'Strong multicollinearity present', 'Area_sqft has highest correlation (0.98)'],
  },
  {
    id: 'predicted_vs_actual',
    title: 'Predicted vs Actual',
    description: 'Scatter plot comparing model predictions against actual prices.',
    file: 'predicted_vs_actual.png',
    icon: ScatterChart,
    insights: ['Points close to diagonal line indicate accuracy', 'R² = 0.9971 shows excellent fit', 'No systematic bias in predictions'],
  },
  {
    id: 'feature_importance',
    title: 'Feature Importance',
    description: 'Bar chart ranking features by their contribution to predictions.',
    file: 'feature_importance.png',
    icon: BarChart2,
    insights: ['Area dominates at 77.83%', 'Year Built is second most important', 'Location Grade has minimal direct impact'],
  },
];

export function EDAVisualization() {
  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <LineChart className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Exploratory Data Analysis (EDA)</h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {visualizations.map((viz) => {
          const Icon = viz.icon;

          return (
            <div
              key={viz.id}
              className="p-4 bg-secondary-50 rounded-lg border border-secondary-200 hover:border-secondary-300 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900">{viz.title}</h3>
                  <p className="text-xs text-secondary-500">{viz.file}</p>
                </div>
              </div>

              <p className="text-sm text-secondary-600 mb-3">{viz.description}</p>

              <div className="space-y-1.5">
                <div className="text-xs font-medium text-secondary-700">Key Insights:</div>
                {viz.insights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-secondary-600">
                    <div className="w-1 h-1 rounded-full bg-accent-500 mt-1.5 flex-shrink-0" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-secondary-200">
                <button className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                  <ImageIcon className="w-3 h-3" />
                  View Full Visualization
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
