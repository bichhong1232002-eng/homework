/* ====== DANH SÁCH TẤT CẢ BÀI HỌC ======
   Mỗi bài là một dòng { ... }. Tiêu đề viết dạng "Lesson <số>: <Tên bài>" (bài tập sẽ tự hiện "Homework Lesson …"). Thêm bài mới: sao chép một dòng, đổi id, tiêu đề, ảnh bìa,
   rồi tạo thư mục lessons/<id>/ có file data.js (xem lessons/_mau/data.js).

   shareLecture / shareHomework: chỉ dùng khi CHƯA kết nối Google Sheets.
   Khi đã kết nối, giáo viên bật/tắt chia sẻ ở trang teacher.html (hoặc tick ô trong Google Sheet). */
window.LESSONS = [
  {
    id: "18",
    title: "Lesson 18: Common Phrases",
    vi: "Mẫu câu thông dụng",
    level: "A1",
    color: "mint",
    covers: ["lessons/18/img/Do_housework.jpg", "lessons/18/img/Cook_dinner.jpg", "lessons/18/img/Hang_out.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "19",
    title: "Lesson 19: Clothes and Shopping",
    vi: "Quần áo và mua sắm",
    level: "A1+",
    color: "pink",
    covers: ["lessons/19/img/Dress.jpg", "lessons/19/img/Sneakers.jpg", "lessons/19/img/Jacket.jpg"],
    shareLecture: true,
    shareHomework: true
  }
];
