/* ====== DỮ LIỆU BÀI 9 · JOBS ======
   Slide: từ vựng nghề nghiệp, "What do you do?", to be (present simple), hội thoại, thảo luận.
   Bài tập cô gửi (file "Homework Lesson 11 Jobs.pdf"): nối nghề với định nghĩa, 2 bài nghe (file gốc tactics-basic-6-01.mp3
   -> audio/work_talk.mp3), Reading "What does each person like about his or her job?", Speaking, Writing.
   Ảnh: 7 ảnh trong PDF + cắt từ 2 ảnh cô gửi (jobs_team.jpg dùng cho Reading, jobs_city.jpg dùng ở phần Real-life). */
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

/* Riêng bài 9: nút nhỏ lại, bài đọc dùng font viết tay, phần Writing nổi bật */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=9(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-9")) return;
  const st = document.createElement("style"); st.id = "theme-9";
  st.textContent = "@import url('https://fonts.googleapis.com/css2?family=Playwrite+US+Modern:wght@100..400&display=swap');" +
    "p{white-space:pre-line}input[placeholder^='Type']::placeholder{color:transparent}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}" +
    ".reading img{max-width:460px;width:100%;height:auto;margin:0 auto;display:block}" +
    "#p4 .pbody>.sub:first-child h3{text-align:center;font-size:28px;margin:6px 0 10px}" +
    "#p4 .pbody>.sub:first-child p{font-family:'Playwrite US Modern','Segoe Script','Comic Sans MS',cursive;color:#14213d;font-size:17px;line-height:2;font-weight:400}" +
    "#p9 .pbody>.sub:nth-child(3){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff6f9c;border-bottom:0;border-radius:20px 20px 0 0;padding:16px 18px 8px;margin-bottom:0;box-shadow:0 -2px 18px rgba(255,111,156,.25)}" +
    "#p9 .pbody>.sub:nth-child(3) h3{font-size:26px;color:#a1174a}" +
    "#p9 .pbody>.sub:nth-child(3) h3::before{content:'✍️ '}" +
    "#p9 .pbody>.sub:nth-child(3) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    "#p9 .pbody>.q{border:3px solid #ff6f9c;border-top:0;border-radius:0 0 20px 20px;background:#fff8fb;box-shadow:0 10px 22px rgba(255,111,156,.3);padding:16px 18px 18px;margin-top:0}" +
    "#p9 .pbody>.q .qtext{font-size:21px;color:#7a1038}" +
    "#p9 ul.check{list-style:none;padding:0;margin:12px 0 4px}" +
    "#p9 ul.check li{margin:7px 0;font-size:16.5px;font-weight:600;color:#3b1a2a}" +
    "#p9 ul.check input{appearance:none;-webkit-appearance:none;width:20px;height:20px;margin:0 8px 0 0;border:0;border-radius:0;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 12.5l5 5L20 6.5' fill='none' stroke='%23b9dcc4' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/18px no-repeat;vertical-align:-4px;cursor:pointer}" +
    "#p9 ul.check input:checked{background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 12.5l5 5L20 6.5' fill='none' stroke='%2315a34a' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/18px no-repeat}";
  st.textContent += ".stk-jobs{float:right;width:250px;max-width:46%;margin:2px 0 10px 16px;transform:rotate(3deg);filter:drop-shadow(0 5px 7px rgba(40,70,60,.28));pointer-events:none}" +
    "@media(max-width:560px){.stk-jobs{float:none;display:block;margin:4px auto 10px;max-width:80%}}";
  (document.head || document.documentElement).appendChild(st);
  /* sticker trang trí cho bài Reading (ảnh cô gửi, đã tách nền) */
  let tries = 0;
  (function addSticker(){
    const box = document.querySelector("#p4 .pbody > .sub:first-child");
    if (!box) { if (tries++ < 80) setTimeout(addSticker, 150); return; }
    if (box.querySelector(".stk-jobs")) return;
    const p = "lessons/9/img/sticker_jobs.png";
    const im = document.createElement("img"); im.className = "stk-jobs"; im.alt = "";
    im.src = window.ASSET_RESOLVE ? window.ASSET_RESOLVE(p) : p;
    const h = box.querySelector("h3"); h.parentNode.insertBefore(im, h.nextSibling);
  })();
})();

const VOCAB = [
 {w:"Teacher",ipa:"/ˈtiːtʃər/",vi:"giáo viên",ex:"My mother is a teacher. She works in a school.",img:"Teacher"},
 {w:"Hairdresser",ipa:"/ˈheəˌdresər/",vi:"thợ làm tóc",ex:"She is a hairdresser. She works in a salon.",img:"Hairdresser"},
 {w:"Builder",ipa:"/ˈbɪldər/",vi:"thợ xây",ex:"He is a builder. He works on a construction site.",img:"Builder"},
 {w:"Cashier",ipa:"/kæˈʃɪr/",vi:"thu ngân",ex:"My sister is a cashier in a supermarket.",img:"Cashier"},
 {w:"Chef",ipa:"/ʃef/",vi:"đầu bếp",ex:"My father is a chef in a big restaurant.",img:"Chef"},
 {w:"Doctor",ipa:"/ˈdɒktər/",vi:"bác sĩ",ex:"My uncle is a doctor at City Hospital.",img:"Doctor"},
 {w:"Nurse",ipa:"/nɜːrs/",vi:"y tá",ex:"She is a nurse. She takes care of patients.",img:"Nurse"},
 {w:"Artist",ipa:"/ˈɑːrtɪst/",vi:"họa sĩ, nghệ sĩ",ex:"He is an artist. He paints beautiful pictures.",img:"Artist"},
 {w:"Police officer",ipa:"/pəˈliːs ˌɒfɪsər/",vi:"cảnh sát",ex:"The police officer helps people in the street.",img:"Police_officer"},
 {w:"Businessman / Businesswoman",ipa:"/ˈbɪznəsmən/ /ˈbɪznəsˌwʊmən/",vi:"doanh nhân (nam / nữ)",ex:"He is a businessman. He works in a big company.",img:"Businessman"},
 {w:"Waiter / Waitress",ipa:"/ˈweɪtər/ /ˈweɪtrəs/",vi:"phục vụ bàn (nam / nữ)",ex:"The waiter brings us the menu.",img:"Waiter"},
 {w:"Actor / Actress",ipa:"/ˈæktər/ /ˈæktrəs/",vi:"diễn viên (nam / nữ)",ex:"She is an actress. She works in films.",img:"Actor"},
 {w:"Flight attendant",ipa:"/ˈflaɪt əˌtendənt/",vi:"tiếp viên hàng không",ex:"My sister is a flight attendant. She travels a lot.",img:"Flight_attendant"},
 {w:"Engineer",ipa:"/ˌendʒɪˈnɪər/",vi:"kỹ sư",ex:"He is an engineer. He works in a factory.",img:"Engineer"},
 {w:"Salesperson",ipa:"/ˈseɪlzˌpɝːsən/",vi:"nhân viên bán hàng",ex:"I'm a salesperson. I sell computers.",img:"Salesperson"},
 {w:"Tailor",ipa:"/ˈteɪlər/",vi:"thợ may",ex:"The tailor makes beautiful suits.",img:"Tailor"}
];

const PHRASES = [
 ["","What do you do for a living?","Bạn làm nghề gì?"],
 ["","I'm a teacher. I work in a school.","Tôi là giáo viên. Tôi làm việc ở một trường học."],
 ["","I work as a waiter in a restaurant.","Tôi làm phục vụ ở một nhà hàng."],
 ["","Where do you work?","Bạn làm việc ở đâu?"],
 ["","I work in an office.","Tôi làm việc trong văn phòng."],
 ["","He works on a farm.","Anh ấy làm việc ở nông trại."],
 ["","She works in a factory.","Cô ấy làm việc trong nhà máy."],
 ["","They work on a construction site.","Họ làm việc ở công trường."],
 ["","What does your brother do?","Anh trai bạn làm nghề gì?"],
 ["","Is your job interesting?","Công việc của bạn có thú vị không?"],
 ["","It's a lot of fun! I love it.","Rất vui! Tôi yêu công việc này."],
 ["","Are your co-workers friendly?","Đồng nghiệp của bạn có thân thiện không?"]
];

const LECTURE = [
 {type:"table",c:"sky",title:"Jobs · Nghề nghiệp",table:{head:["Job","IPA","Nghĩa"],rows:[
   ["Teacher","/ˈtiːtʃər/","giáo viên"],["Hairdresser","/ˈheəˌdresər/","thợ làm tóc"],["Builder","/ˈbɪldər/","thợ xây"],
   ["Cashier","/kæˈʃɪr/","thu ngân"],["Chef","/ʃef/","đầu bếp"],["Doctor","/ˈdɒktər/","bác sĩ"],["Nurse","/nɜːrs/","y tá"],
   ["Artist","/ˈɑːrtɪst/","họa sĩ, nghệ sĩ"],["Police officer","/pəˈliːs ˌɒfɪsər/","cảnh sát"],
   ["Businessman / Businesswoman","/ˈbɪznəsmən/ /ˈbɪznəsˌwʊmən/","doanh nhân (nam / nữ)"],
   ["Waiter / Waitress","/ˈweɪtər/ /ˈweɪtrəs/","phục vụ bàn (nam / nữ)"],["Actor / Actress","/ˈæktər/ /ˈæktrəs/","diễn viên (nam / nữ)"],
   ["Flight attendant","/ˈflaɪt əˌtendənt/","tiếp viên hàng không"],["Engineer","/ˌendʒɪˈnɪər/","kỹ sư"],
   ["Salesperson","/ˈseɪlzˌpɝːsən/","nhân viên bán hàng"],["Tailor","/ˈteɪlər/","thợ may"]
 ]},note:"Nơi làm việc: in an office (văn phòng) · on a farm (nông trại) · on a construction site (công trường) · in a factory (nhà máy)."},
 {type:"dialogs",c:"mint",title:"Ask and answer about jobs · Hỏi và đáp về nghề nghiệp",groups:[
   {title:"What do you do?",lines:[["A","Where do you work?"],["B","I work in an office."],["A","What do you do for a living?"],["B","I am a salesperson. I work as a salesperson."]]},
   {title:"What does your brother do?",lines:[["A","What does your brother do?"],["B","He is an engineer."],["A","Where does he work?"],["B","He works in a factory."]]},
   {title:"Discussion",lines:[["A","Is your job interesting?"],["B","Yes, it's a lot of fun! I love it."],["A","Are your co-workers friendly?"],["B","Yes, they're great."],["A","Do you speak English at work?"],["B","Of course. I speak English to customers every day."]]}
 ]},
 {type:"grammar",c:"lemon",title:"To be · am / is / are",items:[
   {rule:"I + am · He / She / It + is · You / We / They + are",ex:["I am a nurse.","She is a doctor.","They are office workers."],note:"Dùng để nói tên, quốc tịch, nghề nghiệp, vị trí, tính chất."},
   {rule:"Phủ định: am not / isn't / aren't",ex:["I'm not a teacher.","He isn't my brother.","We aren't partners."]},
   {rule:"Câu hỏi: Am / Is / Are + S …?",ex:["Are they friends? – Yes, they are.","Is your job interesting? – Yes, it is."]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about jobs",phrases:PHRASES}
];

/* Bài nghe: file gốc cô gửi */
const LISTEN_AUDIO = [{label:"People talk about work (6 speakers)",src:"audio/work_talk.mp3"}];

const DICT_WORK =
"1\n" +
"I'm a {{salesperson}}. I sell computers. I like my {{job}}. It's really {{interesting}}. And I meet lots of interesting {{people}}.\n" +
"2\n" +
"Yes, I like it a {{lot}}. I like {{acting}} in front of lots of people. One day I {{hope}} to write a book about my {{work}}.\n" +
"3\n" +
"It's an interesting job, and it's good {{for}} me because I love travel and {{flying}}. I visit lots of {{countries}} every year. And well, I know it's silly, but I like my {{uniform}}.\n" +
"4\n" +
"It's a good job for me because I like food and I love {{cooking}}. Lots of {{famous}} people come to our {{restaurant}}, too.\n" +
"5\n" +
"{{Nursing}} is a good job for me. I like helping people, you know, {{sick}} people.\n" +
"6\n" +
"I like my work because I work {{outside}}. It's hard work, but the pay's good and it {{keeps}} me in shape.";

const DICT_BAR =
"A: Cheers! Thanks {{for}} the {{beer}}.\n" +
"B: {{Cheers}}! It's my pleasure.\n" +
"A: What do you do for a {{living}}?\n" +
"B: I'm a {{salesperson}}.\n" +
"A: {{Who}} do you work for?\n" +
"B: I work for GetLife software {{company}}. Do you know it?\n" +
"A: Of course, I know it. It's very {{famous}}.\n" +
"B: {{Where}} is your office?\n" +
"A: My office is downtown next to city hall.\n" +
"B: Oh! I {{see}}. That's very convenient.\n" +
"A: How about you? What do you {{do}}?\n" +
"B: I'm a lawyer.\n" +
"A: Wow, really? Where's your {{office}}?\n" +
"B: My office is near Central Station. I usually take the {{train}} to work. I'm sorry, I really should go now.";

const READING =
"1. You have to work really long hours when you're a chef in a busy restaurant. You're on your feet all the time and it's really exhausting. But I love cooking great food for people. And I love to eat it, too!\n\n" +
"2. I think education is really important, and I love working with children. I just wish I had a higher salary.\n\n" +
"3. It's tough being a salesperson. You're always travelling and you don't get to relax much. But you can make a lot of money. That's why I'm still working as a salesperson.\n\n" +
"4. Everyone thinks lawyers are just out to make a lot of money. But I like being a lawyer because I like helping people. I wouldn't be spending all this time working if I didn't really love helping people.\n\n" +
"5. I always wanted to work in a bookstore. It's true that you don't make much money, and I don't like my boss much. But the great thing about working here is that you get to meet interesting people, and you always have something to read!";

const PARTS = [
 /* ================= 1 · VOCABULARY ================= */
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng nghề nghiệp",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Look, listen and flip the cards.",flash:true},
  {sub:"1B · Look and choose",d:"Choose the correct job for each picture.",noPrompt:true,items:[
   {t:"mcq",id:"1b1",img:"Chef",q:"",o:["Waiter","Chef","Cashier","Tailor"],a:1,compact:true,e:"Chef = đầu bếp."},
   {t:"mcq",id:"1b2",img:"Police_officer",q:"",o:["Police officer","Pilot","Builder","Doctor"],a:0,compact:true,e:"Police officer = cảnh sát."},
   {t:"mcq",id:"1b3",img:"Doctor",q:"",o:["Nurse","Artist","Doctor","Engineer"],a:2,compact:true,e:"Doctor = bác sĩ."},
   {t:"mcq",id:"1b4",img:"Nurse",q:"",o:["Nurse","Teacher","Actress","Lawyer"],a:0,compact:true,e:"Nurse = y tá."},
   {t:"mcq",id:"1b5",img:"Flight_attendant",q:"",o:["Receptionist","Waitress","Flight attendant","Hairdresser"],a:2,compact:true,e:"Flight attendant = tiếp viên hàng không."},
   {t:"mcq",id:"1b6",img:"Teacher",q:"",o:["Teacher","Police officer","Cashier","Engineer"],a:0,compact:true,e:"Teacher = giáo viên."},
   {t:"mcq",id:"1b7",img:"Builder",q:"",o:["Hairdresser","Chef","Artist","Builder"],a:3,compact:true,e:"Builder = thợ xây."},
   {t:"mcq",id:"1b8",img:"Hairdresser",q:"",o:["Tailor","Hairdresser","Salesperson","Doctor"],a:1,compact:true,e:"Hairdresser = thợ làm tóc."}
  ]},
  {sub:"1C · Match the jobs with the pictures (1)",d:"Match each picture with the correct job.",items:[
   {t:"match",id:"1c",pairs:["Cashier","Artist","Waiter","Actor","Tailor","Salesperson"]}
  ]},
  {sub:"1D · Match the jobs with the descriptions",d:"Match each description with the correct job.",items:[
   {t:"match",id:"1e",left:[
     "A person who works with money and numbers in a company.",
     "A person who designs buildings.",
     "A person who helps sick people in a hospital.",
     "A person who helps doctors and takes care of patients in hospital.",
     "A person who puts out fires and rescues people.",
     "A person who flies airplanes.",
     "A person who helps people with legal problems.",
     "A person who writes news for newspapers or websites.",
     "A person who repairs cars and machines.",
     "A person who installs and fixes electrical systems."],
    pairs:["accountant","architect","doctor","nurse","firefighter","pilot","lawyer","journalist","mechanic","electrician"]}
  ]},
  {sub:"1E · Spelling",d:"Put the letters in the correct order.",noPrompt:true,items:[
   {t:"scramble",id:"1f1",word:"Nurse",img:"Nurse"},
   {t:"scramble",id:"1f2",word:"Teacher",img:"Teacher"},
   {t:"scramble",id:"1f3",word:"Doctor",img:"Doctor"},
   {t:"scramble",id:"1f4",word:"Cashier",img:"Cashier"},
   {t:"scramble",id:"1f5",word:"Chef",img:"Chef"},
   {t:"scramble",id:"1f6",word:"Engineer",img:"Engineer"}
  ]},
  {sub:"1F · Listen and write",d:"Listen and write the job.",noPrompt:true,items:[
   {t:"type",id:"1g1",q:"",say:"She is a teacher.",ans:["teacher"],hint:"t _ _ _ _ _ _",e:"teacher = giáo viên."},
   {t:"type",id:"1g2",q:"",say:"He is a hairdresser.",ans:["hairdresser"],hint:"h _ _ _ _ _ _ _ _ _ _",e:"hairdresser = thợ làm tóc."},
   {t:"type",id:"1g3",q:"",say:"My mother is a cashier.",ans:["cashier"],hint:"c _ _ _ _ _ _",e:"cashier = thu ngân."},
   {t:"type",id:"1g4",q:"",say:"He is an artist.",ans:["artist"],hint:"a _ _ _ _ _",e:"artist = họa sĩ."},
   {t:"type",id:"1g5",q:"",say:"She is a tailor.",ans:["tailor"],hint:"t _ _ _ _ _",e:"tailor = thợ may."},
   {t:"type",id:"1g6",q:"",say:"He is a waiter.",ans:["waiter"],hint:"w _ _ _ _ _",e:"waiter = phục vụ bàn (nam)."}
  ]},
  {sub:"1G · Translation",d:"",items:[
   {t:"mcq",id:"1h1",q:"“My sister is a nurse at a big hospital.”",say:"My sister is a nurse at a big hospital.",o:["Chị tôi là y tá ở một bệnh viện lớn.","Chị tôi là bác sĩ ở một bệnh viện nhỏ.","Chị tôi là giáo viên ở một trường lớn."],a:0,e:"nurse = y tá, hospital = bệnh viện."},
   {t:"mcq",id:"1h2",q:"“He works as a chef in a restaurant.”",say:"He works as a chef in a restaurant.",o:["Anh ấy ăn ở một nhà hàng.","Anh ấy làm đầu bếp ở một nhà hàng.","Anh ấy là phục vụ ở một quán cà phê."],a:1,e:"work as = làm (nghề)."},
   {t:"mcq",id:"1h3",q:"“What do you do for a living?”",say:"What do you do for a living?",o:["Bạn sống ở đâu?","Bạn thích làm gì?","Bạn làm nghề gì?"],a:2,e:"What do you do for a living? = Bạn làm nghề gì?"},
   {t:"type",id:"1h4",q:"Cô ấy là một nữ doanh nhân.",ans:alt("{She is|She's} a businesswoman."),hint:"She is …",e:"She is a businesswoman."},
   {t:"type",id:"1h5",q:"Anh trai tôi làm việc trong một nhà máy.",ans:alt("{My brother|My older brother} works in a factory."),hint:"My brother …",e:"My brother works in a factory."},
   {t:"type",id:"1h6",q:"Tôi là tiếp viên hàng không.",ans:alt("{I am|I'm} a flight attendant.","I work as a flight attendant."),hint:"I am …",e:"I am a flight attendant."},
   {t:"type",id:"1h7",q:"Bạn làm việc ở đâu?",ans:alt("Where do you work?"),hint:"Where …",e:"Where do you work?"},
   {t:"mcq",id:"1h8",q:"“My mother is a teacher and my father is an engineer.”",say:"My mother is a teacher and my father is an engineer.",o:["Mẹ tôi là giáo viên và bố tôi là kỹ sư.","Mẹ tôi là kỹ sư và bố tôi là giáo viên.","Bố mẹ tôi đều là giáo viên."],a:0,e:"Kết hợp từ vựng gia đình (Bài 6) với nghề nghiệp."},
   {t:"mcq",id:"1h9",q:"“My office is on the third floor.”",say:"My office is on the third floor.",o:["Văn phòng của tôi ở tầng hai.","Văn phòng của tôi ở tầng ba.","Văn phòng của tôi ở tầng bốn."],a:1,e:"third = thứ ba (số thứ tự – Bài 5)."},
   {t:"type",id:"1h10",q:"Bố tôi là bác sĩ. Ông ấy 45 tuổi.",ans:alt("My {father|dad} is a doctor. {He is|He's} {45|forty-five|forty five} {years old|}."),hint:"My father …",e:"My father is a doctor. He is 45 years old. (Bài 4, 6)"},
   {t:"type",id:"1h11",q:"Tôi làm việc từ chín giờ sáng đến năm giờ chiều.",ans:alt("I work from {nine|9} {a.m.|am|in the morning} to {five|5} {p.m.|pm|in the afternoon}.","I work from {nine|9} to {five|5}."),hint:"I work from …",e:"I work from nine a.m. to five p.m. (giờ giấc – Bài 5)"},
   {t:"type",id:"1h12",q:"Chị gái tôi là kiến trúc sư. Chị ấy sống trong một căn hộ nhỏ.",ans:alt("My {sister|older sister} is an architect. She lives in a small {apartment|flat}."),hint:"My sister …",e:"My sister is an architect. She lives in a small apartment. (Bài 6, 8)"}
  ]}
 ]},

 /* ================= 2 · GRAMMAR ================= */
 {id:"p2",c:"lav",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp: động từ to be",tag:"Ngữ pháp",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
    {en:"(+) I am",vi:"Dùng to be để nói nghề nghiệp, tên, tính chất, vị trí.",ex:"I am a nurse."},
    {en:"(+) He / She / It is",vi:"",ex:"She is a doctor."},
    {en:"(+) You / We / They are",vi:"",ex:"We are office workers."},
    {en:"(-) I am not",vi:"Thêm not sau to be.",ex:"I'm not a teacher."},
    {en:"(-) He / She / It isn't",vi:"",ex:"He isn't my brother."},
    {en:"(-) You / We / They aren't",vi:"",ex:"They aren't teachers."},
    {en:"(?) Am / Is / Are + S …?",vi:"Đảo to be lên trước chủ ngữ.",ex:"Is your job interesting? – Yes, it is."},
    {en:"I work in an office",vi:"Nơi làm việc.",ex:"I work in an office."},
    {en:"He works on a farm",vi:"",ex:"He works on a farm."},
    {en:"They work on a construction site",vi:"",ex:"They work on a construction site."},
    {en:"She works in a factory",vi:"",ex:"She works in a factory."}
  ],items:[]},
  {sub:"2A · Exercise 1: am / is / are",d:"Write is, isn't, are or Are in the gap.",noPrompt:true,items:[
   {t:"type",id:"2a1",q:"Marcos ________ from Brazil.",ans:["is"],e:"Marcos = he → is."},
   {t:"type",id:"2a2",q:"Charlotte ________ at work now. (not)",ans:["isn't","is not"],e:"Câu phủ định: isn't / is not."},
   {t:"type",id:"2a3",q:"We ________ partners in this English class.",ans:["are"],e:"We → are."},
   {t:"type",id:"2a4",q:"________ they your coworkers?",ans:["are"],e:"Câu hỏi: Are they …?"},
   {t:"type",id:"2a5",q:"It ________ a beautiful day.",ans:["is"],e:"It → is."}
  ]},
  {sub:"2B · Exercise 2: translate into English",d:"Translate the sentences into English.",noPrompt:true,items:[
   {t:"type",id:"2b1",q:"Những cuốn sách này rất hay.",ans:alt("These books are {really|very} good."),e:"These books are really good."},
   {t:"type",id:"2b2",q:"Cậu ấy có phải anh trai bạn không?",ans:alt("Is he your {older |big |elder |}brother?"),e:"Is he your older brother?"},
   {t:"type",id:"2b3",q:"Họ là nhân viên văn phòng.",ans:alt("They are office workers.","They're office workers."),e:"They are office workers."},
   {t:"type",id:"2b4",q:"Thời tiết hôm nay nóng quá!",ans:alt("The weather is {very|so|really|too} hot today!","The weather today is {very|so|really|too} hot!","It is {very|so|really|too} hot today!","It's {very|so|really|too} hot today!"),e:"The weather is very hot today!"},
   {t:"type",id:"2b5",q:"Cái áo phông này có đắt quá không?",ans:alt("Is this {T-shirt|t shirt|tshirt} too expensive?"),e:"Is this T-shirt too expensive?"}
  ]},
  {sub:"2C · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2c1",q:"My brother ____ a lawyer.",o:["am","is","are"],a:1,compact:true,e:"My brother = he → is."},
   {t:"mcq",id:"2c2",q:"We ____ office workers.",o:["is","am","are"],a:2,compact:true,e:"We → are."},
   {t:"mcq",id:"2c3",q:"A: Where does he work?  B: He works ____ a factory.",o:["in","on","to"],a:0,compact:true,e:"in a factory = trong nhà máy."},
   {t:"mcq",id:"2c4",q:"She works ____ a farm.",o:["in","on","at"],a:1,compact:true,e:"on a farm = ở nông trại."},
   {t:"mcq",id:"2c5",q:"They work ____ a construction site.",o:["in","on","to"],a:1,compact:true,e:"on a construction site = ở công trường."},
   {t:"mcq",id:"2c6",q:"____ your job interesting?",o:["Are","Is","Do"],a:1,compact:true,e:"your job = it → Is."},
   {t:"mcq",id:"2c7",q:"They ____ teachers. They are doctors.",o:["aren't","isn't","am not"],a:0,compact:true,e:"They → aren't."},
   {t:"mcq",id:"2c8",q:"A: What does your sister do?  B: She ____ a hairdresser.",o:["is","are","do"],a:0,compact:true,e:"She → is."}
  ]}
 ]},

 /* ================= 3 · LISTENING ================= */
 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: mọi người nói về công việc",tag:"Listening",short:"Listening",blocks:[
  {sub:"3A · Listen and circle the correct answer",d:"People are talking about work. What job are they talking about? Listen and circle the correct answer.",
   noPrompt:true,audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,items:[
   {t:"mcq",id:"3a1",q:"Speaker 1",o:["salesperson","office worker"],a:0,compact:true,e:"“I'm a salesperson. I sell computers.”"},
   {t:"mcq",id:"3a2",q:"Speaker 2",o:["waiter","actor"],a:1,compact:true,e:"“I like acting in front of lots of people.”"},
   {t:"mcq",id:"3a3",q:"Speaker 3",o:["teacher","flight attendant"],a:1,compact:true,e:"“I love travel and flying… I like my uniform.”"},
   {t:"mcq",id:"3a4",q:"Speaker 4",o:["chef","nurse"],a:0,compact:true,e:"“I love cooking. Famous people come to our restaurant.”"},
   {t:"mcq",id:"3a5",q:"Speaker 5",o:["nurse","businessperson"],a:0,compact:true,e:"“Nursing is a good job for me… helping sick people.”"},
   {t:"mcq",id:"3a6",q:"Speaker 6",o:["receptionist","construction worker"],a:1,compact:true,e:"“I work outside. It's hard work… it keeps me in shape.”"}
  ]},
  {sub:"3B · Listen again and fill in the blanks",d:"Listen again and write the missing words.",
   audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,items:[
   {t:"cloze",id:"3b",text:DICT_WORK,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 /* ================= 4 · READING ================= */
 {id:"p4",c:"mint",n:"4",t:"Reading: What do you like about your job?",tvi:"Đọc hiểu: Bạn thích điều gì ở công việc?",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Five people talk about their jobs",d:READING,items:[]},
  {sub:"4A · What does each person like about his or her job?",d:"Read the text and choose the correct answer.",items:[
   {t:"mcq",id:"4a1",q:"1. What does the chef like about his job?",o:["being busy","cooking great food","being on his feet"],a:1,e:"“I love cooking great food for people.”"},
   {t:"mcq",id:"4a2",q:"2. What does the teacher like about her job?",o:["working with children","having a high salary","working outdoors"],a:0,e:"“I love working with children.”"},
   {t:"mcq",id:"4a3",q:"3. Why does the salesperson still work in this job?",o:["traveling a lot","making a lot of money","getting to relax"],a:1,e:"“You can make a lot of money. That's why I'm still working as a salesperson.”"},
   {t:"mcq",id:"4a4",q:"4. What does the lawyer like about his or her job?",o:["making a lot of money","working long hours","helping people"],a:2,e:"“I like being a lawyer because I like helping people.”"},
   {t:"mcq",id:"4a5",q:"5. What is the great thing about working in the bookstore?",o:["his boss","meeting interesting people","making money"],a:1,e:"“You get to meet interesting people, and you always have something to read!”"}
  ]},
  {sub:"4B · True or false?",d:"Read the text again. Choose True or False.",items:[
   {t:"mcq",id:"4b1",q:"The chef works short hours.",o:["True","False"],a:1,compact:true,e:"“You have to work really long hours.”"},
   {t:"mcq",id:"4b2",q:"The teacher wants a higher salary.",o:["True","False"],a:0,compact:true,e:"“I just wish I had a higher salary.”"},
   {t:"mcq",id:"4b3",q:"The salesperson travels a lot and cannot relax much.",o:["True","False"],a:0,compact:true,e:"“You're always travelling and you don't get to relax much.”"},
   {t:"mcq",id:"4b4",q:"The lawyer works only for money.",o:["True","False"],a:1,compact:true,e:"Luật sư làm việc vì yêu thích việc giúp người khác."},
   {t:"mcq",id:"4b5",q:"The person in the bookstore likes his or her boss very much.",o:["True","False"],a:1,compact:true,e:"“I don't like my boss much.”"}
  ]},
  {sub:"4C · Words in the text",d:"Choose the correct meaning.",items:[
   {t:"mcq",id:"4c1",q:"exhausting",o:["rất mệt","rất vui","rất rẻ"],a:0,compact:true,e:"exhausting = làm kiệt sức, rất mệt."},
   {t:"mcq",id:"4c2",q:"salary",o:["giờ làm việc","tiền lương","đồng nghiệp"],a:1,compact:true,e:"salary = tiền lương."},
   {t:"mcq",id:"4c3",q:"tough",o:["dễ dàng","thú vị","khó khăn, vất vả"],a:2,compact:true,e:"tough = khó khăn, vất vả."}
  ]}
 ]},

 /* ================= 5 · SENTENCE ORDER ================= */
 {id:"p5",c:"lemon",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Viết câu",short:"Order",blocks:[
  {sub:"5A · Put the words in order",d:"Put the words in the correct order to make a sentence.",noPrompt:true,items:[
   {t:"order",id:"5a1",w:["works","in","big","My","sister","a","hospital"],ans:"My sister works in a big hospital.",e:"My sister works in a big hospital."},
   {t:"order",id:"5a2",w:["is","He","flight","a","attendant"],ans:"He is a flight attendant.",e:"He is a flight attendant."},
   {t:"order",id:"5a3",w:["does","What","do","brother","your","?"],ans:"What does your brother do?",e:"What does your brother do?"},
   {t:"order",id:"5a4",w:["work","They","a","on","construction","site"],ans:"They work on a construction site.",e:"They work on a construction site."},
   {t:"order",id:"5a5",w:["job","Is","interesting","your","?"],ans:"Is your job interesting?",e:"Is your job interesting?"},
   {t:"order",id:"5a6",w:["as","I","a","work","chef","in","restaurant","a"],ans:"I work as a chef in a restaurant.",e:"I work as a chef in a restaurant."}
  ]}
 ]},

 /* ================= 8 · SPEAKING ================= */
 {id:"p8",c:"lav",n:"6",t:"Speaking",tvi:"Luyện nói về nghề nghiệp",tag:"Speaking",short:"Speaking",blocks:[
  {sub:"8A · Ask and answer",d:"Work with a partner. Ask and answer the questions, then change roles. Record yourself answering each question.",items:[
   {t:"speak",id:"8a1",q:"Are you a student?",model:["Yes, I am. I'm a student at a university.","No, I'm not. I'm an office worker."]},
   {t:"speak",id:"8a2",q:"What is your dream job?",model:["My dream job is a journalist.","My dream job is a chef."]},
   {t:"speak",id:"8a3",q:"Is your dream job difficult?",model:["Yes, it is. It is sometimes difficult.","No, it isn't. It's easy for me."]},
   {t:"speak",id:"8a4",q:"Is it an office job?",model:["No, it isn't. I don't work in an office.","Yes, it is. I work in an office."]},
   {t:"speak",id:"8a5",q:"Is it a well-paid job?",model:["Yes, it is. The pay is good.","No, it isn't, but I love it."]},
   {t:"speak",id:"8a6",q:"Is it important to society?",model:["Yes, it is. It is very important."]},
   {t:"speak",id:"8a7",q:"Are you good at the skills needed for this job?",model:["Yes, I am. I'm good at talking to people."]},
   {t:"speak",id:"8a8",q:"Why is this job interesting to you?",model:["It's interesting because I can meet a lot of people and help them."]}
  ]},
  {sub:"8B · Introduce your partner",d:"After the interview, introduce your partner to the class. Record your speaking.",items:[
   {t:"speak",id:"8b1",q:"Introduce your partner.",model:["This is Anna. She is a student. Her dream job is a journalist. She thinks it is an interesting job. It is sometimes difficult, but it is important. She is good at talking to people, so I think she is a good future journalist."]}
  ]}
 ]},

 /* ================= 6 · COMPLETE THE CONVERSATION ================= */
 {id:"p6",c:"peach",n:"7",t:"Complete the Conversation",tvi:"Hoàn thành hội thoại",tag:"Hội thoại",short:"Conversation",blocks:[
  {sub:"6A · Meeting a new person",d:"Fill in the blanks. Words: beer · Cheers · living · salesperson · Who · company · famous · Where · see · do · office · train · for",items:[
   {t:"cloze",id:"6a",text:DICT_BAR,e:"Đối chiếu với các từ đúng màu đỏ."}
  ]},
  {sub:"6B · Match the questions with the answers",d:"Match each question with the best answer.",items:[
   {t:"match",id:"6b",left:["What do you do (for a living)?","Is your job interesting?","Are your co-workers friendly?","Is your workplace far from your home?","Do you speak English at work?"],
    pairs:["I'm a nurse. I work in Hanoi.","Yes, it's a lot of fun! I love it.","Yes, they're great.","No, it's very close!","Of course. I speak English to customers every day."]}
  ]}
 ]},

 /* ================= 7 · REAL LIFE ================= */
 {id:"p7",c:"pink",n:"8",t:"Real-life English",tvi:"Tiếng Anh thực tế",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Jobs around the city",d:"Look at the picture and say what the people do.",images:[{src:"jobs_city.jpg",alt:"People with different jobs in a city"}]},
  {sub:"7B · Useful phrases",d:"Listen and repeat.",phrases:PHRASES},
  {sub:"7C · What would you say?",d:"Choose the best answer.",items:[
   {t:"mcq",id:"7c1",q:"Someone asks: “What do you do for a living?” You are a nurse.",o:["I'm a nurse. I work in a hospital.","I do a nurse.","I am work nurse."],a:0,e:"I'm a nurse. I work in a hospital."},
   {t:"mcq",id:"7c2",q:"You want to ask where your friend works.",o:["What do you work?","Where do you work?","Who do you work?"],a:1,e:"Where do you work?"},
   {t:"mcq",id:"7c3",q:"You want to ask about your friend's brother's job.",o:["What does your brother do?","What is your brother do?","Where does your brother?"],a:0,e:"What does your brother do?"},
   {t:"mcq",id:"7c4",q:"Someone asks about your job. You like it a lot.",o:["It's boring.","It's a lot of fun! I love it.","It's far from my home."],a:1,e:"It's a lot of fun! I love it."}
  ]},
  {sub:"7D · Find the mistake",d:"Click the wrong word.",noPrompt:true,items:[
   {t:"err",id:"7d1",s:"She are a nurse.",bad:1,fix:"She is a nurse.",e:"She → is."},
   {t:"err",id:"7d2",s:"He work in a factory.",bad:1,fix:"He works in a factory.",e:"He → works."},
   {t:"err",id:"7d3",s:"I am a engineer.",bad:3,fix:"I am an engineer.",e:"an + nguyên âm: an engineer."},
   {t:"err",id:"7d4",s:"They is office workers.",bad:1,fix:"They are office workers.",e:"They → are."},
   {t:"err",id:"7d5",s:"What does your sister does?",bad:4,fix:"What does your sister do?",e:"Sau does dùng động từ nguyên mẫu: do."}
  ]},
  {sub:"7E · Natural answers",d:"Choose the natural answer.",items:[
   {t:"mcq",id:"7e1",who:"A",line:"What do you do for a living?",q:"B:",o:["I'm a nurse. I work at City Hospital.","I do nursing hospital.","I'm work nurse."],a:0,e:"I'm a nurse. I work at City Hospital."},
   {t:"mcq",id:"7e2",who:"A",line:"Is your job interesting?",q:"B:",o:["Yes, it's a lot of fun!","Yes, I am interesting.","Yes, I does."],a:0,e:"Yes, it's a lot of fun!"},
   {t:"mcq",id:"7e3",who:"A",line:"Are your co-workers friendly?",q:"B:",o:["Yes, they're great.","Yes, he is.","No, I don't."],a:0,e:"Yes, they're great."},
   {t:"mcq",id:"7e4",who:"A",line:"Do you speak English at work?",q:"B:",o:["Of course. I speak English to customers every day.","Of course, I am speaking English.","Yes, I work English."],a:0,e:"Of course. I speak English to customers every day."}
  ]}
 ]},

 /* ================= 9 · WRITING ================= */
 {id:"p9",c:"peach",n:"9",t:"Writing",tvi:"Viết về công việc của bạn",tag:"Writing",short:"Writing",blocks:[
  {sub:"9A · Useful vocabulary",d:"Use these phrases in your writing.",phrases:[
   ["","talk to customers","nói chuyện với khách hàng"],["","help people","giúp đỡ mọi người"],["","answer emails","trả lời email"],["","answer the phone","nghe điện thoại"],
   ["","work with numbers","làm việc với con số"],["","work with computers","làm việc với máy tính"],["","work with children","làm việc với trẻ em"],["","teach students","dạy học sinh"],
   ["","prepare documents","chuẩn bị tài liệu"],["","write reports","viết báo cáo"],["","check information","kiểm tra thông tin"],["","meet customers","gặp khách hàng"],
   ["","make phone calls","gọi điện thoại"],["","work in a team","làm việc nhóm"],["","work in an office","làm việc trong văn phòng"]]},
  {sub:"9B · What do you do at work?",d:"Ideas: What is your job? · Where are you? · What are your main responsibilities? · Who are you with at work? · What is easy or difficult about your job? · Do you like your job? Why?",items:[
   {t:"free",id:"9b1",q:"Write 60–80 words about your job and the things you do at work.",qvi:"Viết 60–80 từ về công việc của bạn và những việc bạn làm ở nơi làm việc.",
    checks:["I say my job and where I work · Tôi nói nghề và nơi làm việc","I write what I do every day · Tôi viết những việc làm hằng ngày","I use present simple correctly · Tôi dùng thì hiện tại đơn đúng","I say if I like my job and why · Tôi nói có thích công việc không và vì sao","60–80 words · Đủ 60–80 từ"],
    model:"I am a customer service assistant. I work in an office. I talk to customers, answer emails and answer the phone. I also help people and check information. I work with computers every day and write reports. I work with a team and sometimes meet customers. My job is interesting and I like it because I can help people."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["9"] = { id:"9", title:"Lesson 9: Jobs", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|teacher": "lessons/9/tts/9597be611b49.m.mp3",
"0|my mother is a teacher. she works in a school.": "lessons/9/tts/5c5e0cdec9e9.m.mp3",
"0|hairdresser": "lessons/9/tts/b42ea118173b.m.mp3",
"0|she is a hairdresser. she works in a salon.": "lessons/9/tts/81c614d58c14.m.mp3",
"0|builder": "lessons/9/tts/13ef10236894.m.mp3",
"0|he is a builder. he works on a construction site.": "lessons/9/tts/538756debd78.m.mp3",
"0|cashier": "lessons/9/tts/fd9276a3930f.m.mp3",
"0|my sister is a cashier in a supermarket.": "lessons/9/tts/0be4050906ca.m.mp3",
"0|chef": "lessons/9/tts/2d291f43b002.m.mp3",
"0|my father is a chef in a big restaurant.": "lessons/9/tts/618bfd5a1607.m.mp3",
"0|doctor": "lessons/9/tts/0ab29972914f.m.mp3",
"0|my uncle is a doctor at city hospital.": "lessons/9/tts/bf0ad6ba7fff.m.mp3",
"0|nurse": "lessons/9/tts/685965c980a1.m.mp3",
"0|she is a nurse. she takes care of patients.": "lessons/9/tts/71b942ddb151.m.mp3",
"0|artist": "lessons/9/tts/02e21a08bf2c.m.mp3",
"0|he is an artist. he paints beautiful pictures.": "lessons/9/tts/32d8ca307456.m.mp3",
"0|police officer": "lessons/9/tts/2ab75715bc9b.m.mp3",
"0|the police officer helps people in the street.": "lessons/9/tts/25a0b2e230d4.m.mp3",
"0|businessman / businesswoman": "lessons/9/tts/102dd1bd4708.m.mp3",
"0|he is a businessman. he works in a big company.": "lessons/9/tts/b425af32ee54.m.mp3",
"0|waiter / waitress": "lessons/9/tts/2bb73ffd96e5.m.mp3",
"0|the waiter brings us the menu.": "lessons/9/tts/67edc69b5e85.m.mp3",
"0|actor / actress": "lessons/9/tts/9f4542cf4b8d.m.mp3",
"0|she is an actress. she works in films.": "lessons/9/tts/2b0b81df221c.m.mp3",
"0|flight attendant": "lessons/9/tts/726d9b51ac72.m.mp3",
"0|my sister is a flight attendant. she travels a lot.": "lessons/9/tts/1f201197e552.m.mp3",
"0|engineer": "lessons/9/tts/9a4209a9f329.m.mp3",
"0|he is an engineer. he works in a factory.": "lessons/9/tts/b567f29dfd4a.m.mp3",
"0|salesperson": "lessons/9/tts/6c2665eed5db.m.mp3",
"0|i'm a salesperson. i sell computers.": "lessons/9/tts/d0c49ac25b75.m.mp3",
"0|tailor": "lessons/9/tts/0be02976cb0b.m.mp3",
"0|the tailor makes beautiful suits.": "lessons/9/tts/b08f364024d3.m.mp3",
"0|where do you work?": "lessons/9/tts/0dbe4029cd5b.m.mp3",
"1|i work in an office.": "lessons/9/tts/139b2c38a847.f.mp3",
"0|what do you do for a living?": "lessons/9/tts/49318822a661.m.mp3",
"1|i am a salesperson. i work as a salesperson.": "lessons/9/tts/b6cbbf0a37b3.f.mp3",
"0|what does your brother do?": "lessons/9/tts/ea715e8e128f.m.mp3",
"1|he is an engineer.": "lessons/9/tts/fd4505b3d9b6.f.mp3",
"0|where does he work?": "lessons/9/tts/233cec0b6f8e.m.mp3",
"1|he works in a factory.": "lessons/9/tts/ec22b6313f9a.f.mp3",
"0|is your job interesting?": "lessons/9/tts/f73fc2768081.m.mp3",
"1|yes, it's a lot of fun! i love it.": "lessons/9/tts/2fcae9f97ff1.f.mp3",
"0|are your co-workers friendly?": "lessons/9/tts/1ff0f88cac7f.m.mp3",
"1|yes, they're great.": "lessons/9/tts/b80786237367.f.mp3",
"0|do you speak english at work?": "lessons/9/tts/89b94c927438.m.mp3",
"1|of course. i speak english to customers every day.": "lessons/9/tts/38dac1d17fe9.f.mp3",
"0|i am a nurse.": "lessons/9/tts/334e9e76fb68.m.mp3",
"0|she is a doctor.": "lessons/9/tts/207da2a955ef.m.mp3",
"0|they are office workers.": "lessons/9/tts/f91a4e99244f.m.mp3",
"0|i'm not a teacher.": "lessons/9/tts/75c875d76bda.m.mp3",
"0|he isn't my brother.": "lessons/9/tts/48eb0cb2a5a1.m.mp3",
"0|we aren't partners.": "lessons/9/tts/4e7c9be2546a.m.mp3",
"0|are they friends? – yes, they are.": "lessons/9/tts/3d4940d71b5f.m.mp3",
"0|is your job interesting? – yes, it is.": "lessons/9/tts/502baa506a10.m.mp3",
"0|i'm a teacher. i work in a school.": "lessons/9/tts/06a32c3b63fe.m.mp3",
"0|i work as a waiter in a restaurant.": "lessons/9/tts/82cb67fe89e0.m.mp3",
"0|i work in an office.": "lessons/9/tts/2d954075620c.m.mp3",
"0|he works on a farm.": "lessons/9/tts/184ee4ee8bf9.m.mp3",
"0|she works in a factory.": "lessons/9/tts/576ba6ffc136.m.mp3",
"0|they work on a construction site.": "lessons/9/tts/702926485cb9.m.mp3",
"0|it's a lot of fun! i love it.": "lessons/9/tts/ff450068a1b6.m.mp3",
"0|waiter": "lessons/9/tts/04ba7a7dd9a3.m.mp3",
"0|actor": "lessons/9/tts/a738d433d738.m.mp3",
"0|accountant": "lessons/9/tts/4fbde2ca9111.m.mp3",
"0|architect": "lessons/9/tts/b9ccd015900d.m.mp3",
"0|firefighter": "lessons/9/tts/597e7f30cace.m.mp3",
"0|pilot": "lessons/9/tts/139bb0f12b00.m.mp3",
"0|lawyer": "lessons/9/tts/f0c704eec90e.m.mp3",
"0|journalist": "lessons/9/tts/45e8cec2c5db.m.mp3",
"0|mechanic": "lessons/9/tts/97daa699c82b.m.mp3",
"0|electrician": "lessons/9/tts/c4d674a4665b.m.mp3",
"0|she is a teacher.": "lessons/9/tts/76732022aaba.m.mp3",
"0|he is a hairdresser.": "lessons/9/tts/29421f56aebe.m.mp3",
"0|my mother is a cashier.": "lessons/9/tts/e3c6fb449142.m.mp3",
"0|he is an artist.": "lessons/9/tts/7be4ee0ffaa5.m.mp3",
"0|she is a tailor.": "lessons/9/tts/613d565d7e5b.m.mp3",
"0|he is a waiter.": "lessons/9/tts/be0bbb98cd2d.m.mp3",
"0|my sister is a nurse at a big hospital.": "lessons/9/tts/a36c8dd6e887.m.mp3",
"0|he works as a chef in a restaurant.": "lessons/9/tts/017993be6a92.m.mp3",
"0|my mother is a teacher and my father is an engineer.": "lessons/9/tts/46b47bb36482.m.mp3",
"0|my office is on the third floor.": "lessons/9/tts/4087e54f8294.m.mp3",
"0|we are office workers.": "lessons/9/tts/97d98f8e24d6.m.mp3",
"0|they aren't teachers.": "lessons/9/tts/11124060d8bf.m.mp3",
"0|yes, i am. i'm a student at a university.": "lessons/9/tts/47902bec3d7a.m.mp3",
"0|no, i'm not. i'm an office worker.": "lessons/9/tts/cde077f84bb5.m.mp3",
"0|my dream job is a journalist.": "lessons/9/tts/f3e7fc481bbb.m.mp3",
"0|my dream job is a chef.": "lessons/9/tts/83d25e0a4f6b.m.mp3",
"0|yes, it is. it is sometimes difficult.": "lessons/9/tts/30db0a201111.m.mp3",
"0|no, it isn't. it's easy for me.": "lessons/9/tts/fd43a3ad4c46.m.mp3",
"0|no, it isn't. i don't work in an office.": "lessons/9/tts/738398159756.m.mp3",
"0|yes, it is. i work in an office.": "lessons/9/tts/57b468ac7519.m.mp3",
"0|yes, it is. the pay is good.": "lessons/9/tts/2566dbf76f9e.m.mp3",
"0|no, it isn't, but i love it.": "lessons/9/tts/763e647866e1.m.mp3",
"0|yes, it is. it is very important.": "lessons/9/tts/e192cd2d8f83.m.mp3",
"0|yes, i am. i'm good at talking to people.": "lessons/9/tts/99de0d2f51d9.m.mp3",
"0|it's interesting because i can meet a lot of people and help them.": "lessons/9/tts/3cb33d8ce137.m.mp3",
"0|this is anna. she is a student. her dream job is a journalist. she thinks it is an interesting job. it is sometimes difficult, but it is important. she is good at talking to people, so i think she is a good future journalist.": "lessons/9/tts/cf85d5476f7e.m.mp3",
"0|i'm a nurse. i work in hanoi.": "lessons/9/tts/9f3597c788d8.m.mp3",
"0|yes, it's a lot of fun! i love it.": "lessons/9/tts/02bfabde85c9.m.mp3",
"0|yes, they're great.": "lessons/9/tts/f58ee1187fc1.m.mp3",
"0|no, it's very close!": "lessons/9/tts/f54098b3be15.m.mp3",
"0|of course. i speak english to customers every day.": "lessons/9/tts/41a8874ddd55.m.mp3",
"0|she is a nurse.": "lessons/9/tts/432e659d5934.m.mp3",
"0|he works in a factory.": "lessons/9/tts/18b17ea1467e.m.mp3",
"0|i am an engineer.": "lessons/9/tts/0c93f310582c.m.mp3",
"0|what does your sister do?": "lessons/9/tts/e725014a5be0.m.mp3",
"0|talk to customers": "lessons/9/tts/ac6aae7553e5.m.mp3",
"0|help people": "lessons/9/tts/5d59410ce32b.m.mp3",
"0|answer emails": "lessons/9/tts/4f6d5d71f45e.m.mp3",
"0|answer the phone": "lessons/9/tts/278718f70bce.m.mp3",
"0|work with numbers": "lessons/9/tts/49244f4e16af.m.mp3",
"0|work with computers": "lessons/9/tts/a70709795668.m.mp3",
"0|work with children": "lessons/9/tts/414c80327d2b.m.mp3",
"0|teach students": "lessons/9/tts/0b5da2aa19aa.m.mp3",
"0|prepare documents": "lessons/9/tts/6dbdfabaab53.m.mp3",
"0|write reports": "lessons/9/tts/91cb99617d9e.m.mp3",
"0|check information": "lessons/9/tts/7add5d18bb52.m.mp3",
"0|meet customers": "lessons/9/tts/27471ce27060.m.mp3",
"0|make phone calls": "lessons/9/tts/bb10a984802b.m.mp3",
"0|work in a team": "lessons/9/tts/5ac9cd9b42f3.m.mp3",
"0|work in an office": "lessons/9/tts/3f109257c14d.m.mp3",
"0|i am a customer service assistant. i work in an office. i talk to customers, answer emails and answer the phone. i also help people and check information. i work with computers every day and write reports. i work with a team and sometimes meet customers. my job is interesting and i like it because i can help people.": "lessons/9/tts/46a66dfebaa2.m.mp3"
});
/* TTS-CLIPS-END */
