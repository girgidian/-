import { useState } from 'react';
import { Calculator, Loader2, Sparkles } from 'lucide-react';
import { predictHousePrice, formatPrice, getFeatureContribution } from '../lib/prediction';
import { insertPrediction } from '../lib/supabase';
import type { PredictionInput } from '../types';

interface PredictionResult {
  price: number;
  input: PredictionInput;
  contributions: { feature: string; contribution: number }[];
}

export function PredictionForm() {
  const [formData, setFormData] = useState<PredictionInput>({
    area: 2000,
    bedrooms: 3,
    bathrooms: 2,
    year_built: 2010,
    location_grade: 7,
  });

  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof PredictionInput, value: number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const price = predictHousePrice(formData);
      const contributions = getFeatureContribution(formData);

      await insertPrediction({
        area_sqft: formData.area,
        bedrooms: formData.bedrooms,
        bathrooms: formData.bathrooms,
        year_built: formData.year_built,
        location_grade: formData.location_grade,
        predicted_price: price,
      });

      setResult({ price, input: formData, contributions });
    } catch (error) {
      console.error('Prediction error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Price Prediction</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">
              Area (sq ft): {formData.area.toLocaleString()}
            </label>
            <input
              type="range"
              min={800}
              max={5000}
              step={50}
              value={formData.area}
              onChange={(e) => handleChange('area', Number(e.target.value))}
              className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-secondary-400 mt-1">
              <span>800</span>
              <span>5,000</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Bedrooms</label>
              <select
                value={formData.bedrooms}
                onChange={(e) => handleChange('bedrooms', Number(e.target.value))}
                className="input-field"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Bathrooms</label>
              <select
                value={formData.bathrooms}
                onChange={(e) => handleChange('bathrooms', Number(e.target.value))}
                className="input-field"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Year Built</label>
              <input
                type="number"
                min={1950}
                max={2024}
                value={formData.year_built}
                onChange={(e) => handleChange('year_built', Number(e.target.value))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Location Grade (1-10)</label>
              <input
                type="number"
                min={1}
                max={10}
                value={formData.location_grade}
                onChange={(e) => handleChange('location_grade', Number(e.target.value))}
                className="input-field"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-success w-full py-3 text-base"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Predicting...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Predict Price
              </>
            )}
          </button>
        </form>

        <div className="flex flex-col items-center justify-center">
          {result ? (
            <div className="w-full animate-fade-in">
              <div className="text-center mb-6">
                <div className="text-sm text-secondary-500 mb-2">Predicted Price</div>
                <div className="text-5xl font-bold text-gradient">{formatPrice(result.price)}</div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-secondary-700 mb-2">Feature Contributions</div>
                {result.contributions.map((c) => (
                  <div key={c.feature} className="flex items-center gap-2 text-sm">
                    <span className="text-secondary-600 w-20">{c.feature}</span>
                    <div className="flex-1 h-2 bg-secondary-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${c.contribution >= 0 ? 'bg-success-500' : 'bg-error-500'}`}
                        style={{ width: `${Math.min(100, Math.abs(c.contribution) / 500)}%` }}
                      />
                    </div>
                    <span className={`font-mono w-20 text-right ${c.contribution >= 0 ? 'text-success-600' : 'text-error-600'}`}>
                      {c.contribution >= 0 ? '+' : ''}{formatPrice(c.contribution)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center text-secondary-400">
              <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Configure the parameters and click Predict</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
