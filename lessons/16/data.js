/* ====== DỮ LIỆU BÀI 16 · APPEARANCE AND PERSONALITY (Ngoại hình và tính cách) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập */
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
 {w:"Slim",ipa:"/slɪm/",vi:"mảnh mai, thon thả",ex:"She's tall and slim.",img:"Slim",g:"Body"},
 {w:"Skinny",ipa:"/ˈskɪni/",vi:"gầy nhom, gầy gò",ex:"He was very skinny when he was a teenager.",img:"Skinny",g:"Body"},
 {w:"Chubby",ipa:"/ˈtʃʌbi/",vi:"mũm mĩm, bụ bẫm",ex:"The baby has chubby cheeks.",img:"Chubby",g:"Body"},
 {w:"Muscular",ipa:"/ˈmʌskjələr/",vi:"vạm vỡ, nhiều cơ bắp",ex:"He goes to the gym every day, so he's very muscular.",img:"Muscular",g:"Body"},
 {w:"Straight",ipa:"/streɪt/",vi:"(tóc) thẳng",ex:"She has long straight hair.",img:"Straight",g:"Hair"},
 {w:"Curly",ipa:"/ˈkɜːli/",vi:"(tóc) xoăn",ex:"My daughter has short curly hair.",img:"Curly",g:"Hair"},
 {w:"Oval",ipa:"/ˈoʊvəl/",vi:"(khuôn mặt) trái xoan",ex:"She has an oval face and a lovely smile.",img:"Oval",g:"Face"},
 {w:"Round",ipa:"/raʊnd/",vi:"(khuôn mặt) tròn",ex:"He has a round face and big brown eyes.",img:"Round",g:"Face"},
 {w:"High-bridged",ipa:"/ˌhaɪ ˈbrɪdʒd/",vi:"(mũi) cao, sống mũi cao",ex:"She has a high-bridged nose.",img:"High_bridged",g:"Face"},
 {w:"Sparkling",ipa:"/ˈspɑːrkəlɪŋ/",vi:"(mắt) sáng, long lanh",ex:"She has sparkling brown eyes.",img:"Sparkling",g:"Face"},
 {w:"Attractive",ipa:"/əˈtræktɪv/",vi:"hấp dẫn, ưa nhìn",ex:"He's tall and very attractive.",img:"Attractive",g:"Looks"},
 {w:"Ugly",ipa:"/ˈʌɡli/",vi:"xấu xí (nói thẳng, dễ gây mất lòng)",ex:"That's an ugly old building.",img:"Ugly",g:"Looks"},
 {w:"Friendly",ipa:"/ˈfrendli/",vi:"thân thiện",ex:"Our new neighbours are very friendly.",img:"Friendly",g:"Personality"},
 {w:"Kind",ipa:"/kaɪnd/",vi:"tốt bụng",ex:"My grandmother is a very kind woman.",img:"Kind",g:"Personality"},
 {w:"Funny",ipa:"/ˈfʌni/",vi:"vui tính, hài hước",ex:"My dad is so funny. He always makes us laugh.",img:"Funny",g:"Personality"},
 {w:"Hard-working",ipa:"/ˌhɑːdˈwɜːkɪŋ/",vi:"chăm chỉ",ex:"She's very hard-working. She often stays late at the office.",img:"Hard_working",g:"Personality"},
 {w:"Lazy",ipa:"/ˈleɪzi/",vi:"lười biếng",ex:"My brother is a bit lazy. He never helps at home.",img:"Lazy",g:"Personality"},
 {w:"Honest",ipa:"/ˈɒnɪst/",vi:"trung thực",ex:"He's an honest person. He never tells lies.",img:"Honest",g:"Personality"},
 {w:"Polite",ipa:"/pəˈlaɪt/",vi:"lịch sự, lễ phép",ex:"The children are very polite. They always say thank you.",img:"Polite",g:"Personality"},
 {w:"Helpful",ipa:"/ˈhelpfl/",vi:"hay giúp đỡ, có ích",ex:"My colleague is really helpful.",img:"Helpful",g:"Personality"},
 {w:"Smart",ipa:"/smɑːt/",vi:"thông minh, nhanh trí",ex:"She's very smart. She speaks three languages.",img:"Smart",g:"Personality"},
 {w:"Careful",ipa:"/ˈkeəfl/",vi:"cẩn thận",ex:"Be careful! The floor is wet.",img:"Careful",g:"Personality"}
];

const PHRASES = [
 ["Hỏi ngoại hình","What does he look like?","Anh ấy trông như thế nào?"],
 ["Hỏi ngoại hình","How tall is she?","Cô ấy cao bao nhiêu?"],
 ["Hỏi ngoại hình","What colour is her hair?","Tóc cô ấy màu gì?"],
 ["Tả ngoại hình","He's medium height.","Anh ấy cao trung bình."],
 ["Tả ngoại hình","She's in her twenties.","Cô ấy khoảng hai mươi mấy tuổi."],
 ["Tả ngoại hình","He wears glasses.","Anh ấy đeo kính."],
 ["Tả ngoại hình","She looks like her mother.","Cô ấy trông giống mẹ."],
 ["Hỏi tính cách","What's your boss like?","Sếp bạn là người thế nào?"],
 ["Tả tính cách","She's really easy to talk to.","Cô ấy rất dễ nói chuyện."],
 ["Tả tính cách","He's a bit shy at first.","Lúc đầu anh ấy hơi nhút nhát."],
 ["Khen","You look great today!","Hôm nay trông bạn tuyệt lắm!"],
 ["Khen","I love your new haircut.","Mình thích kiểu tóc mới của bạn."]
];

const POLITE = [
 ["fat (béo)","a bit chubby / a bit overweight","He's a bit overweight."],
 ["skinny (gầy nhom)","slim / slender","She's very slim."],
 ["ugly (xấu)","not very attractive","He's not very attractive, but he's really kind."],
 ["short (lùn)","not very tall","She's not very tall."],
 ["old (già)","older / elderly","An elderly man helped me."],
 ["lazy (lười)","not very hard-working","He's not very hard-working."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Appearance (Ngoại hình)",words:["Slim","Skinny","Chubby","Muscular","Straight","Curly","Oval","Round","High-bridged","Sparkling","Attractive","Ugly"]},
 {type:"vocab",c:"mint",title:"Vocabulary · Personality (Tính cách)",words:["Friendly","Kind","Funny","Hard-working","Lazy","Honest","Polite","Helpful","Smart","Careful"],audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_personality.mp3"}},
 {type:"grammar",c:"sky",title:"Pronunciation · \"the\", /θ/ and /ð/",audio:{label:"Nghe và nhắc lại",src:"audio/pron_the.mp3"},items:[
   {rule:"/ðə/ trước phụ âm: the book · the teacher · the man · the uniform · the US",ex:["I think this book is good.","That is the man with thin hair."]},
   {rule:"/ðiː/ trước nguyên âm: the apple · the old man · the engineer",ex:["The old man is very kind."],note:"Tính theo ÂM chứ không theo chữ cái: uniform /ˈjuː.../, US /juː es/, UK /juː keɪ/ bắt đầu bằng âm /j/ → đọc /ðə/."},
   {rule:"/θ/ (không rung): think · thank · three · thin · mouth",ex:["Thank you for the birthday gift.","Those three brothers are very friendly."]},
   {rule:"/ð/ (rung): the · this · that · these · those · mother",ex:["My mother and father are kind."]}
 ]},
 {type:"grammar",c:"lav",title:"Useful Structures · Ask about appearance and personality",items:[
   {rule:"Ngoại hình: What does he/she look like? → He/She is + adj · He/She has + (adj) + noun",ex:["What does she look like?","She is tall and she has long black hair."]},
   {rule:"Tính cách: What is he/she like? → He/She is + adj",ex:["What is your brother like?","He is friendly and kind."]},
   {rule:"Sở thích: What does he/she like? → He/She likes + V-ing / noun",ex:["What does she like?","She likes playing games."],note:"like (v) = thích · like (giới từ, trong \"be like\" / \"look like\") = như thế nào, giống như."},
   {rule:"Thứ tự tả tóc: dài/ngắn → thẳng/xoăn → màu + hair",ex:["She has long curly brown hair.","He has short straight black hair."],note:"hair là danh từ không đếm được: She has long hair (KHÔNG nói a long hair / long hairs)."}
 ]},
 {type:"images",c:"peach",title:"Listening · Describing people",audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/listen_describe.mp3"},images:[{src:"listen_people.jpg",alt:"Bốn cặp tranh: chọn người được mô tả"}],note:"Điền từ: girlfriend, dark, Tell, Bob, curly, average, new, pretty, 170, glasses, remember, cousin, blond, actress."},
 {type:"phrases",c:"lemon",title:"Mở rộng · Mẫu câu hữu ích",phrases:PHRASES},
 {type:"table",c:"mint",title:"Mở rộng · Tả người một cách lịch sự",table:{head:["Nói thẳng 🚫","Lịch sự hơn ✅","Ví dụ"],rows:POLITE}}
];

const LISTEN_AUDIO = [{label:"Lost children (5 conversations)",src:"audio/lost_children.mp3"}];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng qua hình ảnh",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture and choose the correct word.",dvi:"Nhìn hình và chọn từ đúng.",items:[
   {t:"mcq",id:"1b1",img:"Muscular",q:"He goes to the gym every day. He's very ___.",o:["skinny","muscular","chubby","lazy"],a:1,e:"muscular = vạm vỡ, nhiều cơ bắp."},
   {t:"mcq",id:"1b2",img:"Curly",q:"She has long ___ hair.",o:["straight","curly","round","oval"],a:1,e:"curly hair = tóc xoăn."},
   {t:"mcq",id:"1b3",img:"Round",q:"She has a ___ face.",o:["round","high-bridged","curly","slim"],a:0,e:"a round face = khuôn mặt tròn."},
   {t:"mcq",id:"1b4",img:"Lazy",q:"He's sleeping on the sofa again. He's so ___!",o:["careful","hard-working","lazy","polite"],a:2,e:"lazy = lười biếng."},
   {t:"mcq",id:"1b5",img:"Helpful",q:"The boy is helping his friend. He's very ___.",o:["helpful","ugly","skinny","lazy"],a:0,e:"helpful = hay giúp đỡ người khác."},
   {t:"mcq",id:"1b6",img:"Chubby",q:"How would you describe her body shape?",o:["skinny","muscular","chubby","straight"],a:2,e:"chubby = mũm mĩm (lịch sự hơn fat)."},
   {t:"mcq",id:"1b7",img:"Straight",q:"She has long ___ hair.",o:["curly","straight","sparkling","round"],a:1,e:"straight hair = tóc thẳng."},
   {t:"mcq",id:"1b8",img:"Friendly",q:"They're chatting and smiling. They're very ___.",o:["friendly","lazy","careful","skinny"],a:0,e:"friendly = thân thiện."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với từ",d:"Tap a picture on the left, then tap the correct word on the right.",dvi:"Bấm một hình ở cột trái, rồi bấm từ đúng ở cột phải.",items:[
   {t:"match",id:"1c",pairs:["Slim","Sparkling","High-bridged","Kind","Smart","Polite"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"chubby",img:"Chubby"},
   {t:"scramble",id:"1d2",word:"curly",img:"Curly"},
   {t:"scramble",id:"1d3",word:"smart",img:"Smart"},
   {t:"scramble",id:"1d4",word:"polite",img:"Polite"},
   {t:"scramble",id:"1d5",word:"honest",img:"Honest"},
   {t:"scramble",id:"1d6",word:"funny",img:"Funny"}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"muscular",q:"",ans:["muscular"],e:"muscular = vạm vỡ."},
   {t:"type",id:"1e2",say:"friendly",q:"",ans:["friendly"],e:"friendly = thân thiện."},
   {t:"type",id:"1e3",say:"attractive",q:"",ans:["attractive"],e:"attractive = hấp dẫn, ưa nhìn."},
   {t:"type",id:"1e4",say:"hard-working",q:"",ans:["hard-working","hardworking","hard working"],e:"hard-working = chăm chỉ."},
   {t:"type",id:"1e5",say:"careful",q:"",ans:["careful"],e:"careful = cẩn thận (một chữ l ở cuối)."},
   {t:"type",id:"1e6",say:"straight",q:"",ans:["straight"],e:"straight = thẳng. Chú ý: gh không đọc."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"What does your brother look like?",q:"“What does your brother look like?”",o:["Anh trai bạn trông như thế nào?","Anh trai bạn thích gì?","Anh trai bạn là người như thế nào?"],a:0,e:"look like = trông như thế nào (ngoại hình)."},
   {t:"mcq",id:"1f2",say:"What is your mother like?",q:"“What is your mother like?”",o:["Mẹ bạn trông như thế nào?","Mẹ bạn là người như thế nào?","Mẹ bạn thích gì?"],a:1,e:"What is … like? = hỏi về tính cách."},
   {t:"mcq",id:"1f3",say:"She has long curly hair.",q:"“She has long curly hair.”",o:["Cô ấy có mái tóc thẳng và ngắn.","Cô ấy thích tóc xoăn dài.","Cô ấy có mái tóc xoăn dài."],a:2,e:"long curly hair = tóc xoăn dài."},
   {t:"type",id:"1f4",q:"Anh ấy cao và vạm vỡ.",ans:alt("{He is|He's} tall and muscular"),e:"He is tall and muscular."},
   {t:"type",id:"1f5",q:"Cô ấy có mái tóc đen dài.",ans:alt("{She has|She has got|She's got} long black hair"),e:"She has long black hair. (dài trước, màu sau)"},
   {t:"type",id:"1f6",q:"Bố tôi rất chăm chỉ và trung thực.",ans:alt("My {father|dad} is very {hard-working|hardworking|hard working} and honest"),e:"My father is very hard-working and honest."},
   {t:"type",id:"1f7",q:"Cô giáo của bạn là người như thế nào?",ans:alt("{What is|What's} your teacher like"),e:"Hỏi tính cách: What is your teacher like?"},
   {t:"mcq",id:"1f8",say:"He is too lazy to take out the rubbish every day.",q:"“He is too lazy to take out the rubbish every day.”",o:["Anh ấy lười đến mức không chịu đi đổ rác mỗi ngày.","Ngày nào anh ấy cũng chăm chỉ đi đổ rác.","Anh ấy đang đi đổ rác."],a:0,e:"too lazy to + V = lười đến mức không chịu làm gì. take out the rubbish (Bài 18) = đi đổ rác."},
   {t:"mcq",id:"1f9",say:"My mum is very hard-working. She's cooking dinner now.",q:"“My mum is very hard-working. She's cooking dinner now.”",o:["Mẹ tôi thích nấu ăn lắm.","Mẹ tôi rất chăm chỉ. Bây giờ mẹ đang nấu bữa tối.","Mẹ tôi hơi lười, không nấu bữa tối."],a:1,e:"hard-working = chăm chỉ. is cooking (Bài 18) = đang nấu."},
   {t:"type",id:"1f10",q:"Cô gái tóc xoăn đang mặc một chiếc váy màu đỏ.",ans:alt("{The|A} {girl with curly hair|girl with the curly hair|curly-haired girl|curly haired girl} {is|'s} wearing a red {dress|skirt}"),e:"The girl with curly hair is wearing a red dress. (wear + quần áo – Bài 19)"},
   {t:"type",id:"1f11",q:"Bố tôi rất tốt bụng. Bố đang rửa bát.",ans:alt("My {father|dad} is very kind. {He is|He's} {washing|doing} the dishes{| now| right now}","My {father|dad} is very kind and {he is|he's} {washing|doing} the dishes{| now| right now}"),e:"My father is very kind. He's washing the dishes. (wash the dishes – Bài 18)"},
   {t:"type",id:"1f12",q:"Cô ấy cao và mảnh mai, nên chiếc váy này rất hợp với cô ấy.",ans:alt("{She is|She's} tall and slim{,|} so this dress {really |}{suits her|looks {good|great|nice|beautiful} on her}","{She is|She's} tall and slim{,|} so this skirt {really |}{suits her|looks {good|great|nice|beautiful} on her}"),e:"She's tall and slim, so this dress really suits her. (suit = hợp – Bài 19)"}
  ]},
  {sub:"1G · Pronunciation: “the”",subvi:"Phát âm “the”: /ðə/ hay /ðiː/?",d:"Choose how to say “the” in each phrase. Tap 🔊 to check.",dvi:"Chọn cách đọc “the” trong mỗi cụm. Bấm 🔊 để nghe.",items:[
   {t:"mcq",id:"1g1",say:"the apple",q:"the apple",o:["/ðə/","/ðiː/"],a:1,compact:true,e:"apple bắt đầu bằng nguyên âm → /ðiː/."},
   {t:"mcq",id:"1g2",say:"the teacher",q:"the teacher",o:["/ðə/","/ðiː/"],a:0,compact:true,e:"teacher bắt đầu bằng phụ âm → /ðə/."},
   {t:"mcq",id:"1g3",say:"the engineer",q:"the engineer",o:["/ðə/","/ðiː/"],a:1,compact:true,e:"engineer bắt đầu bằng nguyên âm → /ðiː/."},
   {t:"mcq",id:"1g4",say:"the uniform",q:"the uniform",o:["/ðə/","/ðiː/"],a:0,compact:true,e:"uniform đọc là /ˈjuː.../ (âm /j/ là phụ âm) → /ðə/."},
   {t:"mcq",id:"1g5",q:"Which word starts with /θ/ (no voice)?",qvi:"Từ nào bắt đầu bằng âm /θ/ (không rung)?",o:["this","three","mother"],a:1,e:"three /θriː/. this /ðɪs/ là âm /ð/ (rung)."}
  ]}
 ]},

 {id:"p2",c:"lav",n:"2",t:"Grammar and Structures",tvi:"Hỏi và tả ngoại hình, tính cách",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"What does he/she look like?",vi:"Hỏi NGOẠI HÌNH",ex:"What does your sister look like?"},
   {en:"He/She is + adjective",vi:"tall, short, slim, chubby, attractive…",ex:"She is tall and slim."},
   {en:"He/She has + (adjective) + noun",vi:"tả tóc, mắt, mặt, mũi…",ex:"He has short black hair and a round face."},
   {en:"What is he/she like?",vi:"Hỏi TÍNH CÁCH",ex:"What is your boss like? – She's kind and helpful."},
   {en:"What does he/she like? → likes + V-ing",vi:"Hỏi SỞ THÍCH (đừng nhầm với câu trên!)",ex:"What does he like? – He likes playing football."},
   {en:"Hair: length → style → colour + hair",vi:"Thứ tự: dài/ngắn → thẳng/xoăn → màu",ex:"She has long curly brown hair."},
   {en:"hair is uncountable",vi:"Không nói a hair / hairs khi tả mái tóc",ex:"He has short hair. (NOT a short hair)"}
  ],items:[
   {t:"mcq",id:"2a",img:"Woman_black_hair",q:"What does she look like?",o:["She has long black hair.","She has short curly hair.","She has blonde hair."],a:0,e:"long black hair = tóc đen dài."},
   {t:"mcq",id:"2b",img:"Woman_curly",q:"She has long ___ hair.",o:["straight","curly","skinny"],a:1,e:"Tóc gợn sóng, xoăn → curly."},
   {t:"mcq",id:"2c",img:"Man_short_hair",q:"He ___ short brown hair.",o:["is","has","have"],a:1,e:"Tả tóc dùng has: He has short brown hair."},
   {t:"mcq",id:"2d",img:"Girl_blonde",q:"What colour is her hair?",o:["It's blonde.","It's dark brown.","It's black."],a:0,e:"blonde (blond) = vàng hoe."},
   {t:"mcq",id:"2e",q:"She ___ tall and slim.",o:["is","has","have"],a:0,e:"is + tính từ: She is tall and slim."},
   {t:"mcq",id:"2f",q:"A: What ___ your brother like?  B: He's funny and kind.",o:["does","is","do"],a:1,e:"Hỏi tính cách: What is your brother like?"},
   {t:"mcq",id:"2g",q:"A: What does your sister look like?  B: ___",o:["She likes reading.","She's tall and she has long hair.","She's very kind."],a:1,e:"look like → trả lời về ngoại hình."},
   {t:"mcq",id:"2h",q:"A: What does your sister like?  B: ___",o:["She's friendly.","She has curly hair.","She likes playing games."],a:2,e:"What does she like? = Cô ấy thích gì? → likes + V-ing."},
   {t:"mcq",id:"2i",q:"A: What is your English teacher like?  B: ___",o:["She's helpful and polite.","She wears glasses.","She likes music."],a:0,e:"be like → tính cách: helpful, polite."},
   {t:"mcq",id:"2j",q:"He has ___ hair.",o:["brown short","short brown","brown and short is"],a:1,e:"Dài/ngắn trước, màu sau: short brown hair."},
   {t:"mcq",id:"2k",q:"My mother has long ___.",o:["hair","hairs","a hair"],a:0,e:"hair không đếm được khi nói về cả mái tóc."},
   {t:"mcq",id:"2l",q:"What ___ your parents look like?",o:["does","do","are"],a:1,e:"your parents (số nhiều) → do."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Lost Children",tvi:"Nghe: Những em bé đi lạc",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Number the pictures",subvi:"Nghe và đánh số tranh",d:"Listen to five conversations in a department store. Which child is being described? Choose the correct picture for each conversation.",dvi:"Nghe 5 đoạn hội thoại trong một trung tâm mua sắm. Em bé nào đang được mô tả? Chọn tranh đúng cho từng đoạn.",audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,images:[{src:"lost_children.jpg",alt:"Năm em bé: tranh A, B, C, D, E"}],items:[
   {t:"mcq",id:"3a1",q:"Conversation 1",o:["Picture A","Picture B","Picture C","Picture D","Picture E"],a:3,compact:true,e:"Bé trai 7 tuổi, tóc nâu nhạt, lạc khi mẹ đang tìm quần (pants) cho bố → tranh D."},
   {t:"mcq",id:"3a2",q:"Conversation 2",o:["Picture A","Picture B","Picture C","Picture D","Picture E"],a:2,compact:true,e:"Bé gái 5 tuổi, tóc nâu rất xoăn, ở khu đồ chơi (toy section) → tranh C."},
   {t:"mcq",id:"3a3",q:"Conversation 3",o:["Picture A","Picture B","Picture C","Picture D","Picture E"],a:4,compact:true,e:"Bé trai 10 tuổi, tóc vàng khá dài, gần khu thiết bị video → tranh E."},
   {t:"mcq",id:"3a4",q:"Conversation 4",o:["Picture A","Picture B","Picture C","Picture D","Picture E"],a:0,compact:true,e:"Bé trai 8 tuổi, tóc nâu sẫm, lạc khi bố đang xem lò vi sóng (microwaves) → tranh A."},
   {t:"mcq",id:"3a5",q:"Conversation 5",o:["Picture A","Picture B","Picture C","Picture D","Picture E"],a:1,compact:true,e:"Bé gái khoảng 13 tuổi, tóc vàng ngắn, ở khu giày (shoe department) → tranh B."}
  ]},
  {sub:"3B · Listen again: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,items:[
   {t:"mcq",id:"3b1",q:"Conversation 1: How old is the little boy?",o:["7","11","17"],a:0,e:"He's seven."},
   {t:"mcq",id:"3b2",q:"Conversation 2: What is the girl's hair like?",o:["blond and straight","brown and very curly","short and dark"],a:1,e:"Brown. And it's very curly."},
   {t:"mcq",id:"3b3",q:"Conversation 3: Where did the father last see his son?",o:["in the toy section","in the shoe department","near the video equipment"],a:2,e:"Over by the video equipment."},
   {t:"mcq",id:"3b4",q:"Conversation 3: What does the father think about his son's hair?",o:["It's too long.","It's too short.","It's a nice colour."],a:0,e:"Blond, and pretty long. Too long!"},
   {t:"mcq",id:"3b5",q:"Conversation 5: Who finds the girl first?",o:["her mother","the shop assistant","her brother"],a:1,e:"Nhân viên đã thấy cô bé: She's looking for you—over there, in the shoe department."}
  ]},
  {sub:"3C · Dictation: fill in the missing words",subvi:"Nghe chép chính tả: điền từ còn thiếu",d:"Listen again and write ONE missing word in each gap.",dvi:"Nghe lại và điền MỘT từ còn thiếu vào mỗi chỗ trống.",audioTitle:"🎧 Listen:",audio:LISTEN_AUDIO,items:[
   {t:"type",id:"3c1",q:"1. A: It's my little boy! We were looking for some ____ for my husband.",ans:["pants","trousers"],e:"…looking for some pants for my husband. (pants = quần dài, Anh-Mỹ)"},
   {t:"type",id:"3c2",q:"1. B: I see. And what ____ is his hair?",ans:["color","colour"],e:"And what color is his hair?"},
   {t:"type",id:"3c3",q:"1. A: It's ____ brown.",ans:["light"],e:"It's light brown. (light brown = nâu nhạt)"},
   {t:"type",id:"3c4",q:"2. A: My little girl was here a minute ____, and now I can't find her.",ans:["ago"],e:"…was here a minute ago…"},
   {t:"type",id:"3c5",q:"2. B: She's probably in the toy section. Can you ____ her?",ans:["describe"],e:"Can you describe her? (describe = miêu tả)"},
   {t:"type",id:"3c6",q:"2. A: Brown. And it's very ____.",ans:["curly"],e:"Brown. And it's very curly."},
   {t:"type",id:"3c7",q:"3. A: He's ten. He's always getting ____.",ans:["lost"],e:"He's always getting lost. (get lost = bị lạc)"},
   {t:"type",id:"3c8",q:"3. B: Where did you ____ see him?",ans:["last"],e:"Where did you last see him?"},
   {t:"type",id:"3c9",q:"3. A: Blond, and pretty ____. Too long!",ans:["long"],e:"Blond, and pretty long. (pretty long = khá dài)"},
   {t:"type",id:"3c10",q:"4. A: We were looking at some ____ and he was bored and…",ans:["microwaves","microwave"],e:"…looking at some microwaves… (lò vi sóng)"},
   {t:"type",id:"3c11",q:"4. A: Yes. He's eight. Really ____.",ans:["cute"],e:"Really cute. (cute = dễ thương)"},
   {t:"type",id:"3c12",q:"4. A: Dark ____.",ans:["brown"],e:"Dark brown. (nâu sẫm)"},
   {t:"type",id:"3c13",q:"5. B: Is she around 13, about ____ height, with short blond hair?",ans:["average"],e:"…about average height… (cao trung bình)"},
   {t:"type",id:"3c14",q:"5. B: She's looking for you—over there, in the ____ department.",ans:["shoe","shoes"],e:"…in the shoe department."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: My Family",tvi:"Đọc hiểu: Gia đình tôi",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read and answer",subvi:"Đọc và trả lời câu hỏi",d:"Hi, I'm Mai. There are four people in my family. My dad is 52. He's tall and a bit chubby, and he has short black hair and glasses. He's very funny – he always tells jokes at dinner. My mum is short and slim. She has long straight hair and sparkling brown eyes. She's kind and hard-working: she gets up at five every morning. My brother, Nam, is 19. He goes to the gym every day, so he's very muscular. He has curly hair, and he's a bit lazy at home! And me? I have a round face and short hair. My friends say I'm friendly and helpful.",dvi:"Đọc đoạn văn của Mai rồi trả lời các câu hỏi bên dưới.",items:[
   {t:"mcq",id:"4a",q:"Who wears glasses?",o:["Mai's dad","Mai's mum","Nam"],a:0,e:"…he has short black hair and glasses."},
   {t:"mcq",id:"4b",q:"What does Mai's mum look like?",o:["She's tall and chubby.","She's short and slim, with long straight hair.","She has short curly hair."],a:1,e:"My mum is short and slim. She has long straight hair…"},
   {t:"mcq",id:"4c",q:"What is Mai's dad like?",o:["He's funny.","He's lazy.","He's shy."],a:0,e:"He's very funny – he always tells jokes."},
   {t:"mcq",id:"4d",q:"Why is Nam muscular?",o:["He plays football.","He goes to the gym every day.","He works on a farm."],a:1,e:"He goes to the gym every day, so he's very muscular."},
   {t:"mcq",id:"4e",q:"Mai's mum is lazy.",qvi:"Đúng hay sai?",o:["True","False"],a:1,compact:true,e:"Sai: She's kind and hard-working."},
   {t:"mcq",id:"4f",q:"Nam always helps at home.",qvi:"Đúng hay sai?",o:["True","False"],a:1,compact:true,e:"Sai: he's a bit lazy at home!"},
   {t:"mcq",id:"4g",q:"What does Mai look like?",o:["She has an oval face and long hair.","She has a round face and short hair.","She's tall and muscular."],a:1,e:"I have a round face and short hair."}
  ]}
 ]},

 {id:"p5",c:"lemon",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["does","look like?","What","your sister"],ans:"What does your sister look like?",e:"What does + S + look like?"},
   {t:"order",id:"5b",w:["curly","She","hair.","has","long"],ans:"She has long curly hair.",e:"has + long + curly + hair."},
   {t:"order",id:"5c",w:["is","a bit chubby.","My father","and","tall"],ans:"My father is tall and a bit chubby.",e:"S + is + adj + and + adj."},
   {t:"order",id:"5d",w:["like?","your best friend","What","is"],ans:"What is your best friend like?",e:"Hỏi tính cách: What is + S + like?"},
   {t:"order",id:"5e",w:["friendly","He's","and","very","funny."],ans:"He's very friendly and funny.",e:"He's very + adj + and + adj."},
   {t:"order",id:"5f",w:["likes","She","with her friends.","playing games"],ans:"She likes playing games with her friends.",e:"likes + V-ing."}
  ]}
 ]},

 {id:"p6",c:"pink",n:"6",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"A new colleague",subvi:"Đồng nghiệp mới",d:"Linh is telling Nam about a new colleague. Write one word in each gap. Tap 💡 for a hint.",dvi:"Linh đang kể cho Nam về một đồng nghiệp mới. Điền một từ vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Nam: There's a new girl in your team, right? What does she ____ like?",ans:["look"],hint:"hỏi ngoại hình: What does she ___ like?",e:"What does she look like?"},
   {t:"type",id:"6b",q:"Linh: She's tall and ____. She does yoga every morning.",ans:["slim","thin","fit"],hint:"mảnh mai",e:"tall and slim."},
   {t:"type",id:"6c",q:"Nam: What colour ____ her hair?",ans:["is"],hint:"hair (không đếm được) → is / are?",e:"What colour is her hair?"},
   {t:"type",id:"6d",q:"Linh: It's blonde and very ____. Like a lion!",ans:["curly"],hint:"xoăn",e:"very curly."},
   {t:"type",id:"6e",q:"Nam: Ha ha! And what is she ____?",ans:["like"],hint:"hỏi tính cách: What is she ___?",e:"What is she like?"},
   {t:"type",id:"6f",q:"Linh: She's really nice. She's friendly and ____. She always helps me with my work.",ans:["helpful","kind"],hint:"hay giúp đỡ",e:"helpful = hay giúp đỡ."},
   {t:"type",id:"6g",q:"Nam: Is she ____? I like people who make me laugh.",ans:["funny"],hint:"hài hước",e:"funny = hài hước."},
   {t:"type",id:"6h",q:"Linh: Yes, very! And she ____ beautiful blue eyes.",ans:["has"],hint:"tả mắt: is hay has?",e:"She has beautiful blue eyes."}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"7B · Describing people politely",subvi:"Tả người một cách lịch sự",d:"Native speakers often avoid direct words like “fat” or “ugly”. Use softer words instead.",dvi:"Người bản xứ thường tránh những từ nói thẳng như “fat”, “ugly”. Hãy dùng cách nói nhẹ nhàng hơn.",table:{head:["Nói thẳng 🚫","Lịch sự hơn ✅","Ví dụ"],rows:POLITE}},
  {sub:"7C · Listening for ages and heights",subvi:"Nghe tuổi và chiều cao",d:"Tap 🔊 and choose what you hear.",dvi:"Bấm 🔊 và chọn thông tin bạn nghe được.",noPrompt:true,items:[
   {t:"mcq",id:"7c1",say:"My boyfriend is seventeen.",q:"",o:["7","17","70"],a:1,compact:true,e:"seventeen (17) – nhấn âm sau. seventy (70) – nhấn âm đầu."},
   {t:"mcq",id:"7c2",say:"She's about one hundred and seventy centimetres tall.",q:"",o:["117 cm","170 cm","107 cm"],a:1,compact:true,e:"one hundred and seventy = 170."},
   {t:"mcq",id:"7c3",say:"My grandfather is eighty.",q:"",o:["18","80","88"],a:1,compact:true,e:"eighty (80) – nhấn âm đầu: EIGH-ty."},
   {t:"mcq",id:"7c4",say:"He's in his thirties.",q:"",o:["13 tuổi","30–39 tuổi","3 tuổi"],a:1,compact:true,e:"in his thirties = khoảng 30 đến 39 tuổi."},
   {t:"mcq",id:"7c5",say:"I'm one metre sixty.",q:"",o:["1m06","1m16","1m60"],a:2,compact:true,e:"one metre sixty = 1m60."}
  ]},
  {sub:"7D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"You lost your little son in a shopping mall. You tell the security guard.",qvi:"Bạn lạc con trai nhỏ trong trung tâm thương mại. Bạn nói với bảo vệ.",o:["My son is lose.","I've lost my little boy. He's six and he has short black hair.","Where is boy?"],a:1,e:"I've lost my little boy + tả tuổi và ngoại hình."},
   {t:"mcq",id:"7d2",q:"A friend asks about your new boss. He's kind but very strict.",qvi:"Bạn hỏi về sếp mới. Sếp tốt bụng nhưng rất nghiêm.",o:["He looks like kind.","He's kind, but he's very strict.","He likes kind."],a:1,e:"Tả tính cách: He's kind, but he's very strict. (strict = nghiêm khắc)"},
   {t:"mcq",id:"7d3",q:"Your friend has a new haircut. You like it.",qvi:"Bạn của bạn mới cắt tóc. Bạn thấy đẹp.",o:["Your hair is change.","I love your new haircut! It really suits you.","You have new hairs."],a:1,e:"It suits you = hợp với bạn."},
   {t:"mcq",id:"7d4",q:"Someone asks: “Is your brother fat?” You want to be polite.",qvi:"Ai đó hỏi anh trai bạn có béo không. Bạn muốn trả lời lịch sự.",o:["Yes, he's very fat.","Yes, he's a fat man.","He's a bit overweight, but he's very fit."],a:2,e:"a bit overweight lịch sự hơn fat."},
   {t:"mcq",id:"7d5",q:"You're meeting a stranger at the airport. Tell them how to find you.",qvi:"Bạn đón một người lạ ở sân bay. Hãy nói để họ nhận ra bạn.",o:["I'm medium height, with short hair. I'm wearing a red jacket.","I am a person.","Find me, please."],a:0,e:"Tả chiều cao, tóc và trang phục để người khác dễ nhận ra."}
  ]}
 ]},

 {id:"p8",c:"lav",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"She has a long black hair.",bad:2,fix:"She has long black hair.",e:"hair (cả mái tóc) không đếm được → bỏ a."},
   {t:"err",id:"8a2",s:"What is she look like?",bad:1,fix:"What does she look like?",e:"look là động từ → dùng does: What does she look like?"},
   {t:"err",id:"8a3",s:"He is short brown hair.",bad:1,fix:"He has short brown hair.",e:"Tả tóc dùng has, không dùng is."},
   {t:"err",id:"8a4",s:"My boss is very hard-work.",bad:4,fix:"My boss is very hard-working.",e:"Tính từ: hard-working."},
   {t:"err",id:"8a5",s:"He likes play football.",bad:2,fix:"He likes playing football.",e:"like + V-ing: likes playing."},
   {t:"err",id:"8a6",s:"My teacher is very friend.",bad:4,fix:"My teacher is very friendly.",e:"friend (danh từ) → friendly (tính từ)."}
  ]},
  {sub:"8B · look like, be like or like?",subvi:"Phân biệt look like, be like và like",d:"look like = appearance · be like = personality · like + V-ing = hobbies",dvi:"look like = ngoại hình · be like = tính cách · like + V-ing = sở thích",items:[
   {t:"mcq",id:"8b1",q:"A: What does your new boss ___?  B: He's tall with grey hair.",o:["like","look like","is like"],a:1,e:"Trả lời về ngoại hình → look like."},
   {t:"mcq",id:"8b2",q:"A: What ___ your new boss like?  B: He's strict but fair.",o:["does","is","do"],a:1,e:"Trả lời về tính cách → What is … like?"},
   {t:"mcq",id:"8b3",q:"A: What does your son ___?  B: He likes football and video games.",o:["like","look like","be like"],a:0,e:"Trả lời về sở thích → What does he like?"},
   {t:"mcq",id:"8b4",q:"She looks ___ her mother. They both have curly red hair.",o:["as","like","same"],a:1,e:"look like somebody = trông giống ai."},
   {t:"mcq",id:"8b5",q:"A: What are your parents like?  B: ___",o:["They're very kind and helpful.","They like cooking.","They live in Hanoi."],a:0,e:"be like → tính cách."},
   {t:"mcq",id:"8b6",q:"A: ___  B: She's about 25, slim, with long black hair.",o:["What is she like?","What does she look like?","What does she like?"],a:1,e:"Câu trả lời tả ngoại hình → What does she look like?"}
  ]},
  {sub:"8C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"I'm meeting your sister tomorrow. What does she look like?",q:"Your answer:",o:["She's nice.","She's quite tall, with short curly hair. You can't miss her!","She likes coffee."],a:1,e:"Tả ngoại hình để bạn nhận ra. You can't miss her = chắc chắn bạn sẽ nhận ra."},
   {t:"mcq",id:"8c2",who:"Colleague",line:"What's the new manager like?",q:"Your answer:",o:["He's really friendly and easy to talk to.","He's 40.","He has a car."],a:0,e:"easy to talk to = dễ nói chuyện."},
   {t:"mcq",id:"8c3",who:"Friend",line:"You look great! Have you lost weight?",q:"Your answer:",o:["Yes, I lose.","Aw, thanks! I've been going to the gym.","No, I am fat."],a:1,e:"Cảm ơn lời khen + giải thích ngắn."},
   {t:"mcq",id:"8c4",who:"Security guard",line:"Can you describe your daughter, ma'am?",q:"Your answer:",o:["She's five. She has long black hair and she's wearing a pink dress.","She is daughter.","She likes toys."],a:0,e:"Tuổi + tóc + quần áo đang mặc."},
   {t:"mcq",id:"8c5",who:"Friend",line:"Is your brother like you?",q:"Your answer:",o:["Yes, he likes me.","Not really. I'm quiet, but he's very funny and talkative.","He looks."],a:1,e:"Is he like you? = Anh ấy có giống bạn (tính cách) không?"}
  ]},
  {sub:"8D · Writing",subvi:"Viết đoạn văn",d:"Write 50–80 words: Describe an important person to you (a family member, your best friend, a teacher…). What does he/she look like? What is he/she like? Why is he/she important to you? Your teacher will mark this part.",dvi:"Viết 50–80 từ: Tả một người quan trọng với bạn (người thân, bạn thân, thầy cô…). Người đó trông thế nào? Tính cách ra sao? Vì sao người đó quan trọng với bạn? Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Say his/her name and age · Nói tên và tuổi","Describe appearance with is and has (at least 3 words) · Tả ngoại hình với is và has (ít nhất 3 từ)","Describe personality (at least 3 words) · Tả tính cách (ít nhất 3 từ)","Hair order: long curly black hair · Đúng thứ tự khi tả tóc","Say why you like him/her (because…) · Nói lý do bạn quý người đó"],model:"The most important person to me is my mum. Her name is Lan, and she is 50 years old. She is short and slim. She has long straight black hair and sparkling brown eyes. My mum is very kind and hard-working. She gets up early every day to cook for our family. She is also funny, so we always laugh together. I love her because she is always helpful and she listens to me."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"Speak out loud",subvi:"Nói thành tiếng",d:"Read the situation and say your answer out loud. Tap ⏺ Record to record yourself, listen again, then tap “See examples”. Your teacher will listen to your recordings.",dvi:"Đọc tình huống, nói câu trả lời thành tiếng. Bấm ⏺ Record để thu giọng, nghe lại, rồi bấm \"See examples\" để xem câu mẫu. Giáo viên sẽ nghe bài ghi âm của bạn.",items:[
   {t:"speak",id:"9a",q:"Describe yourself: What do you look like? What are you like?",qvi:"Tả bản thân: ngoại hình và tính cách của bạn.",model:["I'm medium height and a bit slim. I have short straight black hair and a round face. I'm friendly and hard-working, but sometimes I'm a bit lazy at the weekend!","I'm not very tall. I have long black hair and brown eyes. People say I'm kind and funny."]},
   {t:"speak",id:"9b",q:"A friend asks: “What does your mother look like? What is she like?”",qvi:"Bạn bè hỏi mẹ bạn trông thế nào và tính cách ra sao.",model:["My mother is short and slim. She has short curly hair. She's very kind and hard-working.","She's about 55. She has long straight hair and she wears glasses. She's honest and really helpful."]},
   {t:"speak",id:"9c",q:"You've lost your child in a shopping mall. Describe him/her to the security guard.",qvi:"Bạn bị lạc con trong trung tâm thương mại. Hãy tả bé cho bảo vệ.",model:["Excuse me, I've lost my little girl! She's five. She has long black hair and she's wearing a yellow dress.","Please help me. My son is seven. He's quite small, with short straight hair. We were in the toy section."]},
   {t:"speak",id:"9d",q:"A colleague asks about your boss: “What's he/she like?”",qvi:"Đồng nghiệp hỏi sếp của bạn là người thế nào.",model:["She's really smart and hard-working. She's strict, but she's also very helpful.","He's friendly and polite. He's easy to talk to, and he's funny in meetings."]},
   {t:"speak",id:"9e",q:"Describe a famous person without saying his/her name. Then say the name.",qvi:"Tả một người nổi tiếng mà không nói tên, sau đó nói tên người đó.",model:["He's a singer. He's tall and slim, with short black hair. He's very attractive and he's really funny on TV. … Who is he?","She's an actress. She has long blonde hair and blue eyes. She's in her twenties. … Can you guess?"]},
   {t:"speak",id:"9f",q:"Talk about your best friend: name, appearance, personality and what he/she likes doing.",qvi:"Nói về bạn thân: tên, ngoại hình, tính cách và sở thích.",model:["My best friend's name is Lisa. She's 25. She's tall and slim and she has long black hair. She's friendly and funny. She likes playing badminton and watching films.","My best friend is Minh. He's muscular because he goes to the gym every day. He's honest and helpful. He likes playing games."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["16"] = { id:"16", title:"Lesson 16: Appearance and Personality", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|slim": "lessons/16/tts/fc1323601b5f.m.mp3",
"0|she's tall and slim.": "lessons/16/tts/c2a08e8bc1fa.m.mp3",
"0|skinny": "lessons/16/tts/9e65aabf647e.m.mp3",
"0|he was very skinny when he was a teenager.": "lessons/16/tts/095bf98585d9.m.mp3",
"0|chubby": "lessons/16/tts/c2d848d1eaf8.m.mp3",
"0|the baby has chubby cheeks.": "lessons/16/tts/3480d47b14c3.m.mp3",
"0|muscular": "lessons/16/tts/86a322fc55f8.m.mp3",
"0|he goes to the gym every day, so he's very muscular.": "lessons/16/tts/c717db784e07.m.mp3",
"0|straight": "lessons/16/tts/e161b64363ad.m.mp3",
"0|she has long straight hair.": "lessons/16/tts/e61649fbed94.m.mp3",
"0|curly": "lessons/16/tts/73a2848e3d2a.m.mp3",
"0|my daughter has short curly hair.": "lessons/16/tts/7e16e2f4ae74.m.mp3",
"0|oval": "lessons/16/tts/9a29668d444e.m.mp3",
"0|she has an oval face and a lovely smile.": "lessons/16/tts/abe521899cfe.m.mp3",
"0|round": "lessons/16/tts/d82c3f44823e.m.mp3",
"0|he has a round face and big brown eyes.": "lessons/16/tts/a7154c807869.m.mp3",
"0|high-bridged": "lessons/16/tts/7f2962a938a2.m.mp3",
"0|she has a high-bridged nose.": "lessons/16/tts/6dc6d1945e62.m.mp3",
"0|sparkling": "lessons/16/tts/51b5e5c5dec6.m.mp3",
"0|she has sparkling brown eyes.": "lessons/16/tts/a7364c3e3d66.m.mp3",
"0|attractive": "lessons/16/tts/c77ec9bdf273.m.mp3",
"0|he's tall and very attractive.": "lessons/16/tts/ce7dff8d493a.m.mp3",
"0|ugly": "lessons/16/tts/981c93168ad7.m.mp3",
"0|that's an ugly old building.": "lessons/16/tts/f18ac9210904.m.mp3",
"0|friendly": "lessons/16/tts/f351340fa564.m.mp3",
"0|our new neighbours are very friendly.": "lessons/16/tts/7ae5a4bb126f.m.mp3",
"0|kind": "lessons/16/tts/8206464e1fae.m.mp3",
"0|my grandmother is a very kind woman.": "lessons/16/tts/b8c05e654710.m.mp3",
"0|funny": "lessons/16/tts/95adbfcd96d3.m.mp3",
"0|my dad is so funny. he always makes us laugh.": "lessons/16/tts/9039694a57ed.m.mp3",
"0|hard-working": "lessons/16/tts/2e9bf1323ac6.m.mp3",
"0|she's very hard-working. she often stays late at the office.": "lessons/16/tts/b31f22e0a81c.m.mp3",
"0|lazy": "lessons/16/tts/7bb670ccf9b2.m.mp3",
"0|my brother is a bit lazy. he never helps at home.": "lessons/16/tts/6c2e18074ffa.m.mp3",
"0|honest": "lessons/16/tts/fe222125eb75.m.mp3",
"0|he's an honest person. he never tells lies.": "lessons/16/tts/92c375ba2bc9.m.mp3",
"0|polite": "lessons/16/tts/fffc9e8ee30c.m.mp3",
"0|the children are very polite. they always say thank you.": "lessons/16/tts/e3032741b1a4.m.mp3",
"0|helpful": "lessons/16/tts/1f4bfff6d813.m.mp3",
"0|my colleague is really helpful.": "lessons/16/tts/e2f5d1e90a9c.m.mp3",
"0|smart": "lessons/16/tts/b597164836c0.m.mp3",
"0|she's very smart. she speaks three languages.": "lessons/16/tts/8d7f711d5881.m.mp3",
"0|careful": "lessons/16/tts/fa3d26ba29cd.m.mp3",
"0|be careful! the floor is wet.": "lessons/16/tts/679513496cd4.m.mp3",
"0|i think this book is good.": "lessons/16/tts/fd519b8c5393.m.mp3",
"0|that is the man with thin hair.": "lessons/16/tts/d615b38f992f.m.mp3",
"0|the old man is very kind.": "lessons/16/tts/0e107ba1eb68.m.mp3",
"0|thank you for the birthday gift.": "lessons/16/tts/2c3170ea730f.m.mp3",
"0|those three brothers are very friendly.": "lessons/16/tts/900c9be713f0.m.mp3",
"0|my mother and father are kind.": "lessons/16/tts/80cc2e92a4ae.m.mp3",
"0|what does she look like?": "lessons/16/tts/bfb0370d4a82.m.mp3",
"0|she is tall and she has long black hair.": "lessons/16/tts/12e74f85094c.m.mp3",
"0|what is your brother like?": "lessons/16/tts/0faf55488cc3.m.mp3",
"0|he is friendly and kind.": "lessons/16/tts/ec6ef9c9fca8.m.mp3",
"0|what does she like?": "lessons/16/tts/c253e23ed416.m.mp3",
"0|she likes playing games.": "lessons/16/tts/ba1e79e7ab01.m.mp3",
"0|she has long curly brown hair.": "lessons/16/tts/6faad3587d54.m.mp3",
"0|he has short straight black hair.": "lessons/16/tts/e4143c0cd855.m.mp3",
"0|what does he look like?": "lessons/16/tts/5becac322cd3.m.mp3",
"0|how tall is she?": "lessons/16/tts/90f5784aaec9.m.mp3",
"0|what colour is her hair?": "lessons/16/tts/af928f2a358d.m.mp3",
"0|he's medium height.": "lessons/16/tts/56203f329393.m.mp3",
"0|she's in her twenties.": "lessons/16/tts/1e691988d7f5.m.mp3",
"0|he wears glasses.": "lessons/16/tts/7f06d4c3aeeb.m.mp3",
"0|she looks like her mother.": "lessons/16/tts/6d89c8372661.m.mp3",
"0|what's your boss like?": "lessons/16/tts/3e516108a14e.m.mp3",
"0|she's really easy to talk to.": "lessons/16/tts/11519399aff0.m.mp3",
"0|he's a bit shy at first.": "lessons/16/tts/4c643ee85a6a.m.mp3",
"0|you look great today!": "lessons/16/tts/044548fc40e2.m.mp3",
"0|i love your new haircut.": "lessons/16/tts/12b3c58fa51a.m.mp3",
"0|what does your brother look like?": "lessons/16/tts/5355ac98084d.m.mp3",
"0|what is your mother like?": "lessons/16/tts/8f3522ba3c8a.m.mp3",
"0|she has long curly hair.": "lessons/16/tts/dac38abd9a5d.m.mp3",
"0|he is too lazy to take out the rubbish every day.": "lessons/16/tts/29decb3b9d5c.m.mp3",
"0|my mum is very hard-working. she's cooking dinner now.": "lessons/16/tts/b6433a3c19a7.m.mp3",
"0|the apple": "lessons/16/tts/de51fc4f031b.m.mp3",
"0|the teacher": "lessons/16/tts/ba944844f606.m.mp3",
"0|the engineer": "lessons/16/tts/74740a7bdf33.m.mp3",
"0|the uniform": "lessons/16/tts/94fbf602593b.m.mp3",
"0|what does your sister look like?": "lessons/16/tts/dfd258542d7d.m.mp3",
"0|she is tall and slim.": "lessons/16/tts/2f6a41c9a114.m.mp3",
"0|he has short black hair and a round face.": "lessons/16/tts/55af1ef4d366.m.mp3",
"0|what is your boss like? – she's kind and helpful.": "lessons/16/tts/6bd2c326ce6b.m.mp3",
"0|what does he like? – he likes playing football.": "lessons/16/tts/d1ec4597ca8f.m.mp3",
"0|he has short hair. (not a short hair)": "lessons/16/tts/1701683b1812.m.mp3",
"0|my boyfriend is seventeen.": "lessons/16/tts/549775d0c0e6.m.mp3",
"0|she's about one hundred and seventy centimetres tall.": "lessons/16/tts/6eddd525d246.m.mp3",
"0|my grandfather is eighty.": "lessons/16/tts/285064ebacfd.m.mp3",
"0|he's in his thirties.": "lessons/16/tts/240ccf8e02dd.m.mp3",
"0|i'm one metre sixty.": "lessons/16/tts/2c59326237c5.m.mp3",
"0|she has long black hair.": "lessons/16/tts/2ad94c476baf.m.mp3",
"0|he has short brown hair.": "lessons/16/tts/110e8d858904.m.mp3",
"0|my boss is very hard-working.": "lessons/16/tts/3e7b8ba94648.m.mp3",
"0|he likes playing football.": "lessons/16/tts/33f0b4ed9002.m.mp3",
"0|my teacher is very friendly.": "lessons/16/tts/bdcfd1471bac.m.mp3",
"0|the most important person to me is my mum. her name is lan, and she is 50 years old. she is short and slim. she has long straight black hair and sparkling brown eyes. my mum is very kind and hard-working. she gets up early every day to cook for our family. she is also funny, so we always laugh together. i love her because she is always helpful and she listens to me.": "lessons/16/tts/a2d227df04d8.m.mp3",
"0|i'm medium height and a bit slim. i have short straight black hair and a round face. i'm friendly and hard-working, but sometimes i'm a bit lazy at the weekend!": "lessons/16/tts/157ffcde94f6.m.mp3",
"0|i'm not very tall. i have long black hair and brown eyes. people say i'm kind and funny.": "lessons/16/tts/3e71cab52303.m.mp3",
"0|my mother is short and slim. she has short curly hair. she's very kind and hard-working.": "lessons/16/tts/36f4d0fbe784.m.mp3",
"0|she's about 55. she has long straight hair and she wears glasses. she's honest and really helpful.": "lessons/16/tts/c40afb06ad6f.m.mp3",
"0|excuse me, i've lost my little girl! she's five. she has long black hair and she's wearing a yellow dress.": "lessons/16/tts/1d0d0b7812b0.m.mp3",
"0|please help me. my son is seven. he's quite small, with short straight hair. we were in the toy section.": "lessons/16/tts/395501030a17.m.mp3",
"0|she's really smart and hard-working. she's strict, but she's also very helpful.": "lessons/16/tts/388d5a4cb5a3.m.mp3",
"0|he's friendly and polite. he's easy to talk to, and he's funny in meetings.": "lessons/16/tts/9d99335d32f2.m.mp3",
"0|he's a singer. he's tall and slim, with short black hair. he's very attractive and he's really funny on tv. … who is he?": "lessons/16/tts/0a63179ee460.m.mp3",
"0|she's an actress. she has long blonde hair and blue eyes. she's in her twenties. … can you guess?": "lessons/16/tts/cb3ded38054c.m.mp3",
"0|my best friend's name is lisa. she's 25. she's tall and slim and she has long black hair. she's friendly and funny. she likes playing badminton and watching films.": "lessons/16/tts/9fc486716b36.m.mp3",
"0|my best friend is minh. he's muscular because he goes to the gym every day. he's honest and helpful. he likes playing games.": "lessons/16/tts/239e97bad640.m.mp3"
});
/* TTS-CLIPS-END */
