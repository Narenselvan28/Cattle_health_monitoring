import os
import pandas as pd
import joblib
from sklearn.ensemble import RandomForestClassifier, IsolationForest
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
import numpy as np

# 1. PATH CONFIGURATION
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, '../data_pipeline/outputs/cattle_dataset_real_100k.csv')
ARTIFACT_DIR = os.path.join(BASE_DIR, '../artifacts')
os.makedirs(ARTIFACT_DIR, exist_ok=True)

def apply_normalization(df):
    """
    Strict mapping to match backend normalization.service.js
    Formula logic:
    bodyTemp_pct = ((bodyTemp - 37) / 5) * 100
    heartRate_pct = ((heartRate - 40) / 100) * 100
    rumination_pct = (rumination / 70) * 100
    activity_pct = ((|acc_x| + |acc_y| + |acc_z|)/3) * 10 
    """
    df_norm = pd.DataFrame()
    
    # Body Temp
    df_norm['bodyTemp_pct'] = ((df['body_temperature'] - 37) / 5) * 100
    # Heart Rate
    df_norm['heartRate_pct'] = ((df['heart_rate'] - 40) / 100) * 100
    # Spo2 (Dataset constant 98 as proxy if missing)
    df_norm['spo2_pct'] = 98.0
    # Rumination
    df_norm['rumination_pct'] = (df['rumination_rate'] / 70) * 100
    # Activity (IMU average magnitude scaling)
    acc_sum = df['acceleration_x'].abs() + df['acceleration_y'].abs() + df['acceleration_z'].abs()
    df_norm['activity_pct'] = (acc_sum / 3) * 10
    
    # Clamping
    return df_norm.clip(0, 100)

def train_pipeline():
    print("🚀 [ML] Starting PRODUCTION Training Pipeline (Normalized Features)...")
    
    # 2. LOAD
    if not os.path.exists(DATA_PATH):
        print(f"❌ Error: Dataset not found at {DATA_PATH}")
        return
    
    df = pd.read_csv(DATA_PATH)
    print(f"📋 Loaded {len(df)} rows from dataset.")

    # 3. NORMALIZE
    X_norm = apply_normalization(df)
    
    # Add raw IMU for higher feature variance in some models
    imu_cols = ['acceleration_x', 'acceleration_y', 'acceleration_z', 'gyro_x', 'gyro_y', 'gyro_z']
    X_final = pd.concat([X_norm, df[imu_cols]], axis=1).fillna(0)
    
    features = list(X_final.columns)
    print(f"🧬 Selected Features: {features}")
    
    # 4. LABEL ENCODING
    le_status = LabelEncoder()
    le_disease = LabelEncoder()
    
    y_status = le_status.fit_transform(df['health_status'])
    y_disease = le_disease.fit_transform(df['disease_type'].fillna('none'))
    
    # 5. RANDOM FOREST (Status)
    X_train, X_test, y_train, y_test = train_test_split(X_final, y_status, test_size=0.2, random_state=42)
    rf_status = RandomForestClassifier(n_estimators=100, max_depth=10)
    rf_status.fit(X_train, y_train)
    print(f"✅ RF Status Accuracy: {rf_status.score(X_test, y_test):.4f}")
    
    # 6. RANDOM FOREST (Disease Type)
    rf_disease = RandomForestClassifier(n_estimators=100)
    rf_disease.fit(X_final, y_disease)
    
    # 7. ISOLATION FOREST (Anomaly)
    iso_forest = IsolationForest(contamination=0.05, random_state=42)
    iso_forest.fit(X_final)
    
    # 8. SAVE ARTIFACTS
    joblib.dump(rf_status, os.path.join(ARTIFACT_DIR, 'rf_status.pkl'))
    joblib.dump(rf_disease, os.path.join(ARTIFACT_DIR, 'rf_disease.pkl'))
    joblib.dump(iso_forest, os.path.join(ARTIFACT_DIR, 'iso_forest.pkl'))
    
    maps = {
        'status': dict(zip(le_status.classes_, range(len(le_status.classes_)))),
        'disease': dict(zip(le_disease.classes_, range(len(le_disease.classes_)))),
        'features': features
    }
    joblib.dump(maps, os.path.join(ARTIFACT_DIR, 'maps.pkl'))
    
    print(f"📦 [ML] All production artifacts saved to {ARTIFACT_DIR}")

if __name__ == "__main__":
    train_pipeline()
