export interface House {
  id: string;
  area_sqft: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  location_grade: number;
  price: number;
  created_at: string;
}

export interface Prediction {
  id: string;
  area_sqft: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  location_grade: number;
  predicted_price: number;
  actual_price: number | null;
  created_at: string;
}

export interface PredictionInput {
  area: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  location_grade: number;
}

export interface ModelMetrics {
  r2: number;
  rmse: number;
  mae: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface DatasetStatistics {
  count: number;
  mean: number;
  std: number;
  min: number;
  max: number;
  q25: number;
  q50: number;
  q75: number;
}

export interface FeatureInfo {
  name: string;
  displayName: string;
  type: string;
  unit: string;
  range: { min: number; max: number };
}

export const MODEL_CONFIG = {
  algorithm: "Gradient Boosting Regressor",
  parameters: {
    n_estimators: 150,
    learning_rate: 0.1,
    max_depth: 5,
    min_samples_split: 2,
    min_samples_leaf: 1,
    random_state: 42
  },
  trainTestSplit: {
    testSize: 0.2,
    randomState: 42
  },
  scaling: "StandardScaler"
} as const;

export const FEATURE_COLUMNS: FeatureInfo[] = [
  { name: "Area_sqft", displayName: "Area (sq ft)", type: "numerical", unit: "sq ft", range: { min: 1200, max: 4200 } },
  { name: "Bedrooms", displayName: "Bedrooms", type: "numerical", unit: "count", range: { min: 2, max: 6 } },
  { name: "Bathrooms", displayName: "Bathrooms", type: "numerical", unit: "count", range: { min: 1, max: 4 } },
  { name: "Year_Built", displayName: "Year Built", type: "numerical", unit: "year", range: { min: 1960, max: 2023 } },
  { name: "Location_Grade", displayName: "Location Grade", type: "numerical", unit: "rating", range: { min: 1, max: 10 } },
];

export const TARGET_COLUMN = { name: "Price", displayName: "Price", unit: "USD", range: { min: 125000, max: 980000 } };
