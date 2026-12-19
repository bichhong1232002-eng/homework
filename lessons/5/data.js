/* ====== DỮ LIỆU BÀI 5 · NUMBERS, DATES AND TIME ======
   Nội dung slide: số đếm / số thứ tự, thứ – ngày – tháng, cách đọc năm, giờ (past/to/half/quarter), in/on/at.
   Bài tập của cô (PDF Homework Lesson 5): I. Match giờ · II. Viết ngày bằng chữ · III. Trả lời & ghi âm · IV. Nhìn tranh viết từ.
   Cô yêu cầu: phần Speaking là phần số 5; dùng sticker (đồng hồ, lịch…) làm đồ họa. */
(function(){

/* alt("{He is|He's} tall") → tất cả các cách viết được chấp nhận */
function alt(){
  const out = [];
  [].slice.call(arguments).forEach(function(t){
    let list = [t];
    while (list.some(function(s){ return s.indexOf("{") >= 0; })) {
      list = [].concat.apply([], list.map(function(s){
        const m = s.match(/\{([^{}]*)\}/); if (!m) return [s];
        return m[1].split("|").map(function(o){ return (s.slice(0, m.index) + o + s.slice(m.index + m[0].length)).replace(/\s+/g, " ").trim(); });
      }));
    }
    list.forEach(function(s){ if (out.indexOf(s) < 0) out.push(s); });
  });
  return out;
}

/* Riêng bài 5: nút nhỏ gọn + sticker trên thẻ từ và trong bài (chỉ áp dụng khi mở bài 5) */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=5(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-5")) return;
  const st = document.createElement("style"); st.id = "theme-5";
  st.textContent =
    ".face img{object-fit:contain;background:#fffbfe}" +
    ".face .cap b{font-size:19px}" +
    /* Bài Writing nổi bật (áp dụng cho mọi lesson từ nay) */
    "#p9 .pbody>.sub:has(+.q:nth-last-child(2)){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:14px 16px}" +
    "#p9 .pbody>.sub:has(+.q:nth-last-child(2)) h3{font-size:24px;color:#a1174a}" +
    "#p9 .pbody>.sub:has(+.q:nth-last-child(2)) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    "#p9 .pbody>.q:nth-last-child(2){border:3px solid #ff8fab;border-radius:18px;background:#fff8fb;box-shadow:0 6px 18px rgba(255,120,150,.25);padding:16px;margin-top:10px}" +
    "#p9 .pbody>.q:nth-last-child(2) .qtext{font-size:20px}#p9 .pbody>.q:nth-last-child(2) textarea{min-height:200px;font-size:17px}" +
    ".reading:has(img[alt^=sticker]){display:flex;justify-content:center;align-items:center;gap:18px;flex-wrap:wrap;margin:6px 0}" +
    ".reading img[alt^=sticker]{border:0;border-radius:0;background:none;max-height:120px;width:auto;max-width:44%;margin:2px;filter:drop-shadow(0 3px 5px rgba(90,60,120,.18))}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 /* Số đếm dễ nhầm · ảnh minh họa tự vẽ đúng số lượng / đúng vị trí / đúng giờ (img/n_*, o_*, d_*, m_*, t_*) */
 {w:"thirteen",ipa:"/ˌθɜːrˈtiːn/",vi:"13 (nhấn âm sau: thir-TEEN)",ex:"There are thirteen books on the table.",img:"books_clock.png"},
 {w:"thirty",ipa:"/ˈθɜːrti/",vi:"30 (nhấn âm đầu: THIR-ty)",ex:"My mother is thirty-five years old.",img:"books_clock.png"},
 {w:"fifteen",ipa:"/ˌfɪfˈtiːn/",vi:"15",ex:"The class starts in fifteen minutes.",img:"books_clock.png"},
 {w:"fifty",ipa:"/ˈfɪfti/",vi:"50",ex:"This bag costs fifty thousand dong.",img:"books_clock.png"},
 {w:"one hundred",ipa:"/wʌn ˈhʌndrəd/",vi:"100",ex:"My grandmother is one hundred years old.",img:"books_clock.png"},
 /* Số thứ tự */
 {w:"first (1st)",say:"first",ipa:"/fɜːrst/",vi:"thứ nhất",ex:"It's the first of January.",img:"hourglass.png"},
 {w:"second (2nd)",say:"second",ipa:"/ˈsekənd/",vi:"thứ hai",ex:"February is the second month.",img:"hourglass.png"},
 {w:"third (3rd)",say:"third",ipa:"/θɜːrd/",vi:"thứ ba",ex:"My birthday is on the third of March.",img:"hourglass.png"},
 {w:"fifth (5th)",say:"fifth",ipa:"/fɪfθ/",vi:"thứ năm (five → fifth)",ex:"We live on the fifth floor.",img:"hourglass.png"},
 {w:"twelfth (12th)",say:"twelfth",ipa:"/twelfθ/",vi:"thứ mười hai (twelve → twelfth)",ex:"Her birthday is on the twelfth of June.",img:"hourglass.png"},
 {w:"twentieth (20th)",say:"twentieth",ipa:"/ˈtwentiəθ/",vi:"thứ hai mươi",ex:"Today is the twentieth of December.",img:"hourglass.png"},
 /* Thứ */
 {w:"Monday",ipa:"/ˈmʌndeɪ/",vi:"thứ Hai",ex:"I have English class on Monday.",img:"calendar_14.png"},
 {w:"Tuesday",ipa:"/ˈtuːzdeɪ/",vi:"thứ Ba",ex:"We play sports on Tuesday.",img:"calendar_14.png"},
 {w:"Wednesday",ipa:"/ˈwenzdeɪ/",vi:"thứ Tư",ex:"The meeting is on Wednesday.",img:"calendar_14.png"},
 {w:"Thursday",ipa:"/ˈθɜːrzdeɪ/",vi:"thứ Năm",ex:"I visit my parents on Thursday.",img:"calendar_14.png"},
 {w:"Friday",ipa:"/ˈfraɪdeɪ/",vi:"thứ Sáu",ex:"I'm free on Friday evening.",img:"calendar_14.png"},
 {w:"Saturday",ipa:"/ˈsætərdeɪ/",vi:"thứ Bảy",ex:"We go shopping on Saturday.",img:"calendar_14.png"},
 {w:"Sunday",ipa:"/ˈsʌndeɪ/",vi:"Chủ nhật",ex:"I sleep late on Sunday.",img:"calendar_14.png"},
 /* Tháng */
 {w:"January",ipa:"/ˈdʒænjueri/",vi:"tháng Một",ex:"Tet is in January or February.",img:"calendar_14.png"},
 {w:"February",ipa:"/ˈfebrueri/",vi:"tháng Hai",ex:"February is a short month.",img:"calendar_14.png"},
 {w:"March",ipa:"/mɑːrtʃ/",vi:"tháng Ba",ex:"My birthday is in March.",img:"calendar_14.png"},
 {w:"April",ipa:"/ˈeɪprəl/",vi:"tháng Tư",ex:"It rains a lot in April.",img:"calendar_14.png"},
 {w:"May",ipa:"/meɪ/",vi:"tháng Năm",ex:"May is very hot in Vietnam.",img:"calendar_14.png"},
 {w:"June",ipa:"/dʒuːn/",vi:"tháng Sáu",ex:"School ends in June.",img:"calendar_14.png"},
 {w:"July",ipa:"/dʒuˈlaɪ/",vi:"tháng Bảy",ex:"We go to the beach in July.",img:"calendar_14.png"},
 {w:"August",ipa:"/ˈɔːɡəst/",vi:"tháng Tám",ex:"My sister was born in August.",img:"calendar_14.png"},
 {w:"September",ipa:"/sepˈtembər/",vi:"tháng Chín",ex:"School starts in September.",img:"calendar_14.png"},
 {w:"October",ipa:"/ɑːkˈtoʊbər/",vi:"tháng Mười",ex:"October is my favorite month.",img:"calendar_14.png"},
 {w:"November",ipa:"/noʊˈvembər/",vi:"tháng Mười một",ex:"Teachers' Day is in November.",img:"calendar_14.png"},
 {w:"December",ipa:"/dɪˈsembər/",vi:"tháng Mười hai",ex:"We celebrate Christmas in December.",img:"calendar_14.png"},
 /* Giờ */
 {w:"o'clock",ipa:"/əˈklɑːk/",vi:"… giờ đúng",ex:"It's seven o'clock.",img:"alarm_clock.png"},
 {w:"half past",ipa:"/hæf pæst/",vi:"… giờ rưỡi (:30)",ex:"It's half past nine.",img:"alarm_clock.png"},
 {w:"a quarter past",ipa:"/ə ˈkwɔːrtər pæst/",vi:"… giờ mười lăm (:15)",ex:"It's a quarter past six.",img:"digital_clock.png"},
 {w:"a quarter to",ipa:"/ə ˈkwɔːrtər tuː/",vi:"… giờ kém mười lăm (:45)",ex:"It's a quarter to ten.",img:"digital_clock.png"}
];

const IMGMAP = {"thirteen":"n_13","thirty":"n_30","fifteen":"n_15","fifty":"n_50","one hundred":"n_100",
 "first (1st)":"o_1","second (2nd)":"o_2","third (3rd)":"o_3","fifth (5th)":"o_5","twelfth (12th)":"o_12","twentieth (20th)":"o_20",
 "o'clock":"t_oclock","half past":"t_half","a quarter past":"t_qpast","a quarter to":"t_qto"};
VOCAB.forEach(function(v){ v.img = IMGMAP[v.w] || (/day$/.test(v.w) ? "d_" : "m_") + v.w.toLowerCase(); });

const PHRASES = [
 ["","What day is it today?","Hôm nay là thứ mấy?"],
 ["","What's the date today?","Hôm nay là ngày mấy?"],
 ["","When is your birthday?","Sinh nhật bạn khi nào?"],
 ["","It's on July 21st.","Vào ngày 21 tháng 7."],
 ["","What time is it now?","Bây giờ là mấy giờ?"],
 ["","It's a quarter past six.","Sáu giờ mười lăm."],
 ["","What time do you go to work?","Bạn đi làm lúc mấy giờ?"],
 ["","At about half past seven.","Khoảng bảy giờ rưỡi."],
 ["","What time does it start?","Mấy giờ nó bắt đầu?"],
 ["","Is that a.m. or p.m.?","Đó là sáng hay chiều/tối?"],
 ["","I'm free on Friday at about six.","Thứ Sáu khoảng sáu giờ tôi rảnh."],
 ["","Sorry, I'm ten minutes late.","Xin lỗi, tôi đến trễ mười phút."]
];

const HELPERS = [
 ["","Around seven","Khoảng 7 giờ"],
 ["","At about half past six","Khoảng 6:30"],
 ["","Usually at noon","Thường vào buổi trưa"],
 ["","In the evening","Vào buổi tối"],
 ["","Quite late, around midnight","Khá muộn, khoảng nửa đêm"]
];

const CARD_ORD = [
 ["one","the first (1st)"],["two","the second (2nd)"],["three","the third (3rd)"],["four","the fourth (4th)"],["five","the fifth (5th)"],["twelve","the twelfth (12th)"],
 ["fifteen","the fifteenth (15th)"],["twenty","the twentieth (20th)"],["twenty-one","the twenty-first (21st)"],["twenty-five","the twenty-fifth (25th)"],["one hundred","the one hundredth (100th)"],["one hundred and two","the one hundred and second"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Numbers, days, months and time · Từ vựng",words:VOCAB.map(v=>v.w)},
 {type:"table",c:"lav",title:"Cardinal and ordinal numbers · Số đếm và số thứ tự",table:{head:["Cardinal (số đếm)","Ordinal (số thứ tự)"],rows:CARD_ORD},note:"Tận cùng –ve chuyển thành –f rồi mới thêm –th (five → fifth, twelve → twelfth). –y → –ie rồi thêm –th (twenty → twentieth, thirty → thirtieth). Chữ ‘ie’ trong twentieth, thirtieth… đọc là /ə/."},
 {type:"grammar",c:"lemon",title:"Days and dates · Thứ và ngày tháng",items:[
   {rule:"What day is it today? – It's Monday.",ex:["What day is it today? It's Friday.","What's your favorite day of the week? Saturday."]},
   {rule:"What's the date today? – It's June (the) twelfth. / It's the twelfth of June.",ex:["It's January the first.","It's the first of January."],note:"Tháng + (the) + số thứ tự · hoặc · The + số thứ tự + of + tháng."}
 ]},
 {type:"grammar",c:"sky",title:"How to say the year · Cách đọc năm",items:[
   {rule:"Không có số 0 hoặc có 1 số 0 ở giữa: đọc 2 số đầu + 2 số cuối (1998 · 2018)",ex:["I was born in nineteen ninety-eight.","My son was born in twenty eighteen."]},
   {rule:"Có 1 hoặc 2 số 0 ở giữa: … thousand and … (2002 · 2012)",ex:["We moved here in two thousand and two.","The shop opened in two thousand and twelve."]}
 ]},
 {type:"grammar",c:"peach",title:"Telling the time · Nói giờ",items:[
   {rule:"What time is it now? – It's + time",ex:["It's ten o'clock.","It's ten thirty-four."]},
   {rule:"Giờ hơn: phút + past + giờ (6:05 · 9:15 · 9:30)",ex:["It's five past six.","It's a quarter past nine.","It's half past nine."]},
   {rule:"Giờ kém: phút + to + giờ (9:55 · 9:45)",ex:["It's five to ten.","It's a quarter to ten."]}
 ]},
 {type:"compare",c:"mint",title:"in / on / at",items:[
   ["at + time","at 10 p.m. · at half past six","What time do you read books? At ten p.m. every day."],
   ["on + day / date","on Monday · on July 21st","When is your birthday? It's on July twenty-first!"],
   ["in + month / year","in May · in 2025","When did you buy this car? In May, two thousand and twenty-five."]
 ]},
 {type:"dialogs",c:"sky",title:"What time do you…?",groups:[
   {title:"Daily routine",lines:[["A","What time do you read books?"],["B","At 10 p.m. every day."],["A","What time do you go for a walk?"],["B","Around six in the evening."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Hỏi ngày, giờ",phrases:PHRASES}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Numbers, Dates and Time",tvi:"Từ vựng: Số, ngày tháng và thời gian",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Cardinal → ordinal",d:"Choose the correct ordinal number.",items:[
   {t:"mcq",id:"1b1",q:"five → ?",o:["fifth","fiveth","fifeth"],a:0,compact:true,e:"Tận cùng –ve chuyển thành –f: five → fifth."},
   {t:"mcq",id:"1b2",q:"twelve → ?",o:["twelfth","twelveth","twelvth"],a:0,compact:true,e:"twelve → twelfth (–ve → –f)."},
   {t:"mcq",id:"1b3",q:"two → ?",o:["second","twoth","twond"],a:0,compact:true,e:"two → second (dạng đặc biệt)."},
   {t:"mcq",id:"1b4",q:"three → ?",o:["threeth","third","thirdth"],a:1,compact:true,e:"three → third (dạng đặc biệt)."},
   {t:"mcq",id:"1b5",q:"one → ?",o:["oneth","firstth","first"],a:2,compact:true,e:"one → first (dạng đặc biệt)."},
   {t:"mcq",id:"1b6",q:"twenty → ?",o:["twentyth","twentieth","twentith"],a:1,compact:true,e:"–y → –ie + th: twentieth."},
   {t:"mcq",id:"1b7",q:"twenty-one → ?",o:["twenty-oneth","twenty-first","twenty-one-th"],a:1,compact:true,e:"Chỉ đổi số cuối: twenty-one → twenty-first."},
   {t:"mcq",id:"1b8",q:"one hundred → ?",o:["one hundredth","one hundreth","one hundred-th"],a:0,compact:true,e:"one hundred → one hundredth (100th)."}
  ]},
  {sub:"1C · Spelling",d:"Write the ordinal number in words. Tap 💡 for a hint.",items:[
   {t:"type",id:"1c1",q:"4th → f_____",ans:["fourth"],hint:"four + th",e:"four → fourth."},
   {t:"type",id:"1c2",q:"5th → f____",ans:["fifth"],hint:"five → ?",e:"five → fifth."},
   {t:"type",id:"1c3",q:"9th → n____",ans:["ninth"],hint:"nine → ? (bỏ e)",e:"nine → ninth (bỏ e)."},
   {t:"type",id:"1c4",q:"12th → t______",ans:["twelfth"],hint:"twelve → ?",e:"twelve → twelfth."},
   {t:"type",id:"1c5",q:"15th → f_________",ans:["fifteenth"],hint:"fifteen + th",e:"fifteen → fifteenth."},
   {t:"type",id:"1c6",q:"20th → t________",ans:["twentieth"],hint:"twenty → ?",e:"twenty → twentieth."},
   {t:"type",id:"1c7",q:"21st → twenty-f____",ans:alt("twenty-first","twenty first"),hint:"twenty + first",e:"twenty-first."},
   {t:"type",id:"1c8",q:"30th → t________",ans:["thirtieth"],hint:"thirty → ?",e:"thirty → thirtieth."}
  ]},
  {sub:"1D · Listen and write",noPrompt:true,d:"Tap 🔊 and write the number you hear in digits (e.g. 13).",items:[
   {t:"type",id:"1d1",say:"thirteen",q:"",ans:["13","thirteen"],e:"thirteen = 13 (nhấn âm sau)."},
   {t:"type",id:"1d2",say:"thirty",q:"",ans:["30","thirty"],e:"thirty = 30 (nhấn âm đầu)."},
   {t:"type",id:"1d3",say:"fifteen",q:"",ans:["15","fifteen"],e:"fifteen = 15."},
   {t:"type",id:"1d4",say:"fifty",q:"",ans:["50","fifty"],e:"fifty = 50."},
   {t:"type",id:"1d5",say:"eighteen",q:"",ans:["18","eighteen"],e:"eighteen = 18."},
   {t:"type",id:"1d6",say:"eighty",q:"",ans:["80","eighty"],e:"eighty = 80."},
   {t:"type",id:"1d7",say:"sixteen",q:"",ans:["16","sixteen"],e:"sixteen = 16."},
   {t:"type",id:"1d8",say:"sixty",q:"",ans:["60","sixty"],e:"sixty = 60."}
  ]},
  {sub:"1E · Translation",items:[
   {t:"mcq",id:"1e1",say:"My birthday is on the twenty-first of May.",q:"“My birthday is on the twenty-first of May.”",o:["Sinh nhật tôi vào ngày 21 tháng 5.","Sinh nhật tôi vào ngày 12 tháng 5.","Sinh nhật tôi vào ngày 21 tháng 3."],a:0,e:"twenty-first = 21; May = tháng Năm."},
   {t:"mcq",id:"1e2",say:"What time do you study English?",q:"“What time do you study English?”",o:["Bạn học tiếng Anh lúc mấy giờ?","Bạn học tiếng Anh ở đâu?","Bạn học tiếng Anh với ai?"],a:0,e:"What time = mấy giờ."},
   {t:"mcq",id:"1e3",say:"It's a quarter past six.",q:"“It's a quarter past six.”",o:["Bây giờ là sáu giờ mười lăm.","Bây giờ là sáu giờ kém mười lăm.","Bây giờ là sáu giờ rưỡi."],a:0,e:"a quarter past six = 6:15."},
   {t:"type",id:"1e4",q:"Hôm nay là thứ mấy?",ans:alt("What day is it today","What day is today","What day is it"),hint:"What … ?",e:"What day is it today?"},
   {t:"type",id:"1e5",q:"Tôi thức dậy lúc bảy giờ rưỡi.",ans:alt("I {wake up|get up} at {half past seven|seven thirty|7:30}"),hint:"half past …",e:"I wake up at half past seven."},
   {t:"type",id:"1e6",q:"Cuộc họp bắt đầu lúc chín giờ kém mười lăm.",ans:alt("The meeting {starts|begins} at {a quarter to nine|quarter to nine|eight forty-five|eight forty five|8:45}"),hint:"a quarter to …",e:"The meeting starts at a quarter to nine."},
   {t:"type",id:"1e7",q:"Sinh nhật của tôi vào ngày mười hai tháng Sáu.",ans:alt("My birthday is on {the twelfth of June|June {the |}twelfth|June 12th|12th June|12th of June}","My birthday is {the twelfth of June|June {the |}twelfth|June 12th|12th June}"),hint:"on the … of …",e:"My birthday is on the twelfth of June."},
   {t:"mcq",id:"1e8",say:"I'm thirty years old and I'm from Da Nang.",q:"“I'm thirty years old and I'm from Da Nang.”",o:["Tôi ba mươi tuổi và tôi đến từ Đà Nẵng.","Tôi mười ba tuổi và tôi đến từ Đà Nẵng.","Tôi ba mươi tuổi và tôi đang đi đến Đà Nẵng."],a:0,e:"thirty = 30 (≠ thirteen = 13). – Bài 4"},
   {t:"mcq",id:"1e9",say:"My grandfather is eighty years old, and my grandmother is seventy-eight.",q:"“My grandfather is eighty years old, and my grandmother is seventy-eight.”",o:["Ông tôi tám mươi tuổi và bà tôi bảy mươi tám tuổi.","Bà tôi tám mươi tuổi và ông tôi bảy mươi tám tuổi.","Ông tôi mười tám tuổi và bà tôi bảy mươi tuổi."],a:0,e:"grandfather = ông; grandmother = bà. – Bài 6"},
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar: Dates, Years and Time",tvi:"Ngữ pháp: Ngày tháng, năm và giờ",tag:"Cơ bản",short:"Grammar",blocks:[
  {images:[{src:"stopwatch_purple.png",alt:"sticker"},{src:"hourglass.png",alt:"sticker"}]},
  {sub:"Quick reminder 1 · Ordinal numbers",d:[
   {en:"1st first · 2nd second · 3rd third · 4th fourth",vi:"số thứ tự: số đếm → số thứ tự",ex:"My birthday is on the third of March."},
   {en:"-ve → -f + th",vi:"tận cùng -ve đổi thành -f",ex:"We live on the fifth floor."},
   {en:"-y → -ie + th",vi:"tận cùng -y đổi thành -ie",ex:"Today is the twentieth of December."}
  ]},
  {sub:"Quick reminder 2 · The date",d:[
   {en:"Month + (the) + ordinal",vi:"tháng + (the) + số thứ tự",ex:"It's June the twelfth."},
   {en:"The + ordinal + of + month",vi:"the + số thứ tự + of + tháng",ex:"It's the twelfth of June."}
  ]},
  {sub:"Quick reminder 3 · The year",d:[
   {en:"No zero, or one zero in the middle: say the first two numbers + the last two numbers",vi:"không có số 0 hoặc có 1 số 0 ở giữa",ex:"I was born in nineteen ninety-eight."},
   {en:"One or two zeros in the middle: ... thousand and ...",vi:"có 1 hoặc 2 số 0 ở giữa",ex:"We moved here in two thousand and twelve."}
  ]},
  {sub:"Quick reminder 4 · Telling the time",d:[
   {en:"hour + minutes (10:34 → ten thirty-four)",vi:"giờ + phút",ex:"It's ten thirty-four."},
   {en:"minutes + past + hour",vi:"giờ hơn (6:05)",ex:"It's five past six."},
   {en:"minutes + to + hour",vi:"giờ kém (9:55)",ex:"It's five to ten."},
   {en:"half past = 30 minutes",vi:"giờ rưỡi (9:30)",ex:"It's half past nine."},
   {en:"a quarter past / a quarter to = 15 minutes",vi:"9:15 / 9:45",ex:"It's a quarter past nine."}
  ]},
  {sub:"Quick reminder 5 · at / on / in",d:[
   {en:"at + time",vi:"dùng với giờ",ex:"I get up at half past six."},
   {en:"on + day / date",vi:"dùng với thứ, ngày",ex:"My English class is on Monday."},
   {en:"in + month / year",vi:"dùng với tháng, năm",ex:"My sister was born in May."}
  ]},
  {sub:"2A · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"My birthday is ___ July 21st.",o:["on","in","at"],a:0,compact:true,e:"on + ngày cụ thể."},
   {t:"mcq",id:"2a2",q:"I get up ___ six o'clock.",o:["at","on","in"],a:0,compact:true,e:"at + giờ."},
   {t:"mcq",id:"2a3",q:"We moved here ___ 2019.",o:["in","on","at"],a:0,compact:true,e:"in + năm."},
   {t:"mcq",id:"2a4",q:"My English class is ___ Monday.",o:["on","in","at"],a:0,compact:true,e:"on + thứ."},
   {t:"mcq",id:"2a5",q:"My sister was born ___ May.",o:["at","in","on"],a:1,compact:true,e:"in + tháng."},
   {t:"mcq",id:"2a6",q:"9:15",o:["a quarter past nine","a quarter to nine","half past nine"],a:0,compact:true,e:"a quarter past nine = 9:15."},
   {t:"mcq",id:"2a7",q:"9:45",o:["a quarter past nine","a quarter to ten","half past nine"],a:1,compact:true,e:"a quarter to ten = 9:45."},
   {t:"mcq",id:"2a8",q:"2:50",o:["ten past two","ten to two","ten to three"],a:2,compact:true,e:"2:50 = ten to three (còn 10 phút nữa đến 3 giờ)."},
   {t:"mcq",id:"2a9",q:"2002",o:["two thousand and two","twenty zero two","two hundred two"],a:0,compact:true,e:"Có số 0 ở giữa: two thousand and two."},
   {t:"mcq",id:"2a10",q:"1998",o:["ninety-eight nineteen","nineteen ninety-eight","one nine nine eight"],a:1,compact:true,e:"Đọc 2 số đầu + 2 số cuối: nineteen ninety-eight."}
  ]},
  {sub:"2B · Fill in the gap",d:"Write ONE word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"2b1",q:"It's the ______ of March. (3rd)",ans:["third"],hint:"three → ?",e:"the third of March."},
   {t:"type",id:"2b2",q:"His birthday is on the ______ of August. (12th)",ans:["twelfth"],hint:"twelve → ?",e:"the twelfth of August."},
   {t:"type",id:"2b3",q:"It's ______ past six. (6:30)",ans:["half"],hint:"½",e:"half past six = 6:30."},
   {t:"type",id:"2b4",q:"It's a ______ to eight. (7:45)",ans:["quarter"],hint:"¼",e:"a quarter to eight = 7:45."},
   {t:"type",id:"2b5",q:"I always have breakfast ___ seven o'clock.",ans:["at"],hint:"at / on / in",e:"at + giờ."},
   {t:"type",id:"2b6",q:"She was born ___ 1995.",ans:["in"],hint:"at / on / in",e:"in + năm."},
   {t:"type",id:"2b7",q:"What ______ is it now? – It's ten o'clock.",ans:["time"],hint:"hỏi giờ",e:"What time is it now?"},
   {t:"type",id:"2b8",q:"What ______ is it today? – It's Friday.",ans:["day"],hint:"hỏi thứ",e:"What day is it today?"}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Dates, Years and Time",tvi:"Nghe: Ngày tháng, năm và giờ",tag:"Nghe",short:"Listening",blocks:[
  {images:[{src:"stopwatch_wings.png",alt:"sticker"}]},
  {sub:"3A · Listen and write",noPrompt:true,d:"Tap 🔊 and write what you hear in digits (e.g. 7:15, 21st or 1998).",items:[
   {t:"type",id:"3a1",say:"It's a quarter past seven.",q:"",ans:["7:15","7.15","715","a quarter past seven"],e:"a quarter past seven = 7:15."},
   {t:"type",id:"3a2",say:"The meeting is at half past two.",q:"",ans:["2:30","2.30","230","half past two"],e:"half past two = 2:30."},
   {t:"type",id:"3a3",say:"It's ten to nine.",q:"",ans:["8:50","8.50","850","ten to nine"],e:"ten to nine = 8:50."},
   {t:"type",id:"3a4",say:"It's five past six.",q:"",ans:["6:05","6.05","605","five past six"],e:"five past six = 6:05."},
   {t:"type",id:"3a5",say:"My birthday is on the twenty-first of March.",q:"",ans:["21","21st","march 21","march 21st","21 march","21st march","21st of march","the twenty-first"],e:"twenty-first = 21st."},
   {t:"type",id:"3a6",say:"Her birthday is on the thirtieth of November.",q:"",ans:["30","30th","november 30","november 30th","30 november","30th november","30th of november","the thirtieth"],e:"thirtieth = 30th."},
   {t:"type",id:"3a7",say:"He was born in nineteen ninety-eight.",q:"",ans:["1998","nineteen ninety-eight"],e:"nineteen ninety-eight = 1998."},
   {t:"type",id:"3a8",say:"I started this job in twenty eighteen.",q:"",ans:["2018","twenty eighteen","two thousand and eighteen"],e:"twenty eighteen = 2018."}
  ]},
  {sub:"3B · Conversation: a birthday party",d:"Listen to the conversation, then answer the questions.",dialog:[
   ["A","Hi, Tom! Are you free this weekend?"],
   ["B","Yes, I am. What's the plan?"],
   ["A","It's my sister's birthday party on Saturday, the twenty-third of June."],
   ["B","Great! What time does it start?"],
   ["A","At a quarter past seven in the evening."],
   ["B","Oh, I finish work at half past six, so I can come."],
   ["A","Perfect! And on Sunday we have a family lunch at noon."],
   ["B","Is that on the same day as your grandmother's birthday?"],
   ["A","No, her birthday is on the first of July."],
   ["B","How old is she?"],
   ["A","She's eighty on her birthday."],
   ["B","Wow! See you on Saturday, then."]
  ],items:[
   {t:"mcq",id:"3b1",q:"What day is the party?",o:["Saturday","Sunday","Friday"],a:0,e:"“…on Saturday, the twenty-third of June.”"},
   {t:"mcq",id:"3b2",q:"What is the date of the party?",o:["June 23rd","June 13th","July 23rd"],a:0,e:"the twenty-third of June."},
   {t:"mcq",id:"3b3",q:"What time does the party start?",o:["7:15 p.m.","7:45 p.m.","6:30 p.m."],a:0,e:"a quarter past seven = 7:15."},
   {t:"mcq",id:"3b4",q:"What time does Tom finish work?",o:["6:30","6:15","7:30"],a:0,e:"half past six = 6:30."},
   {t:"mcq",id:"3b5",q:"What time is the family lunch on Sunday?",o:["At noon","At seven","At six"],a:0,e:"“…a family lunch at noon.”"},
   {t:"mcq",id:"3b6",q:"When is the grandmother's birthday?",o:["July 1st","June 1st","July 11th"],a:0,e:"the first of July."},
   {t:"mcq",id:"3b7",q:"How old is the grandmother on her birthday?",o:["80","18","30"],a:0,e:"eighty = 80 (≠ eighteen = 18)."},
   {t:"mcq",id:"3b8",q:"Can Tom come to the party?",o:["Yes, he can.","No, he works late.","We don't know."],a:0,e:"“…so I can come.”"}
  ]}
 ]},

 {id:"p4",c:"peach",n:"4",t:"Practice: Time and Dates",tvi:"Luyện tập: Giờ và ngày tháng",tag:"Cơ bản",short:"Time & dates",blocks:[
  {images:[{src:"calendar_14.png",alt:"sticker"},{src:"digital_clock.png",alt:"sticker"}]},
  {sub:"4A · I. Match column A with column B",d:"Match each time (A) with the words (B).",items:[
   {t:"match",id:"4a1",left:["5:45","7:00","3:10","12:30","1:50"],pairs:["quarter to six","seven o'clock","ten past three","half past twelve","ten to two"]}
  ]},
  {sub:"4B · II. Write the dates in words",d:"Write the dates in words, e.g. 1/5/2000 → the first of May, two thousand. Tap 💡 for a hint.",items:[
   {t:"type",id:"4b1",q:"12/6/1999",qvi:"ngày 12 tháng 6 năm 1999",ans:alt("{the twelfth of June|June {the |}twelfth}, {nineteen ninety-nine|nineteen ninety nine}"),hint:"the twelfth of June, nineteen …",e:"the twelfth of June, nineteen ninety-nine."},
   {t:"type",id:"4b2",q:"7/9/2005",qvi:"ngày 7 tháng 9 năm 2005",ans:alt("{the seventh of September|September {the |}seventh}, two thousand and five"),hint:"the seventh of September, two thousand and …",e:"the seventh of September, two thousand and five."},
   {t:"type",id:"4b3",q:"22/8/2010",qvi:"ngày 22 tháng 8 năm 2010",ans:alt("{the twenty-second of August|the twenty second of August|August {the |}twenty-second|August {the |}twenty second}, {twenty ten|two thousand and ten}"),hint:"the twenty-second of August, twenty ten",e:"the twenty-second of August, twenty ten / two thousand and ten."},
   {t:"type",id:"4b4",q:"15/1/2022",qvi:"ngày 15 tháng 1 năm 2022",ans:alt("{the fifteenth of January|January {the |}fifteenth}, {twenty twenty-two|twenty twenty two|two thousand and twenty-two|two thousand and twenty two}"),hint:"the fifteenth of January, twenty twenty-two",e:"the fifteenth of January, twenty twenty-two / two thousand and twenty-two."},
   {t:"type",id:"4b5",q:"3/7/2021",qvi:"ngày 3 tháng 7 năm 2021",ans:alt("{the third of July|July {the |}third}, {twenty twenty-one|twenty twenty one|two thousand and twenty-one|two thousand and twenty one}"),hint:"the third of July, twenty twenty-one",e:"the third of July, twenty twenty-one / two thousand and twenty-one."},
   {t:"type",id:"4b6",q:"11/11/2011",qvi:"ngày 11 tháng 11 năm 2011",ans:alt("{the eleventh of November|November {the |}eleventh}, {twenty eleven|two thousand and eleven}"),hint:"the eleventh of November, twenty eleven",e:"the eleventh of November, twenty eleven / two thousand and eleven."},
   {t:"type",id:"4b7",q:"29/9/2020",qvi:"ngày 29 tháng 9 năm 2020",ans:alt("{the twenty-ninth of September|the twenty ninth of September|September {the |}twenty-ninth|September {the |}twenty ninth}, {twenty twenty|two thousand and twenty}"),hint:"the twenty-ninth of September, twenty twenty",e:"the twenty-ninth of September, twenty twenty / two thousand and twenty."},
   {t:"type",id:"4b8",q:"18/12/2018",qvi:"ngày 18 tháng 12 năm 2018",ans:alt("{the eighteenth of December|December {the |}eighteenth}, {twenty eighteen|two thousand and eighteen}"),hint:"the eighteenth of December, twenty eighteen",e:"the eighteenth of December, twenty eighteen / two thousand and eighteen."}
  ]},
  {sub:"4C · Write the time in words",d:"Write the time in words, e.g. 6:05 → five past six. Tap 💡 for a hint.",items:[
   {t:"type",id:"4c1",q:"7:20",ans:alt("{twenty past seven|seven twenty}"),hint:"twenty … seven",e:"twenty past seven."},
   {t:"type",id:"4c2",q:"4:35",ans:alt("{twenty-five to five|twenty five to five|four thirty-five|four thirty five}"),hint:"twenty-five … five",e:"twenty-five to five (4:35 = còn 25 phút nữa đến 5 giờ)."},
   {t:"type",id:"4c3",q:"8:10",ans:alt("{ten past eight|eight ten}"),hint:"ten … eight",e:"ten past eight."},
   {t:"type",id:"4c4",q:"10:45",ans:alt("{a quarter to eleven|quarter to eleven|ten forty-five|ten forty five}"),hint:"a quarter … eleven",e:"a quarter to eleven."},
   {t:"type",id:"4c5",q:"12:00",ans:alt("{twelve o'clock|twelve|noon|midday}"),hint:"… o'clock",e:"twelve o'clock (hoặc noon = buổi trưa)."},
   {t:"type",id:"4c6",q:"6:55",ans:alt("{five to seven|six fifty-five|six fifty five}"),hint:"five … seven",e:"five to seven."}
  ]},
  {sub:"4D · Calendar quiz",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"4d1",q:"Choose the correct sentence.",o:["It's the third of July.","It's the three of July.","It's July the three."],a:0,e:"the third of July (số thứ tự)."},
   {t:"mcq",id:"4d2",q:"Choose the correct sentence.",o:["My birthday is in May 14th.","My birthday is on May 14th.","My birthday is at May 14th."],a:1,e:"on + ngày cụ thể."},
   {t:"mcq",id:"4d3",q:"Choose the correct sentence.",o:["She was born on 2001.","She was born in 2001.","She was born at 2001."],a:1,e:"in + năm."},
   {t:"mcq",id:"4d4",q:"6:45",o:["a quarter to seven","a quarter past six","six forty-five o'clock"],a:0,e:"a quarter to seven = 6:45."},
   {t:"mcq",id:"4d5",q:"2012",o:["two thousand and twelve","twenty hundred twelve","two zero twelve"],a:0,e:"two thousand and twelve."},
   {t:"mcq",id:"4d6",q:"Which month comes after March?",o:["April","May","June"],a:0,e:"March → April."},
   {t:"mcq",id:"4d7",q:"Which day comes before Thursday?",o:["Wednesday","Friday","Tuesday"],a:0,e:"Wednesday → Thursday."},
   {t:"mcq",id:"4d8",q:"How many months are there in a year?",o:["twelve","ten","thirteen"],a:0,e:"There are twelve months in a year."}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Speaking: Dates, Time and Daily Life",tvi:"Nói: Ngày tháng, giờ giấc và cuộc sống hằng ngày",tag:"Nói",short:"Speaking",blocks:[
  {images:[{src:"alarm_clock.png",alt:"sticker"},{src:"stopwatch_wings.png",alt:"sticker"}]},
  {sub:"5A · III. Answer the questions and record your speaking",d:"Answer the questions and record yourself. These words make your answers sound more natural:",phrases:HELPERS},
  {d:"Tap ⏺ Record, answer in full sentences, then tap “See examples”.",items:[
   {t:"speak",id:"5a1",say:"What time do you wake up?",q:"What time do you wake up?",model:["I wake up at six o'clock.","I usually wake up around seven.","I wake up at about half past six."]},
   {t:"speak",id:"5a2",say:"What time do you go to school or work?",q:"What time do you go to school/work?",model:["I go to work at a quarter to eight.","I usually go to work around half past seven."]},
   {t:"speak",id:"5a3",say:"What time do you have lunch?",q:"What time do you have lunch?",model:["I have lunch at twelve o'clock.","I usually have lunch at noon."]},
   {t:"speak",id:"5a4",say:"What time do you study English?",q:"What time do you study English?",model:["I study English in the evening, at about half past seven.","I study English at ten p.m. every day."]},
   {t:"speak",id:"5a5",say:"What time do you go to bed?",q:"What time do you go to bed?",model:["I go to bed at eleven o'clock.","Quite late, around midnight."]}
  ]},
  {sub:"5B · Ask and answer",d:"Listen, then answer in a full sentence. Record yourself.",items:[
   {t:"speak",id:"5b1",say:"What day is it today?",q:"What day is it today?",model:["It's Monday.","Today is Friday."]},
   {t:"speak",id:"5b2",say:"What's the date today?",q:"What's the date today?",model:["It's the twentieth of December.","It's December the twentieth."]},
   {t:"speak",id:"5b3",say:"When is your birthday?",q:"When is your birthday?",model:["My birthday is on July 21st.","It's on the third of March."]},
   {t:"speak",id:"5b4",say:"What is your favorite day of the week?",q:"What is your favorite day of the week?",model:["My favorite day is Sunday. I can sleep late.","I like Saturday because I don't work."]},
   {t:"speak",id:"5b5",say:"When did you start learning English?",q:"When did you start learning English?",model:["I started learning English in September 2025.","I started in May."]},
   {t:"speak",id:"5b6",say:"What time do you go for a walk?",q:"What time do you go for a walk?",model:["I go for a walk at six in the evening.","At about half past five."]}
  ]},
  {sub:"5C · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5d1",q:"Hôm nay là thứ mấy?",model:["What day is it today?"]},
   {t:"speak",id:"5d2",q:"Sinh nhật của bạn là ngày mấy?",model:["When is your birthday?","What's the date of your birthday?"]},
   {t:"speak",id:"5d3",q:"Tôi thức dậy lúc sáu giờ rưỡi mỗi sáng.",model:["I wake up at half past six every morning.","I get up at six thirty every morning."]},
   {t:"speak",id:"5d4",q:"Lớp tiếng Anh của tôi bắt đầu lúc bảy giờ kém mười lăm.",model:["My English class starts at a quarter to seven."]},
   {t:"speak",id:"5d5",q:"Bố tôi sinh vào ngày hai mươi tháng Tư năm 1970.",model:["My father was born on the twentieth of April, nineteen seventy.","My dad was born on April 20th, 1970."]},
   {t:"speak",id:"5d6",q:"Bây giờ là mười giờ năm phút. Tôi đến trễ rồi!",model:["It's five past ten. I'm late!"]}
  ]}
 ]},

 {id:"p6",c:"mint",n:"6",t:"Family and Numbers",tvi:"Gia đình và các con số",tag:"Cơ bản",short:"Family",blocks:[
  {sub:"6A · Family and numbers",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"6b1",q:"A family has a father, a mother and two children. How many people are there?",o:["four","three","five"],a:0,compact:true,e:"1 + 1 + 2 = four."},
   {t:"mcq",id:"6b2",q:"How many grandparents does a person usually have?",o:["four","two","six"],a:0,compact:true,e:"Hai ông, hai bà = four."},
   {t:"mcq",id:"6b3",q:"My mother's mother is my ___.",o:["grandmother","aunt","sister"],a:0,compact:true,e:"grandmother = bà."},
   {t:"mcq",id:"6b4",q:"Your father's sons are your ___.",o:["sisters","brothers","uncles"],a:1,compact:true,e:"brothers = anh em trai."},
   {t:"mcq",id:"6b5",q:"My grandfather is eighty. He is ___ years old.",o:["18","80","8"],a:1,compact:true,e:"eighty = 80."},
   {t:"mcq",id:"6b6",q:"She is the ___ child in the family: she is only one year old.",o:["oldest","youngest","tallest"],a:1,compact:true,e:"youngest = nhỏ tuổi nhất."}
  ]}
 ]},

 {id:"p7",c:"lav",n:"7",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"7a",w:["is on","My birthday","the first of July."],ans:"My birthday is on the first of July.",e:"on + ngày: on the first of July."},
   {t:"order",id:"7b",w:["What time","do you","go to bed?"],ans:"What time do you go to bed?",e:"What time + do you + V1…?"},
   {t:"order",id:"7c",w:["It's","a quarter","to nine."],ans:"It's a quarter to nine.",e:"a quarter to nine = 8:45."},
   {t:"order",id:"7d",w:["I get up","at half past six","every morning."],ans:"I get up at half past six every morning.",e:"at + giờ."},
   {t:"order",id:"7e",w:["was born","in 1995.","My mother"],ans:"My mother was born in 1995.",e:"in + năm."},
   {t:"order",id:"7f",w:["What day","is it","today?"],ans:"What day is it today?",e:"What day is it today?"},
   {t:"order",id:"7g",w:["Our class","starts on Monday","at seven o'clock."],ans:"Our class starts on Monday at seven o'clock.",e:"on Monday · at seven o'clock."},
   {t:"order",id:"7h",w:["the twentieth","It's","of December."],ans:"It's the twentieth of December.",e:"the twentieth of December."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {images:[{src:"hourglass.png",alt:"sticker"},{src:"books_clock.png",alt:"sticker"}]},
  {sub:"8A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"8B · Listen for numbers",noPrompt:true,d:"Tap 🔊 and write what you hear (use digits, e.g. 45,000 or 6:45).",items:[
   {t:"type",id:"8b1",say:"My phone number is zero nine one two, three four five, six seven eight.",q:"",ans:["0912345678","0912 345 678","091 234 5678","091-234-5678","0912-345-678"],e:"zero nine one two three four five six seven eight = 0912 345 678."},
   {t:"type",id:"8b2",say:"This shirt is forty-five thousand dong.",q:"",ans:["45,000","45000","45.000","45 000","forty-five thousand"],e:"forty-five thousand = 45,000 (≠ fourteen thousand)."},
   {t:"type",id:"8b3",say:"The train leaves at six forty-five.",q:"",ans:["6:45","6.45","645","six forty-five","a quarter to seven"],e:"six forty-five = 6:45."},
   {t:"type",id:"8b4",say:"She moved to Hanoi in two thousand and eight.",q:"",ans:["2008","two thousand and eight"],e:"two thousand and eight = 2008."},
   {t:"type",id:"8b5",say:"The class starts on the second of February.",q:"",ans:["2","2nd","february 2","february 2nd","2 february","2nd february","2nd of february","the second"],e:"the second of February = 2nd February."},
   {t:"type",id:"8b6",say:"I get up at six fifteen and go to bed at eleven thirty.",q:"",ans:["6:15 and 11:30","6.15 and 11.30","615 and 1130","6:15, 11:30","6:15 11:30","six fifteen and eleven thirty"],e:"six fifteen = 6:15; eleven thirty = 11:30."}
  ]},
  {sub:"8C · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"8c1",q:"You want to ask the time.",qvi:"Bạn muốn hỏi bây giờ là mấy giờ.",o:["What time is it?","What day is it?","What's the time of?"],a:0,e:"What time is it?"},
   {t:"mcq",id:"8c2",q:"You want to ask when your friend's birthday is.",qvi:"Bạn muốn hỏi sinh nhật bạn mình khi nào.",o:["When is your birthday?","What is your birthday?","How old is your birthday?"],a:0,e:"When is your birthday?"},
   {t:"mcq",id:"8c3",q:"A friend asks: “What time do you get up?” You get up at 6:30.",qvi:"Bạn của bạn hỏi mấy giờ bạn dậy. Bạn dậy lúc 6:30.",o:["At half past six.","In half past six.","On six thirty."],a:0,e:"At + giờ: At half past six."},
   {t:"mcq",id:"8c4",q:"You want to say that you are free on Friday evening.",qvi:"Bạn muốn nói tối thứ Sáu bạn rảnh.",o:["I'm free on Friday evening.","I'm free in Friday evening.","I'm free at Friday evening."],a:0,e:"on Friday evening."},
   {t:"mcq",id:"8c5",q:"A friend asks: “When did you buy your phone?” You bought it in May 2025.",qvi:"Bạn của bạn hỏi bạn mua điện thoại khi nào.",o:["In May 2025.","On May 2025.","At May 2025."],a:0,e:"in + tháng / năm."},
   {t:"mcq",id:"8c6",q:"Your friend says: “The film starts at eight.” You want to know if it is morning or evening.",qvi:"Bạn muốn hỏi là 8 giờ sáng hay tối.",o:["Is that a.m. or p.m.?","What day is that?","How much is it?"],a:0,e:"a.m. = sáng; p.m. = chiều / tối."},
   {t:"mcq",id:"8c7",q:"It is 9:10. Your class started at nine o'clock.",qvi:"Bạn đến lớp lúc 9:10, lớp bắt đầu lúc 9:00.",o:["Sorry, I'm ten minutes late.","Sorry, I'm ten minute late.","Sorry, I late ten minutes."],a:0,e:"I'm ten minutes late."}
  ]}
 ]},

 {id:"p9",c:"lemon",n:"9",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"9A · Find the mistake",noPrompt:true,d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",items:[
   {t:"err",id:"9a1",s:"My birthday is in July 21st.",bad:3,fix:"My birthday is on July 21st.",e:"on + ngày cụ thể."},
   {t:"err",id:"9a2",s:"She was born on 1998.",bad:3,fix:"She was born in 1998.",e:"in + năm."},
   {t:"err",id:"9a3",s:"It's half to nine.",bad:2,fix:"It's half past nine.",e:"half past nine = 9:30."},
   {t:"err",id:"9a4",s:"I get up in six o'clock.",bad:3,fix:"I get up at six o'clock.",e:"at + giờ."},
   {t:"err",id:"9a5",s:"Today is the twelve of May.",bad:3,fix:"Today is the twelfth of May.",e:"twelve → twelfth (số thứ tự)."},
   {t:"err",id:"9a6",s:"We have English class at Monday.",bad:4,fix:"We have English class on Monday.",e:"on + thứ."},
   {t:"err",id:"9a7",s:"What time does you get up?",bad:2,fix:"What time do you get up?",e:"do you + V1."},
   {t:"err",id:"9a8",s:"The twentyth of June is my birthday.",bad:1,fix:"The twentieth of June is my birthday.",e:"twenty → twentieth (–y → –ie)."}
  ]},
  {sub:"9B · Natural responses",d:"Choose the most natural answer.",items:[
   {t:"mcq",id:"9b1",who:"Friend",line:"What time is it?",q:"",o:["It's half past three.","It's on Monday.","It's three of half."],a:0,e:"It's + giờ."},
   {t:"mcq",id:"9b2",who:"Friend",line:"When's your birthday?",q:"",o:["It's on the fifth of August.","It's at August.","It's the August five."],a:0,e:"on the fifth of August."},
   {t:"mcq",id:"9b3",who:"Friend",line:"Are you free on Sunday?",q:"",o:["Yes, I am. What time?","Yes, it's Sunday.","No, I'm Sunday."],a:0,e:"Yes, I am. + hỏi thêm."},
   {t:"mcq",id:"9b4",who:"Friend",line:"Sorry, I'm late!",q:"",o:["No problem. We just started.","Yes, you are early.","It's on time Monday."],a:0,e:"No problem. = Không sao."}
  ]},
  {sub:"9C · Making sentences",d:"Translate into English. Tap 💡 for a hint.",items:[
   {t:"type",id:"9c1",q:"Sinh nhật của mẹ tôi vào ngày hai mươi ba tháng Mười Hai.",ans:alt("My {mother's|mom's|mum's} birthday is on {the twenty-third of December|the twenty third of December|December {the |}twenty-third|December {the |}twenty third|December 23rd|23rd December|23rd of December}"),hint:"on the twenty-third of …",e:"My mother's birthday is on the twenty-third of December."},
   {t:"type",id:"9c2",q:"Tôi thường ăn tối lúc bảy giờ kém mười lăm và đi ngủ lúc mười một giờ.",ans:alt("I usually {have|eat} dinner at {a quarter to seven|quarter to seven|six forty-five|six forty five|6:45} and {go to bed|go to sleep} at {eleven|11}{ o'clock|}"),hint:"a quarter to … · at eleven",e:"I usually have dinner at a quarter to seven and go to bed at eleven."},
   {t:"type",id:"9c3",q:"Lớp tiếng Anh của chúng tôi bắt đầu lúc tám giờ vào thứ Hai và thứ Tư.",ans:alt("Our English class {starts|begins} at {eight|8}{ o'clock|} on Monday and Wednesday","Our English class {starts|begins} on Monday and Wednesday at {eight|8}{ o'clock|}","Our English {classes|lessons} {start|begin} at {eight|8}{ o'clock|} on Monday and Wednesday"),hint:"at eight on Monday and …",e:"Our English class starts at eight on Monday and Wednesday."},
   {t:"type",id:"9c4",q:"Em gái tôi sinh vào tháng Bảy năm 2005.",ans:alt("My {younger |little |}sister was born in July{,| of|} {2005|two thousand and five}"),hint:"was born in July …",e:"My sister was born in July 2005."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["5"] = { id:"5", title:"Lesson 5: Numbers, Dates and Time", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|thirteen": "lessons/5/tts/5d63f70a31dc.m.mp3",
"0|there are thirteen books on the table.": "lessons/5/tts/0ea5cf86bdc0.m.mp3",
"0|thirty": "lessons/5/tts/ce9c6702937f.m.mp3",
"0|my mother is thirty-five years old.": "lessons/5/tts/def970bb55f2.m.mp3",
"0|fifteen": "lessons/5/tts/d96a418b0d58.m.mp3",
"0|the class starts in fifteen minutes.": "lessons/5/tts/f7c1c16a8ee3.m.mp3",
"0|fifty": "lessons/5/tts/e00b07796c56.m.mp3",
"0|this bag costs fifty thousand dong.": "lessons/5/tts/5fa40a81f918.m.mp3",
"0|one hundred": "lessons/5/tts/58d97e066fd7.m.mp3",
"0|my grandmother is one hundred years old.": "lessons/5/tts/5500bc43a1d2.m.mp3",
"0|first": "lessons/5/tts/ae6620737104.m.mp3",
"0|it's the first of january.": "lessons/5/tts/a3d5b312cb6d.m.mp3",
"0|second": "lessons/5/tts/6fc2a85a5f04.m.mp3",
"0|february is the second month.": "lessons/5/tts/3fc74d86d944.m.mp3",
"0|third": "lessons/5/tts/124f84db7938.m.mp3",
"0|my birthday is on the third of march.": "lessons/5/tts/2a17416ef791.m.mp3",
"0|fifth": "lessons/5/tts/fda231ef8289.m.mp3",
"0|we live on the fifth floor.": "lessons/5/tts/fb8bcf86a0c8.m.mp3",
"0|twelfth": "lessons/5/tts/ccfed2bc2835.m.mp3",
"0|her birthday is on the twelfth of june.": "lessons/5/tts/036439ea0a4f.m.mp3",
"0|twentieth": "lessons/5/tts/3ede0567b60d.m.mp3",
"0|today is the twentieth of december.": "lessons/5/tts/e03731c080de.m.mp3",
"0|monday": "lessons/5/tts/7f66cc20af75.m.mp3",
"0|i have english class on monday.": "lessons/5/tts/051b6a731d4f.m.mp3",
"0|tuesday": "lessons/5/tts/858f8391a351.m.mp3",
"0|we play sports on tuesday.": "lessons/5/tts/94294f3bb8e8.m.mp3",
"0|wednesday": "lessons/5/tts/4d4cf37c561f.m.mp3",
"0|the meeting is on wednesday.": "lessons/5/tts/c94c9439970e.m.mp3",
"0|thursday": "lessons/5/tts/40af3395101b.m.mp3",
"0|i visit my parents on thursday.": "lessons/5/tts/c5a15c5d54a2.m.mp3",
"0|friday": "lessons/5/tts/d8e729bbb47b.m.mp3",
"0|i'm free on friday evening.": "lessons/5/tts/1d37af9d2d8f.m.mp3",
"0|saturday": "lessons/5/tts/2f0ca3109d1b.m.mp3",
"0|we go shopping on saturday.": "lessons/5/tts/75c885384e89.m.mp3",
"0|sunday": "lessons/5/tts/1dc0c397011d.m.mp3",
"0|i sleep late on sunday.": "lessons/5/tts/643968161221.m.mp3",
"0|january": "lessons/5/tts/f1db6c9f3a18.m.mp3",
"0|tet is in january or february.": "lessons/5/tts/845b668c90ec.m.mp3",
"0|february": "lessons/5/tts/0ae927edfe93.m.mp3",
"0|february is a short month.": "lessons/5/tts/11809c9b3e79.m.mp3",
"0|march": "lessons/5/tts/1c1f191b0cb6.m.mp3",
"0|my birthday is in march.": "lessons/5/tts/33ad9000ca68.m.mp3",
"0|april": "lessons/5/tts/809ecef238ff.m.mp3",
"0|it rains a lot in april.": "lessons/5/tts/37fd98dee5e4.m.mp3",
"0|may": "lessons/5/tts/18a1d4345c73.m.mp3",
"0|may is very hot in vietnam.": "lessons/5/tts/a89e4af5d5e9.m.mp3",
"0|june": "lessons/5/tts/8f82346b57b9.m.mp3",
"0|school ends in june.": "lessons/5/tts/290c8b98d6a6.m.mp3",
"0|july": "lessons/5/tts/f6f399ef51fd.m.mp3",
"0|we go to the beach in july.": "lessons/5/tts/a3edea111302.m.mp3",
"0|august": "lessons/5/tts/dd61e58a99dd.m.mp3",
"0|my sister was born in august.": "lessons/5/tts/2aa65ba72d56.m.mp3",
"0|september": "lessons/5/tts/c115e0b81840.m.mp3",
"0|school starts in september.": "lessons/5/tts/7921f47604fd.m.mp3",
"0|october": "lessons/5/tts/99a4d79bdd0c.m.mp3",
"0|october is my favorite month.": "lessons/5/tts/b5c308b9fbb9.m.mp3",
"0|november": "lessons/5/tts/8f1b044857a3.m.mp3",
"0|teachers' day is in november.": "lessons/5/tts/cc6e1d3fb8e3.m.mp3",
"0|december": "lessons/5/tts/20aae4916c39.m.mp3",
"0|we celebrate christmas in december.": "lessons/5/tts/586dd9b41f51.m.mp3",
"0|o'clock": "lessons/5/tts/e77c2d116f55.m.mp3",
"0|it's seven o'clock.": "lessons/5/tts/edacf5d7f490.m.mp3",
"0|half past": "lessons/5/tts/0ad92a3118ec.m.mp3",
"0|it's half past nine.": "lessons/5/tts/c6bcbb61cd78.m.mp3",
"0|a quarter past": "lessons/5/tts/fc1f297e9609.m.mp3",
"0|it's a quarter past six.": "lessons/5/tts/af2a74682096.m.mp3",
"0|a quarter to": "lessons/5/tts/ba8729887ef9.m.mp3",
"0|it's a quarter to ten.": "lessons/5/tts/bd202b43d5a4.m.mp3",
"0|what day is it today? it's friday.": "lessons/5/tts/5f2909036c14.m.mp3",
"0|what's your favorite day of the week? saturday.": "lessons/5/tts/ba883e558b85.m.mp3",
"0|it's january the first.": "lessons/5/tts/7fc449e9b8a1.m.mp3",
"0|i was born in nineteen ninety-eight.": "lessons/5/tts/467a630d24e1.m.mp3",
"0|my son was born in twenty eighteen.": "lessons/5/tts/89ff9cd656c9.m.mp3",
"0|we moved here in two thousand and two.": "lessons/5/tts/b6b30ad73d4a.m.mp3",
"0|the shop opened in two thousand and twelve.": "lessons/5/tts/c0573a3cc089.m.mp3",
"0|it's ten o'clock.": "lessons/5/tts/a816e4cdad0e.m.mp3",
"0|it's ten thirty-four.": "lessons/5/tts/793b664db995.m.mp3",
"0|it's five past six.": "lessons/5/tts/752e7d616440.m.mp3",
"0|it's a quarter past nine.": "lessons/5/tts/d65ead605c3d.m.mp3",
"0|it's five to ten.": "lessons/5/tts/2764ee454944.m.mp3",
"0|what time do you read books? at ten p.m. every day.": "lessons/5/tts/bed70bc37f50.m.mp3",
"0|when is your birthday? it's on july twenty-first!": "lessons/5/tts/2a3b30b8652b.m.mp3",
"0|when did you buy this car? in may, two thousand and twenty-five.": "lessons/5/tts/6d7c1c290830.m.mp3",
"0|what time do you read books?": "lessons/5/tts/8d8872945c17.m.mp3",
"1|at 10 p.m. every day.": "lessons/5/tts/24bf59d15b49.f.mp3",
"0|what time do you go for a walk?": "lessons/5/tts/57159e31ef0e.m.mp3",
"1|around six in the evening.": "lessons/5/tts/1bdec862f02a.f.mp3",
"0|what day is it today?": "lessons/5/tts/dd0fe049aa45.m.mp3",
"0|what's the date today?": "lessons/5/tts/52b9a5e5ca2d.m.mp3",
"0|when is your birthday?": "lessons/5/tts/d2dc69672f2a.m.mp3",
"0|it's on july 21st.": "lessons/5/tts/07196f3450e1.m.mp3",
"0|what time is it now?": "lessons/5/tts/9543aecaf0a9.m.mp3",
"0|what time do you go to work?": "lessons/5/tts/678fe1036a93.m.mp3",
"0|at about half past seven.": "lessons/5/tts/14d9612554f2.m.mp3",
"0|what time does it start?": "lessons/5/tts/7a3097569bd1.m.mp3",
"0|is that a.m. or p.m.?": "lessons/5/tts/225b33b0bc39.m.mp3",
"0|i'm free on friday at about six.": "lessons/5/tts/89d55adecf18.m.mp3",
"0|sorry, i'm ten minutes late.": "lessons/5/tts/b2438d6ffe0a.m.mp3",
"0|eighteen": "lessons/5/tts/a3dc4686a1ec.m.mp3",
"0|eighty": "lessons/5/tts/a8620bd2ebfa.m.mp3",
"0|sixteen": "lessons/5/tts/85ca69587570.m.mp3",
"0|sixty": "lessons/5/tts/503c15213236.m.mp3",
"0|my birthday is on the twenty-first of may.": "lessons/5/tts/e7896ca12810.m.mp3",
"0|what time do you study english?": "lessons/5/tts/ce114bdc9e6d.m.mp3",
"0|i'm thirty years old and i'm from da nang.": "lessons/5/tts/f6018fa34765.m.mp3",
"0|my grandfather is eighty years old, and my grandmother is seventy-eight.": "lessons/5/tts/51c4befedd1a.m.mp3",
"0|it's june the twelfth.": "lessons/5/tts/b162f1f16ba3.m.mp3",
"0|it's the twelfth of june.": "lessons/5/tts/d0efaec09452.m.mp3",
"0|we moved here in two thousand and twelve.": "lessons/5/tts/73894c8e972e.m.mp3",
"0|i get up at half past six.": "lessons/5/tts/5f67e61ce88b.m.mp3",
"0|my english class is on monday.": "lessons/5/tts/1a50790e9302.m.mp3",
"0|my sister was born in may.": "lessons/5/tts/901932ecd23c.m.mp3",
"0|it's a quarter past seven.": "lessons/5/tts/d04212e500d0.m.mp3",
"0|the meeting is at half past two.": "lessons/5/tts/e5e522d15974.m.mp3",
"0|it's ten to nine.": "lessons/5/tts/216066eeab3d.m.mp3",
"0|my birthday is on the twenty-first of march.": "lessons/5/tts/7360e199ad70.m.mp3",
"0|her birthday is on the thirtieth of november.": "lessons/5/tts/4e99e1ae104f.m.mp3",
"0|he was born in nineteen ninety-eight.": "lessons/5/tts/5869dfa0d737.m.mp3",
"0|i started this job in twenty eighteen.": "lessons/5/tts/724349048239.m.mp3",
"0|hi, tom! are you free this weekend?": "lessons/5/tts/1260079be838.m.mp3",
"1|yes, i am. what's the plan?": "lessons/5/tts/d6e8c9c0c383.f.mp3",
"0|it's my sister's birthday party on saturday, the twenty-third of june.": "lessons/5/tts/5bc8795f28b8.m.mp3",
"1|great! what time does it start?": "lessons/5/tts/5a545ddad186.f.mp3",
"0|at a quarter past seven in the evening.": "lessons/5/tts/0b8c2c8545a7.m.mp3",
"1|oh, i finish work at half past six, so i can come.": "lessons/5/tts/59ff27faf664.f.mp3",
"0|perfect! and on sunday we have a family lunch at noon.": "lessons/5/tts/18cc53cf7d64.m.mp3",
"1|is that on the same day as your grandmother's birthday?": "lessons/5/tts/2c32e7e350bc.f.mp3",
"0|no, her birthday is on the first of july.": "lessons/5/tts/fdb56ab01e4f.m.mp3",
"1|how old is she?": "lessons/5/tts/5ad71dec1810.f.mp3",
"0|she's eighty on her birthday.": "lessons/5/tts/f9150f50255b.m.mp3",
"1|wow! see you on saturday, then.": "lessons/5/tts/b370ebd3ee4c.f.mp3",
"0|quarter to six": "lessons/5/tts/ff99729ddc4f.m.mp3",
"0|seven o'clock": "lessons/5/tts/2a866c5c8947.m.mp3",
"0|ten past three": "lessons/5/tts/c13ed421d2cb.m.mp3",
"0|half past twelve": "lessons/5/tts/34d7d9cd93cb.m.mp3",
"0|ten to two": "lessons/5/tts/7bd61a190f16.m.mp3",
"0|around seven": "lessons/5/tts/1ab85a403551.m.mp3",
"0|at about half past six": "lessons/5/tts/a619118dd1e9.m.mp3",
"0|usually at noon": "lessons/5/tts/60d20dd4b19d.m.mp3",
"0|in the evening": "lessons/5/tts/54faf1a800c1.m.mp3",
"0|quite late, around midnight": "lessons/5/tts/898d51e60986.m.mp3",
"0|what time do you wake up?": "lessons/5/tts/3f90b18ab530.m.mp3",
"0|i wake up at six o'clock.": "lessons/5/tts/9a32d857ed3c.m.mp3",
"0|i usually wake up around seven.": "lessons/5/tts/3d8a0222a1e9.m.mp3",
"0|i wake up at about half past six.": "lessons/5/tts/021143d6bc0a.m.mp3",
"0|what time do you go to school or work?": "lessons/5/tts/398a0b3e28bb.m.mp3",
"0|i go to work at a quarter to eight.": "lessons/5/tts/acd03301919f.m.mp3",
"0|i usually go to work around half past seven.": "lessons/5/tts/103a15dca5a8.m.mp3",
"0|what time do you have lunch?": "lessons/5/tts/6aaa239e90f0.m.mp3",
"0|i have lunch at twelve o'clock.": "lessons/5/tts/96a343dae23e.m.mp3",
"0|i usually have lunch at noon.": "lessons/5/tts/3550c132a5b5.m.mp3",
"0|i study english in the evening, at about half past seven.": "lessons/5/tts/eb1c59469752.m.mp3",
"0|i study english at ten p.m. every day.": "lessons/5/tts/47a1d987689e.m.mp3",
"0|what time do you go to bed?": "lessons/5/tts/10f2408cc62f.m.mp3",
"0|i go to bed at eleven o'clock.": "lessons/5/tts/52755a4bb5f7.m.mp3",
"0|quite late, around midnight.": "lessons/5/tts/14e0426a2941.m.mp3",
"0|it's monday.": "lessons/5/tts/af483170b9ca.m.mp3",
"0|today is friday.": "lessons/5/tts/e77f360e1654.m.mp3",
"0|it's the twentieth of december.": "lessons/5/tts/abd751948ad4.m.mp3",
"0|it's december the twentieth.": "lessons/5/tts/8549d5bf38bf.m.mp3",
"0|my birthday is on july 21st.": "lessons/5/tts/b9558f3b6159.m.mp3",
"0|it's on the third of march.": "lessons/5/tts/e91eb7674f71.m.mp3",
"0|what is your favorite day of the week?": "lessons/5/tts/784fabdeeb7d.m.mp3",
"0|my favorite day is sunday. i can sleep late.": "lessons/5/tts/fa8a4356a91d.m.mp3",
"0|i like saturday because i don't work.": "lessons/5/tts/9acbf5f57add.m.mp3",
"0|when did you start learning english?": "lessons/5/tts/e63fa6f82453.m.mp3",
"0|i started learning english in september 2025.": "lessons/5/tts/e875390cb89e.m.mp3",
"0|i started in may.": "lessons/5/tts/7ad0bf283695.m.mp3",
"0|i go for a walk at six in the evening.": "lessons/5/tts/81377d3ea0a1.m.mp3",
"0|at about half past five.": "lessons/5/tts/fbb84630eb2c.m.mp3",
"0|what's the date of your birthday?": "lessons/5/tts/799c91fad926.m.mp3",
"0|i wake up at half past six every morning.": "lessons/5/tts/cae678f7ebed.m.mp3",
"0|i get up at six thirty every morning.": "lessons/5/tts/77b985c47767.m.mp3",
"0|my english class starts at a quarter to seven.": "lessons/5/tts/e585bfb57607.m.mp3",
"0|my father was born on the twentieth of april, nineteen seventy.": "lessons/5/tts/40c20d32abce.m.mp3",
"0|my dad was born on april 20th, 1970.": "lessons/5/tts/12bd6d10bf3e.m.mp3",
"0|it's five past ten. i'm late!": "lessons/5/tts/3220b99af13e.m.mp3",
"0|my phone number is zero nine one two, three four five, six seven eight.": "lessons/5/tts/d78c608f0c58.m.mp3",
"0|this shirt is forty-five thousand dong.": "lessons/5/tts/118b5b3aa7b5.m.mp3",
"0|the train leaves at six forty-five.": "lessons/5/tts/b46846bae940.m.mp3",
"0|she moved to hanoi in two thousand and eight.": "lessons/5/tts/7f503e312872.m.mp3",
"0|the class starts on the second of february.": "lessons/5/tts/142056d946e1.m.mp3",
"0|i get up at six fifteen and go to bed at eleven thirty.": "lessons/5/tts/5b233c2cc876.m.mp3",
"0|she was born in 1998.": "lessons/5/tts/06e97070ed43.m.mp3",
"0|i get up at six o'clock.": "lessons/5/tts/c3ef49201e37.m.mp3",
"0|today is the twelfth of may.": "lessons/5/tts/753864978587.m.mp3",
"0|we have english class on monday.": "lessons/5/tts/bf2a032b055c.m.mp3",
"0|what time do you get up?": "lessons/5/tts/d79fe3c20fdd.m.mp3",
"0|the twentieth of june is my birthday.": "lessons/5/tts/ea2c7837bd91.m.mp3"
});
/* TTS-CLIPS-END */
