const translations = {
  en: {
    dashboard: "Command Center",
    healthy: "Healthy",
    warning: "Needs Check",
    critical: "Danger",
    problem_fever: "Body heat increasing",
    problem_low_activity: "Moving less",
    reason_fever_rumination: "High temperature + low eating",
    reason_resting: "Unusually low movement detected",
    action_call_vet: "Call doctor immediately",
    action_check_cow: "Check food and water",
    refresh: "Refresh",
    alerts_title: "Recent Alerts",
    settings: "Settings",
    language_select: "Select Language",
    anomaly_detected: "⚠️ Unusual behavior detected",
    pattern_deviation: "⚠️ Pattern deviation detected",
    condition_worsening: "⚠️ Condition worsening",
    high_confidence: "Prediction Confidence: High",
    low_confidence: "Prediction Confidence: Low",
    ai_insight_toggle: "Show AI Details",
    ai_insight_hide: "Hide AI Details",
    unknown_anomaly: "Unknown Anomaly Detected",
    developing_issue: "Developing Health Issue",
    worsening_trend: "Gradually Worsening Trend",
    rapid_deterioration: "Rapid Deterioration"
  },
  ta: {
    dashboard: "கட்டுப்பாட்டு மையம்",
    healthy: "நலம்",
    warning: "கவனம் தேவை",
    critical: "அபாயம்",
    problem_fever: "உடல் வெப்பம் அதிகம்",
    problem_low_activity: "அசைவு குறைந்துள்ளது",
    reason_fever_rumination: "அதிக வெப்பம் + சாப்பிடுவது குறைவு",
    reason_resting: "வழக்கத்திற்கு மாறாக அசைவு குறைவு",
    action_call_vet: "உடனே மருத்துவரை அழைக்கவும்",
    action_check_cow: "உணவு மற்றும் தண்ணீரை சரிபார்க்கவும்",
    refresh: "புதுப்பி",
    alerts_title: "எச்சரிக்கைகள்",
    settings: "அமைப்புகள்",
    language_select: "மொழியைத் தேர்ந்தெடுக்கவும்"
  },
  hi: {
    dashboard: "कमांड सेंटर",
    healthy: "स्वस्थ",
    warning: "जांच आवश्यक",
    critical: "खतरा",
    problem_fever: "शरीर का तापमान अधिक है",
    problem_low_activity: "कम चल रहा है",
    reason_fever_rumination: "उच्च तापमान + कम खाना",
    reason_resting: "कम गतिविधि",
    action_call_vet: "तुरंत डॉक्टर को बुलाएं",
    action_check_cow: "खाना और पानी जांचें",
    refresh: "रीफ्रेश करें",
    alerts_title: "सूचनाएं",
    settings: "सेटिंग्स",
    language_select: "भाषा चुनें"
  }
};

export const t = (key, lang = 'en') => {
  return translations[lang]?.[key] || translations['en'][key] || key;
};

export default translations;
