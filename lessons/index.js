/* ====== DANH SÁCH TẤT CẢ BÀI HỌC ======
   Mỗi bài là một dòng { ... }. Tiêu đề viết dạng "Lesson <số>: <Tên bài>" (bài tập sẽ tự hiện "Homework Lesson …"). Thêm bài mới: sao chép một dòng, đổi id, tiêu đề, ảnh bìa,
   rồi tạo thư mục lessons/<id>/ có file data.js (xem lessons/_mau/data.js).

   shareLecture / shareHomework: chỉ dùng khi CHƯA kết nối Google Sheets.
   Khi đã kết nối, giáo viên bật/tắt chia sẻ ở trang teacher.html (hoặc tick ô trong Google Sheet). */
window.LESSONS = [
  {
    id: "1",
    title: "Lesson 1: Vowels",
    vi: "Nguyên âm",
    level: "A1",
    color: "pink",
    covers: ["lessons/1/img/v01.jpg", "lessons/1/img/v08.jpg", "lessons/1/img/v18.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "2",
    title: "Lesson 2: Consonants",
    vi: "Phụ âm",
    level: "A1",
    color: "sky",
    covers: ["lessons/2/img/c01.jpg", "lessons/2/img/c15.jpg", "lessons/2/img/c22.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "3",
    title: "Lesson 3: Pronunciation Rules",
    vi: "Quy tắc phát âm",
    level: "A1",
    color: "mint",
    covers: ["lessons/3/img/Table.jpg", "lessons/3/img/Hotel.jpg", "lessons/3/img/Teacher.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "4",
    title: "Lesson 4: Personal Information",
    vi: "Thông tin cá nhân",
    level: "A1",
    color: "sky",
    covers: ["lessons/4/img/Flag_Vietnam.jpg", "lessons/4/img/Full_name.jpg", "lessons/4/img/Phone_number.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "5",
    title: "Lesson 5: Numbers, Dates and Time",
    vi: "Số đếm, ngày tháng và thời gian",
    level: "A1",
    color: "lav",
    covers: ["lessons/5/img/calendar_14.png", "lessons/5/img/alarm_clock.png", "lessons/5/img/digital_clock.png"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "6",
    title: "Lesson 6: Family members",
    vi: "Các thành viên trong gia đình",
    level: "A1",
    color: "pink",
    covers: ["lessons/6/img/Mother.jpg", "lessons/6/img/Grandfather.jpg", "lessons/6/img/Cousin.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "7",
    title: "Lesson 7: Small Things",
    vi: "Những món đồ nhỏ",
    level: "A1",
    color: "pink",
    covers: ["lessons/7/img/Mobile_phone.jpg", "lessons/7/img/Wallet.jpg", "lessons/7/img/Umbrella.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "8",
    title: "Lesson 8: My home",
    vi: "Ngôi nhà của tôi",
    level: "A1",
    color: "mint",
    covers: ["lessons/8/img/cover1.jpg", "lessons/8/img/cover2.jpg", "lessons/8/img/cover3.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "9",
    title: "Lesson 9: Jobs",
    vi: "Nghề nghiệp",
    level: "A1",
    color: "mint",
    covers: ["lessons/9/img/Nurse.jpg", "lessons/9/img/Pilot.jpg", "lessons/9/img/Firefighter.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "10",
    title: "Lesson 10: A typical day",
    vi: "Một ngày thường nhật",
    level: "A1",
    color: "peach",
    covers: ["lessons/10/img/Wake_up.jpg", "lessons/10/img/Cook_dinner.jpg", "lessons/10/img/Go_to_bed.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "11",
    title: "Lesson 11: Common Adjectives",
    vi: "Tính từ thông dụng",
    level: "A1",
    color: "sky",
    covers: ["lessons/11/img/Stunning.jpg", "lessons/11/img/Expensive.jpg", "lessons/11/img/Crowded.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "12",
    title: "Lesson 12: Food and Drink",
    vi: "Đồ ăn và thức uống",
    level: "A1",
    color: "peach",
    covers: ["lessons/12/img/Pizza.jpg", "lessons/12/img/Smoothie.jpg", "lessons/12/img/Fried_chicken.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "13",
    title: "Lesson 13: Emotions",
    vi: "Cảm xúc",
    level: "A1",
    color: "pink",
    covers: ["lessons/13/img/Excited.jpg", "lessons/13/img/Angry.jpg", "lessons/13/img/Happy.jpg"],
    shareLecture: true,
    shareHomework: true
  },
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
    id: "17",
    title: "Lesson 17: Seasons and Weather",
    vi: "Các mùa và thời tiết",
    level: "A1",
    color: "lemon",
    covers: ["lessons/17/img/Sunny.jpg", "lessons/17/img/Rainy.jpg", "lessons/17/img/Snowy.jpg"],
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
  },
  {
    id: "24",
    title: "Lesson 24: Places",
    vi: "Địa điểm",
    level: "A1",
    color: "sky",
    covers: ["lessons/24/img/Bakery.jpg", "lessons/24/img/Coffee_shop.jpg", "lessons/24/img/Bus_stop.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "25",
    title: "Lesson 25: Past events",
    vi: "Các sự kiện trong quá khứ",
    level: "A1",
    color: "peach",
    covers: ["lessons/25/img/Back_to_the_past.jpg", "lessons/25/img/Then_and_now.jpg", "lessons/25/img/Was_and_were.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "26",
    title: "Lesson 26: Past events 2",
    vi: "Các sự kiện trong quá khứ 2",
    level: "A1",
    color: "lemon",
    covers: ["lessons/26/img/Eat.jpg", "lessons/26/img/Drink.jpg", "lessons/26/img/Win.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "27",
    title: "Lesson 27: My last weekend",
    vi: "Cuối tuần vừa rồi",
    level: "A1",
    color: "mint",
    covers: ["lessons/27/img/Eat.jpg", "lessons/27/img/Drive.jpg", "lessons/27/img/Write.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "28",
    title: "Lesson 28: Listening Practice",
    vi: "Luyện nghe",
    level: "A1",
    color: "sky",
    covers: ["lessons/28/img/t10_q3.jpg", "lessons/28/img/t10_q2.jpg", "lessons/28/img/t22_q1.jpg"],
    shareLecture: true,
    shareHomework: true
  },
  {
    id: "29",
    title: "Lesson 29: Revision",
    vi: "Ôn tập",
    level: "A1",
    color: "peach",
    covers: ["lessons/29/img/gallery.jpg", "lessons/29/img/cafe.jpg", "lessons/29/img/neighborhood.jpg"],
    shareLecture: true,
    shareHomework: true
  }];

