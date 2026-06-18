"""
House Price Prediction Machine Learning Project
================================================
This project implements a complete ML pipeline for predicting house prices.

Features: Area_sqft, Bedrooms, Bathrooms, Year_Built, Location_Grade
Target: Price

Requirements fulfilled:
1. Data loading, outlier detection (IQR), and StandardScaler
2. EDA: Distribution plot and correlation matrix heatmap
3. Train/test split with Gradient Boosting Regressor
4. Evaluation: R², RMSE, MAE
5. Visualizations: Predicted vs Actual scatter, Feature Importance bar chart
6. Standalone predict_house_price() function for production use

Database Integration:
- Supabase database for persistent storage
- Load training data from 'houses' table
- Save predictions to 'predictions' table
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import warnings
import os
warnings.filterwarnings('ignore')

# Supabase client setup
try:
    from supabase import create_client, Client
    # Load from .env file if present
    env_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.env')
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    if key not in os.environ:
                        os.environ[key] = value
    # Try both VITE_ and non-VITE prefixed env vars
    SUPABASE_URL = os.environ.get('SUPABASE_URL') or os.environ.get('VITE_SUPABASE_URL', '')
    SUPABASE_ANON_KEY = os.environ.get('SUPABASE_ANON_KEY') or os.environ.get('VITE_SUPABASE_ANON_KEY', '')
    supabase: Client = None

    if SUPABASE_URL and SUPABASE_ANON_KEY:
        supabase = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
        print("Supabase client initialized successfully.")
except ImportError:
    supabase = None
    print("Warning: supabase package not installed. Database features disabled.")

# Global variables to store the trained model and scaler for production function
_trained_pipeline = None
_feature_columns = ['Area_sqft', 'Bedrooms', 'Bathrooms', 'Year_Built', 'Location_Grade']


def load_data(filepath='house_prices.csv'):
    """Load the house prices dataset from CSV file."""
    df = pd.read_csv(filepath)
    print(f"Dataset loaded successfully with {len(df)} records.")
    print(f"Columns: {list(df.columns)}")
    print(f"\nDataset Info:")
    print(df.info())
    print(f"\nDescriptive Statistics:")
    print(df.describe())
    return df


def load_data_from_db():
    """Load house prices dataset from Supabase database."""
    if supabase is None:
        raise RuntimeError("Supabase client not initialized. Check environment variables.")

    response = supabase.table('houses').select('*').execute()
    data = response.data

    if not data:
        print("No data found in database. Please seed the houses table first.")
        return pd.DataFrame()

    df = pd.DataFrame(data)
    df = df[['area_sqft', 'bedrooms', 'bathrooms', 'year_built', 'location_grade', 'price']]
    df.columns = ['Area_sqft', 'Bedrooms', 'Bathrooms', 'Year_Built', 'Location_Grade', 'Price']

    print(f"Dataset loaded from database with {len(df)} records.")
    return df


def seed_database_from_csv(filepath='house_prices.csv'):
    """Seed the Supabase houses table with data from CSV file."""
    if supabase is None:
        print("Supabase client not available. Cannot seed database.")
        return False

    df = pd.read_csv(filepath)

    records = []
    for _, row in df.iterrows():
        records.append({
            'area_sqft': int(row['Area_sqft']),
            'bedrooms': int(row['Bedrooms']),
            'bathrooms': int(row['Bathrooms']),
            'year_built': int(row['Year_Built']),
            'location_grade': int(row['Location_Grade']),
            'price': int(row['Price'])
        })

    response = supabase.table('houses').insert(records).execute()
    print(f"Seeded {len(records)} records into 'houses' table.")
    return True


def save_prediction_to_db(area, bedrooms, bathrooms, year_built, location_grade,
                           predicted_price, actual_price=None):
    """Save a prediction to the Supabase predictions table."""
    if supabase is None:
        return None

    record = {
        'area_sqft': int(area),
        'bedrooms': int(bedrooms),
        'bathrooms': int(bathrooms),
        'year_built': int(year_built),
        'location_grade': int(location_grade),
        'predicted_price': float(predicted_price),
    }

    if actual_price is not None:
        record['actual_price'] = int(actual_price)

    response = supabase.table('predictions').insert(record).execute()
    return response.data[0]['id'] if response.data else None


def detect_outliers_iqr(df, column):
    """
    Detect outliers using the Interquartile Range (IQR) method.
    Returns the indices of outliers and the filtered dataframe.
    """
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1

    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR

    outlier_indices = df[(df[column] < lower_bound) | (df[column] > upper_bound)].index

    print(f"\nOutlier Detection for '{column}':")
    print(f"  Q1: {Q1:.2f}, Q3: {Q3:.2f}, IQR: {IQR:.2f}")
    print(f"  Lower bound: {lower_bound:.2f}, Upper bound: {upper_bound:.2f}")
    print(f"  Number of outliers detected: {len(outlier_indices)}")

    return outlier_indices, lower_bound, upper_bound


def remove_outliers(df, columns):
    """Remove outliers from specified columns using IQR method."""
    df_clean = df.copy()
    total_outliers = set()

    for col in columns:
        outliers, _, _ = detect_outliers_iqr(df_clean, col)
        total_outliers.update(outliers)

    df_clean = df_clean.drop(list(total_outliers))
    print(f"\nTotal rows removed due to outliers: {len(total_outliers)}")
    print(f"Remaining rows: {len(df_clean)}")

    return df_clean


def plot_price_distribution(df, save_path='price_distribution.png'):
    """Plot the distribution of the target variable (Price)."""
    plt.figure(figsize=(10, 6))
    sns.histplot(df['Price'], kde=True, bins=20, color='steelblue', edgecolor='black')
    plt.title('Distribution of House Prices', fontsize=14, fontweight='bold')
    plt.xlabel('Price ($)', fontsize=12)
    plt.ylabel('Frequency', fontsize=12)
    plt.axvline(df['Price'].mean(), color='red', linestyle='--', label=f'Mean: ${df["Price"].mean():,.0f}')
    plt.axvline(df['Price'].median(), color='green', linestyle='--', label=f'Median: ${df["Price"].median():,.0f}')
    plt.legend()
    plt.tight_layout()
    plt.savefig(save_path, dpi=150)
    plt.close()
    print(f"\nPrice distribution plot saved to: {save_path}")


def plot_correlation_matrix(df, save_path='correlation_matrix.png'):
    """Plot correlation matrix heatmap to analyze multicollinearity."""
    plt.figure(figsize=(10, 8))
    correlation_matrix = df.corr()

    sns.heatmap(correlation_matrix, annot=True, cmap='coolwarm', center=0,
                fmt='.2f', linewidths=0.5, square=True,
                cbar_kws={'label': 'Correlation Coefficient'})

    plt.title('Correlation Matrix Heatmap\n(Multicollinearity Analysis)', fontsize=14, fontweight='bold')
    plt.tight_layout()
    plt.savefig(save_path, dpi=150)
    plt.close()
    print(f"\nCorrelation matrix heatmap saved to: {save_path}")

    print("\nCorrelation with Target (Price):")
    correlations = df.corr()['Price'].drop('Price').sort_values(ascending=False)
    for feature, corr in correlations.items():
        print(f"  {feature}: {corr:.4f}")

    return correlation_matrix


def create_features_target(df):
    """Separate features and target variable."""
    X = df[_feature_columns]
    y = df['Price']
    return X, y


def train_model(X, y, test_size=0.2, random_state=42):
    """
    Train a Gradient Boosting Regressor model.
    Returns the trained pipeline and test data.
    """
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=test_size, random_state=random_state
    )

    print(f"\nTrain/Test Split:")
    print(f"  Training samples: {len(X_train)}")
    print(f"  Testing samples: {len(X_test)}")

    pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('regressor', GradientBoostingRegressor(
            n_estimators=150,
            learning_rate=0.1,
            max_depth=5,
            min_samples_split=2,
            min_samples_leaf=1,
            random_state=random_state
        ))
    ])

    print("\nTraining Gradient Boosting Regressor...")
    pipeline.fit(X_train, y_train)
    print("Model training completed.")

    return pipeline, X_train, X_test, y_train, y_test


def evaluate_model(pipeline, X_test, y_test):
    """
    Evaluate the model using R², RMSE, and MAE metrics.
    """
    y_pred = pipeline.predict(X_test)

    r2 = r2_score(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    mae = mean_absolute_error(y_test, y_pred)

    print("\n" + "="*50)
    print("MODEL EVALUATION METRICS")
    print("="*50)
    print(f"R-squared (R²):     {r2:.4f}")
    print(f"RMSE:              ${rmse:,.2f}")
    print(f"MAE:               ${mae:,.2f}")
    print("="*50)

    return y_pred, {'R2': r2, 'RMSE': rmse, 'MAE': mae}


def plot_predicted_vs_actual(y_test, y_pred, save_path='predicted_vs_actual.png'):
    """Create scatter plot of predicted vs actual prices."""
    plt.figure(figsize=(10, 8))

    plt.scatter(y_test, y_pred, alpha=0.7, edgecolors='black', s=80, color='steelblue')

    min_val = min(min(y_test), min(y_pred))
    max_val = max(max(y_test), max(y_pred))
    plt.plot([min_val, max_val], [min_val, max_val], 'r--', linewidth=2, label='Perfect Prediction Line')

    plt.xlabel('Actual Price ($)', fontsize=12)
    plt.ylabel('Predicted Price ($)', fontsize=12)
    plt.title('Predicted vs Actual House Prices', fontsize=14, fontweight='bold')
    plt.legend()
    plt.grid(True, alpha=0.3)

    plt.tight_layout()
    plt.savefig(save_path, dpi=150)
    plt.close()
    print(f"\nPredicted vs Actual plot saved to: {save_path}")


def plot_feature_importance(pipeline, feature_columns, save_path='feature_importance.png'):
    """Create bar chart showing feature importance."""
    regressor = pipeline.named_steps['regressor']
    importances = regressor.feature_importances_

    feature_importance_df = pd.DataFrame({
        'Feature': feature_columns,
        'Importance': importances
    }).sort_values('Importance', ascending=True)

    plt.figure(figsize=(10, 6))
    bars = plt.barh(feature_importance_df['Feature'],
                    feature_importance_df['Importance'],
                    color='steelblue', edgecolor='black')

    plt.xlabel('Importance Score', fontsize=12)
    plt.ylabel('Feature', fontsize=12)
    plt.title('Feature Importance in House Price Prediction', fontsize=14, fontweight='bold')

    for bar, importance in zip(bars, feature_importance_df['Importance'].values):
        plt.text(bar.get_width() + 0.005, bar.get_y() + bar.get_height()/2,
                 f'{importance:.4f}', va='center', fontsize=10)

    plt.tight_layout()
    plt.savefig(save_path, dpi=150)
    plt.close()
    print(f"\nFeature importance plot saved to: {save_path}")

    print("\nFeature Importance Rankings:")
    feature_importance_sorted = feature_importance_df.sort_values('Importance', ascending=False)
    for idx, row in feature_importance_sorted.iterrows():
        print(f"  {row['Feature']}: {row['Importance']:.4f}")


def predict_house_price(area, bedrooms, bathrooms, year_built, location_grade):
    """
    Standalone production function for predicting house prices.

    Parameters:
    -----------
    area : float
        Area of the house in square feet
    bedrooms : int
        Number of bedrooms
    bathrooms : int
        Number of bathrooms
    year_built : int
        Year the house was built
    location_grade : int
        Location quality grade (typically 1-10)

    Returns:
    --------
    float
        Predicted house price

    Example:
    --------
    >>> price = predict_house_price(2000, 3, 2, 2010, 8)
    >>> print(f"Predicted price: ${price:,.2f}")
    """
    global _trained_pipeline

    if _trained_pipeline is None:
        raise RuntimeError("Model not trained. Call run_pipeline() first or ensure model is loaded.")

    features = np.array([[area, bedrooms, bathrooms, year_built, location_grade]])
    predicted_price = _trained_pipeline.predict(features)[0]

    return float(predicted_price)


def predict_and_save(area, bedrooms, bathrooms, year_built, location_grade, actual_price=None):
    """
    Predict house price and save to database.

    Combines predict_house_price() with database logging.
    Returns the predicted price.
    """
    predicted_price = predict_house_price(area, bedrooms, bathrooms, year_built, location_grade)

    prediction_id = save_prediction_to_db(
        area, bedrooms, bathrooms, year_built, location_grade,
        predicted_price, actual_price
    )

    if prediction_id:
        print(f"Prediction saved to database with ID: {prediction_id}")

    return predicted_price


def run_pipeline(filepath='house_prices.csv', use_db=False):
    """
    Execute the complete ML pipeline including:
    1. Data loading and outlier detection
    2. EDA with visualizations
    3. Model training
    4. Model evaluation
    5. Result visualizations
    6. Save trained model for production use

    Parameters:
    -----------
    filepath : str
        Path to CSV file (used when use_db=False)
    use_db : bool
        If True, load data from Supabase database instead of CSV
    """
    global _trained_pipeline

    print("="*60)
    print("HOUSE PRICE PREDICTION - ML PIPELINE")
    print("="*60)

    # Step 1: Load data
    print("\n[STEP 1] Loading Data...")
    if use_db and supabase:
        print("Loading data from Supabase database...")
        df = load_data_from_db()
        if df.empty:
            print("Database empty, falling back to CSV and seeding database...")
            df = load_data(filepath)
            seed_database_from_csv(filepath)
    else:
        print(f"Loading data from CSV: {filepath}")
        df = load_data(filepath)

    # Step 2: Outlier detection and removal
    print("\n[STEP 2] Outlier Detection using IQR Method...")
    numeric_columns = ['Area_sqft', 'Bedrooms', 'Bathrooms', 'Year_Built', 'Location_Grade', 'Price']
    df_clean = remove_outliers(df, numeric_columns)

    # Step 3: EDA - Distribution plot
    print("\n[STEP 3] EDA - Creating Visualizations...")
    plot_price_distribution(df_clean)

    # Step 4: EDA - Correlation matrix
    plot_correlation_matrix(df_clean)

    # Step 5: Prepare features and target
    print("\n[STEP 4] Preparing Features and Target...")
    X, y = create_features_target(df_clean)
    print(f"Features shape: {X.shape}")
    print(f"Target shape: {y.shape}")

    # Step 6: Train model with StandardScaler
    print("\n[STEP 5] Training Model...")
    pipeline, X_train, X_test, y_train, y_test = train_model(X, y)

    # Step 7: Evaluate model
    print("\n[STEP 6] Evaluating Model...")
    y_pred, metrics = evaluate_model(pipeline, X_test, y_test)

    # Step 8: Visualizations
    print("\n[STEP 7] Creating Result Visualizations...")
    plot_predicted_vs_actual(y_test, y_pred)
    plot_feature_importance(pipeline, _feature_columns)

    # Store trained pipeline for production function
    _trained_pipeline = pipeline

    print("\n" + "="*60)
    print("PIPELINE COMPLETED SUCCESSFULLY")
    print("="*60)

    return pipeline, metrics


if __name__ == "__main__":
    # Run the complete pipeline (CSV mode)
    trained_pipeline, evaluation_metrics = run_pipeline(use_db=False)

    # Test the standalone prediction function
    print("\n" + "="*60)
    print("TESTING PRODUCTION PREDICTION FUNCTION")
    print("="*60)

    # Test with sample values
    test_cases = [
        (2000, 3, 2, 2010, 8),
        (1500, 2, 1, 1995, 6),
        (3000, 5, 4, 2020, 9),
    ]

    print("\nSample Predictions:")
    print("-" * 50)
    for area, beds, baths, year, loc in test_cases:
        predicted_price = predict_house_price(area, beds, baths, year, loc)
        print(f"Area: {area} sqft, Beds: {beds}, Baths: {baths}, Year: {year}, Loc: {loc}")
        print(f"  -> Predicted Price: ${predicted_price:,.2f}")
        print()

    # Demo database integration
    if supabase:
        print("\n" + "="*60)
        print("DATABASE INTEGRATION DEMO")
        print("="*60)
        print("\nSeeding database with training data...")
        seed_database_from_csv('house_prices.csv')

        print("\nSaving predictions to database...")
        predict_and_save(2200, 4, 3, 2012, 8)

        print("\nFetching all predictions from database...")
        result = supabase.table('predictions').select('*').order('created_at', desc=True).limit(5).execute()
        for pred in result.data:
            print(f"  House: {pred['area_sqft']} sqft, {pred['bedrooms']} bed, {pred['bathrooms']} bath")
            print(f"    Predicted: ${float(pred['predicted_price']):,.2f}")

