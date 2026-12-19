/* ====== DỮ LIỆU BÀI 4 · PERSONAL INFORMATION (Thông tin cá nhân) ======
   Nội dung slide: quốc gia + món ăn nổi tiếng (Where are you from? / famous for…), quốc tịch (10 từ), phát âm /dʒ/ /tʃ/ /ʃ/ (có audio của cô),
   hỏi tên (full / first / middle / surname), số điện thoại - số ID (double / triple), địa chỉ nhà, địa chỉ email, parts of speech, thảo luận hỏi đáp thông tin cá nhân.
   Hình: cắt từ slide (cờ, món ăn, danh lam) + tự vẽ thẻ tên / thẻ ID / điện thoại / ngôi nhà đúng nghĩa của từ.
   Cấu trúc như bài 8: Speaking ở phần 5, Reading tô nổi ở phần 6, Writing tô nổi ở phần 10. */
(function(){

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

/* Riêng bài 4: ảnh flashcard vừa khung, đoạn đọc nổi bật, Writing nổi bật (chỉ áp dụng khi mở bài 4) */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=4(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-4")) return;
  const st = document.createElement("style"); st.id = "theme-4";
  st.textContent = "p,td{white-space:pre-line}#p1 .qimg{width:auto!important;height:auto!important;max-width:130px;max-height:90px;object-fit:contain}.face img{object-fit:contain;background:#fff;padding:6px;box-sizing:border-box}" +
    /* Reading nổi bật (phần 6) */
    "#p6 .pbody>.sub:first-child{background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:16px 18px}" +
    "#p6 .pbody>.sub:first-child h3{text-align:center;font-size:28px;color:#a1174a;margin:4px 0 10px}" +
    "#p6 .pbody>.sub:first-child p{font-size:19px;line-height:1.9;font-weight:600;color:#3b1a2a}" +
    /* Writing nổi bật (phần 10) */
    ".sub:has(+ .q textarea){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:14px 16px}" +
    ".sub:has(+ .q textarea) h3{font-size:24px;color:#a1174a}" +
    ".sub:has(+ .q textarea) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    ".q:has(textarea){border:3px solid #ff8fab;border-radius:18px;background:#fff8fb;box-shadow:0 6px 18px rgba(255,120,150,.25);padding:16px;margin-top:10px}" +
    ".q:has(textarea) .qtext{font-size:20px}.q:has(textarea) textarea{min-height:200px;font-size:17px}";
  (document.head || document.documentElement).appendChild(st);
})();

/* ---------- Từ vựng ---------- */
const VOCAB = [
 /* Quốc gia (ảnh danh lam trong slide) */
 {w:"Japan",ipa:"/dʒəˈpæn/",vi:"Nhật Bản",ex:"Japan is famous for sushi.",img:"Japan"},
 {w:"China",ipa:"/ˈtʃaɪnə/",vi:"Trung Quốc",ex:"The Great Wall is in China.",img:"China"},
 {w:"South Korea",ipa:"/ˌsaʊθ kəˈriːə/",vi:"Hàn Quốc",ex:"South Korea is famous for kimchi.",img:"South_Korea"},
 {w:"Vietnam",ipa:"/ˌviːetˈnɑːm/",vi:"Việt Nam",ex:"I'm from Vietnam.",img:"Vietnam"},
 {w:"Switzerland",ipa:"/ˈswɪtsərlənd/",vi:"Thụy Sĩ",ex:"Switzerland has beautiful mountains.",img:"Switzerland"},
 {w:"Russia",ipa:"/ˈrʌʃə/",vi:"Nga",ex:"Russia is a very big country.",img:"Russia"},
 /* Món ăn nổi tiếng */
 {w:"Pho",say:"Fuh",ipa:"/fʌ/",vi:"phở (món ăn của Việt Nam)",ex:"Vietnam is famous for pho.",img:"Food_Vietnam"},
 {w:"Pad Thai",ipa:"/ˌpæd ˈtaɪ/",vi:"phở xào kiểu Thái (món ăn của Thái Lan)",ex:"Thailand is famous for pad Thai.",img:"Food_Thailand"},
 {w:"Kimchi",ipa:"/ˈkɪmtʃi/",vi:"kim chi (món ăn của Hàn Quốc)",ex:"South Korea is famous for kimchi.",img:"Food_South_Korea"},
 {w:"Peking duck",ipa:"/ˌpiːkɪŋ ˈdʌk/",vi:"vịt quay Bắc Kinh (món ăn của Trung Quốc)",ex:"China is famous for Peking duck.",img:"Food_China"},
 {w:"Croissant",ipa:"/krwɑːˈsɑːnt/",vi:"bánh sừng bò (món ăn của Pháp)",ex:"France is famous for croissants.",img:"Food_France"},
 {w:"Fish and chips",ipa:"/ˌfɪʃ ən ˈtʃɪps/",vi:"cá chiên và khoai tây chiên (món ăn của Anh)",ex:"The UK is famous for fish and chips.",img:"Food_UK"},
 {w:"Pizza",ipa:"/ˈpiːtsə/",vi:"bánh pizza (món ăn của Ý)",ex:"Italy is famous for pizza.",img:"Food_Italy"},
 {w:"Sushi",ipa:"/ˈsuːʃi/",vi:"sushi (món ăn của Nhật Bản)",ex:"Japan is famous for sushi.",img:"Food_Japan"},
 {w:"Curry",ipa:"/ˈkɜːri/",vi:"cà ri (món ăn của Ấn Độ)",ex:"India is famous for curry.",img:"Food_India"},
 /* Quốc tịch (cờ trong slide) */
 {w:"Vietnamese",ipa:"/ˌviːetnəˈmiːz/",vi:"người Việt Nam; thuộc Việt Nam",ex:"I'm Vietnamese.",img:"Flag_Vietnam"},
 {w:"Spanish",ipa:"/ˈspænɪʃ/",vi:"người Tây Ban Nha; thuộc Tây Ban Nha",ex:"She's Spanish. She's from Spain.",img:"Flag_Spain"},
 {w:"American",ipa:"/əˈmerɪkən/",vi:"người Mỹ; thuộc Mỹ",ex:"He's American. He's from the USA.",img:"Flag_USA"},
 {w:"German",ipa:"/ˈdʒɜːrmən/",vi:"người Đức; thuộc Đức",ex:"My teacher is German.",img:"Flag_Germany"},
 {w:"Italian",ipa:"/ɪˈtæliən/",vi:"người Ý; thuộc Ý",ex:"I love Italian food.",img:"Flag_Italy"},
 {w:"French",ipa:"/frentʃ/",vi:"người Pháp; thuộc Pháp",ex:"My neighbor is French.",img:"Flag_France"},
 {w:"Brazilian",ipa:"/brəˈzɪliən/",vi:"người Brazil; thuộc Brazil",ex:"Carlos is Brazilian.",img:"Flag_Brazil"},
 {w:"British",ipa:"/ˈbrɪtɪʃ/",vi:"người Anh; thuộc Anh (the UK / Britain)",ex:"Emma is British. She's from London.",img:"Flag_UK"},
 {w:"Swedish",ipa:"/ˈswiːdɪʃ/",vi:"người Thụy Điển; thuộc Thụy Điển",ex:"Anna is Swedish.",img:"Flag_Sweden"},
 {w:"Greek",ipa:"/ɡriːk/",vi:"người Hy Lạp; thuộc Hy Lạp",ex:"We have a Greek friend.",img:"Flag_Greece"},
 /* Tên và thông tin liên lạc (hình tự vẽ đúng nghĩa) */
 {w:"Full name",ipa:"/ˌfʊl ˈneɪm/",vi:"họ và tên đầy đủ",ex:"My full name is Anne Marie Smith.",img:"Full_name"},
 {w:"First name",ipa:"/ˈfɜːrst neɪm/",vi:"tên (tên gọi)",ex:"My first name is Anne.",img:"First_name"},
 {w:"Middle name",ipa:"/ˈmɪdl neɪm/",vi:"tên đệm",ex:"My middle name is Marie.",img:"Middle_name"},
 {w:"Surname / Last name",say:"Surname. Last name.",ipa:"/ˈsɜːrneɪm/ · /ˈlæst neɪm/",vi:"họ",ex:"My surname is Smith.",img:"Surname"},
 {w:"Phone number",ipa:"/ˈfoʊn ˌnʌmbər/",vi:"số điện thoại",ex:"What is your phone number?",img:"Phone_number"},
 {w:"ID number",ipa:"/ˌaɪ ˈdiː ˌnʌmbər/",vi:"số căn cước / số chứng minh",ex:"Please write your ID number here.",img:"ID_number"},
 {w:"Home address",ipa:"/ˈhoʊm əˌdres/",vi:"địa chỉ nhà",ex:"What is your home address?",img:"Address"},
 {w:"Email address",ipa:"/ˈiːmeɪl əˌdres/",vi:"địa chỉ email",ex:"What is your email address?",img:"Email"}
];
const COUNTRIES = VOCAB.slice(0, 6).map(function(v){ return v.w; });
const FOODS = VOCAB.slice(6, 15).map(function(v){ return v.w; });
const NATS = VOCAB.slice(15, 25).map(function(v){ return v.w; });
const NAMES = VOCAB.slice(25).map(function(v){ return v.w; });

const PHRASES = [
 ["","Nice to meet you. I'm Linh.","Rất vui được gặp bạn. Tôi là Linh."],
 ["","Where are you from?","Bạn đến từ đâu?"],
 ["","I'm from Da Nang, in the middle of Vietnam.","Tôi đến từ Đà Nẵng, ở miền Trung Việt Nam."],
 ["","What's your nationality?","Quốc tịch của bạn là gì?"],
 ["","What is your country famous for?","Đất nước bạn nổi tiếng về gì?"],
 ["","It's famous for its beaches and delicious food.","Nước tôi nổi tiếng về bãi biển và đồ ăn ngon."],
 ["","What's your full name?","Họ và tên đầy đủ của bạn là gì?"],
 ["","Could you spell your name, please?","Bạn đánh vần tên được không?"],
 ["","Sorry, could you repeat that, please?","Xin lỗi, bạn nhắc lại được không?"],
 ["","What's your phone number?","Số điện thoại của bạn là gì?"],
 ["","What's your email address?","Địa chỉ email của bạn là gì?"],
 ["","Is that with one L or two?","Chữ L đó là một chữ L hay hai?"]
];

const UKUS = [
 ["surname","last name","họ"],
 ["mobile phone","cell phone","điện thoại di động"],
 ["post code","ZIP code","mã bưu chính"],
 ["flat","apartment","căn hộ"],
 ["Mr, Mrs, Ms (no dot)","Mr., Mrs., Ms. (with a dot)","Mr = ông\nMrs = bà (đã kết hôn)\nMs = cô / bà (không nói tình trạng hôn nhân)\nAnh viết không có dấu chấm, Mỹ viết có dấu chấm"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Countries (Quốc gia)",words:COUNTRIES},
 {type:"vocab",c:"peach",title:"Vocabulary · Famous food (Món ăn nổi tiếng)",words:FOODS},
 {type:"vocab",c:"sky",title:"Vocabulary · Nationalities (Quốc tịch)",words:NATS},
 {type:"vocab",c:"mint",title:"Vocabulary · Names and contact information (Tên và thông tin liên lạc)",words:NAMES},
 {type:"grammar",c:"lemon",title:"Where are you from? · Bạn đến từ đâu?",items:[
   {rule:"Where are you from? – I'm from + country",ex:["A: Where are you from? B: I'm from Vietnam.","She is from Italy. He is from Brazil."]},
   {rule:"What is your country famous for? – It's famous for + thing",ex:["A: What is your country famous for? B: It's famous for pho.","Japan is famous for sushi."]}
 ]},
 {type:"grammar",c:"sky",title:"What is your nationality? · Quốc tịch của bạn là gì?",items:[
   {rule:"What is your nationality? – I am + nationality",ex:["A: What is your nationality? B: I am Vietnamese.","He isn't from Nigeria, he's German."]},
   {rule:"I'm from + country (Vietnam) ≠ I'm + nationality (Vietnamese)",ex:["I'm from Spain. I'm Spanish.","She is from Sweden. She is Swedish."]}
 ]},
 {type:"table",c:"lav",title:"Country → nationality · Cách tạo quốc tịch",table:{head:["Ending","Country → Nationality"],rows:[
   ["-ese","Vietnam → Vietnamese · Japan → Japanese · China → Chinese"],
   ["-ish","Spain → Spanish · Sweden → Swedish · Poland → Polish"],
   ["-an / -ian","America → American · Germany → German · Italy → Italian · Brazil → Brazilian · Nigeria → Nigerian · Egypt → Egyptian"],
   ["Special","France → French · Greece → Greek · the UK / Britain → British"]
 ]},note:"Quốc tịch luôn viết hoa chữ cái đầu: Vietnamese, Spanish, French…"},
 {type:"grammar",c:"pink",title:"Names · Hỏi tên",items:[
   {rule:"What is your full name? – My full name is + họ tên đầy đủ",ex:["My full name is Anne Marie Smith."]},
   {rule:"first name · middle name · surname (last name)",ex:["My first name is Anne.","My middle name is Marie.","My surname is Smith."]},
   {rule:"Could you spell your name, please? – It's + từng chữ cái",ex:["It's A-N-N-E."]}
 ]},
 {type:"grammar",c:"peach",title:"Numbers · Đọc số điện thoại, số ID",items:[
   {rule:"What is your phone number? / ID number? – It's + từng số",ex:["It's zero nine one two, three four five, six seven eight."]},
   {rule:"0 → oh / zero · 22 → double two · 222 → triple two",ex:["0988 → oh nine double eight","222 → triple two"]}
 ]},
 {type:"table",c:"mint",title:"Home address · Địa chỉ nhà",table:{head:["English","Tiếng Việt","Example"],rows:[
   ["Number (No.)","số nhà","No. 25"],
   ["Alley","hẻm / ngõ","Alley 12"],
   ["Street (St.)","đường","Tran Phu St."],
   ["Ward","phường","Ward 3"],
   ["District (Dist.)","quận / huyện","District 1"],
   ["City / Province","thành phố / tỉnh","Da Nang City"]
 ]},note:"What is your home address? – It's + địa chỉ. Địa chỉ cũ: Hung Yen (formerly Thai Binh)."},
 {type:"table",c:"sky",title:"Email address · Địa chỉ email",table:{head:["Symbol","How to say it"],rows:[
   ["abc (lower case)","chữ thường"],["ABC (capital)","chữ in hoa"],["@","at"],[".","dot"],["/","slash"]
 ]},note:"carlos.silva@gmail.com → carlos dot silva at gmail dot com"},
 {type:"images",c:"lav",title:"Home address and email address",images:[{src:"Home_address.jpg",alt:"Một người đang xem điện thoại"},{src:"Email.jpg",alt:"Email trên máy tính và điện thoại"}]},
 {type:"table",c:"lemon",title:"Pronunciation · /dʒ/ /tʃ/ /ʃ/",table:{head:["Sound","Words"],rows:[
   ["/dʒ/ jazz","Japanese · German · Nigerian"],
   ["/tʃ/ chess","Chinese · French"],
   ["/ʃ/ shower","Spanish · Polish · Swedish · Egyptian"]
 ]},note:"He isn't from Nigeria, he's German. · It isn't French, it's Chinese. · She isn't Spanish, she's Polish."},
 {type:"table",c:"pink",title:"Parts of speech · Loại từ",table:{head:["Loại từ","Ký hiệu","Nghĩa","Cách dùng","Ví dụ"],rows:[
   ["Noun","(N)","Danh từ","Chỉ người, vật, nơi chốn","Cat, Teacher, Hanoi"],
   ["Verb","(V)","Động từ","Chỉ hành động, trạng thái","Run, Sleep, Is/Are"],
   ["Adjective","(Adj)","Tính từ","Chỉ tính chất, đặc điểm","Beautiful, Blue, Hot"],
   ["Adverb","(Adv)","Trạng từ","Bổ trợ cho động từ / tính từ","Quickly, Very, Well"],
   ["Pronoun","(Pro)","Đại từ","Thay thế cho danh từ","I, You, She, We"],
   ["Preposition","(Pre)","Giới từ","Chỉ vị trí, thời gian","In, On, At, Under"]
 ]}},
 {type:"dialogs",c:"peach",title:"Ask and answer about personal information",groups:[
   {title:"Student A and Student B",lines:[["A","What is your full name?"],["B","My full name is Linh Tran."],["A","What is your first name?"],["B","My first name is Linh."],["A","What is your surname?"],["B","My surname is Tran."],["A","What is your address?"],["B","I live in District 1, Ho Chi Minh City."],["A","What is your phone number?"],["B","It's zero nine one two, three four five, six seven eight."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Hỏi và nói về bản thân",phrases:PHRASES}
];

const PRON_AUDIO = [{label:"Sounds and words",src:"audio/pron_words.mp3"},{label:"Sentences",src:"audio/pron_sentences.mp3"}];
const TF = ["True","False"];

/* ---------- Bài tập ---------- */
const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Quốc gia, quốc tịch, tên và thông tin liên lạc",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",flash:true},
  {sub:"1B · Match the pictures",d:"Match each picture with the correct country.",items:[
   {t:"match",id:"1c",pairs:["Japan","China","South Korea","Vietnam","Switzerland","Russia"]}
  ]},
  {sub:"1C · Famous food",d:"Look at the food. Which country is it famous in?",items:[
   {t:"mcq",id:"1d1",img:"Food_Vietnam",q:"This food is famous in ___.",o:["Vietnam","Thailand","Japan"],a:0,compact:true,e:"Pho = phở → Vietnam."},
   {t:"mcq",id:"1d2",img:"Food_Thailand",q:"This food is famous in ___.",o:["South Korea","Thailand","China"],a:1,compact:true,e:"Pad Thai → Thailand."},
   {t:"mcq",id:"1d3",img:"Food_South_Korea",q:"This food is famous in ___.",o:["Japan","India","South Korea"],a:2,compact:true,e:"Kimchi → South Korea."},
   {t:"mcq",id:"1d4",img:"Food_France",q:"This food is famous in ___.",o:["France","Italy","Switzerland"],a:0,compact:true,e:"Croissant → France."},
   {t:"mcq",id:"1d5",img:"Food_Italy",q:"This food is famous in ___.",o:["Italy","France","Russia"],a:0,compact:true,e:"Pizza → Italy."},
   {t:"mcq",id:"1d6",img:"Food_Japan",q:"This food is famous in ___.",o:["China","Japan","Vietnam"],a:1,compact:true,e:"Sushi → Japan."}
  ]},
  {sub:"1D · Match the flags",d:"Match each flag with the correct nationality.",items:[
   {t:"match",id:"1e",pairs:["Spanish","American","German","French","Brazilian","British"]}
  ]},
  {sub:"1E · Spelling",d:"Tap the letters in the correct order. Look at the picture for help.",noPrompt:true,items:[
   {t:"scramble",id:"1f1",word:"spanish",img:"Flag_Spain"},
   {t:"scramble",id:"1f2",word:"brazilian",img:"Flag_Brazil"},
   {t:"scramble",id:"1f3",word:"swedish",img:"Flag_Sweden"},
   {t:"scramble",id:"1f4",word:"vietnamese",img:"Flag_Vietnam"},
   {t:"scramble",id:"1f6",word:"italian",img:"Flag_Italy"}
  ]},
  {sub:"1F · Listen and write",d:"Tap 🔊 and write the word you hear.",noPrompt:true,items:[
   {t:"type",id:"1g1",say:"Switzerland",q:"",ans:["switzerland"],e:"Switzerland = Thụy Sĩ."},
   {t:"type",id:"1g2",say:"Brazilian",q:"",ans:["brazilian"],e:"Brazilian = người Brazil."},
   {t:"type",id:"1g3",say:"Vietnamese",q:"",ans:["vietnamese"],e:"Vietnamese = người Việt Nam."},
   {t:"type",id:"1g4",say:"Greek",q:"",ans:["greek"],e:"Greek = người Hy Lạp."},
   {t:"type",id:"1g5",say:"surname",q:"",ans:["surname"],e:"surname = họ."},
   {t:"type",id:"1g6",say:"phone number",q:"",ans:["phone number"],e:"phone number = số điện thoại."}
  ]},
  {sub:"1G · Translation",items:[
   {t:"mcq",id:"1h1",say:"I'm from Vietnam and I'm Vietnamese.",q:"“I'm from Vietnam and I'm Vietnamese.”",o:["Tôi đến từ Việt Nam và tôi là người Việt Nam.","Tôi đến từ Nhật Bản và tôi là người Nhật.","Tôi sống ở Việt Nam và tôi nói tiếng Anh."],a:0,e:"I'm from + nước · I'm + quốc tịch."},
   {t:"mcq",id:"1h2",say:"What is your country famous for?",q:"“What is your country famous for?”",o:["Đất nước của bạn nổi tiếng về gì?","Đất nước của bạn ở đâu?","Bạn đến từ nước nào?"],a:0,e:"be famous for = nổi tiếng về."},
   {t:"mcq",id:"1h3",say:"Could you spell your name, please?",q:"“Could you spell your name, please?”",o:["Bạn có thể đánh vần tên của bạn được không?","Bạn có thể viết địa chỉ của bạn được không?","Bạn có thể nhắc lại số điện thoại được không?"],a:0,e:"spell = đánh vần."},
   {t:"type",id:"1h4",q:"Bạn đến từ đâu?",ans:alt("Where are you from","Where do you come from"),e:"Where are you from?"},
   {t:"type",id:"1h5",q:"Tôi là người Pháp.",ans:alt("I {am|'m} French","I'm French"),e:"I'm French. (France → French)"},
   {t:"type",id:"1h6",q:"Họ của tôi là Nguyen.",ans:alt("My {surname|last name} is Nguyen"),e:"My surname is Nguyen."},
   {t:"type",id:"1h7",q:"Đất nước tôi nổi tiếng về phở.",ans:alt("{My country|Vietnam|It} {is|'s} famous for pho","{My country|Vietnam|It} {is|'s} famous for Pho"),e:"My country is famous for pho."},
   {t:"mcq",id:"1h8",say:"Anna is Swedish. She is from Sweden.",q:"“Anna is Swedish. She is from Sweden.”",o:["Anna là người Thụy Điển. Cô ấy đến từ Thụy Điển.","Anna là người Thụy Sĩ. Cô ấy đến từ Thụy Điển.","Anna là người Thụy Điển. Cô ấy sống ở Thụy Sĩ."],a:0,e:"Swedish = người Thụy Điển; Switzerland = Thụy Sĩ (đừng nhầm)."},
   {t:"mcq",id:"1h9",say:"My email address is anna at gmail dot com.",q:"“My email address is anna at gmail dot com.”",o:["Địa chỉ email của tôi là anna@gmail.com.","Số điện thoại của tôi là anna@gmail.com.","Địa chỉ nhà của tôi là anna@gmail.com."],a:0,e:"at = @ · dot = dấu chấm."},
   {t:"type",id:"1h10",q:"Tên đệm của anh ấy là Minh.",ans:alt("His middle name is Minh"),e:"His middle name is Minh."},
   {t:"type",id:"1h11",q:"Cô ấy không phải người Đức, cô ấy là người Ba Lan.",ans:alt("She {isn't|is not} German, she {is|'s} Polish","She {isn't|is not} German. She {is|'s} Polish"),e:"She isn't German, she's Polish."},
   {t:"type",id:"1h12",q:"Địa chỉ nhà bạn là gì?",ans:alt("What {is|'s} your home address","What {is|'s} your address"),e:"What is your home address?"}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp và mẫu câu",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder 1 · Where are you from?",d:[
   {en:"Where are you from? – I'm from + country",vi:"hỏi và nói bạn đến từ đâu",ex:"A: Where are you from? B: I'm from Vietnam."},
   {en:"What is your country famous for? – It's famous for + thing",vi:"hỏi đất nước nổi tiếng về gì",ex:"It's famous for pho."}
  ]},
  {sub:"Quick reminder 2 · Nationality",d:[
   {en:"What is your nationality? – I am + nationality",vi:"hỏi và nói quốc tịch",ex:"I am Vietnamese."},
   {en:"-ese · -ish · -an / -ian",vi:"cách tạo quốc tịch từ tên nước",ex:"Japan → Japanese · Spain → Spanish · Brazil → Brazilian"},
   {en:"France → French · Greece → Greek · the UK → British",vi:"quốc tịch đặc biệt",ex:"He isn't from Nigeria, he's German."}
  ]},
  {sub:"Quick reminder 3 · Names and numbers",d:[
   {en:"full name",vi:"tên đầy đủ (họ và tên)",ex:"My full name is Anne Marie Smith."},
   {en:"first name",vi:"tên",ex:"My first name is Anne."},
   {en:"middle name",vi:"tên đệm",ex:"My middle name is Marie."},
   {en:"surname (last name)",vi:"họ",ex:"My surname is Smith."},
   {en:"Could you spell your name, please?",vi:"nhờ người khác đánh vần tên",ex:"It's A-N-N-E."},
   {en:"0 → oh / zero",vi:"số 0",ex:"0988 → oh nine double eight"},
   {en:"22 → double two",vi:"hai số giống nhau đứng liền nhau",ex:"55 → double five"},
   {en:"222 → triple two",vi:"ba số giống nhau đứng liền nhau",ex:"555 → triple five"}
  ]},
  {sub:"Quick reminder 4 · Address and email",d:[
   {en:"No. (Number)",vi:"số nhà",ex:"No. 25"},
   {en:"Alley",vi:"hẻm / ngõ",ex:"Alley 12"},
   {en:"Street (St.)",vi:"đường",ex:"Tran Phu St."},
   {en:"Ward",vi:"phường",ex:"Ward 3"},
   {en:"District (Dist.)",vi:"quận / huyện",ex:"District 1"},
   {en:"City / Province",vi:"thành phố / tỉnh",ex:"I live at No. 25, Tran Phu St., Ward 3, District 1, Da Nang City."},
   {en:"@ → at",vi:"dấu @",ex:"anna@gmail.com → anna at gmail dot com"},
   {en:". → dot",vi:"dấu chấm trong email",ex:"carlos.silva → carlos dot silva"},
   {en:"/ → slash",vi:"dấu gạch chéo",ex:"a/b → a slash b"}
  ]},
  {sub:"2A · Where are you from?",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"A: Where ___ you from? B: I'm from Japan.",o:["is","are","am"],a:1,compact:true,e:"you → are."},
   {t:"mcq",id:"2a2",q:"She ___ from Italy.",o:["is","are","am"],a:0,compact:true,e:"she → is."},
   {t:"mcq",id:"2a3",q:"I ___ from Vietnam.",o:["is","are","am"],a:2,compact:true,e:"I → am."},
   {t:"mcq",id:"2a4",q:"My friends ___ from Brazil.",o:["is","are","am"],a:1,compact:true,e:"my friends (số nhiều) → are."},
   {t:"mcq",id:"2a5",q:"He isn't from Nigeria, ___ German.",o:["he's","it's","she's"],a:0,compact:true,e:"He → he's (= he is)."},
   {t:"mcq",id:"2a6",q:"A: What is your country famous for? B: ___ famous for sushi.",o:["It's","He's","They're"],a:0,compact:true,e:"country → it → It's famous for…"}
  ]},
  {sub:"2B · Country → nationality",d:"Choose the correct nationality.",items:[
   {t:"mcq",id:"2b1",q:"Spain → ?",o:["Spanish","Spainish","Spanian"],a:0,compact:true,e:"Spain → Spanish (-ish)."},
   {t:"mcq",id:"2b2",q:"Vietnam → ?",o:["Vietnamian","Vietnamese","Vietnamish"],a:1,compact:true,e:"Vietnam → Vietnamese (-ese)."},
   {t:"mcq",id:"2b3",q:"Italy → ?",o:["Italish","Italese","Italian"],a:2,compact:true,e:"Italy → Italian (-ian)."},
   {t:"mcq",id:"2b4",q:"France → ?",o:["French","Francish","Frencian"],a:0,compact:true,e:"France → French (đặc biệt)."},
   {t:"mcq",id:"2b5",q:"Sweden → ?",o:["Swedian","Swedish","Swedese"],a:1,compact:true,e:"Sweden → Swedish (-ish)."},
   {t:"mcq",id:"2b6",q:"the UK → ?",o:["British","Ukish","Ukian"],a:0,compact:true,e:"the UK / Britain → British."}
  ]},
  {sub:"2C · Match the country with the nationality",d:"Match each country with its nationality.",items:[
   {t:"match",id:"2c",left:["Japan","Poland","Greece","Sweden","Nigeria","Egypt"],pairs:["Japanese","Polish","Greek","Swedish","Nigerian","Egyptian"]}
  ]},
  {sub:"2D · Spelling the nationality",d:"Complete the nationality. Tap 💡 for a hint.",items:[
   {t:"type",id:"2d1",q:"China → C_______",ans:["chinese"],hint:"-ese",e:"China → Chinese."},
   {t:"type",id:"2d2",q:"Germany → G_____",ans:["german"],hint:"German",e:"Germany → German."},
   {t:"type",id:"2d3",q:"America → A_______",ans:["american"],hint:"-an",e:"America → American."},
   {t:"type",id:"2d4",q:"Brazil → B_______",ans:["brazilian"],hint:"-ian",e:"Brazil → Brazilian."},
   {t:"type",id:"2d5",q:"Greece → G____",ans:["greek"],hint:"Greek",e:"Greece → Greek."},
   {t:"type",id:"2d6",q:"Poland → P_____",ans:["polish"],hint:"-ish",e:"Poland → Polish."}
  ]},
  {sub:"2E · Questions and answers",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2e1",q:"What is your nationality?",o:["I'm from Vietnam.","I'm Vietnamese.","It's Vietnam."],a:1,e:"Nationality → I'm + quốc tịch (Vietnamese)."},
   {t:"mcq",id:"2e2",q:"Where are you from?",o:["I'm French.","I'm from France.","It's French."],a:1,e:"Where…from? → I'm from + country."},
   {t:"mcq",id:"2e3",q:"What is your surname?",o:["It's Smith.","I'm Smith.","I'm from Smith."],a:0,e:"It's + họ."},
   {t:"mcq",id:"2e4",q:"Could you spell your name, please?",o:["It's A-N-N-E.","It's Anne Smith.","Yes, I'm Anne."],a:0,e:"Spell = đánh vần từng chữ cái."},
   {t:"mcq",id:"2e5",q:"What is your country famous for?",o:["It's famous for pho.","It's from pho.","It's Vietnamese."],a:0,e:"be famous for = nổi tiếng về."}
  ]},
  {sub:"2F · Put the words in groups",d:"Drag each word into the correct group. (Parts of speech)",items:[
   {t:"sort",id:"2f",cols:["Noun (N)","Verb (V)","Adjective (Adj)"],words:[{w:"Cat",c:0},{w:"Hanoi",c:0},{w:"Teacher",c:0},{w:"Country",c:0},{w:"Run",c:1},{w:"Sleep",c:1},{w:"Is",c:1},{w:"Beautiful",c:2},{w:"Blue",c:2},{w:"Famous",c:2}]}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Pronunciation: /dʒ/ /tʃ/ /ʃ/",tvi:"Phát âm: các âm /dʒ/ (jazz), /tʃ/ (chess), /ʃ/ (shower)",tag:"Cơ bản",short:"Pronunciation",blocks:[
  {sub:"Quick reminder · Three sounds",audioTitle:"🎧 Listen:",audio:PRON_AUDIO,d:[
   {en:"/dʒ/ as in jazz",vi:"âm /dʒ/",ex:"Japanese · German · Nigerian"},
   {en:"/tʃ/ as in chess",vi:"âm /tʃ/",ex:"Chinese · French"},
   {en:"/ʃ/ as in shower",vi:"âm /ʃ/",ex:"Spanish · Polish · Swedish"}
  ]},
  {sub:"3A · Listen and write the sentence",d:"Tap 🔊 and write the whole sentence.",noPrompt:true,items:[
   {t:"type",id:"3b1",say:"He isn't from Nigeria, he's German.",q:"",ans:alt("He {isn't|is not} from Nigeria, he {is|'s} German","He {isn't|is not} from Nigeria. He {is|'s} German"),e:"He isn't from Nigeria, he's German."},
   {t:"type",id:"3b2",say:"It isn't French, it's Chinese.",q:"",ans:alt("It {isn't|is not} French, it {is|'s} Chinese","It {isn't|is not} French. It {is|'s} Chinese"),e:"It isn't French, it's Chinese."},
   {t:"type",id:"3b3",say:"She isn't Spanish, she's Polish.",q:"",ans:alt("She {isn't|is not} Spanish, she {is|'s} Polish","She {isn't|is not} Spanish. She {is|'s} Polish"),e:"She isn't Spanish, she's Polish."},
   {t:"type",id:"3b4",say:"I'm not Japanese, I'm Chinese.",q:"",ans:alt("I {'m not|am not} Japanese, I {am|'m} Chinese","I {'m not|am not} Japanese. I {am|'m} Chinese"),e:"I'm not Japanese, I'm Chinese."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Listening: At a Language Centre",tvi:"Nghe: Đăng ký lớp học ở trung tâm",tag:"Nghe",short:"Listening",blocks:[
  {sub:"4A · Registration: listen and answer",d:"Tap ▶ Play conversation and listen. Then answer the questions.",dialog:[
   ["Receptionist","Hello. Welcome to Sunshine English Centre. Can I have your name, please?"],
   ["Student","Yes, I'm Carlos Silva."],
   ["Receptionist","Could you spell your surname, please?"],
   ["Student","Sure. It's S-I-L-V-A."],
   ["Receptionist","Thank you, Carlos. Where are you from?"],
   ["Student","I'm from Brazil, but I live in Ho Chi Minh City now."],
   ["Receptionist","Oh, so you're Brazilian! And what's your phone number?"],
   ["Student","It's zero nine eight eight, triple two, four one seven."],
   ["Receptionist","Zero nine eight eight, triple two, four one seven. Is that right?"],
   ["Student","Yes, that's right."],
   ["Receptionist","And what's your email address?"],
   ["Student","It's carlos dot silva at gmail dot com."],
   ["Receptionist","Great. Thanks, Carlos. Your class starts on Monday at six thirty."],
   ["Student","Thank you very much. See you on Monday!"]
  ],items:[
   {t:"mcq",id:"4a1",q:"What is the student's first name?",o:["Carlos","Silva","Brazil"],a:0,compact:true,e:"I'm Carlos Silva → first name = Carlos."},
   {t:"mcq",id:"4a2",q:"How does he spell his surname?",o:["S-I-L-V-A","S-I-L-V-E","C-I-L-V-A"],a:0,compact:true,e:"It's S-I-L-V-A."},
   {t:"mcq",id:"4a3",q:"What is his nationality?",o:["Brazilian","Spanish","Vietnamese"],a:0,compact:true,e:"He's from Brazil → Brazilian."},
   {t:"mcq",id:"4a4",q:"Where does he live now?",o:["Hanoi","Ho Chi Minh City","Brazil"],a:1,compact:true,e:"I live in Ho Chi Minh City now."},
   {t:"mcq",id:"4a5",q:"What is his phone number?",o:["0988 222 417","0988 224 417","0889 222 417"],a:0,compact:true,e:"zero nine eight eight, triple two, four one seven = 0988 222 417."},
   {t:"mcq",id:"4a6",q:"What is his email address?",o:["carlos.silva@gmail.com","carlos_silva@gmail.com","silva.carlos@gmail.com"],a:0,e:"carlos dot silva at gmail dot com."},
   {t:"mcq",id:"4a7",q:"When does his class start?",o:["Monday at 6:30","Sunday at 6:30","Monday at 7:30"],a:0,compact:true,e:"Your class starts on Monday at six thirty."}
  ]},
  {sub:"4B · Listen and write the number",d:"Tap 🔊 and write the number in digits.",noPrompt:true,items:[
   {t:"type",id:"4b1",say:"zero nine eight eight, triple two, four one seven",q:"",ans:["0988222417","0988 222 417"],e:"triple two = 222 → 0988 222 417."},
   {t:"type",id:"4b2",say:"zero three three, double five, six one seven, eight nine",q:"",ans:["0335561789","033 55 617 89","033 5561 789","0335 561 789"],e:"double five = 55 → 033 55 617 89."},
   {t:"type",id:"4b3",say:"oh seven, double one, triple three",q:"",ans:["0711333","07 11 333","07 11333"],e:"oh = 0 · double one = 11 · triple three = 333."},
   {t:"type",id:"4b4",say:"triple six, double four",q:"",ans:["66644","666 44"],e:"triple six = 666 · double four = 44."}
  ]},
  {sub:"4C · Listen and write the surname",d:"Tap 🔊 and write the surname you hear.",noPrompt:true,items:[
   {t:"type",id:"4c1",say:"T. A. Y. L. O. R.",q:"",ans:["taylor"],e:"T-A-Y-L-O-R = Taylor."},
   {t:"type",id:"4c2",say:"W. I. L. S. O. N.",q:"",ans:["wilson"],e:"W-I-L-S-O-N = Wilson."},
   {t:"type",id:"4c3",say:"J. O. N. E. S.",q:"",ans:["jones"],e:"J-O-N-E-S = Jones."},
   {t:"type",id:"4c4",say:"G. R. E. E. N.",q:"",ans:["green"],e:"G-R-E-E-N = Green."}
  ]}
 ]},

 {id:"p5",c:"peach",n:"5",t:"Speaking: About Me",tvi:"Nói: Giới thiệu bản thân và hỏi đáp thông tin cá nhân",tag:"Nói",short:"Speaking",blocks:[
  {sub:"5A · Let's talk about you",d:"Listen to each question and answer it out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5a1",say:"Where are you from?",q:"Where are you from?",model:["I'm from Da Nang, in Vietnam.","I'm from Hanoi. It's the capital of Vietnam."]},
   {t:"speak",id:"5a2",say:"What is your nationality?",q:"What is your nationality?",model:["I'm Vietnamese.","My nationality is Vietnamese."]},
   {t:"speak",id:"5a3",say:"What is your country famous for?",q:"What is your country famous for?",model:["It's famous for pho and coffee.","Vietnam is famous for its beaches and delicious food."]},
   {t:"speak",id:"5a4",say:"What is your full name?",q:"What is your full name?",model:["My full name is Linh Tran.","My full name is Tran Thi Linh."]},
   {t:"speak",id:"5a5",say:"Could you spell your surname, please?",q:"Could you spell your surname, please?",model:["Sure. It's T-R-A-N.","Sure. It's N-G-U-Y-E-N."]},
   {t:"speak",id:"5a6",say:"What is your phone number?",q:"What is your phone number?",model:["It's zero nine one two, three four five, six seven eight.","It's zero nine eight eight, triple two, four one seven."]}
  ]},
  {sub:"5B · Ask and answer",d:"Student A asks, you are Student B. Listen to the question and answer it. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5b1",who:"Student A",line:"What is your full name?",q:"Answer with: My full name is …",model:["My full name is Linh Tran."]},
   {t:"speak",id:"5b2",who:"Student A",line:"What is your first name?",q:"Answer with: My first name is …",model:["My first name is Linh."]},
   {t:"speak",id:"5b3",who:"Student A",line:"What is your surname?",q:"Answer with: My surname is …",model:["My surname is Tran."]},
   {t:"speak",id:"5b4",who:"Student A",line:"What is your middle name?",q:"Answer with: My middle name is …",model:["My middle name is Thi."]},
   {t:"speak",id:"5b5",who:"Student A",line:"What is your address?",q:"Answer with: I live in …",model:["I live in District 1, Ho Chi Minh City.","I live at number 25, Tran Phu Street, Da Nang."]},
   {t:"speak",id:"5b6",who:"Student A",line:"What is your ID number?",q:"Say any number. Use double or triple if you can.",qvi:"Nói một dãy số bất kỳ. Dùng double hoặc triple nếu được.",model:["It's zero seven nine, one two three, double four, five six."]}
  ]},
  {sub:"5C · Say it out loud",d:"Listen and repeat. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5c1",say:"He isn't from Nigeria, he's German.",q:"He isn't from Nigeria, he's German.",model:["He isn't from Nigeria, he's German."]},
   {t:"speak",id:"5c2",say:"It isn't French, it's Chinese.",q:"It isn't French, it's Chinese.",model:["It isn't French, it's Chinese."]},
   {t:"speak",id:"5c3",say:"She isn't Spanish, she's Polish.",q:"She isn't Spanish, she's Polish.",model:["She isn't Spanish, she's Polish."]}
  ]},
  {sub:"5D · Role-play: At the language centre",d:"You are the student. Listen to the receptionist and answer. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5d1",who:"Receptionist",line:"Hello. Can I have your name, please?",linevi:"Xin chào. Cho tôi xin tên của bạn.",q:"Say your name.",qvi:"Nói tên của bạn.",model:["Yes, I'm Linh Tran."]},
   {t:"speak",id:"5d2",who:"Receptionist",line:"Could you spell your surname, please?",linevi:"Bạn đánh vần họ của bạn được không?",q:"Spell your surname.",qvi:"Đánh vần họ của bạn.",model:["Sure. It's T-R-A-N."]},
   {t:"speak",id:"5d3",who:"Receptionist",line:"Where are you from?",linevi:"Bạn đến từ đâu?",q:"Say where you are from.",qvi:"Nói bạn đến từ đâu.",model:["I'm from Da Nang."]},
   {t:"speak",id:"5d4",who:"Receptionist",line:"What's your phone number?",linevi:"Số điện thoại của bạn là gì?",q:"Say a phone number.",qvi:"Nói một số điện thoại.",model:["It's zero nine one two, three four five, six seven eight."]},
   {t:"speak",id:"5d5",who:"Receptionist",line:"And what's your email address?",linevi:"Và địa chỉ email của bạn là gì?",q:"Say an email address. Use at and dot.",qvi:"Nói một địa chỉ email. Dùng at và dot.",model:["It's linh dot tran at gmail dot com."]}
  ]},
  {sub:"5E · Say it in English",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",items:[
   {t:"speak",id:"5e1",q:"Bạn đến từ nước nào?",model:["Where are you from?"]},
   {t:"speak",id:"5e2",q:"Tôi là người Việt Nam. Nước tôi nổi tiếng về cà phê.",model:["I'm Vietnamese. My country is famous for coffee."]},
   {t:"speak",id:"5e3",q:"Họ và tên đầy đủ của bạn là gì?",model:["What is your full name?"]},
   {t:"speak",id:"5e4",q:"Bạn đánh vần tên của bạn được không?",model:["Could you spell your name, please?"]},
   {t:"speak",id:"5e5",q:"Địa chỉ email của tôi là linh@gmail.com.",model:["My email address is linh at gmail dot com."]}
  ]}
 ]},

 {id:"p6",c:"lav",n:"6",t:"Reading: My New Classmates",tvi:"Đọc hiểu: Những người bạn mới trong lớp",tag:"Đọc",short:"Reading",blocks:[
  {sub:"👋 My new classmates",d:"Hello! My name is Marta. My full name is Marta Isabel Lopez. Marta is my first name, Isabel is my middle name and Lopez is my surname.\n\nI'm from Spain, so I'm Spanish. Spain is famous for football, paella and beautiful beaches. Now I live in Da Nang, in Vietnam. My home address is 25 Tran Phu Street, Hai Chau District, Da Nang. My phone number is zero nine zero five, triple seven, one two three, and my email address is marta dot lopez at gmail dot com.\n\nThere are students from many countries in my English class. Ken is from Japan. He's Japanese, and his country is famous for sushi. Anna is from Sweden. She's Swedish, and she loves the snow."},
  {sub:"6A · Questions",d:"Read the text and choose the correct answer.",items:[
   {t:"mcq",id:"6a1",q:"What is Marta's middle name?",o:["Isabel","Lopez","Marta"],a:0,compact:true,e:"Isabel is my middle name."},
   {t:"mcq",id:"6a2",q:"What is her surname?",o:["Isabel","Lopez","Spanish"],a:1,compact:true,e:"Lopez is my surname."},
   {t:"mcq",id:"6a3",q:"What is Marta's nationality?",o:["Vietnamese","Swedish","Spanish"],a:2,compact:true,e:"I'm from Spain, so I'm Spanish."},
   {t:"mcq",id:"6a4",q:"What is Spain famous for?",o:["football, paella and beautiful beaches","sushi and Mount Fuji","pho and coffee"],a:0,e:"Spain is famous for football, paella and beautiful beaches."},
   {t:"mcq",id:"6a5",q:"Where does Marta live now?",o:["in Spain","in Da Nang","in Japan"],a:1,compact:true,e:"Now I live in Da Nang, in Vietnam."},
   {t:"mcq",id:"6a6",q:"Marta's phone number has a triple seven.",o:TF,a:0,compact:true,e:"Đúng: zero nine zero five, triple seven, one two three."},
   {t:"mcq",id:"6a7",q:"Ken is Korean.",o:TF,a:1,compact:true,e:"Sai: Ken is from Japan. He's Japanese."},
   {t:"mcq",id:"6a8",q:"What is Anna's nationality?",o:["Swiss","Swedish","Spanish"],a:1,compact:true,e:"Anna is from Sweden. She's Swedish."}
  ]},
  {sub:"6B · Complete Marta's form",d:"Read the text again and write the missing information.",items:[
   {t:"type",id:"6b1",q:"First name: ______",ans:["marta"],hint:"Marta",e:"First name: Marta."},
   {t:"type",id:"6b2",q:"Middle name: ______",ans:["isabel"],hint:"Isabel",e:"Middle name: Isabel."},
   {t:"type",id:"6b3",q:"Nationality: ______",ans:["spanish"],hint:"Spain → ?",e:"Nationality: Spanish."},
   {t:"type",id:"6b4",q:"Street: ______ Street",ans:alt("Tran Phu"),hint:"Tran …",e:"Street: Tran Phu Street."},
   {t:"type",id:"6b5",q:"District: ______ District",ans:alt("Hai Chau"),hint:"Hai …",e:"District: Hai Chau District."}
  ]}
 ]},

 {id:"p7",c:"pink",n:"7",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"7a",w:["are you","Where","from?"],ans:"Where are you from?",e:"Where + are you + from?"},
   {t:"order",id:"7b",w:["is","What","your nationality?"],ans:"What is your nationality?",e:"What + is + your nationality?"},
   {t:"order",id:"7c",w:["He isn't","from Nigeria,","he's German."],ans:"He isn't from Nigeria, he's German.",e:"He isn't from…, he's + quốc tịch."},
   {t:"order",id:"7d",w:["is famous","My country","for coffee."],ans:"My country is famous for coffee.",e:"be famous for + thing."},
   {t:"order",id:"7e",w:["Could you","your name,","spell","please?"],ans:"Could you spell your name, please?",e:"Could you + V…, please?"},
   {t:"order",id:"7f",w:["My phone number","0912 345 678.","is"],ans:"My phone number is 0912 345 678.",e:"My phone number is + số."}
  ]}
 ]},

 {id:"p8",c:"peach",n:"8",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"At the front desk of a gym",d:"Linh is joining a gym. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"8a",q:"Receptionist: Good morning! What is your full ____?",ans:["name"],hint:"họ và tên",e:"What is your full name?"},
   {t:"type",id:"8b",q:"Linh: ____ full name is Linh Tran.",ans:alt("My"),hint:"của tôi",e:"My full name is Linh Tran."},
   {t:"type",id:"8c",q:"Receptionist: Could you ____ your surname, please?",ans:["spell"],hint:"đánh vần",e:"Could you spell your surname, please?"},
   {t:"type",id:"8d",q:"Linh: Sure. It's T-R-A-N. I'm from Vietnam, so I'm ____.",ans:["vietnamese"],hint:"quốc tịch",e:"I'm from Vietnam → I'm Vietnamese."},
   {t:"type",id:"8e",q:"Receptionist: Thank you. What is your phone ____?",ans:["number"],hint:"số",e:"What is your phone number?"},
   {t:"type",id:"8f",q:"Receptionist: And what is your home ____?",ans:["address"],hint:"địa chỉ nhà",e:"What is your home address?"},
   {t:"type",id:"8g",q:"Receptionist: One more thing. What's your ____ address?",ans:alt("email","e-mail"),hint:"thư điện tử",e:"What's your email address?"},
   {t:"type",id:"8h",q:"Receptionist: Thank you very much, Linh. Welcome to our ____!",ans:alt("gym","club","fitness club"),hint:"phòng tập",e:"Welcome to our gym!"}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"9A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"9B · British vs American English",d:"Both are correct.",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"9C · How do you say it?",d:"Choose the correct way to say it.",items:[
   {t:"mcq",id:"9c1",q:"@",o:["at","dot","slash"],a:0,compact:true,e:"@ = at."},
   {t:"mcq",id:"9c2",q:".  (in anna.lee@gmail.com)",o:["at","dot","slash"],a:1,compact:true,e:". = dot."},
   {t:"mcq",id:"9c3",q:"/",o:["at","dot","slash"],a:2,compact:true,e:"/ = slash."},
   {t:"mcq",id:"9c4",q:"222",o:["double two","triple two","two hundred"],a:1,compact:true,e:"222 = triple two."},
   {t:"mcq",id:"9c5",q:"55",o:["double five","triple five","five five five"],a:0,compact:true,e:"55 = double five."},
   {t:"mcq",id:"9c6",q:"0 in a phone number",o:["oh / zero","double zero","nought hundred"],a:0,compact:true,e:"0 = oh hoặc zero."}
  ]}
 ]},

 {id:"p10",c:"lemon",n:"10",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"10A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"10a1",s:"She is from Japan, so she is Japan.",bad:7,fix:"She is from Japan, so she is Japanese.",e:"Quốc tịch: Japanese, không phải Japan (tên nước)."},
   {t:"err",id:"10a2",s:"He are from Italy.",bad:1,fix:"He is from Italy.",e:"He → is."},
   {t:"err",id:"10a3",s:"What is your country famous of?",bad:5,fix:"What is your country famous for?",e:"be famous for (không dùng of)."},
   {t:"err",id:"10a4",s:"She isn't from Spain, she's Spain.",bad:5,fix:"She isn't from Spain, she's Spanish.",e:"she's + quốc tịch (Spanish)."},
   {t:"err",id:"10a5",s:"What is you nationality?",bad:2,fix:"What is your nationality?",e:"your = của bạn (đứng trước danh từ)."}
  ]},
  {sub:"10B · Confusing words",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"10b1",q:"I'm from ___.",o:["Vietnam","Vietnamese"],a:0,compact:true,e:"from + tên nước (Vietnam)."},
   {t:"mcq",id:"10b2",q:"My nationality is ___.",o:["Vietnam","Vietnamese"],a:1,compact:true,e:"nationality = quốc tịch (Vietnamese)."},
   {t:"mcq",id:"10b3",q:"Your family name is also called your ___.",o:["surname","first name","middle name"],a:0,compact:true,e:"surname = last name = họ."},
   {t:"mcq",id:"10b4",q:"“ID number” — ID means ___.",o:["identity","idea","idol"],a:0,compact:true,e:"ID = identity (danh tính)."}
  ]},
  {sub:"10C · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"10c1",who:"Friend",line:"Where are you from?",q:"",o:["I'm from Da Nang, in the middle of Vietnam.","I'm Vietnamese person.","From I am Vietnam."],a:0,e:"I'm from + nơi chốn (+ thông tin thêm)."},
   {t:"mcq",id:"10c2",who:"Receptionist",line:"Could you spell your surname, please?",q:"",o:["Sure. It's N-G-U-Y-E-N.","Yes, I can't.","Spell is N-G-U-Y-E-N."],a:0,e:"Sure. It's + từng chữ cái."},
   {t:"mcq",id:"10c3",who:"Colleague",line:"What is your country famous for?",q:"",o:["It's famous for its beautiful beaches and delicious food.","It's famous with beaches.","My country famous beaches."],a:0,e:"be famous for + thing."}
  ]},
  {sub:"10D · Writing",d:"Write 50–70 words: Introduce yourself.\nWhat is your name?\nWhere are you from and what is your nationality?\nWhat is your country famous for?\nWhere do you live now?\nUse at least THREE words from the lesson.",items:[
   {t:"free",id:"10d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Full name - Họ và tên","Country and nationality - Quốc gia và quốc tịch","What your country is famous for - Đất nước nổi tiếng về gì","Where you live now - Bạn sống ở đâu"],model:"Hello! My full name is Linh Tran. Linh is my first name and Tran is my surname. I'm from Da Nang, in Vietnam, so I'm Vietnamese. My country is famous for pho, coffee and beautiful beaches. Now I live in Ho Chi Minh City. I work in an office and I study English at Sunshine English Centre. Nice to meet you!"}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["4"] = { id:"4", title:"Lesson 4: Personal Information", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|japan": "lessons/4/tts/2deaf9411928.m.mp3",
"0|japan is famous for sushi.": "lessons/4/tts/14a30d4f5a8a.m.mp3",
"0|china": "lessons/4/tts/9b5f4d7a1eb2.m.mp3",
"0|the great wall is in china.": "lessons/4/tts/3533fe2bd952.m.mp3",
"0|south korea": "lessons/4/tts/dd004831bba7.m.mp3",
"0|south korea is famous for kimchi.": "lessons/4/tts/00766a90bf30.m.mp3",
"0|vietnam": "lessons/4/tts/55405e95f1a0.m.mp3",
"0|i'm from vietnam.": "lessons/4/tts/f64bd6c9520b.m.mp3",
"0|switzerland": "lessons/4/tts/d710aeb35a4e.m.mp3",
"0|switzerland has beautiful mountains.": "lessons/4/tts/bd37f2b057bd.m.mp3",
"0|russia": "lessons/4/tts/4e9fab04e62c.m.mp3",
"0|russia is a very big country.": "lessons/4/tts/6d0beff64628.m.mp3",
"0|fuh": "lessons/4/tts/620912df121e.m.mp3",
"0|vietnam is famous for pho.": "lessons/4/tts/e7381c7840db.m.mp3",
"0|pad thai": "lessons/4/tts/eb28afee7004.m.mp3",
"0|thailand is famous for pad thai.": "lessons/4/tts/3dd7342b6656.m.mp3",
"0|kimchi": "lessons/4/tts/a11dc131cf4f.m.mp3",
"0|peking duck": "lessons/4/tts/0973050c078b.m.mp3",
"0|china is famous for peking duck.": "lessons/4/tts/c754d3b42ad7.m.mp3",
"0|croissant": "lessons/4/tts/3c7fdd92f1e8.m.mp3",
"0|france is famous for croissants.": "lessons/4/tts/1fdc862a139a.m.mp3",
"0|fish and chips": "lessons/4/tts/d48539d259a2.m.mp3",
"0|the uk is famous for fish and chips.": "lessons/4/tts/12e6f5e3a1d4.m.mp3",
"0|pizza": "lessons/4/tts/991e663d1658.m.mp3",
"0|italy is famous for pizza.": "lessons/4/tts/fecfb6544a31.m.mp3",
"0|sushi": "lessons/4/tts/d7903abe4dd5.m.mp3",
"0|curry": "lessons/4/tts/dcdbdb0fd3ae.m.mp3",
"0|india is famous for curry.": "lessons/4/tts/ff3343862b02.m.mp3",
"0|vietnamese": "lessons/4/tts/f5825cfa17da.m.mp3",
"0|i'm vietnamese.": "lessons/4/tts/a5369a387160.m.mp3",
"0|spanish": "lessons/4/tts/05944d3bb2eb.m.mp3",
"0|she's spanish. she's from spain.": "lessons/4/tts/3e632737537a.m.mp3",
"0|american": "lessons/4/tts/a4d76d0f33e8.m.mp3",
"0|he's american. he's from the usa.": "lessons/4/tts/264b36131bc6.m.mp3",
"0|german": "lessons/4/tts/c81cfde8fefa.m.mp3",
"0|my teacher is german.": "lessons/4/tts/b43653c8a809.m.mp3",
"0|italian": "lessons/4/tts/985e4b0c0ebe.m.mp3",
"0|i love italian food.": "lessons/4/tts/4174a280547d.m.mp3",
"0|french": "lessons/4/tts/e60270773906.m.mp3",
"0|my neighbor is french.": "lessons/4/tts/2a9e91bc7232.m.mp3",
"0|brazilian": "lessons/4/tts/bab30911f345.m.mp3",
"0|carlos is brazilian.": "lessons/4/tts/250bc55ca718.m.mp3",
"0|british": "lessons/4/tts/34fa935ff0b9.m.mp3",
"0|emma is british. she's from london.": "lessons/4/tts/faef803c0363.m.mp3",
"0|swedish": "lessons/4/tts/7bcf68996ee0.m.mp3",
"0|anna is swedish.": "lessons/4/tts/24710ac8c9bc.m.mp3",
"0|greek": "lessons/4/tts/6de12140847b.m.mp3",
"0|we have a greek friend.": "lessons/4/tts/ac9eb2ac2e72.m.mp3",
"0|full name": "lessons/4/tts/6b5019f1b1c2.m.mp3",
"0|my full name is anne marie smith.": "lessons/4/tts/d1e602b24d78.m.mp3",
"0|first name": "lessons/4/tts/5a281486891c.m.mp3",
"0|my first name is anne.": "lessons/4/tts/5c4d61be38a4.m.mp3",
"0|middle name": "lessons/4/tts/1330b96609cd.m.mp3",
"0|my middle name is marie.": "lessons/4/tts/84b50d1b28bd.m.mp3",
"0|surname. last name.": "lessons/4/tts/f67e574d4cef.m.mp3",
"0|my surname is smith.": "lessons/4/tts/aa9b5f1ea20a.m.mp3",
"0|phone number": "lessons/4/tts/806de0bc86e4.m.mp3",
"0|what is your phone number?": "lessons/4/tts/f83adfdca2a5.m.mp3",
"0|id number": "lessons/4/tts/122c235b4a27.m.mp3",
"0|please write your id number here.": "lessons/4/tts/0f24a0b3d7a0.m.mp3",
"0|home address": "lessons/4/tts/66742fae55c4.m.mp3",
"0|what is your home address?": "lessons/4/tts/a8d343de7d0e.m.mp3",
"0|email address": "lessons/4/tts/793b37f938f7.m.mp3",
"0|what is your email address?": "lessons/4/tts/6b1a97ee8984.m.mp3",
"0|a: where are you from? b: i'm from vietnam.": "lessons/4/tts/dbe850775d57.m.mp3",
"0|she is from italy. he is from brazil.": "lessons/4/tts/bc45c6d1f930.m.mp3",
"0|a: what is your country famous for? b: it's famous for pho.": "lessons/4/tts/0400e629d465.m.mp3",
"0|a: what is your nationality? b: i am vietnamese.": "lessons/4/tts/4219e8743d50.m.mp3",
"0|he isn't from nigeria, he's german.": "lessons/4/tts/71bfe1ecd906.m.mp3",
"0|i'm from spain. i'm spanish.": "lessons/4/tts/f6907c2a6dfd.m.mp3",
"0|she is from sweden. she is swedish.": "lessons/4/tts/ab44dfb35392.m.mp3",
"0|it's a-n-n-e.": "lessons/4/tts/dea7823dd4d7.m.mp3",
"0|it's zero nine one two, three four five, six seven eight.": "lessons/4/tts/5d6710a2f292.m.mp3",
"0|0988 → oh nine double eight": "lessons/4/tts/cbfbd641a0c0.m.mp3",
"0|222 → triple two": "lessons/4/tts/1bd1c3ec0345.m.mp3",
"0|what is your full name?": "lessons/4/tts/5260ff980e25.m.mp3",
"1|my full name is linh tran.": "lessons/4/tts/5558d48dcc4a.f.mp3",
"0|what is your first name?": "lessons/4/tts/3b183ba6a8d6.m.mp3",
"1|my first name is linh.": "lessons/4/tts/676939f530da.f.mp3",
"0|what is your surname?": "lessons/4/tts/f269ef00eca3.m.mp3",
"1|my surname is tran.": "lessons/4/tts/3bc30d132810.f.mp3",
"0|what is your address?": "lessons/4/tts/06583282e601.m.mp3",
"1|i live in district 1, ho chi minh city.": "lessons/4/tts/94834859d3e5.f.mp3",
"1|it's zero nine one two, three four five, six seven eight.": "lessons/4/tts/9a69330a6b15.f.mp3",
"0|nice to meet you. i'm linh.": "lessons/4/tts/3b78d51261f3.m.mp3",
"0|where are you from?": "lessons/4/tts/1c3109c8413a.m.mp3",
"0|i'm from da nang, in the middle of vietnam.": "lessons/4/tts/19790ce80cc5.m.mp3",
"0|what's your nationality?": "lessons/4/tts/2f0e0fe9c6ca.m.mp3",
"0|what is your country famous for?": "lessons/4/tts/7f5f8c5cdc54.m.mp3",
"0|it's famous for its beaches and delicious food.": "lessons/4/tts/ef523c77ef75.m.mp3",
"0|what's your full name?": "lessons/4/tts/a52a69307539.m.mp3",
"0|could you spell your name, please?": "lessons/4/tts/80f277585016.m.mp3",
"0|sorry, could you repeat that, please?": "lessons/4/tts/b53bb51eba89.m.mp3",
"0|what's your phone number?": "lessons/4/tts/f26666e417f6.m.mp3",
"0|what's your email address?": "lessons/4/tts/b8c96d8e1a99.m.mp3",
"0|is that with one l or two?": "lessons/4/tts/129f3854099a.m.mp3",
"0|surname": "lessons/4/tts/2754c7a8da33.m.mp3",
"0|i'm from vietnam and i'm vietnamese.": "lessons/4/tts/e1635a67602a.m.mp3",
"0|anna is swedish. she is from sweden.": "lessons/4/tts/8d5731d4e533.m.mp3",
"0|my email address is anna at gmail dot com.": "lessons/4/tts/d0bc283de7eb.m.mp3",
"0|it's famous for pho.": "lessons/4/tts/44d82079d91b.m.mp3",
"0|i am vietnamese.": "lessons/4/tts/a718d034cc9f.m.mp3",
"0|japan → japanese · spain → spanish · brazil → brazilian": "lessons/4/tts/3bfc3941177b.m.mp3",
"0|55 → double five": "lessons/4/tts/fd04ea601578.m.mp3",
"0|555 → triple five": "lessons/4/tts/5978bd81e531.m.mp3",
"0|no. 25": "lessons/4/tts/18a412eb7f0b.m.mp3",
"0|alley 12": "lessons/4/tts/1d5205553417.m.mp3",
"0|tran phu st.": "lessons/4/tts/cbde785a3d82.m.mp3",
"0|ward 3": "lessons/4/tts/92d1c252eea2.m.mp3",
"0|district 1": "lessons/4/tts/a15d7e6e9473.m.mp3",
"0|i live at no. 25, tran phu st., ward 3, district 1, da nang city.": "lessons/4/tts/2b0cca88470a.m.mp3",
"0|anna@gmail.com → anna at gmail dot com": "lessons/4/tts/68556905e6fb.m.mp3",
"0|carlos.silva → carlos dot silva": "lessons/4/tts/ed360dd8310d.m.mp3",
"0|a/b → a slash b": "lessons/4/tts/d5b3d820cfb3.m.mp3",
"0|japanese": "lessons/4/tts/d48ca10065a7.m.mp3",
"0|polish": "lessons/4/tts/da59a7973575.m.mp3",
"0|nigerian": "lessons/4/tts/fd6705c7fcdd.m.mp3",
"0|egyptian": "lessons/4/tts/51d8441d522f.m.mp3",
"0|japanese · german · nigerian": "lessons/4/tts/ee25613c2ece.m.mp3",
"0|chinese · french": "lessons/4/tts/5f8165ea8de7.m.mp3",
"0|spanish · polish · swedish": "lessons/4/tts/af0e09ae36ee.m.mp3",
"0|it isn't french, it's chinese.": "lessons/4/tts/f9f6f6a69927.m.mp3",
"0|she isn't spanish, she's polish.": "lessons/4/tts/cde059d5a933.m.mp3",
"0|i'm not japanese, i'm chinese.": "lessons/4/tts/ef19b36d20cc.m.mp3",
"0|hello. welcome to sunshine english centre. can i have your name, please?": "lessons/4/tts/6115be8d79b6.m.mp3",
"1|yes, i'm carlos silva.": "lessons/4/tts/427616fcae34.f.mp3",
"0|could you spell your surname, please?": "lessons/4/tts/f89a6b7f382b.m.mp3",
"1|sure. it's s-i-l-v-a.": "lessons/4/tts/ecbeda35e906.f.mp3",
"0|thank you, carlos. where are you from?": "lessons/4/tts/a28d24320a8a.m.mp3",
"1|i'm from brazil, but i live in ho chi minh city now.": "lessons/4/tts/2d981f721d49.f.mp3",
"0|oh, so you're brazilian! and what's your phone number?": "lessons/4/tts/e3298fe9611a.m.mp3",
"1|it's zero nine eight eight, triple two, four one seven.": "lessons/4/tts/8f3dbb49fc4b.f.mp3",
"0|zero nine eight eight, triple two, four one seven. is that right?": "lessons/4/tts/47383b9f1fea.m.mp3",
"1|yes, that's right.": "lessons/4/tts/bf03478f851d.f.mp3",
"0|and what's your email address?": "lessons/4/tts/b4d7353cfac0.m.mp3",
"1|it's carlos dot silva at gmail dot com.": "lessons/4/tts/fefff0afd18c.f.mp3",
"0|great. thanks, carlos. your class starts on monday at six thirty.": "lessons/4/tts/e633282d1c5b.m.mp3",
"1|thank you very much. see you on monday!": "lessons/4/tts/185e21faaed1.f.mp3",
"0|zero nine eight eight, triple two, four one seven": "lessons/4/tts/8dacad5ecea3.m.mp3",
"0|zero three three, double five, six one seven, eight nine": "lessons/4/tts/e192b6e4f3f4.m.mp3",
"0|oh seven, double one, triple three": "lessons/4/tts/b1e0381ae1c3.m.mp3",
"0|triple six, double four": "lessons/4/tts/87ec8e3b7bed.m.mp3",
"0|t. a. y. l. o. r.": "lessons/4/tts/00946cf8e8f6.m.mp3",
"0|w. i. l. s. o. n.": "lessons/4/tts/6f04f042968a.m.mp3",
"0|j. o. n. e. s.": "lessons/4/tts/1ebff24c0e12.m.mp3",
"0|g. r. e. e. n.": "lessons/4/tts/295cf6caf6db.m.mp3",
"0|i'm from da nang, in vietnam.": "lessons/4/tts/787c6e17d4d6.m.mp3",
"0|i'm from hanoi. it's the capital of vietnam.": "lessons/4/tts/9cbc7fcba0d1.m.mp3",
"0|what is your nationality?": "lessons/4/tts/c99a53c6c03c.m.mp3",
"0|my nationality is vietnamese.": "lessons/4/tts/2e2233d6c840.m.mp3",
"0|it's famous for pho and coffee.": "lessons/4/tts/f1347abcabb6.m.mp3",
"0|vietnam is famous for its beaches and delicious food.": "lessons/4/tts/b63fdfc2575d.m.mp3",
"0|my full name is linh tran.": "lessons/4/tts/ec087aeab1df.m.mp3",
"0|my full name is tran thi linh.": "lessons/4/tts/0cd913b1db8c.m.mp3",
"0|sure. it's t-r-a-n.": "lessons/4/tts/8aef0c0a300f.m.mp3",
"0|sure. it's n-g-u-y-e-n.": "lessons/4/tts/a2acae131751.m.mp3",
"0|it's zero nine eight eight, triple two, four one seven.": "lessons/4/tts/3adc7a80fe17.m.mp3",
"0|my first name is linh.": "lessons/4/tts/47a025e5f56c.m.mp3",
"0|my surname is tran.": "lessons/4/tts/a27d90461eaa.m.mp3",
"0|my middle name is thi.": "lessons/4/tts/8927d056d8f1.m.mp3",
"0|i live in district 1, ho chi minh city.": "lessons/4/tts/778d6529d9e8.m.mp3",
"0|i live at number 25, tran phu street, da nang.": "lessons/4/tts/7938f92c52b8.m.mp3",
"0|it's zero seven nine, one two three, double four, five six.": "lessons/4/tts/f1cba4621688.m.mp3",
"0|yes, i'm linh tran.": "lessons/4/tts/7ed78340049e.m.mp3",
"0|i'm from da nang.": "lessons/4/tts/0453be12ba6b.m.mp3",
"0|it's linh dot tran at gmail dot com.": "lessons/4/tts/f8e132f42bd7.m.mp3",
"0|i'm vietnamese. my country is famous for coffee.": "lessons/4/tts/78e56cca7d57.m.mp3",
"0|my email address is linh at gmail dot com.": "lessons/4/tts/e84e6032da14.m.mp3",
"0|she is from japan, so she is japanese.": "lessons/4/tts/5e50e57b0334.m.mp3",
"0|he is from italy.": "lessons/4/tts/9ea7056d5f42.m.mp3",
"0|she isn't from spain, she's spanish.": "lessons/4/tts/130b00361f45.m.mp3",
"0|hello! my full name is linh tran. linh is my first name and tran is my surname. i'm from da nang, in vietnam, so i'm vietnamese. my country is famous for pho, coffee and beautiful beaches. now i live in ho chi minh city. i work in an office and i study english at sunshine english centre. nice to meet you!": "lessons/4/tts/0ca6fb4ed26e.m.mp3"
});
/* TTS-CLIPS-END */
