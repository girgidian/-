import { BarChart3 } from 'lucide-react';
import { featureImportance } from '../lib/prediction';

const featureLabels: Record<string, string> = {
  Area_sqft: 'Square Footage',
  Bedrooms: 'Bedrooms',
  Bathrooms: 'Bathrooms',
  Year_Built: 'Year Built',
  Location_Grade: 'Location Grade',
};

const colors = [
  { bg: 'bg-primary-500', text: 'text-primary-600' },
  { bg: 'bg-accent-500', text: 'text-accent-600' },
  { bg: 'bg-success-500', text: 'text-success-600' },
  { bg: 'bg-warning-500', text: 'text-warning-600' },
  { bg: 'bg-secondary-400', text: 'text-secondary-600' },
];

export function FeatureImportanceChart() {
  const total = featureImportance.reduce((sum, f) => sum + f.importance, 0);
  const sorted = [...featureImportance].sort((a, b) => b.importance - a.importance);

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <BarChart3 className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Feature Importance Analysis</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {sorted.map((feature, index) => {
            const barColor = colors[index % colors.length];
            const percentage = (feature.importance / total) * 100;
            const displayName = featureLabels[feature.feature] || feature.feature;

            return (
              <div key={feature.feature} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${barColor.bg}`} />
                    <span className="font-medium text-secondary-900">{displayName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono ${barColor.text}`}>
                      {(feature.importance * 100).toFixed(2)}%
                    </span>
                    <span className="text-xs text-secondary-400">
                      ({feature.importance.toFixed(4)})
                    </span>
                  </div>
                </div>
                <div className="h-3 bg-secondary-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor.bg} rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div>
          <h3 className="font-semibold text-secondary-900 mb-4">Key Findings</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
              <div className="font-medium text-primary-900 mb-1">
                1. Square Footage Dominates
              </div>
              <p className="text-primary-700">
                <span className="font-semibold">77.83%</span> of prediction power comes from
                the area feature, making it the most significant factor.
              </p>
            </div>

            <div className="p-3 bg-accent-50 rounded-lg border border-accent-200">
              <div className="font-medium text-accent-900 mb-1">
                2. Age Matters
              </div>
              <p className="text-accent-700">
                Year built accounts for <span className="font-semibold">13.36%</span> of
                variance, indicating newer properties command higher prices.
              </p>
            </div>

            <div className="p-3 bg-secondary-50 rounded-lg border border-secondary-200">
              <div className="font-medium text-secondary-900 mb-1">
                3. Room Count Impact
              </div>
              <p className="text-secondary-700">
                Bedroom count (5.74%) has more influence than bathrooms (1.17%), though
                both are secondary to area and age.
              </p>
            </div>

            <div className="p-3 bg-warning-50 rounded-lg border border-warning-200">
              <div className="font-medium text-warning-900 mb-1">
                4. Location Effect
              </div>
              <p className="text-warning-700">
                Surprisingly, location grade (1.90%) has minimal direct impact when
                other features are considered.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
