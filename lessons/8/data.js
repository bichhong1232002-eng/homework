/* ====== DỮ LIỆU BÀI 8 · MY HOME (Ngôi nhà của tôi) ======
   Nội dung slide: rooms in the house (10 từ), furniture (10 từ), There is / There are, have/has ≠ there is, đọc giá tiền,
   hỏi giá (How much is / are…?), nghe giá ở cửa hàng, hội thoại Customer – Clerk.
   Bài nghe "My home" (Lily's house) lấy từ file cô gửi (english-practice.net).
   THEME riêng của bài 8: đồ họa sticker "cozy" (chỉ áp dụng khi mở bài 8, không ảnh hưởng bài khác).
   Phần 5 = Speaking (theo yêu cầu của cô). */
(function(){
/* ---------- Theme riêng của bài 8 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=8(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-8")) return;
  const R = window.ASSET_RESOLVE || function(p){ return p; };
  const U = function(n){ return 'url("' + R("lessons/8/img/stk_" + n + ".png") + '")'; };
  const css = `
:root{
  --pink:#f6dcdc;--pink2:#d98c96;--pinkd:#8b3a4a;
  --lav:#e7dff0;--lav2:#a58bc8;--lavd:#523a7e;
  --lemon:#f8edc9;--lemon2:#d7b04c;--lemond:#6a5010;
  --peach:#fadfca;--peach2:#dd9157;--peachd:#7a3d12;
  --sky:#dcebe6;--sky2:#6fa99b;--skyd:#25584b;
  --mint:#e0ebd2;--mint2:#8fb369;--mintd:#3d5f22;
  --line:#e8e2d2;
}
body{background:linear-gradient(170deg,#fbf6ea 0%,#f6f3e6 50%,#eaf1e6 100%) fixed}
.hero{position:relative;overflow:hidden;padding-top:30px;padding-bottom:32px;border:2px solid #d9c7a2;
  background:linear-gradient(125deg,#fcf6e6 0%,#f4eed9 55%,#e6efd9 100%);box-shadow:0 8px 22px rgba(110,90,50,.16)}
.hero>*{position:relative;z-index:1}
.hero::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background:${U("w_house")} right 292px top 8px/62px auto no-repeat,${U("s_cup")} right 222px top 12px/66px auto no-repeat,${U("s_lamp")} right 160px top 4px/46px auto no-repeat,
             ${U("s_flowers")} left -8px bottom -14px/78px auto no-repeat,${U("s_blanket")} right -10px bottom -10px/110px auto no-repeat}
.hero::after{content:"";position:absolute;left:84px;right:124px;bottom:8px;height:8px;z-index:0;pointer-events:none;
  background:radial-gradient(circle,#d98c96 0 2.6px,transparent 3.2px) 0 50%/18px 8px repeat-x;opacity:.7}
.hero h1{color:#5b4220}
.hero p,.hero .note{color:#5e5440}
.hero-logo{background:#fffaf0;border-radius:16px;padding:6px 10px;height:80px;box-shadow:0 2px 8px rgba(90,70,30,.18)}
.hero input[type=text]{border-color:#d9c7a2}
.bar .fill,.hwbar .fill{background:linear-gradient(90deg,#d98c96,#d7b04c,#8fb369)}
.tabs button.on{background:#4f7a62;border-color:#4f7a62}
.hwbar{border:2px solid #d8e4cc}
.part{border-radius:24px}
.phead h2::before{content:"";display:inline-block;width:42px;height:42px;margin-right:9px;vertical-align:-13px;background:center/contain no-repeat}
#p1 .phead h2::before{background-image:${U("w_house")}}
#p2 .phead h2::before{background-image:${U("w_armchair")}}
#p3 .phead h2::before{background-image:${U("s_cozypicks")}}
#p4 .phead h2::before{background-image:${U("s_lamp")}}
#p5 .phead h2::before{background-image:${U("s_cup")}}
#p6 .phead h2::before{background-image:${U("s_notes")}}
#p7 .phead h2::before{background-image:${U("s_books")}}
#p8 .phead h2::before{background-image:${U("s_flowers")}}
#p9 .phead h2::before{background-image:${U("w_door")}}
#p10 .phead h2::before{background-image:${U("s_candle")}}
.pbody{position:relative}
#p1 .pbody::after,#p3 .pbody::after,#p5 .pbody::after,#p7 .pbody::after,#p9 .pbody::after{content:"";display:block;height:70px;margin-top:8px;pointer-events:none;background:center/contain no-repeat}
#p1 .pbody::after{background-image:${U("w_sofa")},${U("w_diningtable")},${U("w_plantbasket")};background-position:30% 100%,60% 100%,92% 100%;background-size:auto 66px;background-repeat:no-repeat}
#p3 .pbody::after{background-image:${U("s_cozypicks")},${U("s_pastry")};background-position:42% 100%,58% 100%;background-size:auto 60px;background-repeat:no-repeat}
#p5 .pbody::after{background-image:${U("s_cup")},${U("s_yarn")},${U("s_jug")};background-position:35% 100%,50% 100%,65% 100%;background-size:auto 66px;background-repeat:no-repeat}
#p7 .pbody::after{background-image:${U("s_books")},${U("s_notes")};background-position:42% 100%,58% 100%;background-size:auto 64px;background-repeat:no-repeat}
#p9 .pbody::after{background-image:${U("w_door")},${U("w_doormat")},${U("w_hooks")};background-position:35% 100%,50% 100%,65% 100%;background-size:auto 66px;background-repeat:no-repeat}
@media (max-width:820px){.hero::before{background:${U("s_flowers")} left -8px bottom -14px/62px auto no-repeat,${U("s_blanket")} right -10px bottom -10px/84px auto no-repeat}}
@media (max-width:600px){.hero-logo{height:58px;padding:4px 8px}.phead h2::before{width:32px;height:32px;vertical-align:-9px}}
.spk{min-height:30px;min-width:30px;padding:2px 7px;font-size:14px}
.sub:has(+ .q textarea),.sub:has(+ .reading + .q textarea){background:#ffe7a3;border:3px solid #e0a93a;border-radius:16px;box-shadow:0 4px 14px rgba(214,160,40,.3);padding:12px 16px}
.sub:has(+ .q textarea) h3,.sub:has(+ .reading + .q textarea) h3{font-size:20px;color:#6a5010}
.sub:has(+ .q textarea) h3::before,.sub:has(+ .reading + .q textarea) h3::before{content:"✍️ "}
.sub:has(+ .q textarea) p,.sub:has(+ .reading + .q textarea) p{white-space:pre-line;color:#4a3a10;font-size:16.5px;font-weight:600}
.q:has(textarea){background:#fff8e1;border:3px solid #e0a93a;border-radius:16px;padding:14px 16px;margin-top:8px;box-shadow:0 4px 14px rgba(214,160,40,.18)}
.q:has(textarea) textarea{min-height:180px;font-size:17px;border:2px solid #e0a93a;background:#fff}
#p6 .pbody > .sub:nth-child(2){background:#fff;border:2px solid var(--mint2);border-left-width:6px}
#p6 .pbody > .sub:nth-child(2) p{color:#2a2a22;font-size:17.5px;line-height:1.8;white-space:pre-line}
`;
  const st = document.createElement("style"); st.id = "theme-8"; st.textContent = css;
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

/* ---------- Từ vựng (20 từ trong slide: 10 phòng + 10 đồ đạc) ---------- */
const VOCAB = [
 {w:"Living room",ipa:"/ˈlɪv.ɪŋ ruːm/",vi:"phòng khách",ex:"We watch TV in the living room.",img:"Living_room"},
 {w:"Bedroom",ipa:"/ˈbed.ruːm/",vi:"phòng ngủ",ex:"There is a big bed in my bedroom.",img:"Bedroom"},
 {w:"Bathroom",ipa:"/ˈbɑːθ.ruːm/",vi:"phòng tắm",ex:"There is a shower in the bathroom.",img:"Bathroom"},
 {w:"Kitchen",ipa:"/ˈkɪtʃ.ən/",vi:"nhà bếp",ex:"My mum is cooking in the kitchen.",img:"Kitchen"},
 {w:"Dining room",ipa:"/ˈdaɪ.nɪŋ ruːm/",vi:"phòng ăn",ex:"We have dinner in the dining room.",img:"Dining_room"},
 {w:"Garage",ipa:"/ˈɡær.ɑːʒ/",vi:"nhà để xe, ga-ra",ex:"There is a car in the garage.",img:"Garage"},
 {w:"Garden",ipa:"/ˈɡɑːr.dən/",vi:"vườn",ex:"There are many flowers in the garden.",img:"Garden"},
 {w:"Balcony",ipa:"/ˈbæl.kə.ni/",vi:"ban công",ex:"I drink coffee on the balcony.",img:"Balcony"},
 {w:"Large / Spacious (adj)",say:"Large. Spacious.",ipa:"/lɑːdʒ/ /ˈspeɪ.ʃəs/",vi:"rộng, rộng rãi",ex:"The living room is large and spacious.",img:"Spacious"},
 {w:"Cramped (adj)",say:"Cramped",ipa:"/kræmpt/",vi:"chật chội",ex:"My bedroom is small and cramped.",img:"Cramped"},
 {w:"Floor",ipa:"/flɔːr/",vi:"sàn nhà; tầng",ex:"The floor is cold in winter.",img:"Floor"},
 {w:"Desk",ipa:"/desk/",vi:"bàn làm việc, bàn học",ex:"There is a laptop on the desk.",img:"Desk"},
 {w:"Wardrobe",ipa:"/ˈwɔːdrəʊb/",vi:"tủ quần áo",ex:"My clothes are in the wardrobe.",img:"Wardrobe"},
 {w:"Lamp",ipa:"/læmp/",vi:"đèn",ex:"There is a lamp next to my bed.",img:"Lamp"},
 {w:"Fridge",ipa:"/frɪdʒ/",vi:"tủ lạnh",ex:"There is some milk in the fridge.",img:"Fridge"},
 {w:"Stove",ipa:"/stəʊv/",vi:"bếp (ga)",ex:"There is a new stove in the kitchen.",img:"Stove"},
 {w:"Curtain",ipa:"/ˈkɜːtn/",vi:"rèm cửa",ex:"The curtains in my bedroom are blue.",img:"Curtain"},
 {w:"Air conditioner",ipa:"/ˈeə kənˈdɪʃənə/",vi:"máy điều hòa",ex:"Please turn on the air conditioner.",img:"Air_conditioner"},
 {w:"Washing machine",ipa:"/ˈwɒʃɪŋ məˈʃiːn/",vi:"máy giặt",ex:"The washing machine is in the bathroom.",img:"Washing_machine"},
 {w:"Dishwasher",ipa:"/dɪsˈwɒʃə/",vi:"máy rửa bát",ex:"We have a dishwasher in our kitchen.",img:"Dishwasher"}
];
const ROOMS = VOCAB.slice(0, 10).map(function(v){ return v.w; });
const FURN = VOCAB.slice(10).map(function(v){ return v.w; });

const PHRASES = [
 ["","What's your home like?","Nhà bạn như thế nào?"],
 ["","It's small but cosy.","Nhỏ nhưng ấm cúng."],
 ["","How many rooms are there in your home?","Nhà bạn có bao nhiêu phòng?"],
 ["","There is a balcony with a nice view.","Có một ban công với tầm nhìn đẹp."],
 ["","It's too cramped for four people.","Chật quá cho bốn người."],
 ["","Is there an air conditioner in the bedroom?","Trong phòng ngủ có máy điều hòa không?"],
 ["","Excuse me, how much is this lamp?","Xin lỗi, cái đèn này giá bao nhiêu?"],
 ["","It's twenty-five pounds.","Giá hai mươi lăm bảng."],
 ["","How much are these curtains?","Những tấm rèm này giá bao nhiêu?"],
 ["","That's a bit expensive. Can you make it cheaper?","Hơi đắt. Bạn giảm giá được không?"],
 ["","Can I have a discount, please?","Cho tôi giảm giá được không?"],
 ["","OK, I'll take it. Can I have a bag, please?","Được, tôi lấy cái này. Cho tôi xin một cái túi nhé."]
];

const UKUS = [
 ["flat","apartment","căn hộ"],
 ["lift","elevator","thang máy"],
 ["cooker","stove","bếp nấu"],
 ["wardrobe","closet","tủ quần áo"],
 ["ground floor","first floor","tầng trệt (tầng 1 kiểu Việt Nam)"],
 ["first floor","second floor","tầng 2 kiểu Việt Nam"],
 ["garden","yard","vườn, sân"],
 ["rubbish bin","trash can","thùng rác"],
 ["tap","faucet","vòi nước"],
 ["pounds (£), pence (p)","dollars ($), cents (¢)","đơn vị tiền"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Rooms in the house (Các phòng trong nhà)",words:ROOMS,audio:{label:"Rooms in the house",src:"audio/vocab.mp3"}},
 {type:"vocab",c:"mint",title:"Vocabulary · Furniture (Đồ đạc trong nhà)",words:FURN},
 {type:"grammar",c:"lemon",title:"Grammar · There is / There are",items:[
   {rule:"There is (not) + a / an + danh từ số ít",ex:["There is a sofa in the living room.","There is a TV in my bedroom.","There isn't a garden."]},
   {rule:"There are (not any) + danh từ số nhiều",ex:["There are two chairs in the kitchen.","There are many books on the desk.","There aren't any lamps."]},
   {rule:"Is there + a / an + danh từ số ít? → Yes, there is. / No, there isn't.",ex:["Is there a fridge in the kitchen?","No, there isn't."]},
   {rule:"Are there (any) + danh từ số nhiều? → Yes, there are. / No, there aren't.",ex:["Are there any chairs in the living room?","Yes, there are."]}
 ]},
 {type:"grammar",c:"sky",title:"Have / Has ≠ There is / There are",items:[
   {rule:"Câu CÓ chủ ngữ S → dùng have / has. Câu KHÔNG có S → dùng there is / there are.",ex:["The kitchen has a grey fridge.","There is a grey fridge in the kitchen."]}
 ]},
 {type:"images",c:"lav",title:"Look at the pictures and make sentences",images:[{src:"room_photo.jpg",alt:"Phòng khách"},{src:"scene_living.jpg",alt:"Phòng khách: ghế sofa, ghế bành, đèn, cây, tranh"},{src:"scene_dining.jpg",alt:"Góc ăn uống: bàn, ghế, tủ, cây"},{src:"scene_hall.jpg",alt:"Hành lang: cửa ra vào, thảm chùi chân, móc treo, giỏ"}],note:"e.g. There is a sofa in the living room. There are two pictures on the wall."},
 {type:"table",c:"peach",title:"Understanding prices · Đọc giá tiền",table:{head:["Price","How to say it"],rows:[
   ["$15.65","fifteen dollars sixty-five"],["€12.3","twelve euros three"],["£21.7","twenty-one pounds seven"],["60p","sixty pence"],["150.000đ","one hundred fifty thousand dongs"]
 ]}},
 {type:"phrases",c:"pink",title:"Asking for prices · Hỏi giá",phrases:[
   ["","How much is it? – It's + price","Cái này giá bao nhiêu? (số ít)"],
   ["","How much is your cupboard? – It's 1.150.000 VND.","Tủ của bạn giá bao nhiêu?"],
   ["","How much are they? – They're + price","Những cái này giá bao nhiêu? (số nhiều)"],
   ["","How much are your lamps? – They're 100 dollars.","Những cái đèn của bạn giá bao nhiêu?"]
 ]},
 {type:"dialogs",c:"peach",title:"Role-play · Customer and Clerk",groups:[
   {title:"In a shop",lines:[["Customer","Excuse me, how much is the lamp?"],["Clerk","It's £25."],["Customer","Can you make it cheaper?"],["Clerk","How about £20?"],["Customer","OK, I'll take it. Can I have a bag, please?"],["Clerk","Sure. Here you are."],["Customer","Thank you."],["Clerk","You're welcome."]]}
 ]}
];

const AUD_LILY  = [{label:"Lily describes her house",src:"audio/lily_house.mp3"}];
const YESNO = ["Yes","No"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Các phòng và đồ đạc trong nhà",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",flash:true},
  {sub:"1B · Look and choose",d:"Look at the picture and choose the correct word.",items:[
   {t:"mcq",id:"1b1",img:"Living_room",q:"We watch TV and relax in the ___.",o:["kitchen","living room","garage","bathroom"],a:1,e:"living room = phòng khách."},
   {t:"mcq",id:"1b2",img:"Bedroom",q:"I sleep in my ___ every night.",o:["bedroom","balcony","dining room","garden"],a:0,e:"bedroom = phòng ngủ."},
   {t:"mcq",id:"1b3",img:"Bathroom",q:"There is a shower and a sink in the ___.",o:["garage","kitchen","bathroom","bedroom"],a:2,e:"bathroom = phòng tắm."},
   {t:"mcq",id:"1b4",img:"Kitchen",q:"My mum is cooking dinner in the ___.",o:["kitchen","garden","bathroom","balcony"],a:0,e:"kitchen = nhà bếp."},
   {t:"mcq",id:"1b5",img:"Dining_room",q:"We have dinner at the big table in the ___.",o:["garage","dining room","bathroom","bedroom"],a:1,e:"dining room = phòng ăn."},
   {t:"mcq",id:"1b6",img:"Garage",q:"My dad parks his car in the ___.",o:["kitchen","balcony","garage","living room"],a:2,e:"garage = nhà để xe."},
   {t:"mcq",id:"1b7",img:"Garden",q:"There are many flowers and trees in the ___.",o:["garden","bathroom","kitchen","dining room"],a:0,e:"garden = vườn."},
   {t:"mcq",id:"1b8",img:"Balcony",q:"I drink coffee on the small ___ every morning.",o:["garage","bedroom","balcony","bathroom"],a:2,e:"balcony = ban công."},
   {t:"mcq",id:"1b9",img:"Spacious",q:"The room is very ___. There is a lot of space.",o:["cramped","spacious","dark"],a:1,compact:true,e:"spacious = rộng rãi (= large)."},
   {t:"mcq",id:"1b10",img:"Cramped",q:"The room is very small. It's ___.",o:["cramped","spacious","large"],a:0,compact:true,e:"cramped = chật chội."}
  ]},
  {sub:"1C · Match the pictures",d:"Match each picture with the correct word.",items:[
   {t:"match",id:"1c",pairs:["Desk","Wardrobe","Lamp","Fridge","Stove","Curtain"]}
  ]},
  {sub:"1D · Spelling",d:"Tap the letters in the correct order. Look at the picture for help.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"wardrobe",img:"Wardrobe"},
   {t:"scramble",id:"1d2",word:"curtain",img:"Curtain"},
   {t:"scramble",id:"1d3",word:"balcony",img:"Balcony"},
   {t:"scramble",id:"1d4",word:"garage",img:"Garage"},
   {t:"scramble",id:"1d5",word:"kitchen",img:"Kitchen"},
   {t:"scramble",id:"1d6",word:"dishwasher",img:"Dishwasher"}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"air conditioner",q:"",ans:["air conditioner","air-conditioner"],e:"air conditioner = máy điều hòa."},
   {t:"type",id:"1e2",say:"washing machine",q:"",ans:["washing machine"],e:"washing machine = máy giặt."},
   {t:"type",id:"1e3",say:"dining room",q:"",ans:["dining room"],e:"dining room = phòng ăn."},
   {t:"type",id:"1e4",say:"fridge",q:"",ans:["fridge"],e:"fridge /frɪdʒ/ = tủ lạnh."},
   {t:"type",id:"1e5",say:"dishwasher",q:"",ans:["dishwasher","dish washer"],e:"dishwasher = máy rửa bát."},
   {t:"type",id:"1e6",say:"bathroom",q:"",ans:["bathroom"],e:"bathroom = phòng tắm."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"There is a large garden behind the house.",q:"“There is a large garden behind the house.”",o:["Có một khu vườn rộng phía sau ngôi nhà.","Có một nhà để xe lớn phía trước ngôi nhà.","Ngôi nhà có một ban công rộng."],a:0,e:"There is a large garden = có một khu vườn rộng. behind = phía sau."},
   {t:"mcq",id:"1f2",say:"My bedroom is small and cramped.",q:"“My bedroom is small and cramped.”",o:["Phòng ngủ của tôi nhỏ và rất sáng.","Phòng ngủ của tôi nhỏ và chật chội.","Phòng ngủ của tôi rộng và thoáng."],a:1,e:"cramped = chật chội."},
   {t:"mcq",id:"1f3",say:"There are two lamps on the desk.",q:"“There are two lamps on the desk.”",o:["Có hai cái đèn trên bàn làm việc.","Có một cái đèn cạnh giường.","Bàn làm việc của tôi có hai ngăn kéo."],a:0,e:"There are two lamps = có hai cái đèn. desk = bàn làm việc."},
   {t:"type",id:"1f4",q:"Phòng khách của chúng tôi rộng rãi.",ans:alt("Our living room is {large|spacious|big|large and spacious|spacious and large|big and spacious}"),e:"Our living room is large / spacious."},
   {t:"type",id:"1f5",q:"Quần áo của tôi ở trong tủ quần áo.",ans:alt("My clothes are in the wardrobe","My clothes are in my wardrobe"),e:"My clothes are in the wardrobe."},
   {t:"type",id:"1f6",q:"Hãy bật máy điều hòa lên.",ans:alt("{Please |}turn on the air conditioner{, please|}","{Please |}switch on the air conditioner{, please|}","Can you turn on the air conditioner{, please|}","Could you turn on the air conditioner{, please|}"),e:"Please turn on the air conditioner. (turn on = bật)"},
   {t:"type",id:"1f7",q:"Bố tôi đỗ xe trong nhà để xe.",ans:alt("My {dad|father} {parks|keeps|puts} {his|the} car in the garage","My {dad|father}'s car is in the garage"),e:"My dad parks his car in the garage."},
   {t:"mcq",id:"1f8",say:"My brother's bedroom is very cramped.",q:"“My brother's bedroom is very cramped.”",o:["Phòng ngủ của anh trai tôi rất chật chội.","Phòng ngủ của anh trai tôi rất rộng.","Anh trai tôi có hai phòng ngủ."],a:0,e:"brother = anh/em trai (Bài 6: Family members) + cramped = chật chội."},
   {t:"mcq",id:"1f9",say:"There is a bag and a phone on the desk.",q:"“There is a bag and a phone on the desk.”",o:["Có một cái túi và một cái điện thoại trên bàn làm việc.","Có một cái túi trên bàn và một cái điện thoại trong tủ.","Cái túi và cái điện thoại của tôi ở trong phòng ngủ."],a:0,e:"bag, phone = đồ vật nhỏ (Bài 7: Small things) + There is … on the desk."},
   {t:"type",id:"1f10",q:"Bố mẹ tôi có một khu vườn lớn.",ans:alt("My {parents|mum and dad|mother and father} have a {big|large} garden","There is a {big|large} garden at my parents' house","My parents' house has a {big|large} garden"),e:"My parents have a big garden. (parents – Bài 6)"},
   {t:"type",id:"1f11",q:"Có hai cái giường trong phòng ngủ của anh trai tôi.",ans:alt("There are two beds in my brother's bedroom","There are two beds in my brother's room","My brother's bedroom has two beds"),e:"There are two beds in my brother's bedroom. (brother – Bài 6)"},
   {t:"type",id:"1f12",q:"Có một cái ví và hai chìa khóa trên bàn.",ans:alt("There {is|'s} a wallet and two keys on the {table|desk}","There {is|'s} one wallet and two keys on the {table|desk}"),e:"There is a wallet and two keys on the table. (wallet, key – Bài 7: Small things)"}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar: There is / There are",tvi:"Ngữ pháp: There is / There are",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"There is (not) + a / an + singular noun",vi:"có … (danh từ số ít)",ex:"There is a sofa in the living room. There isn't a garden."},
   {en:"There are (not any) + plural noun",vi:"có … (danh từ số nhiều)",ex:"There are two chairs in the kitchen. There aren't any lamps."},
   {en:"Is there + a / an + singular noun? → Yes, there is. / No, there isn't.",vi:"hỏi “có … không?” (số ít)",ex:"Is there a fridge in the kitchen? – No, there isn't."},
   {en:"Are there (any) + plural noun? → Yes, there are. / No, there aren't.",vi:"hỏi “có … không?” (số nhiều)",ex:"Are there any chairs in the living room? – Yes, there are."},
   {en:"have / has ≠ there is / there are",vi:"có S (chủ ngữ) → have / has; không có S → there is / there are",ex:"The kitchen has a grey fridge. = There is a grey fridge in the kitchen."}
  ]},
  {sub:"2A · Fill in the blanks",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"There ___ a bed in my bedroom.",o:["is","are"],a:0,compact:true,e:"a bed = số ít → There is."},
   {t:"mcq",id:"2a2",q:"There ___ two chairs in the kitchen.",o:["is","are"],a:1,compact:true,e:"two chairs = số nhiều → There are."},
   {t:"mcq",id:"2a3",q:"There ___ a TV in the living room.",o:["is","are"],a:0,compact:true,e:"a TV = số ít → There is."},
   {t:"mcq",id:"2a4",q:"There ___ any books on the table.",o:["isn't","aren't"],a:1,compact:true,e:"any books = số nhiều → There aren't any…"},
   {t:"mcq",id:"2a5",q:"There ___ a garden at our house.",o:["isn't","aren't"],a:0,compact:true,e:"a garden = số ít → There isn't a garden."},
   {t:"mcq",id:"2a6",q:"There ___ three windows in the dining room.",o:["is","are"],a:1,compact:true,e:"three windows = số nhiều → There are."},
   {t:"mcq",id:"2a7",q:"There ___ any lamps in my bedroom.",o:["isn't","aren't"],a:1,compact:true,e:"any lamps = số nhiều → There aren't any lamps."},
   {t:"mcq",id:"2a8",q:"There ___ a washing machine in the bathroom.",o:["is","are"],a:0,compact:true,e:"a washing machine = số ít → There is."}
  ]},
  {sub:"2B · Questions and short answers",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2c1",q:"___ a fridge in the kitchen?",o:["Is there","Are there"],a:0,compact:true,e:"a fridge = số ít → Is there…?"},
   {t:"mcq",id:"2c2",q:"___ any chairs in the living room?",o:["Is there","Are there"],a:1,compact:true,e:"any chairs = số nhiều → Are there…?"},
   {t:"mcq",id:"2c3",q:"Is there a garden? – ___",o:["Yes, there is.","Yes, there are.","Yes, it is."],a:0,e:"Is there…? → Yes, there is. / No, there isn't."},
   {t:"mcq",id:"2c4",q:"Are there any books on the desk? – ___",o:["No, there isn't.","No, there aren't.","No, they aren't."],a:1,e:"Are there…? → Yes, there are. / No, there aren't."},
   {t:"mcq",id:"2c5",q:"___ any stoves in the garage?",o:["Is there","Are there"],a:1,compact:true,e:"stoves = số nhiều → Are there any…?"},
   {t:"mcq",id:"2c6",q:"Is there a dishwasher in your kitchen? – No, ___.",o:["there isn't","there aren't","it isn't"],a:0,compact:true,e:"No, there isn't."}
  ]},
  {sub:"2C · Have / has or there is / there are?",d:"Choose the correct answer. Remember: with a subject (S) use have / has.",items:[
   {t:"mcq",id:"2d1",q:"The kitchen ___ a grey fridge.",o:["has","have","there is"],a:0,compact:true,e:"The kitchen (S) → has."},
   {t:"mcq",id:"2d2",q:"___ a grey fridge in the kitchen.",o:["Has","There is","There are"],a:1,compact:true,e:"Không có chủ ngữ S → There is a grey fridge…"},
   {t:"mcq",id:"2d3",q:"My house ___ a big garden.",o:["have","has","there is"],a:1,compact:true,e:"My house (S, số ít) → has."},
   {t:"mcq",id:"2d4",q:"___ a big garden at my house.",o:["There has","There is","There are"],a:1,compact:true,e:"There is + a + danh từ số ít."}
  ]},
  {sub:"2D · Translate into English",items:[
   {t:"type",id:"2e1",q:"Có một cái bếp ga mới trong bếp.",ans:alt("There {is|'s} a new {gas |}stove in the kitchen","The kitchen has a new {gas |}stove"),e:"There is a new gas stove in the kitchen."},
   {t:"type",id:"2e2",q:"Cô ấy có một cái đèn mới trong phòng ngủ.",ans:alt("She has a new lamp in {the|her} bedroom"),e:"She has a new lamp in the bedroom. (có S → has)"},
   {t:"type",id:"2e3",q:"Có hai cái ghế trong phòng ăn.",ans:alt("There are two chairs in the dining room","The dining room has two chairs"),e:"There are two chairs in the dining room."},
   {t:"type",id:"2e4",q:"Không có ban công trong căn hộ của tôi.",ans:alt("There isn't a balcony in my {apartment|flat}","There {is|'s} no balcony in my {apartment|flat}","My {apartment|flat} doesn't have a balcony","There is not a balcony in my {apartment|flat}"),e:"There isn't a balcony in my apartment."}
  ]},
  {sub:"2E · Make sentences",d:"Look at the picture.\nWrite 3 sentences with There is / There are.",items:[
   {t:"free",id:"2f",q:"Write your sentences here:",checks:["There is + a / an + singular noun","There are + plural noun","Where? in / on / next to… the living room"],model:"There is a sofa in the living room. There are two chairs next to the sofa. There is a lamp behind the sofa. There is a big window on the wall."}
  ],images:[{src:"room_photo.jpg",alt:"Phòng khách có ghế sofa, ghế bành, đèn, cửa sổ và cây"}]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Prices",tvi:"Đọc giá tiền và hỏi giá",tag:"Cơ bản",short:"Prices",blocks:[
  {sub:"Quick reminder",d:[
   {en:"$15.65 → fifteen dollars sixty-five",vi:"đọc phần nguyên, đơn vị tiền, rồi phần lẻ",ex:"€12.3 → twelve euros three · £21.7 → twenty-one pounds seven"},
   {en:"60p → sixty pence",vi:"p = pence (xu của đồng bảng)",ex:"£55.50 → fifty-five pounds fifty"},
   {en:"150.000đ → one hundred fifty thousand dongs",vi:"số lớn: million (triệu), thousand (nghìn)",ex:"1.255.000đ → one million two hundred and fifty-five thousand dongs"},
   {en:"How much is it? – It's + price. / How much are they? – They're + price.",vi:"hỏi giá: số ít → is, số nhiều → are",ex:"How much are your lamps? – They're 100 dollars."}
  ]},
  {sub:"3A · How do you say it?",d:"Choose the correct way to say each price.",items:[
   {t:"mcq",id:"3a1",q:"£55.50",o:["fifty-five pounds fifty","five pounds fifty-five","fifty-five pence fifty"],a:0,e:"£55.50 = fifty-five pounds fifty."},
   {t:"mcq",id:"3a2",q:"$72.83",o:["seventy-two dollars eighty-three","seven two dollars eight three","seventy-two dollars three"],a:0,e:"$72.83 = seventy-two dollars eighty-three."},
   {t:"mcq",id:"3a3",q:"60p",o:["sixty pence","six pounds","sixty pounds"],a:0,e:"p = pence → sixty pence."},
   {t:"mcq",id:"3a4",q:"1.255.000đ",o:["one million two hundred and fifty-five thousand dongs","twelve million five hundred fifty-five dongs","one thousand two hundred fifty-five dongs"],a:0,e:"1.255.000 = một triệu hai trăm năm mươi lăm nghìn."}
  ],images:[{src:"money.jpg",alt:"Tiền Anh, Euro và Mỹ"}]},
  {sub:"3B · Write the price in words",d:"Write each price in words.",noPrompt:true,items:[
   {t:"type",id:"3b1",q:"$72.83",ans:alt("{seventy-two|seventy two|seventytwo} dollars {and |}{eighty-three|eighty three|eightythree}","{seventy-two|seventy two|seventytwo} dollars {eighty-three|eighty three|eightythree} cents"),hint:"seventy-two dollars …",e:"Seventy-two dollars eighty-three."},
   {t:"type",id:"3b2",q:"£55.50",ans:alt("{fifty-five|fifty five|fiftyfive} pounds {and |}fifty","{fifty-five|fifty five|fiftyfive} pounds fifty pence"),hint:"fifty-five pounds …",e:"Fifty-five pounds fifty."},
   {t:"type",id:"3b3",q:"€180.8",ans:alt("{one|a} hundred {and |}eighty euros {eight|eighty}"),hint:"one hundred … euros …",e:"One hundred eighty euros eight. (người bản xứ cũng hay nói “eighty” cho €180.80)"},
   {t:"type",id:"3b4",q:"1.050.000đ",ans:alt("{one|a} million {and |}fifty thousand {dongs|dong|VND}"),hint:"one million … thousand dongs",e:"One million and fifty thousand dongs."},
   {t:"type",id:"3b5",q:"1.255.000đ",ans:alt("{one|a} million {two|2} hundred {and |}{fifty-five|fifty five|fiftyfive} thousand {dongs|dong|VND}"),hint:"one million two hundred and …",e:"One million two hundred and fifty-five thousand dongs."}
  ]},
  {sub:"3C · Asking for prices",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"3c1",img:"cupboard",q:"___ is your cupboard? – It's 1.150.000 VND.",o:["How much","How many","How old"],a:0,e:"How much…? = hỏi giá."},
   {t:"mcq",id:"3c2",img:"lamps",q:"How much ___ your lamps? – They're 100 dollars.",o:["is","are"],a:1,compact:true,e:"lamps = số nhiều → How much are…? – They're…"},
   {t:"mcq",id:"3c3",q:"How much are these curtains? – ___ £30.",o:["It's","They're","There's"],a:1,compact:true,e:"curtains = số nhiều → They're…"},
   {t:"mcq",id:"3c4",q:"How much is the washing machine? – ___ $400.",o:["It's","They're","There's"],a:0,compact:true,e:"washing machine = số ít → It's…"},
   {t:"mcq",id:"3c5",q:"How much ___ the lamp? – It's £12.",o:["is","are"],a:0,compact:true,e:"the lamp = số ít → How much is…?"},
   {t:"mcq",id:"3c6",q:"Which question is correct?",o:["How much is the stove?","How much are the stove?","How many is the stove?"],a:0,e:"stove = số ít → How much is the stove?"}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Listening",tvi:"Nghe: Nhà của Lily",tag:"Nghe",short:"Listening",blocks:[
  {sub:"4A · Lily's house: how many bedrooms?",d:"Listen to Lily describe her house and answer the question.",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"mcq",id:"4b1",q:"How many bedrooms are there?",o:["two","three","four"],a:2,compact:true,e:"There are four bedrooms."}
  ]},
  {sub:"4B · Lily's house: tick the rooms and things",d:"Listen again. Does Lily talk about these rooms and things? Choose Yes or No. (0. living room ✓ is done for you.)",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"mcq",id:"4c1",q:"1. window",o:YESNO,a:0,compact:true,e:"Yes – I love the window. / There's a big window."},
   {t:"mcq",id:"4c2",q:"2. walls",o:YESNO,a:1,compact:true,e:"No – Lily không nói về walls."},
   {t:"mcq",id:"4c3",q:"3. kitchen",o:YESNO,a:0,compact:true,e:"Yes – And this is the kitchen."},
   {t:"mcq",id:"4c4",q:"4. door",o:YESNO,a:0,compact:true,e:"Yes – This is another door here."},
   {t:"mcq",id:"4c5",q:"5. dining room",o:YESNO,a:0,compact:true,e:"Yes – This is the dining room."},
   {t:"mcq",id:"4c6",q:"6. bathroom",o:YESNO,a:0,compact:true,e:"Yes – This one is the bathroom."},
   {t:"mcq",id:"4c7",q:"7. shower",o:YESNO,a:0,compact:true,e:"Yes – There's a new shower!"},
   {t:"mcq",id:"4c8",q:"8. bath",o:YESNO,a:1,compact:true,e:"No – Lily chỉ nói “shower”, không nói “bath”."},
   {t:"mcq",id:"4c9",q:"9. bedroom",o:YESNO,a:0,compact:true,e:"Yes – There are four bedrooms."},
   {t:"mcq",id:"4c10",q:"10. hall",o:YESNO,a:0,compact:true,e:"Yes – This is the hall."},
   {t:"mcq",id:"4c11",q:"11. floor",o:YESNO,a:1,compact:true,e:"No – Lily không nói về floor."}
  ]},
  {sub:"4C · Lily's house: match the people to the rooms",d:"Listen again. Match each person with the correct room.",audioTitle:"🎧 Listen:",audio:AUD_LILY,items:[
   {t:"match",id:"4d",left:["1. Beth","2. Dad","3. Mum","4. Tom","5. Ellie"],pairs:["living room","kitchen","dining room","bedroom","hall"]}
  ]}
 ]},

 {id:"p5",c:"peach",n:"5",t:"Speaking",tvi:"Nói: Nhà của bạn, mua sắm và hỏi giá",tag:"Nói",short:"Speaking",blocks:[
  {sub:"5A · Let's talk about your home",d:"Listen to each question and answer it out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5a1",say:"Do you live in a house or an apartment?",q:"Do you live in a house or an apartment?",model:["I live in an apartment. It's on the sixth floor.","I live in a house with my family. It has a small garden."]},
   {t:"speak",id:"5a2",say:"How many rooms are there in your home?",q:"How many rooms are there in your home?",model:["There are five rooms in my home: a living room, a kitchen, two bedrooms and a bathroom.","There are four rooms. There isn't a dining room."]},
   {t:"speak",id:"5a3",say:"What is your favorite room?",q:"What is your favorite room?",model:["My favorite room is my bedroom because it's quiet and cosy.","My favorite room is the kitchen. I love cooking for my family."]},
   {t:"speak",id:"5a4",say:"Is your home large or small?",q:"Is your home large or small?",model:["It's quite small, but it isn't cramped. There is a lot of light.","It's large and spacious. There is a big living room and a garden."]},
   {t:"speak",id:"5a5",say:"What is there in your kitchen?",q:"What is there in your kitchen?",model:["There is a fridge, a stove and a small table. There isn't a dishwasher.","There is a new stove and a big fridge. There are two windows, too."]}
  ]},
  {sub:"5B · Describe the room",d:"Look at the picture and make sentences with There is / There are. Say at least FIVE sentences. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5b1",img:"room_photo",q:"Start like this: “There is a sofa in the living room…”",qvi:"Bắt đầu như sau: “There is a sofa in the living room…”",model:["There is a sofa in the living room. There is an armchair next to the sofa. There are two cushions on the sofa. There is a big window and a lamp. There are some plants near the window."]},
   {t:"speak",id:"5b2",img:"scene_dining",q:"Describe this dining corner.",qvi:"Tả góc ăn uống này.",model:["There is a table with two chairs. There is a lamp on the cabinet. There are two big plants. There is a picture on the wall."]},
   {t:"speak",id:"5b3",q:"Now describe YOUR bedroom or living room. Say what there is and what there isn't.",qvi:"Bây giờ tả phòng ngủ hoặc phòng khách CỦA BẠN. Nói có gì và không có gì.",model:["In my bedroom there is a bed, a desk and a wardrobe. There aren't any curtains, but there is a big window. There isn't a TV."]}
  ]},
  {sub:"5C · Role-play: Customer and Clerk",d:"Listen to the line, then answer. Use: How much is / are…? · Can you make it cheaper? · I'll take it. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5c1",who:"Clerk",line:"Hello! Can I help you?",linevi:"Xin chào! Tôi giúp gì được cho bạn?",q:"You are the customer. Ask for the price of the lamp.",qvi:"Bạn là khách hàng. Hỏi giá cái đèn.",model:["Excuse me, how much is the lamp?","Hello. How much is this lamp, please?"]},
   {t:"speak",id:"5c2",who:"Clerk",line:"It's £25.",linevi:"Giá 25 bảng.",q:"You think it's expensive. Ask for a lower price.",qvi:"Bạn thấy hơi đắt. Hỏi xin giảm giá.",model:["Hmm, that's a bit expensive. Can you make it cheaper?","Can I have a discount, please?"]},
   {t:"speak",id:"5c3",who:"Clerk",line:"How about £20?",linevi:"Giá 20 bảng thì sao?",q:"Say yes, buy it and ask for a bag.",qvi:"Đồng ý, mua cái đèn và xin một cái túi.",model:["OK, I'll take it. Can I have a bag, please?"]},
   {t:"speak",id:"5c4",who:"Customer",line:"Excuse me, how much are the curtains?",linevi:"Xin lỗi, những tấm rèm này giá bao nhiêu?",q:"You are the clerk. The curtains are £30. Tell the customer.",qvi:"Bạn là nhân viên bán hàng. Rèm giá 30 bảng. Trả lời khách.",model:["They're thirty pounds.","They're £30."]},
   {t:"speak",id:"5c5",who:"Customer",line:"Can I have a discount?",linevi:"Cho tôi giảm giá được không?",q:"You are the clerk. Say yes and offer a lower price.",qvi:"Bạn là nhân viên. Đồng ý và đưa ra giá thấp hơn.",model:["Sure. How about £25?"]},
   {t:"speak",id:"5c6",who:"Customer",line:"OK, I'll take it. Can I have a bag, please?",linevi:"Được, tôi lấy. Cho tôi xin một cái túi nhé.",q:"You are the clerk. Give the bag to the customer.",qvi:"Bạn là nhân viên. Đưa túi cho khách.",model:["Sure. Here you are.","Of course. Here you are."]},
   {t:"speak",id:"5c7",who:"Customer",line:"Thank you.",linevi:"Cảm ơn bạn.",q:"You are the clerk. Answer politely.",qvi:"Bạn là nhân viên. Trả lời lịch sự.",model:["You're welcome."]}
  ]},
  {sub:"5D · Say it in English",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",items:[
   {t:"speak",id:"5d1",q:"Có một cái ghế sofa lớn trong phòng khách của tôi.",model:["There is a big sofa in my living room.","My living room has a big sofa."]},
   {t:"speak",id:"5d2",q:"Có hai cái giường trong phòng ngủ.",model:["There are two beds in the bedroom."]},
   {t:"speak",id:"5d3",q:"Trong bếp không có máy rửa bát.",model:["There isn't a dishwasher in the kitchen.","The kitchen doesn't have a dishwasher."]},
   {t:"speak",id:"5d4",q:"Cái tủ lạnh này giá bao nhiêu?",model:["How much is this fridge?"]},
   {t:"speak",id:"5d5",q:"Những cái đèn này giá hai mươi bảng.",model:["These lamps are twenty pounds.","They're twenty pounds."]}
  ]}
 ]},

 {id:"p6",c:"lav",n:"6",t:"Reading: My home",tvi:"Đọc hiểu: Ngôi nhà của tôi",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read the text",d:"Linh writes about her home. Read the text and answer the questions below."},
  {sub:"🏠 My home",d:"Hi, I'm Linh. I live in a small apartment in Ha Noi with my parents and my brother. It isn't large, but it's cosy.\n\nThere are four rooms: a living room, a kitchen, a bathroom and two bedrooms. The living room is small and a bit cramped, but there is a big window with a nice curtain. There is a sofa, a TV and a lamp in the living room.\n\nMy bedroom is my favorite room. There is a bed, a desk and a wardrobe. There aren't any pictures, but there is a lamp on my desk. I do my homework there.\n\nThe kitchen is new. There is a fridge, a stove and a dishwasher. There isn't a garden, but there is a small balcony. My mum has many flowers on it."},
  {sub:"Answer the questions",items:[
   {t:"mcq",id:"6a",q:"Who does Linh live with?",o:["her parents and her brother","her husband","her friends"],a:0,e:"…with my parents and my brother."},
   {t:"mcq",id:"6b",q:"How many bedrooms are there?",o:["one","two","three"],a:1,compact:true,e:"two bedrooms."},
   {t:"mcq",id:"6c",q:"What is the living room like?",o:["large and spacious","small and a bit cramped","new and modern"],a:1,e:"The living room is small and a bit cramped."},
   {t:"mcq",id:"6d",q:"What is Linh's favorite room?",o:["the kitchen","the living room","her bedroom"],a:2,compact:true,e:"My bedroom is my favorite room."},
   {t:"mcq",id:"6e",q:"There is a dishwasher in the kitchen.",o:["True","False"],a:0,compact:true,e:"Đúng: There is a fridge, a stove and a dishwasher."},
   {t:"mcq",id:"6f",q:"There is a garden at Linh's home.",o:["True","False"],a:1,compact:true,e:"Sai: There isn't a garden, but there is a small balcony."}
  ]}
 ]},

 {id:"p7",c:"pink",n:"7",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"7a",w:["in the living room.","There is","a big sofa"],ans:"There is a big sofa in the living room.",e:"There is + a + danh từ số ít + nơi chốn."},
   {t:"order",id:"7b",w:["two chairs","in the kitchen.","There are"],ans:"There are two chairs in the kitchen.",e:"There are + danh từ số nhiều."},
   {t:"order",id:"7c",w:["any lamps","in my bedroom.","There aren't"],ans:"There aren't any lamps in my bedroom.",e:"There aren't any + danh từ số nhiều."},
   {t:"order",id:"7d",w:["a fridge","in the kitchen?","Is there"],ans:"Is there a fridge in the kitchen?",e:"Is there + a + N…?"},
   {t:"order",id:"7e",w:["has","The kitchen","a new stove."],ans:"The kitchen has a new stove.",e:"Có chủ ngữ S (The kitchen) → has."},
   {t:"order",id:"7f",w:["How much","your lamps?","are"],ans:"How much are your lamps?",e:"lamps = số nhiều → How much are…?"}
  ]}
 ]},

 {id:"p8",c:"peach",n:"8",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"At a furniture shop",d:"A customer is talking to a clerk. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"8a",q:"Customer: Excuse me, how ____ is this desk?",ans:["much"],hint:"bao nhiêu (tiền)",e:"How much is this desk?"},
   {t:"type",id:"8b",q:"Clerk: ____ £85.",ans:alt("It's","It is"),hint:"số ít",e:"It's £85. (desk = số ít → It's)"},
   {t:"type",id:"8c",q:"Customer: And how much ____ the chairs?",ans:["are"],hint:"chairs = số nhiều",e:"How much are the chairs?"},
   {t:"type",id:"8d",q:"Clerk: ____ £20 each.",ans:alt("They're","They are"),hint:"số nhiều",e:"They're £20 each. (each = mỗi cái)"},
   {t:"type",id:"8e",q:"Customer: Hmm, that's a bit expensive. Can you make it ____?",ans:["cheaper"],hint:"rẻ hơn",e:"Can you make it cheaper?"},
   {t:"type",id:"8f",q:"Clerk: How ____ £75 for the desk?",ans:["about"],hint:"… thì sao?",e:"How about £75? (đề nghị giá khác)"},
   {t:"type",id:"8g",q:"Customer: OK, I'll ____ it. Can I have a bag, please?",ans:["take"],hint:"lấy, mua",e:"I'll take it. = Tôi lấy cái này."},
   {t:"type",id:"8h",q:"Clerk: Sure. Here you ____.",ans:["are"],hint:"đây ạ",e:"Here you are. = Của bạn đây."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"9A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"9B · British vs American English",d:"Both are correct. Be careful with “first floor”!",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"9C · Listen for prices",d:"Tap 🔊 and write the price you hear (use digits, e.g. 25).",noPrompt:true,items:[
   {t:"type",id:"9c1",say:"It's fifteen pounds.",q:"",ans:["15","£15"],e:"It's fifteen pounds = £15."},
   {t:"type",id:"9c2",say:"They're thirty dollars.",q:"",ans:["30","$30"],e:"They're thirty dollars = $30."},
   {t:"type",id:"9c3",say:"It's twelve pounds fifty.",q:"",ans:["12.50","£12.50","12.5","12,50"],e:"twelve pounds fifty = £12.50."},
   {t:"type",id:"9c4",say:"The lamp is sixty-five euros.",q:"",ans:["65","€65"],e:"sixty-five euros = €65."},
   {t:"type",id:"9c5",say:"That's one hundred and fifty thousand dong.",q:"",ans:["150000","150,000","150.000","150 000"],e:"one hundred and fifty thousand = 150.000."},
   {t:"type",id:"9c6",say:"They're eight pounds ninety-nine.",q:"",ans:["8.99","£8.99","8,99"],e:"eight pounds ninety-nine = £8.99."}
  ]},
  {sub:"9D · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"9d1",q:"You want to know the price of a lamp in a shop.",qvi:"Bạn muốn biết giá một cái đèn trong cửa hàng.",o:["Excuse me, how much is this lamp?","Excuse me, how many is this lamp?","How much this lamp?"],a:0,e:"Excuse me, how much is…? = hỏi giá lịch sự."},
   {t:"mcq",id:"9d2",q:"The desk is too expensive for you.",qvi:"Cái bàn quá đắt với bạn.",o:["That's a bit expensive. Can you make it cheaper?","Too expensive!","I don't want your desk."],a:0,e:"That's a bit expensive. Can you make it cheaper? = lịch sự, nhẹ nhàng."},
   {t:"mcq",id:"9d3",q:"You want to know if there is a dishwasher in the flat you want to rent.",qvi:"Bạn muốn biết căn hộ định thuê có máy rửa bát không.",o:["Is there a dishwasher in the kitchen?","Are there a dishwasher in the kitchen?","Has the kitchen a dishwasher there?"],a:0,e:"Is there + a + N số ít…?"},
   {t:"mcq",id:"9d4",q:"You are happy with the price and want to buy it.",qvi:"Bạn hài lòng với giá và muốn mua.",o:["OK, I'll take it. Can I have a bag, please?","OK, I take no.","Give me bag."],a:0,e:"I'll take it. = Tôi lấy cái này."}
  ]}
 ]},

 {id:"p10",c:"lemon",n:"10",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"10A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"10a1",s:"There is two chairs in the kitchen.",bad:1,fix:"There are two chairs in the kitchen.",e:"two chairs (số nhiều) → There are."},
   {t:"err",id:"10a2",s:"There are a sofa in the living room.",bad:1,fix:"There is a sofa in the living room.",e:"a sofa (số ít) → There is."},
   {t:"err",id:"10a3",s:"How much is your lamps?",bad:2,fix:"How much are your lamps?",e:"lamps (số nhiều) → How much are…?"},
   {t:"err",id:"10a4",s:"The kitchen have a new fridge.",bad:2,fix:"The kitchen has a new fridge.",e:"The kitchen (S, số ít) → has."},
   {t:"err",id:"10a5",s:"There aren't some lamps in the bedroom.",bad:2,fix:"There aren't any lamps in the bedroom.",e:"Câu phủ định dùng any, không dùng some."}
  ]},
  {sub:"10B · Confusing words",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"10b1",q:"How ___ chairs are there in the kitchen?",o:["much","many"],a:1,compact:true,e:"chairs đếm được → How many…?"},
   {t:"mcq",id:"10b2",q:"How ___ is the fridge?",o:["much","many"],a:0,compact:true,e:"Hỏi giá tiền → How much…?"},
   {t:"mcq",id:"10b3",q:"In “My flat is on the tenth floor”, floor means…",o:["sàn nhà","tầng","phòng"],a:1,compact:true,e:"floor = sàn nhà hoặc tầng (của tòa nhà)."},
   {t:"mcq",id:"10b4",q:"The room is too ___ for six people. There is no space.",o:["spacious","cramped","large"],a:1,compact:true,e:"cramped = chật chội."}
  ]},
  {sub:"10C · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"10c1",who:"Friend",line:"What's your new apartment like?",q:"",o:["It's small but cosy, and there's a nice balcony.","Yes, it is.","It's like an apartment."],a:0,e:"What's … like? = … như thế nào? → mô tả, không trả lời Yes/No."},
   {t:"mcq",id:"10c2",who:"Clerk",line:"It's £25.",q:"",o:["That's a bit expensive. Can I have a discount?","Why 25?","No money."],a:0,e:"Nói lịch sự khi thấy giá cao."},
   {t:"mcq",id:"10c3",who:"Guest",line:"Excuse me, is there a bathroom near here?",q:"",o:["Yes, there is. It's next to the kitchen.","Yes, it is.","There is a bathroom."],a:0,e:"Is there…? → Yes, there is. + thông tin thêm."}
  ]},
  {sub:"10D · Writing",d:"Write 50–70 words: Describe your home.\nWhere do you live?\nHow many rooms are there?\nWhat furniture is there?\nWhich room is your favorite and why?\nUse There is / There are and at least THREE words from the lesson.",items:[
   {t:"free",id:"10d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Where you live, house or apartment - Bạn sống ở đâu, nhà hay căn hộ","Number of rooms (There are …) - Số phòng","Furniture (There is / There isn't) - Đồ đạc","Favorite room and why - Phòng yêu thích và lý do"],model:"I live in a small apartment in Ho Chi Minh City with my family. There are four rooms: a living room, a kitchen, a bathroom and two bedrooms. There is a sofa and a TV in the living room. There isn't a garden, but there is a small balcony. My favorite room is my bedroom because it's quiet and cosy. There is a bed, a desk and a lamp in it."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["8"] = { id:"8", title:"Lesson 8: My home", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|living room": "lessons/8/tts/d80efe29baf1.m.mp3",
"0|we watch tv in the living room.": "lessons/8/tts/3b1c81ff5d41.m.mp3",
"0|bedroom": "lessons/8/tts/d4187157f931.m.mp3",
"0|there is a big bed in my bedroom.": "lessons/8/tts/682c9b84a7a2.m.mp3",
"0|bathroom": "lessons/8/tts/3f3594952039.m.mp3",
"0|there is a shower in the bathroom.": "lessons/8/tts/c262fb3ad3ea.m.mp3",
"0|kitchen": "lessons/8/tts/9e46e4dc9ffd.m.mp3",
"0|my mum is cooking in the kitchen.": "lessons/8/tts/d5cd2bfd7341.m.mp3",
"0|dining room": "lessons/8/tts/ef369f3c8f36.m.mp3",
"0|we have dinner in the dining room.": "lessons/8/tts/f90ff9922b8c.m.mp3",
"0|garage": "lessons/8/tts/6ef60c0645b8.m.mp3",
"0|there is a car in the garage.": "lessons/8/tts/d14fea0f93d5.m.mp3",
"0|garden": "lessons/8/tts/027b490a0044.m.mp3",
"0|there are many flowers in the garden.": "lessons/8/tts/f5d7dd0625f0.m.mp3",
"0|balcony": "lessons/8/tts/9653df537179.m.mp3",
"0|i drink coffee on the balcony.": "lessons/8/tts/e902b3495c2b.m.mp3",
"0|large. spacious.": "lessons/8/tts/ea11763a9672.m.mp3",
"0|the living room is large and spacious.": "lessons/8/tts/f9f49d752b1f.m.mp3",
"0|cramped": "lessons/8/tts/7fa61ef90f54.m.mp3",
"0|my bedroom is small and cramped.": "lessons/8/tts/7f5298739278.m.mp3",
"0|floor": "lessons/8/tts/aa347dab5a49.m.mp3",
"0|the floor is cold in winter.": "lessons/8/tts/50e23449717d.m.mp3",
"0|desk": "lessons/8/tts/1aeaf530421a.m.mp3",
"0|there is a laptop on the desk.": "lessons/8/tts/ece53037c505.m.mp3",
"0|wardrobe": "lessons/8/tts/59791904a66c.m.mp3",
"0|my clothes are in the wardrobe.": "lessons/8/tts/c621d7404dbc.m.mp3",
"0|lamp": "lessons/8/tts/8f82ff3a1cfe.m.mp3",
"0|there is a lamp next to my bed.": "lessons/8/tts/f18619d6dd85.m.mp3",
"0|fridge": "lessons/8/tts/b949e67bf258.m.mp3",
"0|there is some milk in the fridge.": "lessons/8/tts/3fee0fae125d.m.mp3",
"0|stove": "lessons/8/tts/edd311a1e9aa.m.mp3",
"0|there is a new stove in the kitchen.": "lessons/8/tts/ffdfce4ceed5.m.mp3",
"0|curtain": "lessons/8/tts/481e058f5319.m.mp3",
"0|the curtains in my bedroom are blue.": "lessons/8/tts/fd80a80e36a1.m.mp3",
"0|air conditioner": "lessons/8/tts/9d6f313f2092.m.mp3",
"0|please turn on the air conditioner.": "lessons/8/tts/241359445143.m.mp3",
"0|washing machine": "lessons/8/tts/305a724e5456.m.mp3",
"0|the washing machine is in the bathroom.": "lessons/8/tts/4fa7421ed1b3.m.mp3",
"0|dishwasher": "lessons/8/tts/373382bc4a6d.m.mp3",
"0|we have a dishwasher in our kitchen.": "lessons/8/tts/4cc183fca3dc.m.mp3",
"0|there is a sofa in the living room.": "lessons/8/tts/00c4c5d030a3.m.mp3",
"0|there is a tv in my bedroom.": "lessons/8/tts/62fa12e3075b.m.mp3",
"0|there isn't a garden.": "lessons/8/tts/91d639f4047a.m.mp3",
"0|there are two chairs in the kitchen.": "lessons/8/tts/842ca9b0d61e.m.mp3",
"0|there are many books on the desk.": "lessons/8/tts/6c2a3909be31.m.mp3",
"0|there aren't any lamps.": "lessons/8/tts/7145990cef36.m.mp3",
"0|is there a fridge in the kitchen?": "lessons/8/tts/f9d978309cf9.m.mp3",
"0|no, there isn't.": "lessons/8/tts/6a3ec71077a6.m.mp3",
"0|are there any chairs in the living room?": "lessons/8/tts/da88cf456482.m.mp3",
"0|yes, there are.": "lessons/8/tts/1935db9c6e17.m.mp3",
"0|the kitchen has a grey fridge.": "lessons/8/tts/1dfcd81bd1fd.m.mp3",
"0|there is a grey fridge in the kitchen.": "lessons/8/tts/e1d8de77297b.m.mp3",
"0|how much is it? – it's + price": "lessons/8/tts/6eba3180dde0.m.mp3",
"0|how much is your cupboard? – it's 1.150.000 vnd.": "lessons/8/tts/89ce6a404cfc.m.mp3",
"0|how much are they? – they're + price": "lessons/8/tts/59593c527139.m.mp3",
"0|how much are your lamps? – they're 100 dollars.": "lessons/8/tts/ea3b96d5c05b.m.mp3",
"0|excuse me, how much is the lamp?": "lessons/8/tts/99b6f1fa5bb9.m.mp3",
"1|it's £25.": "lessons/8/tts/ea34e3003b26.f.mp3",
"0|can you make it cheaper?": "lessons/8/tts/f5e1ff941a44.m.mp3",
"1|how about £20?": "lessons/8/tts/e6f00b4ccfea.f.mp3",
"0|ok, i'll take it. can i have a bag, please?": "lessons/8/tts/d6f8f98fdf77.m.mp3",
"1|sure. here you are.": "lessons/8/tts/173bae0bddc6.f.mp3",
"0|thank you.": "lessons/8/tts/5b8eb9e4872c.m.mp3",
"1|you're welcome.": "lessons/8/tts/e39d1a1a6597.f.mp3",
"0|there is a large garden behind the house.": "lessons/8/tts/ae3611bb3ffb.m.mp3",
"0|there are two lamps on the desk.": "lessons/8/tts/8125c5cb171e.m.mp3",
"0|my brother's bedroom is very cramped.": "lessons/8/tts/8cb2ae04bbcb.m.mp3",
"0|there is a bag and a phone on the desk.": "lessons/8/tts/5f50133be4e2.m.mp3",
"0|there is a sofa in the living room. there isn't a garden.": "lessons/8/tts/cda904de4fa1.m.mp3",
"0|there are two chairs in the kitchen. there aren't any lamps.": "lessons/8/tts/aacbf7359ab1.m.mp3",
"0|is there a fridge in the kitchen? – no, there isn't.": "lessons/8/tts/4d872eb2008d.m.mp3",
"0|are there any chairs in the living room? – yes, there are.": "lessons/8/tts/94d7c4f38993.m.mp3",
"0|the kitchen has a grey fridge. = there is a grey fridge in the kitchen.": "lessons/8/tts/7c09d004110b.m.mp3",
"0|there is a sofa in the living room. there are two chairs next to the sofa. there is a lamp behind the sofa. there is a big window on the wall.": "lessons/8/tts/12b761ea9fe2.m.mp3",
"0|€12.3 → twelve euros three · £21.7 → twenty-one pounds seven": "lessons/8/tts/d0c5d77a0d45.m.mp3",
"0|£55.50 → fifty-five pounds fifty": "lessons/8/tts/805cfa6439e7.m.mp3",
"0|1.255.000đ → one million two hundred and fifty-five thousand dongs": "lessons/8/tts/96f804aacf89.m.mp3",
"0|hall": "lessons/8/tts/cc8cd4e3b2ba.m.mp3",
"0|do you live in a house or an apartment?": "lessons/8/tts/2a2f5cbb3b89.m.mp3",
"0|i live in an apartment. it's on the sixth floor.": "lessons/8/tts/f7d626f32c35.m.mp3",
"0|i live in a house with my family. it has a small garden.": "lessons/8/tts/3898e081e680.m.mp3",
"0|how many rooms are there in your home?": "lessons/8/tts/a3494851bb38.m.mp3",
"0|there are five rooms in my home: a living room, a kitchen, two bedrooms and a bathroom.": "lessons/8/tts/096333be47fb.m.mp3",
"0|there are four rooms. there isn't a dining room.": "lessons/8/tts/19f2f83a7327.m.mp3",
"0|what is your favorite room?": "lessons/8/tts/7f40735b837e.m.mp3",
"0|my favorite room is my bedroom because it's quiet and cosy.": "lessons/8/tts/951c7b9a6161.m.mp3",
"0|my favorite room is the kitchen. i love cooking for my family.": "lessons/8/tts/3d296a46a822.m.mp3",
"0|is your home large or small?": "lessons/8/tts/9c7b1a8a13c8.m.mp3",
"0|it's quite small, but it isn't cramped. there is a lot of light.": "lessons/8/tts/65d11a8056df.m.mp3",
"0|it's large and spacious. there is a big living room and a garden.": "lessons/8/tts/8e9b2819964f.m.mp3",
"0|what is there in your kitchen?": "lessons/8/tts/02c74ba6a2e8.m.mp3",
"0|there is a fridge, a stove and a small table. there isn't a dishwasher.": "lessons/8/tts/174254b15edd.m.mp3",
"0|there is a new stove and a big fridge. there are two windows, too.": "lessons/8/tts/e5121851b0e5.m.mp3",
"0|there is a sofa in the living room. there is an armchair next to the sofa. there are two cushions on the sofa. there is a big window and a lamp. there are some plants near the window.": "lessons/8/tts/bb8ca19d4e22.m.mp3",
"0|there is a table with two chairs. there is a lamp on the cabinet. there are two big plants. there is a picture on the wall.": "lessons/8/tts/8e4b8230ba47.m.mp3",
"0|in my bedroom there is a bed, a desk and a wardrobe. there aren't any curtains, but there is a big window. there isn't a tv.": "lessons/8/tts/0acee7facc29.m.mp3",
"0|hello. how much is this lamp, please?": "lessons/8/tts/51bcaccfa1c6.m.mp3",
"0|hmm, that's a bit expensive. can you make it cheaper?": "lessons/8/tts/a7a4edf72b69.m.mp3",
"0|can i have a discount, please?": "lessons/8/tts/ef1478db468e.m.mp3",
"0|they're thirty pounds.": "lessons/8/tts/abcf0c753303.m.mp3",
"0|they're £30.": "lessons/8/tts/d1dc1892ec03.m.mp3",
"0|sure. how about £25?": "lessons/8/tts/01489a105e14.m.mp3",
"0|sure. here you are.": "lessons/8/tts/d79d9c0e2ea0.m.mp3",
"0|of course. here you are.": "lessons/8/tts/a6a7bc80b576.m.mp3",
"0|you're welcome.": "lessons/8/tts/6640a30187fb.m.mp3",
"0|there is a big sofa in my living room.": "lessons/8/tts/a271d9f9fa82.m.mp3",
"0|my living room has a big sofa.": "lessons/8/tts/8d2e658a7786.m.mp3",
"0|there are two beds in the bedroom.": "lessons/8/tts/0022ec9ec278.m.mp3",
"0|there isn't a dishwasher in the kitchen.": "lessons/8/tts/4f730d0be874.m.mp3",
"0|the kitchen doesn't have a dishwasher.": "lessons/8/tts/77199745e8dd.m.mp3",
"0|how much is this fridge?": "lessons/8/tts/b5767cdb2b35.m.mp3",
"0|these lamps are twenty pounds.": "lessons/8/tts/fb1a87ac8f21.m.mp3",
"0|they're twenty pounds.": "lessons/8/tts/9b4146dddf33.m.mp3",
"0|what's your home like?": "lessons/8/tts/473d43c5aaca.m.mp3",
"0|it's small but cosy.": "lessons/8/tts/b9c4e301af0f.m.mp3",
"0|there is a balcony with a nice view.": "lessons/8/tts/d44db7ed1efa.m.mp3",
"0|it's too cramped for four people.": "lessons/8/tts/6a2862e38056.m.mp3",
"0|is there an air conditioner in the bedroom?": "lessons/8/tts/aaf9797aeea9.m.mp3",
"0|excuse me, how much is this lamp?": "lessons/8/tts/b7769046d832.m.mp3",
"0|it's twenty-five pounds.": "lessons/8/tts/65a758960d73.m.mp3",
"0|how much are these curtains?": "lessons/8/tts/ec295693a0e4.m.mp3",
"0|that's a bit expensive. can you make it cheaper?": "lessons/8/tts/1d707f86558f.m.mp3",
"0|it's fifteen pounds.": "lessons/8/tts/813a6e7eca4d.m.mp3",
"0|they're thirty dollars.": "lessons/8/tts/e4fbf3b3e880.m.mp3",
"0|it's twelve pounds fifty.": "lessons/8/tts/7f4144b8628f.m.mp3",
"0|the lamp is sixty-five euros.": "lessons/8/tts/278d85362861.m.mp3",
"0|that's one hundred and fifty thousand dong.": "lessons/8/tts/1f050a3b4dbd.m.mp3",
"0|they're eight pounds ninety-nine.": "lessons/8/tts/83f9cc8a8a3c.m.mp3",
"0|how much are your lamps?": "lessons/8/tts/605780cf5af4.m.mp3",
"0|the kitchen has a new fridge.": "lessons/8/tts/04a183b0b77b.m.mp3",
"0|there aren't any lamps in the bedroom.": "lessons/8/tts/c04d7a8fd590.m.mp3",
"0|i live in a small apartment in ho chi minh city with my family. there are four rooms: a living room, a kitchen, a bathroom and two bedrooms. there is a sofa and a tv in the living room. there isn't a garden, but there is a small balcony. my favorite room is my bedroom because it's quiet and cosy. there is a bed, a desk and a lamp in it.": "lessons/8/tts/3dfa30f8bd5e.m.mp3"
});
/* TTS-CLIPS-END */
