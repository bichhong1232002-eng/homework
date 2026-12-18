/* ====== DỮ LIỆU BÀI 11 · COMMON ADJECTIVES ======
   Nội dung slide: phát âm /ɑː/ - /ɔː/ + cụm "adj + N", 15 tính từ thông dụng, ngữ pháp S + be + adj / a(n) + adj + N,
   It's + adj + for + somebody + to V, making sentences, mô tả nơi làm việc / quê / nhà.
   Theo ghi chú của cô Hồng (từ bài 26): không viết subvi/dvi chỉ dịch lại tiêu đề / hướng dẫn. */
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

/* Riêng bài 11: làm nổi bật bài đọc 4B */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=11(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-11")) return;
  const st = document.createElement("style"); st.id = "theme-11";
  st.textContent = "#p4 .sub:not(:has(img))>p{background:#fffdf3;border:2.5px solid #f0c64a;border-left-width:8px;border-radius:14px;padding:16px 20px;margin:10px 0 14px;font-size:19px;line-height:1.75;color:#2b2540;font-family:Georgia,'Times New Roman',serif;box-shadow:0 3px 10px rgba(200,160,40,.15)}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Stunning",ipa:"/ˈstʌnɪŋ/",vi:"tuyệt đẹp, lộng lẫy",ex:"The flowers are stunning this morning.",img:"Stunning"},
 {w:"Ugly",ipa:"/ˈʌɡli/",vi:"xấu, xấu xí",ex:"That house is old and ugly.",img:"Ugly"},
 {w:"Expensive",ipa:"/ɪkˈspensɪv/",vi:"đắt",ex:"This watch is very expensive.",img:"Expensive"},
 {w:"Cheap",ipa:"/tʃiːp/",vi:"rẻ",ex:"The food at this café is cheap.",img:"Cheap"},
 {w:"Crowded",ipa:"/ˈkraʊdɪd/",vi:"đông đúc",ex:"The street is crowded in the evening.",img:"Crowded"},
 {w:"Awesome",ipa:"/ˈɔːsəm/",vi:"tuyệt vời, rất tuyệt",ex:"We had an awesome trip to the beach.",img:"Awesome"},
 {w:"Awful",ipa:"/ˈɔːfəl/",vi:"tệ, kinh khủng",ex:"The weather is awful today.",img:"Awful"},
 {w:"Comfortable",ipa:"/ˈkʌmfərtəbl/",vi:"thoải mái, dễ chịu",ex:"This sofa is very comfortable.",img:"Comfortable"},
 {w:"Heavy",ipa:"/ˈhevi/",vi:"nặng",ex:"This box is too heavy for me.",img:"Heavy"},
 {w:"Light",ipa:"/laɪt/",vi:"nhẹ",ex:"My new laptop is very light.",img:"Light"},
 {w:"Safe",ipa:"/seɪf/",vi:"an toàn",ex:"This area is quiet and safe.",img:"Safe"},
 {w:"Dangerous",ipa:"/ˈdeɪndʒərəs/",vi:"nguy hiểm",ex:"It's dangerous to swim here.",img:"Dangerous"},
 {w:"Special",ipa:"/ˈspeʃəl/",vi:"đặc biệt",ex:"Today is a special day for my family.",img:"Special"},
 {w:"Dirty",ipa:"/ˈdɜːti/",vi:"bẩn",ex:"My hands are dirty.",img:"Dirty"},
 {w:"Convenient",ipa:"/kənˈviːniənt/",vi:"tiện lợi, thuận tiện",ex:"The convenience store is open 24 hours. It's very convenient.",img:"Convenient"}
];

const PHRASES = [
 ["","It's too expensive for me.","Nó quá đắt đối với tôi."],
 ["","It's cheap and convenient.","Nó rẻ và tiện lợi."],
 ["","This place is really crowded.","Chỗ này đông thật."],
 ["","Is it safe here at night?","Ban đêm ở đây có an toàn không?"],
 ["","Be careful! It's dangerous.","Cẩn thận! Nguy hiểm đấy."],
 ["","This bag is heavy. Can you help me?","Cái túi này nặng. Bạn giúp tôi được không?"],
 ["","The room is dirty.","Căn phòng bẩn."],
 ["","This sofa is so comfortable.","Chiếc ghế sofa này thoải mái quá."],
 ["","That's awesome!","Tuyệt vời!"],
 ["","The weather is awful today.","Hôm nay thời tiết tệ quá."],
 ["","It's difficult for me to get up early.","Tôi thấy dậy sớm rất khó."],
 ["","It's important for students to study every day.","Việc học mỗi ngày là quan trọng đối với học sinh."]
];

const LECTURE = [
 {type:"images",c:"sky",title:"Lead in · Spot the differences",images:[{src:"spot_differences.jpg",alt:"Tìm 5 điểm khác nhau giữa tranh A (trên) và tranh B (dưới)"}],note:"e.g. In Picture A, the boy's hat is orange, but in Picture B it is green."},
 {type:"vocab",c:"pink",title:"Common adjectives · Tính từ thông dụng",words:VOCAB.map(v=>v.w)},
 {type:"grammar",c:"lemon",title:"Pronunciation · /ɑː/ and /ɔː/",items:[
   {rule:"/ɑː/ – miệng mở rộng, kéo dài",ex:["car /kɑː/","fast /fɑːst/","father /ˈfɑːðə/","park /pɑːk/","garden /ˈɡɑːdn/","are /ɑː/"]},
   {rule:"/ɔː/ – môi tròn, kéo dài",ex:["horse /hɔːs/","short /ʃɔːt/","sport /spɔːt/","small /smɔːl/","awful /ˈɔːfəl/"]},
   {rule:"Practise the phrases",ex:["a big umbrella","a short email","brown eggs","an old man","an orange coat","an expensive watch"]}
 ],audio:{label:"Pronunciation (slide)",src:"audio/pron1.mp3"}},
 {type:"grammar",c:"sky",title:"How to use adjectives · Cách dùng tính từ",items:[
   {rule:"S + to be + adj",ex:["The car is expensive.","The drink is very good.","The food is delicious.","They are comfortable."],note:"Tính từ đứng SAU động từ to be (am / is / are)."},
   {rule:"S + (a / an / the / possessive) + adj + N",ex:["a beautiful girl","an old house","my yellow bag","the blue glasses"],note:"Tính từ đứng TRƯỚC danh từ, sau a / an / the / my… (✗ a girl beautiful). Tính từ không thêm -s: heavy bags (✗ heavys bags)."},
   {rule:"a / an",ex:["a big umbrella · a short email · a brown egg","an old man · an orange coat · an expensive watch · an ugly house"],note:"Dùng an trước NGUYÊN ÂM (a, e, i, o, u): an ugly house, an easy exercise."}
 ]},
 {type:"grammar",c:"mint",title:"Useful phrases · It's + adj + for + somebody + to V",items:[
   {rule:"It's + adj + for + somebody + to V",ex:["It's difficult for me to learn English.  →  Tôi thấy việc học tiếng Anh khó.","It's important for students to study every day.  →  Việc học mỗi ngày là quan trọng đối với học sinh."],note:"[Ai đó] thấy làm việc gì [như thế nào]. Sau for dùng me / you / him / her / us / them hoặc tên người."}
 ]},
 {type:"phrases",c:"peach",title:"Useful phrases · Describing things and places",phrases:PHRASES}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Tính từ thông dụng",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",flash:true},
  {sub:"1B · Look and choose",d:"Look at the picture and choose the correct word.",items:[
   {t:"mcq",id:"1b1",img:"Stunning",q:"Look at these flowers! They are ___.",o:["stunning","dirty","heavy"],a:0,compact:true,e:"stunning = tuyệt đẹp, lộng lẫy."},
   {t:"mcq",id:"1b2",img:"Expensive",q:"A red Ferrari is a very ___ car.",o:["cheap","expensive","safe"],a:1,compact:true,e:"expensive = đắt."},
   {t:"mcq",id:"1b3",img:"Crowded",q:"This street is very ___ at the weekend.",o:["crowded","comfortable","special"],a:0,compact:true,e:"crowded = đông đúc."},
   {t:"mcq",id:"1b4",img:"Awful",q:"She is sick. She feels ___.",o:["awesome","awful","convenient"],a:1,compact:true,e:"awful = tệ, rất khó chịu. (awesome = tuyệt vời, nghĩa ngược lại!)"},
   {t:"mcq",id:"1b5",img:"Dangerous",q:"The sign says: “Danger!” It's ___ to swim here.",o:["safe","cheap","dangerous"],a:2,compact:true,e:"dangerous = nguy hiểm."},
   {t:"mcq",id:"1b6",img:"Dirty",q:"His hands are very ___.",o:["dirty","light","stunning"],a:0,compact:true,e:"dirty = bẩn."},
   {t:"mcq",id:"1b7",img:"Heavy",q:"The box is ___. He can't carry it easily.",o:["light","heavy","ugly"],a:1,compact:true,e:"heavy = nặng."},
   {t:"mcq",id:"1b8",img:"Safe",q:"Put your money and passport in the ___ box.",o:["dangerous","crowded","safe"],a:2,compact:true,e:"safe = an toàn (a safe = két sắt)."}
  ]},
  {sub:"1C · Match",d:"Tap a picture, then tap the matching word.",items:[
   {t:"match",id:"1c",pairs:["Ugly","Awesome","Special","Comfortable","Light","Convenient"]}
  ]},
  {sub:"1D · Spelling",d:"Tap the letters in the correct order. Look at the picture for help.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"heavy",img:"Heavy"},
   {t:"scramble",id:"1d2",word:"dirty",img:"Dirty"},
   {t:"scramble",id:"1d3",word:"special",img:"Special"},
   {t:"scramble",id:"1d4",word:"crowded",img:"Crowded"},
   {t:"scramble",id:"1d5",word:"stunning",img:"Stunning"},
   {t:"scramble",id:"1d6",word:"awesome",img:"Awesome"}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,d:"Tap 🔊 and write the word you hear.",items:[
   {t:"type",id:"1e1",say:"dangerous",q:"",ans:["dangerous"],e:"dangerous /ˈdeɪndʒərəs/ = nguy hiểm."},
   {t:"type",id:"1e2",say:"convenient",q:"",ans:["convenient"],e:"convenient /kənˈviːniənt/ = tiện lợi."},
   {t:"type",id:"1e3",say:"comfortable",q:"",ans:["comfortable"],e:"comfortable /ˈkʌmfərtəbl/ = thoải mái."},
   {t:"type",id:"1e4",say:"expensive",q:"",ans:["expensive"],e:"expensive /ɪkˈspensɪv/ = đắt."},
   {t:"type",id:"1e5",say:"awful",q:"",ans:["awful"],e:"awful /ˈɔːfəl/ = tệ."},
   {t:"type",id:"1e6",say:"special",q:"",ans:["special"],e:"special /ˈspeʃəl/ = đặc biệt."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"The hotel is cheap, but the rooms are dirty.",q:"“The hotel is cheap, but the rooms are dirty.”",o:["Khách sạn này rẻ nhưng các phòng bẩn.","Khách sạn này đắt nhưng các phòng sạch.","Khách sạn này rẻ và các phòng rất thoải mái."],a:0,e:"cheap = rẻ; dirty = bẩn; but = nhưng."},
   {t:"mcq",id:"1f2",say:"This sofa is very comfortable.",q:"“This sofa is very comfortable.”",o:["Chiếc ghế sofa này rất nặng.","Chiếc ghế sofa này rất thoải mái.","Chiếc ghế sofa này rất đắt."],a:1,e:"comfortable = thoải mái, dễ chịu."},
   {t:"mcq",id:"1f3",say:"It's dangerous to swim here.",q:"“It's dangerous to swim here.”",o:["Ở đây bơi rất vui.","Ở đây không được bơi vì đông người.","Bơi ở đây rất nguy hiểm."],a:2,e:"It's + adj + to V: dangerous = nguy hiểm."},
   {t:"type",id:"1f4",q:"Chiếc đồng hồ này rất đắt.",ans:alt("{This|That|The} watch is {very|so|really} expensive"),hint:"watch · expensive",e:"This watch is very expensive."},
   {t:"type",id:"1f5",q:"Con phố đó rất đông đúc vào buổi tối.",ans:alt("{That|The|This} street is {very|so|really} crowded {in the evening|in the evenings|at night}","{In the evening|At night} {that|the|this} street is {very|so|really} crowded"),hint:"street · crowded · in the evening",e:"That street is very crowded in the evening."},
   {t:"type",id:"1f6",q:"Đó là một chuyến đi tuyệt vời.",ans:alt("{It is|This is|That is} an {awesome|amazing|wonderful|excellent} trip","{It is|This is|That is} a {great|fantastic|stunning|beautiful|lovely|nice} trip"),hint:"awesome · trip",e:"That's an awesome trip. (an + awesome vì awesome bắt đầu bằng nguyên âm)"},
   {t:"type",id:"1f7",q:"Cái túi này quá nặng đối với tôi.",ans:alt("{This|That|The} bag is too heavy for me"),hint:"too heavy for me",e:"This bag is too heavy for me."},
   {t:"mcq",id:"1f8",say:"My father is a doctor. He works in a very crowded hospital.",q:"“My father is a doctor. He works in a very crowded hospital.”",o:["Bố tôi là bác sĩ. Ông ấy làm việc ở một bệnh viện rất đông.","Bố tôi là y tá. Ông ấy làm việc ở một bệnh viện rất xa.","Bố tôi là bác sĩ. Ông ấy làm việc ở một bệnh viện rất mới."],a:0,e:"father – Bài 6 (gia đình); doctor – Bài 9 (nghề nghiệp); crowded – Bài 11."},
   {t:"mcq",id:"1f9",say:"Our new apartment is small, but it's very comfortable.",q:"“Our new apartment is small, but it's very comfortable.”",o:["Căn hộ mới của chúng tôi lớn và rất thoải mái.","Căn hộ mới của chúng tôi nhỏ nhưng rất thoải mái.","Căn hộ mới của chúng tôi nhỏ và rất đắt."],a:1,e:"apartment – Bài 8 (ngôi nhà của tôi); small – Bài 8; comfortable – Bài 11."},
   {t:"type",id:"1f10",q:"Chị gái tôi là y tá. Chị ấy làm việc ở một bệnh viện rất đông đúc.",ans:alt("My {older |elder |big |}sister is a nurse. She works in a {very |really |}crowded hospital","My {older |elder |big |}sister is a nurse and works in a {very |really |}crowded hospital"),hint:"sister · nurse · crowded hospital",e:"sister – Bài 6; nurse – Bài 9; crowded – Bài 11."},
   {t:"type",id:"1f11",q:"Phòng khách nhà tôi nhỏ nhưng rất thoải mái.",ans:alt("{My|The} living room {in my house |at my house |}is small but {very |really |}comfortable","{My|The} living room {in my house |at my house |}is small but it is {very |really |}comfortable","{My|The} living room {in my house |at my house |}is small, but {very |really |}comfortable"),hint:"living room · small but comfortable",e:"living room – Bài 8; small, comfortable – Bài 8 + Bài 11."},
   {t:"type",id:"1f12",q:"Bố tôi có một chiếc đồng hồ cũ nhưng rất đặc biệt.",ans:alt("My {father|dad} has an old watch but it is {very |really |}special","My {father|dad} has an old but {very |really |}special watch","My {father|dad} has an old watch, but it is {very |really |}special"),hint:"an old watch · very special",e:"father – Bài 6; watch – Bài 7 (đồ vật nhỏ); special – Bài 11."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp: Cách dùng tính từ",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"S + to be + adj",vi:"tính từ đứng sau to be",ex:"The car is expensive. · The drink is very good."},
   {en:"S + (a / an / the / my…) + adj + N",vi:"tính từ đứng trước danh từ",ex:"a beautiful girl · an old house"},
   {en:"a + consonant sound",vi:"a trước phụ âm",ex:"a big umbrella · a short email"},
   {en:"an + vowel sound",vi:"an trước nguyên âm a, e, i, o, u",ex:"an old man · an orange coat"},
   {en:"It's + adj + for + somebody + to V",vi:"[ai đó] thấy làm việc gì như thế nào",ex:"It's difficult for me to learn English."}
  ]},
  {sub:"2A · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"The car ___ expensive.",o:["is","are","am"],a:0,compact:true,e:"The car (số ít) → is."},
   {t:"mcq",id:"2a2",q:"My shoes ___ dirty.",o:["is","are","am"],a:1,compact:true,e:"shoes (số nhiều) → are."},
   {t:"mcq",id:"2a3",q:"She is a ___ girl.",o:["beautiful","beautifully","beauty"],a:0,compact:true,e:"a + adj + N: a beautiful girl."},
   {t:"mcq",id:"2a4",q:"It is ___ old house.",o:["a","an","the an"],a:1,compact:true,e:"old bắt đầu bằng nguyên âm → an old house."},
   {t:"mcq",id:"2a5",q:"They are ___ glasses.",o:["new","a new","an new"],a:0,compact:true,e:"glasses (số nhiều) → không dùng a/an: new glasses."},
   {t:"mcq",id:"2a6",q:"I have a ___ bag.",o:["heavy","heavys","heavily"],a:0,compact:true,e:"Tính từ không thêm -s: a heavy bag."},
   {t:"mcq",id:"2a7",q:"The drink ___ very good.",o:["is","are","be"],a:0,compact:true,e:"The drink is very good."},
   {t:"mcq",id:"2a8",q:"This is ___ expensive watch.",o:["a","an","—"],a:1,compact:true,e:"expensive bắt đầu bằng nguyên âm → an expensive watch."},
   {t:"mcq",id:"2a9",q:"These bags ___ light.",o:["is","am","are"],a:2,compact:true,e:"These bags → are light."},
   {t:"mcq",id:"2a10",q:"He lives in a ___ house.",o:["house big","big","bigly"],a:1,compact:true,e:"Tính từ đứng trước danh từ: a big house."}
  ]},
  {sub:"2B · Choose a or an",d:"Choose a or an.",items:[
   {t:"mcq",id:"2b1",q:"___ old man",o:["a","an"],a:1,compact:true,e:"old /əʊld/ – nguyên âm → an."},
   {t:"mcq",id:"2b2",q:"___ big umbrella",o:["a","an"],a:0,compact:true,e:"big – phụ âm → a. (Còn umbrella thì không quan trọng, ta nhìn từ ngay sau a/an.)"},
   {t:"mcq",id:"2b3",q:"___ orange coat",o:["a","an"],a:1,compact:true,e:"orange – nguyên âm → an."},
   {t:"mcq",id:"2b4",q:"___ short email",o:["a","an"],a:0,compact:true,e:"short – phụ âm → a."},
   {t:"mcq",id:"2b5",q:"___ ugly house",o:["a","an"],a:1,compact:true,e:"ugly /ˈʌɡli/ – nguyên âm → an."},
   {t:"mcq",id:"2b6",q:"___ easy exercise",o:["a","an"],a:1,compact:true,e:"easy – nguyên âm → an."},
   {t:"mcq",id:"2b7",q:"___ cheap hotel",o:["a","an"],a:0,compact:true,e:"cheap – phụ âm → a."},
   {t:"mcq",id:"2b8",q:"___ awful day",o:["a","an"],a:1,compact:true,e:"awful – nguyên âm → an."}
  ]},
  {sub:"2C · Making sentences",d:"Use the words to make a sentence. Add is / are and other small words. Tap 💡 for a hint.",items:[
   {t:"type",id:"2c1",q:"flowers / stunning / morning",ans:alt("The flowers are stunning {this morning|in the morning}","Flowers are stunning {this morning|in the morning}","These flowers are stunning {this morning|in the morning}","The flowers {this morning|in the morning} are stunning"),hint:"The flowers are … this morning.",e:"The flowers are stunning this morning."},
   {t:"type",id:"2c2",q:"awesome / trip / beach",ans:alt("The trip to the beach {is|was} awesome","The beach trip {is|was} awesome","It {is|was} an awesome trip to the beach","This trip to the beach {is|was} awesome","It's an awesome trip to the beach","{This|That} is an awesome trip to the beach"),hint:"The trip to the beach is …",e:"The trip to the beach is awesome. / It's an awesome trip to the beach."},
   {t:"type",id:"2c3",q:"buy / convenience store / convenient",ans:alt("It is convenient to buy {things|food|drinks|snacks|it} at the convenience store","It is convenient to buy {things|food|drinks|snacks|it} {at|in|from} a convenience store","I buy {things|food|drinks|snacks} at the convenience store because it is convenient","I buy {things|food|drinks|snacks} {at|in|from} the convenience store. It is convenient","Buying {things|food|drinks|snacks} at the convenience store is convenient","It is convenient to buy at the convenience store","It's convenient to buy {things|food} {at|from} a convenience store"),hint:"It is convenient to buy … at the convenience store.",e:"It's convenient to buy things at the convenience store. / I buy things at the convenience store because it's convenient."},
   {t:"type",id:"2c4",q:"street / crowded / Mid-Autumn Festival",ans:alt("The street is crowded {on|during|at} the Mid-Autumn Festival","The street is crowded {on|during|at} Mid-Autumn Festival","The street {is|was} very crowded {on|during|at} {the |}Mid-Autumn Festival","The streets are crowded {on|during|at} {the |}Mid-Autumn Festival","The streets are very crowded {on|during|at} {the |}Mid-Autumn Festival","{On|During|At} {the |}Mid-Autumn Festival, the street is crowded","{On|During|At} {the |}Mid-Autumn Festival, the street is very crowded"),hint:"The street is crowded on …",e:"The street is crowded on the Mid-Autumn Festival."}
  ]},
  {sub:"2D · It's + adj + for + somebody + to V",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2d1",q:"It's difficult ___ me to learn English.",o:["for","of","to"],a:0,compact:true,e:"It's + adj + FOR + somebody + to V."},
   {t:"mcq",id:"2d2",q:"It's important for students ___ every day.",o:["study","to study","studying"],a:1,compact:true,e:"for + somebody + TO + V: to study."},
   {t:"mcq",id:"2d3",q:"It's hard for him ___ early.",o:["to get up","getting up","gets up"],a:0,compact:true,e:"to get up (to + V nguyên mẫu)."},
   {t:"mcq",id:"2d4",q:"It's easy for ___ to speak English.",o:["she","her","hers"],a:1,compact:true,e:"Sau for dùng tân ngữ: me / you / him / her / us / them."},
   {t:"mcq",id:"2d5",q:"It's not good for children ___ too much TV.",o:["watch","to watch","watching"],a:1,compact:true,e:"It's not good for children to watch too much TV."},
   {t:"mcq",id:"2d6",q:"It's dangerous for ___ to cross the road here.",o:["we","us","our"],a:1,compact:true,e:"for + us (tân ngữ)."}
  ]},
  {sub:"2E · Making sentences with It's…",d:"Use the words to make a sentence with It's + adj + for + somebody + to V. Tap 💡 for a hint.",items:[
   {t:"type",id:"2e1",q:"hard / me / early",ans:alt("It is hard for me to {get up|wake up|get up|go to work|work|come|arrive|get there|go to bed|study|go} early","It is hard for me to get up early"),hint:"It's hard for me to get up early.",e:"It's hard for me to get up early."},
   {t:"type",id:"2e2",q:"not good / children / much",ans:alt("It is not good for children to {eat|drink|watch TV|watch|play|sleep|use the phone|play games|use phones|use their phones} too much","It is not good for children to {eat|drink|watch TV|watch|play|sleep|use the phone|play games|use phones|use their phones} {very |so |}much","It is not good for children to eat too much {candy|sugar|sweets|fast food|junk food}","It is not good for children to watch too much TV","It is not good for children to watch TV too much","It is not good for children to play too many games","It is not good for children to eat too much","It is not good for children to eat much"),hint:"It's not good for children to … too much.",e:"It's not good for children to watch TV too much."},
   {t:"type",id:"2e3",q:"difficult / Tom / save money",ans:alt("It is difficult for Tom to save money"),hint:"It's difficult for Tom to …",e:"It's difficult for Tom to save money."},
   {t:"type",id:"2e4",q:"important / her / practice / every day",ans:alt("It is important for her to {practice|practise} {English |}every day","It is important for her to {practice|practise} every day {English|}"),hint:"It's important for her to …",e:"It's important for her to practice every day."}
  ]}
 ]},

 {id:"p3",c:"peach",n:"3",t:"Speaking",tvi:"Luyện nói",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Let's describe",d:"Speak for 20–30 seconds. Use the sentence to start. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9a1",say:"Describe your workplace. I work in a small office. It is ...",q:"Describe your workplace.",model:["I work in a small office. It is clean and comfortable. The street outside is crowded, but it is convenient because there is a cheap café downstairs.","I work in a big company. It is a modern building. My office is bright and comfortable, but my desk is old."]},
   {t:"speak",id:"9a2",say:"Describe your hometown. My hometown is ... The people are ...",q:"Describe your hometown.",model:["My hometown is small and quiet. The people are friendly. The food is delicious and cheap.","My hometown is a stunning place near the sea. It is crowded in summer, but the people are very friendly."]},
   {t:"speak",id:"9a3",say:"Describe your house. My house is ... It is ...",q:"Describe your house.",model:["My house is small, but it is very comfortable. It is near a market, so it is convenient.","My house is big and old. It is safe and quiet. My living room is very comfortable."]}
  ]},
  {sub:"9B · Answer the questions",d:"Answer each question out loud with a full sentence. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9b1",say:"Is your city crowded?",q:"Is your city crowded?",model:["Yes, it is. It's very crowded in the evening.","No, it isn't. It's quiet and safe."]},
   {t:"speak",id:"9b2",say:"Is the food in your city cheap or expensive?",q:"Is the food in your city cheap or expensive?",model:["It's cheap. I can eat a good meal for fifty thousand dong.","It's a little expensive, but it's delicious."]},
   {t:"speak",id:"9b3",say:"Is your workplace convenient? Why?",q:"Is your workplace convenient? Why?",model:["Yes, it is. It's near my house and there's a bus stop next to it."]},
   {t:"speak",id:"9b4",say:"Is your bag heavy today?",q:"Is your bag heavy today?",model:["Yes, it is. I have my laptop in it.","No, it isn't. It's very light today."]},
   {t:"speak",id:"9b5",say:"What is a special place for you? Why?",q:"What is a special place for you? Why?",model:["My grandmother's house is special for me. It's small and old, but very comfortable."]},
   {t:"speak",id:"9b6",say:"Is it difficult for you to learn English? Why?",q:"Is it difficult for you to learn English? Why?",model:["Yes, it is. It's difficult for me to speak fast.","No, it isn't. It's fun for me to learn English."]}
  ]},
  {sub:"9C · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9c1",q:"Chiếc đồng hồ này đắt quá.",model:["This watch is too expensive.","This watch is very expensive."]},
   {t:"speak",id:"9c2",q:"Con phố này rất đông vào buổi tối.",model:["This street is very crowded in the evening."]},
   {t:"speak",id:"9c3",q:"Căn phòng này bẩn quá.",model:["This room is very dirty.","This room is so dirty."]},
   {t:"speak",id:"9c4",q:"Nơi này có an toàn không?",model:["Is it safe here?","Is this place safe?"]},
   {t:"speak",id:"9c5",q:"Học tiếng Anh mỗi ngày là quan trọng đối với tôi.",model:["It's important for me to study English every day.","It's important for me to learn English every day."]},
   {t:"speak",id:"9c6",q:"Cái ghế này thoải mái nhưng hơi nặng.",model:["This chair is comfortable, but it's a bit heavy.","This chair is comfortable but a little heavy."]}
  ]},
  {sub:"9D · Read out loud",d:"Read each phrase out loud. Pay attention to /ɑː/ and /ɔː/. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"9d1",q:"a big umbrella",model:["a big umbrella"]},
   {t:"speak",id:"9d2",q:"a short email",model:["a short email"]},
   {t:"speak",id:"9d3",q:"brown eggs",model:["brown eggs"]},
   {t:"speak",id:"9d4",q:"an old man",model:["an old man"]},
   {t:"speak",id:"9d5",q:"an orange coat",model:["an orange coat"]},
   {t:"speak",id:"9d6",q:"an expensive watch",model:["an expensive watch"]}
  ]}
 ]},

 {id:"p4",c:"sky",n:"4",t:"Listening",tvi:"",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3B · Listen and write the phrase",noPrompt:true,d:"Tap 🔊 and write the whole phrase you hear (adjective + noun).",items:[
   {t:"type",id:"3b1",say:"an ugly house",q:"",ans:["an ugly house"],e:"an ugly house."},
   {t:"type",id:"3b2",say:"an easy exercise",q:"",ans:["an easy exercise"],e:"an easy exercise."},
   {t:"type",id:"3b3",say:"my old ID card",q:"",ans:["my old id card","my old identity card"],e:"my old ID card."},
   {t:"type",id:"3b4",say:"an expensive watch",q:"",ans:["an expensive watch"],e:"an expensive watch."},
   {t:"type",id:"3b5",say:"a short email",q:"",ans:["a short email","a short e-mail"],e:"a short email."},
   {t:"type",id:"3b6",say:"a big umbrella",q:"",ans:["a big umbrella"],e:"a big umbrella."}
  ]},
  {sub:"3C · Which word do you hear?",noPrompt:true,d:"Tap 🔊 and choose the word you hear.",items:[
   {t:"mcq",id:"3c1",say:"cheap",q:"",o:["cheap","chip","sheep"],a:0,compact:true,e:"cheap /tʃiːp/ = rẻ."},
   {t:"mcq",id:"3c2",say:"dirty",q:"",o:["thirty","dirty","dirt"],a:1,compact:true,e:"dirty /ˈdɜːti/ = bẩn; thirty = 30."},
   {t:"mcq",id:"3c3",say:"heavy",q:"",o:["heavy","every","happy"],a:0,compact:true,e:"heavy /ˈhevi/ = nặng."},
   {t:"mcq",id:"3c4",say:"safe",q:"",o:["save","safe","said"],a:1,compact:true,e:"safe /seɪf/ = an toàn; save /seɪv/ = tiết kiệm, cứu."},
   {t:"mcq",id:"3c5",say:"light",q:"",o:["late","right","light"],a:2,compact:true,e:"light /laɪt/ = nhẹ."},
   {t:"mcq",id:"3c6",say:"awful",q:"",o:["awesome","awful","offer"],a:1,compact:true,e:"awful /ˈɔːfəl/ = tệ; awesome /ˈɔːsəm/ = tuyệt vời – chỉ khác âm cuối!"},
   {t:"mcq",id:"3c7",say:"awesome",q:"",o:["awesome","awful","also"],a:0,compact:true,e:"awesome /ˈɔːsəm/ = tuyệt vời."},
   {t:"mcq",id:"3c8",say:"crowded",q:"",o:["cloud","crowded","crowd"],a:1,compact:true,e:"crowded /ˈkraʊdɪd/ có hai âm tiết: crow-ded."}
  ]},
  {sub:"3D · Conversation: Ben's new apartment",d:"Tap ▶ Play conversation and listen. Then answer the questions.",dialog:[
   ["Anna","Hi, Ben! Is this your new apartment?"],
   ["Ben","Yes! It's small, but it's very comfortable."],
   ["Anna","I like it. Is the area safe?"],
   ["Ben","Yes, it's very safe. And there is a convenient supermarket next to my building."],
   ["Anna","Nice! Is the rent expensive?"],
   ["Ben","No, it's cheap. It's only five million dong a month."],
   ["Anna","That's awesome! Is the street busy?"],
   ["Ben","Yes, it's crowded in the evening, but it's quiet at night."],
   ["Anna","And your neighbors?"],
   ["Ben","They're very friendly. The old man next door is special. He makes noodles for me every Sunday."],
   ["Anna","Wow! What's in that big box?"],
   ["Ben","It's my new bookshelf. It's heavy, so I need help."],
   ["Anna","No problem. Let's move it together!"],
   ["Ben","Thanks, Anna. You're awesome!"]
  ],items:[
   {t:"mcq",id:"3d1",q:"What is Ben's apartment like?",o:["Small but comfortable","Big and expensive","Old and dirty"],a:0,compact:true,e:"“It's small, but it's very comfortable.”"},
   {t:"mcq",id:"3d2",q:"Is the area safe?",o:["No, it's dangerous.","Yes, it's very safe.","It's safe only in the evening."],a:1,compact:true,e:"“Yes, it's very safe.”"},
   {t:"mcq",id:"3d3",q:"What is next to Ben's building?",o:["A park","A bus stop","A supermarket"],a:2,compact:true,e:"“a convenient supermarket next to my building.”"},
   {t:"mcq",id:"3d4",q:"How is the rent?",o:["It's cheap.","It's expensive.","It's free."],a:0,compact:true,e:"“No, it's cheap. It's only five million dong a month.”"},
   {t:"mcq",id:"3d5",q:"When is the street crowded?",o:["In the morning","In the evening","At night"],a:1,compact:true,e:"“it's crowded in the evening, but it's quiet at night.”"},
   {t:"mcq",id:"3d6",q:"What does the old man next door do every Sunday?",o:["He cooks noodles for Ben.","He cleans Ben's apartment.","He helps Ben with his box."],a:0,compact:true,e:"“He makes noodles for me every Sunday.”"},
   {t:"mcq",id:"3d7",q:"Why does Ben need help?",o:["The bookshelf is heavy.","The apartment is dirty.","The street is dangerous."],a:0,compact:true,e:"“It's heavy, so I need help.”"}
  ]}
 ]},

 {id:"p5",c:"mint",n:"5",t:"Reading",tvi:"Đọc hiểu: Mô tả tranh và nơi làm việc",tag:"Đọc",short:"Reading",blocks:[
  {sub:"4A · Spot the differences",d:"Look at Picture A (top) and Picture B (bottom). Choose the correct answer.",images:[{src:"spot_differences.jpg",alt:"Tranh A (trên) và tranh B (dưới): tìm 5 điểm khác nhau"}],items:[
   {t:"mcq",id:"4a1",q:"In Picture A, the boy's hat is ___, but in Picture B it is green.",o:["orange","yellow","blue"],a:0,compact:true,e:"A: orange hat. B: green hat."},
   {t:"mcq",id:"4a2",q:"The number on the bus in Picture A is ___.",o:["14","41","44"],a:1,compact:true,e:"A: bus number 41. B: bus number 14."},
   {t:"mcq",id:"4a3",q:"There are three birds in Picture A, but ___ birds in Picture B.",o:["two","three","four"],a:2,compact:true,e:"B có thêm một con chim vàng nhỏ → four birds."},
   {t:"mcq",id:"4a4",q:"The girl's backpack is yellow in Picture A, but ___ in Picture B.",o:["purple","green","blue"],a:0,compact:true,e:"A: yellow backpack. B: purple backpack."},
   {t:"mcq",id:"4a5",q:"In Picture A, the girl wears a purple dress. In Picture B, she wears an ___ jacket.",o:["blue","orange","yellow"],a:1,compact:true,e:"B: an orange jacket (an + orange)."},
   {t:"mcq",id:"4a6",q:"Which sentence is true about BOTH pictures?",o:["The bus is yellow.","The boy's hat is green.","The bus number is 41."],a:0,compact:true,e:"Cả hai tranh đều có xe buýt màu vàng (yellow)."}
  ]},
  {sub:"4B · Read Nam's text and choose the correct answer",d:"“I work in a small office in District 1. It is clean and comfortable, but the street outside is very crowded. My desk is old, but my chair is new. My boss is friendly, and my colleagues are awesome. The office is also very convenient: there is a cheap café downstairs and a bus stop next to the building.”",items:[
   {t:"mcq",id:"4b1",q:"What is Nam's office like?",o:["Small, clean and comfortable","Big and dirty","Old and dangerous"],a:0,e:"“a small office … clean and comfortable.”"},
   {t:"mcq",id:"4b2",q:"What is the street outside like?",o:["Quiet","Very crowded","Dangerous"],a:1,e:"“the street outside is very crowded.”"},
   {t:"mcq",id:"4b3",q:"Nam's desk is ___.",o:["new","old","heavy"],a:1,compact:true,e:"“My desk is old, but my chair is new.”"},
   {t:"mcq",id:"4b4",q:"His colleagues are ___.",o:["awesome","awful","dirty"],a:0,compact:true,e:"“my colleagues are awesome.”"},
   {t:"mcq",id:"4b5",q:"True or false? The café downstairs is expensive.",o:["True","False"],a:1,compact:true,e:"False – “a cheap café downstairs.”"},
   {t:"mcq",id:"4b6",q:"Why is the office convenient?",o:["It has a cheap café and a bus stop near it.","It has a big garden.","It is very quiet."],a:0,e:"“a cheap café downstairs and a bus stop next to the building.”"}
  ]}
 ]},

 {id:"p6",c:"lav",n:"6",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["is","The car","very expensive."],ans:"The car is very expensive.",e:"S + to be + adj."},
   {t:"order",id:"5b",w:["a beautiful","She is","girl."],ans:"She is a beautiful girl.",e:"a + adj + N."},
   {t:"order",id:"5c",w:["lives in","He","an old house."],ans:"He lives in an old house.",e:"an + old + house."},
   {t:"order",id:"5d",w:["for me","It's","to learn English.","difficult"],ans:"It's difficult for me to learn English.",e:"It's + adj + for + somebody + to V."},
   {t:"order",id:"5e",w:["is","crowded","in the evening.","The street"],ans:"The street is crowded in the evening.",e:"S + be + adj + time."},
   {t:"order",id:"5f",w:["students","It's important","to study","for","every day."],ans:"It's important for students to study every day.",e:"It's + important + for + students + to study."},
   {t:"order",id:"5g",w:["are","These bags","too heavy","for me."],ans:"These bags are too heavy for me.",e:"too + adj + for + somebody."},
   {t:"order",id:"5h",w:["has","My father","an old","but special watch."],ans:"My father has an old but special watch.",e:"an old but special watch."}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Moving to a new apartment",d:"Linh and Minh are talking about Minh's new apartment. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"6a",q:"Linh: Is your new apartment big, Minh?\nMinh: No, it's small, but it's very ____.",ans:["comfortable"],hint:"thoải mái",e:"small but very comfortable."},
   {t:"type",id:"6b",q:"Linh: Is it ____ to live there at night?",ans:["safe"],hint:"an toàn",e:"Is it safe to live there at night?"},
   {t:"type",id:"6c",q:"Minh: Yes, very. And there's a ____ supermarket downstairs.",ans:["convenient"],hint:"tiện lợi",e:"a convenient supermarket."},
   {t:"type",id:"6d",q:"Linh: Is the rent ____?",ans:["expensive"],hint:"đắt",e:"Is the rent expensive?"},
   {t:"type",id:"6e",q:"Minh: No, it's ____. It's only four million dong a month.",ans:["cheap"],hint:"rẻ",e:"it's cheap."},
   {t:"type",id:"6f",q:"Linh: Wow, that's ____!",ans:["awesome","great","amazing","wonderful","fantastic","nice","good","perfect","cool"],hint:"tuyệt vời (a…)",e:"That's awesome! (great, amazing… cũng đúng)"},
   {t:"type",id:"6g",q:"Minh: But the street is very ____ at six p.m.",ans:["crowded","busy","noisy"],hint:"đông đúc",e:"The street is very crowded at six p.m."},
   {t:"type",id:"6h",q:"Linh: What's in that bag?\nMinh: Rice. It's very ____. Can you help me?",ans:["heavy"],hint:"nặng",e:"It's very heavy."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"7B · Opposites",d:"Choose the opposite word (từ trái nghĩa).",items:[
   {t:"mcq",id:"7b1",q:"The opposite of cheap is ___.",o:["expensive","heavy","dirty"],a:0,compact:true,e:"cheap ↔ expensive."},
   {t:"mcq",id:"7b2",q:"The opposite of heavy is ___.",o:["safe","light","special"],a:1,compact:true,e:"heavy ↔ light."},
   {t:"mcq",id:"7b3",q:"The opposite of dirty is ___.",o:["clean","crowded","stunning"],a:0,compact:true,e:"dirty ↔ clean."},
   {t:"mcq",id:"7b4",q:"The opposite of safe is ___.",o:["comfortable","dangerous","convenient"],a:1,compact:true,e:"safe ↔ dangerous."},
   {t:"mcq",id:"7b5",q:"The opposite of awesome is ___.",o:["awful","special","light"],a:0,compact:true,e:"awesome ↔ awful (đọc gần giống nhau, nghĩa trái ngược)."},
   {t:"mcq",id:"7b6",q:"The opposite of difficult is ___.",o:["hard","easy","heavy"],a:1,compact:true,e:"difficult ↔ easy."},
   {t:"mcq",id:"7b7",q:"The opposite of new is ___.",o:["old","ugly","cheap"],a:0,compact:true,e:"new ↔ old."},
   {t:"mcq",id:"7b8",q:"The opposite of beautiful is ___.",o:["dirty","ugly","awful"],a:1,compact:true,e:"beautiful ↔ ugly."}
  ]},
  {sub:"7C · Listen for prices and weights",noPrompt:true,d:"Tap 🔊 and write the number you hear (use digits, e.g. 250,000 or 5).",items:[
   {t:"type",id:"7c1",say:"This jacket is two hundred and fifty thousand dong.",q:"",ans:["250,000","250000","250.000","250 000","two hundred and fifty thousand"],e:"two hundred and fifty thousand = 250,000."},
   {t:"type",id:"7c2",say:"The room is only three hundred thousand dong a night.",q:"",ans:["300,000","300000","300.000","300 000","three hundred thousand"],e:"three hundred thousand = 300,000."},
   {t:"type",id:"7c3",say:"This box is twelve kilos.",q:"",ans:["12","twelve"],e:"twelve = 12 (kilos)."},
   {t:"type",id:"7c4",say:"My new laptop is only one point three kilos.",q:"",ans:["1.3","1,3","one point three"],e:"one point three = 1.3 kg."},
   {t:"type",id:"7c5",say:"The watch is fifteen million dong.",q:"",ans:["15,000,000","15000000","15.000.000","15 000 000","15 million","fifteen million","15"],e:"fifteen million = 15,000,000. (fifteen /ˌfɪfˈtiːn/ ≠ fifty /ˈfɪfti/)"}
  ]},
  {sub:"7D · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"7d1",q:"You see a very beautiful sunset. What do you say?",o:["That's stunning!","That's heavy!","That's dirty!"],a:0,compact:true,e:"stunning = tuyệt đẹp."},
   {t:"mcq",id:"7d2",q:"A friend carries a big box. You want to say that it looks very heavy.",o:["It looks very heavy. Can I help?","It looks very light. Can I help?","It looks very cheap. Can I help?"],a:0,e:"It looks heavy. Can I help? – lời đề nghị giúp đỡ tự nhiên."},
   {t:"mcq",id:"7d3",q:"The shop wants 5 million dong for a small bag. You think that is too much.",o:["It's too expensive for me.","It's too safe for me.","It's too special for me."],a:0,e:"too expensive for me = quá đắt đối với tôi."},
   {t:"mcq",id:"7d4",q:"You want to know if the area is safe for walking at night.",o:["Is it safe here at night?","Is it heavy here at night?","Is it awful here at night?"],a:0,e:"Is it safe here at night?"},
   {t:"mcq",id:"7d5",q:"The soup tastes terrible.",o:["The soup is awful.","The soup is awesome.","The soup is comfortable."],a:0,e:"awful = rất tệ."}
  ]}
 ]},

 {id:"p9",c:"lemon",n:"9",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"He has a car expensive.",bad:4,fix:"He has an expensive car.",e:"Tính từ đứng trước danh từ: an expensive car."},
   {t:"err",id:"8a2",s:"She is a old woman.",bad:2,fix:"She is an old woman.",e:"old bắt đầu bằng nguyên âm → an."},
   {t:"err",id:"8a3",s:"The flowers is stunning.",bad:2,fix:"The flowers are stunning.",e:"flowers (số nhiều) → are."},
   {t:"err",id:"8a4",s:"These bags are heavys.",bad:3,fix:"These bags are heavy.",e:"Tính từ không thêm -s."},
   {t:"err",id:"8a5",s:"It's difficult for I to learn English.",bad:3,fix:"It's difficult for me to learn English.",e:"Sau for dùng tân ngữ: me."},
   {t:"err",id:"8a6",s:"This is an cheap hotel.",bad:2,fix:"This is a cheap hotel.",e:"cheap bắt đầu bằng phụ âm → a."},
   {t:"err",id:"8a7",s:"The street is crowd on Sunday.",bad:3,fix:"The street is crowded on Sunday.",e:"crowd là danh từ; tính từ là crowded."},
   {t:"err",id:"8a8",s:"It's important for she to study every day.",bad:3,fix:"It's important for her to study every day.",e:"Sau for dùng tân ngữ: her."}
  ]},
  {sub:"8B · Confusing words",d:"Choose the best word to complete each sentence.",items:[
   {t:"mcq",id:"8b1",q:"Wow! This view is ___! I love it.",o:["awesome","awful"],a:0,compact:true,e:"awesome = tuyệt vời; awful = tệ."},
   {t:"mcq",id:"8b2",q:"I can't eat this soup. It's ___.",o:["awesome","awful"],a:1,compact:true,e:"awful = tệ, dở."},
   {t:"mcq",id:"8b3",q:"I love this sofa. It's very ___.",o:["comfortable","convenient"],a:0,compact:true,e:"comfortable = thoải mái (cảm giác dễ chịu); convenient = thuận tiện."},
   {t:"mcq",id:"8b4",q:"The market is next to my house, so it's very ___.",o:["comfortable","convenient"],a:1,compact:true,e:"convenient = tiện lợi, gần và dễ đến."},
   {t:"mcq",id:"8b5",q:"My bag is ___. I can carry it with one hand.",o:["light","heavy"],a:0,compact:true,e:"light = nhẹ; heavy = nặng."},
   {t:"mcq",id:"8b6",q:"Don't touch the wire! It's ___.",o:["dangerous","dirty"],a:0,compact:true,e:"dangerous = nguy hiểm; dirty = bẩn."},
   {t:"mcq",id:"8b7",q:"The shirt is only 50,000 dong. It's very ___.",o:["cheap","special"],a:0,compact:true,e:"cheap = rẻ."}
  ]},
  {sub:"8C · Natural responses",d:"Choose the most natural answer.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"Look at my new bag!",q:"",o:["Wow, it's stunning!","Wow, it's dirty!","Wow, it's dangerous!"],a:0,e:"Khen nhẹ nhàng: Wow, it's stunning!"},
   {t:"mcq",id:"8c2",who:"Friend",line:"How was your trip to Da Lat?",q:"",o:["It was awesome! The weather was great.","It was heavy!","It was an old trip."],a:0,e:"It was awesome! – trả lời tự nhiên."},
   {t:"mcq",id:"8c3",who:"Colleague",line:"How's your new apartment?",q:"",o:["It's small, but it's comfortable and convenient.","It's small, but it's dangerous and heavy.","It is a house beautiful."],a:0,e:"small but comfortable and convenient."},
   {t:"mcq",id:"8c4",who:"Friend",line:"Why don't you go to the market on Sunday?",q:"",o:["It's too crowded for me.","It's too heavy for me.","It's too stunning for me."],a:0,e:"too crowded for me = quá đông với tôi."}
  ]},
  {sub:"8D · Making sentences",d:"Translate into English. Tap 💡 for a hint.",items:[
   {t:"type",id:"8d1",q:"Việc đi làm sớm rất khó đối với anh ấy.",ans:alt("It is {very |really |so |}{difficult|hard} for him to {go to work|get to work|get to the office|go to the office|arrive|come to work|work} early","It is {very |really |so |}{difficult|hard} for him to get up early to go to work"),hint:"It's difficult for him to …",e:"It's difficult for him to go to work early."},
   {t:"type",id:"8d2",q:"Việc ăn rau mỗi ngày rất quan trọng đối với trẻ em.",ans:alt("It is {very |really |so |}important for children to eat {vegetables|veggies} every day","It is {very |really |so |}important for children to eat {vegetables|veggies} each day"),hint:"It's important for children to …",e:"It's important for children to eat vegetables every day."},
   {t:"type",id:"8d3",q:"Căn hộ của chúng tôi nhỏ nhưng rất tiện lợi và an toàn.",ans:alt("Our {apartment|flat} is small but {very |really |}convenient and safe","Our {apartment|flat} is small, but {very |really |}convenient and safe","Our {apartment|flat} is small but it is {very |really |}convenient and safe"),hint:"small but convenient and safe",e:"Our apartment is small but very convenient and safe."},
   {t:"type",id:"8d4",q:"Chiếc áo khoác cũ của tôi rất nặng nhưng rất ấm.",ans:alt("My old jacket is {very |really |}heavy but {very |really |}warm","My old jacket is {very |really |}heavy, but {very |really |}warm","My old jacket is {very |really |}heavy but it is {very |really |}warm"),hint:"My old jacket is …",e:"My old jacket is very heavy but very warm."}
  ]},
  {sub:"8E · Writing",d:"Write 40–70 words: Describe your workplace, your hometown or your house. Use at least FIVE adjectives from this lesson. Your teacher will mark this part.",items:[
   {t:"free",id:"8e",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["What it is (my house / hometown / workplace) · Bạn mô tả gì","At least 5 adjectives from Lesson 11 · Ít nhất 5 tính từ của bài","a / an used correctly · Dùng a / an đúng","One sentence with It's + adj + for + somebody + to V · Một câu với It's … for … to …"],model:"I live in a small apartment in Ho Chi Minh City. It is comfortable and very convenient, because there is a supermarket downstairs. The area is safe, and the rent is cheap. The street is crowded in the evening, but it is quiet at night. My neighbors are friendly. It's difficult for me to find a better place, so I love my home."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["11"] = { id:"11", title:"Lesson 11: Common Adjectives", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|stunning": "lessons/11/tts/479a63857da4.m.mp3",
"0|the flowers are stunning this morning.": "lessons/11/tts/60fcec408123.m.mp3",
"0|ugly": "lessons/11/tts/981c93168ad7.m.mp3",
"0|that house is old and ugly.": "lessons/11/tts/e0d4d7ff6134.m.mp3",
"0|expensive": "lessons/11/tts/ca1c10fa3138.m.mp3",
"0|this watch is very expensive.": "lessons/11/tts/e00e3eb00995.m.mp3",
"0|cheap": "lessons/11/tts/2e0484abce3f.m.mp3",
"0|the food at this café is cheap.": "lessons/11/tts/9f6eddba2dbd.m.mp3",
"0|crowded": "lessons/11/tts/c2a5a225c7e6.m.mp3",
"0|the street is crowded in the evening.": "lessons/11/tts/b549ca5564ce.m.mp3",
"0|awesome": "lessons/11/tts/596e7a6d5c7f.m.mp3",
"0|we had an awesome trip to the beach.": "lessons/11/tts/732c7f8042f3.m.mp3",
"0|awful": "lessons/11/tts/8a2cbd636166.m.mp3",
"0|the weather is awful today.": "lessons/11/tts/edd4df789f03.m.mp3",
"0|comfortable": "lessons/11/tts/b5081fa62f2c.m.mp3",
"0|this sofa is very comfortable.": "lessons/11/tts/ead4f7785a7a.m.mp3",
"0|heavy": "lessons/11/tts/29c24aa3c0b7.m.mp3",
"0|this box is too heavy for me.": "lessons/11/tts/5a60497bc2e5.m.mp3",
"0|light": "lessons/11/tts/11e40023a7ee.m.mp3",
"0|my new laptop is very light.": "lessons/11/tts/2ccfe90c0736.m.mp3",
"0|safe": "lessons/11/tts/d24dc6fb21dd.m.mp3",
"0|this area is quiet and safe.": "lessons/11/tts/57d7a549ee06.m.mp3",
"0|dangerous": "lessons/11/tts/352b414924e3.m.mp3",
"0|it's dangerous to swim here.": "lessons/11/tts/22f27979e418.m.mp3",
"0|special": "lessons/11/tts/8eae91e8b085.m.mp3",
"0|today is a special day for my family.": "lessons/11/tts/5ff38b968ed6.m.mp3",
"0|dirty": "lessons/11/tts/d19e8603be70.m.mp3",
"0|my hands are dirty.": "lessons/11/tts/e0922566ff0d.m.mp3",
"0|convenient": "lessons/11/tts/99be4383d215.m.mp3",
"0|the convenience store is open 24 hours. it's very convenient.": "lessons/11/tts/bc6c99db3285.m.mp3",
"0|car /kɑː/": "lessons/11/tts/011e65930746.m.mp3",
"0|fast /fɑːst/": "lessons/11/tts/0bb9955557ec.m.mp3",
"0|father /ˈfɑːðə/": "lessons/11/tts/8f6048832509.m.mp3",
"0|park /pɑːk/": "lessons/11/tts/cd0de51a96f0.m.mp3",
"0|garden /ˈɡɑːdn/": "lessons/11/tts/be3a0c40f462.m.mp3",
"0|are /ɑː/": "lessons/11/tts/4a8fcb009dc1.m.mp3",
"0|horse /hɔːs/": "lessons/11/tts/09f790580a40.m.mp3",
"0|short /ʃɔːt/": "lessons/11/tts/c6af65f643d8.m.mp3",
"0|sport /spɔːt/": "lessons/11/tts/0fe9611ce0fc.m.mp3",
"0|small /smɔːl/": "lessons/11/tts/c74ee35d0de3.m.mp3",
"0|awful /ˈɔːfəl/": "lessons/11/tts/712aa8bc45e5.m.mp3",
"0|a big umbrella": "lessons/11/tts/51e893ae120d.m.mp3",
"0|a short email": "lessons/11/tts/3921a567f7c1.m.mp3",
"0|brown eggs": "lessons/11/tts/516aad039ec1.m.mp3",
"0|an old man": "lessons/11/tts/d7853793f171.m.mp3",
"0|an orange coat": "lessons/11/tts/9a1d3a11025d.m.mp3",
"0|an expensive watch": "lessons/11/tts/3e312faed54e.m.mp3",
"0|the car is expensive.": "lessons/11/tts/cfb30879e087.m.mp3",
"0|the drink is very good.": "lessons/11/tts/98d90fc893d2.m.mp3",
"0|the food is delicious.": "lessons/11/tts/e5c70d3ba8cc.m.mp3",
"0|they are comfortable.": "lessons/11/tts/c5458060d7b2.m.mp3",
"0|a beautiful girl": "lessons/11/tts/df6bee31fd2a.m.mp3",
"0|an old house": "lessons/11/tts/a626376feab2.m.mp3",
"0|my yellow bag": "lessons/11/tts/c0ef29919ac8.m.mp3",
"0|the blue glasses": "lessons/11/tts/caf4d48f2d32.m.mp3",
"0|a big umbrella · a short email · a brown egg": "lessons/11/tts/5db8a02fe348.m.mp3",
"0|an old man · an orange coat · an expensive watch · an ugly house": "lessons/11/tts/79df16e2e0b8.m.mp3",
"0|it's difficult for me to learn english. → tôi thấy việc học tiếng anh khó.": "lessons/11/tts/1d9ea9c44510.m.mp3",
"0|it's important for students to study every day. → việc học mỗi ngày là quan trọng đối với học sinh.": "lessons/11/tts/7aa94bf32b29.m.mp3",
"0|it's too expensive for me.": "lessons/11/tts/45d09e793084.m.mp3",
"0|it's cheap and convenient.": "lessons/11/tts/0648f71ee271.m.mp3",
"0|this place is really crowded.": "lessons/11/tts/063fa4e0b1d8.m.mp3",
"0|is it safe here at night?": "lessons/11/tts/006ee52c59ee.m.mp3",
"0|be careful! it's dangerous.": "lessons/11/tts/31af0c89640a.m.mp3",
"0|this bag is heavy. can you help me?": "lessons/11/tts/c549254055df.m.mp3",
"0|the room is dirty.": "lessons/11/tts/b02f666fcc09.m.mp3",
"0|this sofa is so comfortable.": "lessons/11/tts/2a22ecdb9edd.m.mp3",
"0|that's awesome!": "lessons/11/tts/ea9b552d717a.m.mp3",
"0|it's difficult for me to get up early.": "lessons/11/tts/315b38d5330f.m.mp3",
"0|it's important for students to study every day.": "lessons/11/tts/047530870437.m.mp3",
"0|the hotel is cheap, but the rooms are dirty.": "lessons/11/tts/adc0712f49a9.m.mp3",
"0|my father is a doctor. he works in a very crowded hospital.": "lessons/11/tts/e4db35c15863.m.mp3",
"0|our new apartment is small, but it's very comfortable.": "lessons/11/tts/1d993a25f94f.m.mp3",
"0|the car is expensive. · the drink is very good.": "lessons/11/tts/881312172074.m.mp3",
"0|a beautiful girl · an old house": "lessons/11/tts/9a514b22fe27.m.mp3",
"0|a big umbrella · a short email": "lessons/11/tts/b8a614df4d6f.m.mp3",
"0|an old man · an orange coat": "lessons/11/tts/a83d93883262.m.mp3",
"0|it's difficult for me to learn english.": "lessons/11/tts/0c98daacad91.m.mp3",
"0|describe your workplace. i work in a small office. it is ...": "lessons/11/tts/1b29e638aa28.m.mp3",
"0|i work in a small office. it is clean and comfortable. the street outside is crowded, but it is convenient because there is a cheap café downstairs.": "lessons/11/tts/8680225ab6c6.m.mp3",
"0|i work in a big company. it is a modern building. my office is bright and comfortable, but my desk is old.": "lessons/11/tts/7c709adefef2.m.mp3",
"0|describe your hometown. my hometown is ... the people are ...": "lessons/11/tts/f9a67e25b459.m.mp3",
"0|my hometown is small and quiet. the people are friendly. the food is delicious and cheap.": "lessons/11/tts/fc3833bd0cbe.m.mp3",
"0|my hometown is a stunning place near the sea. it is crowded in summer, but the people are very friendly.": "lessons/11/tts/12cadda7f9cd.m.mp3",
"0|describe your house. my house is ... it is ...": "lessons/11/tts/0f6509dc54d0.m.mp3",
"0|my house is small, but it is very comfortable. it is near a market, so it is convenient.": "lessons/11/tts/90060fd43c2c.m.mp3",
"0|my house is big and old. it is safe and quiet. my living room is very comfortable.": "lessons/11/tts/b8d22a84d962.m.mp3",
"0|is your city crowded?": "lessons/11/tts/b3e134a5a1d8.m.mp3",
"0|yes, it is. it's very crowded in the evening.": "lessons/11/tts/b225ed35ca4e.m.mp3",
"0|no, it isn't. it's quiet and safe.": "lessons/11/tts/a693ac87d7cb.m.mp3",
"0|is the food in your city cheap or expensive?": "lessons/11/tts/0484d6a724ac.m.mp3",
"0|it's cheap. i can eat a good meal for fifty thousand dong.": "lessons/11/tts/12b69ba45faf.m.mp3",
"0|it's a little expensive, but it's delicious.": "lessons/11/tts/89c9cb652916.m.mp3",
"0|is your workplace convenient? why?": "lessons/11/tts/14735fd07583.m.mp3",
"0|yes, it is. it's near my house and there's a bus stop next to it.": "lessons/11/tts/c4ab20f8dd93.m.mp3",
"0|is your bag heavy today?": "lessons/11/tts/d89549bf2187.m.mp3",
"0|yes, it is. i have my laptop in it.": "lessons/11/tts/a23f02cee5ee.m.mp3",
"0|no, it isn't. it's very light today.": "lessons/11/tts/c74160ba9d4a.m.mp3",
"0|what is a special place for you? why?": "lessons/11/tts/35884ba91308.m.mp3",
"0|my grandmother's house is special for me. it's small and old, but very comfortable.": "lessons/11/tts/3122bbeed1cd.m.mp3",
"0|is it difficult for you to learn english? why?": "lessons/11/tts/2e48d5d13648.m.mp3",
"0|yes, it is. it's difficult for me to speak fast.": "lessons/11/tts/a7c562e2fef0.m.mp3",
"0|no, it isn't. it's fun for me to learn english.": "lessons/11/tts/85f7e09a97d2.m.mp3",
"0|this watch is too expensive.": "lessons/11/tts/b1aafd681115.m.mp3",
"0|this street is very crowded in the evening.": "lessons/11/tts/d83feaa196f5.m.mp3",
"0|this room is very dirty.": "lessons/11/tts/6a87b7432a77.m.mp3",
"0|this room is so dirty.": "lessons/11/tts/0f6cc261d70e.m.mp3",
"0|is it safe here?": "lessons/11/tts/55b3584bcc78.m.mp3",
"0|is this place safe?": "lessons/11/tts/288916acf24a.m.mp3",
"0|it's important for me to study english every day.": "lessons/11/tts/04a87bf28cea.m.mp3",
"0|it's important for me to learn english every day.": "lessons/11/tts/8426dd64c9e8.m.mp3",
"0|this chair is comfortable, but it's a bit heavy.": "lessons/11/tts/b1bb255a73bd.m.mp3",
"0|this chair is comfortable but a little heavy.": "lessons/11/tts/0e75bdc2fc64.m.mp3",
"0|an ugly house": "lessons/11/tts/85c721e70f74.m.mp3",
"0|an easy exercise": "lessons/11/tts/58e190f74d83.m.mp3",
"0|my old id card": "lessons/11/tts/a429ecc0d8f9.m.mp3",
"0|hi, ben! is this your new apartment?": "lessons/11/tts/7b8d7cf30ec0.m.mp3",
"1|yes! it's small, but it's very comfortable.": "lessons/11/tts/7ae6da208e3c.f.mp3",
"0|i like it. is the area safe?": "lessons/11/tts/4dba939b3027.m.mp3",
"1|yes, it's very safe. and there is a convenient supermarket next to my building.": "lessons/11/tts/5d41c1dad4f4.f.mp3",
"0|nice! is the rent expensive?": "lessons/11/tts/01ba283d370b.m.mp3",
"1|no, it's cheap. it's only five million dong a month.": "lessons/11/tts/5875fcf907b8.f.mp3",
"0|that's awesome! is the street busy?": "lessons/11/tts/e0cd4145132a.m.mp3",
"1|yes, it's crowded in the evening, but it's quiet at night.": "lessons/11/tts/22bd344470d7.f.mp3",
"0|and your neighbors?": "lessons/11/tts/aecc77c6be57.m.mp3",
"1|they're very friendly. the old man next door is special. he makes noodles for me every sunday.": "lessons/11/tts/85f1c9707650.f.mp3",
"0|wow! what's in that big box?": "lessons/11/tts/008f5e342412.m.mp3",
"1|it's my new bookshelf. it's heavy, so i need help.": "lessons/11/tts/10a48da9a846.f.mp3",
"0|no problem. let's move it together!": "lessons/11/tts/d7adb6a201d6.m.mp3",
"1|thanks, anna. you're awesome!": "lessons/11/tts/27bbbacc06de.f.mp3",
"0|this jacket is two hundred and fifty thousand dong.": "lessons/11/tts/096499a48632.m.mp3",
"0|the room is only three hundred thousand dong a night.": "lessons/11/tts/5303870f88a0.m.mp3",
"0|this box is twelve kilos.": "lessons/11/tts/e1b20b91ac5e.m.mp3",
"0|my new laptop is only one point three kilos.": "lessons/11/tts/872507844978.m.mp3",
"0|the watch is fifteen million dong.": "lessons/11/tts/99d4cb85eaaf.m.mp3",
"0|he has an expensive car.": "lessons/11/tts/bfce402fd5f1.m.mp3",
"0|she is an old woman.": "lessons/11/tts/d8b10649beae.m.mp3",
"0|the flowers are stunning.": "lessons/11/tts/3a58a661cbf9.m.mp3",
"0|these bags are heavy.": "lessons/11/tts/67241fb3da80.m.mp3",
"0|this is a cheap hotel.": "lessons/11/tts/4686235365c6.m.mp3",
"0|the street is crowded on sunday.": "lessons/11/tts/cf82b64dab91.m.mp3",
"0|it's important for her to study every day.": "lessons/11/tts/16f0e153b720.m.mp3",
"0|i live in a small apartment in ho chi minh city. it is comfortable and very convenient, because there is a supermarket downstairs. the area is safe, and the rent is cheap. the street is crowded in the evening, but it is quiet at night. my neighbors are friendly. it's difficult for me to find a better place, so i love my home.": "lessons/11/tts/39bffd6f96e0.m.mp3"
});
/* TTS-CLIPS-END */
