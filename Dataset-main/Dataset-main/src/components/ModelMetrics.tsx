import { TrendingUp, Activity, Target, BarChart2 } from 'lucide-react';
import { modelMetrics } from '../lib/prediction';

export function ModelMetrics() {
  const metrics = [
    {
      label: 'R-squared (R²)',
      value: modelMetrics.r2.toFixed(4),
      displayValue: `${(modelMetrics.r2 * 100).toFixed(2)}%`,
      icon: TrendingUp,
      color: 'primary',
      description: 'Variance explained by the model',
    },
    {
      label: 'RMSE',
      value: modelMetrics.rmse.toFixed(2),
      displayValue: `$${modelMetrics.rmse.toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
      icon: Activity,
      color: 'warning',
      description: 'Root Mean Squared Error',
    },
    {
      label: 'MAE',
      value: modelMetrics.mae.toFixed(2),
      displayValue: `$${modelMetrics.mae.toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
      icon: Target,
      color: 'success',
      description: 'Mean Absolute Error',
    },
  ];

  const colorClasses = {
    primary: { bg: 'bg-primary-100', text: 'text-primary-600', ring: 'ring-primary-500' },
    warning: { bg: 'bg-warning-100', text: 'text-warning-600', ring: 'ring-warning-500' },
    success: { bg: 'bg-success-100', text: 'text-success-600', ring: 'ring-success-500' },
    accent: { bg: 'bg-accent-100', text: 'text-accent-600', ring: 'ring-accent-500' },
  };

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <BarChart2 className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Model Evaluation Metrics</h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const colors = colorClasses[metric.color as keyof typeof colorClasses];

          return (
            <div
              key={metric.label}
              className={`relative p-5 rounded-xl ${colors.bg} ring-1 ${colors.ring}/20`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg bg-white/80 flex items-center justify-center ${colors.text}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-secondary-700">{metric.label}</span>
              </div>

              <div className={`text-3xl font-bold ${colors.text}`}>
                {metric.displayValue}
              </div>

              <div className="mt-2 text-xs text-secondary-500">
                {metric.description}
              </div>

              <div className="mt-3 pt-3 border-t border-white/30">
                <div className="text-xs text-secondary-600">
                  Raw value: <span className="font-mono">{metric.value}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-accent-50 rounded-lg border border-accent-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-4 h-4 text-accent-600" />
          </div>
          <div>
            <h4 className="font-medium text-accent-900">Model Performance</h4>
            <p className="text-sm text-accent-700 mt-1">
              The model achieves <span className="font-semibold">R² = 0.9971</span>, meaning it explains
              99.71% of the variance in house prices. The RMSE and MAE indicate typical prediction errors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
