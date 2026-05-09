import pandas as pd
import time
import requests
import os
import json

# Points to ml-service/core_data/raw/cattle_dataset_real_100k.csv
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATASET_PATH = os.path.join(BASE_DIR, "core_data/raw/cattle_dataset_real_100k.csv")
API_URL = "http://localhost:5000/api/sensor/" 
SAMPLING_INTERVAL = 2 # Strictly 2 seconds

def load_and_split_data():
    if not os.path.exists(DATASET_PATH):
        print(f"❌ Error: Dataset not found at {DATASET_PATH}")
        return None, None
    
    print(f"📋 Loading dataset: {DATASET_PATH}...")
    df = pd.read_csv(DATASET_PATH)
    
    # COW_001 -> Status Healthy (Lakshmi)
    cow1_data = df[df['health_status'] == 'healthy'].copy().reset_index(drop=True)
    
    # COW_002 -> Raja (Fever Progression)
    # We pick a sequence that contains health transitions if possible, 
    # or we stitch Healthy + Warning + Critical rows sequentially.
    healthy_slice = df[df['health_status'] == 'healthy'].head(50)
    warning_slice = df[df['health_status'] == 'warning'].head(50)
    critical_slice = df[df['health_status'] == 'critical'].head(100)
    
    cow2_data = pd.concat([healthy_slice, warning_slice, critical_slice]).reset_index(drop=True)
    
    print(f"✅ Loaded: COW_001 (Lakshmi - {len(cow1_data)} rows) | COW_002 (Raja Progression - {len(cow2_data)} rows)")
    return cow1_data, cow2_data

def format_payload(row, cattle_id):
    # Mapping dataset columns to backend payload
    return {
        "cattleId": cattle_id,
        "bodyTemp": float(row['body_temperature']),
        "ambientTemp": float(row['ambient_temperature']),
        "humidity": float(row['humidity']),
        "heartRate": float(row['heart_rate']),
        "spo2": 98.0, # Defaulting spo2 as it's often stable unless specified
        "rumination": float(row['rumination_rate']),
        "acc_x": float(row['acceleration_x']),
        "acc_y": float(row['acceleration_y']),
        "acc_z": float(row['acceleration_z']),
        "gyro_x": float(row['gyro_x']),
        "gyro_y": float(row['gyro_y']),
        "gyro_z": float(row['gyro_z'])
    }

def main():
    cow1_df, cow2_df = load_and_split_data()
    if cow1_df is None: return

    idx1 = 0
    idx2 = 0
    
    print("\n🚀 [SIMULATOR] Starting 2s Strictly Dataset-Driven Stream...")
    print("----------------------------------------------------------")

    try:
        while True:
            t_start = time.time()
            
            # Fetch Rows
            row1 = cow1_df.iloc[idx1 % len(cow1_df)]
            row2 = cow2_df.iloc[idx2 % len(cow2_df)]
            
            # Prepare Payloads
            p1 = format_payload(row1, "COW_001")
            p2 = format_payload(row2, "COW_002")
            
            # Send to Backend
            try:
                r1 = requests.post(API_URL, json=p1, timeout=1)
                r2 = requests.post(API_URL, json=p2, timeout=1)
                
                # Console Output
                print(f"[COW_001] Temp={p1['bodyTemp']:.1f} HR={p1['heartRate']:.0f} Rum={p1['rumination']:.1f} -> {'HEALTHY' if r1.status_code == 200 else 'ERR'}")
                print(f"[COW_002] Temp={p2['bodyTemp']:.1f} HR={p2['heartRate']:.0f} Rum={p2['rumination']:.1f} -> {'FEVER/WARNING' if r2.status_code == 200 else 'ERR'}")
                print("-" * 30)
            except Exception as e:
                print(f"❌ Connection Error: {e}")

            # Increment Indices
            idx1 += 1
            idx2 += 1
            
            # Strict 2s control
            elapsed = time.time() - t_start
            wait_time = max(0, SAMPLING_INTERVAL - elapsed)
            time.sleep(wait_time)
            
    except KeyboardInterrupt:
        print("\n🛑 Simulator Stopped.")

if __name__ == "__main__":
    main()
