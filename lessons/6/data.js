/* ====== DỮ LIỆU BÀI 6 · FAMILY MEMBERS ======
   Slide: từ vựng gia đình, câu hỏi thảo luận, sở hữu cách ('s / s'), đại từ nhân xưng - tân ngữ - tính từ sở hữu.
   Bài tập cô gửi (PDF): I. Write these words in the correct group · II. Match them up · III. Underline the correct answers · IV. Listening (Barbara's birthday card).
   Phần Speaking nằm ở số 5. */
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

/* Riêng bài 6: ảnh flashcard vừa khung, đoạn đọc nổi bật */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=6(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-6")) return;
  const st = document.createElement("style"); st.id = "theme-6";
  st.textContent = "p{white-space:pre-line}.face img{object-fit:contain;background:#fff;padding:6px;box-sizing:border-box}" +
    "#p4 .pbody>.sub:first-child{background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:16px 18px}" +
    "#p4 .pbody>.sub:first-child h3{text-align:center;font-size:28px;color:#a1174a;margin:4px 0 10px}" +
    "#p4 .pbody>.sub:first-child p{font-size:19px;line-height:1.9;font-weight:600;color:#3b1a2a}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Grandmother",ipa:"/ˈɡrænmʌðər/",vi:"bà (nội / ngoại) · Grandma",ex:"My grandmother lives with us.",img:"Grandmother"},
 {w:"Grandfather",ipa:"/ˈɡrænfɑːðər/",vi:"ông (nội / ngoại) · Grandpa",ex:"My grandfather is seventy years old.",img:"Grandfather"},
 {w:"Grandparents",ipa:"/ˈɡrænperənts/",vi:"ông bà",ex:"I visit my grandparents every Sunday.",img:"Grandparents"},
 {w:"Mother",ipa:"/ˈmʌðər/",vi:"mẹ · Mom, Mommy",ex:"My mother cooks dinner every day.",img:"Mother"},
 {w:"Father",ipa:"/ˈfɑːðər/",vi:"bố, ba · Dad, Daddy",ex:"My father works in a bank.",img:"Father"},
 {w:"Parents",ipa:"/ˈperənts/",vi:"bố mẹ, cha mẹ",ex:"I live with my parents.",img:"Parents"},
 {w:"Uncle",ipa:"/ˈʌŋkl/",vi:"chú, bác, cậu, dượng",ex:"My uncle is my father's brother.",img:"Uncle"},
 {w:"Aunt",ipa:"/ænt/",vi:"cô, dì, thím, mợ",ex:"My aunt lives in Da Nang.",img:"Aunt"},
 {w:"Son",ipa:"/sʌn/",vi:"con trai",ex:"They have one son and two daughters.",img:"Son"},
 {w:"Daughter",ipa:"/ˈdɔːtər/",vi:"con gái",ex:"Her daughter is five years old.",img:"Daughter"},
 {w:"Child > Children",ipa:"/tʃaɪld/ > /ˈtʃɪldrən/",vi:"đứa trẻ, con > những đứa trẻ, các con",ex:"Do you have any children?",img:"Children",say:"Child. Children."},
 {w:"Cousin",ipa:"/ˈkʌzn/",vi:"anh chị em họ",ex:"My cousins live next to my house.",img:"Cousin"},
 {w:"Sister",ipa:"/ˈsɪstər/",vi:"chị gái, em gái (older / younger sister)",ex:"I have one older sister.",img:"Sister"},
 {w:"Brother",ipa:"/ˈbrʌðər/",vi:"anh trai, em trai (older / younger brother)",ex:"My younger brother is a student.",img:"Brother"},
 {w:"Siblings",ipa:"/ˈsɪblɪŋz/",vi:"anh chị em ruột",ex:"I have three siblings.",img:"Siblings"},
 {w:"Husband",ipa:"/ˈhʌzbənd/",vi:"chồng",ex:"Her husband is a doctor.",img:"Husband"},
 {w:"Wife",ipa:"/waɪf/",vi:"vợ",ex:"His wife works at a school.",img:"Wife"},
 {w:"Nephew",ipa:"/ˈnefjuː/",vi:"cháu trai (con của anh chị em)",ex:"My nephew is two years old.",img:"Nephew"},
 {w:"Niece",ipa:"/niːs/",vi:"cháu gái (con của anh chị em)",ex:"My niece loves her teddy bear.",img:"Niece"},
 {w:"Brother-in-law",ipa:"/ˈbrʌðər ɪn lɔː/",vi:"anh / em rể, anh / em vợ, anh / em chồng",ex:"My brother-in-law is an engineer.",img:"Brother_in_law",say:"Brother in law"},
 {w:"Sister-in-law",ipa:"/ˈsɪstər ɪn lɔː/",vi:"chị / em dâu, chị / em vợ, chị / em chồng",ex:"My sister-in-law is very kind.",img:"Sister_in_law",say:"Sister in law"},
 {w:"Father-in-law",ipa:"/ˈfɑːðər ɪn lɔː/",vi:"bố chồng, bố vợ",ex:"My father-in-law likes fishing.",img:"Father_in_law",say:"Father in law"},
 {w:"Mother-in-law",ipa:"/ˈmʌðər ɪn lɔː/",vi:"mẹ chồng, mẹ vợ",ex:"My mother-in-law cooks very well.",img:"Mother_in_law",say:"Mother in law"},
 {w:"Step father",ipa:"/ˈstep fɑːðər/",vi:"bố dượng",ex:"My step father is kind to me.",img:"Stepfather",say:"Step father"},
 {w:"Step mother",ipa:"/ˈstep mʌðər/",vi:"mẹ kế",ex:"Her step mother is a teacher.",img:"Stepmother",say:"Step mother"},
 {w:"Step sister / brother",ipa:"/ˈstep sɪstər/ · /ˈstep brʌðər/",vi:"chị em / anh em kế (con riêng của bố dượng, mẹ kế)",ex:"I have a step sister. Her father is my step father.",img:"Step_siblings",say:"Step sister. Step brother."},
 {w:"Half sister / brother",ipa:"/ˈhæf sɪstər/ · /ˈhæf brʌðər/",vi:"chị em / anh em cùng cha khác mẹ (hoặc cùng mẹ khác cha)",ex:"He is my half brother. We have the same mother.",img:"Half_siblings",say:"Half sister. Half brother."}
];

const PHRASES = [
 ["","How many people are there in your family?","Gia đình bạn có bao nhiêu người?"],
 ["","Do you have any brothers or sisters?","Bạn có anh chị em không?"],
 ["","I have two older sisters and one younger brother.","Tôi có hai chị gái và một em trai."],
 ["","Who are you closest to in your family?","Bạn thân với ai nhất trong gia đình?"],
 ["","Do you live with your parents?","Bạn có sống với bố mẹ không?"],
 ["","Who cooks dinner in your family?","Ai nấu bữa tối trong gia đình bạn?"],
 ["","Do you have a big or small family?","Gia đình bạn đông hay ít người?"],
 ["","What do you usually do with your family?","Bạn thường làm gì cùng gia đình?"],
 ["","Who is the funniest person in your family?","Ai là người hài hước nhất trong gia đình bạn?"],
 ["","Do you have any children?","Bạn có con chưa?"],
 ["","How old is your grandma?","Bà của bạn bao nhiêu tuổi?"],
 ["","They got married last year.","Họ kết hôn năm ngoái."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Grandparents and parents · Ông bà và bố mẹ",words:["Grandmother","Grandfather","Grandparents","Mother","Father","Parents"]},
 {type:"vocab",c:"sky",title:"Uncle, aunt and children · Chú, dì và con cái",words:["Uncle","Aunt","Son","Daughter","Child > Children","Cousin"]},
 {type:"vocab",c:"mint",title:"Brothers and sisters · Anh chị em",words:["Sister","Brother","Siblings","Nephew","Niece"]},
 {type:"vocab",c:"lav",title:"Husband, wife and in-laws · Vợ chồng và gia đình bên vợ / chồng",words:["Husband","Wife","Brother-in-law","Sister-in-law","Father-in-law","Mother-in-law"]},
 {type:"vocab",c:"peach",title:"Step and half · Gia đình kế, anh chị em cùng cha / mẹ",words:["Step father","Step mother","Step sister / brother","Half sister / brother"]},
 {type:"table",c:"lemon",title:"Other names · Cách gọi thân mật",table:{head:["Word","Other names","Nghĩa"],rows:[
   ["Mother","Mom (US) / Mum (UK), Mommy","mẹ"],
   ["Father","Dad, Daddy","bố"],
   ["Grandmother","Grandma, Granny","bà"],
   ["Grandfather","Grandpa, Granddad","ông"],
   ["Get married","marry, be married to","kết hôn, cưới"]
 ]},note:"Child → Children (số nhiều bất quy tắc). Parents = father + mother. Siblings = brothers + sisters."},
 {type:"grammar",c:"peach",title:"Possessive case · Sở hữu cách",items:[
   {rule:"A's B = B của A",ex:["Tom's father = bố của Tom","Tom's father's a doctor. (…'s father + is)"],note:"'s sau tên một người / danh từ số ít."},
   {rule:"As' B (A là danh từ số nhiều tận cùng bằng -s)",ex:["My friends' fathers = bố của các bạn tôi","My friends' fathers are kind.","The students' classroom = lớp học của các học sinh"]},
   {rule:"Danh từ số nhiều không có -s: thêm 's",ex:["the children's room","the women's bags"]}
 ]},
 {type:"table",c:"sky",title:"Pronouns · Đại từ",table:{head:["Subject","Object","Possessive adj","Meanings"],rows:[
   ["I","me","my","tôi"],
   ["you","you","your","bạn / các bạn"],
   ["we","us","our","chúng tôi / chúng ta"],
   ["they","them","their","họ / chúng nó"],
   ["he","him","his","anh ấy / ông ấy"],
   ["she","her","her","cô ấy / bà ấy"],
   ["it","it","its","nó (vật, con vật)"]
 ]}},
 {type:"table",c:"mint",title:"Usage · Cách dùng",table:{head:["Type","Usage","Position","Example"],rows:[
   ["Subject (đại từ nhân xưng)","Người thực hiện hành động","Đầu câu","I like coffee."],
   ["Object (tân ngữ)","Người / vật nhận hành động","Sau động từ / giới từ","He loves me."],
   ["Possessive adj (tính từ sở hữu)","Chỉ ai / cái gì của ai","Trước danh từ","This is my book."]
 ]}},
 {type:"dialogs",c:"sky",title:"Talking about your family",groups:[
   {title:"How many people are there in your family?",lines:[
     ["Ben","How many people are there in your family?"],
     ["Anna","There are five. My parents, my brother, my sister and me."],
     ["Ben","Do you have any brothers or sisters?"],
     ["Anna","Yes, I have one older brother and one younger sister."],
     ["Ben","Who are you closest to in your family?"],
     ["Anna","My sister. We often go shopping together on the weekend."]
   ]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Nói về gia đình",phrases:PHRASES}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Family Members",tvi:"Từ vựng: Các thành viên trong gia đình",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Match",items:[
   {t:"match",id:"1c",pairs:["Aunt","Nephew","Wife","Grandparents","Mother-in-law","Siblings"]}
  ]},
  {sub:"1C · Spelling",items:[
   {t:"scramble",id:"1d1",word:"cousin",img:"Cousin"},
   {t:"scramble",id:"1d2",word:"nephew",img:"Nephew"},
   {t:"scramble",id:"1d3",word:"husband",img:"Husband"},
   {t:"scramble",id:"1d4",word:"daughter",img:"Daughter"},
   {t:"scramble",id:"1d5",word:"grandfather",img:"Grandfather"},
   {t:"scramble",id:"1d6",word:"niece",img:"Niece"}
  ]},
  {sub:"1D · Listen and write",noPrompt:true,d:"Tap 🔊 and write the word you hear.",items:[
   {t:"type",id:"1e1",say:"daughter",q:"",ans:["daughter"],e:"daughter /ˈdɔːtər/ = con gái (gh không đọc)."},
   {t:"type",id:"1e2",say:"nephew",q:"",ans:["nephew"],e:"nephew /ˈnefjuː/ = cháu trai."},
   {t:"type",id:"1e3",say:"husband",q:"",ans:["husband"],e:"husband /ˈhʌzbənd/ = chồng."},
   {t:"type",id:"1e4",say:"cousin",q:"",ans:["cousin"],e:"cousin /ˈkʌzn/ = anh chị em họ."},
   {t:"type",id:"1e5",say:"grandfather",q:"",ans:["grandfather","grandpa"],e:"grandfather /ˈɡrænfɑːðər/ = ông."},
   {t:"type",id:"1e6",say:"siblings",q:"",ans:["siblings"],e:"siblings /ˈsɪblɪŋz/ = anh chị em ruột."}
  ]},
  {sub:"I. Write these words in the correct group",d:"Where does it go? Drag each word into the correct column (or tap a word, then tap a column).",items:[
   {t:"sort",id:"1f",cols:["Male (Nam)","Female (Nữ)","Both (Cả 2)"],words:[{w:"Mum",c:1},{w:"Dad",c:0},{w:"Brother",c:0},{w:"Sister",c:1},{w:"Baby",c:2},{w:"Grandfather",c:0},{w:"Grandmother",c:1},{w:"Child",c:2},{w:"Daughter",c:1},{w:"Son",c:0},{w:"Aunt",c:1},{w:"Uncle",c:0},{w:"Cousin",c:2},{w:"Nephew",c:0},{w:"Niece",c:1}]}
  ]},
  {sub:"II. Match them up!",d:"Tap a sentence on the left, then tap the word that completes it on the right.",items:[
   {t:"match",id:"1g",left:["1. Your mum and dad are also called your ...","2. Your mum or dad's father is your ...","3. Your mum or dad's sister is your ...","4. Your brother or sister's son is your ...","5. Your mum or dad's mother is your ...","6. Your mum or dad's brother is your ...","7. Your brother or sister's daughter is your ...","8. Your aunt and uncle's children are your ..."],pairs:["parents","grandfather","aunt","nephew","grandmother","uncle","niece","cousins"]}
  ]},
  {sub:"1E · Translation",items:[
   {t:"mcq",id:"1h1",say:"My uncle lives in Da Nang with his wife and two sons.",q:"“My uncle lives in Da Nang with his wife and two sons.”",o:["Chú tôi sống ở Đà Nẵng cùng vợ và hai con trai.","Chú tôi sống ở Đà Nẵng cùng vợ và hai con gái.","Cậu tôi sống ở Đà Nẵng cùng chồng và hai con trai.","Chú tôi sống ở Đà Nẵng cùng bố mẹ và hai con trai."],a:0,e:"uncle = chú / bác / cậu; wife = vợ; son = con trai."},
   {t:"mcq",id:"1h2",say:"Her cousins visit their grandparents every Sunday.",q:"“Her cousins visit their grandparents every Sunday.”",o:["Các anh chị em họ của cô ấy thăm ông bà vào mỗi Chủ nhật.","Các anh chị em của cô ấy thăm bố mẹ vào mỗi Chủ nhật.","Các cháu của cô ấy thăm ông bà vào mỗi Chủ nhật.","Các anh chị em họ của cô ấy thăm ông bà vào mỗi thứ Bảy."],a:0,e:"cousins = anh chị em họ; grandparents = ông bà."},
   {t:"mcq",id:"1h3",say:"I have one older sister and two younger brothers.",q:"“I have one older sister and two younger brothers.”",o:["Tôi có một chị gái và hai em trai.","Tôi có một em gái và hai anh trai.","Tôi có hai chị gái và một em trai.","Tôi có một chị gái và hai em gái."],a:0,e:"older sister = chị gái; younger brother = em trai."},
   {t:"type",id:"1h4",q:"Bố của tôi là một bác sĩ.",ans:alt("My {father|dad|daddy} is a doctor"),hint:"father · doctor",e:"My father is a doctor."},
   {t:"type",id:"1h5",q:"Chị gái tôi có hai con gái.",ans:alt("My {older |elder |big |}sister has {two|2} daughters","My {older |elder |big |}sister has got {two|2} daughters"),hint:"older sister · daughters",e:"My older sister has two daughters."},
   {t:"type",id:"1h6",q:"Chú tôi là anh trai của bố tôi.",ans:alt("My uncle is my {father's|dad's|daddy's} brother","My uncle is {father's|dad's} {older |younger |}brother"),hint:"uncle · father's brother",e:"My uncle is my father's brother."},
   {t:"type",id:"1h7",q:"Cháu gái tôi năm tuổi.",ans:alt("My niece is {5|five}{ years old|}","My niece is {5|five}{ years old|} {now|}","My niece is a {5|five} year old girl"),hint:"niece · five",e:"My niece is five (years old)."},
   {t:"mcq",id:"1h8",say:"My aunt is a nurse. She works in a big hospital.",q:"“My aunt is a nurse. She works in a big hospital.”",o:["Dì tôi là y tá. Dì làm việc ở một bệnh viện lớn.","Dì tôi là bác sĩ. Dì làm việc ở một bệnh viện lớn.","Chị tôi là y tá. Chị làm việc ở một trường học lớn.","Dì tôi là y tá. Dì làm việc ở một phòng khám nhỏ."],a:0,e:"aunt = dì / cô; nurse = y tá – Bài 9 (Jobs)."},
   {t:"mcq",id:"1h9",say:"My grandfather is old, but he is very kind and funny.",q:"“My grandfather is old, but he is very kind and funny.”",o:["Ông tôi đã già nhưng ông rất tốt bụng và hài hước.","Ông tôi còn trẻ nhưng ông rất tốt bụng và hài hước.","Ông tôi đã già nên ông rất nghiêm khắc và buồn.","Bố tôi đã già nhưng ông rất tốt bụng và hài hước."],a:0,e:"old = già; kind = tốt bụng; funny = hài hước – Bài 11 (Common Adjectives)."},
   {t:"type",id:"1h10",q:"Chị gái tôi dậy lúc 6 giờ mỗi sáng.",ans:alt("My {older |elder |big |}sister {gets up|wakes up} at {6|six}{ o'clock|} {every|each} morning","My {older |elder |big |}sister {gets up|wakes up} {every|each} morning at {6|six}{ o'clock|}"),hint:"get up · at six",e:"My older sister gets up at six every morning. – Bài 10 (A typical day)."},
   {t:"type",id:"1h11",q:"Sinh nhật của mẹ tôi là ngày 20 tháng 5.",ans:alt("My {mother's|mom's|mum's|mommy's} birthday is {on |}{May 20th|May 20|20th May|20 May|the 20th of May|May the 20th|May twentieth|the twentieth of May}"),hint:"birthday · May 20th",e:"My mother's birthday is on May 20th. – Bài 5 (Dates)."},
   {t:"type",id:"1h12",q:"Ông bà tôi sống trong một ngôi nhà lớn.",ans:alt("My grandparents live in a {big|large} house","My grandparents live in a {big|large} home"),hint:"grandparents · live in a big house",e:"My grandparents live in a big house. – Bài 8 (My home)."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp: Sở hữu cách và đại từ",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"A's B = B của A (danh từ số ít thêm 's)",vi:"",ex:"Tom's father = bố của Tom."},
   {en:"As' B (danh từ số nhiều có -s thêm dấu ' )",vi:"",ex:"My friends' fathers are kind."},
   {en:"Subject (I, you, he…) đứng đầu câu, trước động từ",vi:"",ex:"I like coffee."},
   {en:"Object (me, you, him…) đứng sau động từ / giới từ",vi:"",ex:"He loves me."},
   {en:"Possessive adjective (my, your, his…) đứng trước danh từ",vi:"",ex:"This is my book."},
   {en:"Reflexive (myself, herself, ourselves…): chủ ngữ tự làm cho mình",vi:"",ex:"Anna hurt herself."}
  ]},
  {sub:"2A · Possessive case: choose the correct form",d:"Choose the correct possessive form for each blank.",items:[
   {t:"mcq",id:"2a1",q:"____ book is on the table. (John)",o:["John's","Johns'","John"],a:0,compact:true,e:"John số ít → John's."},
   {t:"mcq",id:"2a2",q:"We need to clean the ____ classroom. (students)",o:["student's","students'","students's"],a:1,compact:true,e:"students số nhiều có -s → students'."},
   {t:"mcq",id:"2a3",q:"They parked the ____ car in the garage. (parents)",o:["parent's","parents'","parents's"],a:1,compact:true,e:"parents → parents' (xe của bố mẹ)."},
   {t:"mcq",id:"2a4",q:"The cat is sleeping in the ____ new bed. (dog)",o:["dog's","dogs'","dogs"],a:0,compact:true,e:"dog số ít → dog's."},
   {t:"mcq",id:"2a5",q:"I can't find ____ glasses anywhere. (grandfather)",o:["grandfather's","grandfathers'","grandfathers"],a:0,compact:true,e:"grandfather số ít → grandfather's."},
   {t:"mcq",id:"2a6",q:"The ____ doll is cute. (girls)",o:["girl's","girls'","girls's"],a:1,compact:true,e:"girls số nhiều → girls'."},
   {t:"mcq",id:"2a7",q:"He doesn't like to share his ____ toys. (brother)",o:["brother's","brothers'","brothers"],a:0,compact:true,e:"brother số ít → brother's."},
   {t:"mcq",id:"2a8",q:"Her ____ jacket is in my backpack. (sister)",o:["sister's","sisters'","sister"],a:0,compact:true,e:"sister số ít → sister's."}
  ]},
  {sub:"III. Underline the correct answers",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2b1",q:"1. ______ love my family very much.",o:["I","Me"],a:0,compact:true,e:"Chủ ngữ đầu câu → I."},
   {t:"mcq",id:"2b2",q:"2. She is talking to ______ about her plan.",o:["he","him"],a:1,compact:true,e:"Sau giới từ to → tân ngữ him."},
   {t:"mcq",id:"2b3",q:"3. This is ______ book, not yours.",o:["my","mine"],a:0,compact:true,e:"Trước danh từ book → tính từ sở hữu my."},
   {t:"mcq",id:"2b4",q:"4. My brother and I made this cake by ______.",o:["our","ourselves"],a:1,compact:true,e:"by ourselves = tự chúng tôi làm."},
   {t:"mcq",id:"2b5",q:"5. The teacher gave ______ ______ homework yesterday. (we / us) (their / our)",o:["we – their","we – our","us – their","us – our"],a:3,compact:true,e:"gave us (tân ngữ) our homework (bài tập của chúng tôi)."},
   {t:"mcq",id:"2b6",q:"6. That car is not ______.",o:["their","theirs"],a:1,compact:true,e:"Không có danh từ phía sau → theirs (của họ)."},
   {t:"mcq",id:"2b7",q:"7. She looks at ______ in the mirror and smiles.",o:["herself","her","she","hers"],a:0,compact:true,e:"Cô ấy nhìn chính mình → herself."},
   {t:"mcq",id:"2b8",q:"8. John and Mary invite ______ to ______ house. (we / us / their / theirs / our / ours)",o:["we – their","us – their","us – theirs","us – ours"],a:1,compact:true,e:"invite us (tân ngữ) to their house (nhà của họ)."},
   {t:"mcq",id:"2b9",q:"9. The manager asks John for ______ number.",o:["he","him","himself","his"],a:3,compact:true,e:"Trước danh từ number → his."},
   {t:"mcq",id:"2b10",q:"10. Anna hurt ______ while playing.",o:["she","her","herself","we","us","our","ours"],a:2,compact:true,e:"Anna tự làm đau mình → herself."}
  ]},
  {sub:"2C · Write these sentences in English",d:"Write the sentence in English. Tap 💡 for a hint.",items:[
   {t:"type",id:"2c1",q:"Anh ấy là bạn trai của tôi.",ans:alt("He is my boyfriend","He's my boyfriend"),hint:"boyfriend",e:"He is my boyfriend."},
   {t:"type",id:"2c2",q:"Cô ấy gọi cho tôi.",ans:alt("She {calls|is calling|called|phones} me"),hint:"call · me",e:"She calls me."},
   {t:"type",id:"2c3",q:"Tôi thích ăn kem.",ans:alt("I {like|love} {eating|to eat} ice cream","I {like|love} ice cream"),hint:"like eating ice cream",e:"I like eating ice-cream."},
   {t:"type",id:"2c4",q:"Họ là sinh viên.",ans:alt("They are students","They're students"),hint:"students",e:"They are students."},
   {t:"type",id:"2c5",q:"Cặp của bạn rất đẹp.",ans:alt("Your {bag|backpack|schoolbag} is {very |so |really |}{nice|beautiful|pretty|lovely}"),hint:"Your bag · nice",e:"Your bag is very nice."}
  ]},
  {sub:"2D · Say it in English: possessive case",d:"Choose the correct English for the Vietnamese.",items:[
   {t:"mcq",id:"2d1",q:"Bố của Tom",o:["Tom's father","Toms' father","Tom father's"],a:0,compact:true,e:"A's B: Tom's father."},
   {t:"mcq",id:"2d2",q:"Bố của các bạn tôi",o:["My friend's fathers","My friends' fathers","My friends fathers'"],a:1,compact:true,e:"Bạn (số nhiều) → friends', sau đó B: fathers."},
   {t:"mcq",id:"2d3",q:"Mẹ của Anna là y tá.",o:["Anna's mother is a nurse.","Anna mother's is a nurse.","Annas' mother is a nurse."],a:0,compact:true,e:"Anna's mother is a nurse."},
   {t:"mcq",id:"2d4",q:"Phòng của các con tôi",o:["My children's room","My childrens' room","My children room's"],a:0,compact:true,e:"children không có -s nên thêm 's: children's."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Barbara's Birthday",tvi:"Nghe: Sinh nhật của Barbara",tag:"Nghe",short:"Listening",blocks:[
  {sub:"IV. Listening a: Who are the people?",d:"Barbara is with her French friend Camille. It's Barbara's birthday. Look at the names in her birthday card. Then listen. Who are the people? Write ONE word in each gap.",audioTitle:"🎧 Listen:",audio:[{label:"Barbara's birthday card",src:"audio/barbara_birthday.mp3"}],images:[{src:"birthday_card.jpg",alt:"Barbara and Camille with the birthday card"}],items:[
   {t:"type",id:"3a1",q:"1. Matt is Barbara's ____.",ans:["brother"],hint:"anh / em trai",e:"“Yes, he's my brother.” – Matt is Barbara's brother."},
   {t:"type",id:"3a2",q:"2. Kat is Matt's ____.",ans:["girlfriend"],hint:"bạn gái",e:"“Kat's his girlfriend.” – Kat is Matt's girlfriend."},
   {t:"type",id:"3a3",q:"3. Leila is ____'s wife.",ans:["tom"],hint:"tên một người",e:"“Leila's my brother Tom's wife.” – Leila is Tom's wife."},
   {t:"type",id:"3a4",q:"4. Silvia is Barbara's ____.",ans:["sister"],hint:"chị / em gái",e:"“She's my sister.” – Silvia is Barbara's sister."},
   {t:"type",id:"3a5",q:"5. Luke is ____'s ...",ans:["silvia","sylvia"],hint:"tên một người",e:"“Is Luke her husband? – No, he's her boyfriend.” – Luke is Silvia's boyfriend."},
   {t:"type",id:"3a6",q:"5. ... Luke is Silvia's ____.",ans:["boyfriend"],hint:"bạn trai",e:"They aren't married → boyfriend."}
  ]},
  {sub:"IV. Listening b: Listen again. Answer the questions.",d:"Listen again and write the answers.",audioTitle:"🎧 Listen:",audio:[{label:"Barbara's birthday card",src:"audio/barbara_birthday.mp3"}],items:[
   {t:"type",id:"3b1",q:"1. How old are Matt and Silvia?",ans:alt("Matt is {30|thirty} and Silvia is {26|twenty-six|twenty six}","Matt is {30|thirty}, Silvia is {26|twenty-six|twenty six}","Matt is {30|thirty}. Silvia is {26|twenty-six|twenty six}","Silvia is {26|twenty-six|twenty six} and Matt is {30|thirty}","Matt {30|thirty} Silvia {26|twenty-six|twenty six}","Matt is {30|thirty} years old and Silvia is {26|twenty-six|twenty six} years old","They are {30|thirty} and {26|twenty-six|twenty six}","He is {30|thirty} and she is {26|twenty-six|twenty six}","{30|thirty} and {26|twenty-six|twenty six}"),hint:"Matt is … and Silvia is …",e:"Matt is 30. Silvia is 26."},
   {t:"type",id:"3b2",q:"2. Who are Aisha and Max?",ans:alt("Aisha is {Tom and Leila's|Tom's|Leila's|their} daughter and Max is {Barbara's|her} dog","Aisha is {Tom and Leila's|Tom's|Leila's|their} daughter and Max is a dog","Aisha is {Tom and Leila's|Tom's|Leila's|their} daughter. Max is {Barbara's|her|a} dog","Aisha is Barbara's niece and Max is {Barbara's|her|a} dog","Aisha is a baby and Max is {Barbara's|her|a} dog","Aisha is the baby and Max is {Barbara's|her|a} dog","Aisha is a baby. Max is {Barbara's|her|a} dog"),hint:"Aisha is … and Max is …",e:"Aisha is Tom and Leila's baby daughter. Max is Barbara's dog."}
  ]},
  {sub:"3C · Listen to the difference between the numbers",noPrompt:true,d:"Tap 🔊 and choose the number you hear.",items:[
   {t:"mcq",id:"3d1",q:"",say:"thirteen",o:["13","30"],a:0,compact:true,e:"thirteen = 13 (nhấn âm cuối: thir-TEEN); thirty = 30 (nhấn âm đầu: THIR-ty)."},
   {t:"mcq",id:"3d2",q:"",say:"forty",o:["14","40"],a:1,compact:true,e:"forty = 40; fourteen = 14."},
   {t:"mcq",id:"3d3",q:"",say:"fifteen",o:["15","50"],a:0,compact:true,e:"fifteen = 15; fifty = 50."},
   {t:"mcq",id:"3d4",q:"",say:"sixty",o:["16","60"],a:1,compact:true,e:"sixty = 60; sixteen = 16."},
   {t:"mcq",id:"3d5",q:"",say:"seventeen",o:["17","70"],a:0,compact:true,e:"seventeen = 17; seventy = 70."},
   {t:"mcq",id:"3d6",q:"",say:"eighty",o:["18","80"],a:1,compact:true,e:"eighty = 80; eighteen = 18."},
   {t:"mcq",id:"3d7",q:"",say:"nineteen",o:["19","90"],a:0,compact:true,e:"nineteen = 19; ninety = 90."}
  ]},
  {sub:"3D · Listen and write the numbers",d:"Tap 🔊 and write the numbers (use digits).",items:[
   {t:"type",id:"3e1",say:"Zero two zero, seven nine four, six oh four one five.",q:"📞 020 794 ____",ans:["60415","6 0 4 1 5"],e:"six oh four one five = 60415 (oh = 0)."},
   {t:"type",id:"3e2",say:"Fifty-seven King Street.",q:"____ King Street",ans:["57"],e:"fifty-seven = 57."},
   {t:"type",id:"3e3",say:"Age: thirty-nine.",q:"Age: ____",ans:["39"],e:"thirty-nine = 39."},
   {t:"type",id:"3e4",say:"james dot eighty-five at ukmail dot com",q:"james.____@ukmail.com",ans:["85"],e:"eighty-five = 85."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading and Sentences",tvi:"Đọc hiểu và viết câu",tag:"Trung bình",short:"Reading",blocks:[
  {sub:"Tom's family",d:"Hello! My name is Tom. I am 33 years old and I live in Manchester with my wife, Leila, and our daughter, Aisha. Aisha is a baby. She is one year old.\n\nI have a big family. I have one younger brother, Matt, and two younger sisters, Silvia and Barbara. Matt's girlfriend is Kat. Silvia's boyfriend is Luke. They aren't married. Barbara is the youngest. She is 22 and she has a dog, Max.\n\nMy parents live in London. My mother is a nurse and my father is a driver. Aisha is their first grandchild. On Sunday, we often have lunch at my parents' house. Aisha loves her grandparents very much!"},
  {sub:"4A · Questions",d:"Read the text and choose the correct answer.",items:[
   {t:"mcq",id:"4a1",q:"How old is Aisha?",o:["One year old","Three years old","Twenty-two"],a:0,compact:true,e:"“She is one year old.”"},
   {t:"mcq",id:"4a2",q:"Who is Matt?",o:["Tom's brother","Tom's cousin","Tom's father"],a:0,compact:true,e:"“I have one younger brother, Matt.”"},
   {t:"mcq",id:"4a3",q:"Who is Luke?",o:["Silvia's husband","Silvia's boyfriend","Barbara's brother"],a:1,compact:true,e:"“Silvia's boyfriend is Luke. They aren't married.”"},
   {t:"mcq",id:"4a4",q:"Who is the youngest?",o:["Matt","Silvia","Barbara"],a:2,compact:true,e:"“Barbara is the youngest. She is 22.”"},
   {t:"mcq",id:"4a5",q:"Where do Tom's parents live?",o:["In Manchester","In London","In Hanoi"],a:1,compact:true,e:"“My parents live in London.”"},
   {t:"mcq",id:"4a6",q:"What is Tom's mother's job?",o:["A driver","A teacher","A nurse"],a:2,compact:true,e:"“My mother is a nurse.”"},
   {t:"mcq",id:"4a7",q:"Aisha is Tom's parents' first ____.",o:["grandchild","child","niece"],a:0,compact:true,e:"Aisha là con của Tom → cháu (grandchild) của bố mẹ Tom."},
   {t:"mcq",id:"4a8",q:"What do they often do on Sunday?",o:["They go shopping.","They have lunch at Tom's parents' house.","They visit Max."],a:1,compact:true,e:"“On Sunday, we often have lunch at my parents' house.”"}
  ]},
  {sub:"4B · Who is who?",d:"Look at Barbara's family. Choose the correct word.",items:[
   {t:"mcq",id:"4b1",q:"Tom is Barbara's ____.",o:["brother","uncle","cousin"],a:0,compact:true,e:"Tom is Barbara's brother."},
   {t:"mcq",id:"4b2",q:"Leila is Barbara's ____.",o:["sister","sister-in-law","niece"],a:1,compact:true,e:"Leila = vợ của anh trai → sister-in-law."},
   {t:"mcq",id:"4b3",q:"Aisha is Barbara's ____.",o:["daughter","cousin","niece"],a:2,compact:true,e:"Aisha = con gái của anh trai → niece."},
   {t:"mcq",id:"4b4",q:"Barbara is Aisha's ____.",o:["aunt","mother","cousin"],a:0,compact:true,e:"Barbara = chị / em gái của bố Aisha → aunt."},
   {t:"mcq",id:"4b5",q:"Matt is Aisha's ____.",o:["uncle","nephew","brother"],a:0,compact:true,e:"Matt = em trai của bố Aisha → uncle."},
   {t:"mcq",id:"4b6",q:"Tom's mother is Aisha's ____.",o:["aunt","grandmother","mother-in-law"],a:1,compact:true,e:"Mẹ của bố Aisha → grandmother."}
  ]},
  {sub:"4C · Sentence order",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"4c1",w:["have","I","two sisters","and one brother."],ans:"I have two sisters and one brother.",e:"I have + số lượng + danh từ."},
   {t:"order",id:"4c2",w:["Tom's","a","father's","doctor."],ans:"Tom's father's a doctor.",e:"Tom's father's = Tom's father + is."},
   {t:"order",id:"4c3",w:["any","Do you","brothers","or sisters?","have"],ans:"Do you have any brothers or sisters?",e:"Do you have any …?"},
   {t:"order",id:"4c4",w:["live","I","my parents.","with"],ans:"I live with my parents.",e:"live with + người."},
   {t:"order",id:"4c5",w:["My","kind.","friends'","are","fathers"],ans:"My friends' fathers are kind.",e:"friends' = của các bạn."},
   {t:"order",id:"4c6",w:["her","She","grandparents","visits","every Sunday."],ans:"She visits her grandparents every Sunday.",e:"She + V-s; her = của cô ấy."}
  ]},
  {sub:"4D · Complete the conversation",d:"Ben and Anna are talking about their families. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"4d1",q:"Ben: How many ____ are there in your family?",ans:["people"],hint:"người",e:"How many people are there in your family?"},
   {t:"type",id:"4d2",q:"Anna: There are four. My parents, my brother and ____.",ans:["me"],hint:"tôi (tân ngữ)",e:"my brother and me."},
   {t:"type",id:"4d3",q:"Ben: Do you have any ____ or sisters?",ans:["brothers","brother"],hint:"anh em trai",e:"Do you have any brothers or sisters?"},
   {t:"type",id:"4d4",q:"Anna: Yes, I have one older ____, Minh.",ans:["brother"],hint:"anh trai",e:"one older brother."},
   {t:"type",id:"4d5",q:"Ben: What is your ____'s name? (bố của bạn)",ans:["father","dad","father's","fathers"],hint:"bố",e:"What is your father's name?"},
   {t:"type",id:"4d6",q:"Anna: ____ name is Hung. He is a driver.",ans:["his"],hint:"của anh ấy",e:"His name is Hung."},
   {t:"type",id:"4d7",q:"Ben: Who are you ____ to in your family?",ans:["closest"],hint:"thân nhất",e:"Who are you closest to in your family?"},
   {t:"type",id:"4d8",q:"Anna: My mother. We cook dinner ____.",ans:["together"],hint:"cùng nhau",e:"We cook dinner together."}
  ]}
 ]},

 {id:"p5",c:"peach",n:"5",t:"Speaking: My Family",tvi:"Nói: Gia đình của tôi",tag:"Nói",short:"Speaking",blocks:[
  {sub:"5A · Discussion: Team 1",d:"Answer each question with 2–3 sentences. Don't read from paper. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5a1",say:"How many people are there in your family?",q:"How many people are there in your family?",model:["There are five people in my family: my parents, my brother, my sister and me.","There are four people in my family. I live with my husband and our daughter."]},
   {t:"speak",id:"5a2",say:"Do you have any brothers or sisters?",q:"Do you have any brothers or sisters?",model:["Yes, I have one older brother and one younger sister.","No, I don't. I'm an only child."]},
   {t:"speak",id:"5a3",say:"What is your father's name?",q:"What is your father's name?",model:["My father's name is Hung. He is fifty-five years old.","My father's name is Nam. He is a driver."]},
   {t:"speak",id:"5a4",say:"Who are you closest to in your family? Why?",q:"Who are you closest to in your family? Why?",model:["I'm closest to my mother because she always listens to me.","I'm closest to my sister. We are the same age and we often go shopping together."]}
  ]},
  {sub:"5B · Discussion: Team 2",d:"Answer each question with 2–3 sentences. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5b1",say:"Do you live with your parents?",q:"Do you live with your parents?",model:["Yes, I do. I live with my parents and my younger brother.","No, I don't. I live with my husband and my children."]},
   {t:"speak",id:"5b2",say:"Who cooks dinner in your family?",q:"Who cooks dinner in your family?",model:["My mother cooks dinner. My father often washes the dishes.","I usually cook dinner, and my husband helps me."]},
   {t:"speak",id:"5b3",say:"What do you usually do with your family?",q:"What do you usually do with your family?",model:["We usually have dinner together and watch TV.","On the weekend, we go to the park or visit my grandparents."]},
   {t:"speak",id:"5b4",say:"What is your favorite family activity? Why?",q:"What is your favorite family activity? Why?",model:["My favorite activity is a family trip, because we can relax together.","I like cooking with my mother because it's fun."]}
  ]},
  {sub:"5C · Discussion: Team 3",d:"Answer each question with 2–3 sentences. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5c1",say:"Do you have a big or small family?",q:"Do you have a big or small family?",model:["I have a big family. I have many aunts, uncles and cousins.","I have a small family. There are only three people."]},
   {t:"speak",id:"5c2",say:"Where does your family live?",q:"Where does your family live?",model:["My family lives in Ho Chi Minh City. My grandparents live in the countryside.","My parents live in Da Nang, and my brother lives in Hanoi."]},
   {t:"speak",id:"5c3",say:"Who is the funniest person in your family?",q:"Who is the funniest person in your family?",model:["My uncle is the funniest person. He always tells jokes.","My little brother is the funniest. He makes everyone laugh."]},
   {t:"speak",id:"5c4",say:"If you have a free day, what do you want to do with your family? Why?",q:"If you have a free day, what do you want to do with your family? Why?",model:["I want to go to the beach with my family because we all love swimming.","I want to have lunch with my grandparents, because I miss them."]}
  ]},
  {sub:"5D · Read out loud",d:"Read each sentence out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5d1",say:"My uncle is my father's brother.",q:"My uncle is my father's brother.",model:["My uncle is my father's brother."]},
   {t:"speak",id:"5d2",say:"My cousins live next to my grandparents' house.",q:"My cousins live next to my grandparents' house.",model:["My cousins live next to my grandparents' house."]},
   {t:"speak",id:"5d3",say:"Tom's father's a doctor, and my friends' fathers are kind.",q:"Tom's father's a doctor, and my friends' fathers are kind.",model:["Tom's father's a doctor, and my friends' fathers are kind."]},
   {t:"speak",id:"5d4",say:"I love my family very much.",q:"I love my family very much.",model:["I love my family very much."]}
  ]},
  {sub:"5E · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"5e1",q:"Anh ấy là bạn trai của tôi.",model:["He is my boyfriend."]},
   {t:"speak",id:"5e2",q:"Cô ấy gọi cho tôi.",model:["She calls me."]},
   {t:"speak",id:"5e3",q:"Bố của Tom là bác sĩ.",model:["Tom's father is a doctor.","Tom's father's a doctor."]},
   {t:"speak",id:"5e4",q:"Tôi có hai chị gái và một em trai.",model:["I have two older sisters and one younger brother."]}
  ]}
 ]},

 {id:"p6",c:"sky",n:"6",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"6A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"6B · British vs American English",d:"Both are correct.",table:{head:["British English","American English","Nghĩa"],rows:[
   ["mum","mom","mẹ"],
   ["granny / nan","grandma","bà"],
   ["auntie","aunt","cô, dì"],
   ["nappy","diaper","tã em bé"]
  ]}},
  {sub:"6C · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"6c1",q:"You want to ask a new friend about his family.",qvi:"Bạn muốn hỏi bạn mới về gia đình của anh ấy.",o:["How many people are there in your family?","How many people your family have?","Your family how many people?"],a:0,e:"How many people are there in your family?"},
   {t:"mcq",id:"6c2",q:"You want to know if your colleague has any brothers or sisters.",qvi:"Bạn muốn biết đồng nghiệp có anh chị em không.",o:["Do you have any brothers or sisters?","Have you any brothers or sisters?","Are you have brothers or sisters?"],a:0,e:"Do you have any brothers or sisters?"},
   {t:"mcq",id:"6c3",q:"Someone asks: “Is Luke her husband?” Luke is Silvia's boyfriend.",qvi:"Luke là bạn trai của Silvia, chưa cưới.",o:["No, he's her boyfriend.","No, he's her brother-in-law.","Yes, he's her father."],a:0,e:"No, he's her boyfriend. They aren't married."},
   {t:"mcq",id:"6c4",q:"You want to say that Tom's brother is a teacher.",qvi:"Bạn muốn nói anh trai của Tom là giáo viên.",o:["Tom's brother is a teacher.","Tom brother's is a teacher.","Toms' brother is a teacher."],a:0,e:"Tom's brother is a teacher."},
   {t:"mcq",id:"6c5",q:"A friend asks who cooks dinner in your family. Your mother cooks.",qvi:"Mẹ bạn nấu bữa tối.",o:["My mother does.","My mother is cooking dinner is.","Mother me does."],a:0,e:"My mother does. (does thay cho cooks dinner)"}
  ]}
 ]},

 {id:"p7",c:"lemon",n:"7",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"7A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"7a1",s:"Me love my family very much.",bad:0,fix:"I love my family very much.",e:"Chủ ngữ → I (không dùng me)."},
   {t:"err",id:"7a2",s:"She is talking to he about her plan.",bad:4,fix:"She is talking to him about her plan.",e:"Sau giới từ to → him."},
   {t:"err",id:"7a3",s:"That car is not their.",bad:4,fix:"That car is not theirs.",e:"Không có danh từ phía sau → theirs."},
   {t:"err",id:"7a4",s:"My friend's fathers are kind.",bad:1,fix:"My friends' fathers are kind.",e:"Nhiều bạn → friends'."},
   {t:"err",id:"7a5",s:"Anna hurt her while playing.",bad:2,fix:"Anna hurt herself while playing.",e:"Tự làm đau mình → herself."}
  ]},
  {sub:"7B · Choose the best word",d:"Choose the best word for each sentence.",items:[
   {t:"mcq",id:"7b1",q:"My brother and my sister are my ____.",o:["siblings","cousins","parents"],a:0,compact:true,e:"siblings = anh chị em ruột."},
   {t:"mcq",id:"7b2",q:"My father's brother's son is my ____.",o:["nephew","cousin","uncle"],a:1,compact:true,e:"Con của chú / bác = cousin."},
   {t:"mcq",id:"7b3",q:"My husband's mother is my ____.",o:["mother-in-law","step mother","aunt"],a:0,compact:true,e:"Mẹ của chồng = mother-in-law."},
   {t:"mcq",id:"7b4",q:"My mother married again. Her new husband is my ____.",o:["father-in-law","step father","uncle"],a:1,compact:true,e:"Bố dượng = step father."}
  ]},
  {sub:"7C · Natural responses",d:"Choose the most natural answer.",items:[
   {t:"mcq",id:"7c1",who:"Camille",line:"Is Matt your brother?",o:["Yes, he's my brother.","Yes, I'm brother.","Yes, he is brother my."],a:0,e:"Yes, he's my brother."},
   {t:"mcq",id:"7c2",who:"Ben",line:"Do you have any brothers or sisters?",o:["I have one sister.","I am one sister.","I there is one sister."],a:0,e:"I have one sister."},
   {t:"mcq",id:"7c3",who:"Ben",line:"Who are you closest to?",o:["I'm closest to my grandmother.","I closest my grandmother.","My grandmother closest I."],a:0,e:"I'm closest to my grandmother."}
  ]},
  {sub:"7D · Writing: My family",d:"Write 50–80 words about your family. Use the notes below. Your teacher will mark this part.",items:[
   {t:"free",id:"7d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["How many people are there in your family? · Gia đình bạn có bao nhiêu người","Who are they? (my father, my mother, my brother, my sister…) · Họ là ai","Names, ages and jobs · Tên, tuổi và nghề nghiệp","Who are you closest to? Why? · Bạn thân với ai nhất? Tại sao?"],model:"There are five people in my family: my parents, my older brother, my younger sister and me. My father is a driver and my mother is a nurse. My brother is twenty-five. He is an engineer. My sister is a student. I'm closest to my mother because she always listens to me. On Sunday, we often have lunch at my grandparents' house. I love my family very much."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["6"] = { id:"6", title:"Lesson 6: Family members", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|grandmother": "lessons/6/tts/d66afcb0c81a.m.mp3",
"0|my grandmother lives with us.": "lessons/6/tts/6dd04d5800cb.m.mp3",
"0|grandfather": "lessons/6/tts/56639e50f114.m.mp3",
"0|my grandfather is seventy years old.": "lessons/6/tts/108993b7b5a8.m.mp3",
"0|grandparents": "lessons/6/tts/ba685d49ee7d.m.mp3",
"0|i visit my grandparents every sunday.": "lessons/6/tts/b7f798f32f3d.m.mp3",
"0|mother": "lessons/6/tts/01e5ac37cf8b.m.mp3",
"0|my mother cooks dinner every day.": "lessons/6/tts/25e4c595ebce.m.mp3",
"0|father": "lessons/6/tts/b0d590988aa8.m.mp3",
"0|my father works in a bank.": "lessons/6/tts/7d21440c5edf.m.mp3",
"0|parents": "lessons/6/tts/f45891a9f68b.m.mp3",
"0|i live with my parents.": "lessons/6/tts/ad6033378c36.m.mp3",
"0|uncle": "lessons/6/tts/c26c070e5198.m.mp3",
"0|my uncle is my father's brother.": "lessons/6/tts/c11a88719bc4.m.mp3",
"0|aunt": "lessons/6/tts/b624fb7d53f6.m.mp3",
"0|my aunt lives in da nang.": "lessons/6/tts/85a215ddc9e3.m.mp3",
"0|son": "lessons/6/tts/960d6116fece.m.mp3",
"0|they have one son and two daughters.": "lessons/6/tts/32433ddd2f15.m.mp3",
"0|daughter": "lessons/6/tts/a867b3a523bd.m.mp3",
"0|her daughter is five years old.": "lessons/6/tts/018014911eeb.m.mp3",
"0|child. children.": "lessons/6/tts/738cce5b2801.m.mp3",
"0|do you have any children?": "lessons/6/tts/2494d944ab7f.m.mp3",
"0|cousin": "lessons/6/tts/349fa46ec1cd.m.mp3",
"0|my cousins live next to my house.": "lessons/6/tts/47a889329d51.m.mp3",
"0|sister": "lessons/6/tts/b80a03757a7e.m.mp3",
"0|i have one older sister.": "lessons/6/tts/456ccf56e5ce.m.mp3",
"0|brother": "lessons/6/tts/c1faeccc6138.m.mp3",
"0|my younger brother is a student.": "lessons/6/tts/90fc715e870d.m.mp3",
"0|siblings": "lessons/6/tts/d44821d3afe2.m.mp3",
"0|i have three siblings.": "lessons/6/tts/8713aa98e621.m.mp3",
"0|husband": "lessons/6/tts/9681b84f89c9.m.mp3",
"0|her husband is a doctor.": "lessons/6/tts/bf1beb4b49c9.m.mp3",
"0|wife": "lessons/6/tts/92a08267b5df.m.mp3",
"0|his wife works at a school.": "lessons/6/tts/f05f3eab1cec.m.mp3",
"0|nephew": "lessons/6/tts/fbbbd49867e2.m.mp3",
"0|my nephew is two years old.": "lessons/6/tts/43dc6453607c.m.mp3",
"0|niece": "lessons/6/tts/19d229db8033.m.mp3",
"0|my niece loves her teddy bear.": "lessons/6/tts/d3ecf8c812ab.m.mp3",
"0|brother in law": "lessons/6/tts/3e0b0a226049.m.mp3",
"0|my brother-in-law is an engineer.": "lessons/6/tts/e7a76045a39d.m.mp3",
"0|sister in law": "lessons/6/tts/8351a4e3f2f7.m.mp3",
"0|my sister-in-law is very kind.": "lessons/6/tts/de1f5926b861.m.mp3",
"0|father in law": "lessons/6/tts/c757a5fa2560.m.mp3",
"0|my father-in-law likes fishing.": "lessons/6/tts/53bd506d7c79.m.mp3",
"0|mother in law": "lessons/6/tts/ce503095dafb.m.mp3",
"0|my mother-in-law cooks very well.": "lessons/6/tts/eb41cd9ca227.m.mp3",
"0|step father": "lessons/6/tts/edc5085d1211.m.mp3",
"0|my step father is kind to me.": "lessons/6/tts/95e3323973df.m.mp3",
"0|step mother": "lessons/6/tts/d950b63cf8e6.m.mp3",
"0|her step mother is a teacher.": "lessons/6/tts/768e1a6e4f3c.m.mp3",
"0|step sister. step brother.": "lessons/6/tts/2b68f63a5f17.m.mp3",
"0|i have a step sister. her father is my step father.": "lessons/6/tts/cebd290d9703.m.mp3",
"0|half sister. half brother.": "lessons/6/tts/c0e8a322b379.m.mp3",
"0|he is my half brother. we have the same mother.": "lessons/6/tts/e0cdf10c21d0.m.mp3",
"0|tom's father = bố của tom": "lessons/6/tts/615327bb3843.m.mp3",
"0|tom's father's a doctor. (…'s father + is)": "lessons/6/tts/d997da2dceb7.m.mp3",
"0|my friends' fathers = bố của các bạn tôi": "lessons/6/tts/c741256baffd.m.mp3",
"0|my friends' fathers are kind.": "lessons/6/tts/2da67f5f9ee5.m.mp3",
"0|the students' classroom = lớp học của các học sinh": "lessons/6/tts/a83ee22709e6.m.mp3",
"0|the children's room": "lessons/6/tts/0e05e9efda4a.m.mp3",
"0|the women's bags": "lessons/6/tts/49e35f52d68a.m.mp3",
"0|how many people are there in your family?": "lessons/6/tts/e10aabd7df88.m.mp3",
"1|there are five. my parents, my brother, my sister and me.": "lessons/6/tts/e0b3453a0f98.f.mp3",
"0|do you have any brothers or sisters?": "lessons/6/tts/fec27d6871fb.m.mp3",
"1|yes, i have one older brother and one younger sister.": "lessons/6/tts/05ce1ec0337f.f.mp3",
"0|who are you closest to in your family?": "lessons/6/tts/3174dd672d39.m.mp3",
"1|my sister. we often go shopping together on the weekend.": "lessons/6/tts/ed9afe2e6223.f.mp3",
"0|i have two older sisters and one younger brother.": "lessons/6/tts/cb2011a69734.m.mp3",
"0|do you live with your parents?": "lessons/6/tts/049f51e45957.m.mp3",
"0|who cooks dinner in your family?": "lessons/6/tts/365aad3e0908.m.mp3",
"0|do you have a big or small family?": "lessons/6/tts/1b292f35f334.m.mp3",
"0|what do you usually do with your family?": "lessons/6/tts/4740a8e1d42e.m.mp3",
"0|who is the funniest person in your family?": "lessons/6/tts/c1362835d930.m.mp3",
"0|how old is your grandma?": "lessons/6/tts/23245f9001d3.m.mp3",
"0|they got married last year.": "lessons/6/tts/f15628049aa5.m.mp3",
"0|mother-in-law": "lessons/6/tts/ad50d199a9ef.m.mp3",
"0|cousins": "lessons/6/tts/d2a7653dcb8a.m.mp3",
"0|my uncle lives in da nang with his wife and two sons.": "lessons/6/tts/3692537ccf54.m.mp3",
"0|her cousins visit their grandparents every sunday.": "lessons/6/tts/0b29e25fdcac.m.mp3",
"0|i have one older sister and two younger brothers.": "lessons/6/tts/d2f00b1b6e7f.m.mp3",
"0|my aunt is a nurse. she works in a big hospital.": "lessons/6/tts/8aee3fc8e6df.m.mp3",
"0|my grandfather is old, but he is very kind and funny.": "lessons/6/tts/059013b82dad.m.mp3",
"0|tom's father = bố của tom.": "lessons/6/tts/bcd3c0851334.m.mp3",
"0|i like coffee.": "lessons/6/tts/ccaea664c2ed.m.mp3",
"0|he loves me.": "lessons/6/tts/6e4db9ae4211.m.mp3",
"0|this is my book.": "lessons/6/tts/5c2503346ccc.m.mp3",
"0|anna hurt herself.": "lessons/6/tts/c3d274d860ae.m.mp3",
"0|thirteen": "lessons/6/tts/5d63f70a31dc.m.mp3",
"0|forty": "lessons/6/tts/09b3a23eef8e.m.mp3",
"0|fifteen": "lessons/6/tts/d96a418b0d58.m.mp3",
"0|sixty": "lessons/6/tts/503c15213236.m.mp3",
"0|seventeen": "lessons/6/tts/79e1e30bd3f7.m.mp3",
"0|eighty": "lessons/6/tts/a8620bd2ebfa.m.mp3",
"0|nineteen": "lessons/6/tts/3712e4af908e.m.mp3",
"0|zero two zero, seven nine four, six oh four one five.": "lessons/6/tts/d88174eb35c5.m.mp3",
"0|fifty-seven king street.": "lessons/6/tts/43b4bf598b05.m.mp3",
"0|age: thirty-nine.": "lessons/6/tts/7419cd27c326.m.mp3",
"0|james dot eighty-five at ukmail dot com": "lessons/6/tts/2b440b4f8911.m.mp3",
"0|there are five people in my family: my parents, my brother, my sister and me.": "lessons/6/tts/e6c15bdf3b97.m.mp3",
"0|there are four people in my family. i live with my husband and our daughter.": "lessons/6/tts/2a8409b82959.m.mp3",
"0|yes, i have one older brother and one younger sister.": "lessons/6/tts/c29ffd7da99e.m.mp3",
"0|no, i don't. i'm an only child.": "lessons/6/tts/20d88e7827d7.m.mp3",
"0|what is your father's name?": "lessons/6/tts/2193b6935431.m.mp3",
"0|my father's name is hung. he is fifty-five years old.": "lessons/6/tts/9df930b6a7dd.m.mp3",
"0|my father's name is nam. he is a driver.": "lessons/6/tts/8188094e5953.m.mp3",
"0|who are you closest to in your family? why?": "lessons/6/tts/f73c70d330a8.m.mp3",
"0|i'm closest to my mother because she always listens to me.": "lessons/6/tts/2d04f3ac99e1.m.mp3",
"0|i'm closest to my sister. we are the same age and we often go shopping together.": "lessons/6/tts/2929bde9ea55.m.mp3",
"0|yes, i do. i live with my parents and my younger brother.": "lessons/6/tts/965cee03d64b.m.mp3",
"0|no, i don't. i live with my husband and my children.": "lessons/6/tts/b61805a0b94d.m.mp3",
"0|my mother cooks dinner. my father often washes the dishes.": "lessons/6/tts/134382b6b4f5.m.mp3",
"0|i usually cook dinner, and my husband helps me.": "lessons/6/tts/434ec3dd7408.m.mp3",
"0|we usually have dinner together and watch tv.": "lessons/6/tts/30f4e1231476.m.mp3",
"0|on the weekend, we go to the park or visit my grandparents.": "lessons/6/tts/a7d526543895.m.mp3",
"0|what is your favorite family activity? why?": "lessons/6/tts/b81fe464f207.m.mp3",
"0|my favorite activity is a family trip, because we can relax together.": "lessons/6/tts/c2dccc4e9755.m.mp3",
"0|i like cooking with my mother because it's fun.": "lessons/6/tts/e1a69b9c3885.m.mp3",
"0|i have a big family. i have many aunts, uncles and cousins.": "lessons/6/tts/6d85a306b025.m.mp3",
"0|i have a small family. there are only three people.": "lessons/6/tts/9daf7cf112f5.m.mp3",
"0|where does your family live?": "lessons/6/tts/b5b2f188bebe.m.mp3",
"0|my family lives in ho chi minh city. my grandparents live in the countryside.": "lessons/6/tts/1cd2fa0a4da1.m.mp3",
"0|my parents live in da nang, and my brother lives in hanoi.": "lessons/6/tts/4c1ec861129b.m.mp3",
"0|my uncle is the funniest person. he always tells jokes.": "lessons/6/tts/eda9cb64b3d9.m.mp3",
"0|my little brother is the funniest. he makes everyone laugh.": "lessons/6/tts/5a4a43ad8b6a.m.mp3",
"0|if you have a free day, what do you want to do with your family? why?": "lessons/6/tts/65fdf4c54e28.m.mp3",
"0|i want to go to the beach with my family because we all love swimming.": "lessons/6/tts/a50655356388.m.mp3",
"0|i want to have lunch with my grandparents, because i miss them.": "lessons/6/tts/b9479e31e339.m.mp3",
"0|my cousins live next to my grandparents' house.": "lessons/6/tts/28a9cfc59a61.m.mp3",
"0|tom's father's a doctor, and my friends' fathers are kind.": "lessons/6/tts/eca316a5db80.m.mp3",
"0|i love my family very much.": "lessons/6/tts/dd683ddaadfb.m.mp3",
"0|he is my boyfriend.": "lessons/6/tts/a266b45803d0.m.mp3",
"0|she calls me.": "lessons/6/tts/34c950b9aa88.m.mp3",
"0|tom's father is a doctor.": "lessons/6/tts/d23f401a44af.m.mp3",
"0|tom's father's a doctor.": "lessons/6/tts/8536f27baa17.m.mp3",
"0|she is talking to him about her plan.": "lessons/6/tts/59d7a9010134.m.mp3",
"0|that car is not theirs.": "lessons/6/tts/1af9347f5594.m.mp3",
"0|anna hurt herself while playing.": "lessons/6/tts/54cd23d018ff.m.mp3",
"0|there are five people in my family: my parents, my older brother, my younger sister and me. my father is a driver and my mother is a nurse. my brother is twenty-five. he is an engineer. my sister is a student. i'm closest to my mother because she always listens to me. on sunday, we often have lunch at my grandparents' house. i love my family very much.": "lessons/6/tts/7b3bfc555759.m.mp3"
});
/* TTS-CLIPS-END */
