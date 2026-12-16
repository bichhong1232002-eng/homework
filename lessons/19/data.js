/* ====== DỮ LIỆU BÀI 19 · CLOTHES AND SHOPPING ======
   vocab   : từ vựng (dùng cho thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong thư mục img/ (không cần .jpg)
   lecture : phần tóm tắt bài giảng
   parts   : các phần bài tập
   Các dạng câu hỏi: mcq (trắc nghiệm), type (gõ đáp án), order (sắp xếp câu), scramble (sắp xếp chữ),
   match (nối hình), err (tìm lỗi sai), free (bài viết, giáo viên chấm), speak (luyện nói, không chấm). */
(function(){
const VOCAB = [
 {w:"T-shirt",ipa:"/ˈtiː.ʃɜːrt/",vi:"áo phông, áo thun",ex:"I'm wearing a white T-shirt.",img:"T-shirt",g:"Tops"},
 {w:"Shirt",ipa:"/ʃɜːrt/",vi:"áo sơ mi",ex:"He wears a shirt to work.",img:"Shirt",g:"Tops"},
 {w:"Jacket",ipa:"/ˈdʒæk.ɪt/",vi:"áo khoác",ex:"Put on your jacket. It's cold!",img:"Jacket",g:"Tops"},
 {w:"Sweater",ipa:"/ˈswet.ər/",vi:"áo len",ex:"I love my warm sweater.",img:"Sweater",g:"Tops"},
 {w:"Jeans",ipa:"/dʒiːnz/",vi:"quần bò, quần jeans",ex:"These jeans are too long.",img:"Jeans",g:"Bottoms"},
 {w:"Trousers / Pants",ipa:"/ˈtraʊ.zərz/ · /pænts/",vi:"quần dài (Anh-Anh / Anh-Mỹ)",ex:"I need black trousers for work.",img:"Trousers",g:"Bottoms",say:"Trousers. Pants."},
 {w:"Dress",ipa:"/dres/",vi:"váy liền, đầm",ex:"That dress looks great on you.",img:"Dress",g:"Bottoms"},
 {w:"Skirt",ipa:"/skɜːrt/",vi:"chân váy",ex:"She prefers long skirts.",img:"Skirt",g:"Bottoms"},
 {w:"Pyjamas",ipa:"/pəˈdʒɑː.məz/",vi:"bộ đồ ngủ",ex:"I'm still in my pyjamas!",img:"Pyjamas",g:"Other"},
 {w:"Underwear",ipa:"/ˈʌn.də.weər/",vi:"đồ lót",ex:"Underwear is on the second floor.",img:"Underwear",g:"Other"},
 {w:"Socks",ipa:"/sɒks/",vi:"tất, vớ",ex:"I need a new pair of socks.",img:"Socks",g:"Shoes"},
 {w:"Sneakers",ipa:"/ˈsniː.kəz/",vi:"giày thể thao",ex:"Sneakers are comfortable.",img:"Sneakers",g:"Shoes"},
 {w:"High heels",ipa:"/haɪ ˈhiːlz/",vi:"giày cao gót",ex:"I can't walk in high heels.",img:"High_heels",g:"Shoes"},
 {w:"Sandals",ipa:"/ˈsæn.dəlz/",vi:"dép quai hậu, xăng-đan",ex:"I wear sandals in summer.",img:"Sandals",g:"Shoes"},
 {w:"Flip-flops",ipa:"/ˈflɪp.flɒps/",vi:"dép tông, dép xỏ ngón",ex:"Flip-flops are great for the beach.",img:"Flip-flops",g:"Shoes"},
 {w:"Scarf",ipa:"/skɑːf/",vi:"khăn quàng cổ",ex:"This scarf is really soft.",img:"Scarf",g:"Accessories"},
 {w:"Belt",ipa:"/belt/",vi:"thắt lưng",ex:"This belt is too short.",img:"Belt",g:"Accessories"},
 {w:"Handbag",ipa:"/ˈhænd.bæɡ/",vi:"túi xách tay",ex:"How much is this handbag?",img:"Handbag",g:"Accessories"},
 {w:"Casual (adj)",ipa:"/ˈkæʒ.u.əl/",vi:"thường ngày, thoải mái",ex:"I wear casual clothes at the weekend.",img:"Casual",g:"Style",say:"Casual"},
 {w:"Formal (adj)",ipa:"/ˈfɔːr.məl/",vi:"trang trọng",ex:"You need formal clothes for the interview.",img:"Formal",g:"Style",say:"Formal"}
];

const DIALOG = [
 ["Clerk","Hi there! Can I help you?"],
 ["Linh","Yes, please. I'm looking for some sneakers."],
 ["Clerk","Sure. What size are you?"],
 ["Linh","I'm a size thirty-eight."],
 ["Clerk","And what color would you like?"],
 ["Linh","White, please. White goes with everything."],
 ["Clerk","How about these? They're on sale today."],
 ["Linh","They're nice. How much are they?"],
 ["Clerk","They're six hundred and fifty thousand dong."],
 ["Linh","Can I try them on?"],
 ["Clerk","Of course. How do they feel?"],
 ["Linh","Hmm, they're a bit tight. Do you have a size thirty-nine?"],
 ["Clerk","Yes, here you are."],
 ["Linh","Perfect! I'll take them. Can I pay by card?"],
 ["Clerk","Sure, no problem."]
];

const PHRASES = [
 ["Trong cửa hàng","I'm just looking, thanks.","Tôi chỉ xem thôi, cảm ơn."],
 ["Trong cửa hàng","Excuse me, where are the jackets?","Xin lỗi, áo khoác ở khu nào ạ?"],
 ["Trong cửa hàng","Do you have this in blue?","Mẫu này có màu xanh không?"],
 ["Size & thử đồ","Can I try it on? / Can I try them on?","Tôi thử được không? (it: 1 món · them: quần, giày…)"],
 ["Size & thử đồ","Where's the fitting room?","Phòng thử đồ ở đâu?"],
 ["Size & thử đồ","It's a bit tight / loose.","Hơi chật / hơi rộng."],
 ["Size & thử đồ","Do you have this in a medium?","Có size M không? (small · medium · large)"],
 ["Size & thử đồ","It doesn't fit. / It fits perfectly.","Không vừa. / Vừa khít."],
 ["Giá & thanh toán","It's 20% off.","Đang giảm 20%."],
 ["Giá & thanh toán","Can you give me a discount?","Giảm giá cho tôi được không?"],
 ["Giá & thanh toán","Can I pay by card? / in cash?","Trả bằng thẻ / tiền mặt được không?"],
 ["Đổi & trả","I'd like to return this.","Tôi muốn trả lại món này."],
 ["Đổi & trả","Can I exchange it for a larger size?","Đổi sang size lớn hơn được không?"],
 ["Đổi & trả","Here's the receipt.","Đây là hóa đơn."]
];

const UKUS = [
 ["quần dài","trousers","pants"],
 ["giày thể thao","trainers","sneakers"],
 ["áo len","jumper","sweater"],
 ["đồ ngủ","pyjamas","pajamas"],
 ["đồ lót (quần lót)","pants / underwear","underwear"],
 ["cửa hàng","shop","store"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Tops and Bottoms",words:["T-shirt","Shirt","Jacket","Sweater","Jeans","Trousers / Pants","Dress","Skirt","Pyjamas","Underwear"],audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_clothes.mp3"}},
 {type:"vocab",c:"mint",title:"Vocabulary · Shoes and Accessories",words:["Socks","Sneakers","High heels","Sandals","Flip-flops","Scarf","Belt","Handbag","Casual (adj)","Formal (adj)"],audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_shoes_accessories.mp3"}},
 {type:"dialogs",c:"sky",title:"Structures · Mẫu câu",groups:[
   {title:"1. Asking about clothes · Hỏi về trang phục",lines:[["A","What are you wearing today?"],["B","I'm wearing a T-shirt and shorts."],["A","What do you like wearing in winter?"],["B","I prefer wearing a jacket and jeans."]]},
   {title:"2. Asking about prices · Hỏi giá",lines:[["A","How much is your skirt?"],["B","Only 150,000 dong!"],["A","What about these shoes?"],["B","They're about 500,000 dong."]]}
 ]},
 {type:"grammar",c:"lav",title:"Grammar · prefer",items:[
   {rule:"prefer + V-ing / N  (thích … hơn)",ex:["I prefer wearing a long skirt.","I prefer jeans."]},
   {rule:"prefer + V-ing / N + to + V-ing / N  (thích A hơn B)",ex:["I prefer a long shirt to a short one.","I prefer wearing sneakers to wearing high heels."]},
   {rule:"How much is + số ít · How much are + số nhiều",ex:["How much is this skirt?","How much are these jeans?"],note:"jeans, trousers, pants, shoes, socks, pyjamas luôn ở dạng số nhiều."}
 ]},
 {type:"compare",c:"peach",title:"Put on hay Wear?",items:[
   ["Put on","Hành động mặc vào, đội vào, đeo vào (đưa quần áo, giày dép, trang sức lên người).","Please put on your jacket."],
   ["Wear","Trạng thái đang mặc, đang đội, đang đeo; hoặc thói quen, đặc điểm (kể cả kiểu tóc).","He is wearing a jacket."]
 ]},
 {type:"images",c:"mint",title:"Reading · Uniforms – for or against?",images:[{src:"uniforms_photos.jpg",alt:"Jon, Marie và Sarah"},{src:"uniforms_text.jpg",alt:"Bài đọc: Three people say what they think"}],note:"Đọc và trả lời: Mỗi đoạn văn nói về ai? Họ làm nghề gì? Ai thích, ai không thích đồng phục của mình?"},
 {type:"phrases",c:"lemon",title:"Mở rộng · Mẫu câu khi đi mua sắm",phrases:PHRASES},
 {type:"table",c:"sky",title:"Mở rộng · Anh-Anh và Anh-Mỹ",table:{head:["Nghĩa","🇬🇧 Anh-Anh","🇺🇸 Anh-Mỹ"],rows:UKUS},note:"Ở Anh, pants thường là quần lót. Khi nói với người Anh, hãy dùng trousers."}
];

const PARTS = [
 {
  "id": "p1",
  "c": "pink",
  "n": "1",
  "t": "Vocabulary",
  "tvi": "Từ vựng qua hình ảnh",
  "tag": "Cơ bản",
  "short": "Vocabulary",
  "blocks": [ { "sub": "1A · Flashcards", "subvi": "Thẻ từ vựng", "d": "Tap a card to see the meaning and an example. Tap 🔊 to listen.", "dvi": "Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.", "flash": true }, { "sub": "1B · Look and choose", "subvi": "Nhìn hình, chọn từ đúng", "d": "Choose the correct word for each picture.", "dvi": "Chọn tên gọi đúng của món đồ trong hình.", "items": [ { "t": "mcq", "id": "1b1", "img": "Jacket", "q": "What's this?", "o": [ "Shirt", "Jacket", "Sweater", "Dress" ], "a": 1, "e": "Jacket = áo khoác." }, { "t": "mcq", "id": "1b2", "img": "Sandals", "q": "What are these?", "o": [ "Sneakers", "Flip-flops", "Sandals", "Socks" ], "a": 2, "e": "Sandals = dép quai hậu/xăng-đan. Flip-flops là dép tông, xỏ ngón." }, { "t": "mcq", "id": "1b3", "img": "Scarf", "q": "What's this?", "o": [ "Belt", "Scarf", "Sweater", "Handbag" ], "a": 1, "e": "Scarf = khăn quàng cổ." }, { "t": "mcq", "id": "1b4", "img": "Belt", "q": "What's this?", "o": [ "Belt", "Scarf", "Socks", "Shirt" ], "a": 0, "e": "Belt = thắt lưng." }, { "t": "mcq", "id": "1b5", "img": "Sweater", "q": "What's this?", "o": [ "T-shirt", "Jacket", "Sweater", "Pyjamas" ], "a": 2, "e": "Sweater = áo len." }, { "t": "mcq", "id": "1b6", "img": "Sneakers", "q": "What are these?", "o": [ "High heels", "Sneakers", "Sandals", "Socks" ], "a": 1, "e": "Sneakers = giày thể thao (Anh-Anh: trainers)." }, { "t": "mcq", "id": "1b7", "img": "Skirt", "q": "What's this?", "o": [ "Dress", "Trousers", "Skirt", "Jeans" ], "a": 2, "e": "Skirt = chân váy. Dress = váy liền." }, { "t": "mcq", "id": "1b8", "img": "Pyjamas", "q": "What is she wearing?", "o": [ "Pyjamas", "Underwear", "A dress", "A jacket" ], "a": 0, "e": "Pyjamas = bộ đồ ngủ." } ] }, { "sub": "1C · Match", "subvi": "Nối hình với từ", "d": "Tap a picture on the left, then tap the correct word on the right.", "dvi": "Bấm một hình ở cột trái, rồi bấm từ đúng ở cột phải.", "items": [ { "t": "match", "id": "1c", "pairs": [ "Shirt", "Jeans", "Dress", "Socks", "Flip-flops", "Handbag" ] } ] }, { "sub": "1D · Spelling", "subvi": "Sắp xếp chữ cái", "d": "Tap the letters in the correct order. Look at the picture for help.", "dvi": "Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.", "items": [ { "t": "scramble", "id": "1d1", "word": "jacket", "img": "Jacket" }, { "t": "scramble", "id": "1d2", "word": "sandals", "img": "Sandals" }, { "t": "scramble", "id": "1d3", "word": "sweater", "img": "Sweater" }, { "t": "scramble", "id": "1d4", "word": "scarf", "img": "Scarf" }, { "t": "scramble", "id": "1d5", "word": "skirt", "img": "Skirt" }, { "t": "scramble", "id": "1d6", "word": "trousers", "img": "Trousers" } ], "noPrompt": true }, { "sub": "1E · Listen and write", "subvi": "Nghe và viết từ", "items": [ { "t": "type", "id": "1e1", "say": "sneakers", "q": "", "ans": [ "sneakers" ], "e": "Sneakers = giày thể thao." }, { "t": "type", "id": "1e2", "say": "handbag", "q": "", "ans": [ "handbag", "hand bag" ], "e": "Handbag = túi xách tay." }, { "t": "type", "id": "1e3", "say": "pyjamas", "q": "", "ans": [ "pyjamas", "pajamas" ], "e": "Pyjamas (Anh-Anh) = pajamas (Anh-Mỹ)." }, { "t": "type", "id": "1e4", "say": "underwear", "q": "", "ans": [ "underwear" ], "e": "Underwear = đồ lót." }, { "t": "type", "id": "1e5", "say": "formal", "q": "", "ans": [ "formal" ], "e": "Formal = trang trọng." }, { "t": "type", "id": "1e6", "say": "high heels", "q": "", "ans": [ "high heels" ], "e": "High heels = giày cao gót." } ], "noPrompt": true }, { "sub": "1F · Translation", "subvi": "Dịch các câu dưới đây sang tiếng Việt / tiếng Anh", "items": [ { "t": "mcq", "id": "1g1", "say": "This jacket doesn't fit me.", "q": "“This jacket doesn't fit me.”", "o": [ "Áo khoác này không vừa với tôi.", "Áo khoác này không hợp màu với tôi.", "Tôi không thích áo khoác này." ], "a": 0, "e": "fit = vừa (về kích cỡ)." }, { "t": "mcq", "id": "1g2", "say": "That dress really suits you!", "q": "“That dress really suits you!”", "o": [ "Cái váy đó vừa với bạn.", "Cái váy đó rất hợp với bạn!", "Cái váy đó đắt quá!" ], "a": 1, "e": "suit = hợp (về kiểu dáng, màu sắc, phong cách)." }, { "t": "mcq", "id": "1g3", "say": "I'm just looking, thanks.", "q": "“I'm just looking, thanks.”", "o": [ "Tôi đang tìm đồ.", "Tôi chỉ xem thôi, cảm ơn.", "Cảm ơn, tôi sẽ mua." ], "a": 1, "e": "Câu dùng khi nhân viên hỏi có cần giúp không mà bạn chỉ muốn xem." }, { "t": "type", "id": "1g4", "q": "Tôi đang mặc áo phông và quần jeans.", "ans": [ "I'm wearing a T-shirt and jeans", "I'm wearing a T-shirt and a pair of jeans", "I'm wearing jeans and a T-shirt" ], "e": "Dùng be + V-ing (I'm wearing) cho việc đang mặc." }, { "t": "type", "id": "1g5", "q": "Đôi giày này bao nhiêu tiền?", "ans": [ "How much are these shoes", "How much are these", "How much do these shoes cost", "How much is this pair of shoes" ], "e": "shoes là số nhiều nên dùng are và these." }, { "t": "type", "id": "1g6", "q": "Tôi mặc thử được không? (1 cái áo)", "ans": [ "Can I try it on", "Could I try it on", "May I try it on", "Can I try this on" ], "e": "try on = mặc thử. Đại từ it đứng giữa: try it on." }, { "t": "type", "id": "1g7", "q": "Mùa đông tôi thích mặc áo len hơn.", "ans": [ "I prefer wearing a sweater in winter", "I prefer wearing sweaters in winter", "In winter I prefer wearing a sweater", "In winter I prefer wearing sweaters", "I prefer to wear a sweater in winter", "I prefer to wear sweaters in winter", "In winter I prefer to wear sweaters", "In winter I prefer to wear a sweater" ], "e": "prefer + V-ing: I prefer wearing…" }, {"t": "mcq", "id": "1g8", "say": "This dress looks great on you. You look really slim!", "q": "“This dress looks great on you. You look really slim!”", "o": ["Chiếc váy này hơi chật với bạn.", "Chiếc váy này rất hợp với bạn. Trông bạn thon thả lắm!", "Bạn nên mua chiếc váy này cho em gái."], "a": 1, "e": "look great on you = mặc rất đẹp. slim (Bài 16) = thon thả."}, {"t": "mcq", "id": "1g9", "say": "I'm looking for a jacket for my brother. He's tall and muscular.", "q": "“I'm looking for a jacket for my brother. He's tall and muscular.”", "o": ["Tôi đang tìm một chiếc áo khoác cho anh trai. Anh ấy cao và vạm vỡ.", "Tôi đang mặc áo khoác của anh trai.", "Anh trai tôi đang tìm áo khoác."], "a": 0, "e": "muscular (Bài 16) = vạm vỡ. I'm looking for… (Bài 18: thì hiện tại tiếp diễn)."}, {"t": "type", "id": "1g10", "q": "Chị ấy đang thử một chiếc áo len màu đỏ.", "ans": ["She is trying on a red sweater", "She is trying on a red jumper", "She's trying on a red sweater", "She's trying on a red jumper", "She is trying a red sweater on", "She is trying a red jumper on", "She's trying a red sweater on", "She's trying a red jumper on"], "e": "She's trying on a red sweater. (đang làm gì – Bài 18)"}, {"t": "type", "id": "1g11", "q": "Người bán hàng rất lịch sự và thân thiện.", "ans": ["The shop assistant is very polite and friendly", "The shop assistant is very friendly and polite", "The sales assistant is very polite and friendly", "The sales assistant is very friendly and polite", "The salesperson is very polite and friendly", "The salesperson is very friendly and polite", "The sales person is very polite and friendly", "The sales person is very friendly and polite", "The saleswoman is very polite and friendly", "The saleswoman is very friendly and polite", "The salesman is very polite and friendly", "The salesman is very friendly and polite", "The seller is very polite and friendly", "The seller is very friendly and polite", "The clerk is very polite and friendly", "The clerk is very friendly and polite", "The shop staff is very polite and friendly", "The shop staff is very friendly and polite", "The staff is very polite and friendly", "The staff is very friendly and polite"], "e": "The shop assistant is very polite and friendly. (polite, friendly – Bài 16)"}, {"t": "type", "id": "1g12", "q": "Bố tôi đang mặc một chiếc áo sơ mi trắng.", "ans": ["My father is wearing a white shirt", "My father 's wearing a white shirt", "My dad is wearing a white shirt", "My dad 's wearing a white shirt"], "e": "My father is wearing a white shirt. (be wearing – Bài 18)"} ] } ]
 },
 {
  "id": "p2",
  "c": "lav",
  "n": "2",
  "t": "Grammar and Structures",
  "tvi": "Mẫu câu và ngữ pháp",
  "tag": "Cơ bản",
  "short": "Grammar",
  "blocks": [ { "sub": "Quick reminder", "subvi": "Nhớ nhanh", "d": [ { "en": "put on = the action of getting dressed", "vi": "put on: hành động mặc vào, đội vào, đeo vào", "ex": "Please put on your jacket." }, { "en": "wear / be wearing = having clothes on (a state)", "vi": "wear / be wearing: trạng thái đang mặc", "ex": "She is wearing a red dress." }, { "en": "prefer + V-ing / noun", "vi": "thích (làm gì / cái gì) hơn", "ex": "I prefer wearing jeans." }, { "en": "prefer A to B (not “than”)", "vi": "thích A hơn B (không dùng than)", "ex": "I prefer sneakers to high heels." }, { "en": "How much is + singular noun", "vi": "How much is + danh từ số ít", "ex": "How much is this scarf?" }, { "en": "How much are + plural noun", "vi": "How much are + danh từ số nhiều. jeans, trousers, shoes, socks luôn ở dạng số nhiều.", "ex": "How much are these jeans?" } ], "items": [ { "t": "mcq", "id": "2a", "q": "How much ___ these jeans?", "o": [ "is", "are", "do" ], "a": 1, "e": "jeans luôn ở dạng số nhiều nên dùng are." }, { "t": "mcq", "id": "2b", "q": "How much ___ this scarf?", "o": [ "is", "are", "does" ], "a": 0, "e": "scarf là số ít nên dùng is." }, { "t": "mcq", "id": "2c", "q": "A: How much are the sneakers?  B: ___ 900,000 dong.", "o": [ "It's", "They're", "There's" ], "a": 1, "e": "sneakers số nhiều nên trả lời They're." }, { "t": "mcq", "id": "2d", "q": "It's cold outside. ___ your jacket!", "o": [ "Put on", "Wear", "Wearing" ], "a": 0, "e": "Yêu cầu hành động mặc vào: put on." }, { "t": "mcq", "id": "2e", "q": "Look! Anna ___ a beautiful red dress today.", "o": [ "puts on", "is wearing", "wear" ], "a": 1, "e": "Mô tả trang phục đang mặc: is wearing." }, { "t": "mcq", "id": "2f", "q": "What ___ you wearing today?", "o": [ "do", "are", "is" ], "a": 1, "e": "What are you wearing? (thì hiện tại tiếp diễn)." }, { "t": "mcq", "id": "2g", "q": "I prefer ___ sneakers to high heels.", "o": [ "wear", "wearing", "to wearing" ], "a": 1, "e": "prefer + V-ing." }, { "t": "mcq", "id": "2h", "q": "I prefer a long skirt ___ a short one.", "o": [ "than", "to", "from" ], "a": 1, "e": "prefer A to B (không dùng than)." }, { "t": "mcq", "id": "2i", "q": "I prefer a long skirt to a short ___.", "o": [ "it", "one", "skirt one" ], "a": 1, "e": "one thay cho danh từ đếm được số ít đã nhắc (skirt)." }, { "t": "mcq", "id": "2j", "q": "I need a new ___ of jeans.", "o": [ "pair", "piece", "one" ], "a": 0, "e": "a pair of jeans / shoes / socks / trousers = một chiếc quần, một đôi giày…" } ] } ]
 },
 {
  "id": "p3",
  "c": "sky",
  "n": "3",
  "t": "Listening: Buying Sneakers",
  "tvi": "Nghe hội thoại: Mua giày",
  "tag": "Nghe",
  "short": "Listening",
  "blocks": [ { "sub": "Listen and answer", "subvi": "Nghe và trả lời", "d": "Tap ▶ to listen to Linh buying sneakers. Try to listen before you read the conversation.", "dvi": "Bấm ▶ để nghe Linh mua giày. Cố gắng nghe trước khi xem lời thoại.", "dialog": [ [ "Clerk", "Hi there! Can I help you?" ], [ "Linh", "Yes, please. I'm looking for some sneakers." ], [ "Clerk", "Sure. What size are you?" ], [ "Linh", "I'm a size thirty-eight." ], [ "Clerk", "And what color would you like?" ], [ "Linh", "White, please. White goes with everything." ], [ "Clerk", "How about these? They're on sale today." ], [ "Linh", "They're nice. How much are they?" ], [ "Clerk", "They're six hundred and fifty thousand dong." ], [ "Linh", "Can I try them on?" ], [ "Clerk", "Of course. How do they feel?" ], [ "Linh", "Hmm, they're a bit tight. Do you have a size thirty-nine?" ], [ "Clerk", "Yes, here you are." ], [ "Linh", "Perfect! I'll take them. Can I pay by card?" ], [ "Clerk", "Sure, no problem." ] ], "items": [ { "t": "mcq", "id": "3a", "q": "What is Linh looking for?", "o": [ "a jacket", "some sneakers", "some sandals" ], "a": 1, "e": "I'm looking for some sneakers." }, { "t": "mcq", "id": "3b", "q": "What color does she want?", "o": [ "black", "white", "blue" ], "a": 1, "e": "White, please." }, { "t": "mcq", "id": "3c", "q": "Why does she want that color?", "o": [ "It's cheap.", "It goes with everything.", "It's her favorite color." ], "a": 1, "e": "White goes with everything = màu trắng hợp với mọi thứ." }, { "t": "mcq", "id": "3d", "q": "How much are the sneakers?", "o": [ "560,000 dong", "650,000 dong", "615,000 dong" ], "a": 1, "e": "six hundred and fifty thousand = 650,000." }, { "t": "mcq", "id": "3e", "q": "What's the problem with the first pair?", "o": [ "They're a bit tight.", "They're a bit loose.", "They're dirty." ], "a": 0, "e": "tight = chật." }, { "t": "mcq", "id": "3f", "q": "What size does she buy?", "o": [ "38", "39", "40" ], "a": 1, "e": "Do you have a size thirty-nine? → cô ấy mua size 39." }, { "t": "mcq", "id": "3g", "q": "How does she pay?", "o": [ "in cash", "by card", "She doesn't pay." ], "a": 1, "e": "Can I pay by card?" } ] } ]
 },
 {
  "id": "p4",
  "c": "mint",
  "n": "4",
  "t": "Reading: Uniforms – for or against?",
  "tvi": "Đọc hiểu: Đồng phục – ủng hộ hay phản đối?",
  "tag": "Đọc",
  "short": "Reading",
  "blocks": [ { "sub": "Read the text", "subvi": "Đọc bài", "d": "Look at the photos of the three people and read the three texts from the lesson.", "dvi": "Xem ảnh ba người và đọc ba đoạn văn trong bài giảng.", "images": [ { "src": "uniforms_photos.jpg", "alt": "Jon, Marie và Sarah" }, { "src": "uniforms_text.jpg", "alt": "Bài đọc: Three people say what they think" } ], "items": [ { "t": "mcq", "id": "5a", "compact": true, "q": "Text 1 is about…", "o": [ "Jon", "Marie", "Sarah" ], "a": 2, "e": "Text 1 nói về đồng phục có tie và skirt: đó là Sarah, học sinh." }, { "t": "mcq", "id": "5b", "compact": true, "q": "Text 2 is about…", "o": [ "Jon", "Marie", "Sarah" ], "a": 1, "e": "White nylon top, a bit like a nurse's uniform: Marie, làm ở hiệu thuốc." }, { "t": "mcq", "id": "5c", "compact": true, "q": "Text 3 is about…", "o": [ "Jon", "Marie", "Sarah" ], "a": 0, "e": "Dark blue jacket, white shirt and tie; người ta cần nhìn thấy anh khi cần giúp: Jon, tiếp viên hàng không." }, { "t": "mcq", "id": "5d", "q": "Who thinks uniforms are a good idea, but doesn't like his/her uniform?", "o": [ "Jon", "Marie", "Sarah" ], "a": 1, "e": "Marie: I'm not against uniforms, but my uniform just isn't practical!" }, { "t": "mcq", "id": "5e", "q": "Who thinks uniforms are a good idea and quite likes his/her uniform?", "o": [ "Jon", "Marie", "Sarah" ], "a": 2, "e": "Sarah: Our uniform is OK… I think uniforms are a good idea." }, { "t": "mcq", "id": "5f", "q": "Who really likes his/her uniform?", "o": [ "Jon", "Marie", "Sarah" ], "a": 0, "e": "Jon: I like it, it's nice and comfortable, so I'm happy to wear it." }, { "t": "mcq", "id": "5g", "compact": true, "q": "True or False? Sarah likes the tie.", "o": [ "True", "False" ], "a": 1, "e": "Sai. Sarah không thích cái tie vì khó thắt (difficult to put on)." }, { "t": "mcq", "id": "5h", "compact": true, "q": "True or False? Marie is cold in winter.", "o": [ "True", "False" ], "a": 0, "e": "Đúng. Cô không được mặc gì bên ngoài nên mùa đông khá lạnh." }, { "t": "mcq", "id": "5i", "compact": true, "q": "True or False? Sarah prefers trousers to skirts.", "o": [ "True", "False" ], "a": 0, "e": "Đúng: I prefer trousers." }, { "t": "mcq", "id": "5j", "q": "What does “get dressed” mean? (“It's easy to get dressed in the morning.”)", "o": [ "mặc quần áo", "mua quần áo", "giặt quần áo" ], "a": 0, "e": "get dressed = mặc quần áo (để chuẩn bị đi đâu).", "qvi": "get dressed nghĩa là gì?" }, { "t": "mcq", "id": "5k", "q": "What does “practical” mean? (“My uniform just isn't practical.”)", "o": [ "đẹp", "tiện dụng, thực tế", "đắt tiền" ], "a": 1, "e": "practical = tiện dụng, thực tế.", "qvi": "practical nghĩa là gì?" } ] } ]
 },
 {
  "id": "p5",
  "c": "lemon",
  "n": "5",
  "t": "Sentence Order",
  "tvi": "Sắp xếp câu",
  "tag": "Cơ bản",
  "short": "Word order",
  "blocks": [ { "sub": "Make sentences", "subvi": "Ghép từ thành câu", "d": "Tap the words in order to make a correct sentence. Tap a chosen word to remove it.", "dvi": "Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.", "items": [ { "t": "order", "id": "6a", "w": [ "are", "How", "these", "much", "jeans?" ], "ans": "How much are these jeans?", "e": "jeans số nhiều nên dùng are, these." }, { "t": "order", "id": "6b", "w": [ "dress", "Can", "try", "on?", "this", "I" ], "ans": "Can I try this dress on?", "e": "try + đồ + on." }, { "t": "order", "id": "6c", "w": [ "sneakers", "I", "to", "wearing", "high heels.", "prefer" ], "ans": "I prefer wearing sneakers to high heels.", "e": "prefer V-ing … to …" }, { "t": "order", "id": "6d", "w": [ "today?", "you", "What", "wearing", "are" ], "ans": "What are you wearing today?", "e": "Hỏi về trang phục hôm nay." }, { "t": "order", "id": "6e", "w": [ "in", "have", "a", "Do", "smaller size?", "you", "this" ], "ans": "Do you have this in a smaller size?", "e": "Hỏi size khác: in a smaller / larger size." }, { "t": "order", "id": "6f", "w": [ "a", "for", "jacket.", "I'm", "warm", "looking" ], "ans": "I'm looking for a warm jacket.", "e": "look for = tìm (mua)." } ], "noPrompt": true } ]
 },
 {
  "id": "p6",
  "c": "pink",
  "n": "6",
  "t": "Complete the Conversation",
  "tvi": "Điền từ vào hội thoại",
  "tag": "Trung bình",
  "short": "Fill in",
  "blocks": [ { "sub": "At the clothes shop", "subvi": "Ở cửa hàng quần áo", "d": "Write one word in each gap. Tap 💡 for a hint.", "dvi": "Điền một từ vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.", "items": [ { "t": "type", "id": "7a", "q": "Clerk: Good afternoon. Can I ____ you?", "ans": [ "help" ], "hint": "Giúp đỡ", "e": "Can I help you? = Tôi giúp gì được cho bạn?" }, { "t": "type", "id": "7b", "q": "Customer: Yes. I'm ____ for a dress for a party.", "ans": [ "looking" ], "hint": "look for = tìm", "e": "I'm looking for… = Tôi đang tìm…" }, { "t": "type", "id": "7c", "q": "Clerk: What ____ are you?", "ans": [ "size" ], "hint": "S, M, L…", "e": "What size are you? = Bạn mặc size gì?" }, { "t": "type", "id": "7d", "q": "Customer: Medium, I think. Can I ____ it on?", "ans": [ "try" ], "hint": "___ on = mặc thử", "e": "try on = mặc thử." }, { "t": "type", "id": "7e", "q": "Clerk: Sure. The fitting ____ is over there.", "ans": [ "room" ], "hint": "Phòng thử đồ = fitting ___", "e": "fitting room = phòng thử đồ." }, { "t": "type", "id": "7f", "q": "Customer: It's perfect! How ____ is it?", "ans": [ "much" ], "hint": "Hỏi giá", "e": "How much is it?" }, { "t": "type", "id": "7g", "q": "Clerk: It's 700,000 dong, but it's 20% ____ today.", "ans": [ "off" ], "hint": "giảm 20% = 20% ___", "e": "20% off = giảm 20%." }, { "t": "type", "id": "7h", "q": "Customer: Great, I'll ____ it.", "ans": [ "take", "buy" ], "hint": "Quyết định mua: I'll ___ it.", "e": "I'll take it. = Tôi lấy cái này (quyết định mua)." } ] } ]
 },
 {
  "id": "p7",
  "c": "peach",
  "n": "7",
  "t": "Real-life Shopping",
  "tvi": "Mở rộng: Mua sắm ngoài đời thực",
  "tag": "Mở rộng",
  "short": "Real life",
  "blocks": [ { "sub": "7A · Useful phrases", "subvi": "Mẫu câu hữu ích", "d": "Tap 🔊, listen and repeat.", "dvi": "Bấm 🔊 để nghe và nhắc lại theo.", "phrases": [ [ "Trong cửa hàng", "I'm just looking, thanks.", "Tôi chỉ xem thôi, cảm ơn." ], [ "Trong cửa hàng", "Excuse me, where are the jackets?", "Xin lỗi, áo khoác ở khu nào ạ?" ], [ "Trong cửa hàng", "Do you have this in blue?", "Mẫu này có màu xanh không?" ], [ "Size & thử đồ", "Can I try it on? / Can I try them on?", "Tôi thử được không? (it: 1 món · them: quần, giày…)" ], [ "Size & thử đồ", "Where's the fitting room?", "Phòng thử đồ ở đâu?" ], [ "Size & thử đồ", "It's a bit tight / loose.", "Hơi chật / hơi rộng." ], [ "Size & thử đồ", "Do you have this in a medium?", "Có size M không? (small · medium · large)" ], [ "Size & thử đồ", "It doesn't fit. / It fits perfectly.", "Không vừa. / Vừa khít." ], [ "Giá & thanh toán", "It's 20% off.", "Đang giảm 20%." ], [ "Giá & thanh toán", "Can you give me a discount?", "Giảm giá cho tôi được không?" ], [ "Giá & thanh toán", "Can I pay by card? / in cash?", "Trả bằng thẻ / tiền mặt được không?" ], [ "Đổi & trả", "I'd like to return this.", "Tôi muốn trả lại món này." ], [ "Đổi & trả", "Can I exchange it for a larger size?", "Đổi sang size lớn hơn được không?" ], [ "Đổi & trả", "Here's the receipt.", "Đây là hóa đơn." ] ] }, { "sub": "7B · British vs American English", "subvi": "Anh-Anh và Anh-Mỹ", "d": "The same item can have different names in the UK and the US.", "dvi": "Cùng một món đồ, người Anh và người Mỹ gọi khác nhau.", "table": { "head": [ "Nghĩa", "🇬🇧 Anh-Anh", "🇺🇸 Anh-Mỹ" ], "rows": [ [ "quần dài", "trousers", "pants" ], [ "giày thể thao", "trainers", "sneakers" ], [ "áo len", "jumper", "sweater" ], [ "đồ ngủ", "pyjamas", "pajamas" ], [ "đồ lót (quần lót)", "pants / underwear", "underwear" ], [ "cửa hàng", "shop", "store" ] ] } }, { "sub": "7C · Listening for prices", "subvi": "Nghe giá tiền", "d": "Tap 🔊 and choose the price you hear.", "dvi": "Bấm 🔊 và chọn giá bạn nghe được.", "items": [ { "t": "mcq", "id": "8c1", "say": "It's three hundred and fifty thousand dong.", "q": "", "o": [ "315,000", "350,000", "305,000" ], "a": 1, "e": "three hundred and fifty thousand = 350,000." }, { "t": "mcq", "id": "8c2", "say": "They're one million two hundred thousand dong.", "q": "", "o": [ "120,000", "1,020,000", "1,200,000" ], "a": 2, "e": "one million two hundred thousand = 1,200,000." }, { "t": "mcq", "id": "8c3", "say": "It's only ninety-nine thousand dong.", "q": "", "o": [ "99,000", "19,000", "90,000" ], "a": 0, "e": "ninety-nine thousand = 99,000." }, { "t": "mcq", "id": "8c4", "say": "That's four hundred and fifteen thousand dong.", "q": "", "o": [ "450,000", "415,000", "405,000" ], "a": 1, "e": "four hundred and fifteen thousand = 415,000. Chú ý fifteen (15) và fifty (50)." } ], "noPrompt": true }, { "sub": "7D · What would you say?", "subvi": "Bạn sẽ nói gì?", "d": "Choose the best sentence for each situation.", "dvi": "Chọn câu phù hợp nhất cho tình huống.", "items": [ { "t": "mcq", "id": "8d1", "q": "A shop assistant asks: “Are you looking for anything in particular?” You just want to look around.", "o": [ "I'm just looking, thanks.", "No, I'm not.", "I'm wearing it." ], "a": 0, "e": "I'm just looking, thanks. vừa lịch sự vừa tự nhiên.", "qvi": "Nhân viên hỏi bạn có tìm gì cụ thể không. Bạn chỉ muốn xem." }, { "t": "mcq", "id": "8d2", "q": "You want to ask if they have another color.", "o": [ "Do you have this in another color?", "Is this color?", "Can I color it?" ], "a": 0, "e": "Do you have this in + màu/size?", "qvi": "Bạn muốn hỏi có màu khác không." }, { "t": "mcq", "id": "8d3", "q": "The cashier asks: “Cash or card?” You want to pay by card.", "o": [ "Card, please.", "Yes, please.", "I'm fine." ], "a": 0, "e": "Trả lời ngắn gọn: Card, please. / Cash, please.", "qvi": "Thu ngân hỏi tiền mặt hay thẻ. Bạn muốn trả bằng thẻ." }, { "t": "mcq", "id": "8d4", "q": "What does “Can I get a refund?” mean?", "o": [ "Tôi được đổi size không?", "Tôi được hoàn tiền không?", "Tôi được giảm giá không?" ], "a": 1, "e": "refund = hoàn tiền. exchange = đổi hàng.", "qvi": "\"Can I get a refund?\" nghĩa là gì?" }, { "t": "mcq", "id": "8d5", "q": "In the UK, you say “I like your pants!”. What might a British person think you mean?", "o": [ "Quần dài", "Quần lót", "Giày" ], "a": 1, "e": "Ở Anh, pants thường là quần lót. Khi nói với người Anh, nên dùng trousers.", "qvi": "Ở Anh, nếu bạn khen \"I like your pants!\", người Anh có thể hiểu bạn khen gì?" } ] } ]
 },
 {
  "id": "p8",
  "c": "lav",
  "n": "8",
  "t": "Advanced",
  "tvi": "Nâng cao",
  "tag": "Nâng cao ⭐",
  "short": "Advanced",
  "blocks": [ { "sub": "8A · Find the mistake", "subvi": "Tìm lỗi sai", "d": "Each sentence has one wrong word. Tap the wrong word to see the correction.", "dvi": "Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.", "items": [ { "t": "err", "id": "9a1", "s": "How much is these shoes?", "bad": 2, "fix": "How much are these shoes?", "e": "shoes số nhiều nên dùng are." }, { "t": "err", "id": "9a2", "s": "I prefer wear jeans at the weekend.", "bad": 2, "fix": "I prefer wearing jeans at the weekend.", "e": "prefer + V-ing." }, { "t": "err", "id": "9a3", "s": "Look! She is wear a lovely scarf.", "bad": 3, "fix": "Look! She is wearing a lovely scarf.", "e": "be + V-ing: is wearing." }, { "t": "err", "id": "9a4", "s": "I prefer sneakers than high heels.", "bad": 3, "fix": "I prefer sneakers to high heels.", "e": "prefer A to B, không dùng than." }, { "t": "err", "id": "9a5", "s": "This dress is too big. It doesn't suit me.", "bad": 7, "fix": "This dress is too big. It doesn't fit me.", "e": "Nói về kích cỡ thì dùng fit. suit là hợp về kiểu dáng, màu sắc." }, { "t": "err", "id": "9a6", "s": "These trousers is too long for me.", "bad": 2, "fix": "These trousers are too long for me.", "e": "trousers luôn số nhiều nên dùng are." } ], "noPrompt": true }, { "sub": "8B · fit, suit, match, go with", "subvi": "Phân biệt fit, suit, match, go with", "d": "fit = right size · suit = looks good on a person · match / go with = looks good with another item.", "dvi": "fit: vừa cỡ · suit: hợp với người mặc · match / go with: hợp với món đồ khác.", "items": [ { "t": "mcq", "id": "9b1", "q": "These shoes are too small. They don't ___ me.", "o": [ "fit", "suit", "match" ], "a": 0, "e": "Kích cỡ: fit." }, { "t": "mcq", "id": "9b2", "q": "Red really ___ you! You look amazing.", "o": [ "fits", "suits", "goes" ], "a": 1, "e": "Hợp với người: suits." }, { "t": "mcq", "id": "9b3", "q": "Your bag ___ your shoes. They're both brown.", "o": [ "fits", "suits", "matches" ], "a": 2, "e": "Hai món đồ hợp nhau: matches / goes with." }, { "t": "mcq", "id": "9b4", "q": "Does this belt go ___ my trousers?", "o": [ "to", "with", "for" ], "a": 1, "e": "go with = hợp với." }, { "t": "mcq", "id": "9b5", "q": "This sweater isn't tight. It's quite ___.", "o": [ "loose", "short", "formal" ], "a": 0, "e": "tight (chật) ↔ loose (rộng)." } ] }, { "sub": "8C · Natural responses", "subvi": "Phản hồi tự nhiên", "d": "Choose the most natural and polite answer.", "dvi": "Chọn câu trả lời tự nhiên và lịch sự nhất.", "items": [ { "t": "mcq", "id": "9c1", "who": "Clerk", "line": "How does it fit?", "q": "Your answer:", "o": [ "It's a little tight around the shoulders.", "It fits me is good.", "Yes, it fits." ], "a": 0, "e": "Mô tả cụ thể: a little tight around the shoulders (hơi chật ở vai)." }, { "t": "mcq", "id": "9c2", "who": "You", "line": "(You want to return a shirt.)", "q": "You say:", "o": [ "Give me money back.", "I'd like to return this shirt. Here's the receipt.", "This shirt is no." ], "a": 1, "e": "I'd like to… là cách nói lịch sự khi yêu cầu.", "qvi": "Bạn nói:", "linevi": "(Bạn muốn trả lại một chiếc áo sơ mi)" }, { "t": "mcq", "id": "9c3", "who": "Clerk", "line": "Would you like a bag?", "q": "You already have a bag. You say:", "o": [ "No, thanks. I've got one.", "No bag.", "I don't like." ], "a": 0, "e": "No, thanks. + lý do ngắn.", "qvi": "Bạn đã có túi. Bạn nói:" }, { "t": "mcq", "id": "9c4", "who": "Friend", "line": "Does this dress look OK on me?", "q": "You think the blue one suits her better. You say:", "o": [ "No. It's ugly.", "It's nice, but I think the blue one suits you better.", "I prefer blue than it." ], "a": 1, "e": "Khen trước, gợi ý sau: lịch sự và tự nhiên.", "qvi": "Bạn thấy cái màu xanh hợp với bạn ấy hơn. Bạn nói:" }, { "t": "mcq", "id": "9c5", "who": "Clerk", "line": "I'm sorry, we don't have it in your size.", "q": "You say:", "o": [ "Will you get more in?", "You must have it.", "Why not?" ], "a": 0, "e": "get more in = nhập thêm hàng. Câu hỏi lịch sự, hữu ích.", "qvi": "Bạn nói:" }, { "t": "mcq", "id": "9c6", "who": "You", "line": "(The trousers are too long. You want to change them.)", "q": "You say:", "o": [ "Can I exchange these for a shorter pair?", "Change it.", "These are long, so no." ], "a": 0, "e": "exchange A for B = đổi A lấy B. Dùng pair cho quần.", "qvi": "Bạn nói:", "linevi": "(Chiếc quần quá dài, bạn muốn đổi)" } ] }, { "sub": "8D · Writing", "subvi": "Viết đoạn văn", "d": "Write 50–80 words: What do you usually wear to work and at the weekend? Do you prefer casual or formal clothes? Your teacher will mark this part.", "dvi": "Viết 50–80 từ: Bạn thường mặc gì đi làm và cuối tuần? Bạn thích mặc đồ casual hay formal hơn? Phần này giáo viên chấm.", "items": [ { "t": "free", "id": "9d", "checks": [ "Use at least 5 clothes words · Dùng ít nhất 5 từ vựng về quần áo", "Use prefer + V-ing or prefer A to B · Dùng prefer + V-ing hoặc prefer A to B", "Use casual or formal · Dùng casual hoặc formal", "Give a reason (because…) · Nêu lý do" ], "model": "At work, I usually wear formal clothes: a white shirt, black trousers and a belt. My office is quite formal, so I can't wear jeans. At the weekend, I prefer wearing casual clothes because they're more comfortable. I usually wear a T-shirt, jeans and sneakers. In summer, I prefer sandals to sneakers. I think I prefer casual clothes to formal clothes because I can relax in them.", "q": "Write your paragraph here:", "qvi": "Viết đoạn văn của bạn:" } ] } ]
 },
 {
  "id": "p9",
  "c": "sky",
  "n": "9",
  "t": "Speaking",
  "tvi": "Phản xạ giao tiếp",
  "tag": "Nói",
  "short": "Speaking",
  "blocks": [ { "sub": "Speak out loud", "subvi": "Nói thành tiếng", "d": "Read the situation and say your answer out loud. Tap ⏺ Record to record yourself, listen again, then tap “See examples”. Your teacher will listen to your recordings.", "dvi": "Đọc tình huống, nói câu trả lời thành tiếng. Bấm ⏺ Record để thu giọng, nghe lại, rồi bấm \"See examples\" để xem câu mẫu. Giáo viên sẽ nghe bài ghi âm của bạn.", "items": [ { "t": "speak", "id": "10a", "q": "A colleague asks: “What are you wearing to the party tonight?”", "model": [ "I'm wearing a black dress and high heels.", "I think I'll wear a shirt and jeans. It's a casual party." ], "qvi": "Đồng nghiệp hỏi tối nay bạn mặc gì đi tiệc." }, { "t": "speak", "id": "10b", "q": "You see a nice bag and want to know the price.", "model": [ "Excuse me, how much is this handbag?", "Excuse me, how much is this bag, please?" ], "qvi": "Bạn thấy một chiếc túi đẹp và muốn biết giá." }, { "t": "speak", "id": "10c", "q": "You try on a top but it's a bit tight. Ask for a bigger size.", "model": [ "It's a bit tight. Do you have this in a larger size?", "Could I try a medium, please?" ], "qvi": "Bạn mặc thử áo nhưng hơi chật, muốn xin size lớn hơn." }, { "t": "speak", "id": "10d", "q": "The price is a bit high. Ask for a discount.", "model": [ "It's a bit expensive. Can you give me a discount?", "Is there any discount on this?" ], "qvi": "Bạn thấy giá hơi cao và muốn xin giảm giá." }, { "t": "speak", "id": "10e", "q": "A friend asks what you like wearing in summer.", "model": [ "I prefer wearing T-shirts and shorts in summer.", "In summer, I prefer sandals to sneakers." ], "qvi": "Bạn của bạn hỏi bạn thích mặc gì vào mùa hè." }, { "t": "speak", "id": "10f", "q": "You want to return some shoes because they don't fit.", "model": [ "I'd like to return these shoes. They don't fit. Here's the receipt.", "These shoes don't fit. Can I get a refund?" ], "qvi": "Bạn muốn trả lại đôi giày vì không vừa." } ] } ]
 }
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["19"] = { id:"19", title:"Lesson 19: Clothes and Shopping", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|t-shirt": "lessons/19/tts/cad8a14a27b2.m.mp3",
"0|i'm wearing a white t-shirt.": "lessons/19/tts/8a097f56e432.m.mp3",
"0|shirt": "lessons/19/tts/c1b64c46e3f4.m.mp3",
"0|he wears a shirt to work.": "lessons/19/tts/a5b0e7418214.m.mp3",
"0|jacket": "lessons/19/tts/6c5562b80299.m.mp3",
"0|put on your jacket. it's cold!": "lessons/19/tts/d1cc9e62b584.m.mp3",
"0|sweater": "lessons/19/tts/969bef933d70.m.mp3",
"0|i love my warm sweater.": "lessons/19/tts/7b9557ba7003.m.mp3",
"0|jeans": "lessons/19/tts/105160c328e4.m.mp3",
"0|these jeans are too long.": "lessons/19/tts/8d8306348885.m.mp3",
"0|trousers. pants.": "lessons/19/tts/277376717ef2.m.mp3",
"0|i need black trousers for work.": "lessons/19/tts/bad76eaedce6.m.mp3",
"0|dress": "lessons/19/tts/797e94a7f644.m.mp3",
"0|that dress looks great on you.": "lessons/19/tts/b86466202e02.m.mp3",
"0|skirt": "lessons/19/tts/bbe97f8a0f37.m.mp3",
"0|she prefers long skirts.": "lessons/19/tts/0abb5e099b6e.m.mp3",
"0|pyjamas": "lessons/19/tts/669c264cbe8a.m.mp3",
"0|i'm still in my pyjamas!": "lessons/19/tts/9696c041c495.m.mp3",
"0|underwear": "lessons/19/tts/ba1f675ab987.m.mp3",
"0|underwear is on the second floor.": "lessons/19/tts/e93599aa27d2.m.mp3",
"0|socks": "lessons/19/tts/e00e8a5383ab.m.mp3",
"0|i need a new pair of socks.": "lessons/19/tts/37fbfdaf9668.m.mp3",
"0|sneakers": "lessons/19/tts/cdf985742163.m.mp3",
"0|sneakers are comfortable.": "lessons/19/tts/943049d2bfdc.m.mp3",
"0|high heels": "lessons/19/tts/1a427415b9c8.m.mp3",
"0|i can't walk in high heels.": "lessons/19/tts/a229f5472452.m.mp3",
"0|sandals": "lessons/19/tts/374fe84434fa.m.mp3",
"0|i wear sandals in summer.": "lessons/19/tts/7f5dddada167.m.mp3",
"0|flip-flops": "lessons/19/tts/9cbf22d4f944.m.mp3",
"0|flip-flops are great for the beach.": "lessons/19/tts/9dd2128d11d9.m.mp3",
"0|scarf": "lessons/19/tts/1c2a8e77474b.m.mp3",
"0|this scarf is really soft.": "lessons/19/tts/c2f4d4bcfc0a.m.mp3",
"0|belt": "lessons/19/tts/bfee3d806795.m.mp3",
"0|this belt is too short.": "lessons/19/tts/e9b476df002a.m.mp3",
"0|handbag": "lessons/19/tts/966a21858af9.m.mp3",
"0|how much is this handbag?": "lessons/19/tts/bc018c2fe4e3.m.mp3",
"0|casual": "lessons/19/tts/1b4d15192d16.m.mp3",
"0|i wear casual clothes at the weekend.": "lessons/19/tts/2d6d7f587247.m.mp3",
"0|formal": "lessons/19/tts/ad23087d976a.m.mp3",
"0|you need formal clothes for the interview.": "lessons/19/tts/4fba30dcbaf3.m.mp3",
"0|what are you wearing today?": "lessons/19/tts/d3ab1b9a31ff.m.mp3",
"1|i'm wearing a t-shirt and shorts.": "lessons/19/tts/597c13ca0fa6.f.mp3",
"0|what do you like wearing in winter?": "lessons/19/tts/70bcae9d0ed7.m.mp3",
"1|i prefer wearing a jacket and jeans.": "lessons/19/tts/679aa37b6c4f.f.mp3",
"0|how much is your skirt?": "lessons/19/tts/e77df69696d3.m.mp3",
"1|only 150,000 dong!": "lessons/19/tts/c7592f529bf3.f.mp3",
"0|what about these shoes?": "lessons/19/tts/6717ca6aeb25.m.mp3",
"1|they're about 500,000 dong.": "lessons/19/tts/06bab14c73c2.f.mp3",
"0|i prefer wearing a long skirt.": "lessons/19/tts/585a2ca28ce5.m.mp3",
"0|i prefer jeans.": "lessons/19/tts/e550413e8e1e.m.mp3",
"0|i prefer a long shirt to a short one.": "lessons/19/tts/5694069cb372.m.mp3",
"0|i prefer wearing sneakers to wearing high heels.": "lessons/19/tts/80c30c96af95.m.mp3",
"0|how much is this skirt?": "lessons/19/tts/eaba12bedba5.m.mp3",
"0|how much are these jeans?": "lessons/19/tts/fb36f29a9cbc.m.mp3",
"0|please put on your jacket.": "lessons/19/tts/dd5f121b8057.m.mp3",
"0|he is wearing a jacket.": "lessons/19/tts/3d4a346870cc.m.mp3",
"0|i'm just looking, thanks.": "lessons/19/tts/c19303fc138a.m.mp3",
"0|excuse me, where are the jackets?": "lessons/19/tts/b9309cf65193.m.mp3",
"0|do you have this in blue?": "lessons/19/tts/b8e4be8f7380.m.mp3",
"0|can i try it on?": "lessons/19/tts/ca7116cb59a1.m.mp3",
"0|where's the fitting room?": "lessons/19/tts/bcc439527e63.m.mp3",
"0|it's a bit tight": "lessons/19/tts/3a161be126fc.m.mp3",
"0|do you have this in a medium?": "lessons/19/tts/2e62679eab2d.m.mp3",
"0|it doesn't fit.": "lessons/19/tts/0d21f894b0f2.m.mp3",
"0|it's 20% off.": "lessons/19/tts/bab61cc7cd5a.m.mp3",
"0|can you give me a discount?": "lessons/19/tts/224b65e85563.m.mp3",
"0|can i pay by card?": "lessons/19/tts/5004960222c0.m.mp3",
"0|i'd like to return this.": "lessons/19/tts/5ea8a741e819.m.mp3",
"0|can i exchange it for a larger size?": "lessons/19/tts/6955af301a0a.m.mp3",
"0|here's the receipt.": "lessons/19/tts/a220035e98ef.m.mp3",
"0|trousers": "lessons/19/tts/467cc71c4000.m.mp3",
"0|this jacket doesn't fit me.": "lessons/19/tts/7f4b1df82c95.m.mp3",
"0|that dress really suits you!": "lessons/19/tts/63933d529c7e.m.mp3",
"0|this dress looks great on you. you look really slim!": "lessons/19/tts/8c06bc9f21df.m.mp3",
"0|i'm looking for a jacket for my brother. he's tall and muscular.": "lessons/19/tts/c2e382c96c03.m.mp3",
"0|she is wearing a red dress.": "lessons/19/tts/b405e3e5cf0c.m.mp3",
"0|i prefer wearing jeans.": "lessons/19/tts/99589f6d5042.m.mp3",
"0|i prefer sneakers to high heels.": "lessons/19/tts/d305362d05c1.m.mp3",
"0|how much is this scarf?": "lessons/19/tts/ae323145077a.m.mp3",
"0|hi there! can i help you?": "lessons/19/tts/1c7e463549c6.m.mp3",
"1|yes, please. i'm looking for some sneakers.": "lessons/19/tts/a0b5a94a7ee9.f.mp3",
"0|sure. what size are you?": "lessons/19/tts/b057d6a5ca76.m.mp3",
"1|i'm a size thirty-eight.": "lessons/19/tts/6fdaafeecedf.f.mp3",
"0|and what color would you like?": "lessons/19/tts/ac04a2d877bb.m.mp3",
"1|white, please. white goes with everything.": "lessons/19/tts/17cdb6caf917.f.mp3",
"0|how about these? they're on sale today.": "lessons/19/tts/75ccc90f4d59.m.mp3",
"1|they're nice. how much are they?": "lessons/19/tts/5bb1f85e442a.f.mp3",
"0|they're six hundred and fifty thousand dong.": "lessons/19/tts/3027964f8268.m.mp3",
"1|can i try them on?": "lessons/19/tts/a1a004dfbd73.f.mp3",
"0|of course. how do they feel?": "lessons/19/tts/f1f5c232c883.m.mp3",
"1|hmm, they're a bit tight. do you have a size thirty-nine?": "lessons/19/tts/fec03ee7a118.f.mp3",
"0|yes, here you are.": "lessons/19/tts/1c97175f1142.m.mp3",
"1|perfect! i'll take them. can i pay by card?": "lessons/19/tts/05a8a6429b96.f.mp3",
"0|sure, no problem.": "lessons/19/tts/95c4333558f5.m.mp3",
"0|it's three hundred and fifty thousand dong.": "lessons/19/tts/8dbaa0ca7b47.m.mp3",
"0|they're one million two hundred thousand dong.": "lessons/19/tts/23519cfc9441.m.mp3",
"0|it's only ninety-nine thousand dong.": "lessons/19/tts/37a0f83205a1.m.mp3",
"0|that's four hundred and fifteen thousand dong.": "lessons/19/tts/24879c353be6.m.mp3",
"0|how much are these shoes?": "lessons/19/tts/26eb9028d310.m.mp3",
"0|i prefer wearing jeans at the weekend.": "lessons/19/tts/5a87eaebc096.m.mp3",
"0|look! she is wearing a lovely scarf.": "lessons/19/tts/9449dfc885cf.m.mp3",
"0|this dress is too big. it doesn't fit me.": "lessons/19/tts/d0c7fa648fe3.m.mp3",
"0|these trousers are too long for me.": "lessons/19/tts/26935160d6e8.m.mp3",
"0|at work, i usually wear formal clothes: a white shirt, black trousers and a belt. my office is quite formal, so i can't wear jeans. at the weekend, i prefer wearing casual clothes because they're more comfortable. i usually wear a t-shirt, jeans and sneakers. in summer, i prefer sandals to sneakers. i think i prefer casual clothes to formal clothes because i can relax in them.": "lessons/19/tts/55e8141112ac.m.mp3",
"0|i'm wearing a black dress and high heels.": "lessons/19/tts/729b9aa39ab2.m.mp3",
"0|i think i'll wear a shirt and jeans. it's a casual party.": "lessons/19/tts/5e7299b0d060.m.mp3",
"0|excuse me, how much is this handbag?": "lessons/19/tts/4e160526f99a.m.mp3",
"0|excuse me, how much is this bag, please?": "lessons/19/tts/29fc6fae1a2d.m.mp3",
"0|it's a bit tight. do you have this in a larger size?": "lessons/19/tts/a923a8ac842b.m.mp3",
"0|could i try a medium, please?": "lessons/19/tts/8b70c38f678a.m.mp3",
"0|it's a bit expensive. can you give me a discount?": "lessons/19/tts/54687e840484.m.mp3",
"0|is there any discount on this?": "lessons/19/tts/6807eade2dc2.m.mp3",
"0|i prefer wearing t-shirts and shorts in summer.": "lessons/19/tts/6cef0ab1f66a.m.mp3",
"0|in summer, i prefer sandals to sneakers.": "lessons/19/tts/f24a7ae1279f.m.mp3",
"0|i'd like to return these shoes. they don't fit. here's the receipt.": "lessons/19/tts/5511b5fbc998.m.mp3",
"0|these shoes don't fit. can i get a refund?": "lessons/19/tts/ae0750658265.m.mp3"
});
/* TTS-CLIPS-END */
