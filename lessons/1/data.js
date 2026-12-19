/* ====== DỮ LIỆU BÀI 1 · VOWELS ======
   Slide: bảng IPA 20 nguyên âm (12 nguyên âm đơn + 8 nguyên âm đôi) và từ ví dụ.
   Theo yêu cầu của cô: phần Vocabulary = nguyên bảng nguyên âm (mỗi âm một thẻ, có loa);
   bài tập chỉ có 2 dạng: Speaking (đọc âm, ghi âm) và Sort (kéo từ vào đúng cột âm). */
(function(){

(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=1(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-1")) return;
  const st = document.createElement("style"); st.id = "theme-1";
  st.textContent = "p,.qwords,.q{white-space:pre-line}.face img{object-fit:contain;background:#fff;padding:6px;box-sizing:border-box}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}";
  (document.head || document.documentElement).appendChild(st);
})();

/* [số, âm, từ khoá, cách đọc 🔊, gợi ý tiếng Việt, từ ví dụ, câu ví dụ] */
const SOUNDS = [
 ["01","iː","sheep","sheep. see. tree. green.","i dài","see, tree, green, teacher, people","I see a green tree."],
 ["02","ɪ","ship","ship. sit. big. fish.","i ngắn","sit, big, fish, city, busy","The city is very busy in the morning."],
 ["03","ʊ","good","good. book. look. cook.","u ngắn","book, look, cook, sugar, woman","The woman is cooking with sugar."],
 ["04","uː","shoot","shoot. food. moon. school.","u dài","food, moon, school, student, noodles","The teacher is eating noodles at school."],
 ["05","ɪə","here","here. near. ear. idea.","ia","here, near, ear, idea, career","She has a clear idea about her career."],
 ["06","eɪ","wait","wait. day. say. play.","ây (ei)","day, say, play, paper, table","They play games every day after school."],
 ["07","e","bed","bed. pen. ten. better.","e","pen, bed, ten, better, message","The weather is getting better today."],
 ["08","æ","cat","cat. bag. hat. happy.","a bẹt (miệng mở rộng)","cat, bag, hat, happy, family","She has a happy family."],
 ["09","ə","teacher","teacher. about. ago. sofa.","ơ nhẹ, ngắn (âm yếu)","about, ago, sofa, teacher, problem","The problem is about money."],
 ["10","ɜː","bird","bird. girl. shirt. worker.","ơ dài","bird, girl, shirt, worker, prefer","The worker wears a blue shirt."],
 ["11","ʊə","tourist","tourist. tour. sure. poor.","ua","tour, sure, poor, tourist, during","The tourist stayed there during the tour."],
 ["12","ɔɪ","boy","boy. toy. joy. enjoy.","oi","boy, toy, joy, enjoy, noisy","The children enjoy the noisy game."],
 ["13","ʌ","up","up. cup. sun. bus.","ă / ơ ngắn","cup, sun, bus, study, mother","My mother works very hard every day."],
 ["14","ɑː","far","far. car. star. father.","a dài","car, far, star, father, market","My father goes to the market once a week."],
 ["15","ɒ","on","on. hot. dog. box.","o ngắn","hot, dog, box, doctor, problem","The doctor solved the problem quickly."],
 ["16","ɔː","door","door. ball. call. morning.","o dài","door, ball, call, morning, walking","The girl wakes up early in the morning."],
 ["17","eə","hair","hair. air. chair. careful.","eo","air, hair, chair, careful, parent","My mom is very careful."],
 ["18","aɪ","my","my. hi. like. tiger.","ai","my, hi, like, tiger, idea","I like this idea very much."],
 ["19","əʊ","show","show. go. no. open.","âu","go, no, so, open, moment","He will open the door in a moment."],
 ["20","aʊ","cow","cow. now. how. around.","ao","now, how, cow, about, around","She is walking around the park now."]
];

const VOCAB = SOUNDS.map(s => ({w:"/"+s[1]+"/", ipa:s[2], say:s[3], vi:s[4], ex:s[6], img:"v"+s[0]}));
const MONO = VOCAB.filter((v,i) => ![4,5,10,11,16,17,18,19].includes(i)).map(v => v.w);
const DIPH = VOCAB.filter((v,i) => [4,5,10,11,16,17,18,19].includes(i)).map(v => v.w);
const isDiph = i => [4,5,10,11,16,17,18,19].includes(i);
const exItems = list => list.map(s => ({rule:"/"+s[1]+"/ · "+s[2], ex:[s[5], s[6]]}));

const LECTURE = [
 {type:"images",c:"sky",title:"The phonemic chart · Bảng 44 âm IPA",images:[{src:"chart.jpg",alt:"Bảng IPA: 20 nguyên âm và 24 phụ âm"}],note:"Tiếng Anh có 44 âm: 20 nguyên âm và 24 phụ âm. Bài này học 20 nguyên âm: 12 nguyên âm đơn (monophthongs) và 8 nguyên âm đôi (diphthongs)."},
 {type:"vocab",c:"mint",title:"Monophthongs · 12 nguyên âm đơn",words:MONO},
 {type:"vocab",c:"lav",title:"Diphthongs · 8 nguyên âm đôi",words:DIPH},
 {type:"grammar",c:"pink",title:"Example words · Monophthongs",items:exItems(SOUNDS.filter((s,i)=>!isDiph(i)))},
 {type:"grammar",c:"peach",title:"Example words · Diphthongs",items:exItems(SOUNDS.filter((s,i)=>isDiph(i)))}
];

const speakItem = (s, i) => ({t:"speak", id:"2s"+s[0], q:"/"+s[1]+"/ · "+s[2]+"\n"+s[5].split(", ").join(" - ")+"\n"+s[6],
  say:s[2]+". "+s[5]+". "+s[6], model:[s[5].split(", ").join(" - "), s[6]]});

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Bảng 20 nguyên âm",tag:"Cơ bản",short:"Vowels",blocks:[
  {sub:"1A · The vowel chart · 20 sounds",d:"Click 🔊 on each card to hear the sound with its key words. Tap the card to see the meaning and an example sentence.",flash:true}
 ]},
 {id:"p2",c:"sky",n:"2",t:"Speaking",tvi:"Đọc to từng âm và ghi âm",tag:"Nói",short:"Speaking",blocks:[
  {sub:"2A · Monophthongs",d:"Click 🔊 to listen first. Then press ⏺ Record and read the sound, the words and the sentence.",items:SOUNDS.filter((s,i)=>!isDiph(i)).map(speakItem)},
  {sub:"2B · Diphthongs",d:"Click 🔊 to listen first. Then press ⏺ Record and read the sound, the words and the sentence.",items:SOUNDS.filter((s,i)=>isDiph(i)).map(speakItem)},
  {sub:"2C · Short or long? Read the pairs",d:"Read each pair. Make the two sounds different.",items:[
    {t:"speak",id:"2p1",q:"/iː/ - /ɪ/\nsheep - ship\nseat - sit\nleave - live\nfeel - fill",say:"sheep. ship. seat. sit. leave. live. feel. fill.",model:["sheep - ship","seat - sit","leave - live","feel - fill"]},
    {t:"speak",id:"2p2",q:"/uː/ - /ʊ/\npool - pull\nfool - full\nLuke - look",say:"pool. pull. fool. full. Luke. look.",model:["pool - pull","fool - full","Luke - look"]},
    {t:"speak",id:"2p3",q:"/e/ - /æ/\nbed - bad\npen - pan\nmen - man",say:"bed. bad. pen. pan. men. man.",model:["bed - bad","pen - pan","men - man"]},
    {t:"speak",id:"2p4",q:"/ɒ/ - /ɔː/\ncot - caught\nshot - short\nnot - north",say:"cot. caught. shot. short. not. north.",model:["cot - caught","shot - short","not - north"]},
    {t:"speak",id:"2p5",q:"/ʌ/ - /ɑː/\ncut - cart\nduck - dark\nhut - heart",say:"cut. cart. duck. dark. hut. heart.",model:["cut - cart","duck - dark","hut - heart"]}
  ]}
 ]},
 {id:"p3",c:"mint",n:"3",t:"Sound Sort",tvi:"Kéo từ vào đúng cột âm",tag:"Cơ bản",short:"Sort",blocks:[
  {sub:"3A · /iː/ or /ɪ/?",d:"Drag each word into the correct sound column. Say the word in your head first.",items:[
   {t:"sort",id:"3a",cols:["/iː/","/ɪ/"],words:[{w:"see",c:0},{w:"tree",c:0},{w:"green",c:0},{w:"eat",c:0},{w:"meet",c:0},{w:"key",c:0},{w:"sit",c:1},{w:"big",c:1},{w:"fish",c:1},{w:"six",c:1},{w:"milk",c:1},{w:"ring",c:1}]}]},
  {sub:"3B · /ʊ/ or /uː/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3b",cols:["/ʊ/","/uː/"],words:[{w:"book",c:0},{w:"look",c:0},{w:"cook",c:0},{w:"good",c:0},{w:"foot",c:0},{w:"put",c:0},{w:"food",c:1},{w:"moon",c:1},{w:"school",c:1},{w:"blue",c:1},{w:"shoe",c:1},{w:"two",c:1}]}]},
  {sub:"3C · /e/, /æ/ or /ʌ/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3c",cols:["/e/","/æ/","/ʌ/"],words:[{w:"pen",c:0},{w:"bed",c:0},{w:"ten",c:0},{w:"red",c:0},{w:"cat",c:1},{w:"bag",c:1},{w:"hat",c:1},{w:"black",c:1},{w:"cup",c:2},{w:"sun",c:2},{w:"bus",c:2},{w:"love",c:2}]}]},
  {sub:"3D · /ɑː/, /ɒ/ or /ɔː/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3d",cols:["/ɑː/","/ɒ/","/ɔː/"],words:[{w:"car",c:0},{w:"far",c:0},{w:"star",c:0},{w:"farm",c:0},{w:"hot",c:1},{w:"dog",c:1},{w:"box",c:1},{w:"clock",c:1},{w:"door",c:2},{w:"ball",c:2},{w:"four",c:2},{w:"horse",c:2}]}]},
  {sub:"3E · /ɜː/, /ɔː/ or /ʌ/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3e",cols:["/ɜː/","/ɔː/","/ʌ/"],words:[{w:"bird",c:0},{w:"girl",c:0},{w:"shirt",c:0},{w:"work",c:0},{w:"door",c:1},{w:"four",c:1},{w:"horse",c:1},{w:"walk",c:1},{w:"run",c:2},{w:"mum",c:2},{w:"up",c:2},{w:"money",c:2}]}]},
  {sub:"3F · /aɪ/, /ɔɪ/, /aʊ/ or /eɪ/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3f",cols:["/aɪ/","/ɔɪ/","/aʊ/","/eɪ/"],words:[{w:"my",c:0},{w:"like",c:0},{w:"nine",c:0},{w:"boy",c:1},{w:"toy",c:1},{w:"coin",c:1},{w:"now",c:2},{w:"cow",c:2},{w:"house",c:2},{w:"day",c:3},{w:"play",c:3},{w:"name",c:3}]}]},
  {sub:"3G · /ɪə/, /eə/, /əʊ/ or /ʊə/?",d:"Drag each word into the correct sound column.",items:[
   {t:"sort",id:"3g",cols:["/ɪə/","/eə/","/əʊ/","/ʊə/"],words:[{w:"here",c:0},{w:"near",c:0},{w:"ear",c:0},{w:"air",c:1},{w:"hair",c:1},{w:"chair",c:1},{w:"go",c:2},{w:"no",c:2},{w:"open",c:2},{w:"tour",c:3},{w:"poor",c:3},{w:"pure",c:3}]}]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["1"] = { id:"1", title:"Lesson 1: Vowels", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|sheep. see. tree. green.": "lessons/1/tts/5fc484de7d3a.m.mp3",
"0|i see a green tree.": "lessons/1/tts/9e226068c96a.m.mp3",
"0|ship. sit. big. fish.": "lessons/1/tts/a87066f9960c.m.mp3",
"0|the city is very busy in the morning.": "lessons/1/tts/2ef52b3a50ee.m.mp3",
"0|good. book. look. cook.": "lessons/1/tts/f1584ec1d98a.m.mp3",
"0|the woman is cooking with sugar.": "lessons/1/tts/bea5b2738014.m.mp3",
"0|shoot. food. moon. school.": "lessons/1/tts/3564e1e574d7.m.mp3",
"0|the teacher is eating noodles at school.": "lessons/1/tts/262c8fb50664.m.mp3",
"0|here. near. ear. idea.": "lessons/1/tts/eb2d6da084ee.m.mp3",
"0|she has a clear idea about her career.": "lessons/1/tts/28ad5b856aa2.m.mp3",
"0|wait. day. say. play.": "lessons/1/tts/3f9985e989d6.m.mp3",
"0|they play games every day after school.": "lessons/1/tts/b83f39831346.m.mp3",
"0|bed. pen. ten. better.": "lessons/1/tts/1a7ff871c675.m.mp3",
"0|the weather is getting better today.": "lessons/1/tts/4ffa01a97bce.m.mp3",
"0|cat. bag. hat. happy.": "lessons/1/tts/f1a1f746b708.m.mp3",
"0|she has a happy family.": "lessons/1/tts/013272a7cade.m.mp3",
"0|teacher. about. ago. sofa.": "lessons/1/tts/291772b661aa.m.mp3",
"0|the problem is about money.": "lessons/1/tts/05c4985785ae.m.mp3",
"0|bird. girl. shirt. worker.": "lessons/1/tts/cf2376288c4e.m.mp3",
"0|the worker wears a blue shirt.": "lessons/1/tts/cf743117fd81.m.mp3",
"0|tourist. tour. sure. poor.": "lessons/1/tts/f443630ba4e0.m.mp3",
"0|the tourist stayed there during the tour.": "lessons/1/tts/a2aeaabcb33b.m.mp3",
"0|boy. toy. joy. enjoy.": "lessons/1/tts/23ddc948631d.m.mp3",
"0|the children enjoy the noisy game.": "lessons/1/tts/2adb92996fca.m.mp3",
"0|up. cup. sun. bus.": "lessons/1/tts/2c1dc938d63a.m.mp3",
"0|my mother works very hard every day.": "lessons/1/tts/9a8b05dc2144.m.mp3",
"0|far. car. star. father.": "lessons/1/tts/e29a21c55ac1.m.mp3",
"0|my father goes to the market once a week.": "lessons/1/tts/b522fb1987c4.m.mp3",
"0|on. hot. dog. box.": "lessons/1/tts/4ea88fbe02ce.m.mp3",
"0|the doctor solved the problem quickly.": "lessons/1/tts/1f964d0daae3.m.mp3",
"0|door. ball. call. morning.": "lessons/1/tts/03fa62ec1a63.m.mp3",
"0|the girl wakes up early in the morning.": "lessons/1/tts/c444993085df.m.mp3",
"0|hair. air. chair. careful.": "lessons/1/tts/fd1feec2b5d9.m.mp3",
"0|my mom is very careful.": "lessons/1/tts/64f7cbf6547e.m.mp3",
"0|my. hi. like. tiger.": "lessons/1/tts/569b249e270d.m.mp3",
"0|i like this idea very much.": "lessons/1/tts/761f5e96e75f.m.mp3",
"0|show. go. no. open.": "lessons/1/tts/d57450f1d2db.m.mp3",
"0|he will open the door in a moment.": "lessons/1/tts/e3cf9244641e.m.mp3",
"0|cow. now. how. around.": "lessons/1/tts/9988fff2459c.m.mp3",
"0|she is walking around the park now.": "lessons/1/tts/c763c18d96c6.m.mp3",
"0|see, tree, green, teacher, people": "lessons/1/tts/5306197c3dbf.m.mp3",
"0|sit, big, fish, city, busy": "lessons/1/tts/477d0d754ec9.m.mp3",
"0|book, look, cook, sugar, woman": "lessons/1/tts/7ffe81049121.m.mp3",
"0|food, moon, school, student, noodles": "lessons/1/tts/4580922e736f.m.mp3",
"0|pen, bed, ten, better, message": "lessons/1/tts/e8c5e10b9be1.m.mp3",
"0|cat, bag, hat, happy, family": "lessons/1/tts/ae6341f17835.m.mp3",
"0|about, ago, sofa, teacher, problem": "lessons/1/tts/6e461d51f8af.m.mp3",
"0|bird, girl, shirt, worker, prefer": "lessons/1/tts/560a4ee1c73c.m.mp3",
"0|cup, sun, bus, study, mother": "lessons/1/tts/ab8e352df6bd.m.mp3",
"0|car, far, star, father, market": "lessons/1/tts/efd063c42864.m.mp3",
"0|hot, dog, box, doctor, problem": "lessons/1/tts/46edfab1fbd4.m.mp3",
"0|door, ball, call, morning, walking": "lessons/1/tts/7901bd1aabf5.m.mp3",
"0|here, near, ear, idea, career": "lessons/1/tts/3bbc69f7bf9c.m.mp3",
"0|day, say, play, paper, table": "lessons/1/tts/b90925efd790.m.mp3",
"0|tour, sure, poor, tourist, during": "lessons/1/tts/fb6448dae9a0.m.mp3",
"0|boy, toy, joy, enjoy, noisy": "lessons/1/tts/0edd7804f58e.m.mp3",
"0|air, hair, chair, careful, parent": "lessons/1/tts/63e858b85f4f.m.mp3",
"0|my, hi, like, tiger, idea": "lessons/1/tts/37f14550956d.m.mp3",
"0|go, no, so, open, moment": "lessons/1/tts/be42534e2a1f.m.mp3",
"0|now, how, cow, about, around": "lessons/1/tts/9dc3eadb46ba.m.mp3",
"0|sheep. see, tree, green, teacher, people. i see a green tree.": "lessons/1/tts/12a03dee6bb2.m.mp3",
"0|see - tree - green - teacher - people": "lessons/1/tts/1ac72ded7c99.m.mp3",
"0|ship. sit, big, fish, city, busy. the city is very busy in the morning.": "lessons/1/tts/8ecf538b7028.m.mp3",
"0|sit - big - fish - city - busy": "lessons/1/tts/09fe5fc04e37.m.mp3",
"0|good. book, look, cook, sugar, woman. the woman is cooking with sugar.": "lessons/1/tts/9f9b5d8ae64b.m.mp3",
"0|book - look - cook - sugar - woman": "lessons/1/tts/fcc8f8125fd5.m.mp3",
"0|shoot. food, moon, school, student, noodles. the teacher is eating noodles at school.": "lessons/1/tts/46e4ce586a13.m.mp3",
"0|food - moon - school - student - noodles": "lessons/1/tts/0144c4ba4740.m.mp3",
"0|bed. pen, bed, ten, better, message. the weather is getting better today.": "lessons/1/tts/45d69d454eb9.m.mp3",
"0|pen - bed - ten - better - message": "lessons/1/tts/3350e2754921.m.mp3",
"0|cat. cat, bag, hat, happy, family. she has a happy family.": "lessons/1/tts/cd8d45f69bef.m.mp3",
"0|cat - bag - hat - happy - family": "lessons/1/tts/59b1403fe4ba.m.mp3",
"0|teacher. about, ago, sofa, teacher, problem. the problem is about money.": "lessons/1/tts/6531a2707efd.m.mp3",
"0|about - ago - sofa - teacher - problem": "lessons/1/tts/288be16b2618.m.mp3",
"0|bird. bird, girl, shirt, worker, prefer. the worker wears a blue shirt.": "lessons/1/tts/3877860a6c28.m.mp3",
"0|bird - girl - shirt - worker - prefer": "lessons/1/tts/89ac83be3a6f.m.mp3",
"0|up. cup, sun, bus, study, mother. my mother works very hard every day.": "lessons/1/tts/196c929b972a.m.mp3",
"0|cup - sun - bus - study - mother": "lessons/1/tts/213c9557cbb4.m.mp3",
"0|far. car, far, star, father, market. my father goes to the market once a week.": "lessons/1/tts/ed2dea89dd2f.m.mp3",
"0|car - far - star - father - market": "lessons/1/tts/c64a17437a83.m.mp3",
"0|on. hot, dog, box, doctor, problem. the doctor solved the problem quickly.": "lessons/1/tts/24d41e17f476.m.mp3",
"0|hot - dog - box - doctor - problem": "lessons/1/tts/2fea83ac9a0e.m.mp3",
"0|door. door, ball, call, morning, walking. the girl wakes up early in the morning.": "lessons/1/tts/b5509d4533e5.m.mp3",
"0|door - ball - call - morning - walking": "lessons/1/tts/da11c695ff53.m.mp3",
"0|here. here, near, ear, idea, career. she has a clear idea about her career.": "lessons/1/tts/8a54efa83c42.m.mp3",
"0|here - near - ear - idea - career": "lessons/1/tts/caae57401c40.m.mp3",
"0|wait. day, say, play, paper, table. they play games every day after school.": "lessons/1/tts/6e80b09a81a4.m.mp3",
"0|day - say - play - paper - table": "lessons/1/tts/3bc78c8fb2bc.m.mp3",
"0|tourist. tour, sure, poor, tourist, during. the tourist stayed there during the tour.": "lessons/1/tts/154c998c61ff.m.mp3",
"0|tour - sure - poor - tourist - during": "lessons/1/tts/94601d76c57f.m.mp3",
"0|boy. boy, toy, joy, enjoy, noisy. the children enjoy the noisy game.": "lessons/1/tts/95f9dfbd2233.m.mp3",
"0|boy - toy - joy - enjoy - noisy": "lessons/1/tts/cbed5ebc420d.m.mp3",
"0|hair. air, hair, chair, careful, parent. my mom is very careful.": "lessons/1/tts/bba472674b01.m.mp3",
"0|air - hair - chair - careful - parent": "lessons/1/tts/9e9b4f40a435.m.mp3",
"0|my. my, hi, like, tiger, idea. i like this idea very much.": "lessons/1/tts/d0855468f9dd.m.mp3",
"0|my - hi - like - tiger - idea": "lessons/1/tts/5597a43741ed.m.mp3",
"0|show. go, no, so, open, moment. he will open the door in a moment.": "lessons/1/tts/055697723821.m.mp3",
"0|go - no - so - open - moment": "lessons/1/tts/c1462a216ca8.m.mp3",
"0|cow. now, how, cow, about, around. she is walking around the park now.": "lessons/1/tts/f8c0ff3d2104.m.mp3",
"0|now - how - cow - about - around": "lessons/1/tts/85f41d97e5ca.m.mp3",
"0|sheep. ship. seat. sit. leave. live. feel. fill.": "lessons/1/tts/bff90cde50c3.m.mp3",
"0|sheep - ship": "lessons/1/tts/a79e757d4787.m.mp3",
"0|seat - sit": "lessons/1/tts/c4438c73ef41.m.mp3",
"0|leave - live": "lessons/1/tts/13e855e95f5d.m.mp3",
"0|feel - fill": "lessons/1/tts/a0167e4ee1a9.m.mp3",
"0|pool. pull. fool. full. luke. look.": "lessons/1/tts/36d0d44903ef.m.mp3",
"0|pool - pull": "lessons/1/tts/10dd460e9a12.m.mp3",
"0|fool - full": "lessons/1/tts/a194d13bcafc.m.mp3",
"0|luke - look": "lessons/1/tts/915f18c45eb2.m.mp3",
"0|bed. bad. pen. pan. men. man.": "lessons/1/tts/9e6b7d64aa61.m.mp3",
"0|bed - bad": "lessons/1/tts/647b01dffebe.m.mp3",
"0|pen - pan": "lessons/1/tts/e0b8402452cc.m.mp3",
"0|men - man": "lessons/1/tts/a0271e2f45e2.m.mp3",
"0|cot. caught. shot. short. not. north.": "lessons/1/tts/fd4d518413c1.m.mp3",
"0|cot - caught": "lessons/1/tts/35bf8f8f87e0.m.mp3",
"0|shot - short": "lessons/1/tts/94b65cb86b97.m.mp3",
"0|not - north": "lessons/1/tts/4ae260ae7f7e.m.mp3",
"0|cut. cart. duck. dark. hut. heart.": "lessons/1/tts/aa66778ae713.m.mp3",
"0|cut - cart": "lessons/1/tts/3cac369ed94c.m.mp3",
"0|duck - dark": "lessons/1/tts/364887d9d884.m.mp3",
"0|hut - heart": "lessons/1/tts/4436b26bad34.m.mp3"
});
/* TTS-CLIPS-END */
