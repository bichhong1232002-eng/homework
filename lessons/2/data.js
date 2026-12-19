/* ====== DỮ LIỆU BÀI 2 · CONSONANTS ======
   Slide: bảng 24 phụ âm IPA, từ ví dụ + câu ví dụ, "Can you pronounce it?" (câu nói líu lưỡi).
   Y hệt Lesson 1: Vocabulary = nguyên bảng phụ âm (mỗi âm một thẻ, có loa);
   bài tập chỉ có Speaking (đọc âm, ghi âm) và Sort (kéo từ vào đúng cột âm). */
(function(){

(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=2(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-2")) return;
  const st = document.createElement("style"); st.id = "theme-2";
  st.textContent = "p,.qwords,.q{white-space:pre-line}.face img{object-fit:contain;background:#fff;padding:6px;box-sizing:border-box}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}";
  (document.head || document.documentElement).appendChild(st);
})();

/* [số, âm, từ khoá, cách đọc 🔊, gợi ý tiếng Việt, từ ví dụ, câu ví dụ, vô thanh(0)/hữu thanh(1)] */
const SOUNDS = [
 ["01","p","pea","pea. pen. map. cup.","p (bật hơi, hai môi khép rồi bật ra)","pen, map, cup, paper, happy","She felt happy after finishing her paper on time.",0],
 ["02","b","boat","boat. bag. big. job.","b (hai môi khép, có rung cổ họng)","bag, big, job, baby, table","The baby dropped a big bag under the table.",1],
 ["03","t","tea","tea. ten. sit. cat.","t (bật hơi, đầu lưỡi chạm lợi trên)","ten, sit, cat, teacher, student","She asked the teacher a difficult question.",0],
 ["04","d","dog","dog. red. bed. doctor.","d (như t nhưng có rung cổ họng)","dog, red, bed, doctor, ready","The doctor said she was ready for the next patient.",1],
 ["05","tʃ","cheese","cheese. chair. child. watch.","ch (như “ch” tiếng Việt nhưng mạnh hơn)","chair, child, watch, teacher, picture","The teacher takes a picture of the child.",0],
 ["06","dʒ","June","June. job. jam. age.","j / dz (như tʃ nhưng có rung cổ họng)","job, jam, age, change, village","He found a new job in a quiet village.",1],
 ["07","k","car","car. cat. key. book.","k (bật hơi, cuống lưỡi chạm vòm mềm)","cat, key, book, kitchen, careful","He is careful while using a sharp knife.",0],
 ["08","g","go","go. get. bag. girl.","g (như k nhưng có rung cổ họng)","go, get, bag, girl, bigger","The girl wanted a bigger bag for her trip.",1],
 ["09","f","fly","fly. fan. fish. leaf.","f (răng trên chạm môi dưới, thổi hơi)","fan, fish, leaf, coffee, family","We often drink coffee while talking together.",0],
 ["10","v","video","video. van. very. love.","v (như f nhưng có rung cổ họng)","van, very, love, river, travel","They love to travel along the river in summer.",1],
 ["11","θ","think","think. thank. bath. healthy.","th (lưỡi giữa hai hàm răng, không rung)","think, thank, bath, theater, healthy","I'm trying to stay healthy.",0],
 ["12","ð","that","that. this. they. mother.","th (lưỡi giữa hai hàm răng, có rung)","this, that, they, mother, brother","Their mother will arrive soon.",1],
 ["13","s","see","see. sit. bus. lesson.","s (hơi thoát qua kẽ răng, không rung)","see, sit, bus, lesson, student","Sam reviewed the lesson before the test.",0],
 ["14","z","zoo","zoo. zero. is. music.","z (như s nhưng có rung cổ họng)","zoo, zero, is, music, busy","She always listens to music after school.",1],
 ["15","ʃ","shall","shall. she. ship. fish.","sh (chu môi, như “x” nặng)","she, ship, fish, shopping, station","She went shopping near the station.",0],
 ["16","ʒ","television","television. measure. vision. usual.","như ʃ nhưng có rung cổ họng","measure, vision, usual, decision, television","He buys a new television.",1],
 ["17","m","man","man. map. room. summer.","m (hai môi khép, hơi ra mũi)","man, map, room, mother, summer","My mom plans to travel during the summer.",1],
 ["18","n","now","now. no. sun. dinner.","n (đầu lưỡi chạm lợi trên, hơi ra mũi)","no, pen, sun, number, dinner","We have dinner after watching the news.",1],
 ["19","ŋ","singer","singer. sing. song. long.","ng (cuối từ; không đọc thêm âm g)","sing, song, long, singer, morning","The singer practices singing every morning.",1],
 ["20","h","hat","hat. home. hello. who.","h (thở hơi nhẹ từ cổ họng)","hat, home, hello, behind, who","He hopes to be home by half past eight.",0],
 ["21","l","will","will. light. leg. yellow.","l (đầu lưỡi chạm lợi trên)","light, leg, milk, yellow, small","The little girl likes yellow balloons.",1],
 ["22","r","red","red. run. rice. around.","r (cong lưỡi lên, lưỡi không chạm vòm)","red, run, rice, around, ready","She is ready to run around the park.",1],
 ["23","w","wet","wet. we. water. window.","w (tròn môi như “u” rồi mở nhanh)","we, win, water, window, always","We open the window to get fresh air.",1],
 ["24","j","yes","yes. you. your. use.","y (như “i” ngắn trong “ia”)","yes, you, your, use, yard","Jack usually uses the old laptop to work.",1]
];

const VOCAB = SOUNDS.map(s => ({w:"/"+s[1]+"/", ipa:s[2], say:s[3], vi:s[4], ex:s[6], img:"c"+s[0]}));
const VLESS = VOCAB.filter((v,i) => SOUNDS[i][7]===0).map(v => v.w);
const VOICED = VOCAB.filter((v,i) => SOUNDS[i][7]===1).map(v => v.w);
const exItems = list => list.map(s => ({rule:"/"+s[1]+"/ · "+s[2], ex:[s[5], s[6]]}));

const LECTURE = [
 {type:"images",c:"sky",title:"The phonemic chart · Bảng 44 âm IPA",images:[{src:"chart.jpg",alt:"Bảng IPA: 20 nguyên âm và 24 phụ âm"}],note:"Tiếng Anh có 44 âm: 20 nguyên âm và 24 phụ âm. Bài này học 24 phụ âm. Đặt tay lên cổ họng: âm vô thanh (voiceless) không rung, âm hữu thanh (voiced) có rung."},
 {type:"vocab",c:"mint",title:"Voiceless · 9 phụ âm vô thanh (không rung)",words:VLESS},
 {type:"vocab",c:"lav",title:"Voiced · 15 phụ âm hữu thanh (có rung)",words:VOICED},
 {type:"grammar",c:"pink",title:"Example words · Voiceless",items:exItems(SOUNDS.filter(s=>s[7]===0))},
 {type:"grammar",c:"peach",title:"Example words · Voiced",items:exItems(SOUNDS.filter(s=>s[7]===1))}
];

const speakItem = s => ({t:"speak", id:"2s"+s[0], q:"/"+s[1]+"/ · "+s[2]+"\n"+s[5].split(", ").join(" - ")+"\n"+s[6],
  say:s[2]+". "+s[5]+". "+s[6], model:[s[5].split(", ").join(" - "), s[6]]});
const pick = nums => SOUNDS.filter(s => nums.includes(s[0])).map(speakItem);
const DESC = "Click 🔊 to listen first. Then press ⏺ Record and read the sound, the words and the sentence.";
const pair = (id, head, list) => ({t:"speak", id, q:head+"\n"+list.join("\n"), say:list.join(" - ").split(" - ").join(". ")+".", model:list});
const twister = (id, s) => ({t:"speak", id, q:s, say:s, model:[s]});
const sortItem = (id, cols, groups) => ({t:"sort", id, cols, words:groups.flatMap((g,c) => g.map(w => ({w, c})))});

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Bảng 24 phụ âm",tag:"Cơ bản",short:"Consonants",blocks:[
  {sub:"1A · The consonant chart · 24 sounds",d:"Click 🔊 on each card to hear the sound with its key words. Tap the card to see the meaning and an example sentence.",flash:true}
 ]},
 {id:"p2",c:"sky",n:"2",t:"Speaking",tvi:"Đọc to từng âm và ghi âm",tag:"Nói",short:"Speaking",blocks:[
  {sub:"2A · Stops: /p/ /b/ /t/ /d/ /k/ /g/",d:DESC,items:pick(["01","02","03","04","07","08"])},
  {sub:"2B · Affricates and fricatives",d:DESC,items:pick(["05","06","09","10","11","12","13","14","15","16","20"])},
  {sub:"2C · Nasals and other sounds",d:DESC,items:pick(["17","18","19","21","22","23","24"])},
  {sub:"2D · Which sound? Read the pairs",d:"Read each pair. Make the two sounds different.",items:[
    pair("2p1","/p/ - /b/",["pie - buy","pen - Ben","pack - back"]),
    pair("2p2","/t/ - /d/",["tie - die","ten - den","town - down"]),
    pair("2p3","/k/ - /g/",["coat - goat","class - glass","back - bag"]),
    pair("2p4","/f/ - /v/",["fan - van","fine - vine","leaf - leave"]),
    pair("2p5","/θ/ - /s/",["think - sink","thank - sank","three - see"]),
    pair("2p6","/ð/ - /d/",["they - day","then - den","breathe - breed"]),
    pair("2p7","/s/ - /ʃ/",["sea - she","sip - ship","sock - shock"]),
    pair("2p8","/tʃ/ - /ʃ/",["cheap - sheep","chair - share","watch - wash"]),
    pair("2p9","/tʃ/ - /dʒ/",["chain - Jane","cheap - jeep","rich - ridge"]),
    pair("2p10","/l/ - /r/",["light - right","long - wrong","lock - rock"]),
    pair("2p11","/n/ - /ŋ/",["sin - sing","ran - rang","thin - thing"]),
    pair("2p12","/w/ - /v/",["west - vest","wine - vine","went - vent"])
  ]},
  {sub:"2E · Can you pronounce it? Tongue twisters",d:"Read slowly first. Then read faster. Press ⏺ Record when you are ready.",items:[
    twister("2t1","She sells seashells by the seashore."),
    twister("2t2","Shy sheep should sleep in a shed."),
    twister("2t3","A big black bug bit a big black bear."),
    twister("2t4","Thirty-three thieves thought that they thrilled the throne."),
    twister("2t5","Betty bought some butter, but the butter was bitter.")
  ]}
 ]},
 {id:"p3",c:"mint",n:"3",t:"Sound Sort",tvi:"Kéo từ vào đúng cột âm",tag:"Cơ bản",short:"Sort",blocks:[
  {sub:"3A · /p/ or /b/?",d:"Drag each word into the correct sound column. Say the word in your head first.",items:[
   sortItem("3a",["/p/","/b/"],[["pen","map","cup","paper","happy","pig"],["bag","big","job","baby","table","boat"]])]},
  {sub:"3B · /t/ or /d/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3b",["/t/","/d/"],[["ten","sit","cat","teacher","tea","tall"],["dog","red","bed","doctor","ready","dark"]])]},
  {sub:"3C · /k/ or /g/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3c",["/k/","/g/"],[["cat","key","book","kitchen","cold","coffee"],["go","get","girl","bigger","green","bag"]])]},
  {sub:"3D · /f/ or /v/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3d",["/f/","/v/"],[["fan","fish","leaf","coffee","family","fly"],["van","very","love","river","travel","video"]])]},
  {sub:"3E · /θ/, /ð/ or /s/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3e",["/θ/","/ð/","/s/"],[["think","thank","bath","three"],["this","that","they","brother"],["see","sit","bus","lesson"]])]},
  {sub:"3F · /s/, /z/ or /ʃ/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3f",["/s/","/z/","/ʃ/"],[["see","sit","lesson","bus"],["zoo","zero","is","music"],["she","ship","fish","shopping"]])]},
  {sub:"3G · /tʃ/, /dʒ/, /ʃ/ or /ʒ/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3g",["/tʃ/","/dʒ/","/ʃ/","/ʒ/"],[["chair","child","watch"],["job","jam","village"],["ship","fish","shopping"],["measure","vision","television"]])]},
  {sub:"3H · /m/, /n/ or /ŋ/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3h",["/m/","/n/","/ŋ/"],[["man","map","room","summer"],["no","sun","number","dinner"],["sing","song","long","morning"]])]},
  {sub:"3I · /l/, /r/, /w/ or /j/?",d:"Drag each word into the correct sound column.",items:[
   sortItem("3i",["/l/","/r/","/w/","/j/"],[["light","leg","yellow"],["red","run","around"],["we","water","window"],["yes","you","use"]])]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["2"] = { id:"2", title:"Lesson 2: Consonants", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|pea. pen. map. cup.": "lessons/2/tts/7cae5699c702.m.mp3",
"0|she felt happy after finishing her paper on time.": "lessons/2/tts/11245226afed.m.mp3",
"0|boat. bag. big. job.": "lessons/2/tts/8507077589f5.m.mp3",
"0|the baby dropped a big bag under the table.": "lessons/2/tts/db16162171ce.m.mp3",
"0|tea. ten. sit. cat.": "lessons/2/tts/e91e0f8f2624.m.mp3",
"0|she asked the teacher a difficult question.": "lessons/2/tts/3a0278acc923.m.mp3",
"0|dog. red. bed. doctor.": "lessons/2/tts/844286af9a61.m.mp3",
"0|the doctor said she was ready for the next patient.": "lessons/2/tts/1f1fca1d6c43.m.mp3",
"0|cheese. chair. child. watch.": "lessons/2/tts/a8f93dfbc1f1.m.mp3",
"0|the teacher takes a picture of the child.": "lessons/2/tts/01e38354290f.m.mp3",
"0|june. job. jam. age.": "lessons/2/tts/91aba3404afb.m.mp3",
"0|he found a new job in a quiet village.": "lessons/2/tts/9bf58ea18cad.m.mp3",
"0|car. cat. key. book.": "lessons/2/tts/85c28ea84289.m.mp3",
"0|he is careful while using a sharp knife.": "lessons/2/tts/7aa047b1cc43.m.mp3",
"0|go. get. bag. girl.": "lessons/2/tts/cf909d2f259d.m.mp3",
"0|the girl wanted a bigger bag for her trip.": "lessons/2/tts/663214772c8c.m.mp3",
"0|fly. fan. fish. leaf.": "lessons/2/tts/c2e4874a2fe4.m.mp3",
"0|we often drink coffee while talking together.": "lessons/2/tts/b9f55f686563.m.mp3",
"0|video. van. very. love.": "lessons/2/tts/715b1492231a.m.mp3",
"0|they love to travel along the river in summer.": "lessons/2/tts/85c268c009aa.m.mp3",
"0|think. thank. bath. healthy.": "lessons/2/tts/2dce82d71b44.m.mp3",
"0|i'm trying to stay healthy.": "lessons/2/tts/8577c62ee545.m.mp3",
"0|that. this. they. mother.": "lessons/2/tts/00e3b43c5106.m.mp3",
"0|their mother will arrive soon.": "lessons/2/tts/0afdb1893503.m.mp3",
"0|see. sit. bus. lesson.": "lessons/2/tts/e357b939a3fa.m.mp3",
"0|sam reviewed the lesson before the test.": "lessons/2/tts/5811c19ff9aa.m.mp3",
"0|zoo. zero. is. music.": "lessons/2/tts/733c64e76b67.m.mp3",
"0|she always listens to music after school.": "lessons/2/tts/b80224475a0e.m.mp3",
"0|shall. she. ship. fish.": "lessons/2/tts/a68440db0e58.m.mp3",
"0|she went shopping near the station.": "lessons/2/tts/8a11c6abc5da.m.mp3",
"0|television. measure. vision. usual.": "lessons/2/tts/2423be44cbbe.m.mp3",
"0|he buys a new television.": "lessons/2/tts/f6c410deba3f.m.mp3",
"0|man. map. room. summer.": "lessons/2/tts/58451c9de6c3.m.mp3",
"0|my mom plans to travel during the summer.": "lessons/2/tts/809bf1d3fdce.m.mp3",
"0|now. no. sun. dinner.": "lessons/2/tts/22e9fa95b29d.m.mp3",
"0|we have dinner after watching the news.": "lessons/2/tts/6d7844ee2f32.m.mp3",
"0|singer. sing. song. long.": "lessons/2/tts/72a517eabdef.m.mp3",
"0|the singer practices singing every morning.": "lessons/2/tts/bfefd5501162.m.mp3",
"0|hat. home. hello. who.": "lessons/2/tts/27d56146bbb9.m.mp3",
"0|he hopes to be home by half past eight.": "lessons/2/tts/20ab209df800.m.mp3",
"0|will. light. leg. yellow.": "lessons/2/tts/36e5e2f6631f.m.mp3",
"0|the little girl likes yellow balloons.": "lessons/2/tts/f5d141db0d21.m.mp3",
"0|red. run. rice. around.": "lessons/2/tts/d3b8cb347251.m.mp3",
"0|she is ready to run around the park.": "lessons/2/tts/4218550410dd.m.mp3",
"0|wet. we. water. window.": "lessons/2/tts/a1757e85cc1a.m.mp3",
"0|we open the window to get fresh air.": "lessons/2/tts/00cf362189cf.m.mp3",
"0|yes. you. your. use.": "lessons/2/tts/4222ce803fef.m.mp3",
"0|jack usually uses the old laptop to work.": "lessons/2/tts/58a1696b3a54.m.mp3",
"0|pen, map, cup, paper, happy": "lessons/2/tts/79c2f77940d5.m.mp3",
"0|ten, sit, cat, teacher, student": "lessons/2/tts/5c30ccfb5f23.m.mp3",
"0|chair, child, watch, teacher, picture": "lessons/2/tts/7ad3120c0ef2.m.mp3",
"0|cat, key, book, kitchen, careful": "lessons/2/tts/840a8b8d6c87.m.mp3",
"0|fan, fish, leaf, coffee, family": "lessons/2/tts/670f0768adb8.m.mp3",
"0|think, thank, bath, theater, healthy": "lessons/2/tts/7a32eea46263.m.mp3",
"0|see, sit, bus, lesson, student": "lessons/2/tts/192b869bd169.m.mp3",
"0|she, ship, fish, shopping, station": "lessons/2/tts/824f6930f10b.m.mp3",
"0|hat, home, hello, behind, who": "lessons/2/tts/36c493877295.m.mp3",
"0|bag, big, job, baby, table": "lessons/2/tts/5677bbf0ac2f.m.mp3",
"0|dog, red, bed, doctor, ready": "lessons/2/tts/f4fcefe117db.m.mp3",
"0|job, jam, age, change, village": "lessons/2/tts/aaa77f5e8c4f.m.mp3",
"0|go, get, bag, girl, bigger": "lessons/2/tts/f164f1ca8626.m.mp3",
"0|van, very, love, river, travel": "lessons/2/tts/3bc20ed67bc7.m.mp3",
"0|this, that, they, mother, brother": "lessons/2/tts/5813d46a3fb3.m.mp3",
"0|zoo, zero, is, music, busy": "lessons/2/tts/1abc0d04b468.m.mp3",
"0|measure, vision, usual, decision, television": "lessons/2/tts/dff600203304.m.mp3",
"0|man, map, room, mother, summer": "lessons/2/tts/43f764a51b5d.m.mp3",
"0|no, pen, sun, number, dinner": "lessons/2/tts/a282c01310b6.m.mp3",
"0|sing, song, long, singer, morning": "lessons/2/tts/0c36422d94b7.m.mp3",
"0|light, leg, milk, yellow, small": "lessons/2/tts/f6ab746d6430.m.mp3",
"0|red, run, rice, around, ready": "lessons/2/tts/c3268d07c982.m.mp3",
"0|we, win, water, window, always": "lessons/2/tts/47cfb0b5223a.m.mp3",
"0|yes, you, your, use, yard": "lessons/2/tts/a87071180739.m.mp3",
"0|pea. pen, map, cup, paper, happy. she felt happy after finishing her paper on time.": "lessons/2/tts/48a222d1988e.m.mp3",
"0|pen - map - cup - paper - happy": "lessons/2/tts/51faed38af78.m.mp3",
"0|boat. bag, big, job, baby, table. the baby dropped a big bag under the table.": "lessons/2/tts/6ad0174504c3.m.mp3",
"0|bag - big - job - baby - table": "lessons/2/tts/095ef24d944c.m.mp3",
"0|tea. ten, sit, cat, teacher, student. she asked the teacher a difficult question.": "lessons/2/tts/f06be3f2265d.m.mp3",
"0|ten - sit - cat - teacher - student": "lessons/2/tts/ef3416d26158.m.mp3",
"0|dog. dog, red, bed, doctor, ready. the doctor said she was ready for the next patient.": "lessons/2/tts/ab1c167c059e.m.mp3",
"0|dog - red - bed - doctor - ready": "lessons/2/tts/39c17944863f.m.mp3",
"0|car. cat, key, book, kitchen, careful. he is careful while using a sharp knife.": "lessons/2/tts/435c497e23f6.m.mp3",
"0|cat - key - book - kitchen - careful": "lessons/2/tts/58502be2247c.m.mp3",
"0|go. go, get, bag, girl, bigger. the girl wanted a bigger bag for her trip.": "lessons/2/tts/66c1e95965c8.m.mp3",
"0|go - get - bag - girl - bigger": "lessons/2/tts/0aeab1b6ade9.m.mp3",
"0|cheese. chair, child, watch, teacher, picture. the teacher takes a picture of the child.": "lessons/2/tts/dc16b130b609.m.mp3",
"0|chair - child - watch - teacher - picture": "lessons/2/tts/68c70e40712e.m.mp3",
"0|june. job, jam, age, change, village. he found a new job in a quiet village.": "lessons/2/tts/fab7272c850a.m.mp3",
"0|job - jam - age - change - village": "lessons/2/tts/fabb268f0c10.m.mp3",
"0|fly. fan, fish, leaf, coffee, family. we often drink coffee while talking together.": "lessons/2/tts/30464a560430.m.mp3",
"0|fan - fish - leaf - coffee - family": "lessons/2/tts/a6570ec4ff14.m.mp3",
"0|video. van, very, love, river, travel. they love to travel along the river in summer.": "lessons/2/tts/d0fc6dd31337.m.mp3",
"0|van - very - love - river - travel": "lessons/2/tts/9637e20e733c.m.mp3",
"0|think. think, thank, bath, theater, healthy. i'm trying to stay healthy.": "lessons/2/tts/0bb5ca6f649a.m.mp3",
"0|think - thank - bath - theater - healthy": "lessons/2/tts/4c321e08cd2f.m.mp3",
"0|that. this, that, they, mother, brother. their mother will arrive soon.": "lessons/2/tts/69d8a79ecdf1.m.mp3",
"0|this - that - they - mother - brother": "lessons/2/tts/311a3e1d25c7.m.mp3",
"0|see. see, sit, bus, lesson, student. sam reviewed the lesson before the test.": "lessons/2/tts/37564c3df953.m.mp3",
"0|see - sit - bus - lesson - student": "lessons/2/tts/e6b007033326.m.mp3",
"0|zoo. zoo, zero, is, music, busy. she always listens to music after school.": "lessons/2/tts/ad7a43ca9743.m.mp3",
"0|zoo - zero - is - music - busy": "lessons/2/tts/0ca1b763c549.m.mp3",
"0|shall. she, ship, fish, shopping, station. she went shopping near the station.": "lessons/2/tts/7c5e678ff3c4.m.mp3",
"0|she - ship - fish - shopping - station": "lessons/2/tts/0b2fa70e9bc8.m.mp3",
"0|television. measure, vision, usual, decision, television. he buys a new television.": "lessons/2/tts/03626152007b.m.mp3",
"0|measure - vision - usual - decision - television": "lessons/2/tts/6c46bfd7bca3.m.mp3",
"0|hat. hat, home, hello, behind, who. he hopes to be home by half past eight.": "lessons/2/tts/0f4526de9efb.m.mp3",
"0|hat - home - hello - behind - who": "lessons/2/tts/030381e33486.m.mp3",
"0|man. man, map, room, mother, summer. my mom plans to travel during the summer.": "lessons/2/tts/44011e155745.m.mp3",
"0|man - map - room - mother - summer": "lessons/2/tts/e810a6ab7ff7.m.mp3",
"0|now. no, pen, sun, number, dinner. we have dinner after watching the news.": "lessons/2/tts/76a7a7645c9a.m.mp3",
"0|no - pen - sun - number - dinner": "lessons/2/tts/cc588490a576.m.mp3",
"0|singer. sing, song, long, singer, morning. the singer practices singing every morning.": "lessons/2/tts/4903a0a1a1c9.m.mp3",
"0|sing - song - long - singer - morning": "lessons/2/tts/c88874e0aea3.m.mp3",
"0|will. light, leg, milk, yellow, small. the little girl likes yellow balloons.": "lessons/2/tts/d49471a9c781.m.mp3",
"0|light - leg - milk - yellow - small": "lessons/2/tts/4b00ee246f32.m.mp3",
"0|red. red, run, rice, around, ready. she is ready to run around the park.": "lessons/2/tts/1265d5f5ee5b.m.mp3",
"0|red - run - rice - around - ready": "lessons/2/tts/7c7fee80c77c.m.mp3",
"0|wet. we, win, water, window, always. we open the window to get fresh air.": "lessons/2/tts/3d239fc98913.m.mp3",
"0|we - win - water - window - always": "lessons/2/tts/2f63e10158c6.m.mp3",
"0|yes. yes, you, your, use, yard. jack usually uses the old laptop to work.": "lessons/2/tts/781b0a3bca30.m.mp3",
"0|yes - you - your - use - yard": "lessons/2/tts/6bb4715f67d2.m.mp3",
"0|pie. buy. pen. ben. pack. back.": "lessons/2/tts/5e19dcebaa3c.m.mp3",
"0|pie - buy": "lessons/2/tts/582606ce928c.m.mp3",
"0|pen - ben": "lessons/2/tts/1e63b22caa47.m.mp3",
"0|pack - back": "lessons/2/tts/1ad092bedfaf.m.mp3",
"0|tie. die. ten. den. town. down.": "lessons/2/tts/0aea0bb43709.m.mp3",
"0|tie - die": "lessons/2/tts/a2df523887d8.m.mp3",
"0|ten - den": "lessons/2/tts/20223dd43200.m.mp3",
"0|town - down": "lessons/2/tts/daf33e3a0307.m.mp3",
"0|coat. goat. class. glass. back. bag.": "lessons/2/tts/e7a512c1c75e.m.mp3",
"0|coat - goat": "lessons/2/tts/60fbdba9ce36.m.mp3",
"0|class - glass": "lessons/2/tts/4da29db512ab.m.mp3",
"0|back - bag": "lessons/2/tts/e062e5bc863c.m.mp3",
"0|fan. van. fine. vine. leaf. leave.": "lessons/2/tts/073564e2d4db.m.mp3",
"0|fan - van": "lessons/2/tts/3b01d2005a21.m.mp3",
"0|fine - vine": "lessons/2/tts/7987e762f563.m.mp3",
"0|leaf - leave": "lessons/2/tts/6dc8b0093274.m.mp3",
"0|think. sink. thank. sank. three. see.": "lessons/2/tts/4cae4fa9d170.m.mp3",
"0|think - sink": "lessons/2/tts/576a6c2fa8c9.m.mp3",
"0|thank - sank": "lessons/2/tts/2667a528a58f.m.mp3",
"0|three - see": "lessons/2/tts/671197120ac4.m.mp3",
"0|they. day. then. den. breathe. breed.": "lessons/2/tts/3dd215458a43.m.mp3",
"0|they - day": "lessons/2/tts/8ea322174909.m.mp3",
"0|then - den": "lessons/2/tts/5aad430dce92.m.mp3",
"0|breathe - breed": "lessons/2/tts/6ac0b26ef32d.m.mp3",
"0|sea. she. sip. ship. sock. shock.": "lessons/2/tts/39c2ab45e91e.m.mp3",
"0|sea - she": "lessons/2/tts/4eba4b96ad56.m.mp3",
"0|sip - ship": "lessons/2/tts/9ba55b9cd07d.m.mp3",
"0|sock - shock": "lessons/2/tts/29cc8f4568ef.m.mp3",
"0|cheap. sheep. chair. share. watch. wash.": "lessons/2/tts/fc7c025eb350.m.mp3",
"0|cheap - sheep": "lessons/2/tts/a35c44ca0fa1.m.mp3",
"0|chair - share": "lessons/2/tts/3aed22990810.m.mp3",
"0|watch - wash": "lessons/2/tts/f2c61c4d37a6.m.mp3",
"0|chain. jane. cheap. jeep. rich. ridge.": "lessons/2/tts/5bb687cfc715.m.mp3",
"0|chain - jane": "lessons/2/tts/a8efeedf2e37.m.mp3",
"0|cheap - jeep": "lessons/2/tts/0e1e19704ce3.m.mp3",
"0|rich - ridge": "lessons/2/tts/39fb7e9f8265.m.mp3",
"0|light. right. long. wrong. lock. rock.": "lessons/2/tts/57906bef88f0.m.mp3",
"0|light - right": "lessons/2/tts/bd83752b9c40.m.mp3",
"0|long - wrong": "lessons/2/tts/d33ef10ec2cb.m.mp3",
"0|lock - rock": "lessons/2/tts/982cf554fe09.m.mp3",
"0|sin. sing. ran. rang. thin. thing.": "lessons/2/tts/6ea2cc9391f4.m.mp3",
"0|sin - sing": "lessons/2/tts/4d52d28c4bd8.m.mp3",
"0|ran - rang": "lessons/2/tts/54c3c931819f.m.mp3",
"0|thin - thing": "lessons/2/tts/b1c1262fafd6.m.mp3",
"0|west. vest. wine. vine. went. vent.": "lessons/2/tts/b67b34b77e23.m.mp3",
"0|west - vest": "lessons/2/tts/466ddf9b6f47.m.mp3",
"0|wine - vine": "lessons/2/tts/b7363318388a.m.mp3",
"0|went - vent": "lessons/2/tts/0f1760e1ee63.m.mp3",
"0|she sells seashells by the seashore.": "lessons/2/tts/f4a1b10e88bd.m.mp3",
"0|shy sheep should sleep in a shed.": "lessons/2/tts/e6677df90e9f.m.mp3",
"0|a big black bug bit a big black bear.": "lessons/2/tts/ce0d8ede390c.m.mp3",
"0|thirty-three thieves thought that they thrilled the throne.": "lessons/2/tts/796d71db707a.m.mp3",
"0|betty bought some butter, but the butter was bitter.": "lessons/2/tts/a9a7a2ea59ad.m.mp3"
});
/* TTS-CLIPS-END */
