/* ====== DỮ LIỆU BÀI 24 · PLACES (Địa điểm) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập
   THEME   : màu riêng cho bài 24 (bản đồ thị trấn: xanh biển đậm, biển báo vàng, đường phố, ghim đỏ)
             + sticker (hàng cửa hiệu dọc đường ở đầu trang, mỗi phần một sticker).
             Chỉ áp dụng khi mở bài 24 (không ảnh hưởng bài khác). */
(function(){
/* ---------- Theme riêng của bài 24 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=24(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-24")) return;
  const skyline = "url(\"data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="60" viewBox="0 0 360 60">' +
    '<g fill="#ffffff" fill-opacity=".13"><rect x="4" y="22" width="26" height="38"/><rect x="34" y="8" width="22" height="52"/><rect x="60" y="30" width="30" height="30"/>' +
    '<rect x="94" y="14" width="24" height="46"/><rect x="122" y="26" width="34" height="34"/><rect x="160" y="4" width="20" height="56"/><rect x="184" y="24" width="28" height="36"/>' +
    '<rect x="216" y="12" width="26" height="48"/><rect x="246" y="32" width="32" height="28"/><rect x="282" y="18" width="22" height="42"/><rect x="308" y="28" width="30" height="32"/></g>' +
    '<g fill="#ffe08a" fill-opacity=".55"><rect x="40" y="16" width="4" height="4"/><rect x="46" y="28" width="4" height="4"/><rect x="100" y="22" width="4" height="4"/>' +
    '<rect x="166" y="14" width="4" height="4"/><rect x="222" y="22" width="4" height="4"/><rect x="288" y="28" width="4" height="4"/><rect x="12" y="34" width="4" height="4"/></g></svg>') + "\")";
  const css = `
:root{
  --pink:#ffe0e0;--pink2:#e8767a;--pinkd:#9a2630;
  --lav:#e6e3fb;--lav2:#8f86d8;--lavd:#41378f;
  --lemon:#fff0bd;--lemon2:#f0bc2e;--lemond:#6b4d00;
  --peach:#ffe6d2;--peach2:#f09a5c;--peachd:#8a410d;
  --sky:#d7ecfa;--sky2:#4f9fd6;--skyd:#144f7d;
  --mint:#d8f2e4;--mint2:#52b88a;--mintd:#166240;
  --line:#dde9ee;
}
body{background:
  linear-gradient(rgba(79,159,214,.07) 1px,transparent 1px) 0 0/34px 34px,
  linear-gradient(90deg,rgba(79,159,214,.07) 1px,transparent 1px) 0 0/34px 34px,
  linear-gradient(170deg,#f3f9fd 0%,#fbf8ee 55%,#eef8f1 100%) fixed}
.hero{position:relative;overflow:hidden;padding-top:30px;padding-bottom:64px;border:3px solid #f6c945;border-radius:22px;
  background:${skyline} 0 100%/360px 60px repeat-x,linear-gradient(125deg,#14456d 0%,#1d6c93 55%,#2a8cab 100%);
  box-shadow:0 8px 22px rgba(15,60,90,.25)}
.hero::before{content:"";position:absolute;left:0;right:0;bottom:0;height:22px;background:#3b4752;
  border-top:3px solid #aab6bf}
.hero::after{content:"";position:absolute;left:12px;right:12px;bottom:9px;height:4px;
  background:repeating-linear-gradient(90deg,#ffe58a 0 22px,transparent 22px 40px);border-radius:2px}
.hero h1{color:#fff6cf;text-shadow:0 2px 6px rgba(0,0,0,.35)}
.hero p,.hero .note{color:#e3f2fa}
.hero-logo{background:#fffaf0;border-radius:16px;padding:6px 10px;height:80px;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.hero input[type=text]{border-color:#f6c945}
.stk{position:absolute;left:10px;right:10px;bottom:24px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
.stk span{font-size:30px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3));transform:rotate(var(--r,0deg))}
.stk span:nth-child(odd){--r:-5deg}.stk span:nth-child(even){--r:6deg;font-size:27px}
.stk-pin{position:absolute;right:112px;top:8px;font-size:30px;transform:rotate(14deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}
.stk-sign{position:absolute;left:14px;top:-2px;background:#f6c945;color:#3a2d00;font-weight:800;font-size:12px;padding:3px 12px 3px;border-radius:0 0 10px 10px;letter-spacing:.5px;box-shadow:0 2px 4px rgba(0,0,0,.25);pointer-events:none}
.bar .fill,.hwbar .fill{background:repeating-linear-gradient(90deg,#f6c945 0 14px,#ffe58a 14px 22px)}
.bar .track,.hwbar .track{background:#46535e}
.tabs button.on{background:#14456d;border-color:#14456d}
.hwbar{border:2px solid #bcd9e8}
@media (max-width:600px){.hero-logo{height:58px;padding:4px 8px}.stk span{font-size:22px}.stk span:nth-child(even){font-size:20px}.stk-pin{right:78px;font-size:24px}}
.part{border:2px solid color-mix(in srgb,var(--c2) 45%,#fff)}
.phead{position:relative;background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 16px,transparent 16px 32px);background-size:100% 4px;background-repeat:no-repeat;background-position:0 100%}
.phead::before{content:var(--stk,"📍");display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 44px;
  font-size:26px;border-radius:50%;background:#fff;border:3px dashed var(--c2);transform:rotate(-8deg);box-shadow:0 2px 6px rgba(0,0,0,.1)}
#p1{--stk:"🍞"}#p2{--stk:"🧭"}#p3{--stk:"🎧"}#p4{--stk:"📰"}#p5{--stk:"🧩"}#p6{--stk:"💬"}#p7{--stk:"🚌"}#p8{--stk:"⭐"}#p9{--stk:"🎤"}
.sub h3::before{content:"📍 "}
.sub{border-left:5px solid var(--c2)}
.spk{min-height:30px;min-width:30px;padding:2px 7px;font-size:14px}
#p4 .pbody > .sub:nth-child(2){background:#fff;border:2px solid var(--mint2);border-left-width:6px}
#p4 .pbody > .sub:nth-child(2) p{color:#1f2a30;font-size:17.5px;line-height:1.8;white-space:pre-line}
`;
  const st = document.createElement("style"); st.id = "theme-24"; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  /* sticker: hàng cửa hiệu dọc con đường ở cuối khung tiêu đề */
  let tries = 0;
  (function addStickers(){
    const h = document.querySelector(".hero");
    if (!h) { if (tries++ < 60) setTimeout(addStickers, 100); return; }
    if (h.querySelector(".stk")) return;
    const row = document.createElement("div"); row.className = "stk";
    ["🍞","☕","💊","🚌","🏋️","🏬","🛒","🍜","💈","🏪"].forEach(function(e){ const s = document.createElement("span"); s.textContent = e; row.appendChild(s); });
    h.appendChild(row);
    const pin = document.createElement("div"); pin.className = "stk-pin"; pin.textContent = "📍"; h.appendChild(pin);
    const sign = document.createElement("div"); sign.className = "stk-sign"; sign.textContent = "MAIN STREET · PLACES"; h.appendChild(sign);
  })();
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

const VOCAB = [
 {w:"Coffee shop",ipa:"/ˈkɒfi ʃɒp/",vi:"quán cà phê",ex:"Let's meet at the coffee shop at four.",img:"Coffee_shop"},
 {w:"Pharmacy",ipa:"/ˈfɑːməsi/",vi:"hiệu thuốc, nhà thuốc",ex:"I need to buy some medicine at the pharmacy.",img:"Pharmacy"},
 {w:"Bakery",ipa:"/ˈbeɪkəri/",vi:"tiệm bánh mì, tiệm bánh",ex:"The bakery sells fresh bread every morning.",img:"Bakery"},
 {w:"Bus stop",ipa:"/bʌs stɒp/",vi:"trạm xe buýt",ex:"I wait for the bus at the bus stop near my house.",img:"Bus_stop"},
 {w:"Gym",ipa:"/dʒɪm/",vi:"phòng tập thể hình",ex:"I hit the gym three times a week to keep fit.",img:"Gym"},
 {w:"Convenience store",ipa:"/kənˈviːniəns stɔː(r)/",vi:"cửa hàng tiện lợi",ex:"The convenience store is open 24 hours a day.",img:"Convenience_store"},
 {w:"Shopping mall",ipa:"/ˈʃɒpɪŋ mɔːl/",vi:"trung tâm thương mại",ex:"We go to the shopping mall every weekend.",img:"Shopping_mall"},
 {w:"Eatery",ipa:"/ˈiːtəri/",vi:"quán ăn bình dân",ex:"There's a cheap eatery near the building site.",img:"Eatery"},
 {w:"Hair salon",ipa:"/ˈheə sælɒn/",vi:"tiệm làm tóc",ex:"She is getting her hair cut at the hair salon.",img:"Hair_salon"},
 {w:"Grocery store",ipa:"/ˈɡrəʊsəri stɔː(r)/",vi:"cửa hàng thực phẩm, tạp hóa",ex:"I buy fruit and vegetables at the grocery store.",img:"Grocery_store"}
];

const PHRASES = [
 ["","Excuse me! Where is the nearest pharmacy?","Xin lỗi! Hiệu thuốc gần nhất ở đâu ạ?"],
 ["","Are there any coffee shops near here?","Gần đây có quán cà phê nào không?"],
 ["","There's a bakery on Pine Street.","Có một tiệm bánh mì trên đường Pine."],
 ["","It's near the bus stop.","Nó ở gần trạm xe buýt."],
 ["","It's behind the shopping mall.","Nó ở phía sau trung tâm thương mại."],
 ["","It's opposite the gym.","Nó ở đối diện phòng tập gym."],
 ["","How far is it from here to the station?","Từ đây đến nhà ga bao xa?"],
 ["","It's about two kilometers.","Khoảng hai ki-lô-mét."],
 ["","How can I get there?","Tôi đến đó bằng cách nào?"],
 ["","You can go there by bus.","Bạn có thể đến đó bằng xe buýt."],
 ["","Can I go there on foot?","Tôi đi bộ đến đó được không?"],
 ["","Can you tell me the way to the nearest bank?","Bạn chỉ giúp tôi đường đến ngân hàng gần nhất được không?"],
 ["","As a matter of fact, I'm going that way myself.","Thật ra tôi cũng đang đi hướng đó."]
];

const UKUS = [
 ["chemist's","drugstore / pharmacy","hiệu thuốc"],
 ["petrol station","gas station","trạm xăng"],
 ["cinema","movie theater","rạp chiếu phim"],
 ["car park","parking lot","bãi đỗ xe (Bài 23)"],
 ["pavement","sidewalk","vỉa hè"],
 ["underground / tube","subway","tàu điện ngầm"],
 ["shop","store","cửa hàng"],
 ["corner shop","convenience store","cửa hàng tiện lợi"],
 ["take-away","takeout","đồ ăn mua mang đi"],
 ["football pitch","soccer field","sân bóng đá"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Places (Địa điểm)",words:VOCAB.map(function(v){ return v.w; })},
 {type:"dialogs",c:"sky",title:"Guess the place · Đoán địa điểm",groups:[
   {title:"Where is it?",lines:[["A","Students often stay here for months or years."],["A","They usually share rooms with other students."],["A","It is close to a university or school, and it's cheap for students to live in. Where is it?"],["B","It's a dorm!"]]}
 ]},
 {type:"grammar",c:"lemon",title:"Useful phrases · Asking about places, distance and transportation",items:[
   {rule:"Asking about places · Hỏi về địa điểm",ex:["Excuse me! Where is the nearest pharmacy?","Are there any coffee shops near here?","There's a bakery on Pine Street. It's near / behind / opposite the bank."]},
   {rule:"Asking about distance · Hỏi về khoảng cách",ex:["How far is it from here to the station?","It's about two kilometers."]},
   {rule:"Asking about transportation · Hỏi về phương tiện",ex:["How can I get there?","You can go there by bus.","Can I go there on foot?"],note:"on foot = đi bộ (không nói “by foot”). by + phương tiện: by bus, by taxi, by motorbike, by car."}
 ]},
 {type:"dialogs",c:"peach",title:"Asking the way · Hỏi đường",groups:[
   {title:"Can you tell me the way?",lines:[["A","Excuse me? Can you tell me the way to the nearest bank?"],["B","Yes, it's on Geneva Street."],["A","As a matter of fact, I'm going that way myself."],["B","So if you come with me, I will show you."],["A","Thanks very much."],["B","You're welcome."]]},
   {title:"At the pharmacy",lines:[["A","Excuse me! Is there a pharmacy near here?"],["B","Yes, there's one on Pine Street. It's opposite the bakery."],["A","How far is it from here?"],["B","It's about five hundred meters. You can walk there in five minutes."]]}
 ]},
 {type:"images",c:"mint",title:"Look at the map · Nhìn bản đồ",images:[{src:"map_main_street.jpg",alt:"Bản đồ: Bakery, Bank, Grocery Store, Theater, Hospital, Park, Laundromat, Library, Parking Lot, Gas Station, Shopping Mall, Bus Stop; Main Street, Smith Street, Pine Street"}],note:"e.g. The bank is between the bakery and the grocery store. The library is opposite the bank."},
 {type:"dialogs",c:"lav",title:"Let's talk · Work in pairs (Student A / Student B)",groups:[
   {title:"Look at the map and take turns",lines:[["A","Where is the library?"],["B","It's opposite the bank, across Main Street."],["A","Is there a gas station near here?"],["B","Yes, there is. It's next to the shopping mall."],["A","What is next to the park?"],["B","The hospital."],["A","Is the library across from the hospital?"],["B","No, there isn't. It's across from the bank."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Asking about places",phrases:PHRASES},
 {type:"table",c:"lav",title:"British vs American English",table:{head:["British English","American English","Nghĩa"],rows:UKUS}}
];

const AUD_WAY    = [{label:"Asking the way (the recording from the lesson)",src:"audio/way_to_bank.mp3"}];
const AUD_TOWN   = [{label:"Places in a town (the recording from the lesson)",src:"audio/town_places.mp3"}];
const AUD_CITIES = [{label:"People talking about cities (8 short conversations)",src:"audio/cities.mp3"}];
const PLACES5 = ["café","bookshop","food shop","bank","restaurant"];
const MAPPREP = ["next to","between","opposite","behind","in front of"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Địa điểm",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture and choose the correct answer.",dvi:"Nhìn hình và chọn đáp án đúng.",items:[
   {t:"mcq",id:"1b1",img:"Bakery",q:"I buy fresh bread at the ___ every morning.",o:["pharmacy","bakery","gym","bus stop"],a:1,e:"bakery = tiệm bánh mì."},
   {t:"mcq",id:"1b2",img:"Pharmacy",q:"I have a headache. I'm going to the ___ to buy some medicine.",o:["pharmacy","hair salon","eatery","bakery"],a:0,e:"pharmacy = hiệu thuốc (medicine = thuốc)."},
   {t:"mcq",id:"1b3",img:"Gym",q:"She hits the ___ three times a week to keep fit.",o:["coffee shop","gym","shopping mall","bus stop"],a:1,e:"hit the gym = đi tập gym; keep fit = giữ dáng, giữ sức khỏe."},
   {t:"mcq",id:"1b4",img:"Bus_stop",q:"I'm waiting for bus number 16 at the ___.",o:["grocery store","gym","bus stop","bakery"],a:2,e:"bus stop = trạm xe buýt."},
   {t:"mcq",id:"1b5",img:"Coffee_shop",q:"Let's grab some coffee at the ___ after work.",o:["hair salon","coffee shop","pharmacy","gym"],a:1,e:"grab some coffee = uống nhanh một ly cà phê."},
   {t:"mcq",id:"1b6",img:"Convenience_store",q:"The ___ is open 24 hours, so I can buy snacks late at night.",o:["shopping mall","bakery","convenience store","gym"],a:2,e:"convenience store = cửa hàng tiện lợi (mở cửa lâu, hàng nhỏ gọn)."},
   {t:"mcq",id:"1b7",img:"Hair_salon",q:"I'm going to the ___ to get a haircut.",o:["hair salon","eatery","pharmacy","bus stop"],a:0,e:"hair salon = tiệm làm tóc."},
   {t:"mcq",id:"1b8",img:"Eatery",q:"Construction workers have lunch at a cheap ___ near the site.",o:["bakery","gym","eatery","coffee shop"],a:2,e:"eatery = quán ăn bình dân (cheap, not too expensive)."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với từ",d:"Tap a picture, then tap the matching word.",dvi:"Bấm vào một hình rồi bấm từ phù hợp.",items:[
   {t:"match",id:"1c",pairs:["Grocery store","Shopping mall","Bakery","Coffee shop","Hair salon","Convenience store"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"bakery",img:"Bakery"},
   {t:"scramble",id:"1d2",word:"pharmacy",img:"Pharmacy"},
   {t:"scramble",id:"1d3",word:"eatery",img:"Eatery"},
   {t:"scramble",id:"1d4",word:"grocery",img:"Grocery_store"},
   {t:"scramble",id:"1d5",word:"salon",img:"Hair_salon"},
   {t:"scramble",id:"1d6",word:"mall",img:"Shopping_mall"}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"pharmacy",q:"",ans:["pharmacy"],e:"pharmacy /ˈfɑːməsi/ = hiệu thuốc."},
   {t:"type",id:"1e2",say:"bakery",q:"",ans:["bakery"],e:"bakery /ˈbeɪkəri/ = tiệm bánh mì."},
   {t:"type",id:"1e3",say:"bus stop",q:"",ans:["bus stop","busstop"],e:"bus stop = trạm xe buýt."},
   {t:"type",id:"1e4",say:"convenience store",q:"",ans:["convenience store"],e:"convenience store = cửa hàng tiện lợi."},
   {t:"type",id:"1e5",say:"shopping mall",q:"",ans:["shopping mall"],e:"shopping mall = trung tâm thương mại."},
   {t:"type",id:"1e6",say:"hair salon",q:"",ans:["hair salon"],e:"hair salon = tiệm làm tóc."},
   {t:"type",id:"1e7",say:"grocery store",q:"",ans:["grocery store"],e:"grocery store = cửa hàng thực phẩm."},
   {t:"type",id:"1e8",say:"eatery",q:"",ans:["eatery"],e:"eatery /ˈiːtəri/ = quán ăn bình dân."}
  ]},
  {sub:"1F · Guess the place",subvi:"Đoán địa điểm",d:"Read the clues. Where is it?",dvi:"Đọc các gợi ý. Đó là nơi nào?",items:[
   {t:"mcq",id:"1g1",q:"Students often stay here for months or years. They usually share rooms with other students. It is close to a university, and it's cheap to live in.",o:["a dorm","a hotel","a gym","a bakery"],a:0,e:"dorm / dormitory = ký túc xá (Bài 23)."},
   {t:"mcq",id:"1g2",q:"You go here when you are ill. You can buy medicine here.",o:["a bakery","a pharmacy","a bus stop","a coffee shop"],a:1,e:"pharmacy = hiệu thuốc."},
   {t:"mcq",id:"1g3",q:"You can buy fresh bread and cakes here. It smells wonderful in the morning.",o:["a bakery","a gym","a hair salon","a pharmacy"],a:0,e:"bakery = tiệm bánh."},
   {t:"mcq",id:"1g4",q:"People come here to keep fit. They run on machines and lift weights.",o:["an eatery","a gym","a grocery store","a bus stop"],a:1,e:"gym = phòng tập."},
   {t:"mcq",id:"1g5",q:"You wait here for the bus.",o:["a bus stop","a shopping mall","a convenience store","a hair salon"],a:0,e:"bus stop = trạm xe buýt."},
   {t:"mcq",id:"1g6",q:"It is small and open late at night. It sells drinks, snacks and noodles.",o:["a pharmacy","a gym","a convenience store","a dorm"],a:2,e:"convenience store = cửa hàng tiện lợi."}
  ]},
  {sub:"1G · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1h1",say:"I hit the gym three times a week to keep fit.",q:"“I hit the gym three times a week to keep fit.”",o:["Tôi đến phòng tập ba lần một tuần để giữ dáng.","Tôi đi tập gym ba tuần một lần để giảm cân.","Tôi tập gym mỗi ngày vì tôi rất mệt."],a:0,e:"hit the gym = đi tập gym; keep fit = giữ dáng, giữ sức khỏe."},
   {t:"mcq",id:"1h2",say:"Excuse me, can you tell me the way to the nearest bank?",q:"“Excuse me, can you tell me the way to the nearest bank?”",o:["Xin lỗi, ngân hàng gần nhất mở cửa lúc mấy giờ?","Xin lỗi, bạn chỉ giúp tôi đường đến ngân hàng gần nhất được không?","Xin lỗi, bạn có biết ngân hàng nào rẻ nhất không?"],a:1,e:"tell me the way to… = chỉ đường đến…; nearest = gần nhất."},
   {t:"mcq",id:"1h3",say:"My coworkers and I often grab some coffee in the afternoon.",q:"“My coworkers and I often grab some coffee in the afternoon.”",o:["Đồng nghiệp và tôi hay uống nhanh một ly cà phê vào buổi chiều.","Đồng nghiệp tôi thích pha cà phê cho tôi mỗi sáng.","Chiều nào tôi cũng đến quán cà phê một mình."],a:0,e:"coworkers = đồng nghiệp; grab some coffee = uống nhanh một ly cà phê."},
   {t:"type",id:"1h4",q:"Hiệu thuốc gần nhất ở đâu vậy?",ans:alt("{Where is|Where's} the nearest pharmacy","{Where is|Where's} the closest pharmacy","Excuse me {where is|where's} the nearest pharmacy"),e:"Where is the nearest pharmacy?"},
   {t:"type",id:"1h5",q:"Từ đây đến trung tâm thương mại bao xa?",ans:alt("How far is it from here to the {shopping mall|mall}","How far is the {shopping mall|mall} from here"),e:"How far is it from here to the shopping mall?"},
   {t:"type",id:"1h6",q:"Bạn có thể đến đó bằng xe buýt.",ans:alt("You can {go|get} there by bus","You can take the bus {there|}","You can go there on the bus"),e:"You can go there by bus. (by + phương tiện)"},
   {t:"type",id:"1h7",q:"Có một cửa hàng tiện lợi gần nhà tôi.",ans:alt("There {is|'s} a convenience store {near|close to|next to} my {house|home|place|apartment|flat}","My {house|home} has a convenience store nearby"),e:"There is a convenience store near my house."},
   {t:"mcq",id:"1h8",say:"He is too lazy to go to the gym every day.",q:"“He is too lazy to go to the gym every day.”",o:["Anh ấy lười đến mức không đi tập gym mỗi ngày được.","Anh ấy đi tập gym mỗi ngày vì anh ấy chăm chỉ.","Anh ấy không có thời gian đi tập gym."],a:0,e:"too lazy to + V = quá lười để làm gì – Bài 16 (lazy), Bài 21 (gym)."},
   {t:"mcq",id:"1h9",say:"They are watching a movie at the shopping mall now.",q:"“They are watching a movie at the shopping mall now.”",o:["Họ sẽ xem phim ở trung tâm thương mại vào cuối tuần.","Bây giờ họ đang xem phim ở trung tâm thương mại.","Họ vừa xem phim xong rồi đi mua sắm."],a:1,e:"are watching… now = đang xem (hiện tại tiếp diễn) – Bài 18; watch a movie – Bài 22."},
   {t:"type",id:"1h10",q:"Tôi thích tập yoga ở phòng gym gần nhà.",ans:alt("I {really |}{like|love|enjoy} {doing|practicing|practising} yoga at the gym {near|close to} my {house|home}","I {really |}{like|love|enjoy} {doing|practicing|practising} yoga at the gym {near|close to} {where I live|my place|my apartment|my flat}","I'm {really |}{into|keen on} {doing|practicing|practising} yoga at the gym {near|close to} my {house|home}"),e:"I love doing yoga at the gym near my house. (like + V-ing, yoga – Bài 21)"},
   {t:"type",id:"1h11",q:"Căn hộ của tôi ở gần một tiệm bánh mì và một quán cà phê.",ans:alt("My {apartment|flat} is {near|close to|next to} a bakery and a coffee shop","My {apartment|flat} is {near|close to|next to} {the|a} bakery and {the|a} coffee shop","There {is|'s} a bakery and a coffee shop {near|close to|next to} my {apartment|flat}"),e:"My apartment is near a bakery and a coffee shop. (apartment, near – Bài 23)"},
   {t:"type",id:"1h12",q:"Em gái tôi xinh xắn và rất thân thiện, và cô ấy làm việc ở một tiệm làm tóc.",ans:alt("My {little |younger |}sister is {pretty|beautiful|lovely|cute} and {very |really |}friendly, and she works {at|in} a hair salon","My {little |younger |}sister is {pretty|beautiful|lovely|cute} and {very |really |}friendly and she works {at|in} a hair salon","My {little |younger |}sister is {pretty|beautiful|lovely|cute} and {very |really |}friendly. She works {at|in} a hair salon"),e:"My sister is pretty and very friendly, and she works at a hair salon. (pretty, friendly – Bài 16)"}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures: Asking about Places",tvi:"Hỏi về địa điểm, khoảng cách, phương tiện",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"Where is the nearest …? · Are there any … near here?",vi:"hỏi về địa điểm",ex:"Excuse me! Where is the nearest pharmacy?"},
   {en:"There's a … on … street. It's near / behind / opposite the …",vi:"trả lời vị trí",ex:"There's a bakery on Pine Street. It's opposite the bank."},
   {en:"How far is it from A to B? – It's about … kilometers.",vi:"hỏi khoảng cách",ex:"How far is it from here to the station? – It's about two kilometers."},
   {en:"How can I get there? – You can go there by + phương tiện",vi:"hỏi cách đi",ex:"You can go there by bus."},
   {en:"on foot (not “by foot”)",vi:"đi bộ",ex:"Can I go there on foot? – Yes, it's only five minutes."},
   {en:"next to · opposite · behind · in front of · between A and B",vi:"giới từ chỉ vị trí (Bài 23)",ex:"The bus stop is in front of the bank."},
   {en:"hit the gym · keep fit · grab some coffee",vi:"đi tập gym · giữ dáng · uống nhanh ly cà phê",ex:"We often grab some coffee in the afternoon."}
  ]},
  {sub:"2A · Look at the map",subvi:"Nhìn bản đồ và chọn giới từ đúng",d:"Look at the map. Where are the places? Choose the correct answer.",dvi:"Nhìn bản đồ. Các địa điểm ở đâu? Chọn đáp án đúng.",images:[{src:"map_main_street.jpg",alt:"Bản đồ thị trấn: Bakery, Bank, Grocery Store, Theater, Hospital, Park, Laundromat, Library, Parking Lot, Gas Station, Shopping Mall, Bus Stop"}],items:[
   {t:"mcq",id:"2a1",q:"The bank is ___ the bakery and the grocery store.",o:["between","opposite","behind"],a:0,compact:true,e:"The bank is between the bakery and the grocery store."},
   {t:"mcq",id:"2a2",q:"The gas station is ___ the shopping mall.",o:["opposite","next to","behind"],a:1,compact:true,e:"The gas station is next to the shopping mall."},
   {t:"mcq",id:"2a3",q:"The library is ___ the bank, across Main Street.",o:["next to","between","opposite"],a:2,compact:true,e:"opposite / across from = đối diện (ở bên kia đường)."},
   {t:"mcq",id:"2a4",q:"The theater is ___ the grocery store.",o:["behind","in front of","between"],a:0,compact:true,e:"The theater is behind the grocery store (phía sau, phía trên trên bản đồ)."},
   {t:"mcq",id:"2a5",q:"The laundromat is ___ the hospital.",o:["next to","behind","in front of"],a:1,compact:true,e:"The laundromat (tiệm giặt tự động) is behind the hospital."},
   {t:"mcq",id:"2a6",q:"The hospital is ___ the park.",o:["next to","behind","opposite"],a:0,compact:true,e:"The hospital is next to the park."},
   {t:"mcq",id:"2a7",q:"The bus stop is ___ the bank, on Main Street.",o:["behind","in front of","between"],a:1,compact:true,e:"The bus stop is in front of the bank."},
   {t:"mcq",id:"2a8",q:"The parking lot is ___ the library.",o:["opposite","behind","next to"],a:2,compact:true,e:"The parking lot is next to the library."},
   {t:"mcq",id:"2a9",q:"The park is ___ the hospital and Pine Street.",o:["between","behind","in front of"],a:0,compact:true,e:"between A and B = ở giữa A và B."},
   {t:"mcq",id:"2a10",q:"Is there a pharmacy on this map?",o:["Yes, there is.","No, there isn't."],a:1,compact:true,e:"No, there isn't. Có hospital, nhưng không có pharmacy."}
  ]},
  {sub:"2B · Asking questions",subvi:"Hỏi về địa điểm và khoảng cách",d:"Choose the correct word.",dvi:"Chọn từ đúng.",items:[
   {t:"mcq",id:"2b1",q:"___ is the nearest bank?",o:["Where","When","Who"],a:0,compact:true,e:"Where is…? = … ở đâu?"},
   {t:"mcq",id:"2b2",q:"___ far is it from your house to the mall?",o:["How","What","Where"],a:0,compact:true,e:"How far is it from A to B? = từ A đến B bao xa?"},
   {t:"mcq",id:"2b3",q:"Are there ___ gyms near here?",o:["a","any","one"],a:1,compact:true,e:"Are there any + N số nhiều…? = gần đây có … nào không?"},
   {t:"mcq",id:"2b4",q:"It's ___ two kilometers from here.",o:["about","among","over to"],a:0,compact:true,e:"about / around = khoảng."},
   {t:"mcq",id:"2b5",q:"There's a hair salon ___ Pine Street.",o:["in","on","at"],a:1,compact:true,e:"on + tên đường: on Pine Street."},
   {t:"mcq",id:"2b6",q:"Is there a bakery near here? – Yes, ___.",o:["there is","it is","there are"],a:0,compact:true,e:"Is there…? → Yes, there is. / No, there isn't."}
  ]},
  {sub:"2C · How can I get there?",subvi:"Phương tiện: by, on foot, take",d:"Choose the correct answer.",dvi:"Chọn đáp án đúng.",items:[
   {t:"mcq",id:"2c1",q:"I go to work ___ bus.",o:["by","on","with"],a:0,compact:true,e:"by bus = bằng xe buýt."},
   {t:"mcq",id:"2c2",q:"Can I go there ___ foot?",o:["by","on","with"],a:1,compact:true,e:"on foot = đi bộ."},
   {t:"mcq",id:"2c3",q:"We can go to the airport ___ taxi.",o:["by","on","in foot"],a:0,compact:true,e:"by taxi = bằng taxi."},
   {t:"mcq",id:"2c4",q:"I take ___ bus number 16 to work.",o:["a","the","by"],a:1,compact:true,e:"take the bus = đi xe buýt (the bus number 16)."},
   {t:"mcq",id:"2c5",q:"How can I get to the station? – You can go ___ motorbike.",o:["by","on foot","at"],a:0,compact:true,e:"by motorbike = bằng xe máy."},
   {t:"mcq",id:"2c6",q:"It's only five minutes. You can ___ there.",o:["walk","by bus","by car"],a:0,compact:true,e:"walk there = đi bộ đến đó (= go there on foot)."}
  ]},
  {sub:"2D · There is or There are?",subvi:"Chọn There is / There are / Is there / Are there",d:"Choose the correct answer.",dvi:"Chọn đáp án đúng.",items:[
   {t:"mcq",id:"2d1",q:"___ a pharmacy on my street.",o:["There is","There are"],a:0,compact:true,e:"a pharmacy = số ít → There is."},
   {t:"mcq",id:"2d2",q:"___ two coffee shops near my office.",o:["There is","There are"],a:1,compact:true,e:"two coffee shops = số nhiều → There are."},
   {t:"mcq",id:"2d3",q:"___ a gym near here?",o:["Is there","Are there"],a:0,compact:true,e:"Câu hỏi, số ít → Is there…?"},
   {t:"mcq",id:"2d4",q:"___ any eateries near the building site?",o:["Is there","Are there"],a:1,compact:true,e:"any eateries = số nhiều → Are there…?"},
   {t:"mcq",id:"2d5",q:"There ___ a bus stop in front of the bank.",o:["is","are"],a:0,compact:true,e:"a bus stop → is."},
   {t:"mcq",id:"2d6",q:"There aren't ___ convenience stores here.",o:["a","any","an"],a:1,compact:true,e:"There aren't any + N số nhiều."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: Hỏi đường và nói về thành phố",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Dictation: Asking the way",subvi:"Nghe chép chính tả: Hỏi đường",d:"Listen and fill in the blanks. Word box: way · Street · going · myself · come · show · welcome · nearest bank. If a line has more than one gap, write the words in order, separated by a comma.",dvi:"Nghe và điền từ. Dòng nào có nhiều chỗ trống thì viết các từ theo thứ tự, cách nhau bằng dấu phẩy.",audioTitle:"🎧 Listen:",audio:AUD_WAY,items:[
   {t:"type",id:"3a1",q:"A: Excuse me? Can you tell me the ____ to the ____ ____ ?",ans:alt("way, nearest, bank","way, nearest bank"),hint:"đường đi · gần nhất · ngân hàng",e:"Can you tell me the way to the nearest bank?"},
   {t:"type",id:"3a2",q:"B: Yes, it's on Geneva ____ .",ans:["street"],hint:"con đường",e:"Yes, it's on Geneva Street."},
   {t:"type",id:"3a3",q:"A: As a matter of fact, I'm ____ that way ____ .",ans:alt("going, myself"),hint:"đang đi · chính tôi",e:"As a matter of fact, I'm going that way myself."},
   {t:"type",id:"3a4",q:"B: So if you ____ with me, I will ____ you.",ans:alt("come, show"),hint:"đến / đi cùng · chỉ cho",e:"So if you come with me, I will show you."},
   {t:"type",id:"3a5",q:"A: Thanks very much. B: You're ____ .",ans:["welcome"],hint:"không có chi",e:"Thanks very much. – You're welcome."}
  ]},
  {sub:"3B · Places in a town: match",subvi:"Nghe về các địa điểm trong thị trấn, nối số 1–5 với từ",d:"Listen to a conversation about places in a town. Look at the map and match 1–5 with the words: café · bookshop · food shop · bank · restaurant.",dvi:"Nghe một đoạn hội thoại về các địa điểm trong thị trấn. Nhìn bản đồ và nối số 1–5 với từ trong khung.",audioTitle:"🎧 Listen:",audio:AUD_TOWN,images:[{src:"map_town.jpg",alt:"Bản đồ New Street và Old Street: station, school, cinema và năm địa điểm đánh số 1–5"}],items:[
   {t:"mcq",id:"3b1",q:"1",o:PLACES5,a:0,compact:true,e:"1 = café: there's a nice Italian café in New Street, near the station."},
   {t:"mcq",id:"3b2",q:"2",o:PLACES5,a:1,compact:true,e:"2 = bookshop: a good bookshop in New Street. It's really big."},
   {t:"mcq",id:"3b3",q:"3",o:PLACES5,a:2,compact:true,e:"3 = food shop: a small food shop in New Street."},
   {t:"mcq",id:"3b4",q:"4",o:PLACES5,a:3,compact:true,e:"4 = bank: there's a bank in Old Street. It's near the school."},
   {t:"mcq",id:"3b5",q:"5",o:PLACES5,a:4,compact:true,e:"5 = restaurant: a new Chinese restaurant in Old Street, near the cinema."}
  ]},
  {sub:"3C · Places in a town: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_TOWN,items:[
   {t:"mcq",id:"3c1",q:"Where are the shops?",o:["in Old Street","in New Street","near the cinema"],a:1,compact:true,e:"There are a few shops in New Street."},
   {t:"mcq",id:"3c2",q:"What is the food shop like?",o:["small","big","expensive"],a:0,compact:true,e:"There's a small food shop…"},
   {t:"mcq",id:"3c3",q:"What is the bookshop like?",o:["small and quiet","really big","new and cheap"],a:1,compact:true,e:"…a good bookshop. It's really big and the people there are very nice."},
   {t:"mcq",id:"3c4",q:"What can you get at the café?",o:["good cakes and great coffee","Italian pizza","cheap sandwiches"],a:0,e:"They have very good cakes and great coffee."},
   {t:"mcq",id:"3c5",q:"Where is the bank?",o:["in New Street, near the station","in Old Street, near the school","in Old Street, near the cinema"],a:1,e:"There's a bank in Old Street. It's near the school."},
   {t:"mcq",id:"3c6",q:"The Chinese restaurant is cheap.",o:["True","False"],a:1,compact:true,e:"Sai: …near the cinema, but it's expensive."}
  ]},
  {sub:"3D · Cities: what is each city like?",subvi:"Nghe người ta nói về các thành phố. Mỗi thành phố như thế nào?",d:"Listen to people talking about cities. What is each city like? Check the correct answer.",dvi:"Nghe mọi người nói về các thành phố. Mỗi thành phố như thế nào? Chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_CITIES,items:[
   {t:"mcq",id:"3d1",q:"1. Tokyo",o:["great","safe","cheap"],a:0,compact:true,e:"I love it. There are so many great things to do."},
   {t:"mcq",id:"3d2",q:"2.",o:["crowded","quiet","polluted"],a:1,compact:true,e:"There's very little noise… It's pretty nice. → quiet."},
   {t:"mcq",id:"3d3",q:"3.",o:["noisy","clean","crowded"],a:2,compact:true,e:"It's awfully crowded and the air is so dirty."},
   {t:"mcq",id:"3d4",q:"4. New York",o:["boring","great","cheap"],a:1,compact:true,e:"It's really a great city, but you have to pay a fortune for everything."},
   {t:"mcq",id:"3d5",q:"5. Auckland",o:["small","crowded","noisy"],a:0,compact:true,e:"It's really quite small. It's never very crowded or noisy."},
   {t:"mcq",id:"3d6",q:"6. San Francisco",o:["boring","small","lovely"],a:2,compact:true,e:"It really is a very lovely city."},
   {t:"mcq",id:"3d7",q:"7. His hometown",o:["ugly","dangerous","safe"],a:2,compact:true,e:"It's pretty and quiet and it isn't dangerous at all. → safe."},
   {t:"mcq",id:"3d8",q:"8. Osaka",o:["expensive","large","small"],a:1,compact:true,e:"Is Osaka a big place? – Sure. → large."}
  ]},
  {sub:"3E · Cities: what does each person say?",subvi:"Nghe lại. Mỗi người nói gì về nơi đó?",d:"Listen again. Choose what each person says about each place.",dvi:"Nghe lại. Chọn câu mỗi người nói về nơi đó.",audioTitle:"🎧 Listen:",audio:AUD_CITIES,items:[
   {t:"mcq",id:"3e1",q:"1. Tokyo",o:["There aren't many interesting places to visit.","There is a lot to do."],a:1,e:"There are so many great things to do. I'm busy all the time."},
   {t:"mcq",id:"3e2",q:"2.",o:["People are noisy in the street.","It's nice and quiet."],a:1,e:"There's very little noise… It's pretty nice."},
   {t:"mcq",id:"3e3",q:"3.",o:["The air isn't clean.","The streets are not crowded."],a:0,e:"The air is so dirty = the air isn't clean."},
   {t:"mcq",id:"3e4",q:"4. New York",o:["Everything is cheap.","Everything is expensive."],a:1,e:"You have to pay a fortune for everything = everything is expensive."},
   {t:"mcq",id:"3e5",q:"5. Auckland",o:["It's pretty small and quiet.","It's crowded and noisy."],a:0,e:"It's really quite small. It's never very crowded or noisy."},
   {t:"mcq",id:"3e6",q:"6. San Francisco",o:["It's not a pretty city.","The scenery is beautiful."],a:1,e:"The parks and the ocean are beautiful, too. (scenery = phong cảnh)"},
   {t:"mcq",id:"3e7",q:"7. His hometown",o:["It's good for families.","It's dangerous."],a:0,e:"It's great, especially for families with children."},
   {t:"mcq",id:"3e8",q:"8. Osaka",o:["It's a small city.","It has great nightlife."],a:1,e:"Lots of nightclubs and discos = great nightlife."}
  ]},
  {sub:"3F · Dictation: Places in a town",subvi:"Nghe chép chính tả: Các địa điểm trong thị trấn",d:"Listen to the conversation about the town again. Each line has gaps. Write the missing words in order, separated by a comma.",dvi:"Nghe lại đoạn hội thoại về thị trấn. Mỗi dòng có chỗ trống. Viết các từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy.",audioTitle:"🎧 Listen:",audio:AUD_TOWN,items:[
   {t:"type",id:"3f1",q:"Excuse me, where are the ____? Are they near ____?",ans:alt("shops, here"),hint:"các cửa hàng · ở đây",e:"Excuse me, where are the shops? Are they near here?"},
   {t:"type",id:"3f2",q:"Yes, there are a few ____ in New ____.",ans:alt("shops, street"),hint:"vài cửa hàng · con đường",e:"Yes, there are a few shops in New Street. That's just near here."},
   {t:"type",id:"3f3",q:"There's a small ____ shop and there's also a good ____.",ans:alt("food, bookshop"),hint:"thực phẩm · hiệu sách",e:"There's a small food shop and there's also a good bookshop."},
   {t:"type",id:"3f4",q:"It's really ____ and the people there are very ____.",ans:alt("big, nice"),hint:"to · tốt, dễ thương",e:"It's really big and the people there are very nice."},
   {t:"type",id:"3f5",q:"Oh, and there's a nice Italian ____ in New Street, near the ____.",ans:alt("café, station"),hint:"quán cà phê · nhà ga",e:"Oh, and there's a nice Italian café in New Street, near the station."},
   {t:"type",id:"3f6",q:"They have very good ____ and great ____.",ans:alt("cakes, coffee"),hint:"bánh · cà phê",e:"They have very good cakes and great coffee."},
   {t:"type",id:"3f7",q:"What about a ____? – Yes, there's a bank in Old Street. It's near the ____.",ans:alt("bank, school"),hint:"ngân hàng · trường học",e:"What about a bank? – A bank. Yes, there's a bank in Old Street. It's near the school."},
   {t:"type",id:"3f8",q:"Well, there's a new Chinese ____. It's near the ____, but it's ____.",ans:alt("restaurant, cinema, expensive"),hint:"nhà hàng · rạp phim · đắt",e:"Well, there's a new Chinese restaurant. That's in Old Street. It's near the cinema, but it's expensive."}
  ]},
  {sub:"3G · Dictation: Cities",subvi:"Nghe chép chính tả: Các thành phố",d:"Listen to the conversations about cities again. Each line has TWO gaps. Write the two missing words in order, separated by a comma.",dvi:"Nghe lại các đoạn hội thoại về thành phố. Mỗi dòng có HAI chỗ trống. Viết 2 từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy.",audioTitle:"🎧 Listen:",audio:AUD_CITIES,items:[
   {t:"type",id:"3g1",q:"I love it. There are so many ____ things to do. I'm ____ all the time.",ans:alt("great, busy"),hint:"tuyệt vời · bận rộn",e:"There are so many great things to do. I'm busy all the time."},
   {t:"type",id:"3g2",q:"There's very little ____. People don't walk down the ____ with loud radios.",ans:alt("noise, street"),hint:"tiếng ồn · đường phố",e:"There's very little noise. People don't walk down the street with loud radios."},
   {t:"type",id:"3g3",q:"It's awfully ____ and the air is so ____.",ans:alt("crowded, dirty"),hint:"đông đúc · bẩn",e:"It's awfully crowded and the air is so dirty."},
   {t:"type",id:"3g4",q:"It's really a great city, but you have to pay a ____ for ____.",ans:alt("fortune, everything"),hint:"cả gia tài · mọi thứ",e:"…you have to pay a fortune for everything. (pay a fortune = trả rất nhiều tiền)"},
   {t:"type",id:"3g5",q:"It's really quite small. It's never very ____ or ____.",ans:alt("crowded, noisy"),hint:"đông đúc · ồn ào",e:"It's never very crowded or noisy."},
   {t:"type",id:"3g6",q:"The Golden Gate ____ is great any time of year. The parks and the ____ are beautiful.",ans:alt("bridge, ocean"),hint:"cây cầu · đại dương",e:"The Golden Gate Bridge is great any time of year. The parks and the ocean are beautiful, too."},
   {t:"type",id:"3g7",q:"It's great, especially for ____ with children. It isn't ____ at all.",ans:alt("families, dangerous"),hint:"các gia đình · nguy hiểm",e:"It's great, especially for families with children… it isn't dangerous at all."},
   {t:"type",id:"3g8",q:"Lots of people. Lots of ____ and discos. I don't like ____ cities.",ans:alt("nightclubs, small"),hint:"hộp đêm · nhỏ",e:"Lots of nightclubs and discos. I don't like small cities."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: My neighborhood",tvi:"Đọc hiểu: Khu phố của tôi",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read the blog",subvi:"Đọc bài blog của Mai về khu phố của cô ấy",d:"Mai writes about her neighborhood in Hà Nội. Read and answer the questions below.",dvi:"Mai viết về khu phố của cô ấy ở Hà Nội. Đọc và trả lời các câu hỏi bên dưới."},
  {sub:"🏘️ My neighborhood",d:"I live in a small neighborhood in Hà Nội, and I love it. Everything is close to my flat, so I don't need a car.\n\nThere's a bakery on the corner of my street. It sells fresh bread every morning, and I usually buy two rolls for breakfast. Next to the bakery, there's a coffee shop. My coworkers and I often grab some coffee there in the afternoon.\n\nOpposite my building, there's a convenience store. It's open 24 hours, so it's great when I come home late. The pharmacy is behind the store, and it's very useful when someone in my family is ill.\n\nThe bus stop is about two hundred meters from my flat. I take bus number 16 to work, and it takes about twenty minutes. At weekends, I go to the gym near the park to keep fit, and then I have lunch at a cheap eatery with my friends.\n\nThe only problem is the shopping mall. It's far from my neighborhood – about eight kilometers – so I only go there once a month."},
  {sub:"Answer the questions",subvi:"Trả lời câu hỏi",items:[
   {t:"mcq",id:"4a",q:"Why doesn't Mai need a car?",o:["She has a motorbike.","Everything is close to her flat.","She doesn't like driving."],a:1,e:"Everything is close to my flat, so I don't need a car."},
   {t:"mcq",id:"4b",q:"What does Mai usually buy at the bakery?",o:["two rolls","a cake","some coffee"],a:0,compact:true,e:"I usually buy two rolls for breakfast. (roll = bánh mì cuộn nhỏ)"},
   {t:"mcq",id:"4c",q:"Where is the coffee shop?",o:["opposite the bakery","next to the bakery","behind the bakery"],a:1,e:"Next to the bakery, there's a coffee shop."},
   {t:"mcq",id:"4d",q:"Why is the convenience store great?",o:["It's very cheap.","It's open 24 hours.","It's near the gym."],a:1,e:"It's open 24 hours, so it's great when I come home late."},
   {t:"mcq",id:"4e",q:"Where is the pharmacy?",o:["behind the convenience store","opposite the building","next to the bus stop"],a:0,e:"The pharmacy is behind the store."},
   {t:"mcq",id:"4f",q:"How far is the bus stop from Mai's flat?",o:["about 20 meters","about 200 meters","about 2 kilometers"],a:1,compact:true,e:"about two hundred meters."},
   {t:"mcq",id:"4g",q:"How does Mai get to work?",o:["on foot","by bus","by motorbike"],a:1,compact:true,e:"I take bus number 16 to work."},
   {t:"mcq",id:"4h",q:"Mai goes to the gym on weekdays after work.",o:["True","False"],a:1,compact:true,e:"Sai: At weekends, I go to the gym near the park."},
   {t:"mcq",id:"4i",q:"The shopping mall is close to Mai's neighborhood.",o:["True","False"],a:1,compact:true,e:"Sai: It's far – about eight kilometers."},
   {t:"mcq",id:"4j",q:"“grab some coffee” means…",o:["steal some coffee","have a quick coffee","make coffee at home"],a:1,e:"grab some coffee = uống nhanh một ly cà phê (cách nói thân mật)."}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["to keep fit.","I hit","the gym"],ans:"I hit the gym to keep fit.",e:"hit the gym to keep fit = đi tập gym để giữ dáng."},
   {t:"order",id:"5b",w:["where I can buy some medicine.","on my street","There is a pharmacy"],ans:"There is a pharmacy on my street where I can buy some medicine.",e:"take / buy some medicine = mua / uống thuốc."},
   {t:"order",id:"5c",w:["at an eatery","that is not too expensive.","Construction workers","often eat"],ans:"Construction workers often eat at an eatery that is not too expensive.",e:"eatery = quán ăn bình dân; not too expensive = không quá đắt."},
   {t:"order",id:"5d",w:["in the afternoon.","grab some coffee","My coworkers and I"],ans:"My coworkers and I grab some coffee in the afternoon.",e:"grab some coffee = uống nhanh một ly cà phê."},
   {t:"order",id:"5e",w:["near here?","a bank","Is there"],ans:"Is there a bank near here?",e:"Is there + a + N + near here?"},
   {t:"order",id:"5f",w:["to the mall?","How far is it","from the bus stop"],ans:"How far is it from the bus stop to the mall?",e:"How far is it from A to B?"},
   {t:"order",id:"5g",w:["by bus.","You can go","there"],ans:"You can go there by bus.",e:"go there by + phương tiện."},
   {t:"order",id:"5h",w:["the bank.","opposite","There's a bakery"],ans:"There's a bakery opposite the bank.",e:"opposite = đối diện."}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Looking for the pharmacy",subvi:"Đi tìm hiệu thuốc",d:"Tom is asking a woman for help. Write ONE missing word in each gap. Tap 💡 for a hint.",dvi:"Tom đang hỏi đường một người phụ nữ. Điền MỘT từ còn thiếu vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Tom: Excuse me! Where is the nearest ____?",ans:["pharmacy"],hint:"hiệu thuốc",e:"Where is the nearest pharmacy?"},
   {t:"type",id:"6b",q:"Woman: There's one on Pine Street. It's ____ the bakery.",ans:["opposite","near","behind"],hint:"đối diện (hoặc: gần, phía sau)",e:"It's opposite the bakery. (opposite / near / behind đều đúng)"},
   {t:"type",id:"6c",q:"Tom: How ____ is it from here?",ans:["far"],hint:"xa",e:"How far is it from here?"},
   {t:"type",id:"6d",q:"Woman: It's about five hundred ____.",ans:["meters","metres"],hint:"mét",e:"It's about five hundred meters."},
   {t:"type",id:"6e",q:"Tom: Can I go there ____ bus?",ans:["by"],hint:"bằng",e:"Can I go there by bus?"},
   {t:"type",id:"6f",q:"Woman: No, it's very close. You can go there ____ foot.",ans:["on"],hint:"đi bộ = on foot",e:"on foot = đi bộ."},
   {t:"type",id:"6g",q:"Tom: How long does it take? / Woman: About five ____.",ans:["minutes"],hint:"phút",e:"It takes about five minutes."},
   {t:"type",id:"6h",q:"Tom: Great, thanks a lot! / Woman: You're ____.",ans:["welcome"],hint:"không có chi",e:"You're welcome."}
  ]}
 ]},

 {id:"p7",c:"pink",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích: hỏi địa điểm, khoảng cách, phương tiện",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"7B · British vs American English",d:"Both are correct. Remember: cinema = movie theater, car park = parking lot.",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"7C · Listen for numbers",subvi:"Nghe và viết số",d:"Tap 🔊 and write the number you hear (use digits, e.g. 25).",dvi:"Bấm 🔊, nghe và viết con số (viết bằng chữ số, ví dụ 25).",noPrompt:true,items:[
   {t:"type",id:"7c1",say:"It's about two kilometers from here.",q:"",ans:["2","two"],e:"about two (2) kilometers."},
   {t:"type",id:"7c2",say:"Take bus number sixteen.",q:"",ans:["16","sixteen"],e:"bus number sixteen (16)."},
   {t:"type",id:"7c3",say:"The shop is at number forty-five Geneva Street.",q:"",ans:["45","forty-five","forty five"],e:"number forty-five (45) Geneva Street."},
   {t:"type",id:"7c4",say:"It takes about twenty minutes by bus.",q:"",ans:["20","twenty"],e:"about twenty (20) minutes."},
   {t:"type",id:"7c5",say:"The shopping mall is eight hundred meters from here.",q:"",ans:["800","eight hundred"],e:"eight hundred (800) meters."},
   {t:"type",id:"7c6",say:"The gym opens at six thirty.",q:"",ans:["6.30","6:30","630","six thirty"],e:"six thirty = 6:30."}
  ]},
  {sub:"7D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"You are lost. You want to find the nearest bank.",qvi:"Bạn bị lạc. Bạn muốn tìm ngân hàng gần nhất.",o:["Excuse me! Can you tell me the way to the nearest bank?","Where bank?","You know a bank?"],a:0,e:"Excuse me + Can you tell me the way to…? = lịch sự, tự nhiên."},
   {t:"mcq",id:"7d2",q:"You want to know if the station is far.",qvi:"Bạn muốn biết nhà ga có xa không.",o:["How far is it from here to the station?","How long is the station?","Is the station expensive?"],a:0,e:"How far is it from A to B? = hỏi khoảng cách."},
   {t:"mcq",id:"7d3",q:"Someone asks you where the pharmacy is. It's opposite the bakery.",qvi:"Có người hỏi hiệu thuốc ở đâu. Nó ở đối diện tiệm bánh mì.",o:["It's opposite the bakery, on Pine Street.","It's by the bakery foot.","Yes, it is a pharmacy."],a:0,e:"It's + vị trí (opposite / next to / behind…) + the …"},
   {t:"mcq",id:"7d4",q:"You want to ask how to get to the mall.",qvi:"Bạn muốn hỏi cách đến trung tâm thương mại.",o:["How can I get to the shopping mall?","What is the shopping mall by?","Where can I go the mall bus?"],a:0,e:"How can I get to…? = làm sao để đến…?"},
   {t:"mcq",id:"7d5",q:"A stranger asks the way. You are going the same way.",qvi:"Một người lạ hỏi đường. Bạn cũng đang đi hướng đó.",o:["As a matter of fact, I'm going that way myself. Come with me!","No. Go away.","I don't know. Goodbye."],a:0,e:"As a matter of fact, I'm going that way myself. = Thật ra tôi cũng đi hướng đó."}
  ]}
 ]},

 {id:"p8",c:"lav",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"Is there some pharmacy near here?",bad:2,fix:"Is there a pharmacy near here?",e:"Is there + a/an + N. (some dùng trong câu khẳng định)"},
   {t:"err",id:"8a2",s:"How far is it from here of the station?",bad:6,fix:"How far is it from here to the station?",e:"from A to B."},
   {t:"err",id:"8a3",s:"You can go there by foot.",bad:4,fix:"You can go there on foot.",e:"on foot = đi bộ (không dùng by foot)."},
   {t:"err",id:"8a4",s:"There are a gym near my office.",bad:1,fix:"There is a gym near my office.",e:"a gym (số ít) → There is."},
   {t:"err",id:"8a5",s:"I'm waiting on the bus stop.",bad:2,fix:"I'm waiting at the bus stop.",e:"at the bus stop = tại trạm xe buýt."},
   {t:"err",id:"8a6",s:"The pharmacy is next of the bakery.",bad:4,fix:"The pharmacy is next to the bakery.",e:"next to = bên cạnh."},
   {t:"err",id:"8a7",s:"It's about two kilometer from here.",bad:3,fix:"It's about two kilometers from here.",e:"two + danh từ số nhiều: kilometers."},
   {t:"err",id:"8a8",s:"Excuse me, where is the nearest banks?",bad:6,fix:"Excuse me, where is the nearest bank?",e:"the nearest + N số ít."}
  ]},
  {sub:"8B · at, on or in?",subvi:"Chọn giới từ at / on / in",d:"on a street · at an address or a place (a point) · in a building, a town or an area",dvi:"on + tên đường · at + địa chỉ / một điểm · in + trong tòa nhà, thị trấn, khu vực",items:[
   {t:"mcq",id:"8b1",q:"She lives ___ Geneva Street.",o:["at","on","in"],a:1,compact:true,e:"on + tên đường."},
   {t:"mcq",id:"8b2",q:"Let's meet ___ the coffee shop.",o:["at","on","in"],a:0,compact:true,e:"meet at + địa điểm (một điểm hẹn)."},
   {t:"mcq",id:"8b3",q:"The gym is ___ 25 Pine Street.",o:["at","on","in"],a:0,compact:true,e:"at + số nhà: at 25 Pine Street."},
   {t:"mcq",id:"8b4",q:"There are a lot of shops ___ the shopping mall.",o:["at","on","in"],a:2,compact:true,e:"in the mall = ở bên trong trung tâm thương mại."},
   {t:"mcq",id:"8b5",q:"My grandparents live ___ a small town.",o:["at","on","in"],a:2,compact:true,e:"in + thị trấn / thành phố."},
   {t:"mcq",id:"8b6",q:"My office is ___ the third floor.",o:["at","on","in"],a:1,compact:true,e:"on the third floor (tầng) – Bài 23."}
  ]},
  {sub:"8C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Stranger",line:"Excuse me, is there a pharmacy near here?",q:"",o:["Yes, there's one on Pine Street, opposite the bakery.","Yes, I pharmacy.","Pharmacy is yes near."],a:0,e:"Yes, there is + vị trí. = Có, … ở …"},
   {t:"mcq",id:"8c2",who:"Friend",line:"How far is the gym from your office?",q:"",o:["It's about five hundred meters. I usually walk.","It's very big.","Yes, it is far."],a:0,e:"How far…? → trả lời bằng khoảng cách."},
   {t:"mcq",id:"8c3",who:"Tourist",line:"How can I get to the shopping mall?",q:"",o:["You can take bus number 10 from the bus stop over there.","I get to the mall by me.","The mall is happy."],a:0,e:"How can I get to…? → You can take / go by …"},
   {t:"mcq",id:"8c4",who:"Colleague",line:"Shall we grab some coffee after work?",q:"",o:["Sure! There's a nice coffee shop near the office.","Coffee is a drink.","No, I'm a coffee."],a:0,e:"Shall we…? → Sure! + gợi ý thêm."},
   {t:"mcq",id:"8c5",who:"Friend",line:"Why do you like your neighborhood?",q:"",o:["Because everything is close and it's not too expensive.","Yes, I like very.","It likes me."],a:0,e:"Why…? → Because + lý do."}
  ]},
  {sub:"8D · Writing",subvi:"Viết đoạn văn",d:"Write 50–80 words: Describe your neighborhood. What places are near your home (a bakery, a coffee shop, a pharmacy, a bus stop…)? Where are they? How far is your office from your home, and how do you get there? Use at least THREE prepositions of place (near, next to, opposite, behind…). Your teacher will mark this part.",dvi:"Viết 50–80 từ: Tả khu phố của bạn. Gần nhà bạn có những địa điểm nào (tiệm bánh, quán cà phê, hiệu thuốc, trạm xe buýt…)? Chúng ở đâu? Từ nhà đến chỗ làm bao xa và bạn đi bằng gì? Dùng ít nhất BA giới từ chỉ vị trí (near, next to, opposite, behind…). Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["3–4 places near your home · 3–4 địa điểm gần nhà","Where they are (There is / There are + 3 prepositions) · Vị trí của chúng","Distance from home to work/school · Khoảng cách từ nhà đến chỗ làm/học","How you go there (by bus, on foot…) · Bạn đi bằng gì"],model:"I live in a quiet neighborhood. There's a bakery on the corner of my street, and a coffee shop next to it. Opposite my building, there's a convenience store, and the pharmacy is behind the store. The bus stop is about two hundred meters from my house. My office is about six kilometers from my home, so I go to work by bus. It takes about twenty minutes. I love my neighborhood because everything is close."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Look at the map",subvi:"Nhìn bản đồ, hỏi và trả lời (Student A / Student B)",d:"Look at the map. Answer each question out loud. Record yourself, then tap “See examples”.",dvi:"Nhìn bản đồ. Trả lời từng câu hỏi thành tiếng. Thu âm, rồi bấm “See examples”.",images:[{src:"map_main_street.jpg",alt:"Bản đồ thị trấn: Bakery, Bank, Grocery Store, Theater, Hospital, Park, Laundromat, Library, Parking Lot, Gas Station, Shopping Mall, Bus Stop"}],items:[
   {t:"speak",id:"9a1",say:"Where is the bank?",q:"Where is the bank?",model:["It's between the bakery and the grocery store.","It's next to the grocery store, opposite the library."]},
   {t:"speak",id:"9a2",say:"Is there a library near here?",q:"Is there a library near here?",model:["Yes, there is. It's opposite the bank, across Main Street.","Yes, there is. It's next to the parking lot."]},
   {t:"speak",id:"9a3",say:"What is next to the gas station?",q:"What is next to the gas station?",model:["The shopping mall is next to the gas station."]},
   {t:"speak",id:"9a4",say:"What is next to the park?",q:"What is next to the park?",model:["The hospital is next to the park."]},
   {t:"speak",id:"9a5",say:"Is there a pharmacy near here?",q:"Is there a pharmacy near here?",model:["No, there isn't. But there's a hospital next to the park."]},
   {t:"speak",id:"9a6",say:"Where is the bus stop?",q:"Where is the bus stop?",model:["It's on Main Street, in front of the bank."]}
  ]},
  {sub:"9B · Asking about places",subvi:"Hỏi đường, hỏi địa điểm",d:"Listen to the person and answer. Record yourself, then tap “See examples”.",dvi:"Nghe người hỏi và trả lời. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9b1",who:"Stranger",line:"Excuse me! Where is the nearest pharmacy?",linevi:"Xin lỗi! Hiệu thuốc gần nhất ở đâu vậy?",q:"Answer. Say where it is.",qvi:"Hãy trả lời. Nói vị trí của hiệu thuốc.",model:["There's one on Pine Street. It's opposite the bakery.","There's a pharmacy next to the supermarket. It's about two hundred meters from here."]},
   {t:"speak",id:"9b2",who:"Friend",line:"How far is it from your house to your office?",linevi:"Từ nhà bạn đến chỗ làm bao xa?",q:"Answer with a distance.",qvi:"Trả lời bằng khoảng cách.",model:["It's about five kilometers.","It's only about two kilometers. It takes ten minutes."]},
   {t:"speak",id:"9b3",who:"Tourist",line:"How can I get to the shopping mall from here?",linevi:"Từ đây tôi đến trung tâm thương mại bằng cách nào?",q:"Tell the tourist how to get there.",qvi:"Chỉ cho du khách cách đi.",model:["You can go there by bus. Take bus number 10 from the bus stop over there.","You can go there by taxi. It's only ten minutes."]},
   {t:"speak",id:"9b4",who:"Stranger",line:"Excuse me! Can you tell me the way to the nearest bank?",linevi:"Xin lỗi! Bạn chỉ giúp tôi đường đến ngân hàng gần nhất được không?",q:"You are going the same way. Offer to show the way.",qvi:"Bạn cũng đi hướng đó. Đề nghị dẫn đường.",model:["Yes, it's on Geneva Street. As a matter of fact, I'm going that way myself. Come with me, I will show you."]}
  ]},
  {sub:"9C · Let's talk",subvi:"Nói về khu phố của bạn",d:"Answer the questions out loud. Give a reason or an example. Record yourself, then tap “See examples”.",dvi:"Trả lời các câu hỏi thành tiếng. Nêu lý do hoặc ví dụ. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9c1",say:"What places are near your home?",q:"What places are near your home?",model:["There's a bakery and a coffee shop near my home. There's also a bus stop and a convenience store."]},
   {t:"speak",id:"9c2",say:"How do you go to work or school?",q:"How do you go to work or school?",model:["I go to work by motorbike. It takes about twenty minutes.","I take the bus. The bus stop is near my house."]},
   {t:"speak",id:"9c3",say:"What do you usually do at the gym or the coffee shop?",q:"What do you usually do at the gym or the coffee shop?",model:["I hit the gym twice a week to keep fit.","My coworkers and I often grab some coffee in the afternoon."]},
   {t:"speak",id:"9c4",say:"Where do you like to go at weekends?",q:"Where do you like to go at weekends?",model:["I like going to the shopping mall with my family. We have lunch and watch a movie.","I often go to a coffee shop with my friends."]}
  ]},
  {sub:"9D · Making sentences",subvi:"Nói câu từ các từ gợi ý",d:"Make a sentence with the words. Say it out loud and record yourself. Then tap “See examples”.",dvi:"Dùng các từ gợi ý để nói một câu. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9d1",q:"hit the gym / keep fit",model:["I hit the gym three times a week to keep fit."]},
   {t:"speak",id:"9d2",q:"take some medicine / pharmacy / street",model:["There's a pharmacy on my street where I can buy some medicine."]},
   {t:"speak",id:"9d3",q:"construction workers / eatery / not too expensive",model:["Construction workers have lunch at an eatery that is not too expensive."]},
   {t:"speak",id:"9d4",q:"coworkers / grab some coffee / afternoon tea",model:["My coworkers and I grab some coffee in the afternoon."]}
  ]},
  {sub:"9E · Say it in English",subvi:"Nói câu bằng tiếng Anh",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",dvi:"Đọc câu tiếng Việt, nói to câu đó bằng tiếng Anh và thu âm. Sau đó bấm “See examples” để kiểm tra.",items:[
   {t:"speak",id:"9e1",q:"Xin lỗi! Hiệu thuốc gần nhất ở đâu ạ?",model:["Excuse me! Where is the nearest pharmacy?"]},
   {t:"speak",id:"9e2",q:"Gần đây có quán cà phê nào không?",model:["Are there any coffee shops near here?"]},
   {t:"speak",id:"9e3",q:"Có một tiệm bánh mì trên đường Pine, đối diện ngân hàng.",model:["There's a bakery on Pine Street, opposite the bank."]},
   {t:"speak",id:"9e4",q:"Từ đây đến nhà ga bao xa?",model:["How far is it from here to the station?"]},
   {t:"speak",id:"9e5",q:"Khoảng hai ki-lô-mét.",model:["It's about two kilometers."]},
   {t:"speak",id:"9e6",q:"Tôi đến đó bằng cách nào? – Bạn có thể đi bằng xe buýt.",model:["How can I get there? – You can go there by bus."]},
   {t:"speak",id:"9e7",q:"Tôi đi bộ đến đó được không?",model:["Can I go there on foot?"]},
   {t:"speak",id:"9e8",q:"Chiều nào tôi cũng đi tập gym gần nhà để giữ dáng.",model:["I hit the gym near my house every afternoon to keep fit.","I go to the gym near my house every afternoon to keep fit."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["24"] = { id:"24", title:"Lesson 24: Places", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|coffee shop": "lessons/24/tts/4b5f8df1930b.m.mp3",
"0|let's meet at the coffee shop at four.": "lessons/24/tts/aa0872e2086e.m.mp3",
"0|pharmacy": "lessons/24/tts/947d6ddc6eb3.m.mp3",
"0|i need to buy some medicine at the pharmacy.": "lessons/24/tts/73317aaefec9.m.mp3",
"0|bakery": "lessons/24/tts/3a21342a5cfc.m.mp3",
"0|the bakery sells fresh bread every morning.": "lessons/24/tts/acc2f915eb17.m.mp3",
"0|bus stop": "lessons/24/tts/b69de4ded00c.m.mp3",
"0|i wait for the bus at the bus stop near my house.": "lessons/24/tts/fd03a3b3ac88.m.mp3",
"0|gym": "lessons/24/tts/a20352c9b27c.m.mp3",
"0|i hit the gym three times a week to keep fit.": "lessons/24/tts/dfdaecacb563.m.mp3",
"0|convenience store": "lessons/24/tts/f154a2d565e7.m.mp3",
"0|the convenience store is open 24 hours a day.": "lessons/24/tts/a86db239984f.m.mp3",
"0|shopping mall": "lessons/24/tts/38c32517420e.m.mp3",
"0|we go to the shopping mall every weekend.": "lessons/24/tts/17111f50e9cf.m.mp3",
"0|eatery": "lessons/24/tts/2340538c0877.m.mp3",
"0|there's a cheap eatery near the building site.": "lessons/24/tts/4c98c5c7d69c.m.mp3",
"0|hair salon": "lessons/24/tts/3576351257c2.m.mp3",
"0|she is getting her hair cut at the hair salon.": "lessons/24/tts/f4a21db78252.m.mp3",
"0|grocery store": "lessons/24/tts/9c6803a6a733.m.mp3",
"0|i buy fruit and vegetables at the grocery store.": "lessons/24/tts/7df67bce443a.m.mp3",
"0|students often stay here for months or years.": "lessons/24/tts/4cff0fc4f07d.m.mp3",
"0|they usually share rooms with other students.": "lessons/24/tts/706d8b1e9adf.m.mp3",
"0|it is close to a university or school, and it's cheap for students to live in. where is it?": "lessons/24/tts/a76475c55f44.m.mp3",
"1|it's a dorm!": "lessons/24/tts/324d074f07e4.f.mp3",
"0|excuse me! where is the nearest pharmacy?": "lessons/24/tts/a0967c22f1b5.m.mp3",
"0|are there any coffee shops near here?": "lessons/24/tts/c7c902f88122.m.mp3",
"0|there's a bakery on pine street. it's near / behind / opposite the bank.": "lessons/24/tts/abcae264424d.m.mp3",
"0|how far is it from here to the station?": "lessons/24/tts/9c9bc0c29635.m.mp3",
"0|it's about two kilometers.": "lessons/24/tts/28522bf472a8.m.mp3",
"0|how can i get there?": "lessons/24/tts/bf7365be71c7.m.mp3",
"0|you can go there by bus.": "lessons/24/tts/29dcad6f9f0d.m.mp3",
"0|can i go there on foot?": "lessons/24/tts/9ec796830c01.m.mp3",
"0|excuse me? can you tell me the way to the nearest bank?": "lessons/24/tts/a2cd61925f18.m.mp3",
"1|yes, it's on geneva street.": "lessons/24/tts/c9f8dc19cf13.f.mp3",
"0|as a matter of fact, i'm going that way myself.": "lessons/24/tts/1eb3c57b5fda.m.mp3",
"1|so if you come with me, i will show you.": "lessons/24/tts/765e04578ec6.f.mp3",
"0|thanks very much.": "lessons/24/tts/6710ed7f402c.m.mp3",
"1|you're welcome.": "lessons/24/tts/e39d1a1a6597.f.mp3",
"0|excuse me! is there a pharmacy near here?": "lessons/24/tts/34ca7e284dd9.m.mp3",
"1|yes, there's one on pine street. it's opposite the bakery.": "lessons/24/tts/3b3ccd3894ad.f.mp3",
"0|how far is it from here?": "lessons/24/tts/a0b6a50a8f5b.m.mp3",
"1|it's about five hundred meters. you can walk there in five minutes.": "lessons/24/tts/1e6e1022b270.f.mp3",
"0|where is the library?": "lessons/24/tts/f3de0499b947.m.mp3",
"1|it's opposite the bank, across main street.": "lessons/24/tts/1ec9f79f13a4.f.mp3",
"0|is there a gas station near here?": "lessons/24/tts/0c559a00ff54.m.mp3",
"1|yes, there is. it's next to the shopping mall.": "lessons/24/tts/ce982c28b854.f.mp3",
"0|what is next to the park?": "lessons/24/tts/20fe66a992dc.m.mp3",
"1|the hospital.": "lessons/24/tts/5b756f6de4c0.f.mp3",
"0|is the library across from the hospital?": "lessons/24/tts/11e2d89fdab4.m.mp3",
"1|no, there isn't. it's across from the bank.": "lessons/24/tts/0229b9ae08da.f.mp3",
"0|there's a bakery on pine street.": "lessons/24/tts/931acd5f3919.m.mp3",
"0|it's near the bus stop.": "lessons/24/tts/9aed9db7f400.m.mp3",
"0|it's behind the shopping mall.": "lessons/24/tts/10592a8cde14.m.mp3",
"0|it's opposite the gym.": "lessons/24/tts/fe8f7545ffde.m.mp3",
"0|can you tell me the way to the nearest bank?": "lessons/24/tts/44edfb1174ec.m.mp3",
"0|grocery": "lessons/24/tts/47cf9472f7a7.m.mp3",
"0|salon": "lessons/24/tts/56c6944ceed3.m.mp3",
"0|mall": "lessons/24/tts/de47aa57048e.m.mp3",
"0|excuse me, can you tell me the way to the nearest bank?": "lessons/24/tts/3fc027be7e9c.m.mp3",
"0|my coworkers and i often grab some coffee in the afternoon.": "lessons/24/tts/d2c73c990b2f.m.mp3",
"0|he is too lazy to go to the gym every day.": "lessons/24/tts/a5b841cb8600.m.mp3",
"0|they are watching a movie at the shopping mall now.": "lessons/24/tts/d7c11ccdd0de.m.mp3",
"0|there's a bakery on pine street. it's opposite the bank.": "lessons/24/tts/2de811df5d4f.m.mp3",
"0|how far is it from here to the station? – it's about two kilometers.": "lessons/24/tts/65ddb4b4bc6f.m.mp3",
"0|can i go there on foot? – yes, it's only five minutes.": "lessons/24/tts/066678e77d4a.m.mp3",
"0|the bus stop is in front of the bank.": "lessons/24/tts/7a4733b7a225.m.mp3",
"0|we often grab some coffee in the afternoon.": "lessons/24/tts/09093629dca9.m.mp3",
"0|it's about two kilometers from here.": "lessons/24/tts/34ffa418d0b4.m.mp3",
"0|take bus number sixteen.": "lessons/24/tts/387aad7a54ae.m.mp3",
"0|the shop is at number forty-five geneva street.": "lessons/24/tts/e4a12a8f1d4c.m.mp3",
"0|it takes about twenty minutes by bus.": "lessons/24/tts/53669526e23e.m.mp3",
"0|the shopping mall is eight hundred meters from here.": "lessons/24/tts/08a85cb2c9ac.m.mp3",
"0|the gym opens at six thirty.": "lessons/24/tts/c999c7de0dad.m.mp3",
"0|is there a pharmacy near here?": "lessons/24/tts/356e96665833.m.mp3",
"0|you can go there on foot.": "lessons/24/tts/689d833b2d01.m.mp3",
"0|there is a gym near my office.": "lessons/24/tts/9783f13b6c52.m.mp3",
"0|i'm waiting at the bus stop.": "lessons/24/tts/00ca35bfcdf9.m.mp3",
"0|the pharmacy is next to the bakery.": "lessons/24/tts/a47f547dec8a.m.mp3",
"0|excuse me, where is the nearest bank?": "lessons/24/tts/606e81da0d79.m.mp3",
"0|i live in a quiet neighborhood. there's a bakery on the corner of my street, and a coffee shop next to it. opposite my building, there's a convenience store, and the pharmacy is behind the store. the bus stop is about two hundred meters from my house. my office is about six kilometers from my home, so i go to work by bus. it takes about twenty minutes. i love my neighborhood because everything is close.": "lessons/24/tts/8179b34b7d1f.m.mp3",
"0|where is the bank?": "lessons/24/tts/b18bd0fef375.m.mp3",
"0|it's between the bakery and the grocery store.": "lessons/24/tts/fb6b454f66cd.m.mp3",
"0|it's next to the grocery store, opposite the library.": "lessons/24/tts/87fc966698d3.m.mp3",
"0|is there a library near here?": "lessons/24/tts/bb9b8f5c22e3.m.mp3",
"0|yes, there is. it's opposite the bank, across main street.": "lessons/24/tts/e7014e24cf46.m.mp3",
"0|yes, there is. it's next to the parking lot.": "lessons/24/tts/1e8d49b6e036.m.mp3",
"0|what is next to the gas station?": "lessons/24/tts/5c3331484eef.m.mp3",
"0|the shopping mall is next to the gas station.": "lessons/24/tts/e2a7d1bc4e76.m.mp3",
"0|the hospital is next to the park.": "lessons/24/tts/b202065fad87.m.mp3",
"0|no, there isn't. but there's a hospital next to the park.": "lessons/24/tts/bb7a327e1ccd.m.mp3",
"0|where is the bus stop?": "lessons/24/tts/1ce0831aed6d.m.mp3",
"0|it's on main street, in front of the bank.": "lessons/24/tts/9e2d5c958919.m.mp3",
"0|there's one on pine street. it's opposite the bakery.": "lessons/24/tts/89138f602997.m.mp3",
"0|there's a pharmacy next to the supermarket. it's about two hundred meters from here.": "lessons/24/tts/e72becac4d39.m.mp3",
"0|it's about five kilometers.": "lessons/24/tts/721023936897.m.mp3",
"0|it's only about two kilometers. it takes ten minutes.": "lessons/24/tts/26c014086f47.m.mp3",
"0|you can go there by bus. take bus number 10 from the bus stop over there.": "lessons/24/tts/b24244319207.m.mp3",
"0|you can go there by taxi. it's only ten minutes.": "lessons/24/tts/dac6bef59aa5.m.mp3",
"0|yes, it's on geneva street. as a matter of fact, i'm going that way myself. come with me, i will show you.": "lessons/24/tts/2a4bc789a554.m.mp3",
"0|what places are near your home?": "lessons/24/tts/88df0628c688.m.mp3",
"0|there's a bakery and a coffee shop near my home. there's also a bus stop and a convenience store.": "lessons/24/tts/a0885c4b44bf.m.mp3",
"0|how do you go to work or school?": "lessons/24/tts/ff3da64e037d.m.mp3",
"0|i go to work by motorbike. it takes about twenty minutes.": "lessons/24/tts/c48d8b25a493.m.mp3",
"0|i take the bus. the bus stop is near my house.": "lessons/24/tts/e5cb77fa2b43.m.mp3",
"0|what do you usually do at the gym or the coffee shop?": "lessons/24/tts/4e3f6572f2f6.m.mp3",
"0|i hit the gym twice a week to keep fit.": "lessons/24/tts/1b9e2ff782f1.m.mp3",
"0|where do you like to go at weekends?": "lessons/24/tts/33781a1ce560.m.mp3",
"0|i like going to the shopping mall with my family. we have lunch and watch a movie.": "lessons/24/tts/27734fe8a915.m.mp3",
"0|i often go to a coffee shop with my friends.": "lessons/24/tts/976d0a395ea5.m.mp3",
"0|there's a pharmacy on my street where i can buy some medicine.": "lessons/24/tts/49f4c0080286.m.mp3",
"0|construction workers have lunch at an eatery that is not too expensive.": "lessons/24/tts/bda0f77d9724.m.mp3",
"0|my coworkers and i grab some coffee in the afternoon.": "lessons/24/tts/8da4378bbb29.m.mp3",
"0|there's a bakery on pine street, opposite the bank.": "lessons/24/tts/1021a8d9aada.m.mp3",
"0|how can i get there? – you can go there by bus.": "lessons/24/tts/abef7597e2c8.m.mp3",
"0|i hit the gym near my house every afternoon to keep fit.": "lessons/24/tts/7943b22b52e8.m.mp3",
"0|i go to the gym near my house every afternoon to keep fit.": "lessons/24/tts/727998934131.m.mp3"
});
/* TTS-CLIPS-END */
