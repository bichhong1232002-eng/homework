/* ====== MẪU ĐỂ TẠO BÀI MỚI ======
   Cách dùng:
   1. Sao chép cả thư mục _mau, đổi tên thành mã bài mới (ví dụ: 20).
   2. Đổi "_mau" ở dòng cuối file thành mã bài mới (ví dụ: "20").
   3. Bỏ ảnh vào thư mục img/ (đặt tên không dấu, ví dụ: Coffee.jpg).
   4. Sửa từ vựng, bài giảng, câu hỏi bên dưới. Giữ nguyên dấu ngoặc và dấu phẩy.
      Đề bài viết bằng tiếng Anh; phần giải nghĩa tiếng Việt đặt trong tvi / subvi / dvi / qvi.
   5. Thêm một dòng cho bài mới trong lessons/index.js.
   Mẹo: mỗi câu hỏi cần một id KHÔNG trùng nhau trong cùng bài. */
(function(){
const VOCAB = [
  {w:"Coffee", ipa:"/ˈkɒf.i/", vi:"cà phê", ex:"I'd like a coffee, please.", img:"Coffee"},
  {w:"Tea", ipa:"/tiː/", vi:"trà", ex:"Do you prefer tea or coffee?", img:"Tea"}
];

const LECTURE = [
  {type:"vocab", c:"pink", title:"Vocabulary", words:["Coffee","Tea"]},
  {type:"dialogs", c:"sky", title:"Structures", groups:[
    {title:"Ordering a drink", lines:[["A","What would you like?"],["B","I'd like a coffee, please."]]}
  ]},
  {type:"grammar", c:"lav", title:"Grammar", items:[
    {rule:"I'd like + N", ex:["I'd like a tea, please."], note:"I'd like lịch sự hơn I want."}
  ]}
];

const PARTS = [
  {id:"p1", c:"pink", n:"1", t:"Vocabulary", tvi:"Từ vựng", short:"Vocabulary", blocks:[
    {sub:"1A · Flashcards", subvi:"Thẻ từ vựng", d:"Tap a card to see the meaning.", dvi:"Bấm vào thẻ để lật.", flash:true},
    {sub:"1B · Look and choose", subvi:"Nhìn hình, chọn từ", items:[
      {t:"mcq", id:"1b1", img:"Coffee", q:"What's this?", o:["Tea","Coffee","Juice"], a:1, e:"Coffee = cà phê."}
    ]},
    {sub:"1C · Spelling", subvi:"Sắp xếp chữ cái", items:[
      {t:"scramble", id:"1c1", word:"coffee", img:"Coffee"}
    ]}
  ]},
  {id:"p2", c:"sky", n:"2", t:"Structures", tvi:"Mẫu câu", short:"Structures", blocks:[
    {sub:"Fill in the gap", subvi:"Điền từ", items:[
      {t:"type", id:"2a", q:"I'd ____ a coffee, please.", ans:["like"], hint:"Muốn (lịch sự)", e:"I'd like…"}
    ]},
    {sub:"Word order", subvi:"Sắp xếp câu", items:[
      {t:"order", id:"2b", w:["like","I'd","tea,","a","please."], ans:"I'd like a tea, please.", e:"I'd like + N."}
    ]}
  ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["_mau"] = { id:"_mau", title:"Bài mẫu", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
