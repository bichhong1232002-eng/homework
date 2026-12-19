/* ====== DỮ LIỆU BÀI 29 · REVISION ======
   Slide: Speaking (vòng quay Wheel of Names), Describing pictures (2 tranh), Reading "My neighborhood" (5 câu hỏi),
   Grammar (14 câu trắc nghiệm A–D, giữ nguyên câu của cô; slide bỏ số 13).
   Bài tập về nhà: giữ nguyên bài của cô, thêm phần ôn (động từ, lỗi sai, từ nối, giới từ, từ vựng, dịch, nghe, nói, viết). */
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

/* Riêng bài 29: nút nhỏ gọn, đoạn đọc và bài viết nổi bật */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=29(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-29")) return;
  const st = document.createElement("style"); st.id = "theme-29";
  st.textContent = "p{white-space:pre-line}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}" +
    ".qimg{max-width:520px;width:100%;height:auto;object-fit:contain}" +
    /* Reading nổi bật */
    "#p2 .pbody>.sub:first-child{background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:16px 18px}" +
    "#p2 .pbody>.sub:first-child h3{text-align:center;font-size:28px;color:#a1174a;margin:4px 0 10px}" +
    "#p2 .pbody>.sub:first-child p{font-size:19px;line-height:1.9;font-weight:600;color:#3b1a2a}" +
    /* Writing nổi bật */
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:14px 16px}" +
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)) h3{font-size:24px;color:#a1174a}" +
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    "#p8 .pbody>.q:nth-last-child(2){border:3px solid #ff8fab;border-radius:18px;background:#fff8fb;box-shadow:0 6px 18px rgba(255,120,150,.25);padding:16px;margin-top:10px}" +
    "#p8 .pbody>.q:nth-last-child(2) .qtext{font-size:20px}#p8 .pbody>.q:nth-last-child(2) textarea{min-height:200px;font-size:17px}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [];

const PHRASES = [
 ["","In the picture, I can see two people in an art gallery.","Trong bức tranh, tôi thấy hai người trong một phòng tranh."],
 ["","The woman is standing on the right.","Người phụ nữ đang đứng bên phải."],
 ["","She is wearing a light blue dress.","Cô ấy đang mặc một chiếc váy xanh nhạt."],
 ["","I think they are friends or colleagues.","Tôi nghĩ họ là bạn bè hoặc đồng nghiệp."],
 ["","I think she is a painter because she is talking about the picture.","Tôi nghĩ cô ấy là họa sĩ vì cô ấy đang nói về bức tranh."],
 ["","They look relaxed and happy.","Trông họ thoải mái và vui vẻ."],
 ["","My neighborhood is quiet and safe.","Khu phố của tôi yên tĩnh và an toàn."],
 ["","I can walk to school in ten minutes.","Tôi có thể đi bộ đến trường trong mười phút."]
];

const LECTURE = [
 {type:"table",c:"pink",title:"Present and past · Hiện tại và quá khứ",table:{head:["When","Form","Example"],rows:[
   ["Habit, routine (thói quen)","V / V-s","We usually have dinner at 7 p.m."],
   ["Happening now / this evening (đang xảy ra)","am / is / are + V-ing","Tonight we are eating at a Japanese restaurant."],
   ["Finished action (đã xảy ra, đã xong)","V2 / didn't + V1","I saw a lovely jacket last weekend."],
   ["Questions","do / does / did + S + V1","How often does your friend go to the gym?"]
 ]},note:"prefer + V-ing: My husband prefers cooking at home to eating out."},
 {type:"table",c:"lemon",title:"Linking words · Từ nối",table:{head:["Word","Use","Example"],rows:[
   ["and","thêm thông tin","The park has a playground and a large field."],
   ["but","trái ngược","I wanted to go to the cinema, but I had to finish my homework."],
   ["so","kết quả","It was too expensive, so I didn't buy it."],
   ["because","lý do","I stayed at home because it was raining."],
   ["although","mặc dù","I didn't hang out although the weather was nice."]
 ]}},
 {type:"table",c:"sky",title:"Prepositions of place and adjectives · Giới từ",table:{head:["Word","Nghĩa","Example"],rows:[
   ["between … and …","ở giữa","The supermarket is between the bank and the post office."],
   ["opposite","đối diện","It is opposite the bus station."],
   ["next to","bên cạnh","The police station is next to the school."],
   ["near / far from","gần / xa","The hospital is far from my house."],
   ["scared of + V-ing","sợ làm gì","She is scared of sleeping alone."],
   ["interested in + V-ing","thích thú với","He isn't interested in going shopping."]
 ]}},
 {type:"table",c:"mint",title:"Weather and feelings · Thời tiết và cảm xúc",table:{head:["Word","Nghĩa","Example"],rows:[
   ["freezing","lạnh cóng","It's freezing in winter."],
   ["mild","ôn hòa, dễ chịu","The weather is mild in spring."],
   ["windy","có gió","It's very windy today."],
   ["stormy","có bão","It was a stormy night."],
   ["peaceful","yên bình","My neighborhood is peaceful and quiet."],
   ["safe","an toàn","There is no crime. It is very safe."]
 ]}},
 {type:"phrases",c:"peach",title:"Useful phrases · Describing pictures and my neighborhood",phrases:PHRASES}
];

/* Hội thoại nghe (Part 4) */
const DIALOG = [
 ["Anna","Hi, Ben! I heard you moved last month. How do you like your new neighborhood?"],
 ["Ben","I love it! It's very quiet, and the streets are clean."],
 ["Anna","Is it far from your office?"],
 ["Ben","Not really. I take the bus, and it takes twenty minutes."],
 ["Anna","Are there any shops nearby?"],
 ["Ben","Yes, there's a small supermarket next to my building, and a bakery opposite it."],
 ["Anna","What about a park?"],
 ["Ben","There's a big one behind the supermarket. I go jogging there every morning."],
 ["Anna","That sounds great! Is there a hospital near you?"],
 ["Ben","No, the nearest hospital is about fifteen minutes away by car."],
 ["Anna","And how are your neighbors?"],
 ["Ben","They're really friendly. Last Sunday, they invited me to a barbecue."],
 ["Anna","Wow! Did you have a good time?"],
 ["Ben","Yes, I did. I'm going to invite them to my place next month."],
 ["Anna","Maybe I can come too!"],
 ["Ben","Of course! You're welcome any time."]
];

const READING = "My neighborhood is very peaceful and quiet. It is a new neighborhood, and there are a lot of big houses and some apartment buildings. The streets are very clean, and there aren’t many cars. My school is near my house. I can walk there in 10 minutes.\n\n" +
 "There’s also a park, which has a small playground for children and a large field. I like to play baseball there with my friends after school. All of the houses have a small front yard but big back yards. Most of my neighbors have a swimming pool, and some even have a trampoline!\n\n" +
 "I like my neighborhood because it is very safe. There is no crime, and all of my neighbors take care of each other. The police station is next to the school, which is very nice. However, the hospital is quite far. It is in the city, and we have to drive 30 minutes to get there.\n\n" +
 "My friends live near me, and we often meet up to play or just talk. We love playing badminton in the street because there isn’t any traffic. I think I am lucky to live here!";

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Grammar Revision",tvi:"Ôn ngữ pháp",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder · Present simple and continuous",d:[
    {en:"Present simple: habits, routines (usually, often, every day)",vi:"thói quen, việc lặp lại",ex:"We usually have dinner at 7 p.m."},
    {en:"Present continuous: now, around now, plans (now, tonight, at the moment)",vi:"đang xảy ra",ex:"Tonight we are eating at a Japanese restaurant."},
    {en:"Questions: How often + does / do + S + V1?",vi:"hỏi về tần suất",ex:"How often does your best friend go to the gym?"}
  ]},
  {sub:"Quick reminder · Past simple",d:[
    {en:"Past simple: finished action → V2 / didn't + V1",vi:"việc đã xảy ra xong",ex:"I saw a lovely jacket, but I didn't buy it."},
    {en:"Past simple questions: What did you do …?",vi:"hỏi về quá khứ",ex:"What did you do last night?"}
  ]},
  {sub:"Quick reminder · Linking words and prepositions",d:[
    {en:"and + mệnh đề / từ (S + V…)",vi:"thêm thông tin",ex:"The park has a playground and a large field."},
    {en:"but + mệnh đề (S + V…)",vi:"nhưng (trái ngược)",ex:"I wanted to go out, but I was tired."},
    {en:"so + mệnh đề (S + V…)",vi:"nên (kết quả)",ex:"It was too expensive, so I didn't buy it."},
    {en:"because + mệnh đề (S + V…)",vi:"vì (lý do)",ex:"I didn't hang out because it was raining."},
    {en:"although + mệnh đề (S + V…)",vi:"mặc dù",ex:"Although it was cold, we went swimming."},
    {en:"prefer + V-ing (to + V-ing)",vi:"thích làm gì hơn",ex:"My husband prefers cooking at home to eating out."},
    {en:"scared of + V-ing / danh từ",vi:"sợ làm gì / sợ cái gì",ex:"She is scared of sleeping alone."},
    {en:"interested in + V-ing / danh từ",vi:"quan tâm, thích thú",ex:"He isn't interested in going shopping."},
    {en:"between … and … · opposite · next to · near · behind",vi:"giới từ chỉ vị trí",ex:"The supermarket is between the bank and the post office."},
    {en:"long black hair (không dùng a / an / the)",vi:"mô tả tóc, mắt: không có mạo từ",ex:"She has long black hair and beautiful brown eyes."}
  ]},
  {sub:"1A · Choose the best answer A, B, C or D",d:"Choose the best answer for each sentence.",noPrompt:false,items:[
   {t:"mcq",id:"1a1",q:"My husband prefers ______ at home to eating out because he enjoys cooking.",o:["eat","eating","eats","ate"],a:1,compact:true,e:"prefer + V-ing: prefers cooking / eating at home."},
   {t:"mcq",id:"1a2",q:"How often ______ your best friend go to the gym?",o:["do","does","is","did"],a:1,compact:true,e:"your best friend = he / she → does."},
   {t:"mcq",id:"1a3",q:"The supermarket is ______ the bank and the post office, opposite the bus station.",o:["among","between","behind","in"],a:1,compact:true,e:"between A and B = ở giữa hai nơi."},
   {t:"mcq",id:"1a4",q:"I ______ a lovely jacket last weekend, but it was too expensive, so I didn't buy it.",o:["see","am seeing","saw","sees"],a:2,compact:true,e:"last weekend → past simple: saw."},
   {t:"mcq",id:"1a5",q:"It's usually quite ______ in this city in spring. The temperature is comfortable, around 20°C.",o:["freezing","mild","windy","stormy"],a:1,compact:true,e:"mild = ôn hòa, dễ chịu (khoảng 20°C)."},
   {t:"mcq",id:"1a6",q:"My little daughter is scared ______ sleeping alone in her bedroom.",o:["with","about","of","at"],a:2,compact:true,e:"be scared of + V-ing."},
   {t:"mcq",id:"1a7",q:"Why ______ you ______ at me like that? Is there something wrong?",o:["do / look","are / looking","did / look","are / look"],a:1,compact:true,e:"Đang nhìn ngay lúc này → are you looking."},
   {t:"mcq",id:"1a8",q:"I wanted to go to the cinema with my friends, ______ I had to finish my homework first.",o:["because","so","but","and"],a:2,compact:true,e:"but = trái ngược: muốn đi nhưng phải làm bài tập."},
   {t:"mcq",id:"1a9",q:"She has ______ long black hair and beautiful brown eyes.",o:["a","an","the","– (no article)"],a:3,compact:true,e:"Nói về tóc, mắt: không dùng mạo từ (she has long black hair)."},
   {t:"mcq",id:"1a10",q:"We usually have dinner at 7 p.m., but tonight we ______ at a Japanese restaurant.",o:["eat","ate","are eating","eats"],a:2,compact:true,e:"tonight (kế hoạch tối nay) → present continuous: are eating."},
   {t:"mcq",id:"1a11",q:"What ______ you ______ when I called you last night?",o:["do / do","are / doing","did / do","did / did"],a:2,compact:true,e:"last night → past simple: What did you do…?"},
   {t:"mcq",id:"1a12",q:"My brother ______ interested in going shopping as he thinks it's boring.",o:["didn’t","are not","isn’t","is"],a:2,compact:true,e:"He thinks it's boring → he isn't interested."},
   {t:"mcq",id:"1a13",q:"We ______ the new restaurant yesterday because our friends recommended it to us.",o:["try","are trying","tries","tried"],a:3,compact:true,e:"yesterday → past simple: tried."},
   {t:"mcq",id:"1a14",q:"I didn’t hang out last Sunday ______ the weather was sunny and warm.",o:["because","since","although","but"],a:2,compact:true,e:"although = mặc dù: trời đẹp nhưng tôi vẫn không đi chơi."}
  ]},
  {sub:"1B · Put the verb in the correct form",d:"Write the correct form of the verb in brackets. Tap 💡 for a hint.",items:[
   {t:"type",id:"1b1",q:"My sister ______ (go) to the gym three times a week.",ans:["goes"],hint:"every week → present simple",e:"My sister goes to the gym… (she + V-es)."},
   {t:"type",id:"1b2",q:"Look! The children ______ (play) in the park.",ans:["are playing"],hint:"Look! → đang xảy ra",e:"Look! → present continuous: are playing."},
   {t:"type",id:"1b3",q:"We ______ (not / see) our neighbors last weekend.",ans:alt("{didn't|did not} see"),hint:"last weekend → quá khứ",e:"didn't + V1: didn't see."},
   {t:"type",id:"1b4",q:"She ______ (not / watch) TV at the moment. She is cooking.",ans:alt("{isn't|is not} watching"),hint:"at the moment",e:"at the moment → isn't watching."},
   {t:"type",id:"1b5",q:"He ______ (buy) a new phone yesterday.",ans:["bought"],hint:"buy → ?",e:"buy – bought."},
   {t:"type",id:"1b6",q:"I ______ (watch) a movie with my friends last night.",ans:["watched"],hint:"last night",e:"watch – watched."},
   {t:"type",id:"1b7",q:"They ______ (not / go) to work on Sundays.",ans:alt("{don't|do not} go"),hint:"every Sunday → thói quen",e:"don't go (present simple)."},
   {t:"type",id:"1b8",q:"My parents ______ (visit) us last month.",ans:["visited"],hint:"last month",e:"visit – visited."},
   {t:"type",id:"1b9",q:"Tom is tired because he ______ (work) all day yesterday.",ans:["worked"],hint:"yesterday",e:"work – worked."},
   {t:"type",id:"1b10",q:"It is cold today, so I ______ (wear) a thick coat.",ans:alt("{am|'m} wearing","wear"),hint:"today / now",e:"I'm wearing a thick coat today."}
  ]},
  {sub:"1C · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"1c1",s:"My husband prefers cook at home.",bad:3,fix:"My husband prefers cooking at home.",e:"prefer + V-ing."},
   {t:"err",id:"1c2",s:"How often do your friend go to the gym?",bad:2,fix:"How often does your friend go to the gym?",e:"your friend = he / she → does."},
   {t:"err",id:"1c3",s:"She is scared about spiders.",bad:3,fix:"She is scared of spiders.",e:"be scared of."},
   {t:"err",id:"1c4",s:"I seen a lovely jacket yesterday.",bad:1,fix:"I saw a lovely jacket yesterday.",e:"see – saw."},
   {t:"err",id:"1c5",s:"She has a long black hair.",bad:2,fix:"She has long black hair.",e:"hair: không dùng a."},
   {t:"err",id:"1c6",s:"What did you doing last night?",bad:3,fix:"What did you do last night?",e:"did + you + V1."},
   {t:"err",id:"1c7",s:"I didn't go out because it was rain.",bad:7,fix:"I didn't go out because it was raining.",e:"it was raining."},
   {t:"err",id:"1c8",s:"My brother isn't interesting in shopping.",bad:3,fix:"My brother isn't interested in shopping.",e:"be interested in."},
   {t:"err",id:"1c9",s:"We are watch TV now.",bad:2,fix:"We are watching TV now.",e:"are + V-ing."}
  ]},
  {sub:"1D · Linking words and prepositions",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"1d1",q:"I was tired, ______ I went to bed early.",o:["so","but","because"],a:0,compact:true,e:"so = nên (kết quả)."},
   {t:"mcq",id:"1d2",q:"He didn't buy the shoes ______ they were too expensive.",o:["so","because","but"],a:1,compact:true,e:"because = vì (lý do)."},
   {t:"mcq",id:"1d3",q:"______ it was cold, we went swimming.",o:["Because","So","Although"],a:2,compact:true,e:"Although = mặc dù."},
   {t:"mcq",id:"1d4",q:"I like running, ______ my sister doesn't.",o:["so","but","because"],a:1,compact:true,e:"but = nhưng (trái ngược)."},
   {t:"mcq",id:"1d5",q:"My house is ______ the park. I can walk there in five minutes.",o:["near","between","behind the"],a:0,compact:true,e:"near = gần."},
   {t:"mcq",id:"1d6",q:"The bus stop is on the other side of the road, ______ the school.",o:["opposite","next","between"],a:0,compact:true,e:"opposite = đối diện."},
   {t:"mcq",id:"1d7",q:"The police station is ______ the school. They are side by side.",o:["among","next to","in"],a:1,compact:true,e:"next to = bên cạnh."},
   {t:"mcq",id:"1d8",q:"The bakery is ______ the bank and the supermarket.",o:["between","opposite","near of"],a:0,compact:true,e:"between A and B."}
  ]},
  {sub:"1E · Choose the best answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"1e1",q:"My parents ______ to the market every morning.",o:["go","goes","are going"],a:0,compact:true,e:"every morning → present simple: go."},
   {t:"mcq",id:"1e2",q:"Be quiet! The baby ______.",o:["sleeps","is sleeping","slept"],a:1,compact:true,e:"Be quiet! → đang xảy ra: is sleeping."},
   {t:"mcq",id:"1e3",q:"Where ______ you go on holiday last year?",o:["do","are","did"],a:2,compact:true,e:"last year → did."},
   {t:"mcq",id:"1e4",q:"She ______ a movie with her friends last night.",o:["watched","watches","is watching"],a:0,compact:true,e:"last night → past simple: watched."},
   {t:"mcq",id:"1e5",q:"I'm not interested ______ playing video games.",o:["on","in","at"],a:1,compact:true,e:"be interested in."},
   {t:"mcq",id:"1e6",q:"My brother ______ like vegetables, so he never eats salad.",o:["don't","doesn't","isn't"],a:1,compact:true,e:"he → doesn't + V1."},
   {t:"mcq",id:"1e7",q:"We ______ to the beach last summer. It was fantastic!",o:["go","goes","went"],a:2,compact:true,e:"go – went."},
   {t:"mcq",id:"1e8",q:"It's ______ today. Take a coat and a scarf.",o:["freezing","mild","sunny"],a:0,compact:true,e:"freezing = lạnh cóng."}
  ]},
  {sub:"1F · Make questions",d:"Write the question for each answer. Tap 💡 for a hint.",items:[
   {t:"type",id:"1f1",q:"______________________?\nI go to the gym twice a week.",ans:alt("How often do you go to the gym"),hint:"How often …",e:"How often do you go to the gym?"},
   {t:"type",id:"1f2",q:"______________________?\nI went to the cinema last night.",ans:alt("Where did you go last night","What did you do last night"),hint:"Where / What did you …",e:"Where did you go last night?"},
   {t:"type",id:"1f3",q:"______________________?\nIt takes ten minutes to walk to school.",ans:alt("How long does it take {you |}to walk to school","How long does it take to walk to school"),hint:"How long …",e:"How long does it take to walk to school?"},
   {t:"type",id:"1f4",q:"______________________?\nI stayed at home and watched TV.",ans:alt("What did you do {last night|yesterday evening|yesterday}"),hint:"What did you …",e:"What did you do last night?"},
   {t:"type",id:"1f5",q:"______________________?\nBecause it is very safe here.",ans:alt("Why do you like {your neighborhood|your neighbourhood|living here|it}"),hint:"Why …",e:"Why do you like your neighborhood?"},
   {t:"type",id:"1f6",q:"______________________?\nShe is wearing a red dress.",ans:alt("What is she wearing","What's she wearing"),hint:"What …",e:"What is she wearing?"}
  ]}
 ]},

 {id:"p2",c:"mint",n:"2",t:"Reading",tvi:"Đọc hiểu",tag:"Trung bình",short:"Reading",blocks:[
  {sub:"My neighborhood",d:READING,images:[{src:"neighborhood.jpg",alt:"My neighborhood"}]},
  {sub:"2A · Questions",d:"Read the text and choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"What is the neighborhood like?",o:["Noisy and busy","Peaceful and quiet","Old and dirty"],a:1,compact:true,e:"“My neighborhood is very peaceful and quiet.”"},
   {t:"mcq",id:"2a2",q:"How long does it take the writer to walk to school?",o:["Ten minutes","Thirty minutes","One hour"],a:0,compact:true,e:"“I can walk there in 10 minutes.”"},
   {t:"mcq",id:"2a3",q:"Why do the writer and friends play badminton in the street?",o:["They don't have a park.","There isn't any traffic.","The police are nearby."],a:1,compact:true,e:"“…because there isn't any traffic.”"},
   {t:"mcq",id:"2a4",q:"Why does the writer like the neighborhood?",o:["It is very safe.","It has a big hospital.","It is in the city."],a:0,compact:true,e:"“I like my neighborhood because it is very safe.”"}
  ]},
  {sub:"2B · True or false?",d:"Read the text again. Are the sentences true or false?",items:[
   {t:"mcq",id:"2b1",q:"There are a lot of big houses in the neighborhood.",o:["True","False"],a:0,compact:true,e:"“…a lot of big houses and some apartment buildings.”"},
   {t:"mcq",id:"2b2",q:"The streets are dirty.",o:["True","False"],a:1,compact:true,e:"“The streets are very clean.”"},
   {t:"mcq",id:"2b3",q:"The writer plays baseball in the park.",o:["True","False"],a:0,compact:true,e:"“I like to play baseball there with my friends.”"},
   {t:"mcq",id:"2b4",q:"The hospital is next to the school.",o:["True","False"],a:1,compact:true,e:"The police station is next to the school. The hospital is far."},
   {t:"mcq",id:"2b5",q:"Most neighbors have a swimming pool.",o:["True","False"],a:0,compact:true,e:"“Most of my neighbors have a swimming pool.”"}
  ]},
  {sub:"2C · Word meaning",d:"Choose the closest meaning of the word in the text.",items:[
   {t:"mcq",id:"2c1",q:"peaceful",o:["calm and quiet","very big","very expensive"],a:0,compact:true,e:"peaceful = yên bình."},
   {t:"mcq",id:"2c2",q:"safe",o:["dangerous","not dangerous","very old"],a:1,compact:true,e:"safe = an toàn."},
   {t:"mcq",id:"2c3",q:"far",o:["near","a long way away","next to"],a:1,compact:true,e:"far = xa."},
   {t:"mcq",id:"2c4",q:"However",o:["And","Because","But"],a:2,compact:true,e:"However = tuy nhiên (giống but)."},
   {t:"mcq",id:"2c5",q:"lucky",o:["having good luck","very tired","very rich"],a:0,compact:true,e:"lucky = may mắn."}
  ]},
  {sub:"2D · Your turn",d:"Record yourself answering the question.",items:[
   {t:"speak",id:"2d1",say:"How is your neighborhood? Do you like living there?",q:"How is your neighborhood? Do you like living there?",model:["My neighborhood is busy but friendly. There are a lot of shops and a small park. I like living there because everything is near my house.","My neighborhood is quiet and safe. I like it because my neighbors are very kind."]}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Vocabulary and Translation",tvi:"Từ vựng và dịch",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"3A · Put the words in groups",d:"Drag each word into the correct group. On a phone: tap the word, then tap the group.",items:[
   {t:"sort",id:"3a",cols:["Weather","Feelings","Places in a neighborhood"],words:[
     {w:"freezing",c:0},{w:"mild",c:0},{w:"windy",c:0},{w:"stormy",c:0},{w:"cloudy",c:0},{w:"sunny",c:0},
     {w:"scared",c:1},{w:"bored",c:1},{w:"interested",c:1},{w:"worried",c:1},{w:"excited",c:1},{w:"tired",c:1},
     {w:"park",c:2},{w:"hospital",c:2},{w:"police station",c:2},{w:"supermarket",c:2},{w:"post office",c:2},{w:"bus station",c:2}]}
  ]},
  {sub:"3B · Fill in the gap",d:"Write the correct word: windy · freezing · stormy · mild · peaceful · safe · crime · lucky",items:[
   {t:"type",id:"3b1",q:"It's very ______ today. My umbrella is flying away!",ans:["windy"],hint:"w____",e:"windy = có gió."},
   {t:"type",id:"3b2",q:"It's minus five degrees. It's ______!",ans:["freezing"],hint:"f_______",e:"freezing = lạnh cóng."},
   {t:"type",id:"3b3",q:"There was thunder and lightning last night. It was a ______ night.",ans:["stormy"],hint:"s_____",e:"stormy = có bão."},
   {t:"type",id:"3b4",q:"The weather is ______ in autumn: not hot and not cold.",ans:["mild"],hint:"m___",e:"mild = ôn hòa."},
   {t:"type",id:"3b5",q:"I like my street. It's quiet and ______.",ans:["peaceful"],hint:"p_______",e:"peaceful = yên bình."},
   {t:"type",id:"3b6",q:"You can walk alone at night here. It's very ______.",ans:["safe"],hint:"s___",e:"safe = an toàn."},
   {t:"type",id:"3b7",q:"There is no ______ in my town, so people feel safe.",ans:["crime"],hint:"c____",e:"crime = tội phạm."},
   {t:"type",id:"3b8",q:"I am very ______ to have good neighbors.",ans:["lucky"],hint:"l____",e:"lucky = may mắn."}
  ]},
  {sub:"3C · Match the place with what you do there",d:"Match the places (left) with the actions (right).",items:[
   {t:"match",id:"3c",left:["park","hospital","police station","post office","supermarket","bank"],pairs:["play and relax","see a doctor","report a crime","send a letter","buy food","save money"]}
  ]},
  {sub:"3D · Translation",noPrompt:true,items:[
   {t:"mcq",id:"3d1",q:"“My husband prefers cooking at home to eating out.”",say:"My husband prefers cooking at home to eating out.",o:["Chồng tôi thích nấu ăn ở nhà hơn là ăn ngoài.","Chồng tôi thích ăn ngoài hơn nấu ăn ở nhà.","Chồng tôi nấu ăn ở nhà vì không có tiền."],a:0,e:"prefer A to B = thích A hơn B."},
   {t:"mcq",id:"3d2",q:"“It's usually mild in this city in spring.”",say:"It's usually mild in this city in spring.",o:["Mùa xuân ở thành phố này thường rất lạnh.","Mùa xuân ở thành phố này thường dễ chịu.","Thành phố này thường có bão vào mùa xuân."],a:1,e:"mild = ôn hòa, dễ chịu."},
   {t:"mcq",id:"3d3",q:"“My daughter is scared of sleeping alone.”",say:"My daughter is scared of sleeping alone.",o:["Con gái tôi thích ngủ một mình.","Con gái tôi sợ ngủ một mình.","Con gái tôi không ngủ được."],a:1,e:"be scared of + V-ing = sợ làm gì."},
   {t:"type",id:"3d4",q:"Hôm qua tôi đã thấy một chiếc áo khoác rất đẹp.",ans:alt("I saw {a|an} {lovely|beautiful|nice|great|very nice|very beautiful|really nice} {jacket|coat} {yesterday|}","Yesterday I saw {a|an} {lovely|beautiful|nice|great|very nice|very beautiful|really nice} {jacket|coat}"),hint:"saw · lovely · jacket",e:"see – saw."},
   {t:"type",id:"3d5",q:"Con gái tôi sợ ngủ một mình trong phòng.",ans:alt("My daughter is scared of sleeping alone in {her|the} {bedroom|room}","My daughter is afraid of sleeping alone in {her|the} {bedroom|room}","My daughter is scared of sleeping in {her|the} {bedroom|room} alone","My daughter is scared of sleeping alone"),hint:"scared of + V-ing",e:"be scared of + V-ing."},
   {t:"type",id:"3d6",q:"Nhà tôi gần trường nên tôi có thể đi bộ đến đó trong mười phút.",ans:alt("My house is {near|close to} {my |the |}school, so I can walk there in {10|ten} minutes","My house is {near|close to} {my |the |}school so I can walk there in {10|ten} minutes","I can walk to school in {10|ten} minutes because my house is {near|close to} {my |the |}school"),hint:"near · so · walk",e:"so = nên (kết quả)."},
   {t:"type",id:"3d7",q:"Chủ nhật tuần trước tôi không đi chơi vì trời mưa.",ans:alt("I didn't {hang out|go out} last Sunday because it was raining","I did not {hang out|go out} last Sunday because it was raining","Last Sunday I didn't {hang out|go out} because it was raining","Last Sunday I did not {hang out|go out} because it was raining"),hint:"didn't + V1 · because",e:"didn't + V1; because + S + V."},
   {t:"mcq",id:"3d8",q:"“My neighbors are friendly and they often help me with the housework.”",say:"My neighbors are friendly and they often help me with the housework.",o:["Hàng xóm của tôi thân thiện và thường giúp tôi làm việc nhà.","Hàng xóm của tôi ồn ào và thường nhờ tôi làm việc nhà.","Hàng xóm của tôi hay đi vắng và không giúp tôi."],a:0,e:"help sb with the housework = giúp ai làm việc nhà (– Bài 18)."},
   {t:"mcq",id:"3d9",q:"“Last weekend we drove thirty minutes to a big park.”",say:"Last weekend we drove thirty minutes to a big park.",o:["Cuối tuần trước chúng tôi lái xe ba mươi phút đến một công viên lớn.","Cuối tuần này chúng tôi sẽ đi bộ ba mươi phút đến công viên.","Cuối tuần trước chúng tôi đi tàu ba mươi phút."],a:0,e:"drove = quá khứ của drive (– Bài 27)."},
   {t:"type",id:"3d10",q:"Hôm qua tôi đã rửa chén và lau nhà vì có khách đến.",ans:alt("I {washed the dishes|did the dishes|did the washing-up|did the washing up} and {mopped the floor|mopped the house|cleaned the floor|cleaned the house} yesterday because {we had|I had|there were} {guests|visitors}","Yesterday I {washed the dishes|did the dishes|did the washing-up|did the washing up} and {mopped the floor|mopped the house|cleaned the floor|cleaned the house} because {we had|I had|there were} {guests|visitors}"),hint:"washed the dishes · mopped the floor",e:"Việc nhà ở quá khứ – Bài 18 + Bài 27."},
   {t:"type",id:"3d11",q:"Cô ấy cao, có mái tóc dài và rất tốt bụng.",ans:alt("She is tall, {has|with} long hair and {is |}very {kind|nice}","She is tall{,|} she has long hair and {she is |}very {kind|nice}","She's tall, {has|with} long hair and {is |}very {kind|nice}","She is tall, has long hair, and is very {kind|nice}"),hint:"tall · long hair · kind",e:"Ngoại hình và tính cách – Bài 16."},
   {t:"type",id:"3d12",q:"Anh ấy đang mặc áo sơ mi xanh và đứng cạnh ngân hàng.",ans:alt("He is wearing a blue shirt and {standing|waiting} {next to|beside|near} the bank","He's wearing a blue shirt and {standing|waiting} {next to|beside|near} the bank","He is {standing|waiting} {next to|beside|near} the bank and wearing a blue shirt","He is wearing a blue shirt and is {standing|waiting} {next to|beside|near} the bank","He's wearing a blue shirt and is {standing|waiting} {next to|beside|near} the bank"),hint:"is wearing · standing · next to",e:"Mô tả tranh: is wearing, is standing + giới từ vị trí."}
  ]}
 ]},

 {id:"p4",c:"lav",n:"4",t:"Listening",tvi:"Nghe hiểu",tag:"Nghe",short:"Listening",blocks:[
  {sub:"4A · Conversation: My new neighborhood",d:"Tap ▶ Play conversation and listen. Then answer the questions.",dialog:DIALOG,items:[
   {t:"mcq",id:"4a1",q:"When did Ben move?",o:["Last month","Last week","Yesterday"],a:0,compact:true,e:"“I heard you moved last month.”"},
   {t:"mcq",id:"4a2",q:"What is Ben's neighborhood like?",o:["Noisy and busy","Quiet and clean","Small and dirty"],a:1,compact:true,e:"“It's very quiet, and the streets are clean.”"},
   {t:"mcq",id:"4a3",q:"How does Ben go to his office?",o:["By bus","By car","On foot"],a:0,compact:true,e:"“I take the bus, and it takes twenty minutes.”"},
   {t:"mcq",id:"4a4",q:"Where is the supermarket?",o:["Behind the park","Next to Ben's building","Opposite the hospital"],a:1,compact:true,e:"“There's a small supermarket next to my building.”"},
   {t:"mcq",id:"4a5",q:"When does Ben go jogging?",o:["Every morning","Every evening","Every Sunday"],a:0,compact:true,e:"“I go jogging there every morning.”"},
   {t:"mcq",id:"4a6",q:"How far is the nearest hospital?",o:["Five minutes on foot","Fifteen minutes by car","Thirty minutes by bus"],a:1,compact:true,e:"“…about fifteen minutes away by car.”"},
   {t:"mcq",id:"4a7",q:"What did Ben's neighbors do last Sunday?",o:["They helped him move.","They invited him to a barbecue.","They played football with him."],a:1,compact:true,e:"“Last Sunday, they invited me to a barbecue.”"}
  ]}
 ]},

 {id:"p5",c:"peach",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["My husband","prefers","cooking at home."],ans:"My husband prefers cooking at home.",e:"prefer + V-ing."},
   {t:"order",id:"5b",w:["How often","does your friend","go to the gym?"],ans:"How often does your friend go to the gym?",e:"How often + does + S + V1?"},
   {t:"order",id:"5c",w:["I saw","a lovely jacket","last weekend."],ans:"I saw a lovely jacket last weekend.",e:"see – saw."},
   {t:"order",id:"5d",w:["I didn't hang out","last Sunday","because it was","raining."],ans:"I didn't hang out last Sunday because it was raining.",e:"didn't + V1; because + S + V."},
   {t:"order",id:"5e",w:["The supermarket is","between the bank","and the post office."],ans:"The supermarket is between the bank and the post office.",e:"between A and B."},
   {t:"order",id:"5f",w:["What did you do","last night","after work?"],ans:"What did you do last night after work?",e:"What + did + you + V1…?"}
  ]}
 ]},

 {id:"p6",c:"sky",n:"6",t:"Conversation and Real-life English",tvi:"Hội thoại và tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"6A · Complete the conversation",d:"Write ONE word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"6a1",q:"A: Where do you live?\nB: I live ______ a small apartment near the city center.",ans:["in"],hint:"i_",e:"live in + nơi ở."},
   {t:"type",id:"6a2",q:"A: ______ is your neighborhood like?\nB: It's quiet and clean.",ans:["what"],hint:"W___",e:"What is … like? = … như thế nào?"},
   {t:"type",id:"6a3",q:"A: How long does it take to get to work?\nB: It ______ about twenty minutes by bus.",ans:["takes"],hint:"t____",e:"It takes + thời gian."},
   {t:"type",id:"6a4",q:"A: What ______ you do last weekend?\nB: I went shopping with my sister.",ans:["did"],hint:"d__",e:"What did you do…?"},
   {t:"type",id:"6a5",q:"A: Did you buy anything?\nB: Yes, I ______ a lovely dress.",ans:["bought"],hint:"b_____",e:"buy – bought."},
   {t:"type",id:"6a6",q:"A: Is there a park near your house?\nB: Yes, it's ______ my house, on the other side of the street.",ans:["opposite"],hint:"o_______",e:"opposite = đối diện."},
   {t:"type",id:"6a7",q:"A: Why are you so tired?\nB: I ______ sleep well last night.",ans:alt("{didn't|did not}"),hint:"d_____",e:"didn't + V1."},
   {t:"type",id:"6a8",q:"A: What are you doing now?\nB: I ______ for a bus. Let's go together.",ans:alt("{am|'m} waiting"),hint:"am + V-ing",e:"Đang chờ xe: I'm waiting."}
  ]},
  {sub:"6B · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"6b1",who:"Friend",line:"I went to a new restaurant last night.",q:"",o:["Really? What did you eat?","Really? What you eat?","Really? I went to a restaurant."],a:0,e:"Really? + câu hỏi thêm."},
   {t:"mcq",id:"6b2",who:"Colleague",line:"My neighborhood is very quiet and safe.",q:"",o:["That sounds nice! Is it far from your office?","That sounds nice! It is far?","That sounds nice! I am not."],a:0,e:"That sounds nice! + hỏi thêm."},
   {t:"mcq",id:"6b3",who:"Friend",line:"Are you going out on Sunday?",q:"",o:["No, I'm not. I'm staying at home.","No, I don't. I stay at home.","No, I didn't. I am stay at home."],a:0,e:"Are you…? → No, I'm not. + present continuous cho kế hoạch."},
   {t:"mcq",id:"6b4",who:"Friend",line:"I didn't go to the party because I was sick.",q:"",o:["Oh no! Are you feeling better now?","Oh no! You are sick.","Oh no! I was not sick."],a:0,e:"Oh no! + hỏi thăm."}
  ]}
 ]},

 {id:"p7",c:"lemon",n:"7",t:"Speaking",tvi:"Luyện nói",tag:"Nói",short:"Speaking",blocks:[
  {sub:"7A · Describing pictures: Picture 1",d:"Look at the picture. Record yourself answering each question.",images:[{src:"gallery.jpg",alt:"Picture 1"}],items:[
   {t:"speak",id:"7a1",say:"What can you see?",q:"What can you see?",model:["I can see two people in an art gallery. There are some paintings on the wall."]},
   {t:"speak",id:"7a2",say:"What are the people doing?",q:"What are the people doing?",model:["They are looking at a painting. The woman is talking and the man is listening."]},
   {t:"speak",id:"7a3",say:"Where are the people?",q:"Where are the people?",model:["They are in an art gallery. The man is on the left and the woman is on the right."]},
   {t:"speak",id:"7a4",say:"What are they wearing?",q:"What are they wearing?",model:["The man is wearing a brown sweater and glasses. The woman is wearing a light blue dress."]},
   {t:"speak",id:"7a5",say:"What do you think their jobs are?",q:"What do you think their jobs are?",model:["I think the woman is a painter, and the man is a visitor.","I think they are artists."]},
   {t:"speak",id:"7a6",say:"What do you think they are feeling?",q:"What do you think they are feeling?",model:["I think they are interested and happy. The woman is smiling."]}
  ]},
  {sub:"7B · Describing pictures: Picture 2",d:"Look at the picture. Record yourself answering each question.",images:[{src:"cafe.jpg",alt:"Picture 2"}],items:[
   {t:"speak",id:"7b1",say:"What can you see?",q:"What can you see?",model:["I can see three people at a table in a café. There are two cups of coffee, a glass of water and a tablet on the table."]},
   {t:"speak",id:"7b2",say:"What are the people doing?",q:"What are the people doing?",model:["They are having a meeting. The woman with long hair is talking, and the man and the other woman are listening."]},
   {t:"speak",id:"7b3",say:"Where are the people?",q:"Where are the people?",model:["They are in a café. They are sitting next to a big window."]},
   {t:"speak",id:"7b4",say:"What are they wearing?",q:"What are they wearing?",model:["The man is wearing a dark blue jacket. The woman in front is wearing a pink jacket. The other woman is wearing a white blouse and a necklace."]},
   {t:"speak",id:"7b5",say:"What do you think their jobs are?",q:"What do you think their jobs are?",model:["I think they are business people. They work in an office."]},
   {t:"speak",id:"7b6",say:"What do you think they are feeling?",q:"What do you think they are feeling?",model:["I think they are serious and interested in the conversation."]}
  ]},
  {sub:"7C · Spin the wheel",d:"Answer each question. Record yourself and speak for about 30 seconds.",items:[
   {t:"speak",id:"7c1",say:"Tell us about your neighborhood.",q:"Tell us about your neighborhood.",model:["My neighborhood is quiet and friendly. There is a small park and a supermarket near my house."]},
   {t:"speak",id:"7c2",say:"What did you do last weekend?",q:"What did you do last weekend?",model:["I stayed at home and cleaned the house. In the evening, I watched a movie with my family."]},
   {t:"speak",id:"7c3",say:"Describe your best friend. What does he or she look like?",q:"Describe your best friend. What does he or she look like?",model:["My best friend is tall and slim. She has long black hair and brown eyes. She is kind and funny."]},
   {t:"speak",id:"7c4",say:"What do you usually do on weekends?",q:"What do you usually do on weekends?",model:["I usually sleep late and meet my friends for coffee. Sometimes we go shopping."]},
   {t:"speak",id:"7c5",say:"How often do you eat out? Do you prefer eating out or cooking at home?",q:"How often do you eat out? Do you prefer eating out or cooking at home?",model:["I eat out once or twice a month. I prefer cooking at home because it is cheaper and healthier."]},
   {t:"speak",id:"7c6",say:"What's the weather like in your city in spring?",q:"What's the weather like in your city in spring?",model:["It's mild in spring. It's not too hot and not too cold, and sometimes it's windy."]},
   {t:"speak",id:"7c7",say:"What are you afraid of?",q:"What are you afraid of?",model:["I'm scared of spiders. I'm also afraid of speaking in front of a lot of people."]},
   {t:"speak",id:"7c8",say:"Tell us about the last time you went to a new restaurant.",q:"Tell us about the last time you went to a new restaurant.",model:["I tried a new Japanese restaurant last month because my friends recommended it. The food was delicious, but it was expensive."]}
  ]}
 ]},

 {id:"p8",c:"pink",n:"8",t:"Writing",tvi:"Viết",tag:"Nâng cao ⭐",short:"Writing",blocks:[
  {sub:"8A · Writing",d:"Write 50–80 words: Describe your neighborhood. What is it like? What can you find there? Who do you live near? Why do you like (or not like) living there? Use at least TWO linking words (and, but, so, because, although). Your teacher will mark this part.",items:[
   {t:"free",id:"8a1",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["What your neighborhood is like · Khu phố của bạn như thế nào","Places near your house · Những nơi gần nhà bạn","Why you like it (or not) · Vì sao bạn thích (hoặc không thích)","At least 2 linking words (and, but, so, because, although) · Ít nhất 2 từ nối"],model:"I live in a busy neighborhood in Ho Chi Minh City. There are a lot of shops, restaurants and a small park near my house. My office is not far, so I can go to work by bike in fifteen minutes. The streets are noisy, but my neighbors are very friendly and kind. Although the hospital is quite far, there is a clinic next to my building. I like my neighborhood because everything is near and I feel safe here."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["29"] = { id:"29", title:"Lesson 29: Revision", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|in the picture, i can see two people in an art gallery.": "lessons/29/tts/8722338bc701.m.mp3",
"0|the woman is standing on the right.": "lessons/29/tts/9d36b29fbdad.m.mp3",
"0|she is wearing a light blue dress.": "lessons/29/tts/cc1a3e4984a4.m.mp3",
"0|i think they are friends or colleagues.": "lessons/29/tts/85799af283d1.m.mp3",
"0|i think she is a painter because she is talking about the picture.": "lessons/29/tts/d527558a7b83.m.mp3",
"0|they look relaxed and happy.": "lessons/29/tts/ba5c4c1b8b87.m.mp3",
"0|my neighborhood is quiet and safe.": "lessons/29/tts/0b57e3d972b6.m.mp3",
"0|i can walk to school in ten minutes.": "lessons/29/tts/eed693420e1a.m.mp3",
"0|we usually have dinner at 7 p.m.": "lessons/29/tts/f8f0e737ffab.m.mp3",
"0|tonight we are eating at a japanese restaurant.": "lessons/29/tts/36bfdf843314.m.mp3",
"0|how often does your best friend go to the gym?": "lessons/29/tts/8f24a628204a.m.mp3",
"0|i saw a lovely jacket, but i didn't buy it.": "lessons/29/tts/42978841e40c.m.mp3",
"0|what did you do last night?": "lessons/29/tts/f9e48b60a403.m.mp3",
"0|the park has a playground and a large field.": "lessons/29/tts/6d1fe2a1f64b.m.mp3",
"0|i wanted to go out, but i was tired.": "lessons/29/tts/266e4204df77.m.mp3",
"0|it was too expensive, so i didn't buy it.": "lessons/29/tts/eca29f146270.m.mp3",
"0|i didn't hang out because it was raining.": "lessons/29/tts/7eabb61e8e17.m.mp3",
"0|although it was cold, we went swimming.": "lessons/29/tts/050205074c80.m.mp3",
"0|my husband prefers cooking at home to eating out.": "lessons/29/tts/8f77a509dc18.m.mp3",
"0|she is scared of sleeping alone.": "lessons/29/tts/f74f15efae89.m.mp3",
"0|he isn't interested in going shopping.": "lessons/29/tts/a60c249e589e.m.mp3",
"0|the supermarket is between the bank and the post office.": "lessons/29/tts/d1bd3f652123.m.mp3",
"0|she has long black hair and beautiful brown eyes.": "lessons/29/tts/54fc15f80b5d.m.mp3",
"0|my husband prefers cooking at home.": "lessons/29/tts/9f8c0d1691ea.m.mp3",
"0|how often does your friend go to the gym?": "lessons/29/tts/f08795ba1d89.m.mp3",
"0|she is scared of spiders.": "lessons/29/tts/698217001d37.m.mp3",
"0|i saw a lovely jacket yesterday.": "lessons/29/tts/f28520da016b.m.mp3",
"0|she has long black hair.": "lessons/29/tts/2ad94c476baf.m.mp3",
"0|i didn't go out because it was raining.": "lessons/29/tts/fdcbfdfe0966.m.mp3",
"0|my brother isn't interested in shopping.": "lessons/29/tts/96f1e0b1a86d.m.mp3",
"0|we are watching tv now.": "lessons/29/tts/83f3687fd338.m.mp3",
"0|how is your neighborhood? do you like living there?": "lessons/29/tts/732f527cd7fd.m.mp3",
"0|my neighborhood is busy but friendly. there are a lot of shops and a small park. i like living there because everything is near my house.": "lessons/29/tts/06faa72546c2.m.mp3",
"0|my neighborhood is quiet and safe. i like it because my neighbors are very kind.": "lessons/29/tts/423e4b60d7c9.m.mp3",
"0|play and relax": "lessons/29/tts/1892cdf6ca69.m.mp3",
"0|see a doctor": "lessons/29/tts/6323d0c6fda4.m.mp3",
"0|report a crime": "lessons/29/tts/9e3ac60c6f48.m.mp3",
"0|send a letter": "lessons/29/tts/756615dc4357.m.mp3",
"0|buy food": "lessons/29/tts/c620a93ba643.m.mp3",
"0|save money": "lessons/29/tts/3b8cc0eb3826.m.mp3",
"0|it's usually mild in this city in spring.": "lessons/29/tts/2f944d340044.m.mp3",
"0|my daughter is scared of sleeping alone.": "lessons/29/tts/07691d0e0c52.m.mp3",
"0|my neighbors are friendly and they often help me with the housework.": "lessons/29/tts/cb47108b4687.m.mp3",
"0|last weekend we drove thirty minutes to a big park.": "lessons/29/tts/a9c191b1971a.m.mp3",
"0|hi, ben! i heard you moved last month. how do you like your new neighborhood?": "lessons/29/tts/5854224b6d61.m.mp3",
"1|i love it! it's very quiet, and the streets are clean.": "lessons/29/tts/da3c5254cbad.f.mp3",
"0|is it far from your office?": "lessons/29/tts/725da1ce4409.m.mp3",
"1|not really. i take the bus, and it takes twenty minutes.": "lessons/29/tts/e4aaa3923389.f.mp3",
"0|are there any shops nearby?": "lessons/29/tts/fe60d8960bc0.m.mp3",
"1|yes, there's a small supermarket next to my building, and a bakery opposite it.": "lessons/29/tts/f244dbb9bcf3.f.mp3",
"0|what about a park?": "lessons/29/tts/4e497355b759.m.mp3",
"1|there's a big one behind the supermarket. i go jogging there every morning.": "lessons/29/tts/f4875cb536d7.f.mp3",
"0|that sounds great! is there a hospital near you?": "lessons/29/tts/c51dbae35f60.m.mp3",
"1|no, the nearest hospital is about fifteen minutes away by car.": "lessons/29/tts/e922bfadbf98.f.mp3",
"0|and how are your neighbors?": "lessons/29/tts/de3c13751dba.m.mp3",
"1|they're really friendly. last sunday, they invited me to a barbecue.": "lessons/29/tts/1f0ad6f2d450.f.mp3",
"0|wow! did you have a good time?": "lessons/29/tts/860db5967c6c.m.mp3",
"1|yes, i did. i'm going to invite them to my place next month.": "lessons/29/tts/46e12be6f3e8.f.mp3",
"0|maybe i can come too!": "lessons/29/tts/f19afee46ecf.m.mp3",
"1|of course! you're welcome any time.": "lessons/29/tts/3c98a01f500f.f.mp3",
"0|what can you see?": "lessons/29/tts/4f8a84b85695.m.mp3",
"0|i can see two people in an art gallery. there are some paintings on the wall.": "lessons/29/tts/5bb152747021.m.mp3",
"0|what are the people doing?": "lessons/29/tts/5b8217188009.m.mp3",
"0|they are looking at a painting. the woman is talking and the man is listening.": "lessons/29/tts/2ff2f8c0d5d0.m.mp3",
"0|where are the people?": "lessons/29/tts/02f2c156a8aa.m.mp3",
"0|they are in an art gallery. the man is on the left and the woman is on the right.": "lessons/29/tts/9aff7cf5d1ed.m.mp3",
"0|what are they wearing?": "lessons/29/tts/619e3ad374f6.m.mp3",
"0|the man is wearing a brown sweater and glasses. the woman is wearing a light blue dress.": "lessons/29/tts/6f8100c2722e.m.mp3",
"0|what do you think their jobs are?": "lessons/29/tts/9ef5f05e521c.m.mp3",
"0|i think the woman is a painter, and the man is a visitor.": "lessons/29/tts/cece16bdb5a4.m.mp3",
"0|i think they are artists.": "lessons/29/tts/6485a9aed491.m.mp3",
"0|what do you think they are feeling?": "lessons/29/tts/90835fdc9391.m.mp3",
"0|i think they are interested and happy. the woman is smiling.": "lessons/29/tts/f6196f641d99.m.mp3",
"0|i can see three people at a table in a café. there are two cups of coffee, a glass of water and a tablet on the table.": "lessons/29/tts/e4e2e8af4042.m.mp3",
"0|they are having a meeting. the woman with long hair is talking, and the man and the other woman are listening.": "lessons/29/tts/6440a5dfd7d6.m.mp3",
"0|they are in a café. they are sitting next to a big window.": "lessons/29/tts/e3792668e572.m.mp3",
"0|the man is wearing a dark blue jacket. the woman in front is wearing a pink jacket. the other woman is wearing a white blouse and a necklace.": "lessons/29/tts/a4d1b3459245.m.mp3",
"0|i think they are business people. they work in an office.": "lessons/29/tts/9d246adc88cc.m.mp3",
"0|i think they are serious and interested in the conversation.": "lessons/29/tts/7db81efb13bc.m.mp3",
"0|tell us about your neighborhood.": "lessons/29/tts/50ade244eb30.m.mp3",
"0|my neighborhood is quiet and friendly. there is a small park and a supermarket near my house.": "lessons/29/tts/a31db933f9ce.m.mp3",
"0|what did you do last weekend?": "lessons/29/tts/9440a15da79f.m.mp3",
"0|i stayed at home and cleaned the house. in the evening, i watched a movie with my family.": "lessons/29/tts/c45cadf1fcc1.m.mp3",
"0|describe your best friend. what does he or she look like?": "lessons/29/tts/fdd5b0996f2b.m.mp3",
"0|my best friend is tall and slim. she has long black hair and brown eyes. she is kind and funny.": "lessons/29/tts/43fa653fab6b.m.mp3",
"0|what do you usually do on weekends?": "lessons/29/tts/3519bcbd658e.m.mp3",
"0|i usually sleep late and meet my friends for coffee. sometimes we go shopping.": "lessons/29/tts/33fd7ad52037.m.mp3",
"0|how often do you eat out? do you prefer eating out or cooking at home?": "lessons/29/tts/bcf84aa1004e.m.mp3",
"0|i eat out once or twice a month. i prefer cooking at home because it is cheaper and healthier.": "lessons/29/tts/b126a20368b6.m.mp3",
"0|what's the weather like in your city in spring?": "lessons/29/tts/8d91e5f8baaf.m.mp3",
"0|it's mild in spring. it's not too hot and not too cold, and sometimes it's windy.": "lessons/29/tts/f77d543c12e4.m.mp3",
"0|what are you afraid of?": "lessons/29/tts/1ac1023e3bc8.m.mp3",
"0|i'm scared of spiders. i'm also afraid of speaking in front of a lot of people.": "lessons/29/tts/fc67c48407fc.m.mp3",
"0|tell us about the last time you went to a new restaurant.": "lessons/29/tts/7069ad572f4f.m.mp3",
"0|i tried a new japanese restaurant last month because my friends recommended it. the food was delicious, but it was expensive.": "lessons/29/tts/516fbedad88f.m.mp3",
"0|i live in a busy neighborhood in ho chi minh city. there are a lot of shops, restaurants and a small park near my house. my office is not far, so i can go to work by bike in fifteen minutes. the streets are noisy, but my neighbors are very friendly and kind. although the hospital is quite far, there is a clinic next to my building. i like my neighborhood because everything is near and i feel safe here.": "lessons/29/tts/f86a71a40c56.m.mp3"
});
/* TTS-CLIPS-END */
