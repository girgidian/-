# House Price Prediction (Прогнозирование цен на недвижимость)

## Educational Practice 2025-2026 | Machine Learning Track

**Institution:** Astana IT University
**Academic Group:** BDA-2501
**Course:** Educational Practice 2025-2026

---

## Team Members & Roles

| Name | Role | Responsibilities |
|------|------|------------------|
| Olen | Team Leader | Project management, GitHub repository workflow optimization, core ML modeling (Regression algorithms) |
| Kenesary | Team Member | Evaluation metrics analysis (R-squared, RMSE, MAE), final report compilation, feature importance interpretation |
| Ayan | Team Member | Data ingestion, cleaning (outliers, missing values), feature engineering, exploratory data analysis (EDA) |

---

## Project Overview

This project implements a complete Machine Learning pipeline for predicting residential real estate prices using regression analysis. The goal is to identify key market pricing factors and minimize prediction errors through systematic data analysis and model optimization.

### Objectives

1. Develop a robust regression model for house price prediction
2. Identify the most significant features affecting property prices
3. Achieve high prediction accuracy with minimal error rates
4. Create a production-ready prediction function for real-world use

---

## Dataset Description

The dataset contains **50 records** of residential properties with the following features:

| Feature | Description | Type |
|---------|-------------|------|
| `Area_sqft` | Living area in square feet | Numerical |
| `Bedrooms` | Number of bedrooms | Numerical |
| `Bathrooms` | Number of bathrooms | Numerical |
| `Year_Built` | Year of construction | Numerical |
| `Location_Grade` | Location quality rating (1-10 scale) | Numerical |
| `Price` | Property price (target variable) | Numerical |

---

## Methodology

### 1. Data Preprocessing
- **Outlier Detection:** Interquartile Range (IQR) method
- **Feature Scaling:** StandardScaler normalization
- **Data Cleaning:** Removal of statistical outliers

### 2. Exploratory Data Analysis (EDA)
- Distribution analysis of target variable (Price)
- Correlation matrix heatmap for multicollinearity analysis
- Feature relationship examination

### 3. Model Training
- **Algorithm:** Gradient Boosting Regressor
- **Parameters:**
  - n_estimators: 150
  - learning_rate: 0.1
  - max_depth: 5
- **Train/Test Split:** 80/20

### 4. Model Evaluation
- **R-squared (R2):** Coefficient of determination
- **RMSE:** Root Mean Squared Error
- **MAE:** Mean Absolute Error

---

## Installation

### Prerequisites
- Python 3.9 or higher
- pip package manager

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd house-price-prediction

# Install dependencies
pip install -r requirements.txt
```

### Dependencies
- pandas >= 3.0.0
- numpy >= 2.0.0
- matplotlib >= 3.10.0
- seaborn >= 0.13.0
- scikit-learn >= 1.5.0
- supabase >= 2.0.0

---

## Usage

### Running the Complete Pipeline

```bash
python house_price_prediction.py
```

This executes:
1. Data loading and preprocessing
2. EDA visualization generation
3. Model training
4. Evaluation metrics calculation
5. Result visualization
6. Database integration demo

### Using the Prediction Function

```python
from house_price_prediction import run_pipeline, predict_house_price

# Train the model
pipeline, metrics = run_pipeline()

# Make predictions
price = predict_house_price(
    area=2000,        # Square feet
    bedrooms=3,       # Number of bedrooms
    bathrooms=2,      # Number of bathrooms
    year_built=2010,  # Year constructed
    location_grade=8  # Location quality (1-10)
)
print(f"Predicted Price: ${price:,.2f}")
```

### Standalone Production Function

The `predict_house_price(area, bedrooms, bathrooms, year_built, location_grade)` function is designed for automated testing and production deployment. It accepts raw numeric inputs and returns the predicted price as a float value.

---

## Project Structure

```
house-price-prediction/
├── house_price_prediction.py   # Main ML pipeline script
├── house_prices.csv            # Training dataset
├── requirements.txt           # Python dependencies
├── README.md                   # Project documentation
├── .env                        # Environment configuration
│
├── price_distribution.png      # EDA: Price distribution plot
├── correlation_matrix.png      # EDA: Correlation heatmap
├── predicted_vs_actual.png     # Model: Prediction scatter plot
├── feature_importance.png      # Model: Feature importance chart
│
└── supabase/
    └── migrations/
        └── 20260617051001_create_houses_tables.sql  # Database schema
```

---

## Results

### Model Performance

| Metric | Value | Interpretation |
|--------|-------|----------------|
| **R-squared (R2)** | 0.9971 | 99.71% variance explained |
| **RMSE** | $10,342.42 | Average prediction error |
| **MAE** | $9,135.23 | Mean absolute error |

### Feature Importance Rankings

| Rank | Feature | Importance Score |
|------|---------|------------------|
| 1 | Area_sqft | 0.7783 (77.83%) |
| 2 | Year_Built | 0.1336 (13.36%) |
| 3 | Bedrooms | 0.0574 (5.74%) |
| 4 | Location_Grade | 0.0190 (1.90%) |
| 5 | Bathrooms | 0.0117 (1.17%) |

### Key Findings

1. **Square footage is the dominant factor** - accounting for ~78% of price prediction power
2. **Year built is the second most significant** - newer properties command higher prices (~13%)
3. **Location and bathroom count have minimal direct impact** when other features are considered
4. **Multicollinearity exists** between features (all correlations > 0.89), which is expected for real estate data

---

## Database Integration

The project includes Supabase database integration for:
- Storing training data (`houses` table)
- Logging predictions (`predictions` table)

### Database Schema

**houses table:**
- id (UUID, primary key)
- area_sqft, bedrooms, bathrooms, year_built, location_grade, price
- created_at (timestamp)

**predictions table:**
- id (UUID, primary key)
- area_sqft, bedrooms, bathrooms, year_built, location_grade
- predicted_price, actual_price (optional)
- created_at (timestamp)

---

## Technical Implementation

### Outlier Detection (IQR Method)

```
Q1 = First quartile (25th percentile)
Q3 = Third quartile (75th percentile)
IQR = Q3 - Q1
Lower bound = Q1 - 1.5 * IQR
Upper bound = Q3 + 1.5 * IQR
```

Records outside these bounds are identified as outliers and removed.

### Feature Scaling

StandardScaler is applied to normalize features:

```
z = (x - mean) / std
```

This ensures all features contribute equally to the model.

---

## Visualizations

### 1. Price Distribution (`price_distribution.png`)
Shows the distribution of house prices with mean and median markers.

### 2. Correlation Matrix (`correlation_matrix.png`)
Heatmap displaying Pearson correlation coefficients between all features.

### 3. Predicted vs Actual (`predicted_vs_actual.png`)
Scatter plot comparing model predictions against actual prices with perfect prediction line.

### 4. Feature Importance (`feature_importance.png`)
Horizontal bar chart ranking features by their contribution to predictions.

---

## GitHub Autograder Compatibility

The standalone prediction function `predict_house_price()` is designed for automated testing:

```python
def predict_house_price(area, bedrooms, bathrooms, year_built, location_grade):
    """
    Returns predicted house price as a float.

    Parameters:
    - area: float (square feet)
    - bedrooms: int
    - bathrooms: int
    - year_built: int
    - location_grade: int (1-10)

    Returns:
    - float: predicted price
    """
```

This function can be imported and tested by automated grading systems.

---

## Conclusion

This project successfully demonstrates:
- Complete ML pipeline implementation
- Effective preprocessing and EDA
- High-accuracy regression modeling (R2 = 0.9971)
- Production-ready prediction function
- Database integration for data persistence

The model achieves excellent prediction accuracy with RMSE of approximately $10,000, making it suitable for practical real estate valuation applications.

---

## License

This project is developed for Educational Practice 2025-2026 at Astana IT University.

---

## References

1. Scikit-learn: Machine Learning in Python
2. pandas: Data structures and analysis tools
3. Seaborn: Statistical data visualization
4. Supabase: Open-source Firebase alternative

---

*BDA-2501 Team | Astana IT University | 2025-2026*
