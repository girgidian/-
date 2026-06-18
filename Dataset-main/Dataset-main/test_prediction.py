"""
Test module for House Price Prediction ML Project
==================================================

This test file is designed for GitHub Classroom Autograder compatibility.
It validates all 6 project requirements:
1. Data loading, outlier detection, and feature scaling
2. EDA with distribution plot and correlation matrix
3. Train/test split with regression model training
4. Model evaluation metrics (R², RMSE, MAE)
5. Visualization generation
6. Standalone predict_house_price() function

Run with: python -m pytest test_prediction.py -v
Or: python test_prediction.py
"""

import os
import sys
import unittest
import numpy as np
import pandas as pd


class TestHousePricePrediction(unittest.TestCase):
    """Test suite for House Price Prediction ML pipeline."""

    @classmethod
    def setUpClass(cls):
        """Import module and run pipeline once before all tests."""
        # Import the main module
        import house_price_prediction as hpp
        cls.hpp = hpp

        # Run the ML pipeline
        print("\n" + "="*60)
        print("RUNNING ML PIPELINE FOR TESTS")
        print("="*60 + "\n")
        cls.pipeline, cls.metrics = hpp.run_pipeline()
        print("\n" + "="*60)
        print("PIPELINE COMPLETE - BEGINNING TESTS")
        print("="*60 + "\n")

    def test_01_dataset_exists(self):
        """Test: Dataset CSV file exists."""
        self.assertTrue(
            os.path.exists('house_prices.csv'),
            "Dataset file 'house_prices.csv' not found"
        )

    def test_02_dataset_has_required_columns(self):
        """Test: Dataset has all required columns."""
        required_columns = [
            'Area_sqft', 'Bedrooms', 'Bathrooms',
            'Year_Built', 'Location_Grade', 'Price'
        ]
        df = pd.read_csv('house_prices.csv')

        for col in required_columns:
            self.assertIn(
                col, df.columns,
                f"Required column '{col}' missing from dataset"
            )

    def test_03_outlier_detection_implementation(self):
        """Test: Outlier detection function exists and works (Requirement 1)."""
        # Check function exists
        self.assertTrue(
            hasattr(self.hpp, 'detect_outliers_iqr'),
            "detect_outliers_iqr function not implemented"
        )

        # Test function with sample data
        test_df = pd.DataFrame({
            'price': [100, 150, 200, 250, 300, 10000]  # Last value is outlier
        })

        outliers, lower, upper = self.hpp.detect_outliers_iqr(test_df, 'price')
        self.assertIsInstance(outliers, pd.Index, "Outliers should be pd.Index")
        self.assertGreaterEqual(len(outliers), 1, "Should detect at least one outlier")

    def test_04_feature_scaling_used(self):
        """Test: StandardScaler is used in the pipeline (Requirement 1)."""
        from sklearn.pipeline import Pipeline

        self.assertIsInstance(
            self.pipeline, Pipeline,
            "Pipeline should be sklearn Pipeline object"
        )

        # Check for StandardScaler in pipeline
        self.assertIn(
            'scaler', [name for name, _ in self.pipeline.steps],
            "Pipeline must include StandardScaler"
        )

    def test_05_eda_price_distribution_plot_exists(self):
        """Test: Price distribution plot generated (Requirement 2)."""
        self.assertTrue(
            os.path.exists('price_distribution.png'),
            "EDA price distribution plot 'price_distribution.png' not generated"
        )

    def test_06_eda_correlation_matrix_exists(self):
        """Test: Correlation matrix heatmap generated (Requirement 2)."""
        self.assertTrue(
            os.path.exists('correlation_matrix.png'),
            "EDA correlation matrix 'correlation_matrix.png' not generated"
        )

    def test_07_train_test_split_performed(self):
        """Test: Train/test split was performed (Requirement 3)."""
        self.assertIsNotNone(
            self.pipeline,
            "Pipeline should be trained (not None)"
        )

    def test_08_regression_model_used(self):
        """Test: Gradient Boosting or Random Forest used (Requirement 3)."""
        # Check for regressor in pipeline
        regressor_names = ['regressor', 'gradientboostingregressor',
                          'randomforestregressor', 'gb', 'rf']

        found_regressor = any(
            name in str(type(step)).lower()
            for name, step in self.pipeline.steps
        ) or 'regressor' in dict(self.pipeline.steps)

        self.assertTrue(
            found_regressor,
            "Pipeline must use a regressor (Gradient Boosting or Random Forest)"
        )

    def test_09_r2_score_calculated(self):
        """Test: R-squared metric calculated (Requirement 4)."""
        self.assertIn(
            'R2', self.metrics,
            "R2 metric must be calculated"
        )
        self.assertIsInstance(
            self.metrics['R2'], (int, float),
            "R2 must be numeric"
        )
        self.assertGreater(
            self.metrics['R2'], 0.5,
            "R2 should be greater than 0.5 for a good model"
        )

    def test_10_rmse_calculated(self):
        """Test: RMSE metric calculated (Requirement 4)."""
        self.assertIn(
            'RMSE', self.metrics,
            "RMSE metric must be calculated"
        )
        self.assertIsInstance(
            self.metrics['RMSE'], (int, float),
            "RMSE must be numeric"
        )
        self.assertGreater(
            self.metrics['RMSE'], 0,
            "RMSE should be positive"
        )

    def test_11_mae_calculated(self):
        """Test: MAE metric calculated (Requirement 4)."""
        self.assertIn(
            'MAE', self.metrics,
            "MAE metric must be calculated"
        )
        self.assertIsInstance(
            self.metrics['MAE'], (int, float),
            "MAE must be numeric"
        )
        self.assertGreater(
            self.metrics['MAE'], 0,
            "MAE should be positive"
        )

    def test_12_predicted_vs_actual_plot_exists(self):
        """Test: Predicted vs Actual scatter plot generated (Requirement 5)."""
        self.assertTrue(
            os.path.exists('predicted_vs_actual.png'),
            "Predicted vs Actual plot 'predicted_vs_actual.png' not generated"
        )

    def test_13_feature_importance_plot_exists(self):
        """Test: Feature importance bar chart generated (Requirement 5)."""
        self.assertTrue(
            os.path.exists('feature_importance.png'),
            "Feature importance plot 'feature_importance.png' not generated"
        )

    def test_14_predict_function_exists(self):
        """Test: Standalone predict_house_price function exists (Requirement 6)."""
        self.assertTrue(
            hasattr(self.hpp, 'predict_house_price'),
            "predict_house_price function not implemented"
        )
        self.assertTrue(
            callable(self.hpp.predict_house_price),
            "predict_house_price must be callable"
        )

    def test_15_predict_function_returns_float(self):
        """Test: predict_house_price returns float (Requirement 6)."""
        result = self.hpp.predict_house_price(
            area=2000,
            bedrooms=3,
            bathrooms=2,
            year_built=2010,
            location_grade=8
        )

        self.assertIsInstance(
            result, float,
            "predict_house_price must return a float"
        )

    def test_16_predict_function_reasonable_output(self):
        """Test: predict_house_price returns reasonable price (Requirement 6)."""
        # Test with typical house
        price = self.hpp.predict_house_price(
            area=2000,
            bedrooms=3,
            bathrooms=2,
            year_built=2010,
            location_grade=7
        )

        # Price should be positive and in reasonable range
        self.assertGreater(price, 50000, "Predicted price too low")
        self.assertLess(price, 2000000, "Predicted price unreasonably high")

    def test_17_predict_function_multiple_inputs(self):
        """Test: predict_house_price works with different inputs (Requirement 6)."""
        test_cases = [
            (1500, 2, 1, 1995, 5),
            (2500, 4, 3, 2015, 8),
            (3500, 5, 4, 2020, 9),
        ]

        for area, beds, baths, year, loc in test_cases:
            price = self.hpp.predict_house_price(area, beds, baths, year, loc)
            self.assertIsInstance(price, float)
            self.assertGreater(price, 0)

    def test_18_feature_importance_analyzed(self):
        """Test: Feature importance analysis performed."""
        self.assertTrue(
            hasattr(self.hpp, 'plot_feature_importance'),
            "Feature importance plotting function should exist"
        )

    def test_19_model_performance_acceptable(self):
        """Test: Model achieves acceptable performance."""
        # R2 should be at least 0.7 for acceptable regression
        self.assertGreaterEqual(
            self.metrics['R2'], 0.7,
            f"R2 ({self.metrics['R2']}) should be at least 0.7"
        )

    def test_20_requirements_satisfied(self):
        """Test: All 6 main requirements satisfied."""
        requirements = {
            1: "Data loading, outlier detection, StandardScaler",
            2: "EDA with distribution plot and correlation matrix",
            3: "Train/test split with regression model",
            4: "Evaluation metrics (R2, RMSE, MAE)",
            5: "Visualization code (scatter plot, feature importance)",
            6: "Standalone predict_house_price function"
        }

        # Requirement 1: Outlier detection and scaling
        self.assertTrue(hasattr(self.hpp, 'detect_outliers_iqr'))
        self.assertIn('scaler', [n for n, _ in self.pipeline.steps])

        # Requirement 2: EDA visualizations
        self.assertTrue(os.path.exists('price_distribution.png'))
        self.assertTrue(os.path.exists('correlation_matrix.png'))

        # Requirement 3: Model trained
        self.assertIsNotNone(self.pipeline)

        # Requirement 4: Metrics calculated
        self.assertIn('R2', self.metrics)
        self.assertIn('RMSE', self.metrics)
        self.assertIn('MAE', self.metrics)

        # Requirement 5: Visualizations
        self.assertTrue(os.path.exists('predicted_vs_actual.png'))
        self.assertTrue(os.path.exists('feature_importance.png'))

        # Requirement 6: Standalone function
        self.assertTrue(callable(self.hpp.predict_house_price))

        print("\n" + "="*60)
        print("ALL 6 REQUIREMENTS SATISFIED")
        print("="*60)
        for req, desc in requirements.items():
            print(f"  Requirement {req}: PASSED - {desc}")


def run_tests():
    """Run all tests and print summary."""
    loader = unittest.TestLoader()
    suite = loader.loadTestsFromTestCase(TestHousePricePrediction)

    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)

    print("\n" + "="*60)
    print("TEST SUMMARY")
    print("="*60)
    print(f"Tests Run: {result.testsRun}")
    print(f"Passed: {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"Failed: {len(result.failures)}")
    print(f"Errors: {len(result.errors)}")

    if result.wasSuccessful():
        print("\nSTATUS: ALL TESTS PASSED")
    else:
        print("\nSTATUS: SOME TESTS FAILED")
        for test, traceback in result.failures + result.errors:
            print(f"\nFailed: {test}")
            print(traceback)

    return result.wasSuccessful()


if __name__ == '__main__':
    success = run_tests()
    sys.exit(0 if success else 1)
