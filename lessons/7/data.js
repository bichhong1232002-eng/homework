/* ====== DỮ LIỆU BÀI 7 · SMALL THINGS (Những món đồ nhỏ) ======
   Slide: 17 món đồ trong túi (ảnh cắt từ ảnh slide 3, đã xoá số thứ tự), a/an/the, this/that/these/those,
   bài nghe "top things people look for" (audio/top_things.mp3), bài đọc "Oh no! Where's my phone?" (img/where_phone.jpg),
   "Let's talk: Things in your bag". Không có bài tập riêng của cô nên dùng bài tập theo skill (~150 câu chấm điểm). */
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

/* Riêng bài 7: khung cho danh sách từ (6A) và nổi bật phần Writing */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=7(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-7")) return;
  const st = document.createElement("style"); st.id = "theme-7";
  st.textContent = "#p3 .q{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}#p3 .q .qtext{flex:0 0 300px;max-width:100%}#p3 .q .row{flex:0 0 auto}#p3 .q .row input{flex:0 0 64px;width:64px;min-width:0;text-align:center;font-size:20px;font-weight:700}#p3 .q>.hint,#p3 .q>div:last-child{flex-basis:100%}" +
    "#p5 .pbody>.sub:first-child p{background:#fff;border:2.5px solid #e59a62;border-radius:12px;padding:10px 14px;margin-top:8px;font-weight:700;color:#7a3a0d;letter-spacing:.3px}" +
    "p{white-space:pre-line}" +
    "#p8 .pbody>.sub:nth-child(3){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff6f9c;border-bottom:0;border-radius:20px 20px 0 0;padding:16px 18px 8px;margin-bottom:0;box-shadow:0 -2px 18px rgba(255,111,156,.25)}" +
    "#p8 .pbody>.sub:nth-child(3) h3{font-size:26px;color:#a1174a}" +
    "#p8 .pbody>.sub:nth-child(3) h3::before{content:'✍️ '}" +
    "#p8 .pbody>.sub:nth-child(3) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    "#p8 .pbody>.q{border:3px solid #ff6f9c;border-top:0;border-radius:0 0 20px 20px;background:#fff8fb;box-shadow:0 10px 22px rgba(255,111,156,.3);padding:16px 18px 18px;margin-top:0}" +
    "#p8 .pbody>.q .qtext{font-size:21px;color:#7a1038}" +
    "#p8 ul.check{list-style:none;padding:0;margin:12px 0 4px}" +
    "#p8 ul.check li{margin:7px 0;font-size:16.5px;font-weight:600;color:#3b1a2a}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Mobile phone",ipa:"/ˈməʊbaɪl fəʊn/",vi:"điện thoại di động",ex:"I use my mobile phone every day.",img:"Mobile_phone"},
 {w:"Watch",ipa:"/wɒtʃ/",vi:"đồng hồ đeo tay",ex:"My watch is on the table.",img:"Watch"},
 {w:"Tablet",ipa:"/ˈtæblət/",vi:"máy tính bảng",ex:"She reads the news on her tablet.",img:"Tablet"},
 {w:"Bag",ipa:"/bæɡ/",vi:"túi xách, ba lô",ex:"I carry a bag to work.",img:"Bag"},
 {w:"Wallet",ipa:"/ˈwɒlɪt/",vi:"ví (nam)",ex:"My wallet is in my bag.",img:"Wallet"},
 {w:"Purse",ipa:"/pɜːs/",vi:"ví (nữ, ví đựng tiền xu)",ex:"She keeps her coins in a small purse.",img:"Purse"},
 {w:"Pencil",ipa:"/ˈpensl/",vi:"bút chì",ex:"Can I borrow your pencil, please?",img:"Pencil"},
 {w:"Notebook",ipa:"/ˈnəʊtbʊk/",vi:"quyển vở, sổ tay",ex:"I write new words in my notebook.",img:"Notebook"},
 {w:"Glasses",ipa:"/ˈɡlɑːsɪz/",vi:"kính mắt",ex:"I can't read without my glasses.",img:"Glasses"},
 {w:"Photo",ipa:"/ˈfəʊtəʊ/",vi:"bức ảnh",ex:"This is a photo of my family.",img:"Photo"},
 {w:"ID card",ipa:"/aɪˈdiː kɑːd/",vi:"thẻ căn cước, chứng minh thư",ex:"Please show me your ID card.",img:"ID_card",say:"ID card"},
 {w:"Passport",ipa:"/ˈpɑːspɔːt/",vi:"hộ chiếu",ex:"You need a passport to travel abroad.",img:"Passport"},
 {w:"Camera",ipa:"/ˈkæmərə/",vi:"máy ảnh",ex:"He takes photos with his camera.",img:"Camera"},
 {w:"Bank card",ipa:"/ˈbæŋk kɑːd/",vi:"thẻ ngân hàng",ex:"I pay with my bank card.",img:"Bank_card"},
 {w:"Phone charger",ipa:"/fəʊn ˈtʃɑːdʒə/",vi:"sạc điện thoại",ex:"My phone is dead. Do you have a phone charger?",img:"Phone_charger"},
 {w:"Key",ipa:"/kiː/",vi:"chìa khoá",ex:"Where is my key?",img:"Key"},
 {w:"Umbrella",ipa:"/ʌmˈbrelə/",vi:"cái ô, cái dù",ex:"Take an umbrella. It's raining.",img:"Umbrella"}
];

const PHRASES = [
 ["","Oh no! Where's my phone?","Ôi không! Điện thoại của mình đâu rồi?"],
 ["","Have you seen my keys?","Bạn có thấy chìa khoá của mình không?"],
 ["","I can't find my wallet.","Tôi không tìm thấy ví của mình."],
 ["","I think I left my umbrella on the bus.","Tôi nghĩ tôi để quên cái ô trên xe buýt."],
 ["","Is this your bag? – Yes, it's mine. Thank you!","Đây là túi của bạn phải không? – Vâng, của tôi. Cảm ơn bạn!"],
 ["","Whose phone is this? – It's mine.","Điện thoại này của ai? – Của tôi."],
 ["","Can I borrow your pencil? – Sure. Here you go.","Cho tôi mượn bút chì của bạn được không? – Được. Của bạn đây."],
 ["","My phone is dead. Do you have a charger?","Điện thoại tôi hết pin rồi. Bạn có sạc không?"],
 ["","Could you show me your ID card, please?","Bạn có thể cho tôi xem thẻ căn cước được không?"],
 ["","Don't forget your passport!","Đừng quên hộ chiếu nhé!"],
 ["","Check your bag before you leave.","Hãy kiểm tra túi trước khi bạn đi."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Small things (Những món đồ nhỏ)",words:VOCAB.map(function(v){ return v.w; }),audio:{label:"🎧 Listen and repeat",src:"audio/vocabulary.mp3"}},
 {type:"images",c:"sky",title:"What can you see in this picture? · Bạn thấy gì trong bức ảnh?",images:[{src:"things_photo.jpg",alt:"Things in a bag: phone, watch, tablet, bag, wallet, purse, pencil, notebook, glasses, photo, ID card, passport, camera, bank card, phone charger, key, umbrella"}],note:"e.g. I can see a phone, a watch and a tablet."},
 {type:"grammar",c:"lemon",title:"A / An or The?",items:[
   {rule:"a + danh từ số ít bắt đầu bằng PHỤ ÂM",ex:["a book /bʊk/","a phone /fəʊn/","a key /kiː/"]},
   {rule:"an + danh từ số ít bắt đầu bằng NGUYÊN ÂM",ex:["an apple /ˈæpl/","an ID card /aɪˈdiː/","an umbrella /ʌmˈbrelə/"],note:"Dựa vào ÂM đầu, không phải chữ cái đầu: an hour, a university."},
   {rule:"the + danh từ cụ thể (người nghe đã biết hoặc duy nhất)",ex:["the Sun /sʌn/","the teacher","the door"],note:"She has an umbrella in her bag. · I buy a new wallet at the market. · The Sun shines in the morning."}
 ]},
 {type:"grammar",c:"mint",title:"This / That / These / Those",items:[
   {rule:"This (số ít + gần) · That (số ít + xa)",ex:["This is a cushion.","That is a cushion."]},
   {rule:"These (số nhiều + gần) · Those (số nhiều + xa)",ex:["These are cushions.","Those are cushions."]},
   {rule:"Danh từ đếm được số ít: thêm a / an / the / my / his / her …",ex:["I have a book in my bag."]},
   {rule:"Danh từ đếm được số nhiều: thêm -s / -es",ex:["I have books in my bag.","one watch → two watches"],note:"Câu trả lời ngắn: Is the word “cushion” a countable noun? – Yes, it is. / No, it isn't."}
 ]},
 {type:"phrases",c:"peach",title:"Useful phrases · Things we lose and find",phrases:PHRASES}
];

const LISTEN_AUDIO = [{label:"Top eight things people look for",src:"audio/top_things.mp3"}];

const _UNUSED_DICT_TOP =
"What are the top things people look for every day?\n" +
"At number 8, it's {{wallets}} and purses.\n" +
"At number 7, {{umbrellas}}.\n" +
"At number 6, {{bank}} cards.\n" +
"At number 5, phone {{chargers}}.\n" +
"And now for the top 4.\n" +
"At number 4, {{glasses}} and sunglasses.\n" +
"At number 3, {{pens}} and pencils.\n" +
"And at number 2, mobile {{phones}}.\n" +
"And at number 1, yes that's right, {{keys}}, house keys and car keys.";

const DICT_HOME =
"A: Oh no! {{Where}} is my phone?\n" +
"B: Is it in your {{bag}}?\n" +
"A: No, it {{isn't}}. I can't find it.\n" +
"B: Look! {{Is}} that your phone on the sofa?\n" +
"A: No, that is my {{tablet}}. My phone is black.\n" +
"B: What about {{these}} things on the table? Are they yours?\n" +
"A: Yes, they {{are}}. These are my keys and {{those}} are my glasses.\n" +
"B: Oh, here's your phone! It's {{under}} the cushion.\n" +
"A: Thank goodness!";

const DIALOG_LOST = [
 ["Clerk","Good morning. Can I help you?"],
 ["Tom","Yes, please. I left my bag on the bus yesterday."],
 ["Clerk","Okay. What does it look like?"],
 ["Tom","It's a small blue bag. It has a key, a notebook and an umbrella inside."],
 ["Clerk","Is anything else in the bag?"],
 ["Tom","Yes. My wallet, my bank card and my glasses are in it."],
 ["Clerk","Is this your bag?"],
 ["Tom","No, it isn't. That bag is black. Mine is blue."],
 ["Clerk","How about this one?"],
 ["Tom","Yes, that's it! Thank you so much!"],
 ["Clerk","Please show me your ID card."],
 ["Tom","Sure. Here you are."],
 ["Clerk","Thank you. Here's your bag. Please check your things."],
 ["Tom","Everything is here. Thanks again!"]
];

const PARTS = [
 /* ================= 1 · VOCABULARY ================= */
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: những món đồ nhỏ",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Look, listen and flip the cards.",flash:true},
  {sub:"1B · Look and choose",d:"Choose the correct word for each picture.",noPrompt:true,items:[
   {t:"mcq",id:"1b1",img:"Wallet",q:"",o:["Purse","Wallet","Bag","Notebook"],a:1,compact:true,e:"Wallet = ví (nam)."},
   {t:"mcq",id:"1b2",img:"Umbrella",q:"",o:["Umbrella","Camera","Passport","Pencil"],a:0,compact:true,e:"Umbrella = cái ô."},
   {t:"mcq",id:"1b3",img:"Glasses",q:"",o:["Watch","Glasses","Key","Photo"],a:1,compact:true,e:"Glasses = kính mắt."},
   {t:"mcq",id:"1b4",img:"Passport",q:"",o:["ID card","Bank card","Passport","Notebook"],a:2,compact:true,e:"Passport = hộ chiếu."},
   {t:"mcq",id:"1b5",img:"Camera",q:"",o:["Tablet","Camera","Mobile phone","Watch"],a:1,compact:true,e:"Camera = máy ảnh."},
   {t:"mcq",id:"1b6",img:"Key",q:"",o:["Key","Pencil","Purse","Bag"],a:0,compact:true,e:"Key = chìa khoá."},
   {t:"mcq",id:"1b7",img:"Phone_charger",q:"",o:["Bank card","Phone charger","Tablet","Camera"],a:1,compact:true,e:"Phone charger = sạc điện thoại."},
   {t:"mcq",id:"1b8",img:"Notebook",q:"",o:["Notebook","Photo","Wallet","Passport"],a:0,compact:true,e:"Notebook = quyển vở, sổ tay."}
  ]},
  {sub:"1C · Match the words with the pictures (1)",d:"Match each picture with the correct word.",items:[
   {t:"match",id:"1c1",pairs:["Mobile phone","Watch","Tablet","Bag","Wallet","Purse"]}
  ]},
  {sub:"1D · Match the words with the pictures (2)",d:"Match each picture with the correct word.",items:[
   {t:"match",id:"1c2",pairs:["Pencil","Notebook","Glasses","Photo","ID card","Passport"]}
  ]},
  {sub:"1E · Match the words with the pictures (3)",d:"Match each picture with the correct word.",items:[
   {t:"match",id:"1c3",pairs:["Camera","Bank card","Phone charger","Key","Umbrella"]}
  ]},
  {sub:"1F · Spelling",d:"Put the letters in the correct order.",noPrompt:true,items:[
   {t:"scramble",id:"1f1",word:"Wallet",img:"Wallet"},
   {t:"scramble",id:"1f2",word:"Umbrella",img:"Umbrella"},
   {t:"scramble",id:"1f3",word:"Passport",img:"Passport"},
   {t:"scramble",id:"1f4",word:"Notebook",img:"Notebook"},
   {t:"scramble",id:"1f5",word:"Camera",img:"Camera"},
   {t:"scramble",id:"1f6",word:"Glasses",img:"Glasses"},
   {t:"scramble",id:"1f7",word:"Pencil",img:"Pencil"},
   {t:"scramble",id:"1f8",word:"Purse",img:"Purse"}
  ]},
  {sub:"1G · Listen and write",d:"Listen and write the word.",noPrompt:true,items:[
   {t:"type",id:"1g1",q:"",say:"I have a camera.",ans:["camera"],hint:"c _ _ _ _ _",e:"camera = máy ảnh."},
   {t:"type",id:"1g2",q:"",say:"My wallet is in my bag.",ans:["wallet"],hint:"w _ _ _ _ _",e:"wallet = ví (nam)."},
   {t:"type",id:"1g3",q:"",say:"Take an umbrella.",ans:["umbrella"],hint:"u _ _ _ _ _ _ _",e:"umbrella = cái ô."},
   {t:"type",id:"1g4",q:"",say:"Show me your passport.",ans:["passport"],hint:"p _ _ _ _ _ _ _",e:"passport = hộ chiếu."},
   {t:"type",id:"1g5",q:"",say:"I write in my notebook.",ans:["notebook"],hint:"n _ _ _ _ _ _ _",e:"notebook = quyển vở."},
   {t:"type",id:"1g6",q:"",say:"Where is my pencil?",ans:["pencil"],hint:"p _ _ _ _ _",e:"pencil = bút chì."},
   {t:"type",id:"1g7",q:"",say:"She is wearing glasses.",ans:["glasses"],hint:"g _ _ _ _ _ _",e:"glasses = kính mắt (luôn ở dạng số nhiều)."},
   {t:"type",id:"1g8",q:"",say:"I can't find my key.",ans:["key"],hint:"k _ _",e:"key = chìa khoá."}
  ]},
  {sub:"1H · Translation",d:"",items:[
   {t:"mcq",id:"1h1",q:"“This is my passport.”",say:"This is my passport.",o:["Đây là hộ chiếu của tôi.","Đây là thẻ căn cước của tôi.","Kia là hộ chiếu của tôi."],a:0,e:"This = đây (gần). passport = hộ chiếu."},
   {t:"mcq",id:"1h2",q:"“Those are not my keys.”",say:"Those are not my keys.",o:["Đây không phải chìa khoá của tôi.","Kia không phải chìa khoá của tôi.","Kia là chìa khoá của tôi."],a:1,e:"Those = kia (số nhiều, xa)."},
   {t:"mcq",id:"1h3",q:"“Where is my phone?”",say:"Where is my phone?",o:["Điện thoại của tôi hỏng rồi.","Đây có phải điện thoại của bạn không?","Điện thoại của tôi đâu rồi?"],a:2,e:"Where is …? = … ở đâu?"},
   {t:"type",id:"1h4",q:"Đây là chìa khoá của tôi.",ans:alt("This is my key."),hint:"This is …",e:"This is my key."},
   {t:"type",id:"1h5",q:"Kia có phải ô của bạn không?",ans:alt("Is that your umbrella?"),hint:"Is that …",e:"Is that your umbrella?"},
   {t:"type",id:"1h6",q:"Đây là kính của tôi.",ans:alt("These are my glasses.","This is my glasses."),hint:"These are …",e:"These are my glasses. (glasses là số nhiều → These are)"},
   {t:"type",id:"1h7",q:"Tôi có một chiếc máy ảnh trong túi.",ans:alt("I have a camera in my {bag|backpack}.","I've got a camera in my {bag|backpack}."),hint:"I have …",e:"I have a camera in my bag."},
   {t:"mcq",id:"1h8",q:"“This is my mother's wallet and that is my father's watch.”",say:"This is my mother's wallet and that is my father's watch.",o:["Đây là ví của mẹ tôi và kia là đồng hồ của bố tôi.","Đây là ví của bố tôi và kia là đồng hồ của mẹ tôi.","Đây là ví của mẹ tôi và kia là túi của bố tôi."],a:0,e:"Kết hợp từ vựng gia đình – Bài 6."},
   {t:"mcq",id:"1h9",q:"“My phone number is zero nine one two, three four five, six seven eight.”",say:"My phone number is zero nine one two, three four five, six seven eight.",o:["Số điện thoại của tôi là 0912 345 678.","Số điện thoại của tôi là 0921 345 678.","Số điện thoại của tôi là 0912 354 678."],a:0,e:"Đọc từng chữ số (Bài 4, 5)."},
   {t:"type",id:"1h10",q:"Anh trai tôi có hai chiếc điện thoại.",ans:alt("My {older |big |elder |}brother has {two|2} {mobile |}phones.","My {older |big |elder |}brother has got {two|2} {mobile |}phones."),hint:"My brother …",e:"My brother has two phones. (Bài 6)"},
   {t:"type",id:"1h11",q:"Chìa khoá của tôi ở trên bàn. Bây giờ là bảy giờ sáng.",ans:alt("My keys are on the table. {It is|It's} {seven|7} {o'clock|a.m.|am} {in the morning|}."),hint:"My keys …",e:"My keys are on the table. It's seven o'clock in the morning. (Bài 5)"},
   {t:"type",id:"1h12",q:"Đây là hộ chiếu của anh trai tôi. Anh ấy 30 tuổi.",ans:alt("This is my {older |big |elder |}brother's passport. {He is|He's} {30|thirty} {years old|}."),hint:"This is my brother's …",e:"This is my brother's passport. He is 30 years old. (Bài 4, 6)"}
  ]}
 ]},

 /* ================= 2 · GRAMMAR ================= */
 {id:"p2",c:"lav",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp: a / an / the và this / that / these / those",tag:"Ngữ pháp",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
    {en:"a + singular noun (consonant sound)",vi:"Đi với danh từ số ít bắt đầu bằng phụ âm.",ex:"a phone, a key, a book"},
    {en:"an + singular noun (vowel sound)",vi:"Đi với danh từ số ít bắt đầu bằng nguyên âm.",ex:"an ID card, an umbrella, an apple"},
    {en:"the + specific noun",vi:"Danh từ cụ thể, người nghe đã biết hoặc duy nhất.",ex:"The Sun shines in the morning."},
    {en:"This / That + singular noun",vi:"This = gần, That = xa.",ex:"This is a cushion. That is a cushion."},
    {en:"These / Those + plural noun",vi:"These = gần, Those = xa.",ex:"These are cushions. Those are cushions."},
    {en:"Plural: noun + s / es",vi:"Thêm -s / -es vào sau danh từ đếm được.",ex:"key → keys · watch → watches"}
  ],items:[]},
  {sub:"2A · A, AN, THE or ∅",d:"Complete the sentences with A, AN, THE or ∅ (no article).",noPrompt:true,items:[
   {t:"mcq",id:"2a1",q:"She is eating ____ apple for lunch.",o:["a","an","the","∅"],a:1,compact:true,e:"apple bắt đầu bằng nguyên âm → an."},
   {t:"mcq",id:"2a2",q:"My dad is ____ doctor.",o:["a","an","the","∅"],a:0,compact:true,e:"Nói nghề nghiệp, doctor → a."},
   {t:"mcq",id:"2a3",q:"Look at ____ moon! It is so bright tonight.",o:["a","an","the","∅"],a:2,compact:true,e:"Mặt trăng là duy nhất → the."},
   {t:"mcq",id:"2a4",q:"I studied at ____ university in Hanoi.",o:["a","an","the","∅"],a:0,compact:true,e:"university /juː/ bắt đầu bằng phụ âm → a."},
   {t:"mcq",id:"2a5",q:"He is ____ honest man.",o:["a","an","the","∅"],a:1,compact:true,e:"honest /ˈɒnɪst/ âm h câm → an."},
   {t:"mcq",id:"2a6",q:"Can you pass me ____ salt on the table, please?",o:["a","an","the","∅"],a:2,compact:true,e:"Lọ muối cụ thể trên bàn → the."},
   {t:"mcq",id:"2a7",q:"I love playing ____ football after school.",o:["a","an","the","∅"],a:3,compact:true,e:"Môn thể thao không dùng mạo từ."},
   {t:"mcq",id:"2a8",q:"They have ____ umbrella in their car.",o:["a","an","the","∅"],a:1,compact:true,e:"umbrella bắt đầu bằng nguyên âm → an."},
   {t:"mcq",id:"2a9",q:"Paris is ____ capital of France.",o:["a","an","the","∅"],a:2,compact:true,e:"Chỉ có một thủ đô → the."},
   {t:"mcq",id:"2a10",q:"I read ____ book yesterday. (first time)",o:["a","an","the","∅"],a:0,compact:true,e:"Nhắc đến lần đầu → a."},
   {t:"mcq",id:"2a11",q:"____ book was very interesting. (the same book)",o:["A","An","The","∅"],a:2,compact:true,e:"Nhắc lại cuốn sách đã nói → The."}
  ]},
  {sub:"2B · This, that, these or those?",d:"Look at the picture. Choose the correct word.",images:[{src:"this_that.jpg",alt:"this: one phone near; that: one watch far; these: pencils and notebooks near; those: keys and umbrellas far"}],items:[
   {t:"mcq",id:"2b1",q:"____ is a phone.",o:["This","That","These","Those"],a:0,compact:true,e:"Một vật, gần → This."},
   {t:"mcq",id:"2b2",q:"____ is a watch.",o:["This","That","These","Those"],a:1,compact:true,e:"Một vật, xa → That."},
   {t:"mcq",id:"2b3",q:"____ are pencils.",o:["This","That","These","Those"],a:2,compact:true,e:"Nhiều vật, gần → These."},
   {t:"mcq",id:"2b4",q:"____ are notebooks.",o:["This","That","These","Those"],a:2,compact:true,e:"Nhiều vật, gần → These."},
   {t:"mcq",id:"2b5",q:"____ are keys.",o:["This","That","These","Those"],a:3,compact:true,e:"Nhiều vật, xa → Those."},
   {t:"mcq",id:"2b6",q:"____ are umbrellas.",o:["This","That","These","Those"],a:3,compact:true,e:"Nhiều vật, xa → Those."},
   {t:"mcq",id:"2b7",q:"Is that a watch? – Yes, ____ is.",o:["it","they","that"],a:0,compact:true,e:"Trả lời ngắn cho số ít: Yes, it is."},
   {t:"mcq",id:"2b8",q:"Are these pencils? – Yes, ____ are.",o:["it","they","these"],a:1,compact:true,e:"Trả lời ngắn cho số nhiều: Yes, they are."}
  ]},
  {sub:"2C · Make the plural",d:"Write the plural form.",noPrompt:true,items:[
   {t:"type",id:"2c1",q:"one key → two ________",ans:["keys"],e:"key → keys."},
   {t:"type",id:"2c2",q:"one watch → two ________",ans:["watches"],e:"watch → watches (tận cùng -ch thêm -es)."},
   {t:"type",id:"2c3",q:"one bag → three ________",ans:["bags"],e:"bag → bags."},
   {t:"type",id:"2c4",q:"one passport → two ________",ans:["passports"],e:"passport → passports."},
   {t:"type",id:"2c5",q:"one ID card → two ________",ans:["ID cards","id cards"],e:"ID card → ID cards."},
   {t:"type",id:"2c6",q:"one photo → four ________",ans:["photos"],e:"photo → photos."},
   {t:"type",id:"2c7",q:"one umbrella → two ________",ans:["umbrellas"],e:"umbrella → umbrellas."}
  ]},
  {sub:"2D · Is or are?",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2d1",q:"____ this your phone? – Yes, it is.",o:["Is","Are"],a:0,compact:true,e:"this → Is."},
   {t:"mcq",id:"2d2",q:"____ those your keys? – No, they aren't.",o:["Is","Are"],a:1,compact:true,e:"those → Are."},
   {t:"mcq",id:"2d3",q:"These ____ my glasses.",o:["is","are"],a:1,compact:true,e:"These → are."},
   {t:"mcq",id:"2d4",q:"That ____ my bag.",o:["is","are"],a:0,compact:true,e:"That → is."},
   {t:"mcq",id:"2d5",q:"____ these your passports?",o:["Is","Are"],a:1,compact:true,e:"these → Are."},
   {t:"mcq",id:"2d6",q:"Is that your umbrella? – Yes, ____ is.",o:["it","they","that"],a:0,compact:true,e:"Trả lời ngắn cho số ít: Yes, it is."},
   {t:"mcq",id:"2d7",q:"Are these your keys? – Yes, ____ are.",o:["it","they","these"],a:1,compact:true,e:"Trả lời ngắn cho số nhiều: Yes, they are."}
  ]}
 ]},

 /* ================= 3 · LISTENING ================= */
 {id:"p3",c:"sky",n:"3",t:"Listening",tag:"Listening",short:"Listening",blocks:[
  {sub:"3A · Listen and number the things from 1–8",d:"Listen and number the things from 1 to 8.",noPrompt:true,audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,items:[
   {t:"type",id:"3a1",q:"pens and pencils",ans:["3","three"],e:"“At number 3, pens and pencils.”"},
   {t:"type",id:"3a2",q:"umbrellas",ans:["7","seven"],e:"“At number 7, umbrellas.”"},
   {t:"type",id:"3a3",q:"keys",ans:["1","one"],e:"“At number 1, keys.”"},
   {t:"type",id:"3a4",q:"glasses and sunglasses",ans:["4","four"],e:"“At number 4, glasses and sunglasses.”"},
   {t:"type",id:"3a5",q:"wallets and purses",ans:["8","eight"],e:"“At number 8, wallets and purses.”"},
   {t:"type",id:"3a6",q:"mobile phones",ans:["2","two"],e:"“At number 2, mobile phones.”"},
   {t:"type",id:"3a7",q:"bank cards",ans:["6","six"],e:"“At number 6, bank cards.”"},
   {t:"type",id:"3a8",q:"phone chargers",ans:["5","five"],e:"“At number 5, phone chargers.”"}
  ]},
  {sub:"3B · At the lost property office",d:"Listen to the conversation. Then answer the questions.",dialog:DIALOG_LOST,items:[
   {t:"mcq",id:"3b1",q:"Where did Tom leave his bag?",o:["on the bus","in a taxi","at the market"],a:0,e:"“I left my bag on the bus yesterday.”"},
   {t:"mcq",id:"3b2",q:"What colour is Tom's bag?",o:["blue","black","red"],a:0,e:"“It's a small blue bag.”"},
   {t:"mcq",id:"3b3",q:"Which thing is NOT in the bag?",o:["a notebook","a camera","a key"],a:1,e:"Trong túi có chìa khoá, vở, ô, ví, thẻ ngân hàng, kính – không có máy ảnh."},
   {t:"mcq",id:"3b4",q:"The black bag is Tom's.",o:["True","False"],a:1,compact:true,e:"“That bag is black. Mine is blue.”"},
   {t:"mcq",id:"3b5",q:"What does the clerk ask to see?",o:["his passport","his ID card","his bank card"],a:1,e:"“Please show me your ID card.”"},
   {t:"mcq",id:"3b6",q:"How does Tom feel at the end?",o:["He is happy.","He is angry.","He is tired."],a:0,e:"“Thank you so much! … Thanks again!”"}
  ]}
 ]},

 /* ================= 5 · SENTENCE ORDER ================= */
 {id:"p4",c:"lemon",n:"4",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Viết câu",short:"Order",blocks:[
  {sub:"4A · Put the words in order",d:"Put the words in the correct order to make a sentence.",noPrompt:true,items:[
   {t:"order",id:"5a1",w:["is","This","my","passport"],ans:"This is my passport.",e:"This is my passport."},
   {t:"order",id:"5a2",w:["my","are","These","glasses"],ans:"These are my glasses.",e:"These are my glasses."},
   {t:"order",id:"5a3",w:["that","Is","umbrella","your","?"],ans:"Is that your umbrella?",e:"Is that your umbrella?"},
   {t:"order",id:"5a4",w:["are","keys","Those","not","my"],ans:"Those are not my keys.",e:"Those are not my keys."},
   {t:"order",id:"5a5",w:["in","a","I","bag","have","my","notebook"],ans:"I have a notebook in my bag.",e:"I have a notebook in my bag."},
   {t:"order",id:"5a6",w:["my","Where","wallet","is","?"],ans:"Where is my wallet?",e:"Where is my wallet?"}
  ]}
 ]},

 /* ================= 6 · COMPLETE THE CONVERSATION ================= */
 {id:"p5",c:"peach",n:"5",t:"Complete the Conversation",tvi:"Hoàn thành hội thoại",tag:"Hội thoại",short:"Conversation",blocks:[
  {sub:"5A · Where's my phone?",d:"Fill in the blanks. Words: Where · bag · isn't · Is · tablet · these · are · those · under",items:[
   {t:"cloze",id:"6a",text:DICT_HOME,e:"Đối chiếu với các từ đúng màu đỏ."}
  ]},
  {sub:"5B · Match the questions with the answers",d:"Match each question with the best answer.",items:[
   {t:"match",id:"6b",left:["Where is my phone?","Is this your bag?","Are these your keys?","What's in your bag?","Can I borrow your pencil?"],
    pairs:["It's on the table.","Yes, it is. Thank you!","No, they aren't. Mine are on the desk.","A wallet, a notebook and an umbrella.","Sure. Here you are."]}
  ]}
 ]},

 /* ================= 7 · REAL LIFE ================= */
 {id:"p6",c:"pink",n:"6",t:"Real-life English",tvi:"Tiếng Anh thực tế",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"6A · Useful phrases",d:"Listen and repeat.",phrases:PHRASES},
  {sub:"6B · What would you say?",d:"Choose the best answer.",items:[
   {t:"mcq",id:"7b1",q:"You can't find your keys. Ask your friend.",o:["Have you seen my keys?","Where I put my keys?","Do you see my keys?"],a:0,e:"Have you seen my keys? = Bạn có thấy chìa khoá của mình không?"},
   {t:"mcq",id:"7b2",q:"A stranger asks: “Is this your bag?” It is your bag.",o:["Yes, it's mine. Thank you so much!","Yes, I am bag.","No, I thank you."],a:0,e:"Yes, it's mine. Thank you so much!"},
   {t:"mcq",id:"7b3",q:"You need a pencil. Ask a classmate.",o:["Can I borrow your pencil?","Can I borrow you pencil?","I borrow pencil you."],a:0,e:"Can I borrow your pencil? = Cho mình mượn bút chì của bạn nhé?"},
   {t:"mcq",id:"7b4",q:"Your phone is dead. Ask for help.",o:["Do you have a phone charger, please?","You have phone charger?","Where is phone charger you?"],a:0,e:"Do you have a phone charger, please?"},
   {t:"mcq",id:"7b5",q:"At the airport, the officer says: “Passport, please.”",o:["Here you are.","It's mine umbrella.","Thank you, goodbye."],a:0,e:"Here you are. = Của bạn đây."}
  ]},
  {sub:"6C · Find the mistake",d:"Click the wrong word.",noPrompt:true,items:[
   {t:"err",id:"7c1",s:"This is an phone.",bad:2,fix:"This is a phone.",e:"phone bắt đầu bằng phụ âm → a phone."},
   {t:"err",id:"7c2",s:"These is my glasses.",bad:1,fix:"These are my glasses.",e:"These → are."},
   {t:"err",id:"7c3",s:"Those is my keys.",bad:1,fix:"Those are my keys.",e:"Those → are."},
   {t:"err",id:"7c4",s:"I have a umbrella.",bad:2,fix:"I have an umbrella.",e:"umbrella bắt đầu bằng nguyên âm → an umbrella."},
   {t:"err",id:"7c5",s:"She has two watch.",bad:3,fix:"She has two watches.",e:"Số nhiều: watch → watches."}
  ]}
 ]},

 /* ================= 8 · SPEAKING ================= */
 {id:"p7",c:"lav",n:"7",t:"Speaking",tvi:"Luyện nói: Những món đồ trong túi",tag:"Speaking",short:"Speaking",blocks:[
  {sub:"7A · Things in your bag",d:"Show things in your bag and say them with This / That / These / Those. Record yourself.",items:[
   {t:"speak",id:"8a1",q:"Introduce yourself and say what you will show.",qvi:"Giới thiệu bản thân và nói bạn sẽ cho xem những gì.",model:["Hi there. I'm Lan. Today I'm going to show you the things in my bag. This is a lipstick. These are my glasses. That's all."]}
  ]},
  {sub:"7B · Ask and answer",d:"Ask and answer the questions. Record yourself.",items:[
   {t:"speak",id:"8b1",q:"Is this your phone?",model:["Yes, it is. It's mine.","No, it isn't. Mine is black."]},
   {t:"speak",id:"8b2",q:"Are these your keys?",model:["Yes, they are.","No, they aren't. Mine are on the desk."]},
   {t:"speak",id:"8b3",q:"What's in your bag?",model:["I have a wallet, a phone and an umbrella in my bag."]},
   {t:"speak",id:"8b4",q:"Where are your keys?",model:["They are in my bag.","They are on the table."]}
  ]},
  {sub:"7C · Say it in English",d:"Say each sentence in English. Record yourself.",items:[
   {t:"speak",id:"8c1",q:"Đây là hộ chiếu của tôi.",model:["This is my passport."]},
   {t:"speak",id:"8c2",q:"Kia là những chiếc ô của chúng tôi.",model:["Those are our umbrellas."]},
   {t:"speak",id:"8c3",q:"Bạn có thấy kính của tôi không?",model:["Have you seen my glasses?"]},
   {t:"speak",id:"8c4",q:"Cho tôi mượn bút chì của bạn được không?",model:["Can I borrow your pencil?"]}
  ]}
 ]},

 /* ================= 9 · WRITING ================= */
 {id:"p8",c:"peach",n:"8",t:"Writing",tvi:"Viết về những món đồ trong túi",tag:"Writing",short:"Writing",blocks:[
  {sub:"8A · Useful phrases",d:"Use these phrases in your writing.",phrases:[
   ["","I have … in my bag.","Tôi có … trong túi."],["","This is my …","Đây là … của tôi."],["","These are my …","Đây là những … của tôi."],
   ["","That is …","Kia là …"],["","Those are …","Kia là những …"],["","I use my … every day.","Tôi dùng … mỗi ngày."],["","I always carry …","Tôi luôn mang theo …"]]},
  {sub:"8B · Things in my bag",d:"Ideas:\n• What do you have in your bag?\n• What do you use every day?\n• What is your favourite thing?\n• What do you never forget?",items:[
   {t:"free",id:"9b1",q:"Write 40–60 words about the things in your bag.",qvi:"Viết 40–60 từ về những món đồ trong túi của bạn.",
    checks:["I use a / an / the correctly · Tôi dùng a / an / the đúng","I use This / That / These / Those · Tôi dùng This / That / These / Those","I use plural nouns correctly · Tôi dùng danh từ số nhiều đúng","I say what I use every day · Tôi nói món đồ tôi dùng mỗi ngày","40–60 words · Đủ 40–60 từ"],
    model:"I have a small bag. This is my phone and these are my keys. I use my phone every day. I also have a wallet, a notebook and a pencil in my bag. That is my umbrella. I always carry it because it rains a lot in my city. My glasses are in my bag too. I never forget my keys!"}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["7"] = { id:"7", title:"Lesson 7: Small Things", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|mobile phone": "lessons/7/tts/f9d9ff707b99.m.mp3",
"0|i use my mobile phone every day.": "lessons/7/tts/ce67a569c5be.m.mp3",
"0|watch": "lessons/7/tts/91c1c98b19cd.m.mp3",
"0|my watch is on the table.": "lessons/7/tts/30abd6b2b4fe.m.mp3",
"0|tablet": "lessons/7/tts/72ae03486b8d.m.mp3",
"0|she reads the news on her tablet.": "lessons/7/tts/9ba39a440674.m.mp3",
"0|bag": "lessons/7/tts/2a8c198f73ad.m.mp3",
"0|i carry a bag to work.": "lessons/7/tts/84367ff92c49.m.mp3",
"0|wallet": "lessons/7/tts/ced83346dbac.m.mp3",
"0|my wallet is in my bag.": "lessons/7/tts/34c86b5121b8.m.mp3",
"0|purse": "lessons/7/tts/e7779ad6a770.m.mp3",
"0|she keeps her coins in a small purse.": "lessons/7/tts/090f1ad8eb0e.m.mp3",
"0|pencil": "lessons/7/tts/bea10162555f.m.mp3",
"0|can i borrow your pencil, please?": "lessons/7/tts/e7f217cb6e36.m.mp3",
"0|notebook": "lessons/7/tts/24bf5b891aa9.m.mp3",
"0|i write new words in my notebook.": "lessons/7/tts/445cec3239ec.m.mp3",
"0|glasses": "lessons/7/tts/d8b2535829e8.m.mp3",
"0|i can't read without my glasses.": "lessons/7/tts/f1c1b07a0266.m.mp3",
"0|photo": "lessons/7/tts/12544e6b2819.m.mp3",
"0|this is a photo of my family.": "lessons/7/tts/cc4f3fac26e6.m.mp3",
"0|id card": "lessons/7/tts/9669b0217f08.m.mp3",
"0|please show me your id card.": "lessons/7/tts/7f3295abb783.m.mp3",
"0|passport": "lessons/7/tts/15c5a50d7b85.m.mp3",
"0|you need a passport to travel abroad.": "lessons/7/tts/91fe1a50afac.m.mp3",
"0|camera": "lessons/7/tts/1e14c58b85df.m.mp3",
"0|he takes photos with his camera.": "lessons/7/tts/60a9691b468e.m.mp3",
"0|bank card": "lessons/7/tts/f58268a58119.m.mp3",
"0|i pay with my bank card.": "lessons/7/tts/13fe99a9d52d.m.mp3",
"0|phone charger": "lessons/7/tts/9b783f4d92d5.m.mp3",
"0|my phone is dead. do you have a phone charger?": "lessons/7/tts/3fbc0a45d3cf.m.mp3",
"0|key": "lessons/7/tts/118dadb8a393.m.mp3",
"0|where is my key?": "lessons/7/tts/cae53b263f1b.m.mp3",
"0|umbrella": "lessons/7/tts/4f4f8879a4f0.m.mp3",
"0|take an umbrella. it's raining.": "lessons/7/tts/b09a9b3d710a.m.mp3",
"0|a book /bʊk/": "lessons/7/tts/d72ee95b6c53.m.mp3",
"0|a phone /fəʊn/": "lessons/7/tts/f160fcd0bde8.m.mp3",
"0|a key /kiː/": "lessons/7/tts/e2105586dd31.m.mp3",
"0|an apple /ˈæpl/": "lessons/7/tts/b8399c5a6029.m.mp3",
"0|an id card /aɪˈdiː/": "lessons/7/tts/e120a6f2effe.m.mp3",
"0|an umbrella /ʌmˈbrelə/": "lessons/7/tts/9731cc2d06be.m.mp3",
"0|the sun /sʌn/": "lessons/7/tts/fcbd99c4edb3.m.mp3",
"0|the teacher": "lessons/7/tts/ba944844f606.m.mp3",
"0|the door": "lessons/7/tts/64c62e302c6f.m.mp3",
"0|this is a cushion.": "lessons/7/tts/1295f4741e02.m.mp3",
"0|that is a cushion.": "lessons/7/tts/743419bab5b4.m.mp3",
"0|these are cushions.": "lessons/7/tts/741232a1ad2d.m.mp3",
"0|those are cushions.": "lessons/7/tts/2308e919aa71.m.mp3",
"0|i have a book in my bag.": "lessons/7/tts/d9a2e8bc9b6a.m.mp3",
"0|i have books in my bag.": "lessons/7/tts/76cf4136758d.m.mp3",
"0|one watch → two watches": "lessons/7/tts/01b7018e9f01.m.mp3",
"0|oh no! where's my phone?": "lessons/7/tts/1500c2f28eb2.m.mp3",
"0|have you seen my keys?": "lessons/7/tts/517e97d11679.m.mp3",
"0|i can't find my wallet.": "lessons/7/tts/4c28d0f53835.m.mp3",
"0|i think i left my umbrella on the bus.": "lessons/7/tts/cef20a320b4a.m.mp3",
"0|is this your bag? – yes, it's mine. thank you!": "lessons/7/tts/3079faa2034d.m.mp3",
"0|whose phone is this? – it's mine.": "lessons/7/tts/5b1d1fc8ff8e.m.mp3",
"0|can i borrow your pencil? – sure. here you go.": "lessons/7/tts/1e0fb050da90.m.mp3",
"0|my phone is dead. do you have a charger?": "lessons/7/tts/ec129234af8f.m.mp3",
"0|could you show me your id card, please?": "lessons/7/tts/679d635af481.m.mp3",
"0|don't forget your passport!": "lessons/7/tts/aee002f95ea0.m.mp3",
"0|check your bag before you leave.": "lessons/7/tts/1831c4ce0f19.m.mp3",
"0|i have a camera.": "lessons/7/tts/60c8238e4e55.m.mp3",
"0|take an umbrella.": "lessons/7/tts/093ed9318890.m.mp3",
"0|show me your passport.": "lessons/7/tts/5bbec18df347.m.mp3",
"0|i write in my notebook.": "lessons/7/tts/b394602d7899.m.mp3",
"0|where is my pencil?": "lessons/7/tts/a43b31a79193.m.mp3",
"0|she is wearing glasses.": "lessons/7/tts/51421a6a3ac4.m.mp3",
"0|i can't find my key.": "lessons/7/tts/f43bf34e961c.m.mp3",
"0|this is my passport.": "lessons/7/tts/2c8e8d8f4ca5.m.mp3",
"0|those are not my keys.": "lessons/7/tts/ab6fcd11f6c9.m.mp3",
"0|where is my phone?": "lessons/7/tts/e69dbcf262fa.m.mp3",
"0|this is my mother's wallet and that is my father's watch.": "lessons/7/tts/25e97471dcf9.m.mp3",
"0|my phone number is zero nine one two, three four five, six seven eight.": "lessons/7/tts/d78c608f0c58.m.mp3",
"0|a phone, a key, a book": "lessons/7/tts/62852e123e1e.m.mp3",
"0|an id card, an umbrella, an apple": "lessons/7/tts/6773b869ca4b.m.mp3",
"0|the sun shines in the morning.": "lessons/7/tts/66844eaaf1f9.m.mp3",
"0|this is a cushion. that is a cushion.": "lessons/7/tts/9833e3b10bc7.m.mp3",
"0|these are cushions. those are cushions.": "lessons/7/tts/c171d48f02af.m.mp3",
"0|key → keys · watch → watches": "lessons/7/tts/459f433b0941.m.mp3",
"0|good morning. can i help you?": "lessons/7/tts/1e9ff977d54c.m.mp3",
"1|yes, please. i left my bag on the bus yesterday.": "lessons/7/tts/ffe07db047dd.f.mp3",
"0|okay. what does it look like?": "lessons/7/tts/25553b7a6cd5.m.mp3",
"1|it's a small blue bag. it has a key, a notebook and an umbrella inside.": "lessons/7/tts/71e07f9726a8.f.mp3",
"0|is anything else in the bag?": "lessons/7/tts/0d5da5936809.m.mp3",
"1|yes. my wallet, my bank card and my glasses are in it.": "lessons/7/tts/7b0199e6049f.f.mp3",
"0|is this your bag?": "lessons/7/tts/b07047897e6c.m.mp3",
"1|no, it isn't. that bag is black. mine is blue.": "lessons/7/tts/9089ddc18206.f.mp3",
"0|how about this one?": "lessons/7/tts/6449ce9a7dc5.m.mp3",
"1|yes, that's it! thank you so much!": "lessons/7/tts/9a46f45c03f0.f.mp3",
"1|sure. here you are.": "lessons/7/tts/173bae0bddc6.f.mp3",
"0|thank you. here's your bag. please check your things.": "lessons/7/tts/38559d6f5a67.m.mp3",
"1|everything is here. thanks again!": "lessons/7/tts/0b22fdef465f.f.mp3",
"0|it's on the table.": "lessons/7/tts/bd23c42afb4d.m.mp3",
"0|yes, it is. thank you!": "lessons/7/tts/95fdcfb6f347.m.mp3",
"0|no, they aren't. mine are on the desk.": "lessons/7/tts/db22b752146e.m.mp3",
"0|a wallet, a notebook and an umbrella.": "lessons/7/tts/82ca13666b0e.m.mp3",
"0|sure. here you are.": "lessons/7/tts/d79d9c0e2ea0.m.mp3",
"0|this is a phone.": "lessons/7/tts/4c0b7e4ac2bd.m.mp3",
"0|these are my glasses.": "lessons/7/tts/38dd48c96a6e.m.mp3",
"0|those are my keys.": "lessons/7/tts/e1909e6c50fb.m.mp3",
"0|i have an umbrella.": "lessons/7/tts/afc5515292ec.m.mp3",
"0|she has two watches.": "lessons/7/tts/09094fbd6a1e.m.mp3",
"0|hi there. i'm lan. today i'm going to show you the things in my bag. this is a lipstick. these are my glasses. that's all.": "lessons/7/tts/722c4f19cb03.m.mp3",
"0|yes, it is. it's mine.": "lessons/7/tts/a7d4055e19a9.m.mp3",
"0|no, it isn't. mine is black.": "lessons/7/tts/c6c040bc9251.m.mp3",
"0|yes, they are.": "lessons/7/tts/5ee951b5cd91.m.mp3",
"0|i have a wallet, a phone and an umbrella in my bag.": "lessons/7/tts/44d87be01e2a.m.mp3",
"0|they are in my bag.": "lessons/7/tts/c39449500fc7.m.mp3",
"0|they are on the table.": "lessons/7/tts/5dad9a55418d.m.mp3",
"0|those are our umbrellas.": "lessons/7/tts/df62babbb6fb.m.mp3",
"0|have you seen my glasses?": "lessons/7/tts/c275443d757d.m.mp3",
"0|can i borrow your pencil?": "lessons/7/tts/5b575b0f0f2d.m.mp3",
"0|i have … in my bag.": "lessons/7/tts/4eb3c0103c68.m.mp3",
"0|this is my …": "lessons/7/tts/589d8de847d1.m.mp3",
"0|these are my …": "lessons/7/tts/3972ecd4ec87.m.mp3",
"0|that is …": "lessons/7/tts/7c6f17e3965e.m.mp3",
"0|those are …": "lessons/7/tts/3cd54739d5fd.m.mp3",
"0|i use my … every day.": "lessons/7/tts/914a64edf260.m.mp3",
"0|i always carry …": "lessons/7/tts/9edc7b411c11.m.mp3",
"0|i have a small bag. this is my phone and these are my keys. i use my phone every day. i also have a wallet, a notebook and a pencil in my bag. that is my umbrella. i always carry it because it rains a lot in my city. my glasses are in my bag too. i never forget my keys!": "lessons/7/tts/eecc92caa9a6.m.mp3"
});
/* TTS-CLIPS-END */
