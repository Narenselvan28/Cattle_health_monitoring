#include <WiFi.h>
#include <HTTPClient.h>

/**
 * ESP32 CATTLE MONITORING FIRMWARE
 * --------------------------------
 * Source: COW_003 (Kaveri)
 * Interval: 2.0 Seconds (Strict)
 */

// 1. NETWORK CREDENTIALS
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// 2. BACKEND API ENDPOINT
// Use your machine's local IP (e.g., 192.168.1.x) or Ngrok URL
const char* serverUrl = "http://YOUR_LOCAL_IP:5000/api/sensor/ingest";

// 3. HARDWARE PIN DEFINITIONS (Example)
const int TEMP_PIN = 34;
const int HEART_PIN = 35;
const int RUMINATION_PIN = 32;

void setup() {
  Serial.begin(115200);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n✅ Connected to WiFi");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    // 4. READ SENSORS (Simulated analog reads for this example)
    float bodyTemp = (analogRead(TEMP_PIN) / 4095.0) * 5.0 + 37.0; // 37-42 range
    int heartRate = random(60, 120); 
    int rumination = random(20, 60);
    float ax = random(-10, 10) / 10.0;
    float ay = random(-10, 10) / 10.0;
    float az = 9.8 + (random(-2, 2) / 10.0);

    // 5. CONSTRUCT JSON PAYLOAD
    String jsonPayload = "{";
    jsonPayload += "\"cattleId\":\"COW_003\",";
    jsonPayload += "\"bodyTemp\":" + String(bodyTemp) + ",";
    jsonPayload += "\"heartRate\":" + String(heartRate) + ",";
    jsonPayload += "\"spo2\":98,";
    jsonPayload += "\"rumination\":" + String(rumination) + ",";
    jsonPayload += "\"acc_x\":" + String(ax) + ",";
    jsonPayload += "\"acc_y\":" + String(ay) + ",";
    jsonPayload += "\"acc_z\":" + String(az);
    jsonPayload += "}";

    // 6. POST TO BACKEND
    int httpResponseCode = http.POST(jsonPayload);
    
    if (httpResponseCode > 0) {
      Serial.print("✅ Payload Sent. Response: ");
      Serial.println(httpResponseCode);
    } else {
      Serial.print("❌ Error sending POST: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  }

  // 7. STRICLY 2-SECOND DELAY
  delay(2000); 
}
