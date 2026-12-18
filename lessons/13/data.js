/* ====== DỮ LIỆU BÀI 13 · EMOTIONS (Cảm xúc) ======
   Slide: từ vựng cảm xúc (happy, sad, angry, exhausted, excited about, worried about, relaxed, bored with, surprised, scared of),
          furious/grateful/thrilled/proud/impressed, making sentences, let's talk, hỏi - đáp về cảm xúc, listening (slide), phát âm -es, tình huống "How do you feel?".
   Bài nghe về nhà (theo yêu cầu cô Hồng), lấy từ allthingslistening.com · Emotions (easy):
     Nghe 1 = Dialog 2 "Are You Okay?"  (audio/listen1.mp3)  – câu hỏi theo ảnh 1
     Nghe 2 = Dialog 3 "Let's Watch It!" (audio/listen2.mp3)  – câu hỏi theo ảnh 2
   Mỗi bài nghe có thêm dictation (cloze cả đoạn hội thoại) giống bài 28.
   Ảnh: dùng đúng ảnh trong slide (slide 3 từ vựng, slide 5 making sentences, slide 10 tình huống).
   THEME riêng: "Mood lagoon" – chỉ áp dụng khi mở bài 13. */
(function(){

/* ---------- Theme riêng của bài 13 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=13(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-13")) return;
  const css = `
:root{
  --pink:#ffd6e4;--pink2:#d6336c;--pinkd:#8c1646;
  --lav:#e5ddff;--lav2:#6741d9;--lavd:#3b2594;
  --lemon:#fff3bf;--lemon2:#b45f06;--lemond:#6b3a00;
  --peach:#ffe0cc;--peach2:#d9480f;--peachd:#7d2a08;
  --sky:#d0ebff;--sky2:#1971c2;--skyd:#0b4a85;
  --mint:#c3fae8;--mint2:#0a8a68;--mintd:#08614a;
  --line:#e7e3f3;
}
body{background:radial-gradient(circle at 12% 8%,#ffe9f1 0,transparent 38%),radial-gradient(circle at 90% 20%,#d8f4ee 0,transparent 40%),linear-gradient(180deg,#f4f1ff 0%,#fff7ef 100%) fixed}
.hero{position:relative;overflow:hidden;border:none;padding-bottom:34px;
  background:linear-gradient(115deg,#0d3b66 0%,#4b2a9b 52%,#c2255c 100%);box-shadow:0 10px 28px rgba(60,30,120,.28)}
.hero::after{content:"😄 😢 😠 🤩 😴 😲";position:absolute;right:18px;bottom:6px;font-size:28px;letter-spacing:8px;opacity:.5;pointer-events:none}
.hero h1{color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.3)}
.hero p,.hero .note,.hero label{color:#eee9ff}
.hero-logo{background:#fff;border-radius:16px;padding:6px 10px;height:78px;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.bar .fill,.hwbar .fill{background:linear-gradient(90deg,#0a8a68,#f5b301,#d6336c)}
.tabs button.on{background:#4b2a9b;border-color:#4b2a9b}
.part{border-width:3px;border-color:var(--c2);box-shadow:0 8px 22px rgba(70,40,140,.12)}
.phead{background:var(--c2)}
.phead h2,.phead h2 .vi-sub{color:#fff}
.phead .tag{background:#fff;color:var(--cd)}
.sub{background:var(--c);border-left:7px solid var(--c2);border-radius:6px 14px 14px 6px}
.q{padding:14px 12px;border-bottom:none;border-radius:14px;margin:6px 0}
.q:nth-child(odd){background:color-mix(in srgb,var(--c) 28%,#fff)}
.qn{background:var(--c2);color:#fff;border-radius:99px}
.opt{border-radius:14px;background:#fff}
.opt:hover:not(:disabled){background:var(--c)}
.qimg{width:auto;height:auto;max-width:100%;max-height:230px;object-fit:contain;display:block;margin:0 auto 10px;border-radius:18px;border:3px solid var(--c2);background:#fff7e6}
.face{border-width:3px;border-color:var(--c)}
.btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}
@media (max-width:600px){.hero-logo{height:56px;padding:4px 8px}.hero::after{font-size:20px;letter-spacing:4px}}
`;
  const st = document.createElement("style"); st.id = "theme-13"; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();

/* alt("{He is|He's} tired") → tất cả các cách viết được chấp nhận */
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
 {w:"Happy",ipa:"/ˈhæpi/",vi:"vui, hạnh phúc (cheerful /ˈtʃɪrfəl/: vui vẻ)",ex:"I'm happy when I see my friends.",img:"Happy",say:"happy. cheerful."},
 {w:"Sad",ipa:"/sæd/",vi:"buồn (upset /ʌpˈset/: buồn bực)",ex:"She was sad when her friend moved away.",img:"Sad",say:"sad. upset."},
 {w:"Angry",ipa:"/ˈæŋɡri/",vi:"tức giận",ex:"My boss is angry about the mistake.",img:"Angry"},
 {w:"Exhausted",ipa:"/ɪɡˈzɔːstɪd/",vi:"kiệt sức, rất mệt",ex:"I'm exhausted after a long day at work.",img:"Exhausted"},
 {w:"Excited",ipa:"/ɪkˈsaɪtɪd/",vi:"háo hức (excited about)",ex:"We're excited about our trip to Da Nang.",img:"Excited"},
 {w:"Worried",ipa:"/ˈwɜːrid/",vi:"lo lắng (worried about)",ex:"I'm worried about the test this weekend.",img:"Worried"},
 {w:"Relaxed",ipa:"/rɪˈlækst/",vi:"thư giãn, thoải mái",ex:"I feel relaxed when I listen to music.",img:"Relaxed"},
 {w:"Bored",ipa:"/bɔːrd/",vi:"chán (bored with)",ex:"I'm bored with this movie.",img:"Bored"},
 {w:"Surprised",ipa:"/sərˈpraɪzd/",vi:"ngạc nhiên",ex:"She was surprised to see me.",img:"Surprised"},
 {w:"Scared",ipa:"/skerd/",vi:"sợ (scared of)",ex:"He is scared of cockroaches.",img:"Scared"},
 {w:"Stressed",ipa:"/strest/",vi:"căng thẳng, áp lực",ex:"I feel stressed when I have lots of work.",img:"Stressed"}
];

const PHRASES = [
 ["","How are you feeling today?","Hôm nay bạn cảm thấy thế nào?"],
 ["","How do you feel about that?","Bạn thấy sao về chuyện đó?"],
 ["","Are you okay? / Are you alright?","Bạn ổn chứ?"],
 ["","What's wrong? / What's bothering you?","Có chuyện gì vậy? / Điều gì làm bạn phiền lòng?"],
 ["","What's on your mind?","Bạn đang nghĩ gì vậy?"],
 ["","Can I do anything for you?","Tôi giúp gì được cho bạn không?"],
 ["","Couldn't be better!","Quá tuyệt rồi!"],
 ["","I'm doing great. / I'm good.","Tôi rất khỏe. / Tôi ổn."],
 ["","I'm feeling a bit tired / exhausted.","Tôi hơi mệt / kiệt sức."],
 ["","I've had a long / rough day.","Tôi đã có một ngày dài / tồi tệ."],
 ["","I'm a bit stressed out right now.","Lúc này tôi hơi căng thẳng."],
 ["","You should relax and try to stay calm.","Bạn nên thư giãn và cố giữ bình tĩnh."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Emotions · Từ vựng cảm xúc",words:VOCAB.map(v=>v.w)},
 {type:"table",c:"lav",title:"What emotions can you hear? · Nghĩa các từ cảm xúc",table:{head:["Word","Nghĩa","Ví dụ"],rows:[
   ["sad","buồn","I'm sad today."],
   ["happy","vui","We're happy to see you."],
   ["angry","tức giận","He is angry with me."],
   ["furious","very angry","She was furious about the noise."],
   ["grateful","biết ơn","I'm grateful for your help."],
   ["thrilled","vui sướng","We're thrilled about the news."],
   ["proud (of sb)","tự hào (về ai)","I'm proud of my son."],
   ["impressed (with sb/sth)","ấn tượng (về ai / cái gì)","I'm impressed with your English."],
   ["excited (about N / V-ing)","háo hức (về cái gì)","We're excited about going to Hue."]
 ]},note:"Cảm xúc + giới từ: worried about · excited about · bored with · scared of · proud of · impressed with."},
 {type:"grammar",c:"lemon",title:"Be + feeling + preposition",items:[
   {rule:"I'm worried about the test. · She's excited about the trip.",ex:["worried about + N / V-ing","excited about + N / V-ing"]},
   {rule:"He's scared of ghosts. · I'm bored with this lesson.",ex:["scared of + N","bored with + N"]},
   {rule:"Tính từ đuôi -ed nói về CẢM XÚC của người; đuôi -ing nói về điều gây ra cảm xúc.",ex:["I'm bored. The movie is boring.","I'm excited. The trip is exciting."]}
 ]},
 {type:"dialogs",c:"sky",title:"Ask and answer about feelings",groups:[
   {title:"How are you feeling today?",lines:[["Alex","Hey Sam! How are you feeling today?"],["Sam","Oh, hey Alex. To be honest, I'm feeling a bit stressed lately."],["Alex","What's wrong with you? Can I do anything for you?"],["Sam","Because I have lots of work to do. I don't even have time to relax!"]]}
 ]},
 {type:"phrases",c:"peach",title:"Useful phrases · Asking and answering",phrases:PHRASES},
 {type:"table",c:"mint",title:"Listening · Emotions",audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/feelings.mp3"},table:{head:["Question","Answer"],rows:[
   ["1. What makes the speaker sad?","B. Getting a bad mark or when someone they like moves away"],
   ["2. What makes the speaker happy?","C. Going to parties and being with friends"],
   ["3. What makes the speaker angry?","A. Their brother breaking their toy"],
   ["4. What is the best way to deal with anger?","B. Stay calm and talk things over"],
   ["5. What does the speaker do when feeling sad sometimes?","C. They smile because it makes them feel a little better."]
 ]}},
 {type:"table",c:"pink",title:"Pronunciation · -s / -es endings",audio:{label:"Nghe các từ",src:"audio/es_sounds.mp3"},table:{head:["Sound","When to use","Examples"],rows:[
   ["/ɪz/","Sau âm xuýt /s, z, ʃ, tʃ, dʒ, ʒ/","classes, dishes, bridges"],
   ["/s/","Sau âm vô thanh /p, t, k, f, θ/","maps, cats, rocks"],
   ["/z/","Sau các âm còn lại","dogs, pens, trees"]
 ]},note:"does · finishes · goes · likes · lives · teaches · watches · writes"}
];

/* Bài nghe về nhà */
const L1 = [{label:"Listening 1 · Are You Okay?",src:"audio/listen1.mp3"}];
const L2 = [{label:"Listening 2 · Let's Watch It!",src:"audio/listen2.mp3"}];

/* Dictation: cả đoạn hội thoại, chỗ trống viết {{đáp án|đáp án khác}} */
const DICT1 =
"Dad: Hey, are you {{okay}}, Tom? You don't {{look}} well.\n" +
"Tom: I feel {{nervous}} about my {{math|maths}} test.\n" +
"Dad: You should {{relax}} and try to stay {{calm}}.\n" +
"Tom: Well then, can you {{help}} me {{study}}?";

const DICT2 =
"Tom: I'm so {{bored}}. There's {{nothing}} to do.\n" +
"Dad: I'm {{surprised}}. Why don't you watch {{TV|television}}?\n" +
"Dad: I hear there's a great {{movie|film}} on {{Netflix}}.\n" +
"Tom: Let's {{watch}} it.";

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Emotions",tvi:"Từ vựng: Cảm xúc",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Look and choose",d:"Choose the word that matches the face.",noPrompt:true,items:[
   {t:"mcq",id:"1b1",q:"",img:"Happy",o:["happy","angry","tired"],a:0,compact:true,e:"happy = vui."},
   {t:"mcq",id:"1b2",q:"",img:"Scared",o:["bored","scared","relaxed"],a:1,compact:true,e:"scared = sợ."},
   {t:"mcq",id:"1b3",q:"",img:"Bored",o:["excited","worried","bored"],a:2,compact:true,e:"bored = chán."},
   {t:"mcq",id:"1b4",q:"",img:"Surprised",o:["surprised","sad","proud"],a:0,compact:true,e:"surprised = ngạc nhiên."},
   {t:"mcq",id:"1b5",q:"",img:"Exhausted",o:["relaxed","exhausted","thrilled"],a:1,compact:true,e:"exhausted = kiệt sức."},
   {t:"mcq",id:"1b6",q:"",img:"Relaxed",o:["scared","nervous","relaxed"],a:2,compact:true,e:"relaxed = thư giãn."},
   {t:"mcq",id:"1b7",q:"",img:"Worried",o:["worried","impressed","happy"],a:0,compact:true,e:"worried = lo lắng."},
   {t:"mcq",id:"1b8",q:"",img:"Sad",o:["angry","sad","bored"],a:1,compact:true,e:"sad = buồn."}
  ]},
  {sub:"1C · Match the faces",d:"Match each picture with the correct word.",items:[
   {t:"match",id:"1c",pairs:["Angry","Bored","Excited","Relaxed","Sad","Scared"]}
  ]},
  {sub:"1D · Spelling",d:"Put the letters in the correct order.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"angry",img:"Angry"},
   {t:"scramble",id:"1d2",word:"scared",img:"Scared"},
   {t:"scramble",id:"1d3",word:"bored",img:"Bored"},
   {t:"scramble",id:"1d4",word:"relaxed",img:"Relaxed"},
   {t:"scramble",id:"1d5",word:"excited",img:"Excited"},
   {t:"scramble",id:"1d6",word:"worried",img:"Worried"}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,d:"Tap 🔊 and write the word you hear.",items:[
   {t:"type",id:"1e1",say:"relaxed",q:"",ans:["relaxed"],e:"relaxed = thư giãn."},
   {t:"type",id:"1e2",say:"surprised",q:"",ans:["surprised"],e:"surprised = ngạc nhiên."},
   {t:"type",id:"1e3",say:"furious",q:"",ans:["furious"],e:"furious = cực kỳ tức giận."},
   {t:"type",id:"1e4",say:"grateful",q:"",ans:["grateful"],e:"grateful = biết ơn."},
   {t:"type",id:"1e5",say:"thrilled",q:"",ans:["thrilled"],e:"thrilled = vui sướng."},
   {t:"type",id:"1e6",say:"stressed",q:"",ans:["stressed"],e:"stressed = căng thẳng."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"I'm worried about my exam tomorrow.",q:"“I'm worried about my exam tomorrow.”",o:["Tôi lo lắng về kỳ thi ngày mai.","Tôi háo hức về kỳ thi ngày mai.","Tôi đã thi xong rồi."],a:0,e:"worried about = lo lắng về."},
   {t:"mcq",id:"1f2",say:"She was furious because her phone was broken.",q:"“She was furious because her phone was broken.”",o:["Cô ấy rất vui vì có điện thoại mới.","Cô ấy cực kỳ tức giận vì điện thoại bị hỏng.","Cô ấy buồn vì mất điện thoại."],a:1,e:"furious = cực kỳ tức giận."},
   {t:"mcq",id:"1f3",say:"I'm grateful for your help.",q:"“I'm grateful for your help.”",o:["Tôi tự hào về sự giúp đỡ của bạn.","Tôi biết ơn sự giúp đỡ của bạn.","Tôi không cần bạn giúp."],a:1,e:"grateful for = biết ơn vì."},
   {t:"type",id:"1f4",q:"Tôi hơi lo lắng về bài kiểm tra cuối tuần này.",ans:alt("I'm {a bit|a little|slightly} {worried|nervous} about the test this weekend","I'm {a bit|a little} {worried|nervous} about this weekend's test","I am {a bit|a little} {worried|nervous} about the test this weekend"),hint:"a bit worried about…",e:"I'm a bit worried about the test this weekend."},
   {t:"type",id:"1f5",q:"Chúng tôi rất háo hức về chuyến đi.",ans:alt("We're {very|so|really} excited about {the|our} trip","We are {very|so|really} excited about {the|our} trip"),hint:"excited about",e:"We're very excited about the trip."},
   {t:"type",id:"1f6",q:"Anh ấy sợ gián.",ans:alt("He {is|'s} scared of cockroaches","He is {afraid|scared} of cockroaches","He's {afraid|scared} of cockroaches"),hint:"scared of",e:"He is scared of cockroaches."},
   {t:"type",id:"1f7",q:"Tôi tự hào về con gái của tôi.",ans:alt("I'm proud of my daughter","I am proud of my daughter"),hint:"proud of",e:"I'm proud of my daughter."},
   {t:"mcq",id:"1f8",say:"I'm too tired to cook dinner, so I ordered some noodles.",q:"“I'm too tired to cook dinner, so I ordered some noodles.”",o:["Tôi quá mệt để nấu bữa tối nên tôi đã gọi mì.","Tôi nấu bữa tối xong nên tôi nghỉ ngơi.","Tôi đói nên tôi nấu mì."],a:0,e:"too tired to… = quá mệt để…; cook / noodles – Bài 12."},
   {t:"mcq",id:"1f9",say:"She was thrilled when her brother helped her clean the kitchen.",q:"“She was thrilled when her brother helped her clean the kitchen.”",o:["Cô ấy rất vui khi anh trai giúp cô ấy dọn bếp.","Cô ấy giận khi anh trai không giúp.","Cô ấy dọn bếp một mình và thấy chán."],a:0,e:"clean the kitchen – Bài 18; thrilled – Bài 13."},
   {t:"type",id:"1f10",q:"Anh ấy quá lười để đổ rác nên mẹ anh ấy rất tức giận.",ans:alt("He is too lazy to take out the {rubbish|trash|garbage}, so his mother is {furious|angry|very angry}","He's too lazy to take out the {rubbish|trash|garbage} so his {mother|mum|mom} is {furious|angry|very angry}"),hint:"too lazy to · furious",e:"lazy – Bài 16; take out the rubbish – Bài 18; furious – Bài 13."},
   {t:"type",id:"1f11",q:"Tôi lo lắng vì tôi phải nói tiếng Anh trước nhiều người.",ans:alt("I'm {worried|nervous} because I have to speak English in front of many people","I am {worried|nervous} because I have to speak English in front of {many|a lot of|lots of} people","I'm {worried|nervous} because I {have|need} to speak English in front of {many|a lot of} people"),hint:"worried · in front of",e:"in front of – Bài 28; speak English – Bài 3; worried – Bài 13."},
   {t:"type",id:"1f12",q:"Sau một ngày dài ở văn phòng, tôi kiệt sức và muốn đi ngủ sớm.",ans:alt("After a long day at the office, I'm exhausted and I want to go to bed early","After a long day at the office I am exhausted and want to go to bed early","After a long day at {the|my} office, I'm exhausted and want to {go to bed|sleep} early"),hint:"After a long day… · exhausted",e:"office / jobs – Bài 9; typical day – Bài 10; exhausted – Bài 13."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp và mẫu câu",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"be + worried / excited about + N / V-ing",vi:"lo lắng / háo hức về…",ex:"I'm excited about going to Hue."},
   {en:"be + scared of / proud of + N",vi:"sợ… / tự hào về…",ex:"She's scared of ghosts."},
   {en:"be + bored / impressed with + N",vi:"chán… / ấn tượng với…",ex:"I'm bored with this lesson."},
   {en:"-ed = how a person feels · -ing = what causes the feeling",vi:"-ed: cảm xúc của người · -ing: điều gây ra cảm xúc",ex:"I'm bored. This movie is boring."},
   {en:"How are you feeling today? – I'm feeling a bit tired.",vi:"hỏi và trả lời về cảm xúc",ex:"What's wrong? – I've had a rough day."}
  ],items:[
   {t:"mcq",id:"2a1",q:"I'm ___ about my exam tomorrow.",o:["worried","worrying","worry"],a:0,compact:true,e:"I'm worried about… (cảm xúc của người)."},
   {t:"mcq",id:"2a2",q:"She is scared ___ cockroaches.",o:["of","about","with"],a:0,compact:true,e:"scared of."},
   {t:"mcq",id:"2a3",q:"He is excited ___ going to Da Nang.",o:["at","about","of"],a:1,compact:true,e:"excited about + V-ing."},
   {t:"mcq",id:"2a4",q:"I'm bored ___ this lesson.",o:["with","to","for"],a:0,compact:true,e:"bored with."},
   {t:"mcq",id:"2a5",q:"The film is really ___. I fell asleep.",o:["bored","boring","bore"],a:1,compact:true,e:"Phim gây ra cảm giác chán → boring."},
   {t:"mcq",id:"2a6",q:"We're very ___ of our daughter. She won a prize.",o:["proud","pride","prouded"],a:0,compact:true,e:"proud of."},
   {t:"mcq",id:"2a7",q:"How ___ you feeling today?",o:["are","do","does"],a:0,compact:true,e:"How are you feeling today?"},
   {t:"mcq",id:"2a8",q:"I'm impressed ___ your English.",o:["for","with","to"],a:1,compact:true,e:"impressed with."},
   {t:"mcq",id:"2a9",q:"I feel ___ today. I didn't sleep well.",o:["tiredly","tired","tire"],a:1,compact:true,e:"feel + tính từ: feel tired."},
   {t:"mcq",id:"2a10",q:"She was ___ when she saw the surprise party.",o:["surprise","surprising","surprised"],a:2,compact:true,e:"Cảm xúc của cô ấy → surprised."}
  ]},
  {sub:"2B · Making sentences",d:"Use the words to write a full sentence.",items:[
   {t:"type",id:"2b1",img:"s2a",q:"worried about / test / weekend",ans:alt("I'm worried about the test this weekend","I am worried about the test this weekend","I'm worried about the {test|exam} {at|on|this} the weekend","I'm worried about the test {at|on} the weekend","{He|She} is worried about the test this weekend","{He's|She's} worried about the test this weekend","We're worried about the test this weekend"),hint:"I'm … about the … this …",e:"I'm worried about the test this weekend."},
   {t:"type",id:"2b2",img:"s2b",q:"excited to / go / flatmates",ans:alt("I'm excited to go with my flatmates","I am excited to go with my flatmates","I'm excited to go {out|there} with my flatmates","I'm excited to go away with my flatmates","{He|She} is excited to go with {his|her} flatmates","{He's|She's} excited to go with {his|her} flatmates","We're excited to go with our flatmates"),hint:"excited to + V",e:"I'm excited to go with my flatmates."},
   {t:"type",id:"2b3",img:"s2c",q:"scared of / ghost",ans:alt("I'm scared of ghosts","I am scared of ghosts","I'm scared of {a|the} ghost","{He|She} is scared of ghosts","{He's|She's} scared of ghosts","{He|She} is scared of {a|the} ghost"),hint:"scared of + N",e:"I'm scared of ghosts."},
   {t:"type",id:"2b4",img:"Stressed",q:"stressed / lots of",ans:alt("I'm stressed because I have lots of work","I'm stressed because I have lots of homework","I am stressed because I have lots of work","I feel stressed because I have lots of work","I'm stressed. I have lots of work to do","I'm stressed because I have lots of things to do","I'm stressed out because I have lots of work","{He|She} is stressed because {he|she} has lots of work","I'm stressed {with|about} lots of work","I get stressed when I have lots of work"),hint:"stressed because I have lots of…",e:"I'm stressed because I have lots of work."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Order",blocks:[
  {sub:"3A · Put the words in order",d:"Tap the words in the correct order.",noPrompt:true,items:[
   {t:"order",id:"3a1",w:["How","are","feeling","today","you","?"],ans:"How are you feeling today?",e:"How are you feeling today?"},
   {t:"order",id:"3a2",w:["I'm","scared","ghosts","of","."],ans:"I'm scared of ghosts.",e:"scared of + N."},
   {t:"order",id:"3a3",w:["What's","wrong","you","with","?"],ans:"What's wrong with you?",e:"What's wrong with you?"},
   {t:"order",id:"3a4",w:["I've","had","a","long","day","."],ans:"I've had a long day.",e:"I've had a long day."},
   {t:"order",id:"3a5",w:["You","should","try","to","stay","calm","."],ans:"You should try to stay calm.",e:"should + V; try to stay calm."},
   {t:"order",id:"3a6",w:["I'm","bored","with","this","movie","."],ans:"I'm bored with this movie.",e:"bored with."}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Listening 1 · Are You Okay?",tvi:"Nghe 1: Bạn ổn chứ?",tag:"Listening",short:"Listening 1",blocks:[
  {sub:"4A · Listen and choose",d:"Listen to the conversation between Tom and his dad. Choose the correct answer.",noPrompt:true,audioTitle:"🎧 Listen:",audio:L1,items:[
   {t:"mcq",id:"4a1",q:"How does Tom feel?",o:["relaxed","angry","nervous"],a:2,e:"Tom: “I feel nervous about my math test.”"},
   {t:"mcq",id:"4a2",q:"Dad says Tom should try to . . .",o:["study more","stay calm","be happy"],a:1,e:"Dad: “You should relax and try to stay calm.”"},
   {t:"mcq",id:"4a3",q:"What kind of test will Tom have?",o:["English","history","math"],a:2,e:"my math test."}
  ]},
  {sub:"4B · Dictation: fill in the gaps",d:"Listen again and write the missing words in the conversation.",audioTitle:"🎧 Listen:",audio:L1,items:[
   {t:"cloze",id:"4b",text:DICT1,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 {id:"p5",c:"pink",n:"5",t:"Speaking",tvi:"Luyện nói: Nói về cảm xúc",tag:"Speaking",short:"Speaking",blocks:[
  {sub:"5A · Let's talk",d:"Record yourself. Answer each question in 2 or 3 sentences.",items:[
   {t:"speak",id:"9a1",q:"How do you feel today?",model:["I feel a bit tired today because I didn't sleep well.","But I'm happy because it's Saturday."]},
   {t:"speak",id:"9a2",q:"When do you feel happy?",model:["I feel happy when I'm with my family.","I'm also happy when I get good news."]},
   {t:"speak",id:"9a3",q:"Are you scared of cockroaches?",model:["Yes, I'm very scared of cockroaches! I scream when I see one.","No, I'm not scared of them, but I don't like them."]},
   {t:"speak",id:"9a4",q:"Do you feel excited when you travel? What makes you excited?",model:["Yes, I do. I'm excited about seeing new places and trying new food.","I always feel thrilled at the airport."]},
   {t:"speak",id:"9a5",q:"What do you do when you feel lonely?",model:["When I feel lonely, I call my best friend.","Sometimes I listen to music or go for a walk."]},
   {t:"speak",id:"9a6",q:"How do you relax when you have a bad day?",model:["When I have a bad day, I take a hot shower and watch a funny movie.","Then I feel relaxed and I go to bed early."]}
  ]},
  {sub:"5B · Talk to a friend",d:"Record yourself answering your friend.",items:[
   {t:"speak",id:"9b1",who:"Friend",line:"Hey! How are you feeling today?",q:"Answer your friend.",model:["Couldn't be better! I'm excited about the weekend.","I'm feeling a bit tired, to be honest."]},
   {t:"speak",id:"9b2",who:"Friend",line:"What's wrong? You don't look well.",q:"Say you had a rough day and explain why.",model:["I've had a rough day. I have lots of work and I'm a bit stressed out."]},
   {t:"speak",id:"9b3",who:"Friend",line:"Who makes you proud?",q:"Answer the question.",model:["My daughter makes me proud. She studies very hard.","I'm proud of my parents. They work hard for our family."]}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Listening 2 · Let's Watch It!",tvi:"Nghe 2: Cùng xem phim nhé!",tag:"Listening",short:"Listening 2",blocks:[
  {sub:"6A · Listen and choose",d:"Listen to Tom and his dad on Saturday afternoon. Choose the correct answer.",noPrompt:true,audioTitle:"🎧 Listen:",audio:L2,items:[
   {t:"mcq",id:"5a1",q:"How does Tom feel?",o:["surprised","bored","great"],a:1,e:"Tom: “I'm so bored. There's nothing to do.”"},
   {t:"mcq",id:"5a2",q:"Dad suggests watching a movie on . . .",o:["YouTube","Netflix","he doesn't say"],a:1,e:"Dad: “I hear there's a great movie on Netflix.”"}
  ]},
  {sub:"6B · Dictation: fill in the gaps",d:"Listen again and write the missing words in the conversation.",audioTitle:"🎧 Listen:",audio:L2,items:[
   {t:"cloze",id:"5b",text:DICT2,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 {id:"p7",c:"lav",n:"7",t:"Complete the Conversation",tvi:"Hoàn thành hội thoại",tag:"Cơ bản",short:"Conversation",blocks:[
  {sub:"7A · Alex and Sam",d:"Write ONE word in each gap.",items:[
   {t:"type",id:"6a1",q:"Alex: Hey Sam! How are you ____ today?",ans:["feeling"],hint:"f______",e:"How are you feeling today?"},
   {t:"type",id:"6a2",q:"Sam: Oh, hey Alex. To be ____, I'm feeling a bit stressed lately.",ans:["honest"],hint:"h_____",e:"To be honest = nói thật."},
   {t:"type",id:"6a3",q:"Alex: What's ____ with you? Can I do anything for you?",ans:["wrong","up","the matter"],hint:"w____",e:"What's wrong with you?"},
   {t:"type",id:"6a4",q:"Sam: I have ____ of work to do.",ans:["lots","a lot","loads","plenty"],hint:"l___",e:"lots of work."},
   {t:"type",id:"6a5",q:"Sam: I don't even have ____ to relax!",ans:["time"],hint:"t___",e:"have time to relax."},
   {t:"type",id:"6a6",q:"Alex: Why don't you take a short ____ and listen to some music?",ans:["break","rest","walk","nap"],hint:"b____",e:"take a break = nghỉ giải lao."},
   {t:"type",id:"6a7",q:"Sam: Good idea. I'm a bit ____ out right now.",ans:["stressed"],hint:"s______",e:"stressed out = căng thẳng."},
   {t:"type",id:"6a8",q:"Alex: Don't worry. Everything will be ____.",ans:["okay","ok","fine","alright","all right","better","good"],hint:"o___",e:"Everything will be okay."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Tiếng Anh đời thường",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"8A · Useful phrases",phrases:PHRASES},
  {sub:"8B · How do you feel?",d:"Read the situation. How do you feel?",items:[
   {t:"mcq",id:"7b1",img:"s7a",q:"You have a vacation tomorrow.",o:["Excited","Tired","Angry"],a:0,compact:true,e:"Sắp đi nghỉ → excited."},
   {t:"mcq",id:"7b2",img:"s7b",q:"You didn't sleep well last night.",o:["Excited","Tired","Proud"],a:1,compact:true,e:"Ngủ không ngon → tired."},
   {t:"mcq",id:"7b3",img:"s7c",q:"You lost your wallet.",o:["Relaxed","Thrilled","Worried"],a:2,compact:true,e:"Mất ví → worried."},
   {t:"mcq",id:"7b4",img:"s7d",q:"It's your birthday and your friends have a surprise party for you.",o:["Bored","Surprised","Scared"],a:1,compact:true,e:"Bữa tiệc bất ngờ → surprised / happy."},
   {t:"mcq",id:"7b5",img:"s7e",q:"You have to speak English in front of many people.",o:["Nervous","Relaxed","Furious"],a:0,compact:true,e:"Nói trước đám đông → nervous."}
  ]},
  {sub:"8C · Say the ending: /s/, /z/ or /ɪz/",d:"Tap 🔊 and choose the sound of the ending -s / -es.",noPrompt:true,items:[
   {t:"mcq",id:"7c1",say:"finishes",q:"",o:["/s/","/z/","/ɪz/"],a:2,compact:true,e:"finishes: sau âm /ʃ/ → /ɪz/."},
   {t:"mcq",id:"7c2",say:"likes",q:"",o:["/s/","/z/","/ɪz/"],a:0,compact:true,e:"likes: sau âm vô thanh /k/ → /s/."},
   {t:"mcq",id:"7c3",say:"lives",q:"",o:["/s/","/z/","/ɪz/"],a:1,compact:true,e:"lives: sau âm /v/ → /z/."},
   {t:"mcq",id:"7c4",say:"teaches",q:"",o:["/s/","/z/","/ɪz/"],a:2,compact:true,e:"teaches: sau âm /tʃ/ → /ɪz/."},
   {t:"mcq",id:"7c5",say:"writes",q:"",o:["/s/","/z/","/ɪz/"],a:0,compact:true,e:"writes: sau âm vô thanh /t/ → /s/."},
   {t:"mcq",id:"7c6",say:"goes",q:"",o:["/s/","/z/","/ɪz/"],a:1,compact:true,e:"goes: /ɡoʊz/ → /z/."}
  ]}
 ]},

 {id:"p9",c:"lav",n:"9",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao",short:"Advanced",blocks:[
  {sub:"9A · Find the mistake",d:"Tap the wrong word.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"I am boring with this movie.",bad:2,fix:"I am bored with this movie.",e:"Cảm xúc của người → bored."},
   {t:"err",id:"8a2",s:"She is worry about her exam.",bad:2,fix:"She is worried about her exam.",e:"be + worried."},
   {t:"err",id:"8a3",s:"He is scared from spiders.",bad:3,fix:"He is scared of spiders.",e:"scared of."},
   {t:"err",id:"8a4",s:"He is very excite about the party.",bad:3,fix:"He is very excited about the party.",e:"be + excited."},
   {t:"err",id:"8a5",s:"My parents are proud about me.",bad:4,fix:"My parents are proud of me.",e:"proud of."},
   {t:"err",id:"8a6",s:"I feel nervously about my test.",bad:2,fix:"I feel nervous about my test.",e:"feel + tính từ."}
  ]},
  {sub:"9B · Confusing words: -ed or -ing?",d:"Choose the correct word.",items:[
   {t:"mcq",id:"8b1",q:"The lesson was really ___. Everyone was asleep.",o:["bored","boring"],a:1,compact:true,e:"Bài học gây chán → boring."},
   {t:"mcq",id:"8b2",q:"I'm ___ about our trip to Hue next week.",o:["excited","exciting"],a:0,compact:true,e:"Cảm xúc của tôi → excited."},
   {t:"mcq",id:"8b3",q:"The test results were ___. I didn't expect them.",o:["surprised","surprising"],a:1,compact:true,e:"Kết quả gây bất ngờ → surprising."},
   {t:"mcq",id:"8b4",q:"I'm ___ because I have too much homework.",o:["stressed","stressful"],a:0,compact:true,e:"Cảm xúc của tôi → stressed."},
   {t:"mcq",id:"8b5",q:"That horror movie was very ___.",o:["scared","scary"],a:1,compact:true,e:"Phim gây sợ → scary."}
  ]},
  {sub:"9C · What would you say?",d:"Choose the best natural reply.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"Hey, are you okay? You don't look well.",q:"",o:["I've had a rough day. I'm exhausted.","Couldn't be better!","I'm scared of cockroaches."],a:0,e:"Đáp lại “You don't look well”: I've had a rough day."},
   {t:"mcq",id:"8c2",who:"Friend",line:"How are you feeling today?",q:"",o:["I'm doing great, thanks!","You should stay calm.","I'm bored with you."],a:0,e:"I'm doing great, thanks!"},
   {t:"mcq",id:"8c3",who:"Colleague",line:"What's bothering you?",q:"",o:["Because I like pizza.","I'm worried about tomorrow's meeting.","I'm doing great."],a:1,e:"I'm worried about…"},
   {t:"mcq",id:"8c4",who:"Friend",line:"I passed my driving test!",q:"",o:["That's terrible.","Congratulations! I'm so proud of you!","Why are you angry?"],a:1,e:"Congratulations! I'm proud of you."}
  ]},
  {sub:"9D · Writing",d:"Write 50–80 words about a day when you felt stressed or very happy.",items:[
   {t:"free",id:"8d1",q:"Describe the day: What happened? How did you feel? Why?",checks:["Use at least 4 feeling words (stressed, excited, proud…)","Use worried about / excited about / scared of","Say WHY you felt that way (because …)","50–80 words"],model:"Last Friday was a very stressful day. I was worried about my English presentation because I had to speak in front of many people. I felt nervous in the morning and I couldn't eat breakfast. But the presentation went well, and my teacher said she was impressed with my English. I was so proud of myself! In the evening I felt relaxed, so I watched a movie with my family."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["13"] = { id:"13", title:"Lesson 13: Emotions", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|happy. cheerful.": "lessons/13/tts/68169d1ffaf8.m.mp3",
"0|i'm happy when i see my friends.": "lessons/13/tts/93e9679514b1.m.mp3",
"0|sad. upset.": "lessons/13/tts/05f31490f6a4.m.mp3",
"0|she was sad when her friend moved away.": "lessons/13/tts/e42cf1ba0377.m.mp3",
"0|angry": "lessons/13/tts/eb3c77d8507a.m.mp3",
"0|my boss is angry about the mistake.": "lessons/13/tts/83e1a6a9eeca.m.mp3",
"0|exhausted": "lessons/13/tts/660dca3b506d.m.mp3",
"0|i'm exhausted after a long day at work.": "lessons/13/tts/495a83938661.m.mp3",
"0|excited": "lessons/13/tts/7d8a0d201e03.m.mp3",
"0|we're excited about our trip to da nang.": "lessons/13/tts/6b2b3df6626c.m.mp3",
"0|worried": "lessons/13/tts/05af994df3da.m.mp3",
"0|i'm worried about the test this weekend.": "lessons/13/tts/f9320b8724ee.m.mp3",
"0|relaxed": "lessons/13/tts/a7a70f6418ef.m.mp3",
"0|i feel relaxed when i listen to music.": "lessons/13/tts/02ab93780320.m.mp3",
"0|bored": "lessons/13/tts/1a5125ee876c.m.mp3",
"0|i'm bored with this movie.": "lessons/13/tts/b1b1bec8661b.m.mp3",
"0|surprised": "lessons/13/tts/8bb3a659c5a9.m.mp3",
"0|she was surprised to see me.": "lessons/13/tts/bf961074d494.m.mp3",
"0|scared": "lessons/13/tts/fee25e5e8c8b.m.mp3",
"0|he is scared of cockroaches.": "lessons/13/tts/d83d4a577ef4.m.mp3",
"0|stressed": "lessons/13/tts/cc2c3163b4b9.m.mp3",
"0|i feel stressed when i have lots of work.": "lessons/13/tts/654cf94dc84a.m.mp3",
"0|worried about + n / v-ing": "lessons/13/tts/3cdfb35611f2.m.mp3",
"0|excited about + n / v-ing": "lessons/13/tts/629fca708d3e.m.mp3",
"0|scared of + n": "lessons/13/tts/0bd1fac27da8.m.mp3",
"0|bored with + n": "lessons/13/tts/ac340241070d.m.mp3",
"0|i'm bored. the movie is boring.": "lessons/13/tts/d524317238ea.m.mp3",
"0|i'm excited. the trip is exciting.": "lessons/13/tts/71ba1a5b5dc6.m.mp3",
"0|hey sam! how are you feeling today?": "lessons/13/tts/cb0adc756f29.m.mp3",
"1|oh, hey alex. to be honest, i'm feeling a bit stressed lately.": "lessons/13/tts/691d41588c84.f.mp3",
"0|what's wrong with you? can i do anything for you?": "lessons/13/tts/881421927b9b.m.mp3",
"1|because i have lots of work to do. i don't even have time to relax!": "lessons/13/tts/ff6e5c03a07a.f.mp3",
"0|how are you feeling today?": "lessons/13/tts/3333bfa86c38.m.mp3",
"0|how do you feel about that?": "lessons/13/tts/73968b04acc3.m.mp3",
"0|are you okay?": "lessons/13/tts/196a13dcabcf.m.mp3",
"0|what's wrong?": "lessons/13/tts/6f34956cb41a.m.mp3",
"0|what's on your mind?": "lessons/13/tts/f2c4890095c2.m.mp3",
"0|can i do anything for you?": "lessons/13/tts/0951ff1319dc.m.mp3",
"0|couldn't be better!": "lessons/13/tts/9772f21bd11d.m.mp3",
"0|i'm doing great.": "lessons/13/tts/84fd2f627f60.m.mp3",
"0|i'm feeling a bit tired": "lessons/13/tts/a4401bede911.m.mp3",
"0|i've had a long": "lessons/13/tts/2e2146e6f21d.m.mp3",
"0|i'm a bit stressed out right now.": "lessons/13/tts/0520b91d9226.m.mp3",
"0|you should relax and try to stay calm.": "lessons/13/tts/a1cfb64f758d.m.mp3",
"0|sad": "lessons/13/tts/b81bc3d0d1ab.m.mp3",
"0|furious": "lessons/13/tts/0317fb54bc77.m.mp3",
"0|grateful": "lessons/13/tts/cf5dbf5cdeb4.m.mp3",
"0|thrilled": "lessons/13/tts/4884faa02339.m.mp3",
"0|i'm worried about my exam tomorrow.": "lessons/13/tts/8fa5838b8afc.m.mp3",
"0|she was furious because her phone was broken.": "lessons/13/tts/18d9b02dc783.m.mp3",
"0|i'm grateful for your help.": "lessons/13/tts/03f755c3ade0.m.mp3",
"0|i'm too tired to cook dinner, so i ordered some noodles.": "lessons/13/tts/a23c4e329d36.m.mp3",
"0|she was thrilled when her brother helped her clean the kitchen.": "lessons/13/tts/e4c95132f029.m.mp3",
"0|i'm excited about going to hue.": "lessons/13/tts/53cd64fc19f8.m.mp3",
"0|she's scared of ghosts.": "lessons/13/tts/d9e628bf13db.m.mp3",
"0|i'm bored with this lesson.": "lessons/13/tts/fceb93112af8.m.mp3",
"0|i'm bored. this movie is boring.": "lessons/13/tts/bcdff7c88489.m.mp3",
"0|what's wrong? – i've had a rough day.": "lessons/13/tts/6f9b14365923.m.mp3",
"0|i feel a bit tired today because i didn't sleep well.": "lessons/13/tts/f73d8c9b9d05.m.mp3",
"0|but i'm happy because it's saturday.": "lessons/13/tts/4d1176bfead9.m.mp3",
"0|i feel happy when i'm with my family.": "lessons/13/tts/61c8c2770309.m.mp3",
"0|i'm also happy when i get good news.": "lessons/13/tts/b0af2dea51ab.m.mp3",
"0|yes, i'm very scared of cockroaches! i scream when i see one.": "lessons/13/tts/655f58232611.m.mp3",
"0|no, i'm not scared of them, but i don't like them.": "lessons/13/tts/293eacf65790.m.mp3",
"0|yes, i do. i'm excited about seeing new places and trying new food.": "lessons/13/tts/8d6e54177136.m.mp3",
"0|i always feel thrilled at the airport.": "lessons/13/tts/ef33495c1e8a.m.mp3",
"0|when i feel lonely, i call my best friend.": "lessons/13/tts/84a9e46a5233.m.mp3",
"0|sometimes i listen to music or go for a walk.": "lessons/13/tts/30a1859f7bd7.m.mp3",
"0|when i have a bad day, i take a hot shower and watch a funny movie.": "lessons/13/tts/0673103b4f14.m.mp3",
"0|then i feel relaxed and i go to bed early.": "lessons/13/tts/cffa29856136.m.mp3",
"0|couldn't be better! i'm excited about the weekend.": "lessons/13/tts/b740a482b4ba.m.mp3",
"0|i'm feeling a bit tired, to be honest.": "lessons/13/tts/a0d2305b65d7.m.mp3",
"0|i've had a rough day. i have lots of work and i'm a bit stressed out.": "lessons/13/tts/509c556b967e.m.mp3",
"0|my daughter makes me proud. she studies very hard.": "lessons/13/tts/03a96d9aa572.m.mp3",
"0|i'm proud of my parents. they work hard for our family.": "lessons/13/tts/80848da1b5ce.m.mp3",
"0|finishes": "lessons/13/tts/fd019e4eea52.m.mp3",
"0|likes": "lessons/13/tts/27d01627c01b.m.mp3",
"0|lives": "lessons/13/tts/85779fb9b99f.m.mp3",
"0|teaches": "lessons/13/tts/d8cf10445b8f.m.mp3",
"0|writes": "lessons/13/tts/8a5849482d51.m.mp3",
"0|goes": "lessons/13/tts/8a0a016fd04e.m.mp3",
"0|i am bored with this movie.": "lessons/13/tts/731ebcb92f24.m.mp3",
"0|she is worried about her exam.": "lessons/13/tts/482ede0435c6.m.mp3",
"0|he is scared of spiders.": "lessons/13/tts/bf27ff7cf778.m.mp3",
"0|he is very excited about the party.": "lessons/13/tts/cbc5dd1f95fc.m.mp3",
"0|my parents are proud of me.": "lessons/13/tts/9dba27daf63b.m.mp3",
"0|i feel nervous about my test.": "lessons/13/tts/76cdc3f32db0.m.mp3",
"0|last friday was a very stressful day. i was worried about my english presentation because i had to speak in front of many people. i felt nervous in the morning and i couldn't eat breakfast. but the presentation went well, and my teacher said she was impressed with my english. i was so proud of myself! in the evening i felt relaxed, so i watched a movie with my family.": "lessons/13/tts/0967941cfa18.m.mp3"
});
/* TTS-CLIPS-END */
