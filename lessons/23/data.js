/* ====== DỮ LIỆU BÀI 23 · LIVING SPACES (Không gian sống) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập
   THEME   : màu riêng cho bài 23 (ngôi nhà ấm cúng: xanh lá đậm, mái ngói cam đất, đèn cửa sổ vàng),
             chỉ áp dụng khi mở bài 23 (không ảnh hưởng bài khác). */
(function(){
/* ---------- Theme riêng của bài 23 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=23(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-23")) return;
  const css = `
:root{
  --pink:#fde3da;--pink2:#e48468;--pinkd:#8f3418;
  --lav:#e7e4f6;--lav2:#9488d0;--lavd:#41378a;
  --lemon:#fbefc6;--lemon2:#e2b440;--lemond:#6a4c00;
  --peach:#ffe8d4;--peach2:#ee9e62;--peachd:#86410f;
  --sky:#dbeff0;--sky2:#4fa2a8;--skyd:#12575d;
  --mint:#e1f0dd;--mint2:#7cb377;--mintd:#2c5e29;
  --line:#e6e9df;
}
body{background:linear-gradient(170deg,#fbf6ec 0%,#f4f6ee 50%,#eaf3f2 100%) fixed}
.hero{position:relative;overflow:hidden;padding-top:34px;padding-bottom:30px;border:2px solid #e2b85c;
  background:linear-gradient(125deg,#1d5a56 0%,#29766b 55%,#3a8a75 100%);box-shadow:0 8px 22px rgba(20,70,60,.22)}
.hero::before{content:"";position:absolute;left:0;right:0;top:0;height:12px;
  background:linear-gradient(135deg,#e07a5f 25%,transparent 25%) -12px 0/24px 24px,
             linear-gradient(225deg,#e07a5f 25%,transparent 25%) -12px 0/24px 24px;opacity:.95}
.hero::after{content:"";position:absolute;left:18px;right:18px;bottom:11px;height:8px;border-radius:2px;
  background:repeating-linear-gradient(90deg,#ffe08a 0 9px,transparent 9px 24px);opacity:.75}
.hero h1{color:#fff5d8;text-shadow:0 2px 6px rgba(0,0,0,.3)}
.hero p,.hero .note{color:#e9f5f0}
.hero-logo{background:#fffaf2;border-radius:16px;padding:6px 10px;height:80px;box-shadow:0 2px 8px rgba(0,0,0,.22)}
.hero input[type=text]{border-color:#e2b85c}
.bar .fill,.hwbar .fill{background:linear-gradient(90deg,#e07a5f,#e2b440,#3a8a75)}
.tabs button.on{background:#1d5a56;border-color:#1d5a56}
.hwbar{border:2px solid #cfe2d6}
@media (max-width:600px){.hero-logo{height:58px;padding:4px 8px}}
.spk{min-height:30px;min-width:30px;padding:2px 7px;font-size:14px}
#p4 .pbody > .sub:nth-child(2){background:#fff;border:2px solid var(--mint2);border-left-width:6px}
#p4 .pbody > .sub:nth-child(2) p{color:#1f2a30;font-size:17.5px;line-height:1.8;white-space:pre-line}
`;
  const st = document.createElement("style"); st.id = "theme-23"; st.textContent = css;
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

const VOCAB = [
 {w:"Apartment / Flat",say:"Apartment, flat",ipa:"/əˈpɑːrt.mənt/ · /flæt/",vi:"căn hộ",ex:"I live in a small apartment near my office.",img:"Apartment"},
 {w:"Dorm",ipa:"/dɔːrm/",vi:"ký túc xá",ex:"Many students stay in a dorm near the campus.",img:"Dorm"},
 {w:"Rent",ipa:"/rent/",vi:"tiền thuê nhà; thuê (nhà)",ex:"The rent is six million dong a month.",img:"Rent"},
 {w:"Balcony",ipa:"/ˈbæl.kə.ni/",vi:"ban công",ex:"We often drink coffee on the balcony.",img:"Balcony"},
 {w:"Elevator / Lift",say:"Elevator, lift",ipa:"/ˈel.ə.veɪ.t̬ɚ/ · /lɪft/",vi:"thang máy",ex:"Let's take the lift to the tenth floor.",img:"Lift"},
 {w:"Parking lot",ipa:"/ˈpɑːr.kɪŋ ˌlɑːt/",vi:"bãi đỗ xe",ex:"The parking lot is behind the building.",img:"Parking_lot"},
 {w:"Garage",ipa:"/ɡəˈrɑːʒ/",vi:"nhà để xe, ga-ra",ex:"My dad keeps his car in the garage.",img:"Garage"},
 {w:"Neighbors",ipa:"/ˈneɪ.bɚz/",vi:"hàng xóm",ex:"Our neighbors are very friendly.",img:"Neighbors"}
];

const PHRASES = [
 ["","Do you live in a house or a flat?","Bạn sống ở nhà riêng hay căn hộ?"],
 ["","I live in an apartment on the fifth floor.","Tôi sống ở một căn hộ trên tầng năm."],
 ["","What's your place like?","Chỗ bạn ở như thế nào?"],
 ["","It's small but cosy.","Nhỏ nhưng ấm cúng."],
 ["","It's close to my office.","Nó gần chỗ tôi làm."],
 ["","It's a bit far from the city centre.","Nó hơi xa trung tâm thành phố."],
 ["","How much is the rent?","Tiền thuê nhà bao nhiêu?"],
 ["","Is there a lift in the building?","Tòa nhà có thang máy không?"],
 ["","My neighbors are really friendly.","Hàng xóm của tôi rất thân thiện."],
 ["","The rent is too expensive. I'm looking for a cheaper place.","Tiền thuê đắt quá. Tôi đang tìm chỗ rẻ hơn."],
 ["","Could you turn the music down a bit, please?","Bạn vặn nhỏ nhạc một chút được không?"],
 ["","Why don't we share a flat?","Sao chúng mình không thuê chung một căn hộ nhỉ?"]
];

const UKUS = [
 ["flat","apartment","căn hộ"],
 ["lift","elevator","thang máy"],
 ["car park","parking lot","bãi đỗ xe"],
 ["neighbour","neighbor","hàng xóm"],
 ["ground floor","first floor","tầng trệt (tầng 1 kiểu Việt Nam)"],
 ["first floor","second floor","tầng 2 kiểu Việt Nam"],
 ["garden","yard","vườn, sân"],
 ["toilet","bathroom / restroom","nhà vệ sinh"],
 ["wardrobe","closet","tủ quần áo"],
 ["rubbish","garbage / trash","rác (Bài 18: take out the rubbish)"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Living spaces (Không gian sống)",words:VOCAB.map(function(v){ return v.w; }),audio:{label:"Vocabulary",src:"audio/vocab.mp3"}},
 {type:"dialogs",c:"peach",title:"Let's talk",groups:[
   {title:"Your place",lines:[["A","Do you live in a house or a flat?"],["B","I live in a small flat near my office."],["A","Which do you prefer living in?"],["B","I prefer living in a house because it's quieter and there's a garden."]]},
   {title:"Like and dislike",lines:[["A","What do you like about your place?"],["B","I love the balcony. I drink coffee there every morning."],["A","Is there anything you don't like?"],["B","The rent is a bit expensive, and the neighbors upstairs are noisy."]]}
 ]},
 {type:"grammar",c:"lemon",title:"Grammar · Prepositions of place (Giới từ chỉ nơi chốn)",items:[
   {rule:"in (ở trong, đứng yên) · into (đi vào trong, có chuyển động)",ex:["The cat is in the box.","The cat jumped into the box."]},
   {rule:"on (ở trên, có tiếp xúc) · onto (lên trên, có chuyển động)",ex:["My keys are on the table.","The dog jumped onto the sofa."]},
   {rule:"above (ở phía trên, không chạm) · under (ở dưới)",ex:["The clock is above the bookshelf.","The rug is under the coffee table."]},
   {rule:"in front of (ở phía trước) · behind (ở phía sau)",ex:["The coffee table is in front of the sofa.","The parking lot is behind the building."]},
   {rule:"next to (bên cạnh) · far from (xa)",ex:["The lamp is next to the bookshelf.","My flat is far from the city centre."]},
   {rule:"between A and B (ở giữa A và B) · opposite (đối diện)",ex:["My bedroom is between the bathroom and the kitchen.","There's a supermarket opposite our building."]}
 ]},
 {type:"grammar",c:"sky",title:"Structure · S + Verb + Preposition of place + Noun",items:[
   {rule:"S + be / Verb + preposition + N",ex:["The owl is under the box.","The boy stands next to the girl.","In the living room, the remote is on the sofa."]},
   {rule:"There is + a / an + N (số ít) · There are + N (số nhiều)",ex:["There is a big balcony in my flat.","There are three bedrooms upstairs."]}
 ]},
 {type:"images",c:"mint",title:"Look at the picture and describe the location",images:[{src:"living_room_scene.jpg",alt:"Phòng khách: ghế sofa, bàn trà, giá sách, cây xanh, đèn"}],note:"e.g. In the living room, the remote is on the sofa…"},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about your home",phrases:PHRASES},
 {type:"table",c:"lav",title:"British vs American English",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
 {type:"dialogs",c:"peach",title:"Discussion · Problem-solving",groups:[
   {title:"What should we do when the rent is too expensive?",lines:[["A","The rent is too expensive. What should I do?"],["B","You could share the flat with a friend, or look for a cheaper place a bit far from the city centre."]]},
   {title:"What should we do when our neighbors make noise?",lines:[["A","My neighbors make a lot of noise at night."],["B","Talk to them politely first. If it doesn't stop, you can tell the building manager."]]}
 ]}
];

const AUD_VOCAB = [{label:"Listen and fill in the blanks (5 sentences)",src:"audio/vocab_listening.mp3"}];
const AUD_PAOLO = [{label:"Joelle and Rosa at Paolo's house",src:"audio/paolo_house.mp3"}];
const AUD_LILY  = [{label:"Lily describes her house",src:"audio/lily_house.mp3"}];
const ROOMS5 = ["a · bedroom","b · living room","c · dining room","d · hall","e · kitchen"];
const HOUSEHOME = ["house","home","room"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Không gian sống",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture and choose the correct answer.",dvi:"Nhìn hình và chọn đáp án đúng.",items:[
   {t:"mcq",id:"1b1",img:"Balcony",q:"We often drink coffee on the ___.",o:["garage","balcony","parking lot","lift"],a:1,e:"balcony = ban công."},
   {t:"mcq",id:"1b2",img:"Lift",q:"Let's take the ___ to the tenth floor.",o:["lift","dorm","balcony","hall"],a:0,e:"take the lift / elevator = đi thang máy."},
   {t:"mcq",id:"1b3",img:"Dorm",q:"Many students live in a ___ near the campus.",o:["garage","parking lot","dorm","kitchen"],a:2,e:"dorm = ký túc xá."},
   {t:"mcq",id:"1b4",img:"Garage",q:"My dad keeps his car in the ___.",o:["bedroom","balcony","garage","hall"],a:2,e:"garage = nhà để xe, ga-ra (thường gắn liền với nhà)."},
   {t:"mcq",id:"1b5",img:"Parking_lot",q:"There are a lot of cars in the ___.",o:["parking lot","dining room","dorm","lift"],a:0,e:"parking lot (Mỹ) = car park (Anh) = bãi đỗ xe."},
   {t:"mcq",id:"1b6",img:"Neighbors",q:"Our ___ are very friendly. They often chat with us.",o:["parents","neighbors","rents","garages"],a:1,e:"neighbors = hàng xóm."},
   {t:"mcq",id:"1b7",img:"Rent",q:"I pay the ___ on the first day of every month.",o:["rent","lift","balcony","dorm"],a:0,e:"pay the rent = trả tiền thuê nhà."},
   {t:"mcq",id:"1b8",img:"Flat_building",q:"I live in a ___ on the fifteenth floor of this building.",o:["garage","house","flat","garden"],a:2,e:"flat (Anh) = apartment (Mỹ) = căn hộ. Nhà riêng = house."}
  ]},
  {sub:"1C · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"balcony",img:"Balcony"},
   {t:"scramble",id:"1d2",word:"garage",img:"Garage"},
   {t:"scramble",id:"1d3",word:"apartment",img:"Apartment"},
   {t:"scramble",id:"1d4",word:"neighbors",img:"Neighbors"},
   {t:"scramble",id:"1d5",word:"elevator",img:"Lift"},
   {t:"scramble",id:"1d6",word:"dorm",img:"Dorm"}
  ]},
  {sub:"1D · Listen and write",subvi:"Nghe và viết từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"parking lot",q:"",ans:["parking lot"],e:"parking lot = bãi đỗ xe."},
   {t:"type",id:"1e2",say:"neighbors",q:"",ans:["neighbors","neighbours"],e:"neighbors /ˈneɪ.bɚz/ = hàng xóm. Chú ý: chữ gh không đọc."},
   {t:"type",id:"1e3",say:"flat",q:"",ans:["flat"],e:"flat = căn hộ (Anh-Anh)."},
   {t:"type",id:"1e4",say:"rent",q:"",ans:["rent"],e:"rent = tiền thuê nhà."},
   {t:"type",id:"1e5",say:"lift",q:"",ans:["lift"],e:"lift = thang máy (Anh-Anh), elevator (Anh-Mỹ)."},
   {t:"type",id:"1e6",say:"dorm",q:"",ans:["dorm"],e:"dorm = ký túc xá."}
  ]},
  {sub:"1E · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"The rent is too expensive, so I'm looking for a new flat.",q:"“The rent is too expensive, so I'm looking for a new flat.”",o:["Tiền nhà đắt quá nên tôi đang tìm căn hộ khác.","Căn hộ mới đắt quá nên tôi không thuê nữa.","Tôi đang tìm thuê một căn hộ cao cấp."],a:0,e:"rent = tiền thuê nhà. look for = tìm kiếm. flat = căn hộ."},
   {t:"mcq",id:"1f2",say:"Our neighbors often help us carry heavy boxes.",q:"“Our neighbors often help us carry heavy boxes.”",o:["Chúng tôi hay giúp hàng xóm khiêng đồ nặng.","Hàng xóm hay giúp chúng tôi khiêng mấy thùng đồ nặng.","Hàng xóm hay nhờ chúng tôi khiêng mấy thùng đồ nặng."],a:1,e:"help sb + V = giúp ai làm gì. carry = mang, khiêng. box = thùng, hộp."},
   {t:"mcq",id:"1f3",say:"My bedroom is between the bathroom and the kitchen.",q:"“My bedroom is between the bathroom and the kitchen.”",o:["Phòng ngủ của tôi ở cạnh phòng tắm, đối diện bếp.","Phòng tắm nằm giữa phòng ngủ và bếp.","Phòng ngủ của tôi nằm giữa phòng tắm và bếp."],a:2,e:"between A and B = ở giữa A và B."},
   {t:"type",id:"1f4",q:"Tôi sống ở một căn hộ nhỏ gần công ty.",ans:alt("I live in a small {apartment|flat} near {my office|my company|the office|my workplace|work|my work}","I'm living in a small {apartment|flat} near {my office|my company|the office|my workplace|work|my work}"),e:"I live in a small apartment near my office."},
   {t:"type",id:"1f5",q:"Xe của tôi ở trong bãi đỗ xe phía sau tòa nhà.",ans:alt("My {car|motorbike|motorcycle|bike|scooter} is in the {parking lot|car park} behind the building","My {car|motorbike|motorcycle|bike|scooter} is at the {parking lot|car park} behind the building","My {car|motorbike|motorcycle|bike|scooter} is in the {parking lot|car park} at the back of the building"),e:"My car is in the parking lot behind the building. (behind = phía sau)"},
   {t:"type",id:"1f6",q:"Chúng tôi thường đi thang máy lên tầng mười.",ans:alt("We {usually|often|normally} take the {lift|elevator} to the {tenth|10th} floor","We {usually|often|normally} go up to the {tenth|10th} floor {by|in the} {lift|elevator}","We {usually|often|normally} use the {lift|elevator} to go {up |}to the {tenth|10th} floor"),e:"We usually take the lift to the tenth floor."},
   {t:"type",id:"1f7",q:"Có một ban công lớn trong căn hộ của tôi.",ans:alt("There {is|'s} a {big|large} balcony in my {apartment|flat}","My {apartment|flat} has a {big|large} balcony"),e:"There is a big balcony in my flat. (There is + danh từ số ít)"},
   {t:"mcq",id:"1f8",say:"My neighbor is tall and slim, and she's very friendly.",q:"“My neighbor is tall and slim, and she's very friendly.”",o:["Cô hàng xóm nhà tôi cao, gầy nhom nhưng rất thân thiện.","Cô hàng xóm nhà tôi cao ráo, mảnh mai và rất thân thiện.","Cô hàng xóm nhà tôi thấp, mũm mĩm và hơi khó tính."],a:1,e:"tall and slim = cao và mảnh mai, friendly = thân thiện (Bài 16)."},
   {t:"mcq",id:"1f9",say:"I'm cleaning the kitchen while my husband is taking out the rubbish.",q:"“I'm cleaning the kitchen while my husband is taking out the rubbish.”",o:["Tôi đang dọn bếp, còn chồng tôi đang đi đổ rác.","Chồng tôi đang dọn bếp, còn tôi đi đổ rác.","Tôi dọn bếp xong rồi mới đi đổ rác."],a:0,e:"take out the rubbish = đổ rác; thì hiện tại tiếp diễn (Bài 18)."},
   {t:"type",id:"1f10",q:"Bố tôi đang rửa xe trong ga-ra.",ans:alt("My {dad|father} is {washing|cleaning} {the|his|our} car in the garage","My {dad|father}'s {washing|cleaning} {the|his|our} car in the garage"),e:"My dad is washing the car in the garage. (thì hiện tại tiếp diễn – Bài 18)"},
   {t:"type",id:"1f11",q:"Tôi rất thích đọc sách ngoài ban công vào cuối tuần.",ans:alt("I {really |}{love|like|enjoy} reading {books |}on the balcony {at|on} {weekends|the weekend}","I'm {really |}{into|keen on|fond of|crazy about|a big fan of} reading {books |}on the balcony {at|on} {weekends|the weekend}","I am {really |}{into|keen on|fond of|crazy about|a big fan of} reading {books |}on the balcony {at|on} {weekends|the weekend}","{At|On} {weekends|the weekend} I {really |}{love|like|enjoy} reading {books |}on the balcony","I {really |}{love|like} to read {books |}on the balcony {at|on} {weekends|the weekend}"),e:"I really enjoy reading books on the balcony at weekends. (enjoy / be into + V-ing – Bài 22)"},
   {t:"type",id:"1f12",q:"Có một phòng tập gym đối diện căn hộ của tôi, nên tôi tập thể dục mỗi sáng.",ans:alt("There {is|'s} a gym opposite my {apartment|flat|apartment building|building} so I {work out|exercise|do exercise|go to the gym|go to the gym to work out} every morning","There {is|'s} a gym opposite my {apartment|flat|apartment building|building} so I {work out|exercise|do exercise} there every morning"),e:"There's a gym opposite my apartment, so I work out every morning. (work out – Bài 21; so – Bài 21)"}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar: Prepositions of Place",tvi:"Giới từ chỉ nơi chốn",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"in · into",vi:"ở trong (đứng yên) · đi vào trong (có chuyển động)",ex:"The cat is in the box. / The cat jumped into the box."},
   {en:"on · onto",vi:"ở trên, có tiếp xúc · lên trên (có chuyển động)",ex:"The keys are on the table. / The dog jumped onto the sofa."},
   {en:"above · under",vi:"ở phía trên (không chạm) · ở dưới",ex:"The clock is above the bookshelf. The rug is under the table."},
   {en:"in front of · behind",vi:"ở phía trước · ở phía sau",ex:"The coffee table is in front of the sofa."},
   {en:"next to · far from",vi:"bên cạnh · xa",ex:"The lamp is next to the bookshelf. My flat is far from the city centre."},
   {en:"between A and B · opposite",vi:"ở giữa A và B · đối diện",ex:"There's a supermarket opposite our building."},
   {en:"S + verb + preposition + noun",vi:"cấu trúc mô tả vị trí",ex:"The boy stands next to the girl."},
   {en:"There is + a/an + N · There are + N (số nhiều)",vi:"có … (ở đâu đó)",ex:"There are three bedrooms upstairs."}
  ]},
  {sub:"2A · Where is the owl?",subvi:"Con cú ở đâu? Nhìn hình và chọn giới từ đúng",d:"Look at the picture and choose the correct preposition.",dvi:"Nhìn hình và chọn giới từ đúng.",items:[
   {t:"mcq",id:"2a1",img:"P_in",q:"The owl is ___ the box.",o:["on","in","under"],a:1,compact:true,e:"in = ở trong."},
   {t:"mcq",id:"2a2",img:"P_on",q:"The owl is ___ the box.",o:["on","above","in"],a:0,compact:true,e:"on = ở trên, có chạm vào bề mặt."},
   {t:"mcq",id:"2a3",img:"P_above",q:"The owl is flying ___ the box.",o:["on","under","above"],a:2,compact:true,e:"above = ở phía trên, không chạm vào."},
   {t:"mcq",id:"2a4",img:"P_in_front_of",q:"The owl is ___ the box.",o:["behind","in front of","next to"],a:1,compact:true,e:"in front of = ở phía trước."},
   {t:"mcq",id:"2a5",img:"P_behind",q:"The owl is ___ the box.",o:["behind","in front of","under"],a:0,compact:true,e:"behind = ở phía sau."},
   {t:"mcq",id:"2a6",img:"P_next_to",q:"The owl is ___ the box.",o:["between","opposite","next to"],a:2,compact:true,e:"next to = bên cạnh."},
   {t:"mcq",id:"2a7",img:"P_far_from",q:"The owl is ___ the box.",o:["far from","next to","in front of"],a:0,compact:true,e:"far from = xa."},
   {t:"mcq",id:"2a8",img:"P_under",q:"The owl is ___ the box.",o:["above","on","under"],a:2,compact:true,e:"under = ở dưới."},
   {t:"mcq",id:"2a9",img:"P_between",q:"The owl is ___ the two boxes.",o:["between","next to","behind"],a:0,compact:true,e:"between = ở giữa (hai vật)."},
   {t:"mcq",id:"2a10",img:"P_opposite",q:"The two owls are standing ___ each other, across the road.",o:["under","opposite","between"],a:1,compact:true,e:"opposite = đối diện (thường ở hai bên đường)."}
  ]},
  {sub:"2B · in or into? on or onto?",subvi:"Đứng yên hay có chuyển động?",d:"Is it a place (no movement) or a movement? Choose the correct word.",dvi:"Vị trí đứng yên hay có chuyển động? Chọn từ đúng.",items:[
   {t:"mcq",id:"2b1",q:"The cat jumped ___ the box.",o:["in","into"],a:1,compact:true,e:"jumped = có chuyển động từ ngoài vào trong → into."},
   {t:"mcq",id:"2b2",q:"The cat is sleeping ___ the box.",o:["in","into"],a:0,compact:true,e:"đang ở sẵn trong hộp, không chuyển động → in."},
   {t:"mcq",id:"2b3",q:"My keys are ___ the table.",o:["on","onto"],a:0,compact:true,e:"đứng yên trên bàn → on."},
   {t:"mcq",id:"2b4",q:"The dog jumped ___ the sofa.",o:["on","onto"],a:1,compact:true,e:"nhảy lên (chuyển động) → onto."},
   {t:"mcq",id:"2b5",q:"She walked ___ the kitchen and opened the fridge.",o:["in","into"],a:1,compact:true,e:"walked into = đi vào trong."},
   {t:"mcq",id:"2b6",q:"There are some photos ___ the bookshelf.",o:["on","onto"],a:0,compact:true,e:"There are… = đứng yên → on."}
  ]},
  {sub:"2C · Look at the living room",subvi:"Nhìn tranh phòng khách và chọn giới từ đúng",d:"Look at the picture. Where are the things? Choose the correct answer.",dvi:"Nhìn tranh. Các đồ vật ở đâu? Chọn đáp án đúng.",images:[{src:"living_room_scene.jpg",alt:"Phòng khách: ghế sofa, gấu bông, điều khiển, bàn trà, cốc, chìa khóa, ba lô, giá sách, quả địa cầu, đồng hồ, cây, đèn"}],items:[
   {t:"mcq",id:"2c1",q:"The remote control is ___ the sofa.",o:["under","on","behind"],a:1,compact:true,e:"The remote is on the sofa."},
   {t:"mcq",id:"2c2",q:"The coffee table is ___ the sofa.",o:["in front of","behind","above"],a:0,compact:true,e:"The coffee table is in front of the sofa."},
   {t:"mcq",id:"2c3",q:"The big plant is ___ the sofa.",o:["under","in front of","behind"],a:2,compact:true,e:"The plant is behind the sofa (phía sau ghế, gần cửa sổ)."},
   {t:"mcq",id:"2c4",q:"The backpack is on the floor, ___ the coffee table.",o:["next to","on","above"],a:0,compact:true,e:"The backpack is next to the coffee table."},
   {t:"mcq",id:"2c5",q:"The rug is ___ the coffee table.",o:["above","under","opposite"],a:1,compact:true,e:"The rug (tấm thảm) is under the coffee table."},
   {t:"mcq",id:"2c6",q:"The clock is ___ the bookshelf.",o:["above","in","under"],a:0,compact:true,e:"The clock is above the bookshelf (trên tường, không chạm giá sách)."},
   {t:"mcq",id:"2c7",q:"The bookshelf is ___ the plant and the lamp.",o:["opposite","between","into"],a:1,compact:true,e:"between the plant and the lamp."},
   {t:"mcq",id:"2c8",q:"The mug and the keys are ___ the coffee table.",o:["on","onto","in"],a:0,compact:true,e:"The mug and the keys are on the coffee table."},
   {t:"mcq",id:"2c9",q:"The globe is ___ the bookshelf.",o:["under","behind","on"],a:2,compact:true,e:"The globe (quả địa cầu) is on the bookshelf."}
  ]},
  {sub:"2D · There is or There are?",subvi:"Chọn There is / There are / Is there / Are there",d:"Choose the correct answer.",dvi:"Chọn đáp án đúng.",items:[
   {t:"mcq",id:"2d1",q:"___ a big balcony in my flat.",o:["There is","There are"],a:0,compact:true,e:"a big balcony = số ít → There is."},
   {t:"mcq",id:"2d2",q:"___ three bedrooms upstairs.",o:["There is","There are"],a:1,compact:true,e:"three bedrooms = số nhiều → There are."},
   {t:"mcq",id:"2d3",q:"___ a lift in your building?",o:["Is there","Are there"],a:0,compact:true,e:"Câu hỏi, số ít → Is there…?"},
   {t:"mcq",id:"2d4",q:"___ any parking lots near your apartment?",o:["Is there","Are there"],a:1,compact:true,e:"any parking lots = số nhiều → Are there…?"},
   {t:"mcq",id:"2d5",q:"There ___ two windows in my bedroom.",o:["is","are"],a:1,compact:true,e:"two windows → are."},
   {t:"mcq",id:"2d6",q:"There isn't ___ garage in our house.",o:["a","any","some"],a:0,compact:true,e:"There isn't a + danh từ số ít."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: Các phòng trong nhà",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Listen and fill in the blanks",subvi:"Nghe và điền từ trong phần Vocabulary",d:"Listen and fill in the blanks with words from the Vocabulary part. If a sentence has two gaps, write the two words in order, separated by a comma (e.g. house, garden). Word box: apartment · bedrooms · carry · close · dorm · lift · neighbors · parents · rent",dvi:"Nghe và điền từ. Câu có hai chỗ trống thì viết 2 từ theo thứ tự, cách nhau bằng dấu phẩy (ví dụ: house, garden).",audioTitle:"🎧 Listen:",audio:AUD_VOCAB,items:[
   {t:"type",id:"3a1",q:"1. I live in a small ____ near my university with two ____ and a kitchen.",ans:alt("apartment, bedrooms"),e:"I live in a small apartment near my university with two bedrooms and a kitchen."},
   {t:"type",id:"3a2",q:"2. Many students stay in a ____ because it is ____ to the campus.",ans:alt("dorm, close"),e:"…stay in a dorm because it is close to the campus. (close to = gần)"},
   {t:"type",id:"3a3",q:"3. My ____ pay the monthly ____ on the first day of every month.",ans:alt("parents, rent"),e:"My parents pay the monthly rent on the first day of every month."},
   {t:"type",id:"3a4",q:"4. We usually take the ____ to the tenth floor because the stairs are too tiring.",ans:["lift"],e:"We usually take the lift to the tenth floor… (stairs = cầu thang bộ, tiring = mệt)"},
   {t:"type",id:"3a5",q:"5. Our ____ are very friendly and often help us ____ heavy boxes.",ans:alt("{neighbors|neighbours}, carry"),e:"Our neighbors are very friendly and often help us carry heavy boxes."}
  ]},
  {sub:"3B · Paolo's house: number the rooms",subvi:"Nghe và đánh số các phòng A–G theo đúng thứ tự",d:"Joelle and Rosa are at Paolo's house. Listen and number the rooms A–G in the right order (1–7). Room C is done for you: C = 1.",dvi:"Joelle và Rosa đến nhà Paolo. Nghe và đánh số các phòng A–G theo đúng thứ tự Paolo dẫn đi (1–7). Phòng C đã làm mẫu: C = 1.",audioTitle:"🎧 Listen:",audio:AUD_PAOLO,images:[{src:"paolo_rooms.jpg",alt:"Bảy bức ảnh các phòng A–G trong nhà Paolo"}],items:[
   {t:"type",id:"3b1",q:"Room A:",ans:["5","five"],e:"5 – A là toilet: There's a toilet here."},
   {t:"type",id:"3b2",q:"Room B:",ans:["7","seven"],e:"7 – B là bathroom: This is the bathroom. There's a shower and a bath."},
   {t:"type",id:"3b3",q:"Room D:",ans:["3","three"],e:"3 – D là kitchen: And this is the kitchen. Hello Dad…"},
   {t:"type",id:"3b4",q:"Room E:",ans:["6","six"],e:"6 – E là phòng ngủ của Paolo: The walls are red!"},
   {t:"type",id:"3b5",q:"Room F:",ans:["2","two"],e:"2 – F là living room: This one is for the living room. Oh, hi Mum!"},
   {t:"type",id:"3b6",q:"Room G:",ans:["4","four"],e:"4 – G là dining room: Look – here's the dining room."}
  ]},
  {sub:"3C · Paolo's house: listen again",subvi:"Nghe lại và chọn đáp án đúng",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_PAOLO,items:[
   {t:"mcq",id:"3c1",q:"Why do Joelle and Rosa have cameras?",o:["for a birthday party","for the photo club project","for a holiday"],a:1,e:"Have you got your cameras for the photo club project?"},
   {t:"mcq",id:"3c2",q:"How many doors are there in the hall?",o:["two","three","four"],a:2,compact:true,e:"There are four doors here."},
   {t:"mcq",id:"3c3",q:"Who is in the living room?",o:["Mum","Dad","Paolo's sister"],a:0,compact:true,e:"Oh, hi Mum! Mum's in the living room."},
   {t:"mcq",id:"3c4",q:"How many bedrooms are there upstairs?",o:["two","three","four"],a:1,compact:true,e:"Up here! There are three bedrooms."},
   {t:"mcq",id:"3c5",q:"What is special about Paolo's bedroom?",o:["The walls are red and there are two windows.","It has a big balcony.","It's next to the kitchen."],a:0,e:"Wow. The walls are red! And there are two windows!"}
  ]},
  {sub:"3D · Lily's house: match the people to the rooms",subvi:"Nghe Lily tả nhà mình. Nối người với căn phòng",d:"Listen to Lily describe her house. First answer question 1, then match the people (2–6) to the rooms a–e.",dvi:"Nghe Lily giới thiệu nhà. Trả lời câu 1, sau đó nối mỗi người (2–6) với căn phòng a–e.",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"mcq",id:"3d0",q:"1. How many bedrooms are there in Lily's house?",o:["two","three","four"],a:2,compact:true,e:"There are four bedrooms."},
   {t:"mcq",id:"3d1",q:"2. Beth",o:ROOMS5,a:1,compact:true,e:"This is the living room… Oh, hi Beth! This is my big sister."},
   {t:"mcq",id:"3d2",q:"3. Dad",o:ROOMS5,a:4,compact:true,e:"And this is the kitchen. And here's Dad!"},
   {t:"mcq",id:"3d3",q:"4. Mum",o:ROOMS5,a:2,compact:true,e:"This is the dining room. I love the clock. Oh, hi, Mum!"},
   {t:"mcq",id:"3d4",q:"5. Tom",o:ROOMS5,a:0,compact:true,e:"This is my brother's room. Tom is my brother. Hi, Tom!"},
   {t:"mcq",id:"3d5",q:"6. Ellie",o:ROOMS5,a:3,compact:true,e:"This is the hall. We put our coats in here. Hi, Ellie."}
  ]},
  {sub:"3E · Lily's house: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"mcq",id:"3e1",q:"What does Lily love in the dining room?",o:["the table","the clock","the window"],a:1,compact:true,e:"This is the dining room. I love the clock."},
   {t:"mcq",id:"3e2",q:"What is new in the bathroom?",o:["a bath","a mirror","a shower"],a:2,compact:true,e:"There's a new shower!"},
   {t:"mcq",id:"3e3",q:"What do they put in the hall?",o:["their coats","their shoes","their bags"],a:0,compact:true,e:"We put our coats in here."},
   {t:"mcq",id:"3e4",q:"Where is Ellie's red bag?",o:["in the hall","in the kitchen","in her bedroom"],a:1,compact:true,e:"Where is my red bag? – It's in the kitchen."}
  ]},
  {sub:"3F · Dictation: Paolo's house",subvi:"Nghe chép chính tả: điền từ còn thiếu",d:"Listen to Paolo's house again. Each line has TWO gaps. Write the two missing words in order, separated by a comma (e.g. house, garden).",dvi:"Nghe lại đoạn nhà Paolo. Mỗi dòng có HAI chỗ trống. Viết 2 từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy (ví dụ: house, garden).",audioTitle:"🎧 Listen:",audio:AUD_PAOLO,items:[
   {t:"type",id:"3f1",q:"Have you got your ____ for the photo club ____?",ans:alt("cameras, project"),hint:"máy ảnh · dự án",e:"Have you got your cameras for the photo club project?"},
   {t:"type",id:"3f2",q:"Great! Well, come in. I'll ____ you my ____.",ans:alt("show, house"),hint:"cho xem · ngôi nhà",e:"I'll show you my house."},
   {t:"type",id:"3f3",q:"This is the ____ – of course! There are ____ doors here.",ans:alt("hall, {four|4}"),hint:"sảnh · số 4",e:"This is the hall – of course! There are four doors here."},
   {t:"type",id:"3f4",q:"This one is for the ____ room. … And this is the ____.",ans:alt("living, kitchen"),hint:"phòng khách · nhà bếp",e:"This one is for the living room… And this is the kitchen."},
   {t:"type",id:"3f5",q:"Here, give me your ____ or put them on the ____.",ans:alt("bags, table"),hint:"túi · bàn",e:"Here, give me your bags or put them on the table."},
   {t:"type",id:"3f6",q:"Look – here's the ____ room. … Very ____, Paolo!",ans:alt("dining, nice"),hint:"phòng ăn · đẹp",e:"Look – here's the dining room. – Very nice, Paolo!"},
   {t:"type",id:"3f7",q:"There's a ____ here. … Up here! There are ____ bedrooms.",ans:alt("toilet, {three|3}"),hint:"nhà vệ sinh · số 3",e:"There's a toilet here… There are three bedrooms."},
   {t:"type",id:"3f8",q:"Wow. The ____ are red! And there are two ____!",ans:alt("walls, windows"),hint:"tường · cửa sổ",e:"The walls are red! And there are two windows!"},
   {t:"type",id:"3f9",q:"This is the bathroom. There's a ____ and a ____.",ans:alt("shower, bath"),hint:"vòi sen · bồn tắm",e:"There's a shower and a bath."},
   {t:"type",id:"3f10",q:"Let's take some ____! … That's a good ____.",ans:alt("{pictures|photos}, idea"),hint:"ảnh · ý tưởng",e:"Let's take some pictures! – That's a good idea."}
  ]},
  {sub:"3G · Dictation: Lily's house",subvi:"Nghe chép chính tả: điền từ còn thiếu",d:"Listen to Lily again. Each line has TWO gaps. Write the two missing words in order, separated by a comma.",dvi:"Nghe lại Lily. Mỗi dòng có HAI chỗ trống. Viết 2 từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy.",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"type",id:"3g1",q:"This is the living room. This is a ____ room. I love the ____.",ans:alt("great, window"),hint:"tuyệt · cửa sổ",e:"This is a great room. I love the window."},
   {t:"type",id:"3g2",q:"Oh, hi Beth! This is my big ____. … And this is the ____.",ans:alt("sister, kitchen"),hint:"chị gái · nhà bếp",e:"This is my big sister… And this is the kitchen."},
   {t:"type",id:"3g3",q:"This is another ____ here. This is the dining room. I love the ____.",ans:alt("door, clock"),hint:"cửa · đồng hồ",e:"This is another door here… I love the clock."},
   {t:"type",id:"3g4",q:"There are two doors here. This one is the ____. There's a new ____!",ans:alt("bathroom, shower"),hint:"phòng tắm · vòi sen",e:"This one is the bathroom. There's a new shower!"},
   {t:"type",id:"3g5",q:"There are ____ bedrooms. This is my bedroom. Look! There's a ____ window.",ans:alt("{four|4}, big"),hint:"số 4 · to",e:"There are four bedrooms… There's a big window."},
   {t:"type",id:"3g6",q:"This is my ____ room. Tom is my ____. Hi, Tom!",ans:alt("{brother's|brothers}, brother"),hint:"của anh/em trai · anh/em trai",e:"This is my brother's room. Tom is my brother."},
   {t:"type",id:"3g7",q:"This is the hall. We put our ____ in here. Hi, Ellie. This is my ____ sister.",ans:alt("coats, little"),hint:"áo khoác · nhỏ",e:"We put our coats in here… This is my little sister."},
   {t:"type",id:"3g8",q:"Hello, Lily. Where is my ____ bag? … It's in the ____.",ans:alt("red, kitchen"),hint:"màu đỏ · nhà bếp",e:"Where is my red bag? – It's in the kitchen."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: My new apartment",tvi:"Đọc hiểu: Căn hộ mới của tôi",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read the email",subvi:"Đọc email Linh gửi cho bạn",d:"Linh writes to her friend Mai about her new apartment. Read and answer the questions below.",dvi:"Linh viết email cho bạn mình là Mai kể về căn hộ mới. Đọc và trả lời các câu hỏi bên dưới."},
  {sub:"📧 Hi Mai,",d:"I have some good news: I live in a new apartment now! It's on the eighth floor of a tall building in Cầu Giấy, so I take the lift every day.\n\nThe apartment has two bedrooms, a small kitchen and a living room with a big balcony. Every morning, I drink coffee on the balcony and look at the city. My bedroom is between the bathroom and the living room. There's a big window next to my bed, so the room is very bright.\n\nThe rent is seven million dong a month. It's a bit expensive, so I share the apartment with my cousin. There's a parking lot under the building for our motorbikes, and there's a supermarket opposite the building.\n\nMy neighbors are friendly. The old man next door often gives us fruit from his hometown. The only problem is the family upstairs – their children are very noisy at night!\n\nCome and visit me this weekend!\nLove,\nLinh"},
  {sub:"Answer the questions",subvi:"Trả lời câu hỏi",items:[
   {t:"mcq",id:"4a",q:"Which floor is Linh's apartment on?",o:["the fifth floor","the eighth floor","the tenth floor"],a:1,compact:true,e:"It's on the eighth floor of a tall building."},
   {t:"mcq",id:"4b",q:"How many bedrooms are there in the apartment?",o:["one","two","three"],a:1,compact:true,e:"The apartment has two bedrooms…"},
   {t:"mcq",id:"4c",q:"Where does Linh drink coffee every morning?",o:["in the kitchen","in her bedroom","on the balcony"],a:2,compact:true,e:"Every morning, I drink coffee on the balcony."},
   {t:"mcq",id:"4d",q:"Where is Linh's bedroom?",o:["next to the kitchen","between the bathroom and the living room","opposite the balcony"],a:1,e:"My bedroom is between the bathroom and the living room."},
   {t:"mcq",id:"4e",q:"Who does Linh live with?",o:["her parents","her friend Mai","her cousin"],a:2,compact:true,e:"…so I share the apartment with my cousin."},
   {t:"mcq",id:"4f",q:"Why does Linh share the apartment?",o:["The rent is a bit expensive.","She doesn't like living alone.","The apartment is very big."],a:0,e:"It's a bit expensive, so I share the apartment with my cousin."},
   {t:"mcq",id:"4g",q:"The parking lot is next to the building.",o:["True","False"],a:1,compact:true,e:"Sai: There's a parking lot under the building (ở dưới tòa nhà)."},
   {t:"mcq",id:"4h",q:"There's a supermarket opposite the building.",o:["True","False"],a:0,compact:true,e:"Đúng: there's a supermarket opposite the building."},
   {t:"mcq",id:"4i",q:"All of Linh's neighbors are quiet.",o:["True","False"],a:1,compact:true,e:"Sai: the family upstairs – their children are very noisy at night."},
   {t:"mcq",id:"4j",q:"“The old man next door” lives…",o:["in the apartment next to Linh's","on the floor above Linh","in Linh's hometown"],a:0,e:"next door = ở ngay nhà / căn hộ bên cạnh."}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["near my university.","I live in","a small apartment"],ans:"I live in a small apartment near my university.",e:"I live in + nơi ở + near…"},
   {t:"order",id:"5b",w:["of every month.","My parents pay the rent","on the first day"],ans:"My parents pay the rent on the first day of every month.",e:"pay the rent = trả tiền thuê nhà."},
   {t:"order",id:"5c",w:["to the tenth floor.","the lift","We usually take"],ans:"We usually take the lift to the tenth floor.",e:"take the lift to + tầng."},
   {t:"order",id:"5d",w:["the kitchen and the bathroom.","between","My bedroom is"],ans:"My bedroom is between the kitchen and the bathroom.",e:"between A and B."},
   {t:"order",id:"5e",w:["the sofa.","in front of","The coffee table is"],ans:"The coffee table is in front of the sofa.",e:"S + be + giới từ + N."},
   {t:"order",id:"5f",w:["in your building?","a lift","Is there"],ans:"Is there a lift in your building?",e:"Is there + a + N…?"},
   {t:"order",id:"5g",w:["into the garage.","is driving","his car","My dad"],ans:"My dad is driving his car into the garage.",e:"into = đi vào trong (có chuyển động)."},
   {t:"order",id:"5h",w:["our building.","opposite","There's a supermarket"],ans:"There's a supermarket opposite our building.",e:"opposite = đối diện."}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Looking for a flat",subvi:"Đi tìm thuê căn hộ",d:"Lan is talking to an estate agent. Write ONE missing word in each gap. Tap 💡 for a hint.",dvi:"Lan đang nói chuyện với nhân viên môi giới nhà đất. Điền MỘT từ còn thiếu vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Lan: Hi. I'm looking for a small ____ near the city centre.",ans:["flat","apartment"],hint:"căn hộ",e:"I'm looking for a small flat near the city centre."},
   {t:"type",id:"6b",q:"Agent: OK. How many ____ do you need?",ans:["bedrooms","rooms"],hint:"phòng ngủ",e:"How many bedrooms do you need?"},
   {t:"type",id:"6c",q:"Lan: Just one. And how much is the ____?",ans:["rent"],hint:"tiền thuê",e:"How much is the rent?"},
   {t:"type",id:"6d",q:"Agent: It's six million dong a month. The flat is on the twelfth ____.",ans:["floor"],hint:"tầng",e:"The flat is on the twelfth floor."},
   {t:"type",id:"6e",q:"Lan: The twelfth? Is there a ____ in the building?",ans:["lift","elevator"],hint:"thang máy",e:"Is there a lift in the building?"},
   {t:"type",id:"6f",q:"Agent: Yes, of course. And there's a big ____ with a great view of the city.",ans:["balcony"],hint:"ban công",e:"There's a big balcony with a great view of the city."},
   {t:"type",id:"6g",q:"Lan: Great! Where can I park my motorbike? / Agent: There's a ____ lot under the building.",ans:["parking"],hint:"đỗ xe",e:"There's a parking lot under the building."},
   {t:"type",id:"6h",q:"Lan: And what are the ____ like? / Agent: They're very friendly and quiet.",ans:["neighbors","neighbours"],hint:"hàng xóm",e:"What are the neighbors like? (What … like? = … như thế nào?)"}
  ]}
 ]},

 {id:"p7",c:"pink",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích: nói về nơi ở, thuê nhà, giải quyết vấn đề",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"7B · British vs American English",d:"Both are correct. Just be careful with “first floor”!",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"7C · Listen for numbers",subvi:"Nghe và viết số",d:"Tap 🔊 and write the number you hear (use digits, e.g. 25).",dvi:"Bấm 🔊, nghe và viết con số (viết bằng chữ số, ví dụ 25).",noPrompt:true,items:[
   {t:"type",id:"7c1",say:"I live on the fifteenth floor.",q:"",ans:["15","15th","fifteen","fifteenth"],e:"I live on the fifteenth (15th) floor."},
   {t:"type",id:"7c2",say:"The rent is eight hundred dollars a month.",q:"",ans:["800","$800","eight hundred"],e:"The rent is eight hundred (800) dollars a month."},
   {t:"type",id:"7c3",say:"My flat number is two hundred and twelve.",q:"",ans:["212","two hundred and twelve"],e:"My flat number is 212."},
   {t:"type",id:"7c4",say:"There are thirty-six apartments in our building.",q:"",ans:["36","thirty-six","thirty six"],e:"There are thirty-six (36) apartments."},
   {t:"type",id:"7c5",say:"The parking lot has a hundred and fifty spaces.",q:"",ans:["150","a hundred and fifty","one hundred and fifty"],e:"a hundred and fifty = 150 (spaces = chỗ đỗ)."},
   {t:"type",id:"7c6",say:"My dorm room is on the third floor.",q:"",ans:["3","3rd","three","third"],e:"on the third (3rd) floor."}
  ]},
  {sub:"7D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"Your neighbors are playing loud music at 11 p.m.",qvi:"Hàng xóm mở nhạc to lúc 11 giờ đêm.",o:["Stop the music now!","Sorry to bother you, but could you turn the music down a bit, please?","Your music is very bad."],a:1,e:"Sorry to bother you, but could you…? = lịch sự, nhẹ nhàng."},
   {t:"mcq",id:"7d2",q:"You think the rent is too expensive. Talk to the landlord.",qvi:"Bạn thấy tiền thuê đắt quá. Nói với chủ nhà.",o:["The rent is a bit high for me. Could you make it a little cheaper?","Too expensive. No.","I don't pay the rent."],a:0,e:"landlord = chủ nhà. a bit high for me = hơi cao với tôi."},
   {t:"mcq",id:"7d3",q:"You want to know if there's a place for your car.",qvi:"Bạn muốn biết có chỗ để ô tô không.",o:["Where my car?","Is there a parking lot near the building?","Are there a garage?"],a:1,e:"Is there a + N…?"},
   {t:"mcq",id:"7d4",q:"A new neighbor says hello to you in the lift.",qvi:"Một người hàng xóm mới chào bạn trong thang máy.",o:["Hi! I'm Nam. I live on the sixth floor. Nice to meet you!","Who are you?","Yes, hello, lift."],a:0,e:"Giới thiệu bản thân + nơi ở + Nice to meet you."},
   {t:"mcq",id:"7d5",q:"Your friend can't pay the rent alone.",qvi:"Bạn của bạn không đủ tiền trả tiền nhà một mình.",o:["Why don't you share the flat with someone?","You are poor.","Pay the rent!"],a:0,e:"Why don't you…? = gợi ý (share the flat = ở ghép)."}
  ]}
 ]},

 {id:"p8",c:"lav",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"The cat jumped in the box.",bad:3,fix:"The cat jumped into the box.",e:"Có chuyển động từ ngoài vào trong → into."},
   {t:"err",id:"8a2",s:"My keys are in the table.",bad:3,fix:"My keys are on the table.",e:"Ở trên mặt bàn → on."},
   {t:"err",id:"8a3",s:"The bookshelf is between the lamp or the plant.",bad:6,fix:"The bookshelf is between the lamp and the plant.",e:"between A and B (không dùng or)."},
   {t:"err",id:"8a4",s:"There are a balcony in my flat.",bad:1,fix:"There is a balcony in my flat.",e:"a balcony (số ít) → There is."},
   {t:"err",id:"8a5",s:"There is three bedrooms in our house.",bad:1,fix:"There are three bedrooms in our house.",e:"three bedrooms (số nhiều) → There are."},
   {t:"err",id:"8a6",s:"The parking lot is behind of the building.",bad:5,fix:"The parking lot is behind the building.",e:"behind không đi với of. (in front of thì có of)"},
   {t:"err",id:"8a7",s:"My office is far of my home.",bad:4,fix:"My office is far from my home.",e:"far from = xa."},
   {t:"err",id:"8a8",s:"We take the lift at the tenth floor.",bad:4,fix:"We take the lift to the tenth floor.",e:"take the lift to + tầng (đi lên / xuống tầng nào)."}
  ]},
  {sub:"8B · house, home or room?",subvi:"Phân biệt house / home / room",d:"house = the building · home = the place where you live and feel you belong · room = a room in a house, or space",dvi:"house = ngôi nhà (tòa nhà) · home = nhà, tổ ấm, nơi mình sống · room = căn phòng, hoặc chỗ trống",items:[
   {t:"mcq",id:"8b1",q:"I usually stay at ___ on Sundays.",o:HOUSEHOME,a:1,compact:true,e:"stay at home = ở nhà."},
   {t:"mcq",id:"8b2",q:"They live in a big ___ with a garden.",o:HOUSEHOME,a:0,compact:true,e:"a big house = một ngôi nhà to (tòa nhà)."},
   {t:"mcq",id:"8b3",q:"It's late. Let's go ___!",o:HOUSEHOME,a:1,compact:true,e:"go home (không có to)."},
   {t:"mcq",id:"8b4",q:"There are five ___ in our flat.",o:["houses","homes","rooms"],a:2,compact:true,e:"five rooms = năm phòng."},
   {t:"mcq",id:"8b5",q:"My flat is small, but it really feels like ___.",o:HOUSEHOME,a:1,compact:true,e:"feel like home = cảm giác như ở nhà (ấm cúng, thân thuộc)."},
   {t:"mcq",id:"8b6",q:"There isn't enough ___ for a desk in my bedroom.",o:HOUSEHOME,a:2,compact:true,e:"room (không đếm được) = chỗ trống, không gian."}
  ]},
  {sub:"8C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Neighbor",line:"Hi! Are you the new neighbor? I live next door.",q:"",o:["Yes, I am. I'm Hoa. Nice to meet you!","Yes, I neighbor.","No, I live here."],a:0,e:"Trả lời + giới thiệu tên + Nice to meet you."},
   {t:"mcq",id:"8c2",who:"Friend",line:"What's your new flat like?",q:"",o:["Yes, I like it.","It's small but cosy, and it has a lovely balcony.","It's like a flat."],a:1,e:"What's … like? = … như thế nào? → mô tả, không trả lời Yes/No."},
   {t:"mcq",id:"8c3",who:"Landlord",line:"The rent is seven million a month.",q:"",o:["That's a bit expensive for me. Is it possible to pay a little less?","Is too expensive.","OK, money."],a:0,e:"Nói lịch sự khi thấy giá cao: That's a bit expensive for me…"},
   {t:"mcq",id:"8c4",who:"Neighbor",line:"Sorry, is our music too loud?",q:"",o:["Yes! Stop now!","Just a little. Could you turn it down a bit, please? Thanks!","Music is loud, yes."],a:1,e:"Just a little… Could you…, please? = nhẹ nhàng, lịch sự."},
   {t:"mcq",id:"8c5",who:"Colleague",line:"Do you prefer living in a house or an apartment?",q:"",o:["Yes, I prefer.","I'd rather live in an apartment because it's safer and closer to my office.","House or apartment."],a:1,e:"Answer + Reason (would rather – Bài 22)."}
  ]},
  {sub:"8D · Writing",subvi:"Viết đoạn văn",d:"Write 60–90 words: Describe your dream house. Is it in the city or the countryside? Is it large or small? How many rooms are there? What furniture is there (modern or simple)? Is there a garden or a yard? What are the neighbors and the neighborhood like? Use at least FOUR prepositions of place. Your teacher will mark this part.",dvi:"Viết 60–90 từ: Tả ngôi nhà mơ ước của bạn. Ở thành phố hay nông thôn? To hay nhỏ? Có bao nhiêu phòng? Đồ nội thất hiện đại hay đơn giản? Có vườn, sân không? Hàng xóm và khu phố như thế nào? Dùng ít nhất BỐN giới từ chỉ nơi chốn. Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["City or countryside, large or small · Thành phố hay nông thôn, to hay nhỏ","Number of rooms (There is / There are) · Số phòng","Furniture: modern or simple · Đồ nội thất","Garden / yard, neighbors and neighborhood · Vườn, hàng xóm, khu phố","4 prepositions of place (next to, behind, opposite…) · 4 giới từ chỉ nơi chốn"],model:"My dream house is in the countryside, far from the noisy city. It's not very large, but it's bright and cosy. There are three bedrooms, a living room and a big kitchen. The furniture is simple and made of wood. There's a small garden in front of the house and a yard behind it, where my children can play. There's a balcony above the garden, so I can drink coffee and look at the flowers. My neighbors are friendly, and there's a small market opposite my house."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Describe the picture",subvi:"Nhìn tranh và mô tả vị trí đồ vật",d:"Look at the picture and describe where things are. Use at least SIX prepositions. Record yourself, then tap “See examples”.",dvi:"Nhìn tranh và mô tả vị trí các đồ vật. Dùng ít nhất SÁU giới từ. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9a1",img:"living_room_scene",q:"Start like this: “In the living room, the remote is on the sofa…”",qvi:"Bắt đầu như sau: “In the living room, the remote is on the sofa…”",model:["In the living room, the remote is on the sofa. There's a teddy bear on the sofa too. The coffee table is in front of the sofa, and there's a mug and some keys on it. The big plant is behind the sofa. The backpack is next to the coffee table, and the rug is under the table. The clock is above the bookshelf. The bookshelf is between the plant and the lamp."]},
   {t:"speak",id:"9a2",q:"Now describe YOUR living room or bedroom. Say where 5 things are.",qvi:"Bây giờ tả phòng khách hoặc phòng ngủ CỦA BẠN. Nói vị trí của 5 đồ vật.",model:["In my bedroom, my bed is next to the window. There's a small table between the bed and the wardrobe. My laptop is on the table. There's a picture above my bed, and my shoes are under the bed."]}
  ]},
  {sub:"9B · Let's talk",subvi:"Trả lời câu hỏi về nơi ở của bạn",d:"Listen to each question and answer it out loud. Give a reason or an example. Record yourself, then tap “See examples”.",dvi:"Nghe từng câu hỏi và trả lời thành tiếng. Nêu lý do hoặc ví dụ. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9b1",say:"Do you live in a house or a flat?",q:"Do you live in a house or a flat?",model:["I live in a flat on the ninth floor. It's in a quiet area near my office.","I live in a house with my parents. It's small, but there's a nice garden."]},
   {t:"speak",id:"9b2",say:"Which do you prefer living in? Why?",q:"Which do you prefer living in? Why?",model:["I prefer living in a flat because it's safer and there's a lift, a parking lot and a supermarket downstairs.","I'd rather live in a house because it's bigger and I can have a garden."]},
   {t:"speak",id:"9b3",say:"Where do you live?",q:"Where do you live?",model:["I live in Cầu Giấy, near a big park. It's a bit far from the city centre, but it's quiet."]},
   {t:"speak",id:"9b4",say:"What do you like or dislike about your place?",q:"What do you like or dislike about your place?",model:["I love my balcony because I can drink coffee there every morning. But I don't like the noise from the street.","I like my neighbors – they're very friendly. But the rent is a bit expensive."]}
  ]},
  {sub:"9C · Your dream house",subvi:"Ngôi nhà mơ ước của bạn",d:"Answer the questions about your dream house. Record yourself, then tap “See examples”.",dvi:"Trả lời các câu hỏi về ngôi nhà mơ ước. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9c1",q:"Is your dream house in the countryside or the city? Is it large or small? How many rooms are there?",qvi:"Ngôi nhà mơ ước của bạn ở nông thôn hay thành phố? To hay nhỏ? Có bao nhiêu phòng?",model:["My dream house is in the countryside. It's quite large. There are four bedrooms, two bathrooms, a big kitchen and a living room."]},
   {t:"speak",id:"9c2",q:"Is the furniture modern or simple? Is there a garden or a yard? What are the neighbors and the neighborhood like?",qvi:"Đồ nội thất hiện đại hay đơn giản? Có vườn hay sân không? Hàng xóm và khu phố như thế nào?",model:["The furniture is simple and made of wood. There's a garden in front of the house with lots of flowers. The neighborhood is quiet and green, and the neighbors are kind and friendly."]}
  ]},
  {sub:"9D · Problem-solving",subvi:"Giải quyết vấn đề",d:"What should we do? Give TWO pieces of advice. Record yourself, then tap “See examples”.",dvi:"Chúng ta nên làm gì? Đưa ra HAI lời khuyên. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9d1",say:"What should we do when the rent is too expensive?",q:"What should we do when the rent is too expensive?",model:["We should talk to the landlord and ask for a lower price. We could also share the flat with a friend.","We should look for a cheaper place, maybe a bit far from the city centre."]},
   {t:"speak",id:"9d2",say:"What should we do when our neighbors make noise?",q:"What should we do when our neighbors make noise?",model:["We should talk to them politely first. If the noise doesn't stop, we can tell the building manager.","We could knock on their door and say: “Sorry to bother you, but could you turn the music down a bit, please?”"]},
   {t:"speak",id:"9d3",who:"Neighbor",line:"Hi! I'm Tom. I'm your new neighbor. I live next door.",linevi:"Chào bạn! Mình là Tom, hàng xóm mới. Mình ở ngay nhà bên cạnh.",q:"Answer, introduce yourself and say one thing about the building.",qvi:"Trả lời, giới thiệu bản thân và nói một điều về tòa nhà.",model:["Hi Tom, nice to meet you! I'm Hoa. I live in flat 803. The parking lot is under the building, and there's a supermarket opposite.","Welcome! I'm Nam. If you need anything, just knock on my door. The lift is next to the stairs."]},
   {t:"speak",id:"9d4",who:"Landlord",line:"The rent is eight million dong a month.",linevi:"Tiền thuê là tám triệu đồng một tháng.",q:"The rent is too high for you. Answer politely and ask for a lower price.",qvi:"Tiền thuê quá cao với bạn. Trả lời lịch sự và xin giảm giá.",model:["Hmm, that's a bit expensive for me. Could you make it seven million? I can stay for a year.","I really like the flat, but eight million is too much for me. Is there a cheaper one?"]}
  ]},
  {sub:"9E · Say it in English",subvi:"Nói câu bằng tiếng Anh",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",dvi:"Đọc câu tiếng Việt, nói to câu đó bằng tiếng Anh và thu âm. Sau đó bấm “See examples” để kiểm tra.",items:[
   {t:"speak",id:"9e1",q:"Tôi sống ở một căn hộ trên tầng tám.",model:["I live in an apartment on the eighth floor.","I live in a flat on the eighth floor."]},
   {t:"speak",id:"9e2",q:"Có ba phòng ngủ và hai phòng tắm trong nhà tôi.",model:["There are three bedrooms and two bathrooms in my house."]},
   {t:"speak",id:"9e3",q:"Bãi đỗ xe ở phía sau tòa nhà.",model:["The parking lot is behind the building."]},
   {t:"speak",id:"9e4",q:"Có một siêu thị đối diện căn hộ của tôi.",model:["There's a supermarket opposite my apartment."]},
   {t:"speak",id:"9e5",q:"Tòa nhà của bạn có thang máy không?",model:["Is there a lift in your building?","Is there an elevator in your building?"]},
   {t:"speak",id:"9e6",q:"Tiền thuê nhà đắt quá, nên tôi ở ghép với em họ.",model:["The rent is too expensive, so I share the flat with my cousin."]},
   {t:"speak",id:"9e7",q:"Hàng xóm của tôi rất thân thiện, nhưng con của họ hơi ồn.",model:["My neighbors are very friendly, but their children are a bit noisy."]},
   {t:"speak",id:"9e8",q:"Mẹ tôi đang nấu ăn trong bếp, còn bố tôi đang xem TV trong phòng khách.",model:["My mum is cooking in the kitchen, and my dad is watching TV in the living room."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["23"] = { id:"23", title:"Lesson 23: Living Spaces", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|apartment, flat": "lessons/23/tts/652888f2da6d.m.mp3",
"0|i live in a small apartment near my office.": "lessons/23/tts/8892788dda85.m.mp3",
"0|dorm": "lessons/23/tts/b04b8d335ca5.m.mp3",
"0|many students stay in a dorm near the campus.": "lessons/23/tts/f6655ec9114b.m.mp3",
"0|rent": "lessons/23/tts/112d093a80e7.m.mp3",
"0|the rent is six million dong a month.": "lessons/23/tts/931d194b910c.m.mp3",
"0|balcony": "lessons/23/tts/9653df537179.m.mp3",
"0|we often drink coffee on the balcony.": "lessons/23/tts/448130e72692.m.mp3",
"0|elevator, lift": "lessons/23/tts/a92b2359a56e.m.mp3",
"0|let's take the lift to the tenth floor.": "lessons/23/tts/250595b9ea42.m.mp3",
"0|parking lot": "lessons/23/tts/af39121540e3.m.mp3",
"0|the parking lot is behind the building.": "lessons/23/tts/6020754e01ac.m.mp3",
"0|garage": "lessons/23/tts/6ef60c0645b8.m.mp3",
"0|my dad keeps his car in the garage.": "lessons/23/tts/5df6dab58843.m.mp3",
"0|neighbors": "lessons/23/tts/29074428777b.m.mp3",
"0|our neighbors are very friendly.": "lessons/23/tts/d70337c09e80.m.mp3",
"0|do you live in a house or a flat?": "lessons/23/tts/a694ff3063eb.m.mp3",
"1|i live in a small flat near my office.": "lessons/23/tts/24e39e57489e.f.mp3",
"0|which do you prefer living in?": "lessons/23/tts/aa1e9f6b2396.m.mp3",
"1|i prefer living in a house because it's quieter and there's a garden.": "lessons/23/tts/9e4541a474f0.f.mp3",
"0|what do you like about your place?": "lessons/23/tts/ea4ac3e8b262.m.mp3",
"1|i love the balcony. i drink coffee there every morning.": "lessons/23/tts/57be0ac8be91.f.mp3",
"0|is there anything you don't like?": "lessons/23/tts/a39380b9c57e.m.mp3",
"1|the rent is a bit expensive, and the neighbors upstairs are noisy.": "lessons/23/tts/61eb2c666bcc.f.mp3",
"0|the cat is in the box.": "lessons/23/tts/03003d50c6da.m.mp3",
"0|the cat jumped into the box.": "lessons/23/tts/8c27da461373.m.mp3",
"0|my keys are on the table.": "lessons/23/tts/68203b147204.m.mp3",
"0|the dog jumped onto the sofa.": "lessons/23/tts/76fedefff32c.m.mp3",
"0|the clock is above the bookshelf.": "lessons/23/tts/853bac9c4eab.m.mp3",
"0|the rug is under the coffee table.": "lessons/23/tts/634f4b231131.m.mp3",
"0|the coffee table is in front of the sofa.": "lessons/23/tts/a3dd8006c847.m.mp3",
"0|the lamp is next to the bookshelf.": "lessons/23/tts/35b24b570b7a.m.mp3",
"0|my flat is far from the city centre.": "lessons/23/tts/ae26a8044749.m.mp3",
"0|my bedroom is between the bathroom and the kitchen.": "lessons/23/tts/6bdf69f35713.m.mp3",
"0|there's a supermarket opposite our building.": "lessons/23/tts/86f9c8d8255f.m.mp3",
"0|the owl is under the box.": "lessons/23/tts/a14c6a192de8.m.mp3",
"0|the boy stands next to the girl.": "lessons/23/tts/449a2f4d4605.m.mp3",
"0|in the living room, the remote is on the sofa.": "lessons/23/tts/448de545c673.m.mp3",
"0|there is a big balcony in my flat.": "lessons/23/tts/eb66892c3ec6.m.mp3",
"0|there are three bedrooms upstairs.": "lessons/23/tts/3d3e41c25af3.m.mp3",
"0|i live in an apartment on the fifth floor.": "lessons/23/tts/fbceb4438134.m.mp3",
"0|what's your place like?": "lessons/23/tts/4b34a63552f6.m.mp3",
"0|it's small but cosy.": "lessons/23/tts/b9c4e301af0f.m.mp3",
"0|it's close to my office.": "lessons/23/tts/5ab402a5d8cb.m.mp3",
"0|it's a bit far from the city centre.": "lessons/23/tts/1d27c0b53ec4.m.mp3",
"0|how much is the rent?": "lessons/23/tts/c9e0127838c7.m.mp3",
"0|is there a lift in the building?": "lessons/23/tts/5acc9b916955.m.mp3",
"0|my neighbors are really friendly.": "lessons/23/tts/00a846eb74c4.m.mp3",
"0|the rent is too expensive. i'm looking for a cheaper place.": "lessons/23/tts/245d40c62399.m.mp3",
"0|could you turn the music down a bit, please?": "lessons/23/tts/f60d94364c10.m.mp3",
"0|why don't we share a flat?": "lessons/23/tts/3d0656c9190f.m.mp3",
"0|the rent is too expensive. what should i do?": "lessons/23/tts/9992fb1b8291.m.mp3",
"1|you could share the flat with a friend, or look for a cheaper place a bit far from the city centre.": "lessons/23/tts/0f5fe459c2ca.f.mp3",
"0|my neighbors make a lot of noise at night.": "lessons/23/tts/ac0f434e2bb3.m.mp3",
"1|talk to them politely first. if it doesn't stop, you can tell the building manager.": "lessons/23/tts/3ae5f8501de6.f.mp3",
"0|apartment": "lessons/23/tts/2f1ea5549acf.m.mp3",
"0|elevator": "lessons/23/tts/df2f53447066.m.mp3",
"0|flat": "lessons/23/tts/f21a1fb45c37.m.mp3",
"0|lift": "lessons/23/tts/dd2575b33ca3.m.mp3",
"0|the rent is too expensive, so i'm looking for a new flat.": "lessons/23/tts/2cbf83efb993.m.mp3",
"0|our neighbors often help us carry heavy boxes.": "lessons/23/tts/a4ee44298cbb.m.mp3",
"0|my neighbor is tall and slim, and she's very friendly.": "lessons/23/tts/a39f5f5230aa.m.mp3",
"0|i'm cleaning the kitchen while my husband is taking out the rubbish.": "lessons/23/tts/43ee43ac5d3e.m.mp3",
"0|the cat is in the box. / the cat jumped into the box.": "lessons/23/tts/870c4d29e625.m.mp3",
"0|the keys are on the table. / the dog jumped onto the sofa.": "lessons/23/tts/4ff84be674a0.m.mp3",
"0|the clock is above the bookshelf. the rug is under the table.": "lessons/23/tts/79f673ef7dbd.m.mp3",
"0|the lamp is next to the bookshelf. my flat is far from the city centre.": "lessons/23/tts/8dbe47493767.m.mp3",
"0|i live on the fifteenth floor.": "lessons/23/tts/80b2059c8e1c.m.mp3",
"0|the rent is eight hundred dollars a month.": "lessons/23/tts/d73b116d2153.m.mp3",
"0|my flat number is two hundred and twelve.": "lessons/23/tts/bc3b5bbb6b30.m.mp3",
"0|there are thirty-six apartments in our building.": "lessons/23/tts/b5e34e2df0ed.m.mp3",
"0|the parking lot has a hundred and fifty spaces.": "lessons/23/tts/789913c7fb51.m.mp3",
"0|my dorm room is on the third floor.": "lessons/23/tts/5e56e803d406.m.mp3",
"0|the bookshelf is between the lamp and the plant.": "lessons/23/tts/d9fad69de0e8.m.mp3",
"0|there is a balcony in my flat.": "lessons/23/tts/7e90df59620d.m.mp3",
"0|there are three bedrooms in our house.": "lessons/23/tts/79e835786686.m.mp3",
"0|my office is far from my home.": "lessons/23/tts/d0cde3141a89.m.mp3",
"0|we take the lift to the tenth floor.": "lessons/23/tts/ff7a92cb05c2.m.mp3",
"0|my dream house is in the countryside, far from the noisy city. it's not very large, but it's bright and cosy. there are three bedrooms, a living room and a big kitchen. the furniture is simple and made of wood. there's a small garden in front of the house and a yard behind it, where my children can play. there's a balcony above the garden, so i can drink coffee and look at the flowers. my neighbors are friendly, and there's a small market opposite my house.": "lessons/23/tts/81461ef8ff0c.m.mp3",
"0|in the living room, the remote is on the sofa. there's a teddy bear on the sofa too. the coffee table is in front of the sofa, and there's a mug and some keys on it. the big plant is behind the sofa. the backpack is next to the coffee table, and the rug is under the table. the clock is above the bookshelf. the bookshelf is between the plant and the lamp.": "lessons/23/tts/2dd9bf54b6da.m.mp3",
"0|in my bedroom, my bed is next to the window. there's a small table between the bed and the wardrobe. my laptop is on the table. there's a picture above my bed, and my shoes are under the bed.": "lessons/23/tts/0ac3a25e0c34.m.mp3",
"0|i live in a flat on the ninth floor. it's in a quiet area near my office.": "lessons/23/tts/4030f9084fb1.m.mp3",
"0|i live in a house with my parents. it's small, but there's a nice garden.": "lessons/23/tts/feface13789b.m.mp3",
"0|which do you prefer living in? why?": "lessons/23/tts/90a9ebb0e7f1.m.mp3",
"0|i prefer living in a flat because it's safer and there's a lift, a parking lot and a supermarket downstairs.": "lessons/23/tts/eee9f0b783e9.m.mp3",
"0|i'd rather live in a house because it's bigger and i can have a garden.": "lessons/23/tts/57feea19a203.m.mp3",
"0|where do you live?": "lessons/23/tts/369d70abe227.m.mp3",
"0|i live in cầu giấy, near a big park. it's a bit far from the city centre, but it's quiet.": "lessons/23/tts/446749a8449a.m.mp3",
"0|what do you like or dislike about your place?": "lessons/23/tts/0afedb0cd649.m.mp3",
"0|i love my balcony because i can drink coffee there every morning. but i don't like the noise from the street.": "lessons/23/tts/30ae2b8b6995.m.mp3",
"0|i like my neighbors – they're very friendly. but the rent is a bit expensive.": "lessons/23/tts/24639ef0787f.m.mp3",
"0|my dream house is in the countryside. it's quite large. there are four bedrooms, two bathrooms, a big kitchen and a living room.": "lessons/23/tts/ef3576a1ddd5.m.mp3",
"0|the furniture is simple and made of wood. there's a garden in front of the house with lots of flowers. the neighborhood is quiet and green, and the neighbors are kind and friendly.": "lessons/23/tts/319cb180447d.m.mp3",
"0|what should we do when the rent is too expensive?": "lessons/23/tts/c5088ee47e49.m.mp3",
"0|we should talk to the landlord and ask for a lower price. we could also share the flat with a friend.": "lessons/23/tts/af466588b9e7.m.mp3",
"0|we should look for a cheaper place, maybe a bit far from the city centre.": "lessons/23/tts/2cfebed257ed.m.mp3",
"0|what should we do when our neighbors make noise?": "lessons/23/tts/4acef47dc01f.m.mp3",
"0|we should talk to them politely first. if the noise doesn't stop, we can tell the building manager.": "lessons/23/tts/72852487df39.m.mp3",
"0|we could knock on their door and say: “sorry to bother you, but could you turn the music down a bit, please?”": "lessons/23/tts/6dc801b21231.m.mp3",
"0|hi tom, nice to meet you! i'm hoa. i live in flat 803. the parking lot is under the building, and there's a supermarket opposite.": "lessons/23/tts/7b8a2800ecea.m.mp3",
"0|welcome! i'm nam. if you need anything, just knock on my door. the lift is next to the stairs.": "lessons/23/tts/e629a0e6a4bb.m.mp3",
"0|hmm, that's a bit expensive for me. could you make it seven million? i can stay for a year.": "lessons/23/tts/477fa27b90cc.m.mp3",
"0|i really like the flat, but eight million is too much for me. is there a cheaper one?": "lessons/23/tts/5ff8766a8d98.m.mp3",
"0|i live in an apartment on the eighth floor.": "lessons/23/tts/d3e03f1d3201.m.mp3",
"0|i live in a flat on the eighth floor.": "lessons/23/tts/1eac56102fb7.m.mp3",
"0|there are three bedrooms and two bathrooms in my house.": "lessons/23/tts/0e7c8c0c80b5.m.mp3",
"0|there's a supermarket opposite my apartment.": "lessons/23/tts/5ee3b6d9fa7d.m.mp3",
"0|is there a lift in your building?": "lessons/23/tts/767dbb602898.m.mp3",
"0|is there an elevator in your building?": "lessons/23/tts/e6458f9cd71e.m.mp3",
"0|the rent is too expensive, so i share the flat with my cousin.": "lessons/23/tts/05cb3cb9a1fc.m.mp3",
"0|my neighbors are very friendly, but their children are a bit noisy.": "lessons/23/tts/413caa9134f7.m.mp3",
"0|my mum is cooking in the kitchen, and my dad is watching tv in the living room.": "lessons/23/tts/a967328c1abd.m.mp3"
});
/* TTS-CLIPS-END */
