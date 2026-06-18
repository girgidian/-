import { Database } from 'lucide-react';
import { FEATURE_COLUMNS, TARGET_COLUMN } from '../types';

export function DatasetInfo() {
  const statsRows = FEATURE_COLUMNS.map((f) => ({
    name: f.displayName,
    min: f.range.min.toLocaleString(),
    max: f.range.max.toLocaleString(),
    unit: f.unit,
  }));

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <Database className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Dataset Features</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-secondary-900 mb-3">Feature Ranges</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="text-left py-2 text-secondary-600 font-medium">Feature</th>
                  <th className="text-right py-2 text-secondary-600 font-medium">Min</th>
                  <th className="text-right py-2 text-secondary-600 font-medium">Max</th>
                  <th className="text-right py-2 text-secondary-600 font-medium">Unit</th>
                </tr>
              </thead>
              <tbody>
                {statsRows.map((row) => (
                  <tr key={row.name} className="border-b border-secondary-100">
                    <td className="py-2 text-secondary-900">{row.name}</td>
                    <td className="py-2 text-right text-secondary-600">{row.min}</td>
                    <td className="py-2 text-right text-secondary-600">{row.max}</td>
                    <td className="py-2 text-right text-secondary-500">{row.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 bg-accent-50 rounded-lg border border-accent-200">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-accent-900">Target Variable</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-accent-700">
              <span className="font-medium">Price</span>
              <span className="text-accent-500">:</span>
              <span>{TARGET_COLUMN.range.min.toLocaleString()} - {TARGET_COLUMN.range.max.toLocaleString()} USD</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-secondary-900 mb-3">Dataset Summary</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-secondary-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-primary-600">50</div>
              <div className="text-xs text-secondary-500 mt-1">Total Records</div>
            </div>
            <div className="p-4 bg-secondary-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-primary-600">5</div>
              <div className="text-xs text-secondary-500 mt-1">Features</div>
            </div>
            <div className="p-4 bg-secondary-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-primary-600">48</div>
              <div className="text-xs text-secondary-500 mt-1">After Outlier Removal</div>
            </div>
            <div className="p-4 bg-secondary-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-primary-600">80/20</div>
              <div className="text-xs text-secondary-500 mt-1">Train/Test Split</div>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-medium text-secondary-700 mb-2">Price Statistics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Mean Price</span>
                <span className="font-medium text-secondary-900">$410,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Median Price</span>
                <span className="font-medium text-secondary-900">$337,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Std Deviation</span>
                <span className="font-medium text-secondary-900">$231,616</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
