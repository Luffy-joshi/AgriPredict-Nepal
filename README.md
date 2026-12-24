# 🌱 AgriPredict Nepal – Tomato Price Forecasting

AgriPredict Nepal is a Machine Learning project that predicts monthly tomato market prices in Nepal using historical market data and a Random Forest Regression model.

The project demonstrates an end-to-end Machine Learning workflow, from data preprocessing and exploratory data analysis to model development, API integration, and cloud deployment.

## 🚀 Live Demo

- **Frontend:** https://luffy-joshi.github.io/AgriPredict-Nepal/frontend/
- **Backend API:** https://agripredict-nepal.onrender.com/
- **API Documentation:** https://agripredict-nepal.onrender.com/docs

## 🎯 Project Objectives

- Analyze historical monthly tomato prices in Nepal.
- Explore trends and patterns in tomato market prices.
- Perform data preprocessing and feature engineering.
- Develop and evaluate a Machine Learning regression model.
- Build a REST API for model predictions.
- Deploy the application so users can access it online.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Analysis | Pandas, NumPy |
| Data Visualization | Matplotlib |
| Machine Learning | Scikit-learn |
| Model Serialization | Joblib |
| Backend | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| API Server | Uvicorn |
| Version Control | Git, GitHub |
| Backend Deployment | Render |
| Frontend Deployment | GitHub Pages |

## 📊 Dataset

The project uses historical monthly tomato market price data.

- Observation period: October 2023 – October 2026.
- Total observations after missing-month handling: 37.
- Target variable: Market Board Average (NPR/kg).
- February 2025 was missing and was filled using an explicitly labelled estimated proxy of NPR 22.67.

**Note:** The estimated value is not an independently verified market observation.

## 🔍 Exploratory Data Analysis

The following activities were performed:

- Dataset inspection and data type analysis.
- Missing-value identification and handling.
- Monthly price trend analysis.
- Statistical summary and distribution analysis.
- Outlier identification using the IQR method.
- Analysis of monthly price changes.

## ⚙️ Feature Engineering

The following features were developed:

- `Lag_1`: Previous month's tomato price.
- `Lag_2`: Price from two months earlier.
- `Lag_3`: Price from three months earlier.
- `Rolling_Mean_3`: Three-month rolling average.
- `Rolling_Mean_6`: Six-month rolling average.
- `Month_Number`: Numerical representation of the month.
- `Year`: Year information.

Additional exploratory features included price change percentage, month gap, and data status.

After feature engineering and removing rows with unavailable lag and rolling values, the model-ready dataset contained 31 observations.

## 🤖 Model Development

A Random Forest Regressor was selected for the forecasting task.

The final model configuration:

```python
RandomForestRegressor(
    max_depth=3,
    min_samples_leaf=2,
    n_estimators=200,
    random_state=42
)
```

The final model used two selected features:

- `Month_Number`
- `Lag_1`

The dataset was divided chronologically:

| Dataset | Observations |
|---|---:|
| Training | 24 |
| Testing | 7 |

A chronological split was used to preserve the time order of observations.

## 📈 Model Evaluation

The final model's test-set performance:

| Metric | Result |
|---|---:|
| Mean Absolute Error (MAE) | 11.68 |
| Root Mean Squared Error (RMSE) | 12.79 |

The model was also compared with a naive previous-month-price baseline using time-series cross-validation.

The limited dataset size means these results should be treated as preliminary rather than evidence of reliable real-world forecasting performance.

## 🏗️ Project Architecture

```text
AgriPredict-Nepal/
│
├── api/
│   └── main.py
│
├── data/
│   └── kalimati-tomato-small-local--monthly.csv
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── models/
│   └── tomato_price_rf.joblib
│
├── notebooks/
│
├── requirements.txt
├── .gitignore
└── README.md
```

## 🔄 Application Workflow

1. The user selects a month and enters the previous month's tomato price.
2. JavaScript sends the input to the FastAPI backend.
3. FastAPI validates the input.
4. The saved Random Forest model generates a prediction.
5. The API returns the predicted tomato price.
6. The frontend displays the result in NPR/kg.

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Luffy-joshi/AgriPredict-Nepal.git

cd AgriPredict-Nepal
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on macOS/Linux:

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the backend

From the project root:

```bash
python -m uvicorn api.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Start the frontend

Open the project in VS Code and use the Live Server extension to run:

```text
frontend/index.html
```

The frontend will communicate with the local FastAPI backend when its API URL is configured for local development.

## 🌐 Deployment

The application is deployed using:

- **GitHub Pages:** Hosts the frontend.
- **Render:** Hosts the FastAPI backend and saved Machine Learning model.

GitHub is used for version control and source-code management.

## ⚠️ Limitations

- The dataset contains only 37 monthly observations.
- One missing monthly observation was filled using an estimated proxy.
- The test set contains only seven observations.
- Tomato prices are influenced by many external factors that are not included in the current model.
- Predictions should not be considered guaranteed future market prices.

## 🔮 Future Improvements

- Collect more historical tomato price data.
- Include additional agricultural and market-related features.
- Improve forecasting through further model evaluation.
- Automate monthly data collection.
- Monitor model performance as new observations become available.
- Improve prediction reliability through additional validation.

## 👨‍💻 Author

**Luffy Joshi**

GitHub: https://github.com/Luffy-joshi

---

*AgriPredict Nepal – An end-to-end Machine Learning project for tomato price forecasting in Nepal.*