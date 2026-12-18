/* ====== DỮ LIỆU BÀI 12 · FOOD & DRINK (Đồ ăn và thức uống) ======
   Slide: món ăn thông dụng, đồ uống, Let's talk (sở thích ăn uống), Useful phrases, Let's order food and drink.
   Cô Hồng cung cấp thêm: ảnh thực phẩm (bảng 24 ảnh), PDF "Eating out" (British Council) + file nghe A2_eating_out.mp3.
   Bài nghe thật = audio/eating_out.mp3 (phần 3); thực đơn The Boat Restaurant = img/menu.jpg (phần 4).
   THEME riêng bài 12: bảng màu Guava (#87A93D, #C6D97A, #F16D7A, #F7A1B3, #F9E3C7), nền hero #FFA5A5.
   Chỉ áp dụng khi mở bài 12 (không ảnh hưởng bài khác). */
(function(){

/* ---------- Theme riêng của bài 12 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=12(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-12")) return;
  const css = `
:root{
  --pink:#fdd9de;--pink2:#F16D7A;--pinkd:#9c2336;
  --peach:#F9E3C7;--peach2:#e8a76a;--peachd:#7a4710;
  --lemon:#eef4c9;--lemon2:#C6D97A;--lemond:#4a5f0e;
  --mint:#dfeab9;--mint2:#87A93D;--mintd:#384f0c;
  --sky:#fbd6e0;--sky2:#F7A1B3;--skyd:#8f2a47;
  --lav:#f3dfe6;--lav2:#d98aa0;--lavd:#7a2a45;
  --line:#f3e1d2;
}
body{background-color:#fff7f0;
  background-image:linear-gradient(rgba(241,109,122,.05) 50%,transparent 50%),linear-gradient(90deg,rgba(241,109,122,.05) 50%,transparent 50%);
  background-size:44px 44px;background-attachment:fixed}
.hero{position:relative;overflow:hidden;padding:30px 22px 28px;border-radius:26px;border:3px solid #FFA5A5;
  background:#FFEAEA;
  box-shadow:0 8px 22px rgba(200,80,90,.3)}
.hero h1{color:#6b1428;font-family:"Segoe UI","Trebuchet MS",Arial,sans-serif;font-weight:800;letter-spacing:.2px}
.hero p,.hero .note{color:#6b1428;font-weight:600}
.hero-logo{background:none;border-radius:0;padding:0;box-shadow:none;height:88px;filter:none}
.hero input[type=text]{border-color:#F7A1B3;background:#fffdf9}
.bar .fill,.hwbar .fill{background:linear-gradient(90deg,#87A93D,#F7A1B3,#F16D7A)}
.hwbar{border:2px solid #f7c9cf;border-radius:18px}
.tabs button.on{background:#d9485a;border-color:#d9485a}
.part{border-radius:26px;border-width:3px;box-shadow:0 6px 20px rgba(160,60,80,.12)}
.phead{border-bottom:4px dotted rgba(255,255,255,.85);padding:16px 20px}
.phead h2{font-family:"Segoe UI","Trebuchet MS",Arial,sans-serif;font-weight:800;font-size:21px}
.phead .tag{border:2px solid var(--c2)}
.sub{border-radius:16px;border-left:8px solid var(--c2);background:color-mix(in srgb,var(--c) 40%,#fff)}
.sub h3{font-size:18px}
.opt{border-radius:999px;min-height:36px;padding:5px 14px;font-size:15.5px}
.opt:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 3px 8px rgba(160,60,80,.15)}
.q{border-bottom-style:dotted}
.qimg{width:100%;max-width:210px;height:150px;object-fit:contain;background:#fff;border:3px solid var(--c);border-radius:20px;padding:4px}
.face img{object-fit:contain;background:#fff;padding:6px;height:140px}
.card .face{border:3px solid var(--line);border-radius:20px}
.back{background:linear-gradient(150deg,#fff2dc,#fbd3da)}
.mpic img{object-fit:contain;background:#fff}
.chip{background:var(--lemon);border-color:#C6D97A}
.chip.letter{background:var(--pink);border-color:#F7A1B3}
.btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}
#p4 .scroll{overflow:visible}
#p4 table.uk{border-collapse:separate;border-spacing:0 14px;font-size:19px;line-height:1.75;background:none}
#p4 table.uk thead{display:none}
#p4 table.uk tr{box-shadow:0 4px 14px rgba(160,60,80,.18)}
#p4 table.uk td{background:#fffdf8;padding:16px 20px;border:none}
#p4 table.uk td:first-child{width:96px;text-align:center;font-weight:800;font-size:22px;color:#fff;background:linear-gradient(160deg,#F16D7A,#d9485a);border-radius:18px 0 0 18px}
#p4 table.uk td:last-child{border-radius:0 18px 18px 0;border:3px solid #F7A1B3;border-left:none;color:#3b2a2a}
@media (max-width:600px){.hero-logo{height:60px}.hero{padding:26px 14px 24px}}
`;
  const st = document.createElement("style"); st.id = "theme-12"; st.textContent = css;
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
 {w:"Pork",ipa:"/pɔːk/",vi:"thịt heo",ex:"I don't eat pork, but I like beef.",img:"Pork"},
 {w:"Beef",ipa:"/biːf/",vi:"thịt bò",ex:"Beef noodles are my favorite.",img:"Beef"},
 {w:"Fried chicken",ipa:"/fraɪd ˈtʃɪk.ɪn/",vi:"gà rán",ex:"We had fried chicken for dinner.",img:"Fried_chicken"},
 {w:"Grilled fish",ipa:"/ɡrɪld fɪʃ/",vi:"cá nướng",ex:"We had grilled fish with rice.",img:"Grilled_fish"},
 {w:"Noodles",ipa:"/ˈnuː.dəlz/",vi:"mì, bún, phở",ex:"I often make noodles on weekends.",img:"Noodles"},
 {w:"Pizza",ipa:"/ˈpiːt.sə/",vi:"bánh pizza",ex:"We often order pizza on Friday nights.",img:"Pizza"},
 {w:"Vegetables",ipa:"/ˈvedʒ.tə.bəlz/",vi:"rau củ",ex:"You should eat more vegetables.",img:"Vegetables"},
 {w:"Congee",ipa:"/ˈkɒn.dʒiː/",vi:"cháo",ex:"My mom makes congee when I'm sick.",img:"Congee"},
 {w:"Fruit juice",ipa:"/ˈfruːt dʒuːs/",vi:"nước ép trái cây",ex:"I usually drink fruit juice for breakfast.",img:"Fruit_juice"},
 {w:"Smoothie",ipa:"/ˈsmuː.ði/",vi:"sinh tố",ex:"I'd like a strawberry smoothie, please.",img:"Smoothie"},
 {w:"Wine",ipa:"/waɪn/",vi:"rượu vang",ex:"They drank a bottle of red wine.",img:"Wine"},
 {w:"Beer",ipa:"/bɪə/",vi:"bia",ex:"He ordered a cold beer.",img:"Beer"},
 {w:"Milk tea",ipa:"/ˈmɪlk tiː/",vi:"trà sữa",ex:"Milk tea with pearls is very popular.",img:"Milk_tea"},
 {w:"Iced coffee",ipa:"/ˌaɪst ˈkɒf.i/",vi:"cà phê đá",ex:"I can't start my day without iced coffee.",img:"Iced_coffee"},
 {w:"Hot tea",ipa:"/ˌhɒt ˈtiː/",vi:"trà nóng",ex:"A cup of hot tea is great on a cold day.",img:"Hot_tea"},
 {w:"Lemonade",ipa:"/ˌlem.əˈneɪd/",vi:"nước chanh",ex:"Cold lemonade is perfect in summer.",img:"Lemonade"},
 {w:"Roast chicken",ipa:"/rəʊst ˈtʃɪk.ɪn/",vi:"gà quay",ex:"Roast chicken is my mom's special dish.",img:"Roast_chicken"},
 {w:"Sausages",ipa:"/ˈsɒs.ɪ.dʒɪz/",vi:"xúc xích",ex:"The kids ate sausages for breakfast.",img:"Sausages"},
 {w:"Chips",ipa:"/tʃɪps/",vi:"khoai tây chiên (Anh-Mỹ: fries)",ex:"Can I have fish and chips, please?",img:"Chips"},
 {w:"Cheeseburger",ipa:"/ˈtʃiːzˌbɜː.ɡər/",vi:"bánh mì kẹp thịt phô mai",ex:"I'd like a cheeseburger, please.",img:"Cheeseburger"},
 {w:"Pasta",ipa:"/ˈpæs.tə/",vi:"mì Ý",ex:"I'll have the vegetable pasta, please.",img:"Pasta"},
 {w:"Omelette",ipa:"/ˈɒm.lət/",vi:"trứng chiên (cuộn)",ex:"She made a cheese omelette for breakfast.",img:"Omelette"},
 {w:"Tomato soup",ipa:"/təˈmɑː.təʊ suːp/",vi:"súp cà chua",ex:"The tomato soup is hot, be careful!",img:"Tomato_soup"},
 {w:"Fruit salad",ipa:"/fruːt ˈsæl.əd/",vi:"trái cây trộn",ex:"Fruit salad and ice cream, please.",img:"Fruit_salad"},
 {w:"Ice cream",ipa:"/ˌaɪs ˈkriːm/",vi:"kem",ex:"Kids always want ice cream after dinner.",img:"Ice_cream"},
 {w:"Cheese and biscuits",ipa:"/tʃiːz ən ˈbɪs.kɪts/",vi:"phô mai và bánh quy",ex:"We had cheese and biscuits for dessert.",img:"Cheese_biscuits"}
];

const PHRASES = [
 ["","How can I help you?","Tôi có thể giúp gì cho bạn?"],
 ["","What would you like to drink?","Bạn muốn uống gì?"],
 ["","Would you like a sandwich?","Bạn muốn một cái bánh mì kẹp không?"],
 ["","Anything else?","Còn gì nữa không ạ?"],
 ["","Can I have a Coke, please?","Cho tôi một lon Coca, làm ơn."],
 ["","I'd like a cheeseburger, please.","Tôi muốn một cái bánh mì kẹp thịt phô mai."],
 ["","How much is it?","Cái này bao nhiêu tiền?"],
 ["","It's twenty dollars.","Hai mươi đô."],
 ["","Here you are.","Của bạn đây."],
 ["","Here's your change.","Đây là tiền thối của bạn."],
 ["","Keep the change.","Không cần thối đâu."],
 ["","Thank you. / Thanks.","Cảm ơn."],
 ["","A table for two, please.","Cho tôi một bàn hai người."],
 ["","Are you ready to order?","Bạn đã sẵn sàng gọi món chưa?"],
 ["","I'll have the grilled fish, please.","Tôi sẽ ăn món cá nướng."],
 ["","Can we have the bill, please?","Cho chúng tôi tính tiền."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Food and drink · Thức ăn và đồ uống",words:VOCAB.map(v=>v.w)},
 {type:"grammar",c:"lemon",title:"Let's talk · Talking about food",items:[
   {rule:"What's your favorite food / drink?",ex:["I really like … / I'm a big fan of …","My favorite is … / I usually go for …"]},
   {rule:"What do you usually have for breakfast?",ex:["I usually have … / I normally have …"]},
   {rule:"What do you often cook on weekends? Why?",ex:["I often make … / I like making … because it's quick and easy to make."]},
   {rule:"Do you prefer eating out or eating at home?",ex:["I prefer eating at home. / I like eating out with my friends.","It depends. / Both, actually."]}
 ]},
 {type:"dialogs",c:"mint",title:"Let's order food and drink",groups:[
   {title:"At a restaurant",lines:[["Server","Hello. Can I help you?"],["Customer","Yes, please. Can I have a Three Kings burger? How much is the burger?"],["Server","It's £7.99."],["Customer","Okay. And one chicken salad, please. How much is the salad?"],["Server","It's £5.99. Would you like a drink?"],["Customer","Yes, an orange juice, please. How much is the orange juice?"],["Server","It's £2.80. Anything else?"],["Customer","No, that's all. Thank you."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Ordering food and drink",phrases:PHRASES},
 {type:"grammar",c:"sky",title:"Listening · Eating out (British Council)",audio:{label:"Eating out",src:"audio/eating_out.mp3"},items:[
   {rule:"Customer: A table for two, please. · Waiter: Of course. Over here, please. Here's the menu. · Waiter: Are you ready to order? · Customer: Yes, we are. · Waiter: What would you like for your starter? · Customer 1: I'd like French onion soup, please. · Customer 2: And I'll have a tomato salad, please. · Waiter: And for your main course? · Customer 1: I'd like the Thai chicken and rice, please. · Customer 2: Me too. · Waiter: What would you like to drink? · Customer 1: I'll have a fresh orange juice. · Customer 2: I'd like some mineral water, please.",ex:["Dùng mẫu: What would you like…? – I'd like… / I'll have…"]}
 ]}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Food and Drink",tvi:"Từ vựng: Đồ ăn và thức uống",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",flash:true},
  {sub:"1B · Look and choose",d:"Choose the correct word for each picture.",items:[
   {t:"mcq",id:"1b1",img:"Noodles",q:"What are these?",o:["Noodles","Congee","Pasta","Chips"],a:0,compact:true,e:"Noodles = mì, bún, phở."},
   {t:"mcq",id:"1b2",img:"Smoothie",q:"What's this?",o:["Fruit juice","Smoothie","Lemonade","Milk tea"],a:1,compact:true,e:"Smoothie = sinh tố."},
   {t:"mcq",id:"1b3",img:"Beer",q:"What is this?",o:["Wine","Beer","Lemonade","Hot tea"],a:1,compact:true,e:"Beer = bia."},
   {t:"mcq",id:"1b4",img:"Sausages",q:"What are these?",o:["Chips","Sausages","Noodles","Omelette"],a:1,compact:true,e:"Sausages = xúc xích."},
   {t:"mcq",id:"1b5",img:"Omelette",q:"What's this?",o:["Pizza","Pasta","Omelette","Congee"],a:2,compact:true,e:"Omelette = trứng chiên cuộn."},
   {t:"mcq",id:"1b6",img:"Ice_cream",q:"What's this?",o:["Tomato soup","Fruit salad","Smoothie","Ice cream"],a:3,compact:true,e:"Ice cream = kem."},
   {t:"mcq",id:"1b7",img:"Grilled_fish",q:"What's this?",o:["Roast chicken","Grilled fish","Pork","Cheeseburger"],a:1,compact:true,e:"Grilled fish = cá nướng."},
   {t:"mcq",id:"1b8",img:"Congee",q:"What's this?",o:["Tomato soup","Congee","Noodles","Pasta"],a:1,compact:true,e:"Congee = cháo."}
  ]},
  {sub:"1C · Match",d:"Tap a picture on the left, then tap the correct word on the right.",items:[
   {t:"match",id:"1c",pairs:["Pizza","Noodles","Smoothie","Lemonade","Cheeseburger","Fried chicken"]}
  ]},
  {sub:"1D · Spelling",noPrompt:true,d:"Tap the letters in the correct order. Look at the picture for help.",items:[
   {t:"scramble",id:"1d1",word:"noodles",img:"Noodles"},
   {t:"scramble",id:"1d2",word:"lemonade",img:"Lemonade"},
   {t:"scramble",id:"1d3",word:"sausages",img:"Sausages"},
   {t:"scramble",id:"1d4",word:"omelette",img:"Omelette"},
   {t:"scramble",id:"1d5",word:"smoothie",img:"Smoothie"},
   {t:"scramble",id:"1d6",word:"vegetables",img:"Vegetables"}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,d:"Tap 🔊 and write the word you hear.",items:[
   {t:"type",id:"1e1",say:"pasta",q:"",ans:["pasta"],e:"Pasta = mì Ý."},
   {t:"type",id:"1e2",say:"cheeseburger",q:"",ans:["cheeseburger","cheese burger"],e:"Cheeseburger = bánh mì kẹp thịt phô mai."},
   {t:"type",id:"1e3",say:"tomato soup",q:"",ans:["tomato soup"],e:"Tomato soup = súp cà chua."},
   {t:"type",id:"1e4",say:"beer",q:"",ans:["beer"],e:"Beer = bia."},
   {t:"type",id:"1e5",say:"vegetables",q:"",ans:["vegetables"],e:"Vegetables = rau củ."},
   {t:"type",id:"1e6",say:"wine",q:"",ans:["wine"],e:"Wine = rượu vang."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"Can I have a cheeseburger and a large Coke, please?",q:"“Can I have a cheeseburger and a large Coke, please?”",o:["Cho tôi một bánh mì kẹp thịt phô mai và một ly Coca lớn.","Tôi có một bánh mì kẹp thịt và một ly Coca nhỏ.","Bạn muốn một bánh mì kẹp thịt và một ly Coca lớn không?"],a:0,e:"Can I have …, please? = Cho tôi … ."},
   {t:"mcq",id:"1f2",say:"How much is the grilled fish and potatoes?",q:"“How much is the grilled fish and potatoes?”",o:["Món cá nướng với khoai tây giá bao nhiêu?","Món cá nướng với khoai tây có ngon không?","Tôi muốn ăn cá nướng với khoai tây."],a:0,e:"How much is …? = … giá bao nhiêu?"},
   {t:"mcq",id:"1f3",say:"Keep the change. Thanks a lot!",q:"“Keep the change. Thanks a lot!”",o:["Bạn thối tiền thiếu rồi!","Không cần thối đâu. Cảm ơn nhiều!","Đây là tiền thối của bạn."],a:1,e:"Keep the change = không cần thối lại."},
   {t:"type",id:"1f4",q:"Cho tôi một ly nước cam, làm ơn.",ans:alt("{Can|Could} I have {an|a glass of} orange juice, please","I'd like {an|a glass of} orange juice, please","I would like {an|a glass of} orange juice, please","I'll have {an|a glass of} orange juice, please","An orange juice, please"),hint:"Can I have … , please?",e:"Can I have an orange juice, please?"},
   {t:"type",id:"1f5",q:"Bạn muốn uống gì?",ans:alt("What would you like to drink","What would you like for your drink","What do you want to drink","What would you like to have to drink","What would you like for a drink"),hint:"What would you … ?",e:"What would you like to drink?"},
   {t:"type",id:"1f6",q:"Món salad giá bao nhiêu?",ans:alt("How much is the salad","How much is this salad","How much is that salad","How much is a salad","How much does the salad cost","How much is the salad, please"),hint:"How much … ?",e:"How much is the salad?"},
   {t:"type",id:"1f7",q:"Tôi thích ăn ở nhà hơn.",ans:alt("I prefer {eating|to eat} at home","I prefer {eating|to eat} {food |}at home","I like {eating|to eat} at home more","I like {eating|to eat} at home better","I'd rather eat at home"),hint:"prefer + V-ing",e:"I prefer eating at home."},
   {t:"mcq",id:"1f8",say:"Yesterday I ate noodles and drank milk tea at a café near my apartment.",q:"“Yesterday I ate noodles and drank milk tea at a café near my apartment.”",o:["Hôm qua tôi ăn mì và uống trà sữa ở một quán cà phê gần căn hộ.","Ngày mai tôi sẽ ăn mì và uống trà sữa ở nhà.","Hôm qua tôi nấu mì ở căn hộ và uống cà phê."],a:0,e:"café – Bài 24; apartment – Bài 23; ate / drank – Bài 26–27."},
   {t:"mcq",id:"1f9",say:"He was too lazy to cook, so he ordered a pizza.",q:"“He was too lazy to cook, so he ordered a pizza.”",o:["Anh ấy quá lười nấu ăn nên đã gọi một cái pizza.","Anh ấy nấu ăn xong rồi mới gọi pizza.","Anh ấy không lười nhưng không thích pizza."],a:0,e:"lazy – Bài 16; too lazy to… = quá lười để…"},
   {t:"type",id:"1f10",q:"Cô ấy đang nấu súp cà chua trong bếp.",ans:alt("{She is|She's} cooking tomato soup in the kitchen","{She is|She's} making tomato soup in the kitchen"),hint:"đang nấu = is cooking",e:"She's cooking tomato soup in the kitchen. (đang làm gì – Bài 18; kitchen – Bài 8)"},
   {t:"type",id:"1f11",q:"Hôm qua chúng tôi đã ăn cá nướng và uống bia ở một nhà hàng mới.",ans:alt("We ate grilled fish and drank beer at a new restaurant yesterday","Yesterday we ate grilled fish and drank beer at a new restaurant","We had grilled fish and beer at a new restaurant yesterday","Yesterday we had grilled fish and beer at a new restaurant","We ate grilled fish and drank beer in a new restaurant yesterday","Yesterday we ate grilled fish and drank beer in a new restaurant"),hint:"ate · drank",e:"ate / drank – Bài 26–27."},
   {t:"type",id:"1f12",q:"Anh ấy đang mặc một chiếc áo khoác mới và uống cà phê đá.",ans:alt("{He is|He's} wearing a new jacket and drinking iced coffee","{He is|He's} wearing a new jacket and {he is|he's} drinking iced coffee","{He is|He's} drinking iced coffee and wearing a new jacket"),hint:"wearing · drinking",e:"jacket – Bài 19; is wearing / is drinking – Bài 18."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures: Ordering and Talking about Food",tvi:"Ngữ pháp và mẫu câu: Gọi món và nói về món ăn",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"Ordering: Can I have … , please? / I'd like … , please. / I'll have …",vi:"Gọi món (khách nói)",ex:"Can I have a Coke, please? · I'd like a cheeseburger, please."},
   {en:"Offering: Would you like …? / What would you like to drink? / Anything else?",vi:"Mời, hỏi khách (người phục vụ nói)",ex:"Would you like a sandwich? · What would you like to drink?"},
   {en:"How much is / are …?",vi:"is cho 1 món hoặc món không đếm được, are cho món số nhiều",ex:"How much is the burger? · How much are the chips?"},
   {en:"a / an + 1 món · some + số nhiều hoặc không đếm được",vi:"an đứng trước nguyên âm (a, e, i, o, u)",ex:"a sandwich · an omelette · some rice · some chips"},
   {en:"usually / often / sometimes + động từ",vi:"Nói về thói quen ăn uống",ex:"I usually have eggs for breakfast. · She often makes noodles."},
   {en:"prefer + V-ing",vi:"thích … hơn",ex:"I prefer eating at home. · He prefers eating out."}
  ]},
  {sub:"2A · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"___ I have a Coke, please?",o:["Can","Do","Am"],a:0,compact:true,e:"Can I have …, please? = Cho tôi …"},
   {t:"mcq",id:"2a2",q:"I'd ___ a cheeseburger, please.",o:["like","liking","likes"],a:0,compact:true,e:"I'd like = I would like."},
   {t:"mcq",id:"2a3",q:"___ you like a drink?",o:["Would","Do","Are"],a:0,compact:true,e:"Would you like …? = Bạn muốn … không?"},
   {t:"mcq",id:"2a4",q:"How much ___ the burger?",o:["is","are","does"],a:0,compact:true,e:"burger số ít → is."},
   {t:"mcq",id:"2a5",q:"How much ___ the chips?",o:["is","are","do"],a:1,compact:true,e:"chips số nhiều → are."},
   {t:"mcq",id:"2a6",q:"I'd like ___ omelette, please.",o:["a","an","some"],a:1,compact:true,e:"omelette bắt đầu bằng nguyên âm → an."},
   {t:"mcq",id:"2a7",q:"I usually ___ eggs for breakfast.",o:["have","having","has"],a:0,compact:true,e:"I usually + V1."},
   {t:"mcq",id:"2a8",q:"He often ___ noodles on weekends.",o:["make","makes","making"],a:1,compact:true,e:"He + often + V-s: makes."},
   {t:"mcq",id:"2a9",q:"I prefer ___ at home.",o:["eating","eat","ate"],a:0,compact:true,e:"prefer + V-ing."},
   {t:"mcq",id:"2a10",q:"Would you like ___ water?",o:["a","an","some"],a:2,compact:true,e:"water không đếm được → some."}
  ]},
  {sub:"2B · Complete the sentences",d:"Write ONE word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"2b1",q:"Can I ______ you? (giúp)",ans:["help"],hint:"h___",e:"Can I help you? = Tôi giúp gì được cho bạn?"},
   {t:"type",id:"2b2",q:"Would you like a drink?\nYes, an orange juice, ______.",ans:["please"],hint:"p_____",e:"…, please. = làm ơn."},
   {t:"type",id:"2b3",q:"It's £7.99.\nOkay. Here ______ ______.",ans:["you are"],hint:"2 từ: y__ a__",e:"Here you are. = Của bạn đây."},
   {t:"type",id:"2b4",q:"Keep the ______. (tiền thối)",ans:["change"],hint:"c_____",e:"Keep the change. = Không cần thối."},
   {t:"type",id:"2b5",q:"Anything ______?\nNo, that's all.",ans:["else"],hint:"e___",e:"Anything else? = Còn gì nữa không?"},
   {t:"type",id:"2b6",q:"______ much is the salad?\nIt's £5.99.",ans:["how"],hint:"h__",e:"How much is …? = … bao nhiêu tiền?"}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Eating Out",tvi:"Nghe: Đi ăn nhà hàng",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · True or false",d:"Listen to the conversation in a restaurant. Choose True or False.",audioTitle:"🎧 Listen:",audio:[{label:"Eating out",src:"audio/eating_out.mp3"}],items:[
   {t:"mcq",id:"3a1",q:"1. The customers want two tables.",o:["True","False"],a:1,compact:true,e:"“A table for two, please.” – một bàn cho hai người."},
   {t:"mcq",id:"3a2",q:"2. There are two customers eating together.",o:["True","False"],a:0,compact:true,e:"A table for two = hai người."},
   {t:"mcq",id:"3a3",q:"3. The two customers order the same starter.",o:["True","False"],a:1,compact:true,e:"One has French onion soup, the other has a tomato salad."},
   {t:"mcq",id:"3a4",q:"4. Both customers order the Thai chicken for their main course.",o:["True","False"],a:0,compact:true,e:"“I'd like the Thai chicken and rice.” – “Me too.”"},
   {t:"mcq",id:"3a5",q:"5. The customers order cold drinks.",o:["True","False"],a:0,compact:true,e:"Fresh orange juice and mineral water."},
   {t:"mcq",id:"3a6",q:"6. Both customers order a dessert.",o:["True","False"],a:1,compact:true,e:"Họ chưa gọi món tráng miệng trong đoạn ghi âm này."}
  ]},
  {sub:"3B · Gap fill",d:"Listen again and complete the gaps with a word from the box:  would · ready · for · have · like · like",audioTitle:"🎧 Listen:",audio:[{label:"Eating out",src:"audio/eating_out.mp3"}],items:[
   {t:"type",id:"3b1",q:"1. A table ______ two, please.",ans:["for"],hint:"f__",e:"A table for two, please."},
   {t:"type",id:"3b2",q:"2. Are you ______ to order?",ans:["ready"],hint:"r____",e:"Are you ready to order?"},
   {t:"type",id:"3b3",q:"3. What would you ______ for your starter?",ans:["like"],hint:"l___",e:"What would you like for your starter?"},
   {t:"type",id:"3b4",q:"4. I'd ______ French onion soup, please.",ans:["like"],hint:"l___",e:"I'd like French onion soup, please."},
   {t:"type",id:"3b5",q:"5. What ______ you like to drink?",ans:["would"],hint:"w____",e:"What would you like to drink?"},
   {t:"type",id:"3b6",q:"6. I'll ______ a fresh orange juice.",ans:["have"],hint:"h___",e:"I'll have a fresh orange juice."}
  ]},
  {sub:"3C · Who orders what?",d:"Listen again. Choose the best answer.",audioTitle:"🎧 Listen:",audio:[{label:"Eating out",src:"audio/eating_out.mp3"}],items:[
   {t:"mcq",id:"3c1",q:"What does the first customer have for a starter?",o:["French onion soup","A tomato salad","Tomato soup"],a:0,e:"“I'd like French onion soup, please.”"},
   {t:"mcq",id:"3c2",q:"What does the second customer have for a starter?",o:["French onion soup","A tomato salad","A chicken salad"],a:1,e:"“And I'll have a tomato salad, please.”"},
   {t:"mcq",id:"3c3",q:"What can't the first customer decide?",o:["The starter","The drink","Between the steak and the Thai chicken"],a:2,e:"“I don't know whether to have the steak or Thai chicken.”"},
   {t:"mcq",id:"3c4",q:"What do they both have for the main course?",o:["Steak","Thai chicken and rice","Roast chicken"],a:1,e:"Thai chicken and rice (two portions)."},
   {t:"mcq",id:"3c5",q:"What does the first customer drink?",o:["Mineral water","Fresh orange juice","Tea"],a:1,e:"“I'll have a fresh orange juice.”"},
   {t:"mcq",id:"3c6",q:"What does the second customer drink?",o:["Mineral water","Fresh orange juice","Coffee"],a:0,e:"“I'd like some mineral water, please.”"}
  ]},
  {sub:"3D · Dictation: fill in the gaps",d:"Listen again and write ONE missing word in each gap.",audioTitle:"🎧 Listen:",audio:[{label:"Eating out",src:"audio/eating_out.mp3"}],items:[
   {t:"cloze",id:"3d",text:
    "Waiter: Hello.\n"+
    "Customer 1: Hi. A {{table}} for two, please.\n"+
    "Waiter: Of course. Over here, please. Here's the {{menu}}.\n"+
    "Customer 1: Thank you.\n"+
    "Waiter: Are you {{ready}} to order?\n"+
    "Customer 2: Yes, we are.\n"+
    "Waiter: What would you like for your {{starter}}?\n"+
    "Customer 1: I'd like French onion {{soup}}, please.\n"+
    "Customer 2: And I'll have a tomato {{salad}}, please.\n"+
    "Waiter: And for your main course?\n"+
    "Customer 1: Mmm, I'm not {{sure}}. I don't know whether to have the {{steak}} or Thai chicken.\n"+
    "Customer 2: Oh, I'd like the Thai {{chicken}} and rice, please.\n"+
    "Customer 1: Oh, OK. Me {{too}}.\n"+
    "Waiter: So, that's two Thai chicken and rice. What would you like to {{drink}}?\n"+
    "Customer 1: I'll have a fresh {{orange}} juice and…\n"+
    "Customer 2: I'd like some {{mineral}} water, please.\n"+
    "Waiter: OK. Thank you.",e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]},
  {sub:"3E · Conversation: at a café",d:"Tap ▶ Play conversation and listen. Then answer the questions.",dialog:[
   ["Server","Good morning. What can I get you?"],
   ["Customer","Hi. Can I have a large coffee, please?"],
   ["Server","Hot or iced?"],
   ["Customer","Iced, please. And a cheese sandwich."],
   ["Server","Would you like anything else? We have fresh fruit salad today."],
   ["Customer","Hmm, how much is it?"],
   ["Server","It's two pounds fifty."],
   ["Customer","OK, I'll have one. And can I have a glass of water too?"],
   ["Server","Sure. Eat in or take away?"],
   ["Customer","Eat in, please."],
   ["Server","So that's one iced coffee, one cheese sandwich and one fruit salad. That's eight pounds twenty in total."],
   ["Customer","Here you are. Ten pounds."],
   ["Server","Thank you. Here's your change: one pound eighty."],
   ["Customer","Thanks a lot!"]
  ],items:[
   {t:"mcq",id:"3e1",q:"What kind of coffee does the customer order?",o:["A hot coffee","An iced coffee","A small coffee"],a:1,compact:true,e:"“Hot or iced?” – “Iced, please.”"},
   {t:"mcq",id:"3e2",q:"What does the customer eat?",o:["A cheese sandwich and a fruit salad","A cheeseburger","An omelette and chips"],a:0,compact:true,e:"A cheese sandwich + a fruit salad."},
   {t:"mcq",id:"3e3",q:"How much is the fruit salad?",o:["£2.15","£2.50","£5.20"],a:1,compact:true,e:"“two pounds fifty” = £2.50."},
   {t:"mcq",id:"3e4",q:"Does the customer eat in or take away?",o:["Eat in","Take away"],a:0,compact:true,e:"“Eat in, please.”"},
   {t:"mcq",id:"3e5",q:"What is the total?",o:["£2.80","£8.20","£10.00"],a:1,compact:true,e:"“eight pounds twenty” = £8.20."},
   {t:"mcq",id:"3e6",q:"How much is the change?",o:["£1.80","£2.80","£8.20"],a:0,compact:true,e:"10 − 8.20 = 1.80 (one pound eighty)."}
  ]}
 ]},

 {id:"p4",c:"peach",n:"4",t:"Reading: Food and Drink",tvi:"Đọc: Nói về món ăn",tag:"Đọc",short:"Reading",blocks:[
  {sub:"4A · Read about three people",d:"Read the three texts carefully. Then choose the correct answer.",table:{head:["Name","What they say"],rows:[
   ["Mai","My favorite food is grilled fish with vegetables. I usually have fruit juice for breakfast and a sandwich for lunch. At weekends I often make noodles because they are quick and easy. I prefer eating at home."],
   ["Tom","I'm a big fan of pizza and cheeseburgers! I know they are unhealthy, but I love them. I usually drink iced coffee. I prefer eating out with my friends, and I never cook."],
   ["Linh","I'm a vegetarian. I don't eat meat or fish. I like pumpkin soup, pasta and fruit salad. My favorite drink is milk tea. It depends: I eat at home on weekdays, and I eat out on Sundays."]
  ]},items:[
   {t:"mcq",id:"4b1",q:"Who prefers eating at home?",o:["Mai","Tom","Linh"],a:0,compact:true,e:"Mai: “I prefer eating at home.”"},
   {t:"mcq",id:"4b2",q:"Who never cooks?",o:["Mai","Tom","Linh"],a:1,compact:true,e:"Tom: “I never cook.”"},
   {t:"mcq",id:"4b3",q:"Who doesn't eat meat or fish?",o:["Mai","Tom","Linh"],a:2,compact:true,e:"Linh is a vegetarian."},
   {t:"mcq",id:"4b4",q:"What does Mai usually have for breakfast?",o:["Fruit juice","Iced coffee","Milk tea"],a:0,compact:true,e:"“I usually have fruit juice for breakfast.”"},
   {t:"mcq",id:"4b5",q:"Tom likes healthy food.",o:["True","False"],a:1,compact:true,e:"Pizza and cheeseburgers are unhealthy, he says."},
   {t:"mcq",id:"4b6",q:"Linh always eats out.",o:["True","False"],a:1,compact:true,e:"“It depends”: at home on weekdays, out on Sundays."},
   {t:"mcq",id:"4b7",q:"In the text, “a big fan of” means…",o:["likes very much","is afraid of","buys a lot of"],a:0,compact:true,e:"I'm a big fan of … = tôi rất thích …"}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["a cheeseburger,","I'd like","please."],ans:"I'd like a cheeseburger, please.",e:"I'd like + món ăn, please."},
   {t:"order",id:"5b",w:["Can I have","a Coke,","please?"],ans:"Can I have a Coke, please?",e:"Can I have …, please?"},
   {t:"order",id:"5c",w:["would you","What","like to drink?"],ans:"What would you like to drink?",e:"What + would you like + to drink?"},
   {t:"order",id:"5d",w:["is the","How much","salad?"],ans:"How much is the salad?",e:"How much + is + the salad?"},
   {t:"order",id:"5e",w:["usually","have eggs","I","for breakfast."],ans:"I usually have eggs for breakfast.",e:"usually đứng trước động từ."},
   {t:"order",id:"5f",w:["I prefer","with my friends.","eating out"],ans:"I prefer eating out with my friends.",e:"prefer + V-ing."},
   {t:"order",id:"5g",w:["a table","for two,","A","please."],ans:"A table for two, please.",e:"A table for two, please."}
  ]}
 ]},

 {id:"p6",c:"mint",n:"6",t:"Complete the Conversation",tvi:"Hoàn thành hội thoại",tag:"Cơ bản",short:"Conversation",blocks:[
  {sub:"6A · At a restaurant",d:"Write ONE word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"6a1",q:"Server: Hello. Can I ______ you?",ans:["help"],hint:"h___",e:"Can I help you?"},
   {t:"type",id:"6a2",q:"Customer: Yes, please. Can I ______ a Three Kings burger?",ans:["have"],hint:"h___",e:"Can I have …?"},
   {t:"type",id:"6a3",q:"Customer: How ______ is the burger?",ans:["much"],hint:"m___",e:"How much is …?"},
   {t:"type",id:"6a4",q:"Server: It's £7.99. Would you ______ a drink?",ans:["like"],hint:"l___",e:"Would you like …?"},
   {t:"type",id:"6a5",q:"Customer: Yes, an orange juice, ______.",ans:["please"],hint:"p_____",e:"…, please."},
   {t:"type",id:"6a6",q:"Server: It's £2.80. Anything ______?",ans:["else"],hint:"e___",e:"Anything else?"},
   {t:"type",id:"6a7",q:"Customer: No, that's ______. Thank you.",ans:["all"],hint:"a__",e:"That's all. = Vậy thôi."},
   {t:"type",id:"6a8",q:"Server: That's £16.58.\nCustomer: Here ______ ______.",ans:["you are"],hint:"2 từ: y__ a__",e:"Here you are. = Của bạn đây."}
  ]}
 ]},

 {id:"p7",c:"sky",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"7B · British and American English",d:"Some food words are different in the UK and the US.",table:{head:["British 🇬🇧","American 🇺🇸","Nghĩa"],rows:[
   ["chips","fries","khoai tây chiên"],
   ["crisps","chips","khoai tây lát mỏng (snack)"],
   ["biscuit","cookie","bánh quy"],
   ["takeaway","takeout","mang đi"],
   ["the bill","the check","hóa đơn, tính tiền"],
   ["starter","appetizer","món khai vị"],
   ["sweets","candy","kẹo"],
   ["aubergine","eggplant","cà tím"]
  ]}},
  {sub:"7C · Listen for prices",noPrompt:true,d:"Tap 🔊 and write the price you hear (use numbers, e.g. 7.50).",items:[
   {t:"type",id:"7c1",say:"It's seven pounds fifty.",q:"",ans:["7.50","£7.50","7.5","£7.5","7,50","750","seven fifty","seven pounds fifty"],e:"seven pounds fifty = £7.50."},
   {t:"type",id:"7c2",say:"The tomato soup is two pounds twenty-five.",q:"",ans:["2.25","£2.25","2,25","225","two twenty-five","two pounds twenty-five"],e:"two pounds twenty-five = £2.25."},
   {t:"type",id:"7c3",say:"That's twelve ninety-nine, please.",q:"",ans:["12.99","£12.99","12,99","1299","twelve ninety-nine"],e:"twelve ninety-nine = £12.99."},
   {t:"type",id:"7c4",say:"Here's your change: three pounds forty.",q:"",ans:["3.40","£3.40","3.4","3,40","340","three forty","three pounds forty"],e:"three pounds forty = £3.40. (forty /ˈfɔːti/ ≠ fourteen /ˌfɔːˈtiːn/)"},
   {t:"type",id:"7c5",say:"The burger is nine pounds fifteen.",q:"",ans:["9.15","£9.15","9,15","915","nine fifteen","nine pounds fifteen"],e:"nine pounds fifteen = £9.15. (fifteen ≠ fifty)"},
   {t:"type",id:"7c6",say:"Two coffees and a cake? That's eleven pounds thirty.",q:"",ans:["11.30","£11.30","11.3","11,30","1130","eleven thirty","eleven pounds thirty"],e:"eleven pounds thirty = £11.30."}
  ]},
  {sub:"7D · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"7d1",q:"You arrive at a restaurant with a friend. You want a table.",qvi:"Bạn và một người bạn vào nhà hàng, muốn có bàn.",o:["A table for two, please.","I want two table.","Table two, you have?"],a:0,e:"A table for two, please."},
   {t:"mcq",id:"7d2",q:"You are ready to order a cheeseburger.",qvi:"Bạn muốn gọi một cái bánh mì kẹp thịt phô mai.",o:["I'd like a cheeseburger, please.","Give me cheeseburger.","I am wanting cheeseburger."],a:0,e:"I'd like … , please. rất lịch sự."},
   {t:"mcq",id:"7d3",q:"You want to know the price of the salad.",qvi:"Bạn muốn biết giá của món salad.",o:["How much is the salad?","How many is the salad?","What is the salad money?"],a:0,e:"How much is …?"},
   {t:"mcq",id:"7d4",q:"The server asks: “Anything else?” You don't want more.",qvi:"Bạn không gọi thêm gì nữa.",o:["No, that's all. Thank you.","No, I'm not else.","Yes, nothing."],a:0,e:"No, that's all. Thank you."},
   {t:"mcq",id:"7d5",q:"You finish dinner and want to pay.",qvi:"Bạn ăn xong và muốn thanh toán.",o:["Can we have the bill, please?","Can we pay the food?","Give me the money, please."],a:0,e:"Can we have the bill, please? (Mỹ: check)"}
  ]}
 ]},

 {id:"p8",c:"lemon",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"Can I has a Coke, please?",bad:2,fix:"Can I have a Coke, please?",e:"Can I + V1: have."},
   {t:"err",id:"8a2",s:"I'd like a orange juice, please.",bad:2,fix:"I'd like an orange juice, please.",e:"orange bắt đầu bằng nguyên âm → an."},
   {t:"err",id:"8a3",s:"How much are the burger?",bad:2,fix:"How much is the burger?",e:"burger số ít → is."},
   {t:"err",id:"8a4",s:"She like pizza very much.",bad:1,fix:"She likes pizza very much.",e:"She + V-s: likes."},
   {t:"err",id:"8a5",s:"I'd like some chip, please.",bad:3,fix:"I'd like some chips, please.",e:"some + danh từ số nhiều: chips."},
   {t:"err",id:"8a6",s:"I prefer eat at home.",bad:2,fix:"I prefer eating at home.",e:"prefer + V-ing."},
   {t:"err",id:"8a7",s:"He don't like fish.",bad:1,fix:"He doesn't like fish.",e:"He + doesn't + V1."},
   {t:"err",id:"8a8",s:"Here your change.",bad:0,fix:"Here's your change.",e:"Here's = Here is."}
  ]},
  {sub:"8B · Confusing words",d:"Choose the correct word.",items:[
   {t:"mcq",id:"8b1",q:"How ___ is the soup?",o:["much","many","long"],a:0,compact:true,e:"How much + giá tiền / danh từ không đếm được."},
   {t:"mcq",id:"8b2",q:"How ___ eggs do you want?",o:["many","much","some"],a:0,compact:true,e:"How many + danh từ đếm được số nhiều."},
   {t:"mcq",id:"8b3",q:"I don't have ___ milk.",o:["any","some","a"],a:0,compact:true,e:"Câu phủ định dùng any."},
   {t:"mcq",id:"8b4",q:"I ___ a cup of tea every morning.",o:["drink","eat","cook"],a:0,compact:true,e:"drink = uống. eat = ăn."},
   {t:"mcq",id:"8b5",q:"Would you like ___ more rice?",o:["some","any","a"],a:0,compact:true,e:"Lời mời (Would you like…?) dùng some."}
  ]},
  {sub:"8C · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"8c1",who:"Server",line:"Are you ready to order?",q:"You say:",o:["Yes, I'd like the grilled fish, please.","Yes, I am ready for the fish.","No ready, fish."],a:0,e:"Yes, I'd like … , please."},
   {t:"mcq",id:"8c2",who:"Server",line:"What would you like to drink?",q:"You say:",o:["Can I have a fresh orange juice, please?","I drink the orange.","Give me juice."],a:0,e:"Can I have … , please?"},
   {t:"mcq",id:"8c3",who:"Server",line:"Would you like a dessert?",q:"You are full. You say:",o:["No, thanks. I'm full.","No, I don't.","I'm full dessert."],a:0,e:"No, thanks. I'm full. = Không, cảm ơn. Tôi no rồi.",qvi:"Bạn đã no. Bạn nói:"},
   {t:"mcq",id:"8c4",who:"Friend",line:"What's your favorite food?",q:"You say:",o:["I'm a big fan of pizza.","I'm a big pizza.","I favorite pizza."],a:0,e:"I'm a big fan of … = Tôi rất thích …"},
   {t:"mcq",id:"8c5",who:"Friend",line:"Do you prefer eating out or eating at home?",q:"You say:",o:["It depends. I like both.","Yes, I prefer.","I prefer or at home."],a:0,e:"It depends. = Còn tùy."}
  ]},
  {sub:"8D · Writing",d:"Write 50–80 words: What do you usually eat and drink every day? What is your favorite food? Do you prefer eating out or eating at home? Why? Your teacher will mark this part.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["At least 5 food or drink words · Ít nhất 5 từ về đồ ăn, thức uống","usually / often / sometimes · Dùng usually, often hoặc sometimes","My favorite … is … · Nói món ăn yêu thích","Eating out or at home + a reason (because…) · Thích ăn ngoài hay ở nhà + lý do"],model:"I usually have eggs and fruit juice for breakfast. For lunch, I often eat rice with grilled fish and vegetables. In the evening, I sometimes make noodles because they are quick and easy. My favorite food is pizza, and my favorite drink is iced coffee. I prefer eating at home because it is cheaper and healthier, but I sometimes eat out with my friends on Sundays."}
  ]}
 ]},

 {id:"p9",c:"pink",n:"9",t:"Speaking: Food and Drink",tvi:"Nói: Đồ ăn và thức uống",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Let's talk",d:"Answer each question out loud with a full sentence. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9a1",say:"What's your favorite food?",q:"What's your favorite food?",model:["I'm a big fan of pizza.","My favorite is grilled fish with rice."]},
   {t:"speak",id:"9a2",say:"What's your favorite drink?",q:"What's your favorite drink?",model:["My favorite is iced coffee.","I really like milk tea."]},
   {t:"speak",id:"9a3",say:"What do you usually have for breakfast?",q:"What do you usually have for breakfast?",model:["I usually have a sandwich and a cup of coffee.","I normally have noodles."]},
   {t:"speak",id:"9a4",say:"What do you often cook on weekends? Why?",q:"What do you often cook on weekends? Why?",model:["I often make noodles because they are quick and easy to make."]},
   {t:"speak",id:"9a5",say:"Do you prefer eating out or eating at home?",q:"Do you prefer eating out or eating at home?",model:["I prefer eating at home.","I like eating out with my friends.","It depends. / Both, actually."]},
   {t:"speak",id:"9a6",say:"What did you eat and drink yesterday?",q:"What did you eat and drink yesterday?",model:["I ate noodles for lunch and drank orange juice.","I had a cheeseburger and chips, and I drank a Coke."]}
  ]},
  {sub:"9B · Order food and drink",d:"You are the customer. Answer the server. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9b1",who:"Server",line:"Hello. Can I help you?",linevi:"Xin chào. Tôi giúp gì được cho bạn?",say:"Hello. Can I help you?",q:"Order a cheeseburger.",qvi:"Gọi một cái bánh mì kẹp thịt phô mai.",model:["Yes, please. Can I have a cheeseburger?","Yes, I'd like a cheeseburger, please."]},
   {t:"speak",id:"9b2",who:"Server",line:"It's £7.99.",linevi:"7,99 bảng.",say:"It's seven ninety-nine.",q:"Ask the price of the chicken salad.",qvi:"Hỏi giá của món salad gà.",model:["How much is the chicken salad?"]},
   {t:"speak",id:"9b3",who:"Server",line:"Would you like a drink?",linevi:"Bạn muốn uống gì không?",say:"Would you like a drink?",q:"Order an orange juice.",qvi:"Gọi một ly nước cam.",model:["Yes, an orange juice, please.","Yes, can I have an orange juice, please?"]},
   {t:"speak",id:"9b4",who:"Server",line:"Anything else?",linevi:"Còn gì nữa không?",say:"Anything else?",q:"Say that is all.",qvi:"Nói là vậy thôi.",model:["No, that's all. Thank you."]},
   {t:"speak",id:"9b5",who:"Server",line:"That's £16.58.",linevi:"Tổng cộng 16,58 bảng.",say:"That's sixteen pounds fifty-eight.",q:"Pay and say you don't need the change.",qvi:"Trả tiền và nói không cần thối.",model:["Here you are. Keep the change.","Here's twenty pounds. Keep the change, thanks."]}
  ]},
  {sub:"9C · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9c1",q:"Cho tôi một bàn hai người.",model:["A table for two, please."]},
   {t:"speak",id:"9c2",q:"Cho tôi món cá nướng, làm ơn.",model:["I'll have the grilled fish, please.","I'd like the grilled fish, please."]},
   {t:"speak",id:"9c3",q:"Cho chúng tôi hai ly nước khoáng.",model:["Can we have two glasses of mineral water, please?","Two mineral waters, please."]},
   {t:"speak",id:"9c4",q:"Món súp cà chua giá bao nhiêu?",model:["How much is the tomato soup?"]},
   {t:"speak",id:"9c5",q:"Cho chúng tôi tính tiền, làm ơn.",model:["Can we have the bill, please?","Can I have the bill, please?"]}
  ]},
  {sub:"9D · Read the menu out loud",d:"Read each line out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9d1",say:"Tomato soup, two pounds.",q:"Tomato soup – £2.00",model:["Tomato soup, two pounds."]},
   {t:"speak",id:"9d2",say:"Grilled fish and potatoes, six pounds twenty-five.",q:"Grilled fish and potatoes – £6.25",model:["Grilled fish and potatoes, six pounds twenty-five."]},
   {t:"speak",id:"9d3",say:"Thai chicken and rice, five pounds ninety-five.",q:"Thai chicken and rice – £5.95",model:["Thai chicken and rice, five pounds ninety-five."]},
   {t:"speak",id:"9d4",say:"Fresh orange juice, one pound twenty-five.",q:"Fresh orange juice – £1.25",model:["Fresh orange juice, one pound twenty-five."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["12"] = { id:"12", title:"Lesson 12: Food and Drink", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|pork": "lessons/12/tts/02daf438552f.m.mp3",
"0|i don't eat pork, but i like beef.": "lessons/12/tts/6f17a8d39b50.m.mp3",
"0|beef": "lessons/12/tts/73b4c719c71e.m.mp3",
"0|beef noodles are my favorite.": "lessons/12/tts/1123c5f53f3f.m.mp3",
"0|fried chicken": "lessons/12/tts/6c0b3bed449f.m.mp3",
"0|we had fried chicken for dinner.": "lessons/12/tts/536fa5c0f88a.m.mp3",
"0|grilled fish": "lessons/12/tts/79f4d516c368.m.mp3",
"0|we had grilled fish with rice.": "lessons/12/tts/f00a68c15b02.m.mp3",
"0|noodles": "lessons/12/tts/feba41b24d00.m.mp3",
"0|i often make noodles on weekends.": "lessons/12/tts/14cc00ba815c.m.mp3",
"0|pizza": "lessons/12/tts/991e663d1658.m.mp3",
"0|we often order pizza on friday nights.": "lessons/12/tts/ff584ce20017.m.mp3",
"0|vegetables": "lessons/12/tts/b901269769df.m.mp3",
"0|you should eat more vegetables.": "lessons/12/tts/43bbf784e9d8.m.mp3",
"0|congee": "lessons/12/tts/0bff71ca9ba8.m.mp3",
"0|my mom makes congee when i'm sick.": "lessons/12/tts/e2e0fbfa82bf.m.mp3",
"0|fruit juice": "lessons/12/tts/0eb7f0a66c83.m.mp3",
"0|i usually drink fruit juice for breakfast.": "lessons/12/tts/2cc5b3eeba46.m.mp3",
"0|smoothie": "lessons/12/tts/21385a0aca01.m.mp3",
"0|i'd like a strawberry smoothie, please.": "lessons/12/tts/844b27d030a9.m.mp3",
"0|wine": "lessons/12/tts/e55d489a90ce.m.mp3",
"0|they drank a bottle of red wine.": "lessons/12/tts/93ab8f6e896d.m.mp3",
"0|beer": "lessons/12/tts/23ac3e022121.m.mp3",
"0|he ordered a cold beer.": "lessons/12/tts/dc96e8337ca0.m.mp3",
"0|milk tea": "lessons/12/tts/f24b96cad8d4.m.mp3",
"0|milk tea with pearls is very popular.": "lessons/12/tts/88edb3c6a8f0.m.mp3",
"0|iced coffee": "lessons/12/tts/6e483e8282a7.m.mp3",
"0|i can't start my day without iced coffee.": "lessons/12/tts/bb0a97af9220.m.mp3",
"0|hot tea": "lessons/12/tts/fa3da26b65da.m.mp3",
"0|a cup of hot tea is great on a cold day.": "lessons/12/tts/80921204e3bb.m.mp3",
"0|lemonade": "lessons/12/tts/45a3a11106dd.m.mp3",
"0|cold lemonade is perfect in summer.": "lessons/12/tts/5c7f8ee95a22.m.mp3",
"0|roast chicken": "lessons/12/tts/9fc5d1e1aba2.m.mp3",
"0|roast chicken is my mom's special dish.": "lessons/12/tts/80b2277a3351.m.mp3",
"0|sausages": "lessons/12/tts/31551a443979.m.mp3",
"0|the kids ate sausages for breakfast.": "lessons/12/tts/33a240d3e12e.m.mp3",
"0|chips": "lessons/12/tts/bb19b5f13ef8.m.mp3",
"0|can i have fish and chips, please?": "lessons/12/tts/995c2f2a49fc.m.mp3",
"0|cheeseburger": "lessons/12/tts/3988170bf397.m.mp3",
"0|i'd like a cheeseburger, please.": "lessons/12/tts/ecbad101ac05.m.mp3",
"0|pasta": "lessons/12/tts/90636722ad7c.m.mp3",
"0|i'll have the vegetable pasta, please.": "lessons/12/tts/050e0adcd7e4.m.mp3",
"0|omelette": "lessons/12/tts/d218446d25fc.m.mp3",
"0|she made a cheese omelette for breakfast.": "lessons/12/tts/ead2726c84de.m.mp3",
"0|tomato soup": "lessons/12/tts/bf4abb5732f8.m.mp3",
"0|the tomato soup is hot, be careful!": "lessons/12/tts/40e18f91ce3e.m.mp3",
"0|fruit salad": "lessons/12/tts/0b495166fb8c.m.mp3",
"0|fruit salad and ice cream, please.": "lessons/12/tts/b9b57ed83f71.m.mp3",
"0|ice cream": "lessons/12/tts/d1d092ca2deb.m.mp3",
"0|kids always want ice cream after dinner.": "lessons/12/tts/1112f0fcf285.m.mp3",
"0|cheese and biscuits": "lessons/12/tts/83e318f7690c.m.mp3",
"0|we had cheese and biscuits for dessert.": "lessons/12/tts/7c6452b87af7.m.mp3",
"0|i really like … / i'm a big fan of …": "lessons/12/tts/71464cbb201d.m.mp3",
"0|my favorite is … / i usually go for …": "lessons/12/tts/f29bafe10b92.m.mp3",
"0|i usually have … / i normally have …": "lessons/12/tts/a8d8d6809244.m.mp3",
"0|i often make … / i like making … because it's quick and easy to make.": "lessons/12/tts/13a13c6ae056.m.mp3",
"0|i prefer eating at home. / i like eating out with my friends.": "lessons/12/tts/680c27ad9b84.m.mp3",
"0|it depends. / both, actually.": "lessons/12/tts/5eae9a173b72.m.mp3",
"0|hello. can i help you?": "lessons/12/tts/aa737d5f154b.m.mp3",
"1|yes, please. can i have a three kings burger? how much is the burger?": "lessons/12/tts/299b06c634d7.f.mp3",
"0|it's £7.99.": "lessons/12/tts/bd92784d55b4.m.mp3",
"1|okay. and one chicken salad, please. how much is the salad?": "lessons/12/tts/44e9fcf8dd7e.f.mp3",
"0|it's £5.99. would you like a drink?": "lessons/12/tts/319643bbb56e.m.mp3",
"1|yes, an orange juice, please. how much is the orange juice?": "lessons/12/tts/2b0ed983ff0a.f.mp3",
"0|it's £2.80. anything else?": "lessons/12/tts/80f4579ad940.m.mp3",
"1|no, that's all. thank you.": "lessons/12/tts/6cf12e2deb9c.f.mp3",
"0|how can i help you?": "lessons/12/tts/2249366635bb.m.mp3",
"0|what would you like to drink?": "lessons/12/tts/b2052bc33568.m.mp3",
"0|would you like a sandwich?": "lessons/12/tts/5de0cb05da4f.m.mp3",
"0|anything else?": "lessons/12/tts/c215de2714fd.m.mp3",
"0|can i have a coke, please?": "lessons/12/tts/b5e6c44b37f4.m.mp3",
"0|how much is it?": "lessons/12/tts/d85bcf4bd137.m.mp3",
"0|it's twenty dollars.": "lessons/12/tts/80c7d52fa9ed.m.mp3",
"0|here you are.": "lessons/12/tts/4ef6141ab740.m.mp3",
"0|here's your change.": "lessons/12/tts/3cd71d4f23c5.m.mp3",
"0|keep the change.": "lessons/12/tts/619258e98bc6.m.mp3",
"0|thank you.": "lessons/12/tts/5b8eb9e4872c.m.mp3",
"0|a table for two, please.": "lessons/12/tts/f9a0efcadddc.m.mp3",
"0|are you ready to order?": "lessons/12/tts/8f03bbd2ce2f.m.mp3",
"0|i'll have the grilled fish, please.": "lessons/12/tts/b78ce5ba314a.m.mp3",
"0|can we have the bill, please?": "lessons/12/tts/5c66bcc05974.m.mp3",
"0|dùng mẫu: what would you like…? – i'd like… / i'll have…": "lessons/12/tts/38206928e7cf.m.mp3",
"0|can i have a cheeseburger and a large coke, please?": "lessons/12/tts/dd4eb8518943.m.mp3",
"0|how much is the grilled fish and potatoes?": "lessons/12/tts/03c9d85c3bd3.m.mp3",
"0|keep the change. thanks a lot!": "lessons/12/tts/333b530026e5.m.mp3",
"0|yesterday i ate noodles and drank milk tea at a café near my apartment.": "lessons/12/tts/ca771d18f124.m.mp3",
"0|he was too lazy to cook, so he ordered a pizza.": "lessons/12/tts/300a7fc737c5.m.mp3",
"0|can i have a coke, please? · i'd like a cheeseburger, please.": "lessons/12/tts/f5456eea8e6a.m.mp3",
"0|would you like a sandwich? · what would you like to drink?": "lessons/12/tts/a6a419647fa8.m.mp3",
"0|how much is the burger? · how much are the chips?": "lessons/12/tts/e0c1a7cc0a5d.m.mp3",
"0|a sandwich · an omelette · some rice · some chips": "lessons/12/tts/9b4532cd9b86.m.mp3",
"0|i usually have eggs for breakfast. · she often makes noodles.": "lessons/12/tts/82e6909c6616.m.mp3",
"0|i prefer eating at home. · he prefers eating out.": "lessons/12/tts/eba596808287.m.mp3",
"0|good morning. what can i get you?": "lessons/12/tts/a743219f8fb7.m.mp3",
"1|hi. can i have a large coffee, please?": "lessons/12/tts/993951ee825f.f.mp3",
"0|hot or iced?": "lessons/12/tts/d1b4083d80ec.m.mp3",
"1|iced, please. and a cheese sandwich.": "lessons/12/tts/3af38fc4610a.f.mp3",
"0|would you like anything else? we have fresh fruit salad today.": "lessons/12/tts/b8c11d12c36b.m.mp3",
"1|hmm, how much is it?": "lessons/12/tts/154b5c4c21d7.f.mp3",
"0|it's two pounds fifty.": "lessons/12/tts/7a9afb75282f.m.mp3",
"1|ok, i'll have one. and can i have a glass of water too?": "lessons/12/tts/70b520446578.f.mp3",
"0|sure. eat in or take away?": "lessons/12/tts/749a81694140.m.mp3",
"1|eat in, please.": "lessons/12/tts/56a92ea9769e.f.mp3",
"0|so that's one iced coffee, one cheese sandwich and one fruit salad. that's eight pounds twenty in total.": "lessons/12/tts/4429dace3599.m.mp3",
"1|here you are. ten pounds.": "lessons/12/tts/c363719fba45.f.mp3",
"0|thank you. here's your change: one pound eighty.": "lessons/12/tts/56aad26cb1b8.m.mp3",
"1|thanks a lot!": "lessons/12/tts/7e7f441e86ec.f.mp3",
"0|it's seven pounds fifty.": "lessons/12/tts/e38853bf5733.m.mp3",
"0|the tomato soup is two pounds twenty-five.": "lessons/12/tts/c6dbaa09286f.m.mp3",
"0|that's twelve ninety-nine, please.": "lessons/12/tts/3163d5aff512.m.mp3",
"0|here's your change: three pounds forty.": "lessons/12/tts/1c70adfcb6a8.m.mp3",
"0|the burger is nine pounds fifteen.": "lessons/12/tts/51d531cdfd5d.m.mp3",
"0|two coffees and a cake? that's eleven pounds thirty.": "lessons/12/tts/67010266d60d.m.mp3",
"0|i'd like an orange juice, please.": "lessons/12/tts/55cf2665ca2b.m.mp3",
"0|how much is the burger?": "lessons/12/tts/e291c2aea86a.m.mp3",
"0|she likes pizza very much.": "lessons/12/tts/0b7a01f13796.m.mp3",
"0|i'd like some chips, please.": "lessons/12/tts/081fe29ad091.m.mp3",
"0|i prefer eating at home.": "lessons/12/tts/a17be151ca7c.m.mp3",
"0|he doesn't like fish.": "lessons/12/tts/9beb14399105.m.mp3",
"0|i usually have eggs and fruit juice for breakfast. for lunch, i often eat rice with grilled fish and vegetables. in the evening, i sometimes make noodles because they are quick and easy. my favorite food is pizza, and my favorite drink is iced coffee. i prefer eating at home because it is cheaper and healthier, but i sometimes eat out with my friends on sundays.": "lessons/12/tts/23e7194b048d.m.mp3",
"0|what's your favorite food?": "lessons/12/tts/09a1f83f801a.m.mp3",
"0|i'm a big fan of pizza.": "lessons/12/tts/36208a365202.m.mp3",
"0|my favorite is grilled fish with rice.": "lessons/12/tts/e1864338ae01.m.mp3",
"0|what's your favorite drink?": "lessons/12/tts/f4cc04fa62dd.m.mp3",
"0|my favorite is iced coffee.": "lessons/12/tts/358f07714cf0.m.mp3",
"0|i really like milk tea.": "lessons/12/tts/b081e3ff5c96.m.mp3",
"0|what do you usually have for breakfast?": "lessons/12/tts/2edec9ce40e2.m.mp3",
"0|i usually have a sandwich and a cup of coffee.": "lessons/12/tts/1ca494565154.m.mp3",
"0|i normally have noodles.": "lessons/12/tts/360bb264d3de.m.mp3",
"0|what do you often cook on weekends? why?": "lessons/12/tts/c513beb22354.m.mp3",
"0|i often make noodles because they are quick and easy to make.": "lessons/12/tts/cfa14befea6d.m.mp3",
"0|do you prefer eating out or eating at home?": "lessons/12/tts/7dd3f322d112.m.mp3",
"0|i like eating out with my friends.": "lessons/12/tts/53386ed5fbf6.m.mp3",
"0|what did you eat and drink yesterday?": "lessons/12/tts/26d31bb26fbf.m.mp3",
"0|i ate noodles for lunch and drank orange juice.": "lessons/12/tts/1ab349751ac2.m.mp3",
"0|i had a cheeseburger and chips, and i drank a coke.": "lessons/12/tts/050bebc2e1fa.m.mp3",
"0|yes, please. can i have a cheeseburger?": "lessons/12/tts/3cc354c100c9.m.mp3",
"0|yes, i'd like a cheeseburger, please.": "lessons/12/tts/ce76f257b407.m.mp3",
"0|it's seven ninety-nine.": "lessons/12/tts/ec1428afcb30.m.mp3",
"0|how much is the chicken salad?": "lessons/12/tts/2d4bb6f45843.m.mp3",
"0|would you like a drink?": "lessons/12/tts/5d99e43d974e.m.mp3",
"0|yes, an orange juice, please.": "lessons/12/tts/5e97be50ec30.m.mp3",
"0|yes, can i have an orange juice, please?": "lessons/12/tts/d7e0a1b9939e.m.mp3",
"0|no, that's all. thank you.": "lessons/12/tts/a6ee737a63f5.m.mp3",
"0|that's sixteen pounds fifty-eight.": "lessons/12/tts/d0816c655d0a.m.mp3",
"0|here you are. keep the change.": "lessons/12/tts/bf8dc41adc9f.m.mp3",
"0|here's twenty pounds. keep the change, thanks.": "lessons/12/tts/c246557ec1d0.m.mp3",
"0|i'd like the grilled fish, please.": "lessons/12/tts/eb9b1b0beef1.m.mp3",
"0|can we have two glasses of mineral water, please?": "lessons/12/tts/74f982aa375f.m.mp3",
"0|two mineral waters, please.": "lessons/12/tts/5e4ec653ee3e.m.mp3",
"0|how much is the tomato soup?": "lessons/12/tts/9c53983e4000.m.mp3",
"0|can i have the bill, please?": "lessons/12/tts/0206958a843b.m.mp3",
"0|tomato soup, two pounds.": "lessons/12/tts/c1828f2d86cb.m.mp3",
"0|grilled fish and potatoes, six pounds twenty-five.": "lessons/12/tts/9f9bc77cd96f.m.mp3",
"0|thai chicken and rice, five pounds ninety-five.": "lessons/12/tts/9f0a18acf689.m.mp3",
"0|fresh orange juice, one pound twenty-five.": "lessons/12/tts/f9d3963a2b62.m.mp3"
});
/* TTS-CLIPS-END */
