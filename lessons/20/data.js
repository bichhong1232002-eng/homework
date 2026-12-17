/* ====== DỮ LIỆU BÀI 20 · SPEAKING PRACTICE: SHOPPING (Luyện nói: Mua sắm) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập (bài nói nhiều: speak = thu âm, giáo viên nghe) */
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

const VOCAB = [
 {w:"Shirt",ipa:"/ʃɜːt/",vi:"áo sơ mi",ex:"Do you have this shirt in a medium?",img:"Shirt"},
 {w:"Trousers / Pants",ipa:"/ˈtraʊ.zəz/ · /pænts/",vi:"quần dài (Anh-Anh / Anh-Mỹ)",ex:"These trousers are too long for me.",img:"Trousers",say:"Trousers. Pants."},
 {w:"Cap",ipa:"/kæp/",vi:"mũ lưỡi trai",ex:"I need a cap for my holiday trip.",img:"Cap"},
 {w:"Sneakers / Trainers",ipa:"/ˈsniː.kəz/ · /ˈtreɪ.nəz/",vi:"giày thể thao (Anh-Mỹ / Anh-Anh)",ex:"How much are these sneakers?",img:"Sneakers",say:"Sneakers. Trainers."},
 {w:"Glasses",ipa:"/ˈɡlɑː.sɪz/",vi:"kính mắt",ex:"These glasses look good on you!",img:"Glasses"},
 {w:"Smartwatch",ipa:"/ˈsmɑːt.wɒtʃ/",vi:"đồng hồ thông minh",ex:"This smartwatch is on sale today.",img:"Smartwatch"},
 {w:"Dress",ipa:"/dres/",vi:"váy liền, đầm",ex:"What do you think of this dress?",img:"Dress"},
 {w:"High heels",ipa:"/ˌhaɪ ˈhiːlz/",vi:"giày cao gót",ex:"Can I try on these high heels?",img:"High_heels"},
 {w:"Lipstick",ipa:"/ˈlɪp.stɪk/",vi:"son môi",ex:"This red lipstick is very popular.",img:"Lipstick"},
 {w:"Earrings",ipa:"/ˈɪə.rɪŋz/",vi:"bông tai, khuyên tai",ex:"These earrings are a great deal!",img:"Earrings"},
 {w:"Handbag / Purse",ipa:"/ˈhænd.bæɡ/ · /pɜːs/",vi:"túi xách tay (Anh-Anh / Anh-Mỹ)",ex:"I love this handbag. How much is it?",img:"Handbag",say:"Handbag. Purse."},
 {w:"Shopping cart",ipa:"/ˈʃɒp.ɪŋ kɑːt/",vi:"xe đẩy mua hàng",ex:"What can you see in the shopping cart?",img:"Shopping_cart"},
 {w:"Watermelon",ipa:"/ˈwɔː.təˌmel.ən/",vi:"dưa hấu",ex:"Is this watermelon ripe?",img:"Watermelon"},
 {w:"Pineapple",ipa:"/ˈpaɪnˌæp.əl/",vi:"quả dứa (thơm)",ex:"How much is the pineapple?",img:"Pineapple"},
 {w:"Lemon",ipa:"/ˈlem.ən/",vi:"quả chanh vàng",ex:"I need two lemons, please.",img:"Lemon"},
 {w:"Tomatoes",ipa:"/təˈmɑː.təʊz/",vi:"cà chua",ex:"How much are the tomatoes?",img:"Tomatoes"},
 {w:"Cabbage",ipa:"/ˈkæb.ɪdʒ/",vi:"bắp cải",ex:"This cabbage is very fresh.",img:"Cabbage"},
 {w:"Carrot",ipa:"/ˈkær.ət/",vi:"cà rốt",ex:"Can I have a kilo of carrots?",img:"Carrot"},
 {w:"Onion",ipa:"/ˈʌn.jən/",vi:"hành tây",ex:"I need some onions for dinner.",img:"Onion"},
 {w:"Corn",ipa:"/kɔːn/",vi:"ngô, bắp",ex:"Corn is cheap at the market.",img:"Corn"},
 {w:"Meat",ipa:"/miːt/",vi:"thịt",ex:"We need some meat for dinner tonight.",img:"Meat"},
 {w:"Fish",ipa:"/fɪʃ/",vi:"cá",ex:"How much is the fish?",img:"Fish"},
 {w:"Bread",ipa:"/bred/",vi:"bánh mì",ex:"Can I have a loaf of bread?",img:"Bread"},
 {w:"Fruit juice",ipa:"/ˈfruːt dʒuːs/",vi:"nước ép trái cây",ex:"Two bottles of fruit juice, please.",img:"Fruit_juice"},
 {w:"Yogurt",ipa:"/ˈjɒɡ.ət/",vi:"sữa chua",ex:"I eat yogurt every morning.",img:"Yogurt"},
 {w:"Fresh (adj)",ipa:"/freʃ/",vi:"tươi",ex:"The vegetables are very fresh today.",img:"Fresh",say:"Fresh"}
];

const PHR_CLOTHES = [
 ["Trong cửa hàng","We're just looking.","Chúng tôi chỉ xem thôi."],
 ["Trong cửa hàng","What do you think of this coat?","Bạn nghĩ sao về cái áo khoác này?"],
 ["Trong cửa hàng","It looks good on you!","Trông hợp với bạn đấy!"],
 ["Size & thử đồ","Can I try it on?","Tôi thử được không?"],
 ["Size & thử đồ","Do you have this coat in a small size?","Bạn có cái này cỡ nhỏ không? (S: small · M: medium · L: large)"],
 ["Size & thử đồ","The fitting rooms are over there.","Phòng thử đồ ở đằng kia."],
 ["Giá & thanh toán","How much is it?","Cái này bao nhiêu tiền?"],
 ["Giá & thanh toán","I'll take it.","Tôi sẽ lấy nó (quyết định mua)."],
 ["Giá & thanh toán","Can I pay in cash / by card / by bank transfer?","Tôi trả bằng tiền mặt / thẻ / chuyển khoản được không?"],
 ["Giá & thanh toán","Can I have a receipt?","Cho tôi xin biên lai nhé!"]
];
const PHR_FOOD = [
 ["Hỏi giá","How much is the fish?","Cá bao nhiêu tiền? (is + 1 thứ / không đếm được)"],
 ["Hỏi giá","How much are the tomatoes?","Cà chua bao nhiêu tiền? (are + số nhiều)"],
 ["Số lượng","One kilo of apples, please.","Cho tôi một cân táo."],
 ["Số lượng","Half a kilo of pork, please.","Cho tôi nửa cân thịt lợn."],
 ["Trả giá","Can we get it for $8?","8 đô được không?"],
 ["Trả giá","How about $9?","9 đô thì sao?"],
 ["Trả giá","Can you lower the price?","Bạn bớt giá được không?"],
 ["Quyết định","That's a great deal!","Giá hời đó!"],
 ["Quyết định","Let's take it!","Mua chỗ này đi!"],
 ["Thanh toán","I'll pay in cash.","Tôi sẽ trả bằng tiền mặt."],
 ["Thanh toán","Can I pay by card?","Tôi trả bằng thẻ được không?"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Shopping for Clothes",words:["Shirt","Trousers / Pants","Cap","Sneakers / Trainers","Glasses","Smartwatch","Dress","High heels","Lipstick","Earrings","Handbag / Purse"]},
 {type:"phrases",c:"lav",title:"Shopping for Clothes · Mẫu câu",phrases:PHR_CLOTHES},
 {type:"dialogs",c:"sky",title:"Role play 1 · Buying clothes for the holiday trip",groups:[
   {title:"Student A = Customer · Student B = Shop assistant (item · colour · size · price · payment)",lines:[
    ["Assistant","Hi! Can I help you?"],["Customer","Yes, please. I'm looking for a cap for my holiday trip."],
    ["Assistant","What colour would you like?"],["Customer","Blue, please."],
    ["Assistant","What do you think of this one?"],["Customer","It's nice. Can I try it on?"],
    ["Assistant","Sure. It looks good on you!"],["Customer","Thanks. How much is it?"],
    ["Assistant","It's fifteen dollars."],["Customer","OK, I'll take it. Can I pay by card?"],
    ["Assistant","Of course. Here's your receipt."]]}
 ]},
 {type:"vocab",c:"mint",title:"Vocabulary · Shopping for Food & Drink",words:["Shopping cart","Watermelon","Pineapple","Lemon","Tomatoes","Cabbage","Carrot","Onion","Corn","Meat","Fish","Bread","Fruit juice","Yogurt","Fresh (adj)"]},
 {type:"table",c:"lemon",title:"At the farmers market · Ở chợ nông sản",table:{head:["Từ","Nghĩa","Ví dụ"],rows:[["fresh (adj)","tươi","These vegetables are very fresh."],["ripe (adj)","chín","Is this watermelon ripe?"],["pick (v)","hái","We pick the fruit every morning."]]}},
 {type:"phrases",c:"peach",title:"Shopping for Food & Drink · Mẫu câu",phrases:PHR_FOOD},
 {type:"dialogs",c:"sky",title:"Role play 2 · Buying food for dinner tonight",groups:[
   {title:"Student A = Customer · Student B = Seller (quantities · asking prices · bargaining · payment)",lines:[
    ["Seller","Good morning! Everything is fresh today."],["Customer","How much are the tomatoes?"],
    ["Seller","Two dollars a kilo."],["Customer","One kilo of tomatoes, please. And how much is the fish?"],
    ["Seller","Ten dollars."],["Customer","That's a bit expensive. Can I get it for eight dollars?"],
    ["Seller","How about nine?"],["Customer","OK, that's a great deal! I'll take it."],
    ["Seller","That's eleven dollars altogether."],["Customer","I'll pay in cash. Here you are."]]}
 ]},
 {type:"images",c:"mint",title:"Speaking · What can you see at the market?",images:[{src:"Market.jpg",alt:"Ở chợ"}],note:"Nói 4–5 câu: Bạn thấy gì ở chợ? Người ta đang mua gì? Dùng There is / There are…, He's buying…"}
];

const AUD_SHOP = [{label:"In a clothes shop",src:"audio/clothes_shop.mp3"}];
const AUD_MARKET = [{label:"At a market",src:"audio/market.mp3"}];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng qua hình ảnh",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen and repeat out loud.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe rồi đọc to theo.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn từ đúng",d:"Choose the correct word for each picture.",dvi:"Chọn tên gọi đúng cho mỗi hình.",items:[
   {t:"mcq",id:"1b1",img:"Cap",q:"What's this?",o:["Cap","Glasses","Handbag","Shirt"],a:0,e:"Cap = mũ lưỡi trai."},
   {t:"mcq",id:"1b2",img:"Glasses",q:"What are these?",o:["Earrings","Glasses","Sneakers","Lipstick"],a:1,e:"Glasses = kính mắt (luôn ở dạng số nhiều)."},
   {t:"mcq",id:"1b3",img:"Earrings",q:"What are these?",o:["Earrings","High heels","Smartwatch","Cap"],a:0,e:"Earrings = bông tai."},
   {t:"mcq",id:"1b4",img:"Lipstick",q:"What's this?",o:["Yogurt","Smartwatch","Lipstick","Lemon"],a:2,e:"Lipstick = son môi."},
   {t:"mcq",id:"1b5",img:"Smartwatch",q:"What's this?",o:["Glasses","Smartwatch","Handbag","Earrings"],a:1,e:"Smartwatch = đồng hồ thông minh."},
   {t:"mcq",id:"1b6",img:"Cabbage",q:"What's this?",o:["Onion","Cabbage","Corn","Lemon"],a:1,e:"Cabbage = bắp cải."},
   {t:"mcq",id:"1b7",img:"Pineapple",q:"What's this?",o:["Watermelon","Lemon","Pineapple","Carrot"],a:2,e:"Pineapple = quả dứa (thơm)."},
   {t:"mcq",id:"1b8",img:"Corn",q:"What's this?",o:["Corn","Carrot","Bread","Fish"],a:0,e:"Corn = ngô, bắp."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với từ",d:"Tap a picture on the left, then tap the correct word on the right.",dvi:"Bấm một hình ở cột trái, rồi bấm từ đúng ở cột phải.",items:[
   {t:"match",id:"1c",pairs:["Watermelon","Lemon","Onion","Carrot","Bread","Fruit juice"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"earrings",img:"Earrings"},
   {t:"scramble",id:"1d2",word:"cabbage",img:"Cabbage"},
   {t:"scramble",id:"1d3",word:"pineapple",img:"Pineapple"},
   {t:"scramble",id:"1d4",word:"glasses",img:"Glasses"},
   {t:"scramble",id:"1d5",word:"yogurt",img:"Yogurt"},
   {t:"scramble",id:"1d6",word:"onion",img:"Onion"}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"tomatoes",q:"",ans:["tomatoes"],e:"tomatoes = cà chua (số nhiều thêm -es)."},
   {t:"type",id:"1e2",say:"watermelon",q:"",ans:["watermelon","water melon"],e:"watermelon = dưa hấu."},
   {t:"type",id:"1e3",say:"lipstick",q:"",ans:["lipstick","lip stick"],e:"lipstick = son môi."},
   {t:"type",id:"1e4",say:"smartwatch",q:"",ans:["smartwatch","smart watch"],e:"smartwatch = đồng hồ thông minh."},
   {t:"type",id:"1e5",say:"receipt",q:"",ans:["receipt"],e:"receipt = biên lai, hóa đơn. Chú ý: chữ p không đọc."},
   {t:"type",id:"1e6",say:"fitting room",q:"",ans:["fitting room","fitting rooms"],e:"fitting room = phòng thử đồ (fitting có 2 chữ t)."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"We're just looking.",q:"“We're just looking.”",o:["Chúng tôi đang tìm đồ.","Chúng tôi chỉ xem thôi.","Chúng tôi sẽ mua cái này."],a:1,e:"just looking = chỉ xem thôi (chưa định mua)."},
   {t:"mcq",id:"1f2",say:"It looks good on you!",q:"“It looks good on you!”",o:["Trông hợp với bạn đấy!","Bạn nhìn kỹ đi!","Cái này tốt cho bạn đấy!"],a:0,e:"look good on + người = mặc vào trông đẹp, hợp."},
   {t:"mcq",id:"1f3",say:"That's a great deal!",q:"“That's a great deal!”",o:["Nhiều quá!","Đắt quá!","Giá hời đó!"],a:2,e:"a great deal = món hời, giá tốt."},
   {t:"type",id:"1f4",q:"Cái này bao nhiêu tiền?",ans:alt("How much is {it|this|this one}","How much does {it|this|this one} cost"),e:"How much is it? (1 món đồ)"},
   {t:"type",id:"1f5",q:"Tôi thử được không?",ans:alt("{Can|Could|May} I try {it|this|this one} on{| please}","{Can|Could|May} I try on {this|this one}{| please}"),e:"try on = mặc thử. Đại từ it đứng giữa: try it on."},
   {t:"type",id:"1f6",q:"Tôi trả bằng thẻ được không?",ans:alt("{Can|Could|May} I pay by {card|credit card|bank card}{| please}","{Can|Could|May} I pay with {a card|my card|a credit card}{| please}"),e:"pay by card = trả bằng thẻ."},
   {t:"type",id:"1f7",q:"Cho tôi xin biên lai nhé!",ans:alt("{Can|Could|May} I {have|get} {a|the} receipt{| please}","{Please give me|Give me} {a|the} receipt{| please}","{A|The} receipt{,|} please"),e:"Can I have a receipt, please?"},
   {t:"mcq",id:"1f8",say:"My sister is tall and slim, so this dress looks great on her.",q:"“My sister is tall and slim, so this dress looks great on her.”",o:["Em gái tôi cao và mảnh mai, nên chiếc váy này rất hợp với em ấy.","Em gái tôi muốn mua một chiếc váy dài.","Chiếc váy này quá rộng với em gái tôi."],a:0,e:"tall and slim (Bài 16) = cao và mảnh mai. look great on = mặc rất hợp."},
   {t:"mcq",id:"1f9",say:"I'm cooking dinner tonight, so I need half a kilo of pork and some fresh vegetables.",q:"“I'm cooking dinner tonight, so I need half a kilo of pork and some fresh vegetables.”",o:["Tối qua tôi đã nấu thịt lợn và rau.","Tối nay tôi nấu bữa tối, nên tôi cần nửa cân thịt lợn và ít rau tươi.","Tôi không thích ăn thịt lợn và rau."],a:1,e:"I'm cooking dinner (Bài 18: cook dinner). half a kilo = nửa cân. fresh = tươi."},
   {t:"type",id:"1f10",q:"Tôi đang tìm một đôi giày thể thao cho bố tôi.",ans:alt("{I am|I'm} looking for {a pair of|some} {sneakers|trainers} for my {father|dad}","{I am|I'm} looking for {sneakers|trainers} for my {father|dad}"),e:"I'm looking for a pair of sneakers for my father. (sneakers – Bài 19, đang làm gì – Bài 18)"},
   {t:"type",id:"1f11",q:"Mẹ tôi đang đi chợ. Mẹ đang mua cà chua và hành tây.",ans:alt("My {mother|mum|mom} {is|'s} {going to the market|at the market|going shopping|shopping|shopping at the market}{.| and} {she is|she's} buying {|some }tomatoes and {|some }onions"),e:"My mother is going to the market. She's buying tomatoes and onions. (thì hiện tại tiếp diễn – Bài 18)"},
   {t:"type",id:"1f12",q:"Anh ấy lười đi siêu thị, nên anh ấy thích mua sắm trực tuyến hơn.",ans:alt("{He is|He's} too lazy to go to the supermarket{,|} so he prefers {shopping online|online shopping|to shop online|buying things online}","{He is|He's} lazy{,|} so he prefers {shopping online|online shopping|to shop online|buying things online} to going to the supermarket","{He is|He's} {lazy|too lazy} to go to the supermarket{,|} so he prefers {shopping online|online shopping|to shop online|buying things online}"),e:"He's too lazy to go to the supermarket, so he prefers shopping online. (lazy – Bài 16, prefer + V-ing – Bài 19)"}
  ]}
 ]},

 {id:"p2",c:"lav",n:"2",t:"Useful Structures",tvi:"Mẫu câu khi đi mua sắm",tag:"Cơ bản",short:"Structures",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"How much is + one thing / uncountable noun",vi:"Hỏi giá 1 món hoặc danh từ không đếm được",ex:"How much is the fish?"},
   {en:"How much are + plural noun",vi:"Hỏi giá danh từ số nhiều",ex:"How much are the tomatoes?"},
   {en:"pay in cash · pay by card · pay by bank transfer",vi:"trả bằng tiền mặt (in) · thẻ (by) · chuyển khoản (by)",ex:"Can I pay by bank transfer?"},
   {en:"a kilo of · half a kilo of · a bottle of · a loaf of",vi:"một cân · nửa cân · một chai · một ổ (bánh mì)",ex:"Half a kilo of pork, please."},
   {en:"Can I get it for…? · How about…?",vi:"Trả giá: … được không? · … thì sao?",ex:"Can we get it for eight dollars?"},
   {en:"I'll take it / them. (NOT I take it)",vi:"Quyết định mua: dùng will ('ll)",ex:"OK, I'll take it."},
   {en:"try it on · try them on",vi:"mặc thử: it (1 món), them (quần, giày, kính…)",ex:"Can I try them on?"},
   {en:"Do you have this in + size / colour?",vi:"Hỏi có size / màu khác không",ex:"Do you have this coat in a small size?"},
   {en:"It looks good on you. · It suits you.",vi:"Khen ai mặc đẹp, hợp",ex:"That dress looks good on you!"}
  ],items:[
   {t:"mcq",id:"2a",q:"How much ___ the tomatoes?",o:["is","are","do"],a:1,e:"tomatoes số nhiều → are."},
   {t:"mcq",id:"2b",q:"How much ___ the fish?",o:["is","are","does"],a:0,e:"the fish (con cá / phần cá) → is."},
   {t:"mcq",id:"2c",q:"Can I pay ___ cash?",o:["by","in","with"],a:1,e:"pay in cash = trả bằng tiền mặt."},
   {t:"mcq",id:"2d",q:"Can I pay ___ bank transfer?",o:["in","on","by"],a:2,e:"pay by card / by bank transfer."},
   {t:"mcq",id:"2e",q:"I'd like half ___ kilo of pork, please.",o:["a","the","one"],a:0,e:"half a kilo = nửa cân."},
   {t:"mcq",id:"2f",q:"Can I have a ___ of bread?",o:["bottle","kilo","loaf"],a:2,e:"a loaf of bread = một ổ bánh mì."},
   {t:"mcq",id:"2g",q:"It's perfect. OK, I ___ it!",o:["take","'ll take","am take"],a:1,e:"Quyết định mua ngay lúc nói → I'll take it."},
   {t:"mcq",id:"2h",q:"These sneakers are nice. Can I try ___ on?",o:["it","them","they"],a:1,e:"sneakers số nhiều → try them on."},
   {t:"mcq",id:"2i",q:"Do you have this coat ___ a small size?",o:["in","on","at"],a:0,e:"in + size / colour: in a small size, in blue."},
   {t:"mcq",id:"2j",q:"That dress looks good ___ you!",o:["in","on","for"],a:1,e:"look good on + người."},
   {t:"mcq",id:"2k",q:"A: Can we get it for $8?  B: Sorry, I can't. ___ $9?",o:["How much","How about","How many"],a:1,e:"How about…? = … thì sao? (đưa ra giá khác)."},
   {t:"mcq",id:"2l",q:"Two ___ of fruit juice, please.",o:["bottles","kilos","loaves"],a:0,e:"a bottle of juice / water = một chai."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Shopping in London",tvi:"Nghe: Đi mua sắm ở London",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · In a clothes shop: what does Carlos buy?",subvi:"Ở cửa hàng quần áo: Carlos mua gì?",d:"Carlos is from Spain. He is visiting London, and goes shopping. Listen to the conversation. Does he buy each item? Choose Yes or No.",dvi:"Carlos đến từ Tây Ban Nha. Anh ấy đang đi du lịch London và đi mua sắm. Nghe hội thoại: anh ấy có mua món đồ này không? Chọn Yes (có) hoặc No (không).",audioTitle:"🎧 Listen:",audio:AUD_SHOP,items:[
   {t:"mcq",id:"3a1",q:"a shirt",o:["Yes","No"],a:0,compact:true,e:"Có: I will take the shirt as well."},
   {t:"mcq",id:"3a2",q:"a pair of shorts",o:["Yes","No"],a:1,compact:true,e:"Không: hội thoại không nhắc đến quần short."},
   {t:"mcq",id:"3a3",q:"a suit",o:["Yes","No"],a:1,compact:true,e:"Không: anh ấy không mua bộ com-lê (suit)."},
   {t:"mcq",id:"3a4",q:"a jacket",o:["Yes","No"],a:0,compact:true,e:"Có: Really? Well, OK then. I'll take it. (cái áo khoác da)"},
   {t:"mcq",id:"3a5",q:"a pair of jeans",o:["Yes","No"],a:1,compact:true,e:"Không: anh ấy không mua quần jeans."}
  ]},
  {sub:"3B · Listen again and answer the questions",subvi:"Nghe lại và trả lời câu hỏi",d:"Write short answers.",dvi:"Viết câu trả lời ngắn.",audioTitle:"🎧 Listen:",audio:AUD_SHOP,items:[
   {t:"type",id:"3b1",q:"a. When does the sale finish?",ans:alt("today","{it|the sale} {finishes|ends} today","today is the last day","{it is|it's} today","{today's|it's} the last day"),e:"Today's the last day. → Hôm nay là ngày cuối."},
   {t:"type",id:"3b2",q:"b. How much does the shirt cost?",ans:alt("{£20|20|20 pounds|twenty pounds|twenty|£ 20}","{it|the shirt} {costs|is} {£20|20|20 pounds|twenty pounds}{| in the sale}","{it's|it is} {£20|20 pounds|twenty pounds}{| in the sale}"),e:"It's £20 in the sale. The normal price is £40."},
   {t:"type",id:"3b3",q:"c. Is the jacket in the sale?",ans:alt("yes","yes{,|} it is","yes{,|} {it's|it is} half price","yes{,|} half price"),e:"That's half price too. → Có, cũng giảm nửa giá."},
   {t:"type",id:"3b4",q:"d. What is the jacket made of?",ans:alt("leather","{it is|it's} {leather|made of leather}"),e:"It's leather. (da thật)"},
   {t:"type",id:"3b5",q:"e. Where is the jacket from?",ans:alt("Italy","{it is|it's} {from|made in} Italy","made in Italy"),e:"…made in Italy. (sản xuất ở Ý)"},
   {t:"type",id:"3b6",q:"f. Does Carlos try on the shirt?",ans:alt("no","no{,|} he {doesn't|does not}","no{,|} he {tries|tried} on the jacket"),e:"Không. Anh ấy chỉ mặc thử áo khoác (Would you like to try it on? – the jacket). Người bán nói chiếc áo sơ mi chắc chắn vừa."},
   {t:"type",id:"3b7",q:"g. What size is the shirt?",ans:alt("{|a |size }medium","M","size M","{it is|it's} {|a }medium"),e:"It's a medium. (cỡ M)"},
   {t:"type",id:"3b8",q:"h. How much does Carlos spend?",ans:alt("{£140|140|140 pounds|a hundred and forty pounds|one hundred and forty pounds|£ 140}","he spends {£140|140 pounds|a hundred and forty pounds}"),hint:"shirt + jacket",e:"£20 (shirt) + £120 (jacket) = £140."}
  ]},
  {sub:"3C · Complete the expressions",subvi:"Nghe lại và hoàn thành các mẫu câu",d:"Listen again and write ONE word in each gap.",dvi:"Nghe lại và điền MỘT từ vào mỗi chỗ trống.",audioTitle:"🎧 Listen:",audio:AUD_SHOP,items:[
   {t:"type",id:"3c1",q:"a. Do you need any ____?",ans:["help"],e:"Do you need any help? = Bạn có cần giúp gì không?"},
   {t:"type",id:"3c2",q:"b. I'm just ____.",ans:["looking"],e:"I'm just looking. = Tôi chỉ xem thôi."},
   {t:"type",id:"3c3",q:"c. How ____ is it?",ans:["much"],e:"How much is it? = Cái này bao nhiêu tiền?"},
   {t:"type",id:"3c4",q:"d. Would you like to ____ it on?",ans:["try"],e:"Would you like to try it on? = Bạn có muốn mặc thử không?"},
   {t:"type",id:"3c5",q:"e. OK then. I'll ____ it.",ans:["take"],e:"I'll take it. = Tôi sẽ lấy nó (quyết định mua)."}
  ]},
  {sub:"3D · At a market: True or False?",subvi:"Ở chợ: Đúng hay sai?",d:"Kumiko is from Japan. She is shopping at a market in London. Listen and choose True or False for each statement.",dvi:"Kumiko đến từ Nhật Bản. Cô ấy đang mua sắm ở một khu chợ tại London. Nghe và chọn Đúng (True) hay Sai (False).",audioTitle:"🎧 Listen:",audio:AUD_MARKET,items:[
   {t:"mcq",id:"3d1",q:"Kumiko wants to buy a coat.",o:["True","False"],a:0,compact:true,e:"Đúng: Excuse me. How much is that coat?"},
   {t:"mcq",id:"3d2",q:"It costs £130.",o:["True","False"],a:1,compact:true,e:"Sai: It's a hundred and twenty quid (£120)."},
   {t:"mcq",id:"3d3",q:"It's made of leather.",o:["True","False"],a:1,compact:true,e:"Sai: That's 100% pure wool (len)."},
   {t:"mcq",id:"3d4",q:"It's from France.",o:["True","False"],a:0,compact:true,e:"Đúng: From one of the top designers in Paris."},
   {t:"mcq",id:"3d5",q:"She thinks it's a bargain.",o:["True","False"],a:1,compact:true,e:"Sai: Kumiko nói it's a little expensive. Người bán mới nói It's a bargain!"},
   {t:"mcq",id:"3d6",q:"The man says it's half price.",o:["True","False"],a:1,compact:true,e:"Sai: Người bán nói giá bình thường trong cửa hàng là £300, không nói half price (nửa giá)."},
   {t:"mcq",id:"3d7",q:"She decides to buy it for £100.",o:["True","False"],a:0,compact:true,e:"Đúng: you can have it for a hundred… £100. OK."},
   {t:"mcq",id:"3d8",q:"She pays by credit card.",o:["True","False"],a:1,compact:true,e:"Sai: Sorry, dear. Cash only. (chỉ nhận tiền mặt)"}
  ]},
  {sub:"3E · Dictation: fill in the missing words",subvi:"Nghe chép chính tả: điền từ còn thiếu",d:"Listen again and write ONE missing word in each gap.",dvi:"Nghe lại và điền MỘT từ còn thiếu vào mỗi chỗ trống.",audioTitle:"🎧 Listen:",audio:AUD_MARKET,items:[
   {t:"type",id:"3e1",q:"Kumiko: Excuse me. How much is that ____?",ans:["coat"],e:"How much is that coat?"},
   {t:"type",id:"3e2",q:"Stallholder: It's a hundred and twenty ____.",ans:["quid","pounds"],e:"quid = pound (tiếng lóng của người Anh). £120."},
   {t:"type",id:"3e3",q:"Stallholder: Do you want to ____ it on?",ans:["try"],e:"try it on = mặc thử."},
   {t:"type",id:"3e4",q:"Stallholder: It ____ you. You look great.",ans:["suits"],e:"It suits you = hợp với bạn."},
   {t:"type",id:"3e5",q:"Stallholder: That's 100% pure ____.",ans:["wool"],e:"wool = len."},
   {t:"type",id:"3e6",q:"Stallholder: From one of the top ____ in Paris.",ans:["designers"],e:"designers = nhà thiết kế."},
   {t:"type",id:"3e7",q:"Kumiko: It's very nice, but it's a little ____.",ans:["expensive"],e:"a little expensive = hơi đắt."},
   {t:"type",id:"3e8",q:"Stallholder: No it's not! It's a ____.",ans:["bargain"],e:"a bargain = món hời."},
   {t:"type",id:"3e9",q:"Stallholder: The ____ price for that in the shops is three hundred quid.",ans:["normal"],e:"normal price = giá bình thường."},
   {t:"type",id:"3e10",q:"Kumiko: But I think maybe it's too ____ for me.",ans:["big"],e:"too big = quá rộng."},
   {t:"type",id:"3e11",q:"Stallholder: It ____ you perfectly. Don't worry.",ans:["fits"],e:"fit = vừa (kích cỡ). It fits you perfectly = vừa khít."},
   {t:"type",id:"3e12",q:"Stallholder: That's a special ____, only for you.",ans:["offer"],e:"a special offer = ưu đãi đặc biệt."},
   {t:"type",id:"3e13",q:"Kumiko: Can I pay by ____ card?",ans:["credit"],e:"credit card = thẻ tín dụng."},
   {t:"type",id:"3e14",q:"Stallholder: Sorry, dear. ____ only.",ans:["cash"],e:"Cash only = chỉ nhận tiền mặt."}
  ]},
  {sub:"3F · Did you notice?",subvi:"Bạn có để ý không?",items:[
   {t:"mcq",id:"3f1",q:"Kumiko says “I take it!”. What would a native speaker say?",qvi:"Kumiko nói “I take it!”. Người bản xứ sẽ nói thế nào?",o:["I'll take it.","I taking it.","I took it."],a:0,e:"Quyết định mua ngay lúc nói → I'll take it."},
   {t:"mcq",id:"3f2",q:"What does “quid” mean?",qvi:"“quid” nghĩa là gì?",o:["bảng Anh (pound)","đô la","đồng xu"],a:0,e:"quid = pound, cách nói thân mật ở Anh. a hundred quid = £100."}
  ]},
  {sub:"3G · Speak: retell the story",subvi:"Nói: kể lại câu chuyện",d:"Tell Kumiko's story in 4–5 sentences. Record yourself.",dvi:"Kể lại câu chuyện của Kumiko bằng 4–5 câu và thu âm.",items:[
   {t:"speak",id:"3g1",q:"What does Kumiko buy? How much is it? Where is it from? How does she pay?",qvi:"Kumiko mua gì? Giá bao nhiêu? Từ đâu? Cô ấy trả tiền thế nào?",model:["Kumiko is shopping at a market in London. She wants to buy a coat. It's a hundred and twenty pounds, but the man gives her a special offer: a hundred pounds. The coat is made of wool and it's from Paris. She wants to pay by credit card, but she can't. It's cash only."]}
  ]}
 ]},

 {id:"p4",c:"lemon",n:"4",t:"Understanding Numbers and Prices",tvi:"Nghe và nói số, giá tiền",tag:"Số & giá",short:"Prices",blocks:[
  {sub:"4A · How do you say it?",subvi:"Đọc giá tiền thế nào?",d:"Choose the correct way to say each price.",dvi:"Chọn cách đọc đúng cho mỗi giá tiền.",items:[
   {t:"mcq",id:"4a1",q:"£120",o:["a hundred and twenty pounds","a hundred and twelve pounds","one hundred twenty pound"],a:0,e:"£120 = a hundred and twenty pounds (người Anh thêm and sau hundred; pounds có s)."},
   {t:"mcq",id:"4a2",q:"£3.50",o:["three point fifty pounds","three pounds fifty","three fifty pound"],a:1,e:"£3.50 = three pounds fifty (hoặc three fifty)."},
   {t:"mcq",id:"4a3",q:"$8.99",o:["eight dollars ninety-nine","eighty-nine dollars nine","eight point ninety-nine dollar"],a:0,e:"$8.99 = eight dollars ninety-nine (hoặc eight ninety-nine)."},
   {t:"mcq",id:"4a4",q:"50p",o:["fifty pence","fifty pounds","five pence"],a:0,e:"p = pence (xu Anh). 50p = fifty pence / fifty p."},
   {t:"mcq",id:"4a5",q:"250,000 VND",o:["two hundred fifty thousands dong","two hundred and fifty thousand dong","twenty-five thousand dong"],a:1,e:"thousand không thêm s sau số: two hundred and fifty thousand."},
   {t:"mcq",id:"4a6",q:"1,500,000 VND",o:["one million five hundred thousand dong","fifteen million dong","one million fifty thousand dong"],a:0,e:"1,500,000 = one million five hundred thousand (hoặc one and a half million)."}
  ]},
  {sub:"4B · Listen and choose the price",subvi:"Nghe và chọn giá đúng",d:"Tap 🔊 and choose the price you hear.",dvi:"Bấm 🔊 và chọn giá bạn nghe được.",noPrompt:true,items:[
   {t:"mcq",id:"4b1",say:"It's thirteen pounds.",q:"",o:["£13","£30","£3"],a:0,compact:true,e:"thirTEEN (13): nhấn ở cuối. THIRty (30): nhấn ở đầu."},
   {t:"mcq",id:"4b2",say:"That's twenty-four ninety-nine.",q:"",o:["£24.99","£20.49","£24.90"],a:0,compact:true,e:"twenty-four ninety-nine = 24.99."},
   {t:"mcq",id:"4b3",say:"It's a hundred and twenty quid.",q:"",o:["£112","£120","£220"],a:1,compact:true,e:"a hundred and twenty quid = £120 (quid = pound)."},
   {t:"mcq",id:"4b4",say:"Two hundred and eighty thousand dong, please.",q:"",o:["218,000","208,000","280,000"],a:2,compact:true,e:"two hundred and eighty thousand = 280,000."},
   {t:"mcq",id:"4b5",say:"They're seventeen pounds fifty.",q:"",o:["£70.50","£17.50","£17.15"],a:1,compact:true,e:"seventeen pounds fifty = £17.50."},
   {t:"mcq",id:"4b6",say:"The pineapples are two for five dollars.",q:"",o:["$2.05","$25","2 for $5"],a:2,compact:true,e:"two for five dollars = 2 quả 5 đô."}
  ]},
  {sub:"4C · Listen and write the number",subvi:"Nghe và viết số",d:"Tap 🔊 and write the price or number in figures (e.g. 15, 3.50, 120000).",dvi:"Bấm 🔊 và viết giá / con số bằng chữ số (ví dụ: 15, 3.50, 120000).",noPrompt:true,items:[
   {t:"type",id:"4c1",say:"It's sixty pounds.",q:"",ans:["60","£60","60 pounds","sixty","sixty pounds"],e:"sixty = 60. Đừng nhầm với sixteen (16)."},
   {t:"type",id:"4c2",say:"The total is eighty-five dollars.",q:"",ans:["85","$85","85 dollars","85$","eighty-five","eighty five"],e:"eighty-five = 85."},
   {t:"type",id:"4c3",say:"This shirt is nineteen ninety-nine.",q:"",ans:["19.99","£19.99","$19.99","19,99","19.99$"],e:"nineteen ninety-nine = 19.99."},
   {t:"type",id:"4c4",say:"That's three hundred and fifty thousand dong.",q:"",ans:["350000","350,000","350.000","350 000","350000 dong","350,000 dong","350.000 dong","350k"],e:"three hundred and fifty thousand = 350,000."},
   {t:"type",id:"4c5",say:"I'd like two and a half kilos of potatoes.",q:"",ans:["2.5","2,5","2 1/2","two and a half","2.5 kilos","2.5 kg","2,5 kg"],e:"two and a half kilos = 2.5 kg (hai cân rưỡi)."},
   {t:"type",id:"4c6",say:"Fifteen dollars each.",q:"",ans:["15","$15","15$","15 dollars","fifteen"],e:"fifTEEN (15) – nhấn âm cuối. FIFty (50) – nhấn âm đầu."}
  ]},
  {sub:"4D · Say the prices out loud",subvi:"Đọc to giá tiền",d:"Say the prices out loud and record yourself. Then compare with the examples.",dvi:"Đọc to các giá tiền và thu âm. Sau đó so sánh với câu mẫu.",items:[
   {t:"speak",id:"4d1",q:"£15 · £50 · £3.99 · $120 · 50p",model:["Fifteen pounds. Fifty pounds. Three ninety-nine. A hundred and twenty dollars. Fifty pence."]},
   {t:"speak",id:"4d2",q:"1 kg of apples: 45,000 VND · ½ kg of pork: 70,000 VND · 2 bottles of fruit juice: 36,000 VND",model:["One kilo of apples is forty-five thousand dong. Half a kilo of pork is seventy thousand dong. Two bottles of fruit juice are thirty-six thousand dong."]},
   {t:"speak",id:"4d3",q:"Ask the price, then answer: tomatoes · 25,000 VND a kilo",qvi:"Hỏi giá rồi tự trả lời: cà chua 25.000 đồng một cân",model:["How much are the tomatoes? They're twenty-five thousand dong a kilo."]}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Translation Practice",tvi:"Luyện dịch: viết và nói",tag:"Dịch",short:"Translation",blocks:[
  {sub:"5A · Write in English",subvi:"Dịch các câu dưới đây sang tiếng Anh",items:[
   {t:"type",id:"9a1",q:"Bạn có cái áo khoác này cỡ nhỏ không?",ans:alt("Do you have this {coat|jacket} in {a small size|small|a small|size S|an S|S}","Have you got this {coat|jacket} in {a small size|small|a small|size S}","Is there {a small size|a small} {in this coat|in this jacket|of this coat|of this jacket|for this coat|for this jacket}"),e:"Do you have this coat in a small size?"},
   {t:"type",id:"9a2",q:"Phòng thử đồ ở đằng kia.",ans:alt("The fitting {room is|rooms are} {over there|there}"),e:"The fitting rooms are over there."},
   {t:"type",id:"9a3",q:"Được rồi, tôi sẽ lấy cái này.",ans:alt("{OK|Okay|All right|Alright|Right|Fine} {I'll|I will} take {it|this|this one}"),e:"OK, I'll take it. (không nói I take it)"},
   {t:"type",id:"9a4",q:"Quả dưa hấu này chín chưa?",ans:alt("Is this watermelon ripe{| yet}","Is the watermelon ripe{| yet}"),e:"ripe = chín."},
   {t:"type",id:"9a5",q:"Cho tôi một cân táo.",ans:alt("{Can I have|Could I have|Can I get|Could I get|I'd like|I would like|Give me} {a|one} {kilo|kilogram|kg} of apples{| please}","{A|One} {kilo|kilogram|kg} of apples{| please}"),e:"One kilo of apples, please."},
   {t:"type",id:"9a6",q:"9 đô thì sao?",ans:alt("{How|What} about {9|nine|9 dollars|nine dollars|$9|9$}"),e:"How about 9 dollars?"},
   {t:"type",id:"9a7",q:"Bạn bớt giá được không?",ans:alt("{Can|Could} you lower the price{| please| a little| a bit}","{Can|Could} you {give me|make me} a {discount|better price}{| please}","{Can|Could} you make it cheaper{| please}"),e:"Can you lower the price?"},
   {t:"type",id:"9a8",q:"Tôi sẽ trả bằng tiền mặt.",ans:alt("{I'll|I will} pay {in cash|cash|by cash}"),e:"I'll pay in cash. (in cash hay dùng hơn by cash)"}
  ]},
  {sub:"5B · Say it in English",subvi:"Nói câu bằng tiếng Anh",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",dvi:"Đọc câu tiếng Việt, nói to câu đó bằng tiếng Anh và thu âm. Sau đó bấm “See examples” để kiểm tra.",items:[
   {t:"speak",id:"9b1",q:"Chúng tôi chỉ xem thôi, cảm ơn.",model:["We're just looking, thanks."]},
   {t:"speak",id:"9b2",q:"Bạn nghĩ sao về cái váy này?",model:["What do you think of this dress?"]},
   {t:"speak",id:"9b3",q:"Cái váy này trông rất hợp với bạn!",model:["This dress looks great on you!","This dress really suits you!"]},
   {t:"speak",id:"9b4",q:"Tôi trả bằng chuyển khoản được không?",model:["Can I pay by bank transfer?"]},
   {t:"speak",id:"9b5",q:"Cà chua bao nhiêu tiền một cân?",model:["How much are the tomatoes a kilo?","How much is a kilo of tomatoes?"]},
   {t:"speak",id:"9b6",q:"8 đô được không?",model:["Can I get it for eight dollars?","Can we get it for eight dollars?"]},
   {t:"speak",id:"9b7",q:"Giá hời đó! Mua đi!",model:["That's a great deal! Let's take it!"]},
   {t:"speak",id:"9b8",q:"Cho tôi nửa cân thịt lợn và hai cân cà rốt.",model:["Can I have half a kilo of pork and two kilos of carrots, please?"]},
   {t:"speak",id:"9b9",q:"Chị gái tôi đang thử một đôi giày cao gót màu đỏ.",model:["My sister is trying on a pair of red high heels."]},
   {t:"speak",id:"9b10",q:"Anh ấy cao và vạm vỡ, nên anh ấy cần áo sơ mi cỡ lớn.",model:["He's tall and muscular, so he needs a large shirt.","He's tall and muscular, so he needs a shirt in a large size."]}
  ]}
 ]},

 {id:"p6",c:"pink",n:"6",t:"Speaking 1: In a Clothes Shop",tvi:"Luyện nói 1: Ở cửa hàng quần áo",tag:"Nói 🎙",short:"Speaking 1",blocks:[
  {sub:"6A · Useful phrases",subvi:"Mẫu câu hữu ích",d:"Tap 🔊, listen and repeat out loud.",dvi:"Bấm 🔊 để nghe và đọc to theo.",phrases:PHR_CLOTHES},
  {sub:"6B · Listen and repeat",subvi:"Nghe và nhắc lại",d:"Tap 🔊 and listen. Then tap ⏺ Record and say the sentences. Listen to yourself and compare.",dvi:"Bấm 🔊 để nghe. Sau đó bấm ⏺ Record và nói lại các câu. Nghe lại giọng mình và so sánh.",items:[
   {t:"speak",id:"7b1",say:"We're just looking, thanks.",q:"We're just looking, thanks.",model:["We're just looking, thanks."]},
   {t:"speak",id:"7b2",say:"What do you think of this coat? It looks good on you!",q:"What do you think of this coat? It looks good on you!",model:["What do you think of this coat? It looks good on you!"]},
   {t:"speak",id:"7b3",say:"Do you have this coat in a small size? Can I try it on?",q:"Do you have this coat in a small size? Can I try it on?",model:["Do you have this coat in a small size? Can I try it on?"]},
   {t:"speak",id:"7b4",say:"How much is it? OK, I'll take it.",q:"How much is it? OK, I'll take it.",model:["How much is it? OK, I'll take it."]},
   {t:"speak",id:"7b5",say:"Can I pay by bank transfer? Can I have a receipt, please?",q:"Can I pay by bank transfer? Can I have a receipt, please?",model:["Can I pay by bank transfer? Can I have a receipt, please?"]}
  ]},
  {sub:"6C · Answer the shop assistant",subvi:"Trả lời nhân viên bán hàng",d:"Tap 🔊 to hear the shop assistant. Answer out loud and record your answer. Then tap “See examples”.",dvi:"Bấm 🔊 để nghe nhân viên nói. Trả lời thành tiếng và thu âm. Sau đó bấm “See examples” để xem câu mẫu.",items:[
   {t:"speak",id:"7c1",who:"Shop assistant",line:"Hi! Can I help you?",say:"Hi! Can I help you?",q:"You and your friend only want to look around.",qvi:"Bạn và bạn của bạn chỉ muốn xem thôi.",model:["We're just looking, thanks.","No, thanks. We're just looking."]},
   {t:"speak",id:"7c2",who:"Shop assistant",line:"What size are you?",say:"What size are you?",q:"You wear a medium.",qvi:"Bạn mặc cỡ M.",model:["I'm a medium.","Medium, please."]},
   {t:"speak",id:"7c3",who:"Shop assistant",line:"What do you think of this coat?",say:"What do you think of this coat?",q:"You like it. Ask to try it on.",qvi:"Bạn thích nó. Xin mặc thử.",model:["It's lovely. Can I try it on?","I really like it. Can I try it on, please?"]},
   {t:"speak",id:"7c4",who:"Shop assistant",line:"How is it?",say:"How is it?",q:"It's too big. Ask for a smaller size.",qvi:"Áo quá rộng. Hỏi xin cỡ nhỏ hơn.",model:["It's a bit big. Do you have it in a small size?","It's too big for me. Do you have a smaller size?"]},
   {t:"speak",id:"7c5",who:"Shop assistant",line:"It looks good on you!",say:"It looks good on you!",q:"Say thank you and ask the price.",qvi:"Cảm ơn và hỏi giá.",model:["Thank you! How much is it?","Thanks! How much is this coat?"]},
   {t:"speak",id:"7c6",who:"Shop assistant",line:"It's forty-five dollars.",say:"It's forty-five dollars.",q:"You decide to buy it. Ask to pay by card.",qvi:"Bạn quyết định mua. Hỏi trả bằng thẻ.",model:["OK, I'll take it. Can I pay by card?","Great, I'll take it. Can I pay by card, please?"]},
   {t:"speak",id:"7c7",who:"Shop assistant",line:"Cash or card?",say:"Cash or card?",q:"You want to pay by bank transfer.",qvi:"Bạn muốn trả bằng chuyển khoản.",model:["Can I pay by bank transfer?","Bank transfer, please. Is that OK?"]},
   {t:"speak",id:"7c8",who:"Shop assistant",line:"Here you are. Have a nice day!",say:"Here you are. Have a nice day!",q:"Ask for a receipt and say goodbye.",qvi:"Xin biên lai và chào tạm biệt.",model:["Can I have a receipt, please? Thank you. You too!","Thanks! Could I have a receipt, please? Bye!"]}
  ]},
  {sub:"6D · Role play: buying clothes for a holiday trip",subvi:"Đóng vai: mua quần áo cho chuyến du lịch",d:"You are at a clothing store to buy clothes for your holiday trip. Use: item · colour · size · price · payment. Record each part.",dvi:"Bạn đến cửa hàng quần áo mua đồ cho chuyến du lịch. Dùng: món đồ · màu · cỡ · giá · cách trả tiền. Thu âm từng phần.",items:[
   {t:"speak",id:"7d1",who:"Shop assistant",line:"Good morning! Are you looking for anything special?",say:"Good morning! Are you looking for anything special?",q:"Item: say what you need for your trip.",qvi:"Món đồ: nói bạn cần gì cho chuyến đi.",model:["Yes, I'm looking for a cap and some sneakers for my holiday trip.","Yes, please. I need a dress and some sunglasses for the beach."]},
   {t:"speak",id:"7d2",who:"Shop assistant",line:"Sure. What colour would you like?",say:"Sure. What colour would you like?",q:"Colour: say the colour you want.",qvi:"Màu: nói màu bạn muốn.",model:["White, please. White goes with everything.","Do you have it in blue?"]},
   {t:"speak",id:"7d3",who:"Shop assistant",line:"What size are you?",say:"What size are you?",q:"Size: say your size and ask to try it on.",qvi:"Cỡ: nói cỡ của bạn và xin mặc thử.",model:["I'm a small. Can I try it on?","Size thirty-eight, please. Can I try them on?"]},
   {t:"speak",id:"7d4",who:"Shop assistant",line:"They look good on you!",say:"They look good on you!",q:"Price: ask how much they are.",qvi:"Giá: hỏi giá.",model:["Thank you! How much are they?","Thanks. How much is the cap? And the sneakers?"]},
   {t:"speak",id:"7d5",who:"Shop assistant",line:"The cap is twelve dollars and the sneakers are sixty-five.",say:"The cap is twelve dollars and the sneakers are sixty-five.",q:"Payment: decide and pay.",qvi:"Thanh toán: quyết định mua và trả tiền.",model:["OK, I'll take them. Can I pay by card?","Great, I'll take both. I'll pay in cash. Can I have a receipt, please?"]},
   {t:"speak",id:"7d6",q:"Now you are the shop assistant. Greet the customer, ask about colour and size, say the price and ask about payment.",qvi:"Bây giờ bạn là nhân viên bán hàng: chào khách, hỏi màu và cỡ, báo giá và hỏi cách trả tiền.",model:["Hi! Can I help you? … What colour would you like? … What size are you? … The fitting rooms are over there. … It looks good on you! … It's twenty-five dollars. … Cash or card? … Here's your receipt. Have a nice trip!"]}
  ]}
 ]},

 {id:"p7",c:"mint",n:"7",t:"Speaking 2: At the Market",tvi:"Luyện nói 2: Ở chợ",tag:"Nói 🎙",short:"Speaking 2",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích",d:"Tap 🔊, listen and repeat out loud.",dvi:"Bấm 🔊 để nghe và đọc to theo.",phrases:PHR_FOOD},
  {sub:"7B · Describe the picture",subvi:"Tả tranh",d:"Look at the pictures and answer out loud. Record yourself.",dvi:"Nhìn tranh và trả lời thành tiếng. Thu âm câu trả lời.",images:[{src:"Market.jpg",alt:"Ở chợ"}],items:[
   {t:"speak",id:"8b1",q:"What can you see at the market? What are the people buying?",qvi:"Bạn thấy gì ở chợ? Mọi người đang mua gì?",model:["I can see a market stall. There are oranges, fish, carrots and a watermelon. A man is selling fresh fish. A woman with a bag is waiting. The sellers are very friendly.","There are four sellers and two customers. The man in the orange shirt is buying some fish. He has a basket."]},
   {t:"speak",id:"8b2",img:"Shopping_cart",q:"What's usually in your shopping cart? Name 6 things you often buy.",qvi:"Trong xe đẩy của bạn thường có gì? Kể 6 thứ bạn hay mua.",model:["In my shopping cart, there's usually some bread, yogurt, meat and fish. I also buy tomatoes, carrots and a big bottle of fruit juice."]}
  ]},
  {sub:"7C · Bargain with the seller",subvi:"Trả giá với người bán",d:"Tap 🔊 to hear the seller. Answer out loud and record your answer.",dvi:"Bấm 🔊 để nghe người bán nói. Trả lời thành tiếng và thu âm.",items:[
   {t:"speak",id:"8c1",who:"Seller",line:"Good morning! Everything is fresh today.",say:"Good morning! Everything is fresh today.",q:"Ask the price of the tomatoes.",qvi:"Hỏi giá cà chua.",model:["Good morning! How much are the tomatoes?"]},
   {t:"speak",id:"8c2",who:"Seller",line:"They're thirty thousand dong a kilo.",say:"They're thirty thousand dong a kilo.",q:"It's a bit expensive. Offer 25,000.",qvi:"Hơi đắt. Trả giá 25.000.",model:["That's a bit expensive. Can I get them for twenty-five thousand?"]},
   {t:"speak",id:"8c3",who:"Seller",line:"Sorry, I can't. How about twenty-eight thousand?",say:"Sorry, I can't. How about twenty-eight thousand?",q:"Agree and buy 2 kilos.",qvi:"Đồng ý và mua 2 cân.",model:["OK, that's a great deal! Two kilos, please."]},
   {t:"speak",id:"8c4",who:"Seller",line:"This pineapple is ripe and sweet. Ten dollars.",say:"This pineapple is ripe and sweet. Ten dollars.",q:"Ask the seller to lower the price.",qvi:"Đề nghị người bán bớt giá.",model:["Ten dollars? That's too expensive. Can you lower the price?","Can we get it for eight dollars?"]},
   {t:"speak",id:"8c5",who:"Seller",line:"OK, how about nine dollars?",say:"OK, how about nine dollars?",q:"You and your friend decide to buy it.",qvi:"Bạn và bạn của bạn quyết định mua.",model:["Great! Let's take it!","Nine dollars? That's a great deal. We'll take it."]},
   {t:"speak",id:"8c6",who:"Seller",line:"Anything else?",say:"Anything else?",q:"Ask for half a kilo of pork and a bottle of fruit juice.",qvi:"Mua thêm nửa cân thịt lợn và một chai nước ép.",model:["Yes, half a kilo of pork and a bottle of fruit juice, please."]},
   {t:"speak",id:"8c7",who:"Seller",line:"That's fifteen dollars altogether.",say:"That's fifteen dollars altogether.",q:"Say how you want to pay.",qvi:"Nói bạn muốn trả tiền thế nào.",model:["I'll pay in cash. Here you are.","Can I pay by card?"]}
  ]},
  {sub:"7D · Role play: buying food for dinner tonight",subvi:"Đóng vai: mua đồ ăn cho bữa tối nay",d:"Record the whole conversation (your part). Use: quantities · asking prices · bargaining · payment.",dvi:"Thu âm cả đoạn hội thoại (phần của bạn). Dùng: số lượng · hỏi giá · trả giá · thanh toán.",items:[
   {t:"speak",id:"8d1",q:"You are the customer. You are buying food for dinner tonight.",qvi:"Bạn là người mua, đang mua đồ ăn cho bữa tối nay.",model:["Hello! How much are the carrots? … One kilo of carrots, please. And how much is the fish? … That's a bit expensive. Can I get it for eight dollars? … OK, that's a great deal. I'll take it. I'll pay in cash. Here you are."]},
   {t:"speak",id:"8d2",q:"Now you are the seller. Greet the customer, say the prices and answer when they bargain.",qvi:"Bây giờ bạn là người bán: chào khách, báo giá và trả lời khi khách trả giá.",model:["Good morning! Everything is fresh today. … The tomatoes are two dollars a kilo. … The fish is ten dollars. … Sorry, I can't. How about nine? … Anything else? … That's eleven dollars altogether. Thank you!"]}
  ]}
 ]},

 {id:"p8",c:"lemon",n:"8",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Then read it out loud.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng, rồi đọc to câu đó.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["by","pay","Can","bank transfer?","I"],ans:"Can I pay by bank transfer?",e:"pay by bank transfer = trả bằng chuyển khoản."},
   {t:"order",id:"5b",w:["coat","have","in","Do","a small size?","this","you"],ans:"Do you have this coat in a small size?",e:"in + size."},
   {t:"order",id:"5c",w:["the","How","tomatoes?","are","much"],ans:"How much are the tomatoes?",e:"tomatoes số nhiều → are."},
   {t:"order",id:"5d",w:["kilo","I'd","pork,","half","like","of","please.","a"],ans:"I'd like half a kilo of pork, please.",e:"half a kilo of = nửa cân."},
   {t:"order",id:"5e",w:["the","Can","price?","lower","you"],ans:"Can you lower the price?",e:"lower the price = bớt giá."},
   {t:"order",id:"5f",w:["you!","good","It","on","looks"],ans:"It looks good on you!",e:"look good on + người."}
  ]}
 ]},

 {id:"p9",c:"peach",n:"9",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"At the farmers market",subvi:"Ở chợ nông sản",d:"Write one word in each gap. Tap 💡 for a hint. Then read the conversation out loud.",dvi:"Điền một từ vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý. Sau đó đọc to cả đoạn hội thoại.",items:[
   {t:"type",id:"6a",q:"Seller: Good morning! Everything is very ____ today.",ans:["fresh"],hint:"tươi",e:"fresh = tươi."},
   {t:"type",id:"6b",q:"Customer: How much ____ the tomatoes?",ans:["are"],hint:"tomatoes là số nhiều",e:"How much are the tomatoes?"},
   {t:"type",id:"6c",q:"Seller: Twenty thousand dong a ____.",ans:["kilo","kg","kilogram"],hint:"một cân = a ___",e:"twenty thousand dong a kilo = 20.000 đồng một cân."},
   {t:"type",id:"6d",q:"Customer: OK. ____ a kilo, please.",ans:["half"],hint:"nửa",e:"Half a kilo, please = cho tôi nửa cân."},
   {t:"type",id:"6e",q:"Customer: And is this watermelon ____?",ans:["ripe"],hint:"chín",e:"ripe = chín."},
   {t:"type",id:"6f",q:"Seller: Yes, we ____ them every morning.",ans:["pick"],hint:"hái",e:"pick = hái."},
   {t:"type",id:"6g",q:"Customer: It's a bit expensive. Can I get it ____ fifty thousand?",ans:["for"],hint:"Can I get it ___ + giá?",e:"Can I get it for…? = … được không?"},
   {t:"type",id:"6h",q:"Seller: How ____ fifty-five?",ans:["about"],hint:"… thì sao?",e:"How about…? = … thì sao?"},
   {t:"type",id:"6i",q:"Customer: OK, that's a great ____! Can I pay by card?",ans:["deal"],hint:"Giá hời = a great ___",e:"That's a great deal! = Giá hời đó!"}
  ]}
 ]},

 {id:"p10",c:"sky",n:"10",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"10A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai.",noPrompt:true,items:[
   {t:"err",id:"10a1",s:"How much is the tomatoes?",bad:2,fix:"How much are the tomatoes?",e:"tomatoes số nhiều → are."},
   {t:"err",id:"10a2",s:"Can I pay by cash?",bad:3,fix:"Can I pay in cash?",e:"pay in cash · pay by card."},
   {t:"err",id:"10a3",s:"That dress looks good in you!",bad:4,fix:"That dress looks good on you!",e:"look good on + người."},
   {t:"err",id:"10a4",s:"Do you have this coat on a small size?",bad:5,fix:"Do you have this coat in a small size?",e:"in + size / colour."},
   {t:"err",id:"10a5",s:"I'd like two kilo of apples.",bad:3,fix:"I'd like two kilos of apples.",e:"two kilos (số nhiều)."},
   {t:"err",id:"10a6",s:"Can we get it to eight dollars?",bad:4,fix:"Can we get it for eight dollars?",e:"get it for + giá."}
  ]},
  {sub:"10B · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"10b1",who:"Shop assistant",line:"Can I help you?",q:"You only want to look around. You say:",qvi:"Bạn chỉ muốn xem. Bạn nói:",o:["No.","I'm just looking, thanks.","I don't need you."],a:1,e:"I'm just looking, thanks. – lịch sự, tự nhiên."},
   {t:"mcq",id:"10b2",who:"Friend",line:"What do you think of this coat?",q:"You think it's too big for her. You say:",qvi:"Bạn thấy áo quá rộng với bạn ấy. Bạn nói:",o:["It's ugly and big.","I think of coat.","It's nice, but I think it's a bit big for you."],a:2,e:"Khen trước, góp ý nhẹ nhàng sau."},
   {t:"mcq",id:"10b3",who:"Seller",line:"Fifteen dollars.",q:"It's too expensive. You say:",qvi:"Đắt quá. Bạn nói:",o:["Hmm, that's a bit expensive. Can I get it for twelve?","Too much money. Give me cheaper.","No, fifteen is bad."],a:0,e:"Trả giá lịch sự: That's a bit expensive. Can I get it for…?"},
   {t:"mcq",id:"10b4",who:"Seller",line:"Sorry, cash only.",q:"You don't have any cash. You say:",qvi:"Bạn không có tiền mặt. Bạn nói:",o:["Why?","Oh, I see. Is there an ATM near here?","Cash is bad."],a:1,e:"Is there an ATM near here? = Gần đây có cây ATM không?"},
   {t:"mcq",id:"10b5",who:"Shop assistant",line:"Would you like to try it on?",q:"You say:",o:["Yes, I try.","Yes, please. Where are the fitting rooms?","I like try."],a:1,e:"Yes, please. + câu hỏi thêm."},
   {t:"mcq",id:"10b6",who:"Shop assistant",line:"It suits you. You look great!",q:"You say:",o:["Thank you! How much is it?","Yes, I know.","It's suit."],a:0,e:"Cảm ơn lời khen rồi hỏi giá."}
  ]}
 ]},

 {id:"p11",c:"peach",n:"11",t:"Free Speaking",tvi:"Nói tự do về bản thân",tag:"Nói 🎙",short:"Free talk",blocks:[
  {sub:"Talk about you",subvi:"Nói về bản thân bạn",d:"Answer each question out loud in 2–4 sentences. Record yourself. Try not to read: just speak!",dvi:"Trả lời mỗi câu hỏi thành tiếng bằng 2–4 câu và thu âm. Cố gắng đừng đọc, hãy nói tự nhiên!",items:[
   {t:"speak",id:"11a",say:"Do you enjoy shopping?",q:"Do you enjoy shopping?",model:["Yes, I love shopping! I usually go shopping with my sister at the weekend.","Not really. I think shopping is tiring, so I only buy things when I need them."]},
   {t:"speak",id:"11b",say:"What do you usually buy?",q:"What do you usually buy?",model:["I usually buy food and drinks for my family. Sometimes I buy clothes, like T-shirts and sneakers."]},
   {t:"speak",id:"11c",say:"Where do you usually shop?",q:"Where do you usually shop?",model:["I usually shop at the supermarket near my house. On Sundays, I go to the market because the vegetables are fresh and cheap."]},
   {t:"speak",id:"11d",say:"Do you prefer shopping online or in stores?",q:"Do you prefer shopping online or in stores?",model:["I prefer shopping online because it's fast and easy. But for clothes, I prefer stores, because I can try them on.","I prefer shopping in stores. I like to see and touch things before I buy them."]},
   {t:"speak",id:"11e",q:"1-minute talk: Describe your favourite place to shop. What can you buy there? How much do things cost? How do you pay?",qvi:"Nói 1 phút: Tả nơi bạn thích mua sắm nhất. Ở đó bán gì? Giá cả thế nào? Bạn trả tiền bằng cách nào?",model:["My favourite place to shop is the market near my house. It's open every morning. I can buy fresh fruit, vegetables, meat and fish there. The prices are cheap: one kilo of tomatoes is about twenty thousand dong. Sometimes I bargain with the sellers. I usually pay in cash, but now some sellers accept bank transfers too. I love it because everything is fresh and the sellers are friendly."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["20"] = { id:"20", title:"Lesson 20: Speaking Practice", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|shirt": "lessons/20/tts/c1b64c46e3f4.m.mp3",
"0|do you have this shirt in a medium?": "lessons/20/tts/45526fa1bb09.m.mp3",
"0|trousers. pants.": "lessons/20/tts/277376717ef2.m.mp3",
"0|these trousers are too long for me.": "lessons/20/tts/26935160d6e8.m.mp3",
"0|cap": "lessons/20/tts/f3fd4361359b.m.mp3",
"0|i need a cap for my holiday trip.": "lessons/20/tts/a5a3185d811d.m.mp3",
"0|sneakers. trainers.": "lessons/20/tts/96c81a0fdd73.m.mp3",
"0|how much are these sneakers?": "lessons/20/tts/8bde4d1cdc97.m.mp3",
"0|glasses": "lessons/20/tts/d8b2535829e8.m.mp3",
"0|these glasses look good on you!": "lessons/20/tts/513db4af34df.m.mp3",
"0|smartwatch": "lessons/20/tts/fc9d2b901cb2.m.mp3",
"0|this smartwatch is on sale today.": "lessons/20/tts/2cd420942e75.m.mp3",
"0|dress": "lessons/20/tts/797e94a7f644.m.mp3",
"0|what do you think of this dress?": "lessons/20/tts/69e35d58a289.m.mp3",
"0|high heels": "lessons/20/tts/1a427415b9c8.m.mp3",
"0|can i try on these high heels?": "lessons/20/tts/20c582b438ec.m.mp3",
"0|lipstick": "lessons/20/tts/954b1c7013f4.m.mp3",
"0|this red lipstick is very popular.": "lessons/20/tts/dc039061bfa3.m.mp3",
"0|earrings": "lessons/20/tts/8e8ed3af3e68.m.mp3",
"0|these earrings are a great deal!": "lessons/20/tts/4ad037cb10b8.m.mp3",
"0|handbag. purse.": "lessons/20/tts/f9b995a4de13.m.mp3",
"0|i love this handbag. how much is it?": "lessons/20/tts/6d6deef60558.m.mp3",
"0|shopping cart": "lessons/20/tts/d35ad0242849.m.mp3",
"0|what can you see in the shopping cart?": "lessons/20/tts/97b1687ab6fe.m.mp3",
"0|watermelon": "lessons/20/tts/9b86ceaeffd7.m.mp3",
"0|is this watermelon ripe?": "lessons/20/tts/112d1a3a5286.m.mp3",
"0|pineapple": "lessons/20/tts/bf2ea922ba0f.m.mp3",
"0|how much is the pineapple?": "lessons/20/tts/916b06bc4627.m.mp3",
"0|lemon": "lessons/20/tts/bf7c2e6fec03.m.mp3",
"0|i need two lemons, please.": "lessons/20/tts/0166ed6b15d6.m.mp3",
"0|tomatoes": "lessons/20/tts/4251df1a9fe0.m.mp3",
"0|how much are the tomatoes?": "lessons/20/tts/8f15991d5b67.m.mp3",
"0|cabbage": "lessons/20/tts/7722288ce11b.m.mp3",
"0|this cabbage is very fresh.": "lessons/20/tts/18dabd0be02b.m.mp3",
"0|carrot": "lessons/20/tts/6cae200ff723.m.mp3",
"0|can i have a kilo of carrots?": "lessons/20/tts/3abbcc07557e.m.mp3",
"0|onion": "lessons/20/tts/4e1891b80d82.m.mp3",
"0|i need some onions for dinner.": "lessons/20/tts/9361950fc36e.m.mp3",
"0|corn": "lessons/20/tts/70f6dadcf3b8.m.mp3",
"0|corn is cheap at the market.": "lessons/20/tts/e229511244b4.m.mp3",
"0|meat": "lessons/20/tts/ac784d2f874b.m.mp3",
"0|we need some meat for dinner tonight.": "lessons/20/tts/75b53b9ac265.m.mp3",
"0|fish": "lessons/20/tts/35501306e32a.m.mp3",
"0|how much is the fish?": "lessons/20/tts/346c46babcc8.m.mp3",
"0|bread": "lessons/20/tts/d78e14e69203.m.mp3",
"0|can i have a loaf of bread?": "lessons/20/tts/c3bae5ed8645.m.mp3",
"0|fruit juice": "lessons/20/tts/0eb7f0a66c83.m.mp3",
"0|two bottles of fruit juice, please.": "lessons/20/tts/9c73be5f79dc.m.mp3",
"0|yogurt": "lessons/20/tts/64a3b7ba0c9b.m.mp3",
"0|i eat yogurt every morning.": "lessons/20/tts/a287304f9b6c.m.mp3",
"0|fresh": "lessons/20/tts/e7ab0850a4b2.m.mp3",
"0|the vegetables are very fresh today.": "lessons/20/tts/5c440c50cbf5.m.mp3",
"0|we're just looking.": "lessons/20/tts/16adb7cba0ff.m.mp3",
"0|what do you think of this coat?": "lessons/20/tts/323b53aced7a.m.mp3",
"0|it looks good on you!": "lessons/20/tts/9a3348ac78ef.m.mp3",
"0|can i try it on?": "lessons/20/tts/ca7116cb59a1.m.mp3",
"0|do you have this coat in a small size?": "lessons/20/tts/a196b204f311.m.mp3",
"0|the fitting rooms are over there.": "lessons/20/tts/53d9fdc06b26.m.mp3",
"0|how much is it?": "lessons/20/tts/d85bcf4bd137.m.mp3",
"0|i'll take it.": "lessons/20/tts/0b8915601f14.m.mp3",
"0|can i pay in cash": "lessons/20/tts/ed151900be64.m.mp3",
"0|can i have a receipt?": "lessons/20/tts/2d9354d49e56.m.mp3",
"0|hi! can i help you?": "lessons/20/tts/d7236a48ea8c.m.mp3",
"1|yes, please. i'm looking for a cap for my holiday trip.": "lessons/20/tts/3fd1e0cd8f2e.f.mp3",
"0|what colour would you like?": "lessons/20/tts/f5f50b8e7259.m.mp3",
"1|blue, please.": "lessons/20/tts/81d8e792303b.f.mp3",
"0|what do you think of this one?": "lessons/20/tts/673577762160.m.mp3",
"1|it's nice. can i try it on?": "lessons/20/tts/d2ff75cd0749.f.mp3",
"0|sure. it looks good on you!": "lessons/20/tts/2c0584c8e377.m.mp3",
"1|thanks. how much is it?": "lessons/20/tts/4ce79911e5e8.f.mp3",
"0|it's fifteen dollars.": "lessons/20/tts/e3d5fa8027fc.m.mp3",
"1|ok, i'll take it. can i pay by card?": "lessons/20/tts/f20f643484f3.f.mp3",
"0|of course. here's your receipt.": "lessons/20/tts/de7f77f5a940.m.mp3",
"0|one kilo of apples, please.": "lessons/20/tts/8f5ccbcb8700.m.mp3",
"0|half a kilo of pork, please.": "lessons/20/tts/aa58a46ca270.m.mp3",
"0|can we get it for $8?": "lessons/20/tts/4db80890e1e6.m.mp3",
"0|how about $9?": "lessons/20/tts/6a117cd0c464.m.mp3",
"0|can you lower the price?": "lessons/20/tts/f7f85cb6a85e.m.mp3",
"0|that's a great deal!": "lessons/20/tts/459dad70da54.m.mp3",
"0|let's take it!": "lessons/20/tts/8f2883c90732.m.mp3",
"0|i'll pay in cash.": "lessons/20/tts/8648abe96ec0.m.mp3",
"0|can i pay by card?": "lessons/20/tts/5004960222c0.m.mp3",
"0|good morning! everything is fresh today.": "lessons/20/tts/40b44ba13200.m.mp3",
"1|how much are the tomatoes?": "lessons/20/tts/d7ab4e062962.f.mp3",
"0|two dollars a kilo.": "lessons/20/tts/350670c9a0dc.m.mp3",
"1|one kilo of tomatoes, please. and how much is the fish?": "lessons/20/tts/350fff3ae558.f.mp3",
"0|ten dollars.": "lessons/20/tts/85f1386c04b3.m.mp3",
"1|that's a bit expensive. can i get it for eight dollars?": "lessons/20/tts/cf63dde9229d.f.mp3",
"0|how about nine?": "lessons/20/tts/395af97487ce.m.mp3",
"1|ok, that's a great deal! i'll take it.": "lessons/20/tts/05408ba3cdfd.f.mp3",
"0|that's eleven dollars altogether.": "lessons/20/tts/395ff8ac448b.m.mp3",
"1|i'll pay in cash. here you are.": "lessons/20/tts/66f03bf86d63.f.mp3",
"0|receipt": "lessons/20/tts/9787a6c2412f.m.mp3",
"0|fitting room": "lessons/20/tts/0a465eec8a87.m.mp3",
"0|my sister is tall and slim, so this dress looks great on her.": "lessons/20/tts/d42294c55b4e.m.mp3",
"0|i'm cooking dinner tonight, so i need half a kilo of pork and some fresh vegetables.": "lessons/20/tts/56f6eaa19be6.m.mp3",
"0|can i pay by bank transfer?": "lessons/20/tts/1035b3d79e3f.m.mp3",
"0|can we get it for eight dollars?": "lessons/20/tts/66410abdb271.m.mp3",
"0|ok, i'll take it.": "lessons/20/tts/a42ecee1dc01.m.mp3",
"0|can i try them on?": "lessons/20/tts/5de836a1b172.m.mp3",
"0|that dress looks good on you!": "lessons/20/tts/4baa253d80b7.m.mp3",
"0|kumiko is shopping at a market in london. she wants to buy a coat. it's a hundred and twenty pounds, but the man gives her a special offer: a hundred pounds. the coat is made of wool and it's from paris. she wants to pay by credit card, but she can't. it's cash only.": "lessons/20/tts/6227b3d9148d.m.mp3",
"0|it's thirteen pounds.": "lessons/20/tts/df5940cac619.m.mp3",
"0|that's twenty-four ninety-nine.": "lessons/20/tts/3e51e062f882.m.mp3",
"0|it's a hundred and twenty quid.": "lessons/20/tts/f0389423da86.m.mp3",
"0|two hundred and eighty thousand dong, please.": "lessons/20/tts/c32f21ef1cb6.m.mp3",
"0|they're seventeen pounds fifty.": "lessons/20/tts/6529cd750de5.m.mp3",
"0|the pineapples are two for five dollars.": "lessons/20/tts/131c3d1a71cb.m.mp3",
"0|it's sixty pounds.": "lessons/20/tts/005e1a24f87e.m.mp3",
"0|the total is eighty-five dollars.": "lessons/20/tts/75aa9445b584.m.mp3",
"0|this shirt is nineteen ninety-nine.": "lessons/20/tts/e890132824f0.m.mp3",
"0|that's three hundred and fifty thousand dong.": "lessons/20/tts/763aa1a289b4.m.mp3",
"0|i'd like two and a half kilos of potatoes.": "lessons/20/tts/e5f270f96854.m.mp3",
"0|fifteen dollars each.": "lessons/20/tts/1de2f3ca1431.m.mp3",
"0|fifteen pounds. fifty pounds. three ninety-nine. a hundred and twenty dollars. fifty pence.": "lessons/20/tts/40e08c3e1867.m.mp3",
"0|one kilo of apples is forty-five thousand dong. half a kilo of pork is seventy thousand dong. two bottles of fruit juice are thirty-six thousand dong.": "lessons/20/tts/37bc26b8fcfd.m.mp3",
"0|how much are the tomatoes? they're twenty-five thousand dong a kilo.": "lessons/20/tts/6017683fd75f.m.mp3",
"0|we're just looking, thanks.": "lessons/20/tts/63129d2fb298.m.mp3",
"0|what do you think of this coat? it looks good on you!": "lessons/20/tts/9531a897944a.m.mp3",
"0|do you have this coat in a small size? can i try it on?": "lessons/20/tts/d404474bab65.m.mp3",
"0|how much is it? ok, i'll take it.": "lessons/20/tts/f4162dda1b0b.m.mp3",
"0|can i pay by bank transfer? can i have a receipt, please?": "lessons/20/tts/8974d161d3ec.m.mp3",
"0|no, thanks. we're just looking.": "lessons/20/tts/d1e4051329a9.m.mp3",
"0|what size are you?": "lessons/20/tts/aefa1a652278.m.mp3",
"0|i'm a medium.": "lessons/20/tts/d448a33e1dad.m.mp3",
"0|medium, please.": "lessons/20/tts/cb4a333e8cbc.m.mp3",
"0|it's lovely. can i try it on?": "lessons/20/tts/1dbe3d79d865.m.mp3",
"0|i really like it. can i try it on, please?": "lessons/20/tts/27237db1ae51.m.mp3",
"0|how is it?": "lessons/20/tts/0b3d7efbce20.m.mp3",
"0|it's a bit big. do you have it in a small size?": "lessons/20/tts/13c362d627d6.m.mp3",
"0|it's too big for me. do you have a smaller size?": "lessons/20/tts/b28cef5ff581.m.mp3",
"0|thank you! how much is it?": "lessons/20/tts/08716a1cb921.m.mp3",
"0|thanks! how much is this coat?": "lessons/20/tts/7d5535826905.m.mp3",
"0|it's forty-five dollars.": "lessons/20/tts/c5615ff4e251.m.mp3",
"0|ok, i'll take it. can i pay by card?": "lessons/20/tts/038e0e8bbcfd.m.mp3",
"0|great, i'll take it. can i pay by card, please?": "lessons/20/tts/701bf9df3ea1.m.mp3",
"0|cash or card?": "lessons/20/tts/5d84539a536a.m.mp3",
"0|bank transfer, please. is that ok?": "lessons/20/tts/0908add08ee7.m.mp3",
"0|here you are. have a nice day!": "lessons/20/tts/3c862672707d.m.mp3",
"0|can i have a receipt, please? thank you. you too!": "lessons/20/tts/d6c18f7f97be.m.mp3",
"0|thanks! could i have a receipt, please? bye!": "lessons/20/tts/6858507e117d.m.mp3",
"0|good morning! are you looking for anything special?": "lessons/20/tts/8034133c9ddf.m.mp3",
"0|yes, i'm looking for a cap and some sneakers for my holiday trip.": "lessons/20/tts/700840c3a3f2.m.mp3",
"0|yes, please. i need a dress and some sunglasses for the beach.": "lessons/20/tts/9a4f0a80f3fd.m.mp3",
"0|sure. what colour would you like?": "lessons/20/tts/eaeeb303866d.m.mp3",
"0|white, please. white goes with everything.": "lessons/20/tts/713ce274e940.m.mp3",
"0|do you have it in blue?": "lessons/20/tts/9ee2602d5845.m.mp3",
"0|i'm a small. can i try it on?": "lessons/20/tts/351cbc874571.m.mp3",
"0|size thirty-eight, please. can i try them on?": "lessons/20/tts/3d6d5aabf152.m.mp3",
"0|they look good on you!": "lessons/20/tts/b0ccb30ef46e.m.mp3",
"0|thank you! how much are they?": "lessons/20/tts/09e797e53ba9.m.mp3",
"0|thanks. how much is the cap? and the sneakers?": "lessons/20/tts/33b718706985.m.mp3",
"0|the cap is twelve dollars and the sneakers are sixty-five.": "lessons/20/tts/f9d522f52976.m.mp3",
"0|ok, i'll take them. can i pay by card?": "lessons/20/tts/44c2800bce89.m.mp3",
"0|great, i'll take both. i'll pay in cash. can i have a receipt, please?": "lessons/20/tts/f671eae02540.m.mp3",
"0|hi! can i help you? … what colour would you like? … what size are you? … the fitting rooms are over there. … it looks good on you! … it's twenty-five dollars. … cash or card? … here's your receipt. have a nice trip!": "lessons/20/tts/b0c79c405d3a.m.mp3",
"0|i can see a market stall. there are oranges, fish, carrots and a watermelon. a man is selling fresh fish. a woman with a bag is waiting. the sellers are very friendly.": "lessons/20/tts/90dfd695c8a7.m.mp3",
"0|there are four sellers and two customers. the man in the orange shirt is buying some fish. he has a basket.": "lessons/20/tts/5fe6093fc795.m.mp3",
"0|in my shopping cart, there's usually some bread, yogurt, meat and fish. i also buy tomatoes, carrots and a big bottle of fruit juice.": "lessons/20/tts/5ae0323bd3b4.m.mp3",
"0|good morning! how much are the tomatoes?": "lessons/20/tts/5c7a450d605e.m.mp3",
"0|they're thirty thousand dong a kilo.": "lessons/20/tts/4cff23d9a8ae.m.mp3",
"0|that's a bit expensive. can i get them for twenty-five thousand?": "lessons/20/tts/3f05f2094377.m.mp3",
"0|sorry, i can't. how about twenty-eight thousand?": "lessons/20/tts/e70a441fec36.m.mp3",
"0|ok, that's a great deal! two kilos, please.": "lessons/20/tts/8f8b50978fa7.m.mp3",
"0|this pineapple is ripe and sweet. ten dollars.": "lessons/20/tts/4f766f2e93e6.m.mp3",
"0|ten dollars? that's too expensive. can you lower the price?": "lessons/20/tts/d0bca9e58ec6.m.mp3",
"0|ok, how about nine dollars?": "lessons/20/tts/4682abaa806e.m.mp3",
"0|great! let's take it!": "lessons/20/tts/64990ab36aad.m.mp3",
"0|nine dollars? that's a great deal. we'll take it.": "lessons/20/tts/940251830239.m.mp3",
"0|anything else?": "lessons/20/tts/c215de2714fd.m.mp3",
"0|yes, half a kilo of pork and a bottle of fruit juice, please.": "lessons/20/tts/acc0f6e73379.m.mp3",
"0|that's fifteen dollars altogether.": "lessons/20/tts/ea94da4f5dc3.m.mp3",
"0|i'll pay in cash. here you are.": "lessons/20/tts/3b07258caa9c.m.mp3",
"0|hello! how much are the carrots? … one kilo of carrots, please. and how much is the fish? … that's a bit expensive. can i get it for eight dollars? … ok, that's a great deal. i'll take it. i'll pay in cash. here you are.": "lessons/20/tts/87447f2e42f3.m.mp3",
"0|good morning! everything is fresh today. … the tomatoes are two dollars a kilo. … the fish is ten dollars. … sorry, i can't. how about nine? … anything else? … that's eleven dollars altogether. thank you!": "lessons/20/tts/8f2e4fc519b0.m.mp3",
"0|this dress looks great on you!": "lessons/20/tts/94f176bbadba.m.mp3",
"0|this dress really suits you!": "lessons/20/tts/45a659aedc4c.m.mp3",
"0|how much are the tomatoes a kilo?": "lessons/20/tts/6f42f1d1974a.m.mp3",
"0|how much is a kilo of tomatoes?": "lessons/20/tts/4cd07fe63a79.m.mp3",
"0|can i get it for eight dollars?": "lessons/20/tts/b4c4eb63f94d.m.mp3",
"0|that's a great deal! let's take it!": "lessons/20/tts/f78f8f51d1f3.m.mp3",
"0|can i have half a kilo of pork and two kilos of carrots, please?": "lessons/20/tts/2e8359c929ea.m.mp3",
"0|my sister is trying on a pair of red high heels.": "lessons/20/tts/766abf9df5f2.m.mp3",
"0|he's tall and muscular, so he needs a large shirt.": "lessons/20/tts/3e7eec640f1f.m.mp3",
"0|he's tall and muscular, so he needs a shirt in a large size.": "lessons/20/tts/b67e26af89de.m.mp3",
"0|can i pay in cash?": "lessons/20/tts/80fbf6b3ceb5.m.mp3",
"0|i'd like two kilos of apples.": "lessons/20/tts/1e983edd295c.m.mp3",
"0|do you enjoy shopping?": "lessons/20/tts/89489d9ae627.m.mp3",
"0|yes, i love shopping! i usually go shopping with my sister at the weekend.": "lessons/20/tts/adbea611d0c0.m.mp3",
"0|not really. i think shopping is tiring, so i only buy things when i need them.": "lessons/20/tts/e563df7805c4.m.mp3",
"0|what do you usually buy?": "lessons/20/tts/82f07be717f8.m.mp3",
"0|i usually buy food and drinks for my family. sometimes i buy clothes, like t-shirts and sneakers.": "lessons/20/tts/531616a8a454.m.mp3",
"0|where do you usually shop?": "lessons/20/tts/edb16bb3c8a1.m.mp3",
"0|i usually shop at the supermarket near my house. on sundays, i go to the market because the vegetables are fresh and cheap.": "lessons/20/tts/0c25dc666753.m.mp3",
"0|do you prefer shopping online or in stores?": "lessons/20/tts/f7a53910321f.m.mp3",
"0|i prefer shopping online because it's fast and easy. but for clothes, i prefer stores, because i can try them on.": "lessons/20/tts/da2a6c473d67.m.mp3",
"0|i prefer shopping in stores. i like to see and touch things before i buy them.": "lessons/20/tts/f31e951fc4fe.m.mp3",
"0|my favourite place to shop is the market near my house. it's open every morning. i can buy fresh fruit, vegetables, meat and fish there. the prices are cheap: one kilo of tomatoes is about twenty thousand dong. sometimes i bargain with the sellers. i usually pay in cash, but now some sellers accept bank transfers too. i love it because everything is fresh and the sellers are friendly.": "lessons/20/tts/fd22f04672c8.m.mp3"
});
/* TTS-CLIPS-END */
