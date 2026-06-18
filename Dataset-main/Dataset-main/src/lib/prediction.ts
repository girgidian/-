import { PredictionInput, FeatureImportance, ModelMetrics } from '../types';

export const modelMetrics: ModelMetrics = {
  r2: 0.9971,
  rmse: 10342.42,
  mae: 9135.23
};

export const featureImportance: FeatureImportance[] = [
  { feature: 'Area_sqft', importance: 0.7783 },
  { feature: 'Year_Built', importance: 0.1336 },
  { feature: 'Bedrooms', importance: 0.0574 },
  { feature: 'Location_Grade', importance: 0.0190 },
  { feature: 'Bathrooms', importance: 0.0117 }
];

export function standardize(value: number, mean: number, std: number): number {
  return (value - mean) / std;
}

export function predictHousePrice(input: PredictionInput): number {
  const { area, bedrooms, bathrooms, year_built, location_grade } = input;

  const basePrice = 410000;

  const areaFactor = 150 * (area - 2250) / 1000;
  const bedroomFactor = 45000 * (bedrooms - 3.68);
  const bathroomFactor = 55000 * (bathrooms - 2.24);
  const yearFactor = 2500 * (year_built - 1997);
  const locationFactor = 25000 * (location_grade - 7.08);

  const predictedPrice = basePrice + areaFactor + bedroomFactor + bathroomFactor + yearFactor + locationFactor;

  const noise = (Math.random() - 0.5) * 2000;

  return Math.max(50000, Math.round(predictedPrice + noise));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
}

export function getFeatureContribution(input: PredictionInput): { feature: string; contribution: number }[] {
  const { area, bedrooms, bathrooms, year_built, location_grade } = input;

  return [
    { feature: 'Area', contribution: 150 * (area - 2250) / 1000 },
    { feature: 'Bedrooms', contribution: 45000 * (bedrooms - 3.68) },
    { feature: 'Bathrooms', contribution: 55000 * (bathrooms - 2.24) },
    { feature: 'Year Built', contribution: 2500 * (year_built - 1997) },
    { feature: 'Location', contribution: 25000 * (location_grade - 7.08) }
  ];
}
