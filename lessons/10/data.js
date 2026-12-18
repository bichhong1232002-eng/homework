/* ====== DỮ LIỆU BÀI 10 · A TYPICAL DAY ======
   Ảnh: lấy từ slide bài giảng (15 cụm từ, giờ trong ngày) và từ file bài tập cô Hồng đã làm (Making sentences).
   Bài tập của cô giữ nguyên thứ tự và lời văn: Vocabulary check (A Typical Day), Making sentences 1–2, Grammar 1–2, Speaking, Listening 1–2, Writing.
   Tổng 150 câu có điểm. */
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
/* SV(fn) → chạy fn(chủ ngữ, ngôi 3?, sở hữu) cho I / We / They / He / She */
function SV(fn, subs){
  const all = subs || [["I",false,"my"],["We",false,"our"],["They",false,"their"],["He",true,"his"],["She",true,"her"]];
  const out = [];
  all.forEach(function(s){ [].concat(fn(s[0], s[1], s[2])).forEach(function(x){ out.push(x); }); });
  return alt.apply(null, out);
}

/* Riêng bài 10 (theo yêu cầu duyệt bài 17): xuống dòng đoạn văn, ẩn chữ mờ "Type your answer…", checklist dùng hoa 🌸 */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=10(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-10")) return;
  const st = document.createElement("style"); st.id = "theme-10";
  st.textContent = "p{white-space:pre-line}input[placeholder^='Type']::placeholder{color:transparent}ul.check input[type=checkbox]{display:none}ul.check li label::before{content:'\\1F338';margin-right:8px}" +
    "#p4{border:4px dashed #ff9f68;border-radius:26px;background:linear-gradient(135deg,#fff6d6,#ffe3ef 55%,#dff3ff);box-shadow:0 10px 26px rgba(255,140,90,.35);position:relative;overflow:visible;margin-top:34px}#p4 .phead h2{font-size:26px;color:#b3261e}#p4 .phead h2::after{content:' \\1F4D6 \\2615 \\2600\\FE0F';font-size:26px}#p4::before{content:'\\2B50 READING \\2B50';position:absolute;top:-17px;right:26px;background:#ff5d8f;color:#fff;font-weight:800;font-size:15px;letter-spacing:1px;padding:5px 16px;border-radius:99px;transform:rotate(3deg);box-shadow:0 4px 10px rgba(255,93,143,.45);z-index:2}#p4::after{content:'\\1F31E';position:absolute;top:-30px;left:-14px;font-size:46px;transform:rotate(-12deg);z-index:2}#p4 .pbody>.sub:first-child{background:#fffdf3;border:3px solid #ffb86b;border-radius:20px;padding:14px 16px;box-shadow:0 5px 14px rgba(255,160,90,.25)}#p4 .pbody>.sub:first-child h3{text-align:center;font-size:28px;color:#b3261e;margin:4px 0 8px}#p4 .pbody>.sub:first-child p{font-size:19px;line-height:1.9;color:#14213d}#p4 .reading{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:12px}#p4 .reading img{width:calc(20% - 12px);min-width:120px;max-width:170px;height:auto;display:block}#p4 img{border-radius:18px;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.18);transform:rotate(-2deg)}#p4 img:nth-of-type(even){transform:rotate(2deg)}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Wake up",ipa:"/weɪk ʌp/",vi:"thức dậy",ex:"I wake up at six every day.",img:"Wake_up"},
 {w:"Get out of bed",ipa:"/ɡet aʊt əv bɛd/",vi:"ra khỏi giường",ex:"I don't get out of bed before seven.",img:"Get_out_of_bed"},
 {w:"Wash face",ipa:"/wɒʃ feɪs/",vi:"rửa mặt",ex:"I wash my face with cold water.",img:"Wash_face"},
 {w:"Brush my teeth",ipa:"/brʌʃ maɪ tiːθ/",vi:"đánh răng",ex:"I brush my teeth twice a day.",img:"Brush_my_teeth"},
 {w:"Get dressed",ipa:"/ɡet drɛst/",vi:"mặc quần áo",ex:"He gets dressed and has breakfast.",img:"Get_dressed"},
 {w:"Start work",ipa:"/stɑːt wɜːk/",vi:"bắt đầu làm việc",ex:"We start work at eight o'clock.",img:"Start_work"},
 {w:"Check emails",ipa:"/tʃɛk ɪˈmeɪlz/",vi:"kiểm tra email",ex:"I check my emails first.",img:"Check_emails"},
 {w:"Finish work",ipa:"/ˈfɪnɪʃ wɜːk/",vi:"tan làm, xong việc",ex:"He finishes work at five.",img:"Finish_work"},
 {w:"Have a coffee",ipa:"/hæv ə ˈkɒfi/",vi:"uống cà phê",ex:"She has a coffee at ten.",img:"Have_a_coffee"},
 {w:"Go to the gym",ipa:"/ɡəʊ tə ðə dʒɪm/",vi:"đi tập gym",ex:"I go to the gym twice a week.",img:"Go_to_the_gym"},
 {w:"Cook dinner",ipa:"/kʊk ˈdɪnə/",vi:"nấu bữa tối",ex:"My wife cooks dinner every evening.",img:"Cook_dinner"},
 {w:"Wash the dishes",ipa:"/wɒʃ ðə ˈdɪʃɪz/",vi:"rửa bát",ex:"I wash the dishes after dinner.",img:"Wash_the_dishes"},
 {w:"Do housework",ipa:"/duː ˈhaʊswɜːk/",vi:"làm việc nhà",ex:"We do housework on Sundays.",img:"Do_housework"},
 {w:"Take a shower",say:"take a shower",ipa:"/teɪk ə ˈʃaʊə/",vi:"tắm vòi sen (have / take a shower)",ex:"I take a shower before work.",img:"Take_a_shower"},
 {w:"Go to bed",ipa:"/ɡəʊ tə bɛd/",vi:"đi ngủ",ex:"I go to bed at half past ten.",img:"Go_to_bed"}
];

const PHRASES = [
 ["","What do you do every day?","Hằng ngày bạn làm gì?"],
 ["","What time do you get up?","Bạn thức dậy lúc mấy giờ?"],
 ["","I usually get up at six.","Tôi thường dậy lúc sáu giờ."],
 ["","How do you go to work?","Bạn đi làm bằng gì?"],
 ["","I go to work by motorbike.","Tôi đi làm bằng xe máy."],
 ["","What time do you finish work?","Bạn tan làm lúc mấy giờ?"],
 ["","How often do you go to the gym?","Bạn có hay đi tập gym không?"],
 ["","What do you do after work?","Sau giờ làm bạn làm gì?"],
 ["","I'm a morning person.","Tôi là người của buổi sáng (dậy sớm)."],
 ["","I'm a night person.","Tôi là người thích thức khuya."],
 ["","I hardly ever eat breakfast.","Tôi hầu như không ăn sáng."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Daily activities · Hoạt động hằng ngày",words:VOCAB.map(v=>v.w)},
 {type:"dialogs",c:"sky",title:"Let's talk",groups:[
   {title:"In the morning",lines:[["A","What do you do in the morning?"],["B","I usually wake up, brush my teeth and take a shower."],["A","What time do you get up?"],["B","I get up at six."]]},
   {title:"In the evening",lines:[["A","What do you do in the evening?"],["B","I usually cook dinner and wash the dishes."],["A","What time do you go to bed?"],["B","I go to bed at ten thirty."]]}
 ]},
 {type:"images",c:"mint",title:"Times of the day · Các thời điểm trong ngày",images:[{src:"At_dawn.jpg",alt:"at dawn – lúc bình minh"},{src:"At_noon.jpg",alt:"at noon – vào buổi trưa"},{src:"At_dusk.jpg",alt:"at dusk – lúc hoàng hôn"},{src:"At_midnight.jpg",alt:"at midnight – vào nửa đêm"}],note:"at dawn · at noon · at dusk · at midnight"},
 {type:"compare",c:"peach",title:"do and make · Phân biệt do / make",items:[
   ["do","làm một việc có sẵn, việc lặp lại","do housework · do the dishes · do the laundry"],
   ["make","tạo ra một thứ mới","make a cake · make dinner · make a cup of tea"]
 ]},
 {type:"grammar",c:"lemon",title:"Present Simple · Thì hiện tại đơn",items:[
   {rule:"(+) S + V(s/es) + O",ex:["She goes to work at 7 a.m. every day.","I brush my teeth twice a day."],note:"Dùng cho thói quen, lịch trình và sự thật hiển nhiên."},
   {rule:"(–) S + don't / doesn't + V1 + O",ex:["She doesn't go to work at 7 a.m.","They don't drink coffee every morning."],note:"Sau doesn't dùng V1 (không thêm s): She doesn't go."},
   {rule:"(?) Do / Does + S + V1 + O?",ex:["Does she go to work at 7 a.m.? – Yes, she does.","Do they go to the gym? – No, they don't."]},
   {rule:"(?) Wh- / How + do / does + S + V1 + O?",ex:["Where does she go at 7 a.m.? – She goes to work.","What time do you get up?"]}
 ]},
 {type:"table",c:"sky",title:"Adding -s / -es · Thêm s / es sau he, she, it",table:{head:["Rule","Verb form","Example"],rows:[
   ["Verbs ending in o, s, ch, x, sh","V + es","He washes clothes every weekend."],
   ["Most other verbs","V + s","He waters the flowers in the afternoon."],
   ["Consonant + y","y → ies","She studies English very well."],
   ["Vowel + y","V + s","He plays football with his friend."],
   ["have","has","She has lunch at noon."]]},note:"I, you, we, they → V1 (do / don't). He, she, it → Vs/es (does / doesn't)."},
 {type:"table",c:"peach",title:"Time expressions · Trạng từ tần suất",table:{head:["Word","Nghĩa","Example"],rows:[
   ["always","luôn luôn (100%)","We always have dinner together."],["usually","thường xuyên","She usually gets up at 6:00 a.m."],["often","thường","I often check my emails."],
   ["sometimes","thỉnh thoảng","I sometimes do the laundry."],["occasionally","đôi khi","He occasionally goes to the gym."],["rarely","hiếm khi","They rarely eat out."],
   ["hardly ever","hầu như không bao giờ","I hardly ever watch TV."],["never","không bao giờ (0%)","He never drinks coffee."],
   ["every day / every Monday","mỗi ngày / mỗi thứ Hai","I go to work every day."],["once / twice / three times a week","một / hai / ba lần một tuần","Tom studies English three times a week."]]}},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about your day",phrases:PHRASES}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Daily Activities",tvi:"Từ vựng: Hoạt động hằng ngày",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Look and choose",noPrompt:true,d:"Choose the correct phrase for each picture.",items:[
   {t:"mcq",id:"1b1",img:"Wake_up",q:"",o:["Wake up","Get out of bed","Go to bed"],a:0,compact:true,e:"Wake up = thức dậy."},
   {t:"mcq",id:"1b2",img:"Wash_face",q:"",o:["Brush my teeth","Wash face","Take a shower"],a:1,compact:true,e:"Wash face = rửa mặt."},
   {t:"mcq",id:"1b3",img:"Brush_my_teeth",q:"",o:["Wash face","Get dressed","Brush my teeth"],a:2,compact:true,e:"Brush my teeth = đánh răng."},
   {t:"mcq",id:"1b4",img:"Get_dressed",q:"",o:["Get dressed","Get out of bed","Do housework"],a:0,compact:true,e:"Get dressed = mặc quần áo."},
   {t:"mcq",id:"1b5",img:"Check_emails",q:"",o:["Start work","Finish work","Check emails"],a:2,compact:true,e:"Check emails = kiểm tra email."},
   {t:"mcq",id:"1b6",img:"Have_a_coffee",q:"",o:["Have a coffee","Cook dinner","Wash the dishes"],a:0,compact:true,e:"Have a coffee = uống cà phê."},
   {t:"mcq",id:"1b7",img:"Go_to_the_gym",q:"",o:["Do housework","Go to the gym","Finish work"],a:1,compact:true,e:"Go to the gym = đi tập gym."},
   {t:"mcq",id:"1b8",img:"Wash_the_dishes",q:"",o:["Cook dinner","Take a shower","Wash the dishes"],a:2,compact:true,e:"Wash the dishes = rửa bát."}
  ]},
  {sub:"1C · Match",items:[
   {t:"match",id:"1c",pairs:["Start work","Cook dinner","Do housework","Take a shower","Go to bed","Finish work"]}
  ]},
  {sub:"1D · Spelling",d:"Write the missing word. Tap 💡 for a hint.",items:[
   {t:"type",id:"1d1",q:"brush my t____",ans:["teeth"],hint:"răng",e:"brush my teeth."},
   {t:"type",id:"1d2",q:"wash the d_____",ans:["dishes"],hint:"bát đĩa",e:"wash the dishes."},
   {t:"type",id:"1d3",q:"check e_____",ans:["emails"],hint:"thư điện tử",e:"check emails."},
   {t:"type",id:"1d4",q:"do house____",ans:["housework"],hint:"việc nhà",e:"do housework."},
   {t:"type",id:"1d5",q:"have a c_____",ans:["coffee"],hint:"cà phê",e:"have a coffee."},
   {t:"type",id:"1d6",q:"go to the g__",ans:["gym"],hint:"phòng tập",e:"go to the gym."}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,d:"Tap 🔊 and write the phrase you hear.",items:[
   {t:"type",id:"1e1",say:"wake up",q:"",ans:["wake up"],e:"wake up."},
   {t:"type",id:"1e2",say:"get dressed",q:"",ans:["get dressed"],e:"get dressed."},
   {t:"type",id:"1e3",say:"brush my teeth",q:"",ans:["brush my teeth"],e:"brush my teeth."},
   {t:"type",id:"1e4",say:"check emails",q:"",ans:["check emails","check email","check my emails"],e:"check emails."},
   {t:"type",id:"1e5",say:"wash the dishes",q:"",ans:["wash the dishes","wash dishes"],e:"wash the dishes."},
   {t:"type",id:"1e6",say:"go to bed",q:"",ans:["go to bed"],e:"go to bed."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"I wake up at six, brush my teeth and get dressed.",q:"“I wake up at six, brush my teeth and get dressed.”",o:["Tôi thức dậy lúc sáu giờ, đánh răng và mặc quần áo.","Tôi thức dậy lúc bảy giờ, đánh răng và mặc quần áo.","Tôi thức dậy lúc sáu giờ, rửa mặt và mặc quần áo."],a:0,e:"wake up = thức dậy; brush my teeth = đánh răng; get dressed = mặc quần áo."},
   {t:"mcq",id:"1f2",say:"She has a coffee and checks her emails before she starts work.",q:"“She has a coffee and checks her emails before she starts work.”",o:["Cô ấy uống cà phê và kiểm tra email trước khi bắt đầu làm việc.","Cô ấy uống cà phê và kiểm tra email sau khi bắt đầu làm việc.","Cô ấy uống trà và kiểm tra email trước khi bắt đầu làm việc."],a:0,e:"before = trước khi; starts work = bắt đầu làm việc."},
   {t:"mcq",id:"1f3",say:"My husband usually washes the dishes after dinner.",q:"“My husband usually washes the dishes after dinner.”",o:["Chồng tôi thường rửa bát sau bữa tối.","Chồng tôi thường rửa bát trước bữa tối.","Chồng tôi hiếm khi rửa bát sau bữa tối."],a:0,e:"usually = thường; washes the dishes = rửa bát."},
   {t:"type",id:"1f4",q:"Tôi thường đi tập gym sau giờ làm.",ans:alt("I usually go to the gym after work","After work I usually go to the gym","I usually go to the gym after I finish work"),hint:"usually · go to the gym",e:"I usually go to the gym after work."},
   {t:"type",id:"1f5",q:"Mỗi tối tôi nấu bữa tối cho cả gia đình.",ans:alt("I cook dinner for my {whole |}family every {evening|night}","Every {evening|night} I cook dinner for my {whole |}family","I cook dinner for {my|the} {whole |}family every {evening|night}"),hint:"cook dinner · every evening",e:"I cook dinner for my family every evening."},
   {t:"type",id:"1f6",q:"Anh ấy tắm rồi mặc quần áo.",ans:alt("He {takes|has} a shower and gets dressed","He {takes|has} a shower and then gets dressed","He {takes|has} a shower, then gets dressed"),hint:"takes a shower · gets dressed",e:"He takes a shower and gets dressed."},
   {t:"type",id:"1f7",q:"Tôi đi ngủ lúc mười giờ rưỡi.",ans:alt("I go to bed at {half past ten|ten thirty|10:30|10.30|1030|half past 10}"),hint:"go to bed at …",e:"I go to bed at half past ten."},
   {t:"mcq",id:"1f8",say:"My sister is a nurse. She finishes work at six and cooks dinner for her kids.",q:"“My sister is a nurse. She finishes work at six and cooks dinner for her kids.”",o:["Chị tôi là y tá. Chị ấy tan làm lúc sáu giờ và nấu bữa tối cho các con.","Chị tôi là bác sĩ. Chị ấy tan làm lúc sáu giờ và nấu bữa tối cho các con.","Chị tôi là y tá. Chị ấy tan làm lúc năm giờ và nấu bữa tối cho các con."],a:0,e:"nurse – Bài 9 (Jobs); sister, kids – Bài 6 (Family); finishes work / cooks dinner – Bài 10."},
   {t:"mcq",id:"1f9",say:"Our apartment has a small kitchen, so I wash the dishes by hand every night.",q:"“Our apartment has a small kitchen, so I wash the dishes by hand every night.”",o:["Căn hộ của chúng tôi có bếp nhỏ nên tôi rửa bát bằng tay mỗi tối.","Căn hộ của chúng tôi có bếp nhỏ nên tôi rửa bát bằng máy mỗi tối.","Căn hộ của chúng tôi có bếp nhỏ nên tôi rửa bát bằng tay mỗi sáng."],a:0,e:"apartment, kitchen – Bài 8 (My home); wash the dishes – Bài 10."},
   {t:"type",id:"1f10",q:"Chồng tôi là kỹ sư. Anh ấy bắt đầu làm việc lúc tám giờ sáng.",ans:alt("My husband is an engineer. He starts work at {eight|8} {a.m.|am|in the morning|o'clock}","My husband is an engineer and he starts work at {eight|8} {a.m.|am|in the morning|o'clock}"),hint:"engineer · starts work",e:"engineer – Bài 9 (Jobs); starts work at eight – Bài 10."},
   {t:"type",id:"1f11",q:"Bố mẹ tôi thức dậy lúc năm giờ rưỡi mỗi sáng.",ans:alt("My parents {wake up|get up} at {half past five|five thirty|5:30|5.30|530|half past 5} every morning","Every morning my parents {wake up|get up} at {half past five|five thirty|5:30|5.30|530|half past 5}"),hint:"parents · half past five",e:"parents – Bài 6 (Family); time – Bài 5; wake up – Bài 10."},
   {t:"type",id:"1f12",q:"Phòng tắm của tôi ở tầng hai. Tôi tắm lúc bảy giờ.",ans:alt("My bathroom is on the second floor. I {take|have} a shower at {seven|7|7:00|7 o'clock|seven o'clock}","My bathroom is on the second floor and I {take|have} a shower at {seven|7|7:00|7 o'clock|seven o'clock}"),hint:"bathroom · second floor",e:"bathroom, floor – Bài 8 (My home); time – Bài 5; take a shower – Bài 10."}
  ]},
  {sub:"1G · Vocabulary check: A Typical Day",d:"Complete the sentences with the correct phrases: get up – take a shower – get dressed – leave for work – catch the bus – have lunch – finish work – pick up my children – cook dinner – do the laundry – relax – go to bed.",items:[
   {t:"cloze",id:"1g",text:"I usually {{get up}} at 6:00 a.m. First, I {{take a shower|have a shower}} and then {{get dressed}}. At 7:00 a.m., I {{leave for work}}. I usually {{catch the bus|take the bus}} to get to my office on time.\nAt around 12:00 p.m., I {{have lunch}} at a restaurant near my office. I {{finish work}} at 5:00 p.m. After work, I {{pick up my children}} from school. When we get home, I {{cook dinner}} for my family. After dinner, I sometimes {{do the laundry}} if there are many dirty clothes. Then, I spend some time with my family and {{relax}} by watching TV or reading a book. Finally, I {{go to bed}} at around 10:30 p.m.",e:"Present Simple: I + V1."}
  ]},
  {sub:"1H · Answer the questions",d:"Answer the questions about the writer in “A Typical Day”.",items:[
   {t:"type",id:"1h1",q:"What time does the writer get up?",ans:alt("{She|He|The writer} gets up at {6:00|6|six|6 o'clock|six o'clock} {a.m.|am|}","At {6:00|6|six|6 o'clock|six o'clock} {a.m.|am|}","{6:00|6|six} {a.m.|am|}"),hint:"6:00 a.m.",e:"The writer gets up at 6:00 a.m."},
   {t:"type",id:"1h2",q:"What time does the writer finish work?",ans:alt("{She|He|The writer} finishes work at {5:00|5|five|5 o'clock|five o'clock} {p.m.|pm|}","At {5:00|5|five|5 o'clock|five o'clock} {p.m.|pm|}","{5:00|5|five} {p.m.|pm|}"),hint:"5:00 p.m.",e:"The writer finishes work at 5:00 p.m."},
   {t:"type",id:"1h3",q:"Who does the writer pick up after work?",ans:alt("{She|He|The writer} picks up {her|his|the|their} {children|kids}","{Her|His|The} {children|kids}","{Her|His|The} {children|kids} from school","{She|He|The writer} picks up {her|his|the} {children|kids} from school"),hint:"…’s children",e:"The writer picks up the children (from school)."},
   {t:"type",id:"1h4",q:"What does the writer do after dinner?",ans:alt("{She|He|The writer} {sometimes |}does the laundry","{Does|Do} the laundry","{She|He|The writer} {sometimes |}does the laundry if there are many dirty clothes","{She|He|The writer} {sometimes |}does the laundry and spends some time with {her|his} family"),hint:"do the laundry",e:"The writer sometimes does the laundry after dinner."},
   {t:"type",id:"1h5",q:"How does the writer relax in the evening?",ans:alt("{She|He|The writer} relaxes by watching TV or reading a book","By watching TV or reading a book","{She|He|The writer} watches TV or reads a book","Watching TV or reading a book","{She|He|The writer} reads a book"),hint:"by + Ving",e:"The writer relaxes by watching TV or reading a book."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures: Present Simple",tvi:"Ngữ pháp: Thì hiện tại đơn",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"(+) S + V(s/es) + O",vi:"I / you / we / they + V1 · he / she / it + Vs/es",ex:"She goes to work at 7 a.m. every day."},
   {en:"(–) S + don't / doesn't + V1 + O",vi:"phủ định: sau doesn't dùng V1",ex:"She doesn't go to work at 7 a.m."},
   {en:"(?) Do / Does + S + V1 + O?",vi:"câu hỏi Yes / No",ex:"Does she go to work at 7 a.m.? – Yes, she does."},
   {en:"(?) Wh- / How + do / does + S + V1 + O?",vi:"câu hỏi có từ để hỏi",ex:"Where does she go at 7 a.m.? – She goes to work."},
   {en:"o, s, ch, x, sh → +es",vi:"thêm es sau he / she / it",ex:"washes · watches · goes"},
   {en:"consonant + y → ies",vi:"đổi y thành ies",ex:"She studies English very well."},
   {en:"have → has",vi:"bất quy tắc",ex:"She has lunch at noon."},
   {en:"always · usually · often · sometimes · rarely · hardly ever · never",vi:"trạng từ tần suất (đứng trước động từ thường)",ex:"We always have dinner together."},
   {en:"every day · once / twice / three times a week",vi:"cụm chỉ tần suất (đứng cuối câu)",ex:"Tom studies English three times a week."}
  ]},
  {sub:"2A · Make questions for the underlined information",d:"Write a question for the information in the cue.",items:[
   {t:"type",id:"2a1",q:"I get up at 5:30 a.m. every day.",qvi:"Hỏi về: lúc mấy giờ",ans:alt("What time do you get up {every day|}","What time do you {usually |}get up"),hint:"What time … ?",e:"What time do you get up every day?"},
   {t:"type",id:"2a2",q:"My husband goes to work by motorbike.",qvi:"Hỏi về: bằng phương tiện gì",ans:alt("How does your husband go to work","How does your husband get to work"),hint:"How … ?",e:"How does your husband go to work?"},
   {t:"type",id:"2a3",q:"She works in a hospital.",qvi:"Hỏi về: ở đâu",ans:alt("Where does she work"),hint:"Where … ?",e:"Where does she work?"},
   {t:"type",id:"2a4",q:"They have lunch at a nearby restaurant.",qvi:"Hỏi về: ở đâu",ans:alt("Where do they have lunch"),hint:"Where … ?",e:"Where do they have lunch?"},
   {t:"type",id:"2a5",q:"My boss has meetings twice a week.",qvi:"Hỏi về: tần suất",ans:alt("How often does your boss have {meetings|a meeting}"),hint:"How often … ?",e:"How often does your boss have meetings?"},
   {t:"type",id:"2a6",q:"He does the laundry at weekends.",qvi:"Hỏi về: khi nào",ans:alt("When does he do the laundry"),hint:"When … ?",e:"When does he do the laundry?"},
   {t:"type",id:"2a7",q:"I usually go grocery shopping on Sunday mornings.",qvi:"Hỏi về: khi nào",ans:alt("When do you {usually |}go grocery shopping"),hint:"When … ?",e:"When do you usually go grocery shopping?"},
   {t:"type",id:"2a8",q:"My parents go to bed at 10 p.m.",qvi:"Hỏi về: lúc mấy giờ",ans:alt("What time do your parents go to bed"),hint:"What time … ?",e:"What time do your parents go to bed?"}
  ]},
  {sub:"2B · Put the verbs in brackets into the correct form",d:"Write the correct form. In sentences with two gaps, write BOTH words (e.g. “does have”).",items:[
   {t:"type",id:"2b1",q:"My wife ____ (do) the laundry twice a week.",ans:["does"],hint:"my wife = she",e:"does the laundry."},
   {t:"type",id:"2b2",q:"They ____ (relax) at home after work.",ans:["relax"],hint:"they → V1",e:"They relax at home after work."},
   {t:"type",id:"2b3",q:"My father ____ (watch) TV in the evening.",ans:["watches"],hint:"watch + es",e:"watches TV."},
   {t:"type",id:"2b4",q:"Anna ____ (not / catch) the bus to work.",ans:alt("doesn't catch","does not catch"),hint:"doesn't + V1",e:"Anna doesn't catch the bus to work."},
   {t:"type",id:"2b5",q:"____ your husband ____ (pick up) the children after work?",ans:["does pick up"],hint:"Does + S + V1",e:"Does your husband pick up the children after work?"},
   {t:"type",id:"2b6",q:"____ she ____ (have) lunch at the office?",ans:["does have"],hint:"Does + S + V1",e:"Does she have lunch at the office?"},
   {t:"type",id:"2b7",q:"What time ____ your parents ____ (get up)?",ans:["do get up"],hint:"your parents = they → do",e:"What time do your parents get up?"},
   {t:"type",id:"2b8",q:"How often ____ he ____ (do) the laundry?",ans:["does do"],hint:"he → does + V1",e:"How often does he do the laundry?"}
  ]},
  {sub:"2C · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2c1",q:"study → She ___ English every night.",o:["studys","studies","studyes"],a:1,compact:true,e:"Phụ âm + y → ies: studies."},
   {t:"mcq",id:"2c2",q:"watch → He ___ TV in the evening.",o:["watchs","watches","watchies"],a:1,compact:true,e:"Tận cùng ch → +es: watches."},
   {t:"mcq",id:"2c3",q:"My brother ___ to the gym twice a week.",o:["goes","go","going"],a:0,compact:true,e:"My brother = he → goes."},
   {t:"mcq",id:"2c4",q:"___ she work in a bank?",o:["Does","Do","Is"],a:0,compact:true,e:"She → Does she + V1?"},
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Morning or Night Person?",tvi:"Nghe: Người của buổi sáng hay buổi tối?",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Exercise 1: Conversation 1",d:"Tap ▶ Play conversation and listen. Circle the correct statement.",dialog:[
   ["A","Hey, Sandra, do you want to go to the movies tonight?"],["B","Maybe… what time?"],["A","How about the nine fifteen show?"],
   ["B","Oh, that's too late for me… I usually go to bed at eight thirty."],["A","So early?"],["B","Yeah… I have to get up at five a.m. to study before school."],
   ["A","Five a.m.? Why don't you study at night?"],["B","I don't like to stay up late. I'm a morning person."]
  ],items:[
   {t:"mcq",id:"3a1",q:"1.",o:["Sandra studies before school.","Sandra studies at night."],a:0,compact:true,e:"“I have to get up at five a.m. to study before school.”"}
  ]},
  {sub:"3A · Exercise 1: Conversation 2",d:"Listen and circle the correct statement.",dialog:[
   ["A","You look tired, John."],["B","Yeah, well. I'm always tired."],["A","Really? What time do you go to bed?"],
   ["B","Usually around midnight. I like to stay up late. But I have to get up at six fifteen to go to work."]
  ],items:[
   {t:"mcq",id:"3a2",q:"2.",o:["John looks happy.","John looks tired."],a:1,compact:true,e:"“You look tired, John.” – “I'm always tired.”"}
  ]},
  {sub:"3A · Exercise 1: Conversation 3",d:"Listen and circle the correct statement.",dialog:[
   ["A","Do you want to go running tomorrow morning, Sam?"],["B","It depends… what time?"],["A","How about six o'clock?"],
   ["B","Six o'clock? I don't get up until around nine thirty!"],["A","Wow, you get a lot of sleep!"],["B","Not really… I usually stay up until about three in the morning."]
  ],items:[
   {t:"mcq",id:"3a3",q:"3.",o:["Sam usually goes running in the morning.","Sam usually sleeps late in the morning."],a:1,compact:true,e:"“I don't get up until around nine thirty.”"}
  ]},
  {sub:"3A · Exercise 1: Conversation 4",d:"Listen and circle the correct statement.",dialog:[
   ["A","Are you a morning person or a night person, Grace?"],["B","Oh, definitely a night person."],["A","Really?"],
   ["B","Yeah, I can't fall asleep before midnight. I usually go to bed around one a.m."],["A","Huh. Do you sleep late in the morning?"],["B","Not really. I usually get up at a quarter to eight."]
  ],items:[
   {t:"mcq",id:"3a4",q:"4.",o:["Grace is a night person.","Grace is a morning person."],a:0,compact:true,e:"“Oh, definitely a night person.”"}
  ]},
  {sub:"3A · Exercise 1: Conversation 5",d:"Listen and circle the correct statement.",dialog:[
   ["A","Did you watch the eleven o'clock news last night, Mia?"],["B","No… I was asleep. I usually go to bed around ten."],["A","Ten o'clock? That's pretty early, isn't it?"],
   ["B","Yeah, well, I'd like to stay up later… but I have to get up at six a.m. to go to work."]
  ],items:[
   {t:"mcq",id:"3a5",q:"5.",o:["Mia gets up early to go to work.","Mia gets up early to take a walk."],a:0,compact:true,e:"“I have to get up at six a.m. to go to work.”"}
  ]},
  {sub:"3A · Exercise 1: Conversation 6",d:"Listen and circle the correct statement.",dialog:[
   ["A","Hi, James, what's new?"],["B","Well, I got a new job a few weeks ago."],["A","Really? Congratulations! How do you like it?"],
   ["B","Well, it's great, except for the hours. I work the night shift."],["A","Oh, no! When do you sleep?"],
   ["B","Well, I go to bed at eight in the morning. I sleep all day, and get up at four in the afternoon."]
  ],items:[
   {t:"mcq",id:"3a6",q:"6.",o:["James likes his new job.","James likes working at night."],a:0,compact:true,e:"“It's great, except for the hours.” James likes his job, but not the night shift."}
  ]},
  {sub:"3B · Exercise 2: Speaker 1",d:"Listen. Are these statements true or false?",dialog:[
   ["Peter","I'm a morning person. I usually get up at seven o'clock. I like to have breakfast with my family and then go to work. I usually finish work at five p.m. and I like to go home and cook dinner. I usually go to bed at ten thirty."]
  ],items:[
   {t:"mcq",id:"3b1",q:"1a. Peter works before breakfast.",o:["True","False"],a:1,compact:true,e:"Peter has breakfast with his family and then goes to work."},
   {t:"mcq",id:"3b2",q:"1b. Peter goes to work at 7:00 in the morning.",o:["True","False"],a:0,compact:true,e:"Đáp án theo đề của cô."},
   {t:"mcq",id:"3b3",q:"1c. Peter takes the newspaper on the subway.",o:["True","False"],a:1,compact:true,e:"Bài nghe không nhắc đến báo hay tàu điện ngầm."}
  ]},
  {sub:"3B · Exercise 2: Speaker 2",d:"Listen. Are these statements true or false?",dialog:[
   ["Amelia","I'm a night person. I usually get up at nine o'clock. I don't like to have breakfast. I usually have coffee and go to work. I usually finish work at six p.m. and I like to go to the gym. I usually go to bed at midnight."]
  ],items:[
   {t:"mcq",id:"3b4",q:"2a. Peter drives to work with her husband.",o:["True","False"],a:0,compact:true,e:"Đáp án theo đề của cô."},
   {t:"mcq",id:"3b5",q:"2b. Peter is on the bus with her family.",o:["True","False"],a:1,compact:true,e:"Đáp án theo đề của cô."},
   {t:"mcq",id:"3b6",q:"2c. Peter takes video games for half an hour every day.",o:["True","False"],a:1,compact:true,e:"Đáp án theo đề của cô."}
  ]},
  {sub:"3B · Exercise 2: Speaker 3",d:"Listen. Are these statements true or false?",dialog:[
   ["Charlie","I'm a morning person. I usually get up at six o'clock. I like to run in the morning and then have breakfast. I usually go to work at eight o'clock and I finish work at four p.m. I like to read books in the evening. I usually go to bed at ten o'clock."]
  ],items:[
   {t:"mcq",id:"3b7",q:"3a. Peter has a job.",o:["True","False"],a:1,compact:true,e:"Đáp án theo đề của cô."},
   {t:"mcq",id:"3b8",q:"3b. Peter has a big lunch.",o:["True","False"],a:0,compact:true,e:"Đáp án theo đề của cô."},
   {t:"mcq",id:"3b9",q:"3c. Peter has a dinner.",o:["True","False"],a:0,compact:true,e:"Đáp án theo đề của cô."}
  ]},
  {sub:"3C · Dictation: fill in the missing words",d:"Tap ▶ Play conversation and listen to the three speakers. Write ONE missing word in each gap.",dialog:[
   ["Peter","I'm a morning person. I usually get up at seven o'clock. I like to have breakfast with my family and then go to work. I usually finish work at five p.m. and I like to go home and cook dinner. I usually go to bed at ten thirty."],
   ["Amelia","I'm a night person. I usually get up at nine o'clock. I don't like to have breakfast. I usually have coffee and go to work. I usually finish work at six p.m. and I like to go to the gym. I usually go to bed at midnight."],
   ["Charlie","I'm a morning person. I usually get up at six o'clock. I like to run in the morning and then have breakfast. I usually go to work at eight o'clock and I finish work at four p.m. I like to read books in the evening. I usually go to bed at ten o'clock."]
  ],items:[
   {t:"cloze",id:"3c",text:"Peter: I'm a morning person. I usually get up at {{seven|7}} o'clock. I like to have {{breakfast}} with my family and then go to {{work}}. I usually {{finish}} work at five p.m. and I like to go home and {{cook}} dinner. I usually go to {{bed}} at ten thirty.\nAmelia: I'm a night person. I usually get up at {{nine|9}} o'clock. I don't like to have breakfast. I usually have {{coffee}} and go to work. I usually finish work at {{six|6}} p.m. and I like to go to the {{gym}}. I usually go to bed at {{midnight}}.\nCharlie: I'm a {{morning}} person. I usually get up at {{six|6}} o'clock. I like to {{run}} in the morning and then have breakfast. I usually go to work at {{eight|8}} o'clock and I finish work at {{four|4}} p.m. I like to {{read}} books in the evening. I usually go to bed at {{ten|10}} o'clock.",e:"Present Simple: I usually …"}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: Nam's Typical Day",tvi:"Đọc hiểu: Một ngày của anh Nam",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Nam's typical day",images:[{src:"Read_1.jpg",alt:"brush my teeth"},{src:"Read_2.jpg",alt:"wash face"},{src:"Read_3.jpg",alt:"have breakfast"},{src:"Read_4.jpg",alt:"get dressed"},{src:"Read_5.jpg",alt:"relax"}],d:"Nam is a bank clerk. He gets up at 5:45 a.m. every day and goes for a run in the park. Then he takes a shower and has breakfast with his wife. He leaves home at 7:15 and catches the bus to the bank. He starts work at 8:00 and has lunch with his colleagues at noon. He finishes work at 5:00 p.m. and goes to the gym twice a week. In the evening, he cooks dinner and his wife washes the dishes. He never goes to bed after 10:30 p.m. because he is a morning person.",items:[
   {t:"mcq",id:"4a1",q:"How does Nam go to work?",o:["By bus","By motorbike","On foot"],a:0,compact:true,e:"“catches the bus to the bank.”"},
   {t:"mcq",id:"4a2",q:"What time does Nam start work?",o:["At 7:15","At 8:00","At noon"],a:1,compact:true,e:"“He starts work at 8:00.”"},
   {t:"mcq",id:"4a3",q:"Nam goes to the gym every day.",o:["True","False"],a:1,compact:true,e:"Anh ấy đi gym hai lần một tuần (twice a week)."},
   {t:"mcq",id:"4a4",q:"Who washes the dishes in the evening?",o:["Nam","His wife","His colleagues"],a:1,compact:true,e:"“his wife washes the dishes.”"}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Making Sentences",tvi:"Đặt câu",tag:"Trung bình",short:"Sentences",blocks:[
  {sub:"5A · Look at the pictures and make sentences using the English prompts",d:"Write a full sentence with each prompt. Use the Present Simple. Start with I, we, they, he or she. Tap 💡 for a hint.",images:[{src:"making_en.jpg",alt:"Pictures 1–4"}],items:[
   {t:"type",id:"5a1",q:"1. wake up / take a shower / at 6:00 a.m.",ans:SV(function(p,t){var w=t?"wakes":"wake",k=t?"takes":"take";return [p+" "+w+" up and "+k+" a shower at 6:00 a.m.",p+" "+w+" up and "+k+" a shower at 6 a.m.",p+" "+w+" up at 6:00 a.m. and "+k+" a shower",p+" "+w+" up at 6 a.m. and "+k+" a shower"];}),hint:"I wake up and take a shower at 6:00 a.m.",e:"I wake up and take a shower at 6:00 a.m."},
   {t:"type",id:"5a2",q:"2. work / from Monday to Friday / in an office",ans:SV(function(p,t){var w=t?"works":"work";return [p+" "+w+" in an office from Monday to Friday",p+" "+w+" from Monday to Friday in an office"];}),hint:"I work … from Monday to Friday",e:"I work in an office from Monday to Friday."},
   {t:"type",id:"5a3",q:"3. go grocery shopping / after work / twice a week",ans:SV(function(p,t){var w=t?"goes":"go";return [p+" "+w+" grocery shopping after work twice a week",p+" "+w+" grocery shopping twice a week after work"];}),hint:"I go grocery shopping …",e:"I go grocery shopping after work twice a week."},
   {t:"type",id:"5a4",q:"4. cook dinner / for my family / every evening",ans:SV(function(p,t,pos){var w=t?"cooks":"cook";return [p+" "+w+" dinner for "+pos+" family every evening",p+" "+w+" dinner every evening for "+pos+" family","Every evening "+p.toLowerCase()+" "+w+" dinner for "+pos+" family"].map(function(s){return s.replace(/^Every evening i /,"Every evening I ");});}),hint:"I cook dinner for my family …",e:"I cook dinner for my family every evening."}
  ]},
  {sub:"5B · Look at the pictures and make sentences using the Vietnamese prompts",d:"Write a full sentence in English. Use the Present Simple. Start with I, we, they, he or she. Tap 💡 for a hint.",images:[{src:"making_vi.jpg",alt:"Pictures 1–4"}],items:[
   {t:"type",id:"5b1",q:"1. đi làm / bằng xe máy / mỗi buổi sáng",ans:SV(function(p,t){var w=t?"goes":"go";return [p+" "+w+" to work by {motorbike|motorcycle|scooter} every morning",p+" "+w+" to work every morning by {motorbike|motorcycle|scooter}","Every morning "+p.toLowerCase()+" "+w+" to work by {motorbike|motorcycle|scooter}"].map(function(s){return s.replace(/^Every morning i /,"Every morning I ");});}),hint:"go to work by motorbike",e:"I go to work by motorbike every morning."},
   {t:"type",id:"5b2",q:"2. tham gia cuộc họp / vào lúc 9 giờ sáng / mỗi thứ Hai",ans:SV(function(p,t){var w=t?"attends":"attend",j=t?"joins":"join",h=t?"has":"have";var tm="{9 a.m.|9:00 a.m.|9 am|9:00 am|nine a.m.|nine o'clock}";return [w,j,h].map(function(v){return p+" "+v+" a meeting at "+tm+" every Monday";}).concat([w,j,h].map(function(v){return p+" "+v+" the meeting at "+tm+" every Monday";}),[w,j,h].map(function(v){return p+" "+v+" meetings at "+tm+" every Monday";}));}),hint:"attend / join a meeting · at 9 a.m.",e:"I attend a meeting at 9 a.m. every Monday."},
   {t:"type",id:"5b3",q:"3. làm việc nhà / vào cuối tuần / cùng vợ",ans:SV(function(p,t,pos){var w=t?"does":"do";return [p+" "+w+" {housework|the housework|chores|household chores} {at|on} {the weekend|weekends|the weekends} with "+pos+" wife",p+" "+w+" {housework|the housework|chores|household chores} with "+pos+" wife {at|on} {the weekend|weekends|the weekends}"];},[["I",false,"my"],["We",false,"our"],["He",true,"his"],["They",false,"their"]]),hint:"do housework · with my wife",e:"I do housework at weekends with my wife."},
   {t:"type",id:"5b4",q:"4. thư giãn / sau giờ làm việc / bằng cách lướt TikTok",ans:SV(function(p,t){var w=t?"relaxes":"relax";return [p+" "+w+" after work by {scrolling|browsing|surfing|watching|using} TikTok",p+" "+w+" by {scrolling|browsing|surfing|watching|using} TikTok after work","After work "+p.toLowerCase()+" "+w+" by {scrolling|browsing|surfing|watching|using} TikTok"].map(function(s){return s.replace(/^After work i /,"After work I ");});}),hint:"relax after work by scrolling TikTok",e:"I relax after work by scrolling TikTok."}
  ]},
  {sub:"5C · Sentence order",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"5c1",w:["She usually","gets up","at 6:00 a.m."],ans:"She usually gets up at 6:00 a.m.",e:"usually đứng trước động từ thường."},
   {t:"order",id:"5c2",w:["My parents","don't drink","coffee","every morning."],ans:"My parents don't drink coffee every morning.",e:"My parents = they → don't + V1."},
   {t:"order",id:"5c3",w:["How often","do you","go","to the gym?"],ans:"How often do you go to the gym?",e:"How often + do + S + V1?"},
   {t:"order",id:"5c4",w:["Tom","studies","English","three times a week."],ans:"Tom studies English three times a week.",e:"study → studies."},
   {t:"order",id:"5c5",w:["We","always","have","dinner together."],ans:"We always have dinner together.",e:"always đứng trước have."},
   {t:"order",id:"5c6",w:["What time","does your wife","go","to bed?"],ans:"What time does your wife go to bed?",e:"Your wife = she → does + V1."}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Speaking: My Typical Day",tvi:"Nói: Một ngày thường nhật của tôi",tag:"Nói",short:"Speaking",blocks:[
  {sub:"6A · Task: My typical day",d:"Talk about your typical day for 1–2 minutes. Don't read from paper. Use the Present Simple, at least 8 daily-activity phrases and say the time of each activity. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9a1",q:"Talk about your typical day.",qvi:"Giới thiệu một ngày thường nhật của bạn.",model:["I usually wake up at six. I brush my teeth, take a shower and get dressed. I have breakfast at seven and leave for work at half past seven. I catch the bus and start work at eight. I have lunch at noon. I finish work at five and pick up my children. I cook dinner for my family at six thirty. After dinner, I wash the dishes and relax by watching TV. I go to bed at ten thirty."]}
  ]},
  {sub:"6B · Questions about your day",d:"Answer each question out loud with a full sentence. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9b1",say:"What time do you usually wake up?",q:"What time do you usually wake up?",model:["I usually wake up at six.","I wake up at half past five."]},
   {t:"speak",id:"9b2",say:"What do you do after waking up?",q:"What do you do after waking up?",model:["I brush my teeth, take a shower and get dressed."]},
   {t:"speak",id:"9b3",say:"What time do you have breakfast?",q:"What time do you have breakfast?",model:["I have breakfast at seven.","I hardly ever eat breakfast."]},
   {t:"speak",id:"9b4",say:"How do you go to work?",q:"How do you go to work?",model:["I go to work by motorbike.","I catch the bus."]},
   {t:"speak",id:"9b5",say:"What do you usually do at work?",q:"What do you usually do at work?",model:["I check emails, have meetings and talk to customers."]},
   {t:"speak",id:"9b6",say:"What do you do after work?",q:"What do you do after work?",model:["I pick up my children and cook dinner.","I go to the gym twice a week."]},
   {t:"speak",id:"9b7",say:"What do you usually do in the evening?",q:"What do you usually do in the evening?",model:["I eat dinner with my family and watch TV."]},
   {t:"speak",id:"9b8",say:"What time do you go to bed?",q:"What time do you go to bed?",model:["I go to bed at ten thirty."]}
  ]},
  {sub:"6C · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9c1",q:"Họ hầu như không bao giờ chơi bóng đá vào các ngày trong tuần.",model:["They hardly ever play football on weekdays."]},
   {t:"speak",id:"9c2",q:"Bạn ăn ở nhà hay ăn ngoài vào buổi tối?",model:["Do you eat at home or eat out in the evening?"]},
   {t:"speak",id:"9c3",q:"Bố tôi luôn đi làm đúng giờ.",model:["My father always goes to work on time."]},
   {t:"speak",id:"9c4",q:"Tôi thường đọc sách trước khi đi ngủ.",model:["I often read a book before going to bed."]},
   {t:"speak",id:"9c5",q:"Em trai tôi không bao giờ ăn rau.",model:["My younger brother never eats vegetables."]},
   {t:"speak",id:"9c6",q:"Bạn có tắm vào buổi sáng không?",model:["Do you take a shower in the morning?"]},
   {t:"speak",id:"9c7",q:"Cô ấy có đi làm bằng xe buýt mỗi sáng không?",model:["Does she go to work by bus every morning?"]},
   {t:"speak",id:"9c8",q:"Anh ấy thường làm gì sau giờ làm?",model:["What does he usually do after work?"]}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Complete the Conversation",tvi:"Hoàn thành hội thoại",tag:"Cơ bản",short:"Conversation",blocks:[
  {sub:"7A · A typical day",d:"Fill in each gap with ONE word. Tap 💡 for the first letter.",items:[
   {t:"cloze",id:"6a",text:"Mai: Hi, Tom! What {{time}} do you get up every day?\nTom: I {{usually}} get up at 6:30. Then I take a shower and get dressed.\nMai: Do you have breakfast at home?\nTom: No, I {{don't|do not}}. I {{have|drink}} a coffee on my way to work.\nMai: How {{do}} you go to work?\nTom: I {{catch|take}} the bus. What about you?\nMai: I go by motorbike. I start work at 8:00 and finish at 5:00.\nTom: What do you do after work?\nMai: I {{go}} to the gym twice a week. Other days, I {{cook}} dinner for my family.",e:"Present Simple."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"8A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"8B · Times of the day",noPrompt:true,d:"Choose the correct expression for each picture.",items:[
   {t:"mcq",id:"7b1",img:"At_dawn",q:"",o:["at dawn","at noon","at dusk","at midnight"],a:0,compact:true,e:"at dawn = lúc bình minh."},
   {t:"mcq",id:"7b2",img:"At_noon",q:"",o:["at dawn","at noon","at dusk","at midnight"],a:1,compact:true,e:"at noon = vào buổi trưa."},
   {t:"mcq",id:"7b3",img:"At_dusk",q:"",o:["at dawn","at noon","at dusk","at midnight"],a:2,compact:true,e:"at dusk = lúc hoàng hôn."},
   {t:"mcq",id:"7b4",img:"At_midnight",q:"",o:["at dawn","at noon","at dusk","at midnight"],a:3,compact:true,e:"at midnight = vào nửa đêm."}
  ]},
  {sub:"8C · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"7c1",q:"A colleague asks: “What time do you usually get up?” You get up at six.",qvi:"Đồng nghiệp hỏi bạn thường dậy lúc mấy giờ. Bạn dậy lúc sáu giờ.",o:["I usually get up at six.","I usually getting up at six.","I am usually get up six."],a:0,e:"I usually get up at six."},
   {t:"mcq",id:"7c2",q:"You want to ask a friend about the gym.",qvi:"Bạn muốn hỏi bạn mình hay đi tập gym không.",o:["How often do you go to the gym?","How often you go to the gym?","How often does you go to the gym?"],a:0,e:"How often + do + you + V1?"},
   {t:"mcq",id:"7c3",q:"You want to say that you almost never eat breakfast.",qvi:"Bạn muốn nói mình hầu như không ăn sáng.",o:["I hardly ever eat breakfast.","I don't hardly ever eat breakfast.","I eat hardly ever breakfast."],a:0,e:"hardly ever đứng trước động từ thường."},
   {t:"mcq",id:"7c4",q:"A friend asks: “Do you cook dinner every day?” You only cook at weekends.",qvi:"Bạn chỉ nấu ăn vào cuối tuần.",o:["No, I don't. I only cook at weekends.","No, I doesn't. I only cook at weekends.","Yes, I don't. I only cook at weekends."],a:0,e:"No, I don't. + giải thích."}
  ]}
 ]},

 {id:"p9",c:"lemon",n:"9",t:"Advanced and Writing",tvi:"Nâng cao và viết",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"9A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"She go to work by bus every day.",bad:1,fix:"She goes to work by bus every day.",e:"She → goes."},
   {t:"err",id:"8a2",s:"He don't drink coffee in the morning.",bad:1,fix:"He doesn't drink coffee in the morning.",e:"He → doesn't."},
   {t:"err",id:"8a3",s:"Does your sister works in a bank?",bad:3,fix:"Does your sister work in a bank?",e:"Does + S + V1: work."},
   {t:"err",id:"8a4",s:"My mother watchs TV every evening.",bad:2,fix:"My mother watches TV every evening.",e:"watch → watches."},
   {t:"err",id:"8a5",s:"I am usually get up at six.",bad:1,fix:"I usually get up at six.",e:"Không dùng am với động từ thường."},
   {t:"err",id:"8a6",s:"What time does you go to bed?",bad:2,fix:"What time do you go to bed?",e:"You → do."},
   {t:"err",id:"8a7",s:"He studys English every night.",bad:1,fix:"He studies English every night.",e:"Phụ âm + y → ies."},
   {t:"err",id:"8a8",s:"We have always dinner together.",bad:2,fix:"We always have dinner together.",e:"always đứng trước động từ thường."}
  ]},
  {sub:"9B · Writing: Write about someone else's daily routine",d:"Write 80–100 words about the daily routine of a family member or a colleague. Answer the five questions below. (In class: write by hand, don't use a translation tool.) Your teacher will mark this part.",items:[
   {t:"free",id:"8b",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["What is his/her job? · Công việc của người đó","What time does he/she get up? · Mấy giờ dậy","How does he/she go to work? · Đi làm bằng gì","What does he/she do after work? · Làm gì sau giờ làm","What time does he/she go to bed? · Mấy giờ đi ngủ"],model:"My husband is a teacher. He gets up at 5:30 a.m. every day. He takes a shower, gets dressed and has breakfast. He goes to work by motorbike. He starts work at 7:00 a.m. and finishes at 4:30 p.m. After work, he picks up our son from school. In the evening, he washes the dishes and does the laundry. Sometimes he goes to the gym twice a week. He relaxes by watching football on TV. He goes to bed at about 10:30 p.m."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["10"] = { id:"10", title:"Lesson 10: A typical day", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|wake up": "lessons/10/tts/8a643f438b80.m.mp3",
"0|i wake up at six every day.": "lessons/10/tts/90e742a682cc.m.mp3",
"0|get out of bed": "lessons/10/tts/c98fcd9c330c.m.mp3",
"0|i don't get out of bed before seven.": "lessons/10/tts/c98631dece08.m.mp3",
"0|wash face": "lessons/10/tts/1d416acefbe9.m.mp3",
"0|i wash my face with cold water.": "lessons/10/tts/a5a84374408c.m.mp3",
"0|brush my teeth": "lessons/10/tts/1d1de7bea2a6.m.mp3",
"0|i brush my teeth twice a day.": "lessons/10/tts/79032b9fd8b9.m.mp3",
"0|get dressed": "lessons/10/tts/557fd79be3db.m.mp3",
"0|he gets dressed and has breakfast.": "lessons/10/tts/766a671d04af.m.mp3",
"0|start work": "lessons/10/tts/fb9bc61dadff.m.mp3",
"0|we start work at eight o'clock.": "lessons/10/tts/2802435ee598.m.mp3",
"0|check emails": "lessons/10/tts/6a7f93cdc1f6.m.mp3",
"0|i check my emails first.": "lessons/10/tts/d5fe4a205060.m.mp3",
"0|finish work": "lessons/10/tts/a1265e150e76.m.mp3",
"0|he finishes work at five.": "lessons/10/tts/eca9999d76af.m.mp3",
"0|have a coffee": "lessons/10/tts/14eff2d55837.m.mp3",
"0|she has a coffee at ten.": "lessons/10/tts/ea4979dd0fe3.m.mp3",
"0|go to the gym": "lessons/10/tts/c906586ba292.m.mp3",
"0|i go to the gym twice a week.": "lessons/10/tts/22c4d88041ae.m.mp3",
"0|cook dinner": "lessons/10/tts/bb24cdd11dbd.m.mp3",
"0|my wife cooks dinner every evening.": "lessons/10/tts/afc3a1865ea0.m.mp3",
"0|wash the dishes": "lessons/10/tts/aa89adf7f379.m.mp3",
"0|i wash the dishes after dinner.": "lessons/10/tts/673c1542b2cf.m.mp3",
"0|do housework": "lessons/10/tts/f38a7e0c986a.m.mp3",
"0|we do housework on sundays.": "lessons/10/tts/597b274a180c.m.mp3",
"0|take a shower": "lessons/10/tts/300e61452392.m.mp3",
"0|i take a shower before work.": "lessons/10/tts/108175710b12.m.mp3",
"0|go to bed": "lessons/10/tts/7bdfded3eceb.m.mp3",
"0|i go to bed at half past ten.": "lessons/10/tts/7d19a6f0cd45.m.mp3",
"0|what do you do in the morning?": "lessons/10/tts/0805f68e065a.m.mp3",
"1|i usually wake up, brush my teeth and take a shower.": "lessons/10/tts/24b8309a3cdb.f.mp3",
"0|what time do you get up?": "lessons/10/tts/d79fe3c20fdd.m.mp3",
"1|i get up at six.": "lessons/10/tts/6db988d7e019.f.mp3",
"0|what do you do in the evening?": "lessons/10/tts/c7d905c8ebc3.m.mp3",
"1|i usually cook dinner and wash the dishes.": "lessons/10/tts/1402b8d38c9a.f.mp3",
"0|what time do you go to bed?": "lessons/10/tts/10f2408cc62f.m.mp3",
"1|i go to bed at ten thirty.": "lessons/10/tts/ab9654239933.f.mp3",
"0|do housework · do the dishes · do the laundry": "lessons/10/tts/c123e080c7a7.m.mp3",
"0|make a cake · make dinner · make a cup of tea": "lessons/10/tts/0267d7fac1bc.m.mp3",
"0|she goes to work at 7 a.m. every day.": "lessons/10/tts/1557673e8b17.m.mp3",
"0|she doesn't go to work at 7 a.m.": "lessons/10/tts/bd34b07a3e9c.m.mp3",
"0|they don't drink coffee every morning.": "lessons/10/tts/f71498e82099.m.mp3",
"0|does she go to work at 7 a.m.? – yes, she does.": "lessons/10/tts/fd7daa59b77d.m.mp3",
"0|do they go to the gym? – no, they don't.": "lessons/10/tts/7ff93d6e4fe2.m.mp3",
"0|where does she go at 7 a.m.? – she goes to work.": "lessons/10/tts/e57668e91972.m.mp3",
"0|what do you do every day?": "lessons/10/tts/827c5b64291d.m.mp3",
"0|i usually get up at six.": "lessons/10/tts/b9978bc07ee2.m.mp3",
"0|how do you go to work?": "lessons/10/tts/9c9d1ae1ee3c.m.mp3",
"0|i go to work by motorbike.": "lessons/10/tts/3fbe674a6727.m.mp3",
"0|what time do you finish work?": "lessons/10/tts/ecab96a074e7.m.mp3",
"0|how often do you go to the gym?": "lessons/10/tts/b240da11840a.m.mp3",
"0|what do you do after work?": "lessons/10/tts/3231e6e07644.m.mp3",
"0|i'm a morning person.": "lessons/10/tts/6dc3f4dcbedf.m.mp3",
"0|i'm a night person.": "lessons/10/tts/dc1ff34f5279.m.mp3",
"0|i hardly ever eat breakfast.": "lessons/10/tts/eba3f2aa5012.m.mp3",
"0|i wake up at six, brush my teeth and get dressed.": "lessons/10/tts/2f7778348fa4.m.mp3",
"0|she has a coffee and checks her emails before she starts work.": "lessons/10/tts/c22daecb9129.m.mp3",
"0|my husband usually washes the dishes after dinner.": "lessons/10/tts/8e6c180d5abb.m.mp3",
"0|my sister is a nurse. she finishes work at six and cooks dinner for her kids.": "lessons/10/tts/3ccd9231bf0a.m.mp3",
"0|our apartment has a small kitchen, so i wash the dishes by hand every night.": "lessons/10/tts/454218670b17.m.mp3",
"0|washes · watches · goes": "lessons/10/tts/9ae0723ba4da.m.mp3",
"0|she studies english very well.": "lessons/10/tts/394edf9f314f.m.mp3",
"0|she has lunch at noon.": "lessons/10/tts/593594a59ea8.m.mp3",
"0|we always have dinner together.": "lessons/10/tts/09663b40ebf7.m.mp3",
"0|tom studies english three times a week.": "lessons/10/tts/690917eb8abe.m.mp3",
"0|hey, sandra, do you want to go to the movies tonight?": "lessons/10/tts/e38d1fbbffe8.m.mp3",
"1|maybe… what time?": "lessons/10/tts/a24ee4fa4cfa.f.mp3",
"0|how about the nine fifteen show?": "lessons/10/tts/496a1cf63e75.m.mp3",
"1|oh, that's too late for me… i usually go to bed at eight thirty.": "lessons/10/tts/5bdb5877f4c9.f.mp3",
"0|so early?": "lessons/10/tts/f93754169199.m.mp3",
"1|yeah… i have to get up at five a.m. to study before school.": "lessons/10/tts/65a28798de54.f.mp3",
"0|five a.m.? why don't you study at night?": "lessons/10/tts/1c1908639744.m.mp3",
"1|i don't like to stay up late. i'm a morning person.": "lessons/10/tts/f1d3012ee6b2.f.mp3",
"0|you look tired, john.": "lessons/10/tts/b9d57b095048.m.mp3",
"1|yeah, well. i'm always tired.": "lessons/10/tts/56ba3d4d9d38.f.mp3",
"0|really? what time do you go to bed?": "lessons/10/tts/aaeadfd791ef.m.mp3",
"1|usually around midnight. i like to stay up late. but i have to get up at six fifteen to go to work.": "lessons/10/tts/6ca0cb243a1d.f.mp3",
"0|do you want to go running tomorrow morning, sam?": "lessons/10/tts/ccfbf89fcd61.m.mp3",
"1|it depends… what time?": "lessons/10/tts/898ed6424bbb.f.mp3",
"0|how about six o'clock?": "lessons/10/tts/a9e5da5c25cb.m.mp3",
"1|six o'clock? i don't get up until around nine thirty!": "lessons/10/tts/2c16292dd259.f.mp3",
"0|wow, you get a lot of sleep!": "lessons/10/tts/9a777c9e7d4f.m.mp3",
"1|not really… i usually stay up until about three in the morning.": "lessons/10/tts/4edfcb2ba6b4.f.mp3",
"0|are you a morning person or a night person, grace?": "lessons/10/tts/62c04d50a14d.m.mp3",
"1|oh, definitely a night person.": "lessons/10/tts/39f612158e4d.f.mp3",
"0|really?": "lessons/10/tts/09f9a95c4b55.m.mp3",
"1|yeah, i can't fall asleep before midnight. i usually go to bed around one a.m.": "lessons/10/tts/dae08a24b57b.f.mp3",
"0|huh. do you sleep late in the morning?": "lessons/10/tts/2a9ba7b924bc.m.mp3",
"1|not really. i usually get up at a quarter to eight.": "lessons/10/tts/3daefbb5f3af.f.mp3",
"0|did you watch the eleven o'clock news last night, mia?": "lessons/10/tts/6e88e6ce30d9.m.mp3",
"1|no… i was asleep. i usually go to bed around ten.": "lessons/10/tts/04ea0420feed.f.mp3",
"0|ten o'clock? that's pretty early, isn't it?": "lessons/10/tts/3bd527dabc3d.m.mp3",
"1|yeah, well, i'd like to stay up later… but i have to get up at six a.m. to go to work.": "lessons/10/tts/29326b62b533.f.mp3",
"0|hi, james, what's new?": "lessons/10/tts/c6b8bad50e54.m.mp3",
"1|well, i got a new job a few weeks ago.": "lessons/10/tts/a216cd3b02d0.f.mp3",
"0|really? congratulations! how do you like it?": "lessons/10/tts/77cfef6c71ef.m.mp3",
"1|well, it's great, except for the hours. i work the night shift.": "lessons/10/tts/9e4f99775e17.f.mp3",
"0|oh, no! when do you sleep?": "lessons/10/tts/b26aa85c1980.m.mp3",
"1|well, i go to bed at eight in the morning. i sleep all day, and get up at four in the afternoon.": "lessons/10/tts/e790b4b08b69.f.mp3",
"0|i'm a morning person. i usually get up at seven o'clock. i like to have breakfast with my family and then go to work. i usually finish work at five p.m. and i like to go home and cook dinner. i usually go to bed at ten thirty.": "lessons/10/tts/c2dcd67b5fad.m.mp3",
"0|i'm a night person. i usually get up at nine o'clock. i don't like to have breakfast. i usually have coffee and go to work. i usually finish work at six p.m. and i like to go to the gym. i usually go to bed at midnight.": "lessons/10/tts/24ad1c96c2d0.m.mp3",
"0|i'm a morning person. i usually get up at six o'clock. i like to run in the morning and then have breakfast. i usually go to work at eight o'clock and i finish work at four p.m. i like to read books in the evening. i usually go to bed at ten o'clock.": "lessons/10/tts/c06caa0296fb.m.mp3",
"1|i'm a night person. i usually get up at nine o'clock. i don't like to have breakfast. i usually have coffee and go to work. i usually finish work at six p.m. and i like to go to the gym. i usually go to bed at midnight.": "lessons/10/tts/496240643d75.f.mp3",
"1|i'm a morning person. i usually get up at six o'clock. i like to run in the morning and then have breakfast. i usually go to work at eight o'clock and i finish work at four p.m. i like to read books in the evening. i usually go to bed at ten o'clock.": "lessons/10/tts/16e5d7e51d4f.f.mp3",
"0|i usually wake up at six. i brush my teeth, take a shower and get dressed. i have breakfast at seven and leave for work at half past seven. i catch the bus and start work at eight. i have lunch at noon. i finish work at five and pick up my children. i cook dinner for my family at six thirty. after dinner, i wash the dishes and relax by watching tv. i go to bed at ten thirty.": "lessons/10/tts/5d720ddd0672.m.mp3",
"0|what time do you usually wake up?": "lessons/10/tts/032a3b5f0df6.m.mp3",
"0|i usually wake up at six.": "lessons/10/tts/7c7653da6e84.m.mp3",
"0|i wake up at half past five.": "lessons/10/tts/e14f1bbcf4ab.m.mp3",
"0|what do you do after waking up?": "lessons/10/tts/fee56c368865.m.mp3",
"0|i brush my teeth, take a shower and get dressed.": "lessons/10/tts/01c8c041f2d8.m.mp3",
"0|what time do you have breakfast?": "lessons/10/tts/9882d718ef28.m.mp3",
"0|i have breakfast at seven.": "lessons/10/tts/859e9d4acf9c.m.mp3",
"0|i catch the bus.": "lessons/10/tts/99a59273ee45.m.mp3",
"0|what do you usually do at work?": "lessons/10/tts/1eab5172ab01.m.mp3",
"0|i check emails, have meetings and talk to customers.": "lessons/10/tts/dc34873f6c65.m.mp3",
"0|i pick up my children and cook dinner.": "lessons/10/tts/cfecc8533f53.m.mp3",
"0|what do you usually do in the evening?": "lessons/10/tts/6ce5eb1e0726.m.mp3",
"0|i eat dinner with my family and watch tv.": "lessons/10/tts/7a32df1fa4c1.m.mp3",
"0|i go to bed at ten thirty.": "lessons/10/tts/73eff551fc55.m.mp3",
"0|they hardly ever play football on weekdays.": "lessons/10/tts/e696159e0586.m.mp3",
"0|do you eat at home or eat out in the evening?": "lessons/10/tts/00125d025e44.m.mp3",
"0|my father always goes to work on time.": "lessons/10/tts/8e8513230096.m.mp3",
"0|i often read a book before going to bed.": "lessons/10/tts/87a605fdf457.m.mp3",
"0|my younger brother never eats vegetables.": "lessons/10/tts/8682678c012a.m.mp3",
"0|do you take a shower in the morning?": "lessons/10/tts/f327c0acad6c.m.mp3",
"0|does she go to work by bus every morning?": "lessons/10/tts/68f3d4b404e6.m.mp3",
"0|what does he usually do after work?": "lessons/10/tts/ae23cad24d0a.m.mp3",
"0|she goes to work by bus every day.": "lessons/10/tts/b592e961880b.m.mp3",
"0|he doesn't drink coffee in the morning.": "lessons/10/tts/f36dfeea4636.m.mp3",
"0|does your sister work in a bank?": "lessons/10/tts/eab77c10557c.m.mp3",
"0|my mother watches tv every evening.": "lessons/10/tts/3e5c14add706.m.mp3",
"0|he studies english every night.": "lessons/10/tts/fc98613308f3.m.mp3",
"0|my husband is a teacher. he gets up at 5:30 a.m. every day. he takes a shower, gets dressed and has breakfast. he goes to work by motorbike. he starts work at 7:00 a.m. and finishes at 4:30 p.m. after work, he picks up our son from school. in the evening, he washes the dishes and does the laundry. sometimes he goes to the gym twice a week. he relaxes by watching football on tv. he goes to bed at about 10:30 p.m.": "lessons/10/tts/309b2a212991.m.mp3"
});
/* TTS-CLIPS-END */
