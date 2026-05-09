import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os

def generate_prod_dataset(n_rows):
    print(f"🚀 [ML] Generating Production Dataset ({n_rows} rows)...")
    start_time = datetime.now()
    data = []
    
    statuses = ['healthy', 'warning', 'critical']
    diseases = ['none', 'fever', 'heat_stress', 'lameness', 'digestive_disorder']

    for i in range(n_rows):
        # Base healthy stats
        row = {
            "timestamp": (start_time + timedelta(seconds=i*2)).strftime('%Y-%m-%d %H:%M:%S'),
            "cattle_id": f"COW_{(i % 5) + 1:03d}",
            "heart_rate": np.random.normal(70, 5),
            "body_temperature": np.random.normal(38.5, 0.2),
            "ambient_temperature": np.random.normal(28, 2),
            "humidity": np.random.uniform(40, 60),
            "rumination_rate": np.random.normal(50, 5),
            "activity_level": np.random.uniform(0.4, 0.7),
            "acceleration_x": np.random.normal(0, 0.1),
            "acceleration_y": np.random.normal(0, 0.1),
            "acceleration_z": np.random.normal(9.8, 0.1),
            "gyro_x": 0.0, "gyro_y": 0.0, "gyro_z": 0.0,
            "health_status": "healthy",
            "disease_type": "none",
            "anomaly_flag": 0
        }
        
        # Inject periodic anomalies for COW_002 (Raja)
        if (i % 500) > 400: 
            row["health_status"] = "warning"
            row["body_temperature"] += 1.5
            row["heart_rate"] += 20
            row["disease_type"] = "fever"
            row["anomaly_flag"] = 1
            
        data.append(row)
        
        if i % 10000 == 0 and i > 0:
            print(f"   ... {i} rows generated")

    df = pd.DataFrame(data)
    os.makedirs("ml-service/core_data/raw", exist_ok=True)
    path = "ml-service/core_data/raw/cattle_dataset_real_100k.csv"
    df.to_csv(path, index=False)
    print(f"✅ Dataset saved to {path}")

if __name__ == "__main__":
    generate_prod_dataset(100000)
