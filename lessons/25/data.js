/* ====== DỮ LIỆU BÀI 25 · PAST EVENTS (Các sự kiện trong quá khứ) ======
   Ngữ pháp: was / were (Past Simple with "To Be").
   Thứ tự phần: 1 Từ vựng · 2 Ngữ pháp · 3 Nghe · 4 Nói · 5 Đọc · 6 Sắp xếp câu · 7 Điền vào hội thoại · 8 Đời thực · 9 Nâng cao.
   Bài này không có thẻ từ có hình (slide không có ảnh từ vựng) nên phần 1A là danh sách từ.
   Riêng bài 25: chỉ chỉnh cỡ nút check / hint / loa (theme-25), các bài khác không đổi. */
(function(){
/* ---------- Cỡ nút riêng của bài 25 (nhỏ lại) ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=25(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-25")) return;
  const css = `
.spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:13px}
.btn-main,.btn-soft,.btn-pink{min-height:0;padding:4px 9px;font-size:13px;line-height:1.2}
.hint{font-size:14px;padding:5px 9px;margin-top:5px}
.remind b{white-space:pre-line;display:inline-block;line-height:1.5}
#p5 .pbody > .sub:nth-child(2){background:linear-gradient(135deg,#fffdf4,#eafaf1);border:2px dashed #52b88a;border-left:8px solid #52b88a;border-radius:18px;position:relative;box-shadow:0 4px 14px rgba(82,184,138,.18)}
#p5 .pbody > .sub:nth-child(2) h3{font-size:22px}
#p5 .pbody > .sub:nth-child(2) p{color:#1f2a30;font-size:18px;line-height:1.85;white-space:pre-line}
#p5 .pbody > .sub:nth-child(2)::after{content:"🐚 ⚓ 🌊 🦀";position:absolute;right:14px;top:8px;font-size:20px;opacity:.85}
`;
  const st = document.createElement("style"); st.id = "theme-25"; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();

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

const PHRASES = [
 ["","Where were you last night?","Tối qua bạn ở đâu?"],
 ["","I was at home. I was alone.","Tôi ở nhà. Tôi ở một mình."],
 ["","How was your weekend?","Cuối tuần của bạn thế nào?"],
 ["","It was wonderful! / It was really memorable.","Thật tuyệt! / Thật đáng nhớ."],
 ["","Were you at the party? – No, I wasn't.","Bạn có ở bữa tiệc không? – Không, tôi không ở đó."],
 ["","I'm sorry to hear that!","Tôi rất tiếc khi nghe điều đó!"],
 ["","That's wonderful! / That's too bad!","Thật tuyệt! / Tiếc quá!"],
 ["","Did they take a bus?","Họ có đi xe buýt không?"],
 ["","Where did you see him?","Bạn đã gặp anh ấy ở đâu?"],
 ["","What did you do after that?","Sau đó bạn đã làm gì?"]
];

const UKUS = [
 ["taxi (cab)","cab","xe taxi"],
 ["flat","apartment","căn hộ"],
 ["holiday","vacation","kỳ nghỉ"],
 ["queue","line","xếp hàng"],
 ["petrol","gas","xăng"],
 ["lift","elevator","thang máy"]
];

const LECTURE = [
 {type:"grammar",c:"lemon",title:"Past Simple with To Be · was / were",items:[
   {rule:"I, he, she, it + was · You, we, they + were",ex:["I was at home yesterday.","They were at school last week."]},
   {rule:"Negative · was not = wasn't · were not = weren't",ex:["She wasn't at the party.","We weren't tired after the flight."]},
   {rule:"Questions · Was / Were + S + …?",ex:["Were you alone last night? – Yes, I was. / No, I wasn't.","Where were you yesterday? – I was at the airport."],note:"Wh-question: Where / When / How + was/were + S + …?  e.g. How was your trip?"}
 ]},
 {type:"dialogs",c:"sky",title:"Interview · A detective and Jason",groups:[
   {title:"Last night at seven",lines:[["D","Where were you at seven o'clock last night?"],["J","I was at home."],["D","You weren't at home? Your wife says you were out. She was at home alone."],["J","Oh yes, I remember now. I was in a pub."],["D","Were you alone?"],["J","No, I wasn't. I was with a friend, Kevin Smith. You can ask him."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about past events",phrases:PHRASES},
 {type:"table",c:"lav",title:"British vs American English",table:{head:["British English","American English","Nghĩa"],rows:UKUS}}
];

const AUD_JASON = [{label:"The interview with Jason Brown (the detective and the suspect)",src:"audio/detective_jason.mp3"}];
const AUD_KEVIN = [{label:"The interview with Kevin Smith (Jason's friend)",src:"audio/detective_kevin.mp3"}];
const AUD_QUIZ = [{label:"Listening quiz: Past Simple (16 short sentences)",src:"audio/past_simple_quiz.mp3"}];
const PLACES3 = ["at home","in a pub","at school"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Động từ bất quy tắc",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Irregular verbs",subvi:"Động từ bất quy tắc thường gặp (quá khứ)",d:[
   {en:"be → was / were",vi:"thì, là, ở",ex:"I was at home. They were at school."},
   {en:"go → went",vi:"đi",ex:"I went to the beach last weekend."},
   {en:"have → had",vi:"có, ăn, tổ chức",ex:"We had a great time."},
   {en:"see → saw",vi:"nhìn thấy, gặp",ex:"I saw my friends at the party."},
   {en:"eat → ate",vi:"ăn",ex:"She ate seafood for lunch."},
   {en:"buy → bought",vi:"mua",ex:"He bought a new jacket."},
   {en:"take → took",vi:"đi (xe), lấy, mất (thời gian)",ex:"We took a bus from Hà Nội."},
   {en:"come → came",vi:"đến",ex:"They came home late."},
   {en:"make → made",vi:"làm, tạo ra",ex:"I made a cake yesterday."},
   {en:"get → got",vi:"nhận, đến, trở nên",ex:"I got up at six."},
   {en:"do → did",vi:"làm",ex:"What did you do last night?"}
  ]},
  {sub:"1B · Choose the past form",d:"Choose the correct past form.",items:[
   {t:"mcq",id:"1b1",q:"Yesterday I ___ to the market.",o:["go","went","goed"],a:1,compact:true,e:"go → went."},
   {t:"mcq",id:"1b2",q:"We ___ a great time at the party.",o:["haved","had","has"],a:1,compact:true,e:"have → had."},
   {t:"mcq",id:"1b3",q:"I ___ my teacher at the shopping mall.",o:["saw","seed","sawed"],a:0,compact:true,e:"see → saw."},
   {t:"mcq",id:"1b4",q:"She ___ seafood for lunch.",o:["eated","eat","ate"],a:2,compact:true,e:"eat → ate."},
   {t:"mcq",id:"1b5",q:"He ___ a new jacket last week.",o:["buyed","bought","buy"],a:1,compact:true,e:"buy → bought."},
   {t:"mcq",id:"1b6",q:"We ___ a bus from Hà Nội.",o:["took","taked","take"],a:0,compact:true,e:"take → took."},
   {t:"mcq",id:"1b7",q:"They ___ home late last night.",o:["comed","came","come"],a:1,compact:true,e:"come → came."},
   {t:"mcq",id:"1b8",q:"I ___ a cake for my mother's birthday.",o:["made","maked","make"],a:0,compact:true,e:"make → made."}
  ]},
  {sub:"1C · Present or past?",d:"Choose the correct word.",items:[
   {t:"mcq",id:"1c1",q:"The past of “go” is…",o:["went","gone","goed"],a:0,compact:true,e:"go – went."},
   {t:"mcq",id:"1c2",q:"The past of “have” is…",o:["haved","had","has"],a:1,compact:true,e:"have – had."},
   {t:"mcq",id:"1c3",q:"The past of “see” is…",o:["seen","saw","seed"],a:1,compact:true,e:"see – saw."},
   {t:"mcq",id:"1c4",q:"The past of “buy” is…",o:["bought","buyed","boughten"],a:0,compact:true,e:"buy – bought."},
   {t:"mcq",id:"1c5",q:"The past of “do” is…",o:["doed","did","done"],a:1,compact:true,e:"do – did."},
   {t:"mcq",id:"1c6",q:"The past of “be” (I / he / she / it) is…",o:["were","was","been"],a:1,compact:true,e:"be – was (I, he, she, it) / were (you, we, they)."}
  ]},
  {sub:"1D · Spelling",d:"Write the past form. Tap 💡 for a hint.",items:[
   {t:"type",id:"1d1",q:"go → w___",ans:["went"],hint:"đã đi",e:"go – went."},
   {t:"type",id:"1d2",q:"eat → a__",ans:["ate"],hint:"đã ăn",e:"eat – ate."},
   {t:"type",id:"1d3",q:"take → t___",ans:["took"],hint:"đã đi (xe) / đã lấy",e:"take – took."},
   {t:"type",id:"1d4",q:"buy → b_____",ans:["bought"],hint:"đã mua",e:"buy – bought."},
   {t:"type",id:"1d5",q:"come → c___",ans:["came"],hint:"đã đến",e:"come – came."},
   {t:"type",id:"1d6",q:"make → m___",ans:["made"],hint:"đã làm",e:"make – made."}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"went",q:"",ans:["went"],e:"go – went."},
   {t:"type",id:"1e2",say:"had",q:"",ans:["had"],e:"have – had."},
   {t:"type",id:"1e3",say:"saw",q:"",ans:["saw"],e:"see – saw."},
   {t:"type",id:"1e4",say:"bought",q:"",ans:["bought"],e:"buy – bought."},
   {t:"type",id:"1e5",say:"took",q:"",ans:["took"],e:"take – took."},
   {t:"type",id:"1e6",say:"made",q:"",ans:["made"],e:"make – made."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"I was at home all day yesterday because I was sick.",q:"“I was at home all day yesterday because I was sick.”",o:["Hôm qua tôi ở nhà cả ngày vì tôi bị ốm.","Hôm qua tôi đi chơi cả ngày vì tôi khỏe.","Hôm qua tôi ở trường cả ngày."],a:0,e:"was at home = ở nhà; was sick = bị ốm."},
   {t:"mcq",id:"1f2",say:"The suspect was alone at the pub.",q:"“The suspect was alone at the pub.”",o:["Nghi phạm ở quán rượu một mình.","Nghi phạm đi cùng vợ đến ngân hàng.","Nghi phạm là một tài xế taxi."],a:0,e:"suspect = nghi phạm; alone = một mình; pub = quán rượu."},
   {t:"mcq",id:"1f3",say:"It was a wonderful trip. We were very happy.",q:"“It was a wonderful trip. We were very happy.”",o:["Đó là một chuyến đi tuyệt vời. Chúng tôi rất vui.","Đó là một chuyến đi chán. Chúng tôi rất mệt.","Đó là một chuyến đi ngắn. Chúng tôi rất đói."],a:0,e:"wonderful = tuyệt vời; were happy = đã rất vui."},
   {t:"type",id:"1f4",q:"Hôm qua bạn có ở nhà không?",ans:alt("Were you at home {yesterday|last night}"),e:"Were you at home yesterday?"},
   {t:"type",id:"1f5",q:"Chuyến đi của chúng tôi thật đáng nhớ.",ans:alt("Our trip was {really |very |}{memorable|wonderful}","Our trip was {really |very |}{wonderful|memorable}"),e:"Our trip was really memorable."},
   {t:"type",id:"1f6",q:"Tôi không mệt sau chuyến bay dài.",ans:alt("I wasn't tired after the {long |}flight","I was not tired after the {long |}flight"),e:"I wasn't tired after the long flight. (wasn't = was not)"},
   {t:"type",id:"1f7",q:"Tuần trước gia đình tôi ở bãi biển.",ans:alt("My family {was|were} at the beach last week","Last week my family {was|were} at the beach"),e:"My family was at the beach last week."},
   {t:"mcq",id:"1f8",say:"She was friendly and funny at the party, so everyone was happy.",q:"“She was friendly and funny at the party, so everyone was happy.”",o:["Cô ấy thân thiện và vui tính ở bữa tiệc, nên mọi người đều vui.","Cô ấy buồn và im lặng ở bữa tiệc, nên mọi người về sớm.","Cô ấy đến muộn ở bữa tiệc, nên mọi người đợi."],a:0,e:"friendly – Bài 16 (Appearance and Personality); was / were – Bài 25."},
   {t:"mcq",id:"1f9",say:"We were at the badminton court last night. It was great fun.",q:"“We were at the badminton court last night. It was great fun.”",o:["Tối qua chúng tôi ở sân cầu lông. Thật vui!","Tối qua chúng tôi ở nhà xem phim.","Tối qua chúng tôi ở tiệm giặt."],a:0,e:"badminton – Bài 21 (Sports and Exercise); was / were – Bài 25."},
   {t:"type",id:"1f10",q:"Tôi làm việc nhà cả ngày hôm qua nên tôi rất mệt.",ans:alt("I {did|do} the housework all day yesterday, so I was {very |really |}tired","I was {very |really |}tired because I {did|do} the housework all day yesterday"),e:"do the housework = làm việc nhà – Bài 18; was tired – Bài 25."},
   {t:"type",id:"1f11",q:"Tối qua chúng tôi đi hát karaoke và chúng tôi rất vui.",ans:alt("We {went|were} to karaoke last night and we were {very |really |}happy","We were at karaoke last night and we were {very |really |}happy"),e:"go to karaoke – Bài 22 (Entertainment); were happy – Bài 25."},
   {t:"type",id:"1f12",q:"Hôm qua tôi ở tiệm bánh gần trạm xe buýt.",ans:alt("I was at the bakery {near|next to|close to} the bus stop {yesterday|last night}","Yesterday I was at the bakery {near|next to|close to} the bus stop"),e:"bakery, bus stop – Bài 24 (Places); was at – Bài 25."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures: was / were",tvi:"Ngữ pháp: was và were (quá khứ của “to be”)",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"I / he / she / it + was\nyou / we / they + were",vi:"chủ ngữ + was / were",ex:"I was at home. They were at school."},
   {en:"was not = wasn't\nwere not = weren't",vi:"phủ định",ex:"She wasn't at the party."},
   {en:"Was / Were + S + …?",vi:"câu hỏi Yes / No",ex:"Were you alone? – Yes, I was. / No, I wasn't."},
   {en:"Where / When / How + was / were + S + …?",vi:"câu hỏi Wh-",ex:"How was your trip? – It was wonderful!"},
   {en:"Use was / were for locations, adjectives, feelings and nouns.",vi:"vị trí · tính từ · cảm xúc · danh từ",ex:"The bank was near the station. I was happy."}
  ]},
  {sub:"2A · was or were?",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"I ___ at home yesterday evening.",o:["was","were"],a:0,compact:true,e:"I → was."},
   {t:"mcq",id:"2a2",q:"They ___ at school last week.",o:["was","were"],a:1,compact:true,e:"They → were."},
   {t:"mcq",id:"2a3",q:"It ___ very cold last night.",o:["was","were"],a:0,compact:true,e:"It → was."},
   {t:"mcq",id:"2a4",q:"We ___ not at the party on Friday.",o:["wasn't","weren't"],a:1,compact:true,e:"We → weren't (were not)."},
   {t:"mcq",id:"2a5",q:"He ___ not tired after the trip.",o:["wasn't","weren't"],a:0,compact:true,e:"He → wasn't (was not)."},
   {t:"mcq",id:"2a6",q:"___ you at home yesterday?",o:["Was","Were"],a:1,compact:true,e:"you → Were you…?"},
   {t:"mcq",id:"2a7",q:"___ she late for the meeting?",o:["Was","Were"],a:0,compact:true,e:"she → Was she…?"},
   {t:"mcq",id:"2a8",q:"Where ___ your parents last weekend?",o:["was","were"],a:1,compact:true,e:"parents (plural) → were."},
   {t:"mcq",id:"2a9",q:"How ___ the film?",o:["was","were"],a:0,compact:true,e:"the film (singular) → was. How was the film?"},
   {t:"mcq",id:"2a10",q:"A: Were they at home? B: No, they ___.",o:["wasn't","weren't"],a:1,compact:true,e:"No, they weren't. They were at school."},
   {t:"mcq",id:"2a11",q:"A: Was it a good trip? B: Yes, it ___.",o:["was","were"],a:0,compact:true,e:"Yes, it was."},
   {t:"mcq",id:"2a12",q:"The restaurant ___ crowded at seven o'clock.",o:["was","were"],a:0,compact:true,e:"The restaurant → was."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: Vụ việc ở quán rượu",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Dictation: Jason's interview",subvi:"Nghe chép chính tả: phỏng vấn Jason",d:"Listen to the detective and Jason. Fill in the missing word in each line. Word box: seven · home · wife · pub · alone · friend.",dvi:"Nghe thám tử và Jason nói chuyện. Điền từ còn thiếu vào mỗi câu. Các từ: seven · home · wife · pub · alone · friend.",audioTitle:"🎧 Listen:",audio:AUD_JASON,items:[
   {t:"type",id:"3a1",q:"D: Where were you at ____ o'clock last night?",ans:alt("seven","7"),hint:"số 7",e:"Where were you at seven o'clock last night?"},
   {t:"type",id:"3a2",q:"J: I was at ____.",ans:["home"],hint:"ở nhà",e:"I was at home."},
   {t:"type",id:"3a3",q:"D: You weren't at ____.",ans:["home"],hint:"ở nhà",e:"You weren't at home?"},
   {t:"type",id:"3a4",q:"D: Your ____ says you were out.",ans:["wife"],hint:"vợ",e:"Your wife says you were out. She was at home alone."},
   {t:"type",id:"3a5",q:"J: Oh yes, I remember now. I was in a ____.",ans:["pub"],hint:"quán rượu bia",e:"I was in a pub."},
   {t:"type",id:"3a6",q:"D: Were you ____?",ans:["alone"],hint:"một mình",e:"Were you alone?"},
   {t:"type",id:"3a7",q:"J: No, I wasn't. I was with a ____, Kevin Smith.",ans:["friend"],hint:"bạn",e:"I was with a friend, Kevin Smith. You can ask him."}
  ]},
  {sub:"3B · Dictation: Kevin's information",subvi:"Nghe và điền thông tin về Kevin",d:"Listen to the detective talking to Kevin, Jason's friend. Complete the information. Write ONE or TWO words in each gap.",dvi:"Nghe thám tử nói chuyện với Kevin, bạn của Jason. Điền thông tin còn thiếu.",audioTitle:"🎧 Listen:",audio:AUD_KEVIN,items:[
   {t:"type",id:"3b1",q:"Kevin's job: he is a ____ ____.",ans:alt("taxi driver","taxi-driver"),hint:"nghề nghiệp",e:"I'm a taxi driver."},
   {t:"type",id:"3b2",q:"Kevin lives at 14 ____ Street.",ans:["market","Market"],hint:"chợ",e:"At 14 Market Street."},
   {t:"type",id:"3b3",q:"Kevin and Jason were ____ ____ together.",ans:alt("at school","school"),hint:"ở trường",e:"We were at school together."},
   {t:"type",id:"3b4",q:"Yesterday at 5 o'clock, Kevin was in his ____.",ans:["taxi"],hint:"xe taxi",e:"I was in my taxi all afternoon."},
   {t:"type",id:"3b5",q:"At 7 o'clock he was in a pub. It was the ____ Horse.",ans:["black","Black"],hint:"màu đen",e:"The Black Horse."},
   {t:"type",id:"3b6",q:"The pub is in ____ Street, near the station.",ans:["south","South"],hint:"phía nam",e:"In South Street. Near the station."},
   {t:"type",id:"3b7",q:"Kevin was with Jason and his ____.",ans:["wife"],hint:"vợ",e:"My wife was there."},
   {t:"type",id:"3b8",q:"Who else was there? ____ ____.",ans:alt("Jason's wife","Jasons wife"),hint:"vợ của Jason",e:"And Jason's wife."}
  ]},
  {sub:"3C · Listen again: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_JASON,items:[
   {t:"mcq",id:"3c1",q:"Where was Jason at seven o'clock last night?",o:PLACES3,a:1,compact:true,e:"I was in a pub."},
   {t:"mcq",id:"3c2",q:"Was Jason alone last night?",o:["Yes, he was.","No, he wasn't. He was with a friend."],a:1,e:"No, I wasn't. I was with a friend, Kevin Smith."}
  ]},
  {sub:"3D · Listen again: Kevin",subvi:"Nghe lại: Kevin nói gì?",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_KEVIN,items:[
   {t:"mcq",id:"3d1",q:"What is Kevin's job?",o:["a taxi driver","a teacher","a detective"],a:0,compact:true,e:"I'm a taxi driver."},
   {t:"mcq",id:"3d2",q:"Where was Kevin at 5 o'clock yesterday afternoon?",o:["in his taxi","at school","in a pub"],a:0,e:"I was in my taxi all afternoon."},
   {t:"mcq",id:"3d3",q:"Who was with Kevin at the pub?",o:["only Jason","Jason, Kevin's wife and Jason's wife"],a:1,e:"I was with Jason. My wife was there. And Jason's wife."},
   {t:"mcq",id:"3d4",q:"Is Kevin sure about who was with him?",o:["Yes, he is sure.","No, he can't remember."],a:1,compact:true,e:"Are you sure? – Yes. No. I can't remember."}
  ]},
  {sub:"3E · Listening quiz: choose the best response",subvi:"Nghe và chọn câu đáp lại phù hợp nhất",d:"Listen to the person speaking and then choose the best sentence to respond.",audioTitle:"🎧 Listen:",audio:AUD_QUIZ,items:[
   {t:"mcq",id:"3e1",q:"1",o:["We visited our friends.", "Yes, we did.", "It was last weekend."],a:1,e:"Nghe: “Did you and your family have a good weekend?” → Yes, we did."},
   {t:"mcq",id:"3e2",q:"2",o:["I think I saw him at school.", "That's wonderful.", "That's okay. You can use mine."],a:2,e:"Nghe: “I can't find my pen. Maybe I lost it.” → That's okay. You can use mine."},
   {t:"mcq",id:"3e3",q:"3",o:["I finished work at 6 o'clock.", "By taxi or by bus?", "How many times did he do that?"],a:0,e:"Nghe: “John finished work at five o'clock and then he came home.” → I finished work at 6 o'clock."},
   {t:"mcq",id:"3e4",q:"4",o:["I saw you yesterday.", "I was sick at home.", "Yes, they were."],a:1,e:"Nghe: “I didn't see you at the meeting yesterday. Where were you?” → I was sick at home."},
   {t:"mcq",id:"3e5",q:"5",o:["Where did they fly it?", "When did he do it?", "Did you enjoy your trip to New York?"],a:0,e:"Nghe: “The Wright brothers flew their first airplane in 1903.” → Where did they fly it?"},
   {t:"mcq",id:"3e6",q:"6",o:["Do you like cooking?", "That's my favorite TV show.", "At dinner time."],a:1,e:"Nghe: “First I made dinner and then I watched an hour of TV.” → That's my favorite TV show."},
   {t:"mcq",id:"3e7",q:"7",o:["No, they aren't.", "Yes, he was.", "No, he didn't."],a:2,e:"Nghe: “He doesn't look very well. Did he take any medicine?” → No, he didn't."},
   {t:"mcq",id:"3e8",q:"8",o:["I'm sorry to hear that!", "Did they take a bus?", "Where did you see him?"],a:2,e:"Nghe: “I met my old friend Charlie on the way home from school today.” → Where did you see him?"},
   {t:"mcq",id:"3e9",q:"9",o:["I think that was a good idea.", "What did you do after that?", "Okay, let's do it."],a:0,e:"Nghe: “Mr. and Mrs. Smith decided not to buy the new red sports car.” → I think that was a good idea."},
   {t:"mcq",id:"3e10",q:"10",o:["No, it didn't.", "Actually, it was a great film.", "We boarded at Gate 15."],a:1,e:"Nghe: “I was so tired that I fell asleep during the movie last night.” → Actually, it was a great film."},
   {t:"mcq",id:"3e11",q:"11",o:["I didn't know he was sick.", "Was she late for the meeting?", "What did she do after that?"],a:2,e:"Nghe: “First she talked to the director. Then she started making the report.” → What did she do after that?"},
   {t:"mcq",id:"3e12",q:"12",o:["That's wonderful!", "That's strange!", "That's too bad!"],a:0,e:"Nghe: “I didn't like my old job so I quit. I found a new job last week.” → That's wonderful!"},
   {t:"mcq",id:"3e13",q:"13",o:["She's away for the weekend.", "I'll bring you one right away.", "Did you like the soup?"],a:1,e:"Nghe: “Excuse me, I think you forgot to bring me a spoon with my soup.” → I'll bring you one right away."},
   {t:"mcq",id:"3e14",q:"14",o:["It's next to the bank.", "Yes, it was.", "Should we go back and get some?"],a:2,e:"Nghe: “I think we forgot to buy bread at the supermarket.” → Should we go back and get some?"},
   {t:"mcq",id:"3e15",q:"15",o:["I was here this morning.", "When can you go.", "Do you like living here?"],a:2,e:"Nghe: “We just moved here a few months ago.” → Do you like living here?"},
   {t:"mcq",id:"3e16",q:"16",o:["Yes, I did.", "No, I wasn't.", "Yes, it was."],a:0,e:"Nghe: “Tommy, did you finish your homework?” → Yes, I did."}
  ]}
 ]},

 {id:"p4",c:"peach",n:"4",t:"Speaking",tvi:"Phản xạ giao tiếp: Nói về quá khứ",tag:"Nói",short:"Speaking",blocks:[
  {sub:"4A · Ask and answer",subvi:"Hỏi và trả lời với bạn (Student A / Student B)",d:"Answer each question out loud. Record yourself, then tap “See examples”.",dvi:"Trả lời từng câu hỏi thành tiếng. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"4a1",say:"Where were you at seven o'clock last night?",q:"Where were you at seven o'clock last night?",model:["I was at home. I was watching TV.","I was at work until eight."]},
   {t:"speak",id:"4a2",say:"Were you alone last night?",q:"Were you alone last night?",model:["No, I wasn't. I was with my family.","Yes, I was. I was alone at home."]},
   {t:"speak",id:"4a3",say:"How was your weekend?",q:"How was your weekend?",model:["It was wonderful! We were at the beach with my family."]},
   {t:"speak",id:"4a4",say:"Where were you on your last holiday?",q:"Where were you on your last holiday?",model:["I was in Ha Long Bay with my family."]},
   {t:"speak",id:"4a5",say:"How was your trip?",q:"How was your trip?",model:["It was really memorable. The weather was great!"]},
   {t:"speak",id:"4a6",say:"Were you at the meeting this morning?",q:"Were you at the meeting this morning?",model:["No, I wasn't. I was sick at home."]}
  ]},
  {sub:"4B · Role play",subvi:"Đóng vai hội thoại với bạn",d:"Role play the conversation with your partner. Record yourself, then tap “See examples”.",dvi:"Đóng vai hội thoại với bạn. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"4b1",who:"Detective",line:"Where were you yesterday evening?",linevi:"Tối qua bạn ở đâu?",q:"Answer. Say where you were and who was with you.",qvi:"Trả lời: bạn ở đâu và ai ở cùng bạn.",model:["I was at a restaurant with my friend. We were there at seven o'clock."]},
   {t:"speak",id:"4b2",who:"Friend",line:"Did you enjoy your trip to New York?",linevi:"Bạn có thích chuyến đi New York không?",q:"Say yes or no and give a reason.",qvi:"Trả lời có hoặc không và nêu lý do.",model:["Yes, I did. It was a great trip. The city was exciting and the food was delicious."]},
   {t:"speak",id:"4b3",who:"Colleague",line:"Were you tired after the flight?",linevi:"Bạn có mệt sau chuyến bay không?",q:"Answer. Say how you felt.",qvi:"Trả lời. Nói bạn cảm thấy thế nào.",model:["Yes, I was. It was a long flight, but I was happy to be home."]}
  ]}
 ]},

 {id:"p5",c:"mint",n:"5",t:"Reading: My trip to Ha Long Bay",tvi:"Đọc hiểu: Chuyến đi Hạ Long",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read the story",subvi:"Đọc câu chuyện của Lan về chuyến đi của gia đình",d:"Lan writes about her trip with her family. Read and answer the questions below.",dvi:"Lan viết về chuyến đi cùng gia đình. Đọc và trả lời các câu hỏi bên dưới."},
  {sub:"🌊 My trip",d:"🌴 Last weekend, I was in Ha Long Bay with my family. We were very excited!\n\n🚌 On Saturday morning, we took a bus from Hà Nội. The trip was long, but the bus was comfortable. The bay was beautiful, and the water was blue and calm.\n\n⛵ In the afternoon, we were on a boat. The seafood at lunch was delicious. The weather was hot, but the sea breeze was nice. In the evening, I was tired, but I was very happy.\n\n🏠 On Sunday, we were at home again. It was a wonderful trip, and it was really memorable!"},
  {sub:"Answer the questions",subvi:"Trả lời câu hỏi",items:[
   {t:"mcq",id:"5a",q:"Where was Lan last weekend?",o:["in Hà Nội","in Ha Long Bay","at home"],a:1,compact:true,e:"Last weekend, I was in Ha Long Bay with my family."},
   {t:"mcq",id:"5b",q:"Who was with Lan?",o:["alone","her family","her friends"],a:1,compact:true,e:"I was in Ha Long Bay with my family."},
   {t:"mcq",id:"5c",q:"How did they travel to Ha Long Bay?",o:["by taxi","by bus","by train"],a:1,compact:true,e:"we took a bus from Hà Nội."},
   {t:"mcq",id:"5d",q:"How was the bay?",o:["dirty and noisy","beautiful and calm","small and crowded"],a:1,e:"The bay was beautiful, and the water was blue and calm."},
   {t:"mcq",id:"5e",q:"How was the seafood at lunch?",o:["delicious","terrible"],a:0,compact:true,e:"The seafood at lunch was delicious."},
   {t:"mcq",id:"5f",q:"They were tired and not happy on Sunday.",o:["True","False"],a:1,compact:true,e:"Sai: In the evening I was tired, but I was very happy. On Sunday we were at home again."},
   {t:"mcq",id:"5g",q:"“memorable” in this story means…",o:["boring","easy to remember","expensive"],a:1,e:"memorable = đáng nhớ (dễ nhớ, đáng nhớ lâu)."}
  ]}
 ]},

 {id:"p6",c:"lav",n:"6",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"6a",w:["yesterday evening.","I was","at home"],ans:"I was at home yesterday evening.",e:"I was at home yesterday evening."},
   {t:"order",id:"6b",w:["last weekend?","Where were","you"],ans:"Where were you last weekend?",e:"Where + were + you…?"},
   {t:"order",id:"6c",w:["at the party.","She wasn't","there"],ans:"She wasn't there at the party.",e:"wasn't = was not."},
   {t:"order",id:"6d",w:["the station.","was","The museum","near"],ans:"The museum was near the station.",e:"The museum was near the station. (near = gần)"},
   {t:"order",id:"6e",w:["after the flight?","Were","you tired"],ans:"Were you tired after the flight?",e:"Were you…? → Yes, I was. / No, I wasn't."},
   {t:"order",id:"6f",w:["yesterday.","They were","at school"],ans:"They were at school yesterday.",e:"they → were."},
   {t:"order",id:"6g",w:["the trip?","How was","your"],ans:"How was your trip?",e:"How was your trip? (hỏi về chuyến đi)"},
   {t:"order",id:"6h",w:["really great film.","It was a","very"],ans:"It was a very great film.",e:"It was a very great film. (một bộ phim rất hay)"}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Talking about yesterday",subvi:"Nói về hôm qua",d:"Mai and Lan are talking about yesterday. Write ONE missing word in each gap. Tap 💡 for a hint.",dvi:"Mai và Lan đang nói về hôm qua. Điền MỘT từ còn thiếu vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"7a",q:"Mai: Where ____ you yesterday morning?",ans:["were"],hint:"bạn đã ở (số nhiều)",e:"Where were you yesterday morning?"},
   {t:"type",id:"7b",q:"Lan: We ____ at the airport with my family.",ans:["were"],hint:"chúng tôi đã ở",e:"We were at the airport with my family."},
   {t:"type",id:"7c",q:"Mai: ____ you tired after the flight?",ans:["Were"],hint:"có … không?",e:"Were you tired after the flight?"},
   {t:"type",id:"7d",q:"Lan: Yes, I ____. It was a long flight.",ans:["was"],hint:"đã (tôi)",e:"Yes, I was. It was a long flight."},
   {t:"type",id:"7e",q:"Mai: How ____ your trip last weekend?",ans:["was"],hint:"thế nào",e:"How was your trip last weekend?"},
   {t:"type",id:"7f",q:"Lan: It ____ really memorable!",ans:["was"],hint:"đã (nó)",e:"It was really memorable!"},
   {t:"type",id:"7g",q:"Mai: ____ they at home yesterday?",ans:["Were"],hint:"có … không?",e:"Were they at home yesterday?"},
   {t:"type",id:"7h",q:"Lan: No, they ____. They were at school.",ans:alt("weren't","were not"),hint:"không phải (họ)",e:"No, they weren't. They were at school."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"8A · Useful phrases",subvi:"Mẫu câu hữu ích: nói về việc đã xảy ra",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"8B · British vs American English",d:"Both are correct. Remember: flat = apartment, queue = line.",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"8C · Listen for numbers",subvi:"Nghe và viết số",d:"Tap 🔊 and write the number you hear (use digits, e.g. 25).",dvi:"Bấm 🔊, nghe và viết con số (viết bằng chữ số, ví dụ 25).",noPrompt:true,items:[
   {t:"type",id:"8c1",say:"It was about seven o'clock last night.",q:"",ans:["7","seven"],e:"seven o'clock = 7 giờ."},
   {t:"type",id:"8c2",say:"The bank is at number fourteen Market Street.",q:"",ans:["14","fourteen"],e:"number fourteen (14) Market Street."},
   {t:"type",id:"8c3",say:"We were on the boat for twenty minutes.",q:"",ans:["20","twenty"],e:"twenty (20) minutes."},
   {t:"type",id:"8c4",say:"The trip was two hundred kilometers.",q:"",ans:["200","two hundred"],e:"two hundred (200) kilometers."},
   {t:"type",id:"8c5",say:"I was at the gym at half past six.",q:"",ans:["6.30","6:30","630","six thirty","half past six"],e:"half past six = 6:30."}
  ]},
  {sub:"8D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"8d1",q:"Someone asks how your weekend was. It was great.",qvi:"Có người hỏi cuối tuần của bạn thế nào. Nó rất tuyệt.",o:["It was great! We were at the beach.","Weekend is great. I beach.","Yes, weekend."],a:0,e:"It was great! + kể thêm chi tiết."},
   {t:"mcq",id:"8d2",q:"Your friend tells you bad news. You want to show sympathy.",qvi:"Bạn của bạn kể tin buồn. Bạn muốn thể hiện sự thông cảm.",o:["I'm sorry to hear that!","That's wonderful!","Yes, I was."],a:0,e:"I'm sorry to hear that! = Tôi rất tiếc khi nghe điều đó!"},
   {t:"mcq",id:"8d3",q:"You want to ask someone what they did after the party.",qvi:"Bạn muốn hỏi ai đó đã làm gì sau bữa tiệc.",o:["What did you do after the party?","What was you do?","Did you after party?"],a:0,e:"What did you do…? (did + V nguyên mẫu)"},
   {t:"mcq",id:"8d4",q:"Someone asks if you were at the meeting. You were sick.",qvi:"Có người hỏi bạn có ở cuộc họp không. Bạn bị ốm.",o:["No, I wasn't. I was sick at home.","No, I didn't. I sick at home.","Yes, I were sick."],a:0,e:"No, I wasn't. I was sick at home."},
   {t:"mcq",id:"8d5",q:"Your friend asks if you enjoyed the film. You loved it.",qvi:"Bạn của bạn hỏi bạn có thích bộ phim không. Bạn rất thích nó.",o:["Yes, I did. It was actually a great film.","No, it wasn't. It was boring.","Yes, I were."],a:0,e:"Yes, I did. It was actually a great film. (Actually = thật ra)"}
  ]}
 ]},

 {id:"p9",c:"lemon",n:"9",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"9A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"9a1",s:"Was you at home yesterday?",bad:0,fix:"Were you at home yesterday?",e:"you → Were you…?"},
   {t:"err",id:"9a2",s:"They was at school last week.",bad:1,fix:"They were at school last week.",e:"they → were."},
   {t:"err",id:"9a3",s:"She weren't at home last night.",bad:1,fix:"She wasn't at home last night.",e:"she → wasn't."},
   {t:"err",id:"9a4",s:"How were your trip last weekend?",bad:1,fix:"How was your trip last weekend?",e:"trip (singular) → was."},
   {t:"err",id:"9a5",s:"We was tired after the flight.",bad:1,fix:"We were tired after the flight.",e:"we → were."},
   {t:"err",id:"9a6",s:"I was at the party last night, and it were great.",bad:9,fix:"I was at the party last night, and it was great.",e:"it → was."},
   {t:"err",id:"9a7",s:"Was they happy at the party?",bad:0,fix:"Were they happy at the party?",e:"they → Were they…?"}
  ]},
  {sub:"9B · at, on or in?",subvi:"Chọn giới từ at / on / in",d:"on + day / street · at + time / place · in + month / year / part of the day",dvi:"on + thứ, ngày · at + giờ, địa điểm · in + tháng, năm, buổi trong ngày",items:[
   {t:"mcq",id:"9b1",q:"We were at the beach ___ last weekend.",o:["last","yesterday","in"],a:0,compact:true,e:"last weekend (không có giới từ)."},
   {t:"mcq",id:"9b2",q:"I was at the gym ___ the morning.",o:["at","on","in"],a:2,compact:true,e:"in the morning = buổi sáng."},
   {t:"mcq",id:"9b3",q:"She was at work ___ Monday.",o:["on","in","at"],a:0,compact:true,e:"on Monday = vào thứ Hai."},
   {t:"mcq",id:"9b4",q:"___ was your birthday party?",o:["When","Where","Who"],a:0,compact:true,e:"When was…? = khi nào…?"},
   {t:"mcq",id:"9b5",q:"I was tired ___ the flight.",o:["after","before","at"],a:0,compact:true,e:"after the flight = sau chuyến bay."},
   {t:"mcq",id:"9b6",q:"It was hot ___ the afternoon.",o:["in","at","on"],a:0,compact:true,e:"in the afternoon = buổi chiều."}
  ]},
  {sub:"9C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"9c1",who:"Friend",line:"How was your weekend?",q:"",o:["It was wonderful! We were at the beach with my family.","It was beach. I family.","Weekend was yes."],a:0,e:"How was…? → It was + tính từ + kể thêm."},
   {t:"mcq",id:"9c2",who:"Colleague",line:"Were you at the meeting this morning?",q:"",o:["No, I wasn't. I was sick at home.","No, I didn't be meeting.","Yes, I were meeting."],a:0,e:"Were you…? → No, I wasn't."},
   {t:"mcq",id:"9c3",who:"Friend",line:"Did you enjoy your trip to Ha Long Bay?",q:"",o:["Yes, I did. The bay was beautiful.","Yes, I was. Ha Long Bay is a trip.","No, I did beautiful."],a:0,e:"Did you enjoy…? → Yes, I did."},
   {t:"mcq",id:"9c4",who:"Tourist",line:"Where were you yesterday afternoon?",q:"",o:["I was at my sister's house.","I was yesterday house.","My sister house was."],a:0,e:"Where were you…? → I was at + địa điểm."}
  ]},
  {sub:"9D · Say it in English",subvi:"Dịch sang tiếng Anh",d:"Write the English sentence. Tap 💡 for a hint.",dvi:"Viết câu tiếng Anh. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"9d1",q:"Hôm qua tôi ở trên xe buýt lúc 8 giờ sáng.",ans:alt("I was on the bus at 8 {a.m.|am|in the morning}","I was on the bus at eight {a.m.|am|in the morning}"),hint:"on the bus · at eight",e:"I was on the bus at 8 a.m. yesterday."},
   {t:"type",id:"9d2",q:"Tuần trước gia đình bạn đi chơi lúc nào vậy?",ans:alt("When did your family go out last week","When did your family go out {on|} last week"),hint:"When did … go out…?",e:"When did your family go out last week?"},
   {t:"type",id:"9d3",q:"Hôm qua anh ấy có ở nhà không?",ans:alt("Was he at home yesterday","Was he at home {last night|yesterday}"),hint:"Was … at home…?",e:"Was he at home yesterday?"},
   {t:"type",id:"9d4",q:"Chúng tôi không hào hứng về buổi tiệc cho lắm.",ans:alt("We weren't very excited about the party","We were not very excited about the party","We weren't {really |}excited about the party"),hint:"weren't · excited about",e:"We weren't very excited about the party."}
  ]},
  {sub:"9E · Writing",subvi:"Viết đoạn văn",d:"Write 50–80 words: Describe your last weekend. Where were you? Who was with you? How was it? Use was / were at least FOUR times. Your teacher will mark this part.",dvi:"Viết 50–80 từ: Tả cuối tuần vừa rồi của bạn. Bạn đã ở đâu? Ai đi cùng bạn? Thế nào? Dùng was / were ít nhất BỐN lần. Giáo viên sẽ chấm phần này.",items:[
   {t:"free",id:"9e",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Where you were · Bạn đã ở đâu","Who was with you · Ai đi cùng","How it was (was / were) · Cuối tuần thế nào","A feeling or an opinion · Cảm xúc hoặc ý kiến"],model:"Last weekend, I was at my parents' house in the countryside. My brother and his wife were there too. On Saturday, we were in the garden, and the weather was perfect. In the evening, we were tired but happy. It was a wonderful weekend, and I was really relaxed."}
  ]}
 ]},
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["25"] = { id:"25", title:"Lesson 25: Past events", vocab:[], lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|i was at home yesterday.": "lessons/25/tts/f8c51c79b1ab.m.mp3",
"0|they were at school last week.": "lessons/25/tts/1b5aa20bc613.m.mp3",
"0|she wasn't at the party.": "lessons/25/tts/c8d6f903563e.m.mp3",
"0|we weren't tired after the flight.": "lessons/25/tts/a61fa5c00775.m.mp3",
"0|were you alone last night? – yes, i was. / no, i wasn't.": "lessons/25/tts/4f555d8634e2.m.mp3",
"0|where were you yesterday? – i was at the airport.": "lessons/25/tts/bd10dcac53f5.m.mp3",
"0|where were you at seven o'clock last night?": "lessons/25/tts/622ee55dcd6b.m.mp3",
"1|i was at home.": "lessons/25/tts/ec70454699bf.f.mp3",
"0|you weren't at home? your wife says you were out. she was at home alone.": "lessons/25/tts/5ee471d6895d.m.mp3",
"1|oh yes, i remember now. i was in a pub.": "lessons/25/tts/f78d9e2f3422.f.mp3",
"0|were you alone?": "lessons/25/tts/5ba1a5826a13.m.mp3",
"1|no, i wasn't. i was with a friend, kevin smith. you can ask him.": "lessons/25/tts/b8b3b11f53f8.f.mp3",
"0|where were you last night?": "lessons/25/tts/86818706ed68.m.mp3",
"0|i was at home. i was alone.": "lessons/25/tts/504d62b98e4a.m.mp3",
"0|how was your weekend?": "lessons/25/tts/67bcbc1b4614.m.mp3",
"0|it was wonderful!": "lessons/25/tts/3117bece026d.m.mp3",
"0|were you at the party? – no, i wasn't.": "lessons/25/tts/990f9ef482fb.m.mp3",
"0|i'm sorry to hear that!": "lessons/25/tts/c6fb247495ee.m.mp3",
"0|that's wonderful!": "lessons/25/tts/1a0dbc87957e.m.mp3",
"0|did they take a bus?": "lessons/25/tts/0dc3b79292de.m.mp3",
"0|where did you see him?": "lessons/25/tts/fcb44f43b6ee.m.mp3",
"0|what did you do after that?": "lessons/25/tts/06254c18a8eb.m.mp3",
"0|i was at home. they were at school.": "lessons/25/tts/17b6b0b9fa7f.m.mp3",
"0|i went to the beach last weekend.": "lessons/25/tts/d11d9e3f983f.m.mp3",
"0|we had a great time.": "lessons/25/tts/fbe021f29b2b.m.mp3",
"0|i saw my friends at the party.": "lessons/25/tts/0159b8ae313b.m.mp3",
"0|she ate seafood for lunch.": "lessons/25/tts/0a1162ca4bc3.m.mp3",
"0|he bought a new jacket.": "lessons/25/tts/2707497fb5ff.m.mp3",
"0|we took a bus from hà nội.": "lessons/25/tts/ecd6f26430c3.m.mp3",
"0|they came home late.": "lessons/25/tts/72e38e732fd3.m.mp3",
"0|i made a cake yesterday.": "lessons/25/tts/1a927ef87253.m.mp3",
"0|i got up at six.": "lessons/25/tts/da337aec6197.m.mp3",
"0|what did you do last night?": "lessons/25/tts/f9e48b60a403.m.mp3",
"0|went": "lessons/25/tts/9bc1b275432a.m.mp3",
"0|had": "lessons/25/tts/38f6ed39d718.m.mp3",
"0|saw": "lessons/25/tts/b72c32c12ef5.m.mp3",
"0|bought": "lessons/25/tts/bd6d7728a148.m.mp3",
"0|took": "lessons/25/tts/dd1119d28814.m.mp3",
"0|made": "lessons/25/tts/aaceda54b9c3.m.mp3",
"0|i was at home all day yesterday because i was sick.": "lessons/25/tts/7a4d76fba400.m.mp3",
"0|the suspect was alone at the pub.": "lessons/25/tts/1c5ef920c50a.m.mp3",
"0|it was a wonderful trip. we were very happy.": "lessons/25/tts/3f8fd57e4c3f.m.mp3",
"0|she was friendly and funny at the party, so everyone was happy.": "lessons/25/tts/13520791799a.m.mp3",
"0|we were at the badminton court last night. it was great fun.": "lessons/25/tts/c00dc4de837a.m.mp3",
"0|were you alone? – yes, i was. / no, i wasn't.": "lessons/25/tts/3b03fad67690.m.mp3",
"0|how was your trip? – it was wonderful!": "lessons/25/tts/c081adff021e.m.mp3",
"0|the bank was near the station. i was happy.": "lessons/25/tts/5934a57d3585.m.mp3",
"0|i was at home. i was watching tv.": "lessons/25/tts/259ff97f2d81.m.mp3",
"0|i was at work until eight.": "lessons/25/tts/a8417e8f215d.m.mp3",
"0|were you alone last night?": "lessons/25/tts/e582fa3e87d6.m.mp3",
"0|no, i wasn't. i was with my family.": "lessons/25/tts/549cdc9966d0.m.mp3",
"0|yes, i was. i was alone at home.": "lessons/25/tts/d078eb985366.m.mp3",
"0|it was wonderful! we were at the beach with my family.": "lessons/25/tts/329c8e8e2c68.m.mp3",
"0|where were you on your last holiday?": "lessons/25/tts/66d15f796c83.m.mp3",
"0|i was in ha long bay with my family.": "lessons/25/tts/caf07d03929e.m.mp3",
"0|how was your trip?": "lessons/25/tts/cd61c8510f3d.m.mp3",
"0|it was really memorable. the weather was great!": "lessons/25/tts/585561aed68b.m.mp3",
"0|were you at the meeting this morning?": "lessons/25/tts/98d2f6d511be.m.mp3",
"0|no, i wasn't. i was sick at home.": "lessons/25/tts/359be7c69086.m.mp3",
"0|i was at a restaurant with my friend. we were there at seven o'clock.": "lessons/25/tts/2d6852998be7.m.mp3",
"0|yes, i did. it was a great trip. the city was exciting and the food was delicious.": "lessons/25/tts/1a7e0fb949df.m.mp3",
"0|yes, i was. it was a long flight, but i was happy to be home.": "lessons/25/tts/d4b840c3e6cf.m.mp3",
"0|it was about seven o'clock last night.": "lessons/25/tts/08906061d75c.m.mp3",
"0|the bank is at number fourteen market street.": "lessons/25/tts/9795c03d9912.m.mp3",
"0|we were on the boat for twenty minutes.": "lessons/25/tts/83cdb6ac5d05.m.mp3",
"0|the trip was two hundred kilometers.": "lessons/25/tts/4f8dbaa00381.m.mp3",
"0|i was at the gym at half past six.": "lessons/25/tts/cb7d0f5ccbd0.m.mp3",
"0|were you at home yesterday?": "lessons/25/tts/6c458591b159.m.mp3",
"0|she wasn't at home last night.": "lessons/25/tts/33b459975b2c.m.mp3",
"0|how was your trip last weekend?": "lessons/25/tts/86a2de8585b4.m.mp3",
"0|we were tired after the flight.": "lessons/25/tts/cafa180e36dd.m.mp3",
"0|i was at the party last night, and it was great.": "lessons/25/tts/71420c77f87c.m.mp3",
"0|were they happy at the party?": "lessons/25/tts/0a0dee59f12c.m.mp3",
"0|last weekend, i was at my parents' house in the countryside. my brother and his wife were there too. on saturday, we were in the garden, and the weather was perfect. in the evening, we were tired but happy. it was a wonderful weekend, and i was really relaxed.": "lessons/25/tts/775f9bfa4e1a.m.mp3"
});
/* TTS-CLIPS-END */
