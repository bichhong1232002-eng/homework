/* ====== CÀI ĐẶT CỦA GIÁO VIÊN ======
   1. Dán đường link Web App của Google Apps Script vào giữa hai dấu ngoặc kép bên dưới.
      (Xem hướng dẫn cài đặt.) Để trống "" nếu chưa cài: trang vẫn chạy, nhưng
      không gửi điểm về Google Sheets và dùng cài đặt chia sẻ trong file lessons/index.js.
   2. Đổi tên lớp / tên trang nếu muốn. */
window.SITE_CONFIG = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwWWa2q3_26Oh6OQFMsEPdPSbnpK57X5Ip49NnAY6VPmz_i7Q5zLsSWwaPR3vb5XdIO/exec",
  SITE_NAME: "Ms. Hong English",
  TEACHER_NAME: "Ms. Hong",
  /* Giọng đọc mặc định cho mọi bài: main = giọng chính (giọng nam), second = giọng thứ hai (giọng nữ).
     Máy nào không có giọng này sẽ tự dùng giọng nam/nữ gần giống nhất. */
  VOICES: { main: ["Andrew", "Brian", "Guy", "Christopher", "Ryan", "Google UK English Male", "Mark"], second: ["Ava", "Emma", "Jenny", "Aria", "Sonia", "Google US English", "Zira"] }
};
