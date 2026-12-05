// Cấu hình tập trung (Mục 18) — Điền dữ liệu thật trước khi đưa lên production.
// Tuyệt đối không đưa secret/token vào mã nguồn client.

window.MELODY_CONFIG = {
  DOMAIN: "[DOMAIN]",
  FACEBOOK_URL: "[FACEBOOK_URL]",
  ADDRESS: "[ADDRESS — Cần xác nhận địa chỉ chính xác]",
  ADDRESS_EN: "[ADDRESS — Verified location to be confirmed]",
  GOOGLE_MAPS_URL: "[GOOGLE_MAPS_URL]",
  HOTLINE_DISPLAY: "0933 991 990",
  HOTLINE_TEL: "0933991990",
  ZALO_URL: "https://zalo.me/0933991990",
  EMAIL: "[EMAIL]",
  FORM_DESTINATION: "", // Endpoint nhận form (Formspree / Webhook / Apps Script / API)
  GA4_ID: "", // Ví dụ: "G-XXXXXXXXXX"
  META_PIXEL_ID: "", // Ví dụ: "1234567890"
  DEBUG_TRACKING: true
};
