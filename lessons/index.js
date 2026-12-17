/* ====== DANH SÁCH TẤT CẢ BÀI HỌC ======
   Mỗi bài là một dòng { ... }. Tiêu đề viết dạng "Lesson <số>: <Tên bài>" (bài tập sẽ tự hiện "Homework Lesson …"). Thêm bài mới: sao chép một dòng, đổi id, tiêu đề, ảnh bìa,
   rồi tạo thư mục lessons/<id>/ có file data.js (xem lessons/_mau/data.js).

   shareLecture / shareHomework: chỉ dùng khi CHƯA kết nối Google Sheets.
   Khi đã kết nối, giáo viên bật/tắt chia sẻ ở trang teacher.html (hoặc tick ô trong Google Sheet). */
window.LESSONS = [
  {
    id: "16",
    title: "Lesson 16: Appearance and Personality",
    vi: "Ngoại hình và tính cách",
    level: "A1",
    color: "lav",
    covers: ["lessons/16/img/Curly.jpg", "lessons/16/img/Friendly.jpg", "lessons/16/img/Muscular.jpg"],
    shareLecture: true,
    shareHomework: true
  },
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
  },
  {
    id: "20",
    title: "Lesson 20: Speaking Practice",
    vi: "Luyện nói: Mua sắm",
    level: "A1+",
    color: "peach",
    covers: ["lessons/20/img/Earrings.jpg", "lessons/20/img/Pineapple.jpg", "lessons/20/img/Sneakers.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "21",
    title: "Lesson 21: Sports and Exercise",
    vi: "Thể thao và tập luyện",
    level: "A1",
    color: "sky",
    covers: ["lessons/21/img/Badminton.jpg", "lessons/21/img/Cycling.jpg", "lessons/21/img/Yoga.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "22",
    title: "Lesson 22: Entertainment",
    vi: "Giải trí",
    level: "A1",
    color: "lav",
    covers: ["lessons/22/img/Sing_karaoke.jpg", "lessons/22/img/Attend_concert.jpg", "lessons/22/img/Have_picnic.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "23",
    title: "Lesson 23: Living Spaces",
    vi: "Không gian sống",
    level: "A1",
    color: "mint",
    covers: ["lessons/23/img/Balcony.jpg", "lessons/23/img/Lift.jpg", "lessons/23/img/Apartment.jpg"],
    shareLecture: true,
    shareHomework: true
  }
];
