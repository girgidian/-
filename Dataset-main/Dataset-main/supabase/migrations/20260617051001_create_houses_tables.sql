/*
# Create Houses and Predictions Tables (Single-Tenant)

This migration creates the database schema for the House Price Prediction ML project.

## New Tables

### `houses`
- Stores the house dataset records used for ML training and reference
- `id` (uuid, primary key) - Auto-generated unique identifier
- `area_sqft` (integer, not null) - Area of the house in square feet
- `bedrooms` (integer, not null) - Number of bedrooms
- `bathrooms` (integer, not null) - Number of bathrooms
- `year_built` (integer, not null) - Year the house was constructed
- `location_grade` (integer, not null) - Location quality grade (1-10 scale)
- `price` (integer, not null) - Actual/predicted price of the house
- `created_at` (timestamptz) - Record creation timestamp

### `predictions`
- Stores prediction history from the ML model
- `id` (uuid, primary key) - Auto-generated unique identifier
- `area_sqft` (integer, not null) - Input: Area in square feet
- `bedrooms` (integer, not null) - Input: Number of bedrooms
- `bathrooms` (integer, not null) - Input: Number of bathrooms
- `year_built` (integer, not null) - Input: Year built
- `location_grade` (integer, not null) - Input: Location grade
- `predicted_price` (numeric, not null) - Output: Model prediction
- `actual_price` (integer, nullable) - Optional actual price for comparison
- `created_at` (timestamptz) - Prediction timestamp

## Security
- Enable RLS on both tables
- Allow anon + authenticated CRUD (single-tenant, no auth required)
- Data is intentionally public/shared for this ML application
*/

-- Create houses table
CREATE TABLE IF NOT EXISTS houses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    area_sqft integer NOT NULL,
    bedrooms integer NOT NULL,
    bathrooms integer NOT NULL,
    year_built integer NOT NULL,
    location_grade integer NOT NULL CHECK (location_grade >= 1 AND location_grade <= 10),
    price integer NOT NULL,
    created_at timestamptz DEFAULT now()
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    area_sqft integer NOT NULL,
    bedrooms integer NOT NULL,
    bathrooms integer NOT NULL,
    year_built integer NOT NULL,
    location_grade integer NOT NULL CHECK (location_grade >= 1 AND location_grade <= 10),
    predicted_price numeric(12, 2) NOT NULL,
    actual_price integer,
    created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE houses ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;

-- Houses policies (anon + authenticated for single-tenant)
DROP POLICY IF EXISTS "anon_select_houses" ON houses;
CREATE POLICY "anon_select_houses" ON houses FOR SELECT
    TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_houses" ON houses;
CREATE POLICY "anon_insert_houses" ON houses FOR INSERT
    TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_houses" ON houses;
CREATE POLICY "anon_update_houses" ON houses FOR UPDATE
    TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_houses" ON houses;
CREATE POLICY "anon_delete_houses" ON houses FOR DELETE
    TO anon, authenticated USING (true);

-- Predictions policies (anon + authenticated for single-tenant)
DROP POLICY IF EXISTS "anon_select_predictions" ON predictions;
CREATE POLICY "anon_select_predictions" ON predictions FOR SELECT
    TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_predictions" ON predictions;
CREATE POLICY "anon_insert_predictions" ON predictions FOR INSERT
    TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_predictions" ON predictions;
CREATE POLICY "anon_update_predictions" ON predictions FOR UPDATE
    TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_predictions" ON predictions;
CREATE POLICY "anon_delete_predictions" ON predictions FOR DELETE
    TO anon, authenticated USING (true);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_houses_price ON houses(price);
CREATE INDEX IF NOT EXISTS idx_houses_area ON houses(area_sqft);
CREATE INDEX IF NOT EXISTS idx_predictions_created_at ON predictions(created_at DESC);
