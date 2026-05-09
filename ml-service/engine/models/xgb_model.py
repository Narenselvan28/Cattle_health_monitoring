import xgboost as xgb
import os
import joblib

def train_xgb(X_train, y_train, model_name='xgb_status'):
    """
    High-Precision Tabular Classifier (XGBoost)
    """
    clf = xgb.XGBClassifier(
        n_estimators=100,
        max_depth=5,
        learning_rate=0.1,
        objective='multi:softmax',
        num_class=3, # Healthy, Warning, Critical
        random_state=42
    )
    clf.fit(X_train, y_train)
    return clf

def save_xgb(model, artifacts_path):
    os.makedirs(os.path.dirname(artifacts_path), exist_ok=True)
    joblib.dump(model, artifacts_path)
