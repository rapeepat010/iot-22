// config.js - การตั้งค่า Blynk API
const BLYNK_CONFIG = {
    BASE_URL: "https://sgp1.blynk.cloud/external/api",
    TOKEN: "i6vEuaJtjc4oQSggQ0uDtg1uijvrz0Pq",
    
    // Virtual Pins
    PINS: {
        USER: "V7",
        PASS: "V9",
        LED1: "V3",      // สถานะเปิด-ปิด LED1
        LED2: "V0",      // สถานะเปิด-ปิด ปั๊มน้ำ
        TEMP: "V1",      // อุณหภูมิ
        HUMIDITY: "V2"   // ความชื้น
    },

    // เวลาหมดอายุของ Session (มิลลิวินาที) เช่น 30 นาที
    SESSION_TIMEOUT_MS: 30 * 60 * 1000 
};

// ฟังก์ชันช่วยสร้าง URL สำหรับดึงข้อมูล
function getApiUrl(pin) {
    return `${BLYNK_CONFIG.BASE_URL}/get?token=${BLYNK_CONFIG.TOKEN}&${pin}`;
}
