import { useState, useEffect } from 'react';
import { History, Clock, Loader2 } from 'lucide-react';
import { getPredictions } from '../lib/supabase';
import { formatPrice } from '../lib/prediction';
import type { Prediction } from '../types';

export function PredictionHistory() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPredictions() {
      try {
        const data = await getPredictions();
        setPredictions(data || []);
      } catch (err) {
        setError('Failed to load prediction history');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPredictions();
  }, []);

  if (loading) {
    return (
      <section className="card">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
          <span className="ml-2 text-secondary-600">Loading prediction history...</span>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="card">
        <div className="text-center py-12 text-error-600">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <History className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Prediction History</h2>
        {predictions.length > 0 && (
          <span className="stat-badge bg-primary-100 text-primary-700 ml-auto">
            {predictions.length} predictions
          </span>
        )}
      </div>

      {predictions.length === 0 ? (
        <div className="text-center py-12 text-secondary-400">
          <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>No predictions yet. Use the prediction form above to get started.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-secondary-200">
                <th className="text-left py-3 px-3 text-secondary-600 font-medium">Date</th>
                <th className="text-right py-3 px-3 text-secondary-600 font-medium">Area</th>
                <th className="text-center py-3 px-3 text-secondary-600 font-medium">Beds</th>
                <th className="text-center py-3 px-3 text-secondary-600 font-medium">Baths</th>
                <th className="text-center py-3 px-3 text-secondary-600 font-medium">Year</th>
                <th className="text-center py-3 px-3 text-secondary-600 font-medium">Loc</th>
                <th className="text-right py-3 px-3 text-secondary-600 font-medium">Predicted</th>
              </tr>
            </thead>
            <tbody>
              {predictions.slice(0, 10).map((pred) => (
                <tr
                  key={pred.id}
                  className="border-b border-secondary-100 hover:bg-secondary-50 transition-colors"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-secondary-400" />
                      <span className="text-secondary-600">
                        {new Date(pred.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-secondary-900">
                    {pred.area_sqft.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-center text-secondary-900">{pred.bedrooms}</td>
                  <td className="py-3 px-3 text-center text-secondary-900">{pred.bathrooms}</td>
                  <td className="py-3 px-3 text-center text-secondary-900">{pred.year_built}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="stat-badge bg-accent-100 text-accent-700">
                      {pred.location_grade}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="font-semibold text-primary-600">
                      {formatPrice(pred.predicted_price)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {predictions.length > 10 && (
        <div className="mt-4 text-center text-sm text-secondary-500">
          Showing latest 10 of {predictions.length} predictions
        </div>
      )}
    </section>
  );
}
