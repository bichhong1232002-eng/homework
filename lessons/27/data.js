/* ====== DỮ LIỆU BÀI 27 · MY LAST WEEKEND ======
   Nội dung slide: Past Simple (kể lại cuối tuần), follow-up questions, phát âm -ed (/t/ /d/ /ɪd/), 17 động từ bất quy tắc (come…hear), making sentences.
   Cô Hồng yêu cầu: bài nghe chú trọng phát âm -ed và động từ bất quy tắc (phần 3). */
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

const VOCAB_RAW = [
 {w:"come > came",say:"come. came.",ipa:"/kʌm/ → /keɪm/",vi:"đến, tới",ex:"He came home late last night.",img:"Come"},
 {w:"go > went",say:"go. went.",ipa:"/ɡoʊ/ → /went/",vi:"đi",ex:"We went to Da Lat last month.",img:"Go"},
 {w:"see > saw",say:"see. saw.",ipa:"/siː/ → /sɔː/",vi:"nhìn thấy, xem",ex:"I saw a good movie yesterday.",img:"See"},
 {w:"eat > ate",say:"eat. ate.",ipa:"/iːt/ → /eɪt/",vi:"ăn",ex:"She ate noodles for lunch.",img:"Eat"},
 {w:"write > wrote",say:"write. wrote.",ipa:"/raɪt/ → /roʊt/",vi:"viết",ex:"He wrote an email to his boss.",img:"Write"},
 {w:"speak > spoke",say:"speak. spoke.",ipa:"/spiːk/ → /spoʊk/",vi:"nói",ex:"She spoke English in the meeting.",img:"Speak"},
 {w:"give > gave",say:"give. gave.",ipa:"/ɡɪv/ → /ɡeɪv/",vi:"cho, tặng",ex:"My friend gave me a book.",img:"Give"},
 {w:"drive > drove",say:"drive. drove.",ipa:"/draɪv/ → /droʊv/",vi:"lái xe",ex:"I drove to work this morning.",img:"Drive"},
 {w:"sit > sat",say:"sit. sat.",ipa:"/sɪt/ → /sæt/",vi:"ngồi",ex:"We sat near the window.",img:"Sit"},
 {w:"sleep > slept",say:"sleep. slept.",ipa:"/sliːp/ → /slept/",vi:"ngủ",ex:"I slept for eight hours.",img:"Sleep"},
 {w:"run > ran",say:"run. ran.",ipa:"/rʌn/ → /ræn/",vi:"chạy",ex:"He ran in the park this morning.",img:"Run"},
 {w:"fly > flew",say:"fly. flew.",ipa:"/flaɪ/ → /fluː/",vi:"bay, đi bằng máy bay",ex:"We flew to Hanoi last week.",img:"Fly"},
 {w:"find > found",say:"find. found.",ipa:"/faɪnd/ → /faʊnd/",vi:"tìm thấy",ex:"I found my keys under the sofa.",img:"Find"},
 {w:"think > thought",say:"think. thought.",ipa:"/θɪŋk/ → /θɔːt/",vi:"nghĩ",ex:"I thought the movie was boring.",img:"Think"},
 {w:"teach > taught",say:"teach. taught.",ipa:"/tiːtʃ/ → /tɔːt/",vi:"dạy",ex:"She taught me a new song.",img:"Teach"},
 {w:"bring > brought",say:"bring. brought.",ipa:"/brɪŋ/ → /brɔːt/",vi:"mang đến",ex:"He brought a cake to the party.",img:"Bring"},
 {w:"hear > heard",say:"hear. heard.",ipa:"/hɪr/ → /hɜːrd/",vi:"nghe thấy",ex:"I heard a loud noise last night.",img:"Hear"}
];

/* Thẻ từ: mặt trước chỉ có V1, mặt sau chỉ có V2 (kèm phiên âm) */
const VOCAB = VOCAB_RAW.map(function(v){
  const w = v.w.split(" > "), ip = v.ipa.split(" → ");
  return {w:w[0], say:v.say, ipa:ip[0], vi:w[1] + "   " + ip[1], img:v.img};
});
const IRR = VOCAB_RAW.map(function(v){ const p = v.w.split(" > "); return [p[0], p[1], v.vi]; });
/* Riêng bài 27: nút loa trên thẻ từ nhỏ lại */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=27(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-27")) return;
  const st = document.createElement("style"); st.id = "theme-27";
  st.textContent = ".card .face img{display:none}.card{height:120px}.flash{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}.face .cap b{font-size:24px}.face.back b{font-size:24px}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}";
  (document.head || document.documentElement).appendChild(st);
})();

const PHRASES = [
 ["","What did you do last weekend?","Cuối tuần trước bạn đã làm gì?"],
 ["","I stayed at home and watched a movie.","Tôi ở nhà và xem phim."],
 ["","Who did you go with?","Bạn đã đi với ai?"],
 ["","I went with my best friend.","Tôi đã đi với bạn thân."],
 ["","What movie did you watch?","Bạn đã xem phim gì?"],
 ["","How much was the ticket?","Vé bao nhiêu tiền?"],
 ["","Did you have a good time?","Bạn có vui không?"],
 ["","Why did you return it?","Tại sao bạn trả lại nó?"],
 ["","Did the shop give you a refund?","Cửa hàng có hoàn tiền cho bạn không?"],
 ["","When was the last time you went shopping?","Lần cuối bạn đi mua sắm là khi nào?"],
 ["","I stayed up late last night.","Tối qua tôi thức khuya."],
 ["","How come?","Sao vậy? / Tại sao thế?"]
];


const LECTURE = [
 {type:"vocab",c:"pink",title:"Irregular verbs · Động từ bất quy tắc",words:VOCAB.map(v=>v.w)},
 {type:"dialogs",c:"sky",title:"Follow-up questions · Topic I: Entertainment activities",groups:[
   {title:"At the cinema",lines:[["A","I watched a movie at the cinema last weekend."],["B","What movie did you watch?"],["A","A movie about space."],["B","Who did you go with?"],["A","My best friend Lan."],["B","How much was the ticket?"],["A","About 120,000 VND."]]}
 ]},
 {type:"compare",c:"peach",title:"Topic II: Going shopping · Câu hỏi thêm (follow-up)",items:[
   ["I bought a jacket last week, but I returned it the next day.","Câu mở đầu của A","Why did you return it? · Did the shop give you a refund? · Did you buy another jacket?"],
   ["I visited a night market during my last holiday.","Câu mở đầu của A","Where was the night market? · Who did you go with? · What did you eat? · Did you buy anything?"],
   ["What color was it? · How much did it cost?","Hỏi thêm về món đồ","Where did you buy it?"]
 ]},
 {type:"grammar",c:"lemon",title:"Pronunciation · -ed endings",items:[
   {rule:"/t/ – sau âm vô thanh /p/, /k/, /f/, /s/, /ʃ/, /tʃ/",ex:["washed /wɒʃt/","watched /wɒtʃt/","laughed /læft/","stopped /stɒpt/","cooked /kʊkt/"],note:"Nhìn vào ÂM cuối của động từ, không phải chữ cái cuối (watch → âm cuối /tʃ/ → /t/)."},
   {rule:"/ɪd/ – sau âm /t/ và /d/",ex:["wanted /ˈwɒntɪd/","needed /ˈniːdɪd/","painted /ˈpeɪntɪd/","visited /ˈvɪzɪtɪd/"],note:"Chỉ nhóm này thêm một âm tiết: want (1) → wanted (2)."},
   {rule:"/d/ – sau các âm hữu thanh còn lại (nguyên âm, /l/, /n/, /v/, /z/…)",ex:["played /pleɪd/","lived /lɪvd/","cleaned /kliːnd/","enjoyed /ɪnˈdʒɔɪd/"]}
 ]},
 {type:"table",c:"mint",title:"Irregular verbs · From the slide",table:{head:["V1","V2 (past)","Nghĩa"],rows:IRR},note:"Đọc to cả hai dạng, mỗi ngày học 5 động từ: come – came, go – went…"},
 {type:"grammar",c:"sky",title:"Past Simple · Nhắc lại",items:[
   {rule:"(+) S + V2 / V-ed",ex:["I watched a movie last night.","We went shopping last weekend."]},
   {rule:"(–) S + didn't + V1",ex:["I didn't go out last night.","She didn't buy anything."],note:"Sau didn't dùng V1: I didn't go (✗ I didn't went)."},
   {rule:"(?) Did + S + V1 …? / Wh- + did + S + V1 …?",ex:["Did you stay up late? – Yes, I did.","Who did you go with? – My best friend."]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about last weekend",phrases:PHRASES}
];

const EDSAY = ["watched","played","wanted","cooked","cleaned","needed","stopped","enjoyed","visited","washed","lived","painted"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Irregular Verbs",tvi:"Từ vựng: Động từ bất quy tắc",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Choose the past form",d:"Choose the correct past form.",items:[
   {t:"mcq",id:"1b1",q:"He ___ home at midnight last night.",o:["came","comed","come"],a:0,compact:true,e:"come – came."},
   {t:"mcq",id:"1b2",q:"Last summer we ___ to Nha Trang.",o:["goed","went","gone"],a:1,compact:true,e:"go – went."},
   {t:"mcq",id:"1b3",q:"She ___ an email to her teacher yesterday.",o:["writed","wrote","written"],a:1,compact:true,e:"write – wrote."},
   {t:"mcq",id:"1b4",q:"The teacher ___ English very fast.",o:["spoke","speaked","speak"],a:0,compact:true,e:"speak – spoke."},
   {t:"mcq",id:"1b5",q:"My uncle ___ me a nice watch for my birthday.",o:["gived","gave","give"],a:1,compact:true,e:"give – gave."},
   {t:"mcq",id:"1b6",q:"They ___ in the front row at the cinema.",o:["sat","sit","sitted"],a:0,compact:true,e:"sit – sat."},
   {t:"mcq",id:"1b7",q:"We ___ to Phu Quoc by plane.",o:["flyed","flew","flown"],a:1,compact:true,e:"fly – flew."},
   {t:"mcq",id:"1b8",q:"I ___ my phone under the bed.",o:["finded","found","find"],a:1,compact:true,e:"find – found."}
  ]},
  {sub:"1C · Spelling",d:"Write the past form. Tap 💡 for a hint.",items:[
   {t:"type",id:"1c1",q:"come → c___",ans:["came"],hint:"đã đến",e:"come – came."},
   {t:"type",id:"1c2",q:"sleep → s____",ans:["slept"],hint:"đã ngủ",e:"sleep – slept."},
   {t:"type",id:"1c3",q:"run → r__",ans:["ran"],hint:"đã chạy",e:"run – ran."},
   {t:"type",id:"1c4",q:"fly → f___",ans:["flew"],hint:"đã bay",e:"fly – flew."},
   {t:"type",id:"1c5",q:"teach → t_____",ans:["taught"],hint:"đã dạy",e:"teach – taught."},
   {t:"type",id:"1c6",q:"bring → b______",ans:["brought"],hint:"đã mang đến",e:"bring – brought."},
   {t:"type",id:"1c7",q:"hear → h____",ans:["heard"],hint:"đã nghe thấy",e:"hear – heard."},
   {t:"type",id:"1c8",q:"speak → s____",ans:["spoke"],hint:"đã nói",e:"speak – spoke."}
  ]},
  {sub:"1D · Listen and write",noPrompt:true,d:"Tap 🔊 and write the past form of the verb you hear.",items:[
   {t:"type",id:"1d1",say:"went",q:"",ans:["went"],e:"go – went."},
   {t:"type",id:"1d2",say:"saw",q:"",ans:["saw"],e:"see – saw."},
   {t:"type",id:"1d3",say:"wrote",q:"",ans:["wrote"],e:"write – wrote."},
   {t:"type",id:"1d4",say:"gave",q:"",ans:["gave"],e:"give – gave."},
   {t:"type",id:"1d5",say:"drove",q:"",ans:["drove"],e:"drive – drove."},
   {t:"type",id:"1d6",say:"sat",q:"",ans:["sat"],e:"sit – sat."},
   {t:"type",id:"1d7",say:"found",q:"",ans:["found"],e:"find – found."},
   {t:"type",id:"1d8",say:"thought",q:"",ans:["thought"],e:"think – thought."}
  ]},
  {sub:"1E · Translation",items:[
   {t:"mcq",id:"1e1",say:"I came home late, so I slept until nine.",q:"“I came home late, so I slept until nine.”",o:["Tôi về nhà muộn nên tôi ngủ đến chín giờ.","Tôi về nhà sớm nên tôi dậy lúc chín giờ.","Tôi đến nhà bạn muộn và ngủ lại đó."],a:0,e:"came = đã về; slept = đã ngủ; so = nên."},
   {t:"mcq",id:"1e2",say:"She gave me a nice gift, and I thanked her.",q:"“She gave me a nice gift, and I thanked her.”",o:["Cô ấy tặng tôi một món quà đẹp và tôi cảm ơn cô ấy.","Cô ấy mua cho tôi một cái áo và tôi trả tiền.","Tôi tặng cô ấy một món quà và cô ấy cảm ơn tôi."],a:0,e:"gave = đã tặng; thanked = đã cảm ơn."},
   {t:"mcq",id:"1e3",say:"We found a small café and sat there for two hours.",q:"“We found a small café and sat there for two hours.”",o:["Chúng tôi tìm thấy một quán cà phê nhỏ và ngồi đó hai tiếng.","Chúng tôi mở một quán cà phê nhỏ và làm việc hai tiếng.","Chúng tôi đi qua một quán cà phê và không vào."],a:0,e:"found = đã tìm thấy; sat = đã ngồi."},
   {t:"type",id:"1e4",q:"Hôm qua tôi chạy bộ ở công viên.",ans:alt("I {ran|jogged} in the park yesterday","Yesterday I {ran|jogged} in the park","I went {running|jogging} in the park yesterday","Yesterday I went {running|jogging} in the park"),hint:"run → ?",e:"I ran in the park yesterday."},
   {t:"type",id:"1e5",q:"Cô giáo đã dạy chúng tôi một bài hát mới.",ans:alt("{The|Our} teacher taught us a new song","She taught us a new song"),hint:"teach → ?",e:"The teacher taught us a new song."},
   {t:"type",id:"1e6",q:"Anh ấy mang một cái bánh đến bữa tiệc.",ans:alt("He brought {a|the} cake to the party","He brought {a|the} cake with him to the party"),hint:"bring → ?",e:"He brought a cake to the party."},
   {t:"type",id:"1e7",q:"Tối qua tôi nghe thấy một tiếng động lạ.",ans:alt("I heard {a|some} {strange|weird|funny|loud} {noise|sound} last night","Last night I heard {a|some} {strange|weird|funny|loud} {noise|sound}"),hint:"hear → ?",e:"I heard a strange noise last night."},
   {t:"mcq",id:"1e8",say:"Last Sunday I sat in a café near my apartment and watched a football match.",q:"“Last Sunday I sat in a café near my apartment and watched a football match.”",o:["Chủ nhật tuần trước tôi ngồi ở quán cà phê gần căn hộ và xem một trận bóng đá.","Chủ nhật tuần trước tôi chơi bóng đá gần căn hộ và uống cà phê.","Chủ nhật này tôi sẽ ngồi ở nhà và xem bóng đá."],a:0,e:"café – Bài 24; apartment – Bài 23; football match – Bài 21; sat / watched – Bài 27."},
   {t:"mcq",id:"1e9",say:"He was too tired to wash the dishes, so he went to bed early.",q:"“He was too tired to wash the dishes, so he went to bed early.”",o:["Anh ấy quá mệt để rửa bát nên đi ngủ sớm.","Anh ấy rửa bát xong nên đi ngủ sớm.","Anh ấy không mệt nhưng không muốn rửa bát."],a:0,e:"wash the dishes – Bài 18; too tired to… = quá mệt để…; went – Bài 27."},
   {t:"type",id:"1e10",q:"Hôm qua tôi mặc áo khoác mới và đi đến rạp chiếu phim.",ans:alt("I wore my new jacket and went to the {cinema|movie theater|movies} yesterday","Yesterday I wore my new jacket and went to the {cinema|movie theater|movies}","I wore a new jacket and went to the {cinema|movie theater|movies} yesterday"),hint:"wore · went · cinema",e:"jacket – Bài 19; cinema – Bài 22; wore / went – Bài 27."},
   {t:"type",id:"1e11",q:"Cô ấy quá lười để dọn phòng ngủ nên cô ấy ngủ cả buổi sáng.",ans:alt("She was too lazy to {clean|tidy} {her|the} bedroom, so she slept {all|the whole} morning","She was too lazy to {clean|tidy} {her|the} bedroom so she slept {all|the whole} morning"),hint:"too lazy to … · slept",e:"lazy – Bài 16; bedroom – Bài 23; slept – Bài 27."},
   {t:"type",id:"1e12",q:"Chúng tôi ngồi ở ban công và nghe nhạc.",ans:alt("We sat on the balcony and {listened to music|listened to the music}"),hint:"sat · listened",e:"balcony – Bài 23; sat / listened – Bài 27."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Pronunciation: Past Simple and -ed",tvi:"Ngữ pháp và phát âm: Quá khứ đơn và đuôi -ed",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"-ed → /t/ after /p/, /k/, /f/, /s/, /ʃ/, /tʃ/",vi:"âm vô thanh",ex:"washed · watched · laughed · stopped · cooked"},
   {en:"-ed → /ɪd/ after /t/ and /d/",vi:"thêm một âm tiết",ex:"wanted · needed · painted · visited"},
   {en:"-ed → /d/ after all other voiced sounds",vi:"âm hữu thanh còn lại",ex:"played · lived · cleaned · enjoyed"},
   {en:"(–) S + didn't + V1",vi:"phủ định: sau didn't dùng V1",ex:"I didn't go out last night."},
   {en:"(?) Did + S + V1 …? / Wh- + did + S + V1 …?",vi:"câu hỏi quá khứ",ex:"Who did you go with? – My best friend."}
  ]},
  {sub:"2A · Which -ed sound?",d:"Choose the sound of -ed.",items:[
   {t:"mcq",id:"2a1",q:"laughed",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"Âm cuối /f/ là âm vô thanh → /t/."},
   {t:"mcq",id:"2a2",q:"lived",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"Âm cuối /v/ là âm hữu thanh → /d/."},
   {t:"mcq",id:"2a3",q:"painted",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"Âm cuối /t/ → /ɪd/ (thêm một âm tiết)."},
   {t:"mcq",id:"2a4",q:"helped",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"Âm cuối /p/ → /t/."},
   {t:"mcq",id:"2a5",q:"called",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"Âm cuối /l/ → /d/."},
   {t:"mcq",id:"2a6",q:"decided",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"Âm cuối /d/ → /ɪd/."},
   {t:"mcq",id:"2a7",q:"danced",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"Âm cuối /s/ → /t/ (chữ cái cuối là e, nhưng âm cuối là /s/)."},
   {t:"mcq",id:"2a8",q:"listened",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"Âm cuối /n/ → /d/."},
   {t:"mcq",id:"2a9",q:"invited",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"Âm cuối /t/ → /ɪd/."},
   {t:"mcq",id:"2a10",q:"opened",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"Âm cuối /n/ → /d/."}
  ]},
  {sub:"2B · Odd one out",d:"Choose the word with a DIFFERENT -ed sound.",items:[
   {t:"mcq",id:"2b1",q:"played · cleaned · washed",o:["played","cleaned","washed"],a:2,compact:true,e:"washed = /t/; played, cleaned = /d/."},
   {t:"mcq",id:"2b2",q:"wanted · needed · stopped",o:["wanted","needed","stopped"],a:2,compact:true,e:"stopped = /t/; wanted, needed = /ɪd/."},
   {t:"mcq",id:"2b3",q:"cooked · walked · stayed",o:["cooked","walked","stayed"],a:2,compact:true,e:"stayed = /d/; cooked, walked = /t/."},
   {t:"mcq",id:"2b4",q:"visited · waited · liked",o:["visited","waited","liked"],a:2,compact:true,e:"liked = /t/; visited, waited = /ɪd/."},
   {t:"mcq",id:"2b5",q:"lived · enjoyed · missed",o:["lived","enjoyed","missed"],a:2,compact:true,e:"missed = /t/; lived, enjoyed = /d/."}
  ]},
  {sub:"2C · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2c1",q:"We ___ a movie last night.",o:["watch","watched","watching"],a:1,compact:true,e:"last night → quá khứ: watched."},
   {t:"mcq",id:"2c2",q:"She didn't ___ to the party.",o:["come","came","comes"],a:0,compact:true,e:"didn't + V1: come."},
   {t:"mcq",id:"2c3",q:"___ you stay up late last night?",o:["Do","Did","Were"],a:1,compact:true,e:"Did you stay up…?"},
   {t:"mcq",id:"2c4",q:"Who did you ___ with?",o:["went","go","going"],a:1,compact:true,e:"did you + V1: go."},
   {t:"mcq",id:"2c5",q:"He ___ the car near the supermarket.",o:["stopped","stoped","stoping"],a:0,compact:true,e:"stop → stopped (gấp đôi p)."},
   {t:"mcq",id:"2c6",q:"I ___ a jacket last week, but I returned it.",o:["buyed","bought","buy"],a:1,compact:true,e:"buy – bought."},
   {t:"mcq",id:"2c7",q:"A: Did you see Tom? B: No, I ___.",o:["don't","didn't","wasn't"],a:1,compact:true,e:"No, I didn't."},
   {t:"mcq",id:"2c8",q:"How much ___ the ticket?",o:["is","was","did"],a:1,compact:true,e:"Hỏi về quá khứ với động từ to be: How much was the ticket?"}
  ]},
  {sub:"2D · Put the verbs in brackets into the correct form",d:"Write the correct form. In two-gap sentences, write BOTH words (e.g. “Did you go”).",items:[
   {t:"type",id:"2d1",q:"My mother ____ (cook) dinner for the family.",ans:["cooked"],hint:"V-ed",e:"cooked /kʊkt/."},
   {t:"type",id:"2d2",q:"____ ____ (you / stay) up late last night?",ans:["did you stay"],hint:"Did + you + V1",e:"Did you stay up late last night?"},
   {t:"type",id:"2d3",q:"We ____ (not / go) shopping last weekend.",ans:alt("didn't go","did not go"),hint:"didn't + V1",e:"We didn't go shopping last weekend."},
   {t:"type",id:"2d4",q:"She ____ (visit) her grandparents on Sunday.",ans:["visited"],hint:"V-ed",e:"visited /ˈvɪzɪtɪd/."},
   {t:"type",id:"2d5",q:"Who ____ ____ (you / go) with?",ans:["did you go"],hint:"did + you + V1",e:"Who did you go with?"},
   {t:"type",id:"2d6",q:"I ____ (see) a good movie last night.",ans:["saw"],hint:"bất quy tắc",e:"see – saw."},
   {t:"type",id:"2d7",q:"They ____ (play) football after school.",ans:["played"],hint:"V-ed",e:"played /pleɪd/."},
   {t:"type",id:"2d8",q:"What ____ ____ (he / buy) at the market?",ans:["did he buy"],hint:"did + he + V1",e:"What did he buy at the market?"}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: -ed Sounds and Irregular Verbs",tvi:"Nghe: Âm -ed và động từ bất quy tắc",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Which -ed sound do you hear?",noPrompt:true,d:"Tap 🔊 and listen. Choose the sound of -ed: /t/, /d/ or /ɪd/.",items:[
   {t:"mcq",id:"3a1",say:"watched",q:"",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"watched /wɒtʃt/ – âm cuối /t/."},
   {t:"mcq",id:"3a2",say:"played",q:"",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"played /pleɪd/ – âm cuối /d/."},
   {t:"mcq",id:"3a3",say:"wanted",q:"",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"wanted /ˈwɒntɪd/ – thêm âm tiết /ɪd/."},
   {t:"mcq",id:"3a4",say:"cooked",q:"",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"cooked /kʊkt/."},
   {t:"mcq",id:"3a5",say:"cleaned",q:"",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"cleaned /kliːnd/."},
   {t:"mcq",id:"3a6",say:"needed",q:"",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"needed /ˈniːdɪd/."},
   {t:"mcq",id:"3a7",say:"stopped",q:"",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"stopped /stɒpt/."},
   {t:"mcq",id:"3a8",say:"enjoyed",q:"",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"enjoyed /ɪnˈdʒɔɪd/."},
   {t:"mcq",id:"3a9",say:"visited",q:"",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"visited /ˈvɪzɪtɪd/."},
   {t:"mcq",id:"3a10",say:"washed",q:"",o:["/t/","/d/","/ɪd/"],a:0,compact:true,e:"washed /wɒʃt/."},
   {t:"mcq",id:"3a11",say:"lived",q:"",o:["/t/","/d/","/ɪd/"],a:1,compact:true,e:"lived /lɪvd/."},
   {t:"mcq",id:"3a12",say:"painted",q:"",o:["/t/","/d/","/ɪd/"],a:2,compact:true,e:"painted /ˈpeɪntɪd/."}
  ]},
  {sub:"3B · How many syllables?",noPrompt:true,d:"Tap 🔊 and count the syllables (âm tiết) you hear.",items:[
   {t:"mcq",id:"3b1",say:"wanted",q:"",o:["1","2","3"],a:1,compact:true,e:"want-ed = 2 âm tiết (-ed đọc /ɪd/)."},
   {t:"mcq",id:"3b2",say:"washed",q:"",o:["1","2","3"],a:0,compact:true,e:"washed = 1 âm tiết (-ed đọc /t/)."},
   {t:"mcq",id:"3b3",say:"visited",q:"",o:["1","2","3"],a:2,compact:true,e:"vi-si-ted = 3 âm tiết."},
   {t:"mcq",id:"3b4",say:"played",q:"",o:["1","2","3"],a:0,compact:true,e:"played = 1 âm tiết."},
   {t:"mcq",id:"3b5",say:"needed",q:"",o:["1","2","3"],a:1,compact:true,e:"need-ed = 2 âm tiết."},
   {t:"mcq",id:"3b6",say:"decided",q:"",o:["1","2","3"],a:2,compact:true,e:"de-ci-ded = 3 âm tiết."},
   {t:"mcq",id:"3b7",say:"cleaned",q:"",o:["1","2","3"],a:0,compact:true,e:"cleaned = 1 âm tiết."},
   {t:"mcq",id:"3b8",say:"painted",q:"",o:["1","2","3"],a:1,compact:true,e:"paint-ed = 2 âm tiết."}
  ]},
  {sub:"3C · Which word do you hear?",noPrompt:true,d:"Tap 🔊 and choose the word you hear.",items:[
   {t:"mcq",id:"3d1",say:"ate",q:"",o:["ate","eight","at"],a:0,compact:true,e:"ate /eɪt/ = đã ăn. (eight cũng đọc /eɪt/ – nghĩa là số 8!)"},
   {t:"mcq",id:"3d2",say:"flew",q:"",o:["flew","flu","few"],a:0,compact:true,e:"flew /fluː/ = đã bay."},
   {t:"mcq",id:"3d3",say:"wrote",q:"",o:["wrote","road","rode"],a:0,compact:true,e:"wrote /roʊt/ = đã viết."},
   {t:"mcq",id:"3d4",say:"sat",q:"",o:["sat","set","seat"],a:0,compact:true,e:"sat /sæt/ = đã ngồi."},
   {t:"mcq",id:"3d5",say:"heard",q:"",o:["heard","hard","hurt"],a:0,compact:true,e:"heard /hɜːrd/ = đã nghe thấy."},
   {t:"mcq",id:"3d6",say:"taught",q:"",o:["taught","thought","tot"],a:0,compact:true,e:"taught /tɔːt/ = đã dạy (t-); thought /θɔːt/ = đã nghĩ (th-)."},
   {t:"mcq",id:"3d7",say:"thought",q:"",o:["taught","thought","tot"],a:1,compact:true,e:"thought /θɔːt/: đặt lưỡi giữa hai hàm răng khi đọc th."},
   {t:"mcq",id:"3d8",say:"found",q:"",o:["found","fond","phoned"],a:0,compact:true,e:"found /faʊnd/ = đã tìm thấy."},
   {t:"mcq",id:"3d9",say:"drove",q:"",o:["drove","drive","drawn"],a:0,compact:true,e:"drove /droʊv/ = đã lái xe."},
   {t:"mcq",id:"3d10",say:"slept",q:"",o:["slept","sleep","slipped"],a:0,compact:true,e:"slept /slept/ = đã ngủ."}
  ]},
  {sub:"3D · Listen and write the irregular verb",d:"Tap 🔊 and listen to the whole sentence. Write the missing verb in the PAST form.",items:[
   {t:"type",id:"3e1",say:"We went to Da Nang last weekend.",q:"We ____ to Da Nang last weekend.",ans:["went"],e:"go – went."},
   {t:"type",id:"3e2",say:"She wrote a long email to her boss.",q:"She ____ a long email to her boss.",ans:["wrote"],e:"write – wrote."},
   {t:"type",id:"3e3",say:"He spoke English in front of the class.",q:"He ____ English in front of the class.",ans:["spoke"],e:"speak – spoke."},
   {t:"type",id:"3e4",say:"I gave my sister a nice present.",q:"I ____ my sister a nice present.",ans:["gave"],e:"give – gave."},
   {t:"type",id:"3e5",say:"They drove to the beach on Saturday.",q:"They ____ to the beach on Saturday.",ans:["drove"],e:"drive – drove."},
   {t:"type",id:"3e6",say:"I slept for nine hours last night.",q:"I ____ for nine hours last night.",ans:["slept"],e:"sleep – slept."},
   {t:"type",id:"3e7",say:"He ran in the park this morning.",q:"He ____ in the park this morning.",ans:["ran"],e:"run – ran."},
   {t:"type",id:"3e8",say:"We flew to Hanoi two days ago.",q:"We ____ to Hanoi two days ago.",ans:["flew"],e:"fly – flew."},
   {t:"type",id:"3e9",say:"I found my keys under the sofa.",q:"I ____ my keys under the sofa.",ans:["found"],e:"find – found."},
   {t:"type",id:"3e10",say:"She taught me a new song.",q:"She ____ me a new song.",ans:["taught"],e:"teach – taught."}
  ]},
  {sub:"3E · Dictation: -ed verbs",noPrompt:true,d:"Tap 🔊 and write the past verb you hear (with -ed).",items:[
   {t:"type",id:"3f1",say:"watched",q:"",ans:["watched"],e:"watched /wɒtʃt/."},
   {t:"type",id:"3f2",say:"cooked",q:"",ans:["cooked"],e:"cooked /kʊkt/."},
   {t:"type",id:"3f3",say:"stayed",q:"",ans:["stayed"],e:"stayed /steɪd/."},
   {t:"type",id:"3f4",say:"visited",q:"",ans:["visited"],e:"visited /ˈvɪzɪtɪd/."},
   {t:"type",id:"3f5",say:"cleaned",q:"",ans:["cleaned"],e:"cleaned /kliːnd/."},
   {t:"type",id:"3f6",say:"decided",q:"",ans:["decided"],e:"decided /dɪˈsaɪdɪd/."}
  ]},
  {sub:"3F · Conversation: Monday morning",d:"Tap ▶ Play conversation and listen. Then answer the questions.",dialog:[
   ["Ben","Hi, Kim! How was your weekend?"],
   ["Kim","It was great! I went to Vung Tau with my family."],
   ["Ben","Nice! How did you get there?"],
   ["Kim","We drove. We left at six o'clock and arrived at nine."],
   ["Ben","Did you swim in the sea?"],
   ["Kim","Yes, I did. But the water was cold, so we stayed in only for an hour."],
   ["Ben","What did you eat?"],
   ["Kim","We ate fresh seafood at a small restaurant. It cost about five hundred thousand dong."],
   ["Ben","Wow! Did you take any photos?"],
   ["Kim","Of course! I took a lot. I also bought some gifts for my colleagues."],
   ["Ben","Thank you! Did you sleep well?"],
   ["Kim","Not really. We came home late, and I slept only five hours."],
   ["Ben","Poor you. I just stayed at home and watched a movie."],
   ["Kim","Which movie did you watch?"],
   ["Ben","A comedy. I laughed a lot!"]
  ],items:[
   {t:"mcq",id:"3g1",q:"Where did Kim go last weekend?",o:["Da Nang","Vung Tau","Da Lat"],a:1,compact:true,e:"“I went to Vung Tau.”"},
   {t:"mcq",id:"3g2",q:"How did they get there?",o:["They drove.","They flew.","They took a bus."],a:0,compact:true,e:"“We drove.”"},
   {t:"mcq",id:"3g3",q:"What time did they arrive?",o:["At six o'clock","At nine o'clock","At five o'clock"],a:1,compact:true,e:"“left at six … arrived at nine.”"},
   {t:"mcq",id:"3g4",q:"Why did they stay in the sea only an hour?",o:["The water was cold.","They were hungry.","It was raining."],a:0,compact:true,e:"“the water was cold, so we stayed in only for an hour.”"},
   {t:"mcq",id:"3g5",q:"What did they eat?",o:["Hot pot","Fresh seafood","Noodles"],a:1,compact:true,e:"“We ate fresh seafood.”"},
   {t:"mcq",id:"3g6",q:"What did Kim buy?",o:["Gifts for her colleagues","A jacket","Photos"],a:0,compact:true,e:"“I also bought some gifts for my colleagues.”"},
   {t:"mcq",id:"3g7",q:"How long did Kim sleep?",o:["Five hours","Nine hours","Eight hours"],a:0,compact:true,e:"“I slept only five hours.”"},
   {t:"mcq",id:"3g8",q:"What did Ben do last weekend?",o:["He went to the cinema.","He stayed at home and watched a movie.","He drove to Vung Tau."],a:1,e:"“I just stayed at home and watched a movie.”"}
  ]}
 ]},

 {id:"p4",c:"peach",n:"4",t:"Speaking: Follow-up Questions",tvi:"Nói: Hỏi thêm để trò chuyện",tag:"Nói",short:"Speaking",blocks:[
  {sub:"4A · What did you do last weekend?",d:"Answer each question out loud with a full sentence. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4a1",say:"What did you do last weekend?",q:"What did you do last weekend?",model:["I stayed at home and watched a movie.","I went shopping with my friends.","I went to karaoke with my family."]},
   {t:"speak",id:"4a2",say:"Where did you go last weekend?",q:"Where did you go last weekend?",model:["I went to the park.","I didn't go anywhere. I stayed at home."]},
   {t:"speak",id:"4a3",say:"Who did you go with?",q:"Who did you go with?",model:["I went with my best friend.","I went with my family."]},
   {t:"speak",id:"4a4",say:"What did you eat?",q:"What did you eat?",model:["I ate noodles and drank tea.","We ate pizza."]},
   {t:"speak",id:"4a5",say:"Did you stay up late last night?",q:"Did you stay up late last night?",model:["Yes, I did. I watched a movie until midnight.","No, I didn't. I went to bed early."]},
   {t:"speak",id:"4a6",say:"Did you have a good time?",q:"Did you have a good time?",model:["Yes, I did. It was fantastic!","Not really. It was boring."]}
  ]},
  {sub:"4B · Topic I: Entertainment activities",d:"A tells a story. You are B. Ask A a follow-up question. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4b1",who:"A",line:"I watched a movie at the cinema last weekend.",linevi:"Cuối tuần trước tôi xem phim ở rạp.",say:"I watched a movie at the cinema last weekend.",q:"Ask A about the movie.",qvi:"Hỏi A về bộ phim.",model:["What movie did you watch?"]},
   {t:"speak",id:"4b2",who:"A",line:"A movie about space.",linevi:"Một bộ phim về không gian.",say:"A movie about space.",q:"Ask A who went with him.",qvi:"Hỏi A đã đi với ai.",model:["Who did you go with?"]},
   {t:"speak",id:"4b3",who:"A",line:"My best friend Lan.",linevi:"Bạn thân tôi, Lan.",say:"My best friend Lan.",q:"Ask A about the price of the ticket.",qvi:"Hỏi A về giá vé.",model:["How much was the ticket?"]},
   {t:"speak",id:"4b4",who:"A",line:"I went to a karaoke bar with my friends last Friday.",linevi:"Thứ Sáu tuần trước tôi đi quán karaoke với bạn.",say:"I went to a karaoke bar with my friends last Friday.",q:"Ask A three more questions.",qvi:"Hỏi A thêm ba câu.",model:["Which karaoke bar did you go to? What songs did you sing? Did you have a good time?"]},
   {t:"speak",id:"4b5",who:"A",line:"I stayed at home and played games all weekend.",linevi:"Tôi ở nhà chơi game cả cuối tuần.",say:"I stayed at home and played games all weekend.",q:"Ask A two follow-up questions.",qvi:"Hỏi A hai câu hỏi thêm.",model:["What games did you play? Did you play with your friends?"]}
  ]},
  {sub:"4C · Choose a thing!",d:"Answer each question with 2–3 sentences. Use past verbs. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4d1",say:"When was the last time you went shopping? What did you buy?",q:"When was the last time you went shopping? What did you buy?",model:["I went shopping last Saturday. I bought a new shirt and some shoes."]},
   {t:"speak",id:"4d2",say:"When was the last time someone visited your home? Who was it?",q:"When was the last time someone visited your home? Who was it?",model:["My cousin visited me two weeks ago. He stayed for two days."]},
   {t:"speak",id:"4d3",say:"Tell us about the last time you went to a restaurant.",q:"Tell us about the last time you went to a restaurant.",model:["I went to a noodle restaurant with my friends last week. We ate beef noodles and drank iced tea."]},
   {t:"speak",id:"4d4",say:"Tell us about a new skill you learned recently.",q:"Tell us about a new skill you learned recently.",model:["I learned to swim last summer. My teacher taught me every Saturday."]},
   {t:"speak",id:"4d5",say:"Tell us about the last time you went to the cinema.",q:"Tell us about the last time you went to the cinema.",model:["I went to the cinema last month. I saw a comedy and I laughed a lot."]},
   {t:"speak",id:"4d6",say:"What was the last thing you cooked?",q:"What was the last thing you cooked?",model:["I cooked fried rice yesterday. It was easy and delicious."]},
   {t:"speak",id:"4d7",say:"Tell us about the last time you went out with your friends.",q:"Tell us about the last time you went out with your friends.",model:["I went out with my friends on Friday. We sat in a café and talked for two hours."]},
   {t:"speak",id:"4d8",say:"Did you stay up late last night? What did you do?",q:"Did you stay up late last night? What did you do?",model:["Yes, I did. I watched a series on my phone until midnight."]},
   {t:"speak",id:"4d9",say:"When was the last time that you felt stressed? How come?",q:"When was the last time that you felt stressed? How come?",model:["I felt stressed last week because I had a lot of work."]},
   {t:"speak",id:"4d10",say:"When did you last eat fast food? What did you eat?",q:"When did you last eat fast food? What did you eat?",model:["I ate fast food two days ago. I had a burger and fries."]}
  ]},
  {sub:"4D · Read out loud: -ed sentences",d:"Read each sentence out loud. Pay attention to the -ed sound (/t/, /d/, /ɪd/). Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4e1",q:"I wanted to buy a new dress yesterday.",model:["I wanted to buy a new dress yesterday."]},
   {t:"speak",id:"4e2",q:"She visited her grandparents last weekend.",model:["She visited her grandparents last weekend."]},
   {t:"speak",id:"4e3",q:"We watched a movie last night.",model:["We watched a movie last night."]},
   {t:"speak",id:"4e4",q:"He stopped the car near the supermarket.",model:["He stopped the car near the supermarket."]},
   {t:"speak",id:"4e5",q:"They played football after school.",model:["They played football after school."]},
   {t:"speak",id:"4e6",q:"My mother cooked dinner for the family.",model:["My mother cooked dinner for the family."]},
   {t:"speak",id:"4e7",q:"I cleaned my room yesterday morning.",model:["I cleaned my room yesterday morning."]},
   {t:"speak",id:"4e8",q:"She washed her clothes last Sunday.",model:["She washed her clothes last Sunday."]},
   {t:"speak",id:"4e9",q:"We enjoyed the party very much.",model:["We enjoyed the party very much."]},
   {t:"speak",id:"4e10",q:"He needed some help with his homework.",model:["He needed some help with his homework."]}
  ]},
  {sub:"4E · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4g1",q:"Cuối tuần trước tôi đi xem phim với bạn thân.",model:["I went to the cinema with my best friend last weekend.","Last weekend I went to see a movie with my best friend."]},
   {t:"speak",id:"4g2",q:"Bạn đã xem phim gì?",model:["What movie did you watch?"]},
   {t:"speak",id:"4g3",q:"Vé giá bao nhiêu?",model:["How much was the ticket?","How much did the ticket cost?"]},
   {t:"speak",id:"4g4",q:"Tại sao bạn trả lại cái áo đó?",model:["Why did you return the jacket?","Why did you return that jacket?"]},
   {t:"speak",id:"4g5",q:"Tối qua tôi thức khuya và ngủ muộn sáng nay.",model:["I stayed up late last night and slept late this morning."]},
   {t:"speak",id:"4g6",q:"Anh ấy lái xe về nhà và viết email cho sếp.",model:["He drove home and wrote an email to his boss."]}
  ]}
 ]},
 {id:"p5",c:"lav",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"6a",w:["a movie","I watched","last weekend."],ans:"I watched a movie last weekend.",e:"watch – watched."},
   {t:"order",id:"6b",w:["did you","Who","go with?"],ans:"Who did you go with?",e:"Who + did + you + V1…?"},
   {t:"order",id:"6c",w:["didn't","She","buy","anything."],ans:"She didn't buy anything.",e:"didn't + V1."},
   {t:"order",id:"6d",w:["the ticket?","How much","was"],ans:"How much was the ticket?",e:"How much + was + the ticket?"},
   {t:"order",id:"6e",w:["a jacket","but I returned it","I bought","the next day."],ans:"I bought a jacket but I returned it the next day.",e:"bought · returned."},
   {t:"order",id:"6f",w:["Did the shop","give you","a refund?"],ans:"Did the shop give you a refund?",e:"Did + S + V1…?"},
   {t:"order",id:"6g",w:["to the party","He brought","a big cake."],ans:"He brought a big cake to the party.",e:"bring – brought."},
   {t:"order",id:"6h",w:["I","last night","and slept late.","stayed up late"],ans:"I stayed up late last night and slept late.",e:"stayed · slept."}
  ]}
 ]},

 {id:"p6",c:"sky",n:"6",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"6A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"6B · Listen for prices, times and dates",noPrompt:true,d:"Tap 🔊 and write the number you hear (use digits, e.g. 120,000 or 7:15).",items:[
   {t:"type",id:"8b1",say:"The ticket was one hundred and twenty thousand dong.",q:"",ans:["120,000","120000","120.000","120 000","one hundred and twenty thousand"],e:"one hundred and twenty thousand = 120,000."},
   {t:"type",id:"8b2",say:"I bought the jacket for two hundred and fifty thousand dong.",q:"",ans:["250,000","250000","250.000","250 000","two hundred and fifty thousand"],e:"two hundred and fifty thousand = 250,000."},
   {t:"type",id:"8b3",say:"We left at a quarter past seven.",q:"",ans:["7.15","7:15","715","seven fifteen","a quarter past seven"],e:"a quarter past seven = 7:15."},
   {t:"type",id:"8b4",say:"The movie started at half past eight.",q:"",ans:["8.30","8:30","830","eight thirty","half past eight"],e:"half past eight = 8:30."},
   {t:"type",id:"8b5",say:"I arrived home on the thirteenth of March.",q:"",ans:["13","13th","march 13","13 march","13th march","the thirteenth"],e:"thirteenth = 13th (13 ≠ 30: thirteen /ˌθɜːrˈtiːn/, thirty /ˈθɜːrti/)."}
  ]},
  {sub:"6C · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"8c1",q:"You want to ask a friend about his last weekend.",qvi:"Bạn muốn hỏi bạn mình về cuối tuần vừa rồi.",o:["What did you do last weekend?","What you did last weekend?","What did you did last weekend?"],a:0,e:"What did you do…? (did + V1)"},
   {t:"mcq",id:"8c2",q:"Your friend says: “I bought a jacket, but I returned it.” You want to know why.",qvi:"Bạn của bạn mua áo rồi trả lại. Bạn muốn biết lý do.",o:["Why did you return it?","Why you returned it?","Why did you returned it?"],a:0,e:"Why did you return it? (return, không phải returned)"},
   {t:"mcq",id:"8c3",q:"Your friend says: “I went to a night market.” You want to ask who he went with.",qvi:"Bạn muốn hỏi bạn mình đã đi với ai.",o:["Who did you go with?","Who you went with?","Who did you went with?"],a:0,e:"Who did you go with?"},
   {t:"mcq",id:"8c4",q:"Your friend says: “I stayed up late last night.” You want to ask why.",qvi:"Bạn của bạn thức khuya. Bạn hỏi vì sao.",o:["How come?","How was?","What did?"],a:0,e:"How come? = Sao vậy? (cách hỏi lý do rất tự nhiên)"},
   {t:"mcq",id:"8c5",q:"You didn't like the movie. A friend asks: “Did you enjoy it?”",qvi:"Bạn không thích bộ phim. Bạn của bạn hỏi bạn có thích không.",o:["No, I didn't. It was boring.","No, I wasn't. It didn't boring.","Yes, I didn't. It was boring."],a:0,e:"No, I didn't. It was boring."}
  ]}
 ]},

 {id:"p7",c:"lemon",n:"7",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"7A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"9a1",s:"I goed to the cinema last night.",bad:1,fix:"I went to the cinema last night.",e:"go – went (không có “goed”)."},
   {t:"err",id:"9a2",s:"Did you saw the new movie?",bad:2,fix:"Did you see the new movie?",e:"Did + S + V1: see."},
   {t:"err",id:"9a3",s:"She didn't wrote an email to him.",bad:2,fix:"She didn't write an email to him.",e:"didn't + V1: write."},
   {t:"err",id:"9a4",s:"We eated noodles for dinner.",bad:1,fix:"We ate noodles for dinner.",e:"eat – ate."},
   {t:"err",id:"9a5",s:"He speaked English in the meeting.",bad:1,fix:"He spoke English in the meeting.",e:"speak – spoke."},
   {t:"err",id:"9a6",s:"They didn't came to the party.",bad:2,fix:"They didn't come to the party.",e:"didn't + V1: come."},
   {t:"err",id:"9a7",s:"What did you bought at the market?",bad:3,fix:"What did you buy at the market?",e:"did you + V1: buy."},
   {t:"err",id:"9a8",s:"I flyed to Hanoi last week.",bad:1,fix:"I flew to Hanoi last week.",e:"fly – flew."},
   {t:"err",id:"9a9",s:"She stoped the car near the shop.",bad:1,fix:"She stopped the car near the shop.",e:"stop → stopped (gấp đôi p)."}
  ]},
  {sub:"7B · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"9b1",who:"Friend",line:"I lost my phone yesterday.",q:"",o:["Oh no! Did you find it?","That's wonderful!","I did my phone."],a:0,e:"Oh no! + hỏi thêm."},
   {t:"mcq",id:"9b2",who:"Colleague",line:"I went to Phu Quoc last month.",q:"",o:["Really? Who did you go with?","Really? Who did you went with?","Really? Who you go with?"],a:0,e:"Hỏi thêm (follow-up): Who did you go with?"},
   {t:"mcq",id:"9b3",who:"Friend",line:"I watched a great movie last night.",q:"",o:["Nice! What movie did you watch?","Nice! What movie you watched?","Nice! I watched a great movie."],a:0,e:"Nice! + follow-up question."},
   {t:"mcq",id:"9b4",who:"Friend",line:"I stayed up until three o'clock last night.",q:"",o:["Wow! How come?","Wow! How was?","Wow! Did you stayed?"],a:0,e:"How come? = Sao vậy?"}
  ]},
  {sub:"7C · Making sentences",d:"Translate into English. Tap 💡 for a hint.",items:[
   {t:"type",id:"9c1",q:"Cô ấy đã tự lái xe về nhà tối hôm qua. (herself)",ans:alt("She drove herself home {last night|yesterday evening}","Last night she drove herself home","She drove home herself {last night|yesterday evening}","Last night she drove home herself"),hint:"drove · herself",e:"She drove herself home last night."},
   {t:"type",id:"9c2",q:"Anh ấy đã nói tiếng Anh trước cả lớp vào buổi thuyết trình tuần trước.",ans:alt("He spoke English in front of the {whole |}class {in|during|at} {his|the} presentation last week","Last week he spoke English in front of the {whole |}class {in|during|at} {his|the} presentation","He spoke English in front of the {whole |}class {in|during|at} the presentation last week"),hint:"spoke · in front of the class",e:"He spoke English in front of the class in the presentation last week."},
   {t:"type",id:"9c3",q:"Sáng sớm nay tôi đã bay từ Hà Nội vào Quy Nhơn để đi công tác. (go on a business trip)",ans:alt("I flew from Hanoi to Quy Nhon {early |}this morning to go on a business trip","I flew from Hanoi to Quy Nhon {early |}this morning on a business trip","This morning I flew from Hanoi to Quy Nhon to go on a business trip","I flew from Hanoi to Quy Nhon to go on a business trip {early |}this morning","I flew from Hanoi to Quy Nhon {for|on} a business trip {early |}this morning"),hint:"flew · to go on a business trip",e:"I flew from Hanoi to Quy Nhon early this morning to go on a business trip."},
   {t:"type",id:"9c4",q:"Tôi đã nghĩ rằng bộ phim đó không hề thú vị.",ans:alt("I thought {that |}{the|that} {movie|film} {wasn't|was not} {at all |}interesting","I thought {that |}{the|that} {movie|film} {wasn't|was not} interesting {at all|}"),hint:"thought + (that) + S + wasn't…",e:"I thought that movie wasn't interesting at all."}
  ]},
  {sub:"7D · Ask follow-up questions",d:"Read A's sentence. Write a follow-up question. Tap 💡 for a hint.",items:[
   {t:"type",id:"9d1",q:"A: I watched a movie at the cinema last weekend.\nB: ______________?",qvi:"Hỏi: bạn đã xem phim gì?",ans:alt("What {movie|film} did you {watch|see}"),hint:"What movie did you … ?",e:"What movie did you watch?"},
   {t:"type",id:"9d2",q:"A: I went to a night market.\nB: ______________?",qvi:"Hỏi: bạn đã đi với ai?",ans:alt("Who did you go {there |}with"),hint:"Who did you … ?",e:"Who did you go with?"},
   {t:"type",id:"9d3",q:"A: I bought a jacket last week.\nB: ______________?",qvi:"Hỏi: bạn đã mua nó ở đâu?",ans:alt("Where did you buy {it|the jacket|that jacket|your jacket}"),hint:"Where did you … ?",e:"Where did you buy it?"},
   {t:"type",id:"9d4",q:"A: I returned the jacket the next day.\nB: ______________?",qvi:"Hỏi: tại sao bạn trả lại nó?",ans:alt("Why did you return {it|the jacket|that jacket}"),hint:"Why did you … ?",e:"Why did you return it?"},
   {t:"type",id:"9d5",q:"A: I ate a lot at the market.\nB: ______________?",qvi:"Hỏi: bạn đã ăn gì?",ans:alt("What did you eat{ there|}"),hint:"What did you … ?",e:"What did you eat?"},
   {t:"type",id:"9d6",q:"A: I bought a bag there.\nB: ______________?",qvi:"Hỏi: nó giá bao nhiêu?",ans:alt("How much {did it cost|was it}"),hint:"How much … ?",e:"How much did it cost? / How much was it?"}
  ]},
  {sub:"7E · Writing",d:"Write 50–80 words: Describe your last weekend. Where did you go? Who did you go with? What did you do and eat? How was it? Use at least FIVE past verbs, and THREE of them irregular. Your teacher will mark this part.",items:[
   {t:"free",id:"9e",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Where you went and who with · Bạn đã đi đâu, với ai","What you did and ate · Bạn đã làm và ăn gì","At least 5 past verbs (3 irregular) · Ít nhất 5 động từ quá khứ (3 bất quy tắc)","How it was · Cuối tuần thế nào"],model:"Last weekend, I went to Da Lat with my family. We drove there on Saturday morning and arrived at noon. In the afternoon, we visited a flower garden and took a lot of photos. In the evening, we ate hot pot and drank hot tea because it was cold. I slept very well that night. It was a fantastic weekend, and I felt very happy."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["27"] = { id:"27", title:"Lesson 27: My last weekend", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|come. came.": "lessons/27/tts/e0f04c6729c9.m.mp3",
"0|go. went.": "lessons/27/tts/24fe576f2f98.m.mp3",
"0|see. saw.": "lessons/27/tts/d1d8c08b2077.m.mp3",
"0|eat. ate.": "lessons/27/tts/57d26bb2b240.m.mp3",
"0|write. wrote.": "lessons/27/tts/a4944db87a0a.m.mp3",
"0|speak. spoke.": "lessons/27/tts/9b7bb85705d8.m.mp3",
"0|give. gave.": "lessons/27/tts/6d3a3d3e1c74.m.mp3",
"0|drive. drove.": "lessons/27/tts/012419415ff1.m.mp3",
"0|sit. sat.": "lessons/27/tts/dde28d24efb1.m.mp3",
"0|sleep. slept.": "lessons/27/tts/b8dc18b8c719.m.mp3",
"0|run. ran.": "lessons/27/tts/56f969cab736.m.mp3",
"0|fly. flew.": "lessons/27/tts/84de74d10ba1.m.mp3",
"0|find. found.": "lessons/27/tts/0301ebc6cadc.m.mp3",
"0|think. thought.": "lessons/27/tts/eb36e6230e23.m.mp3",
"0|teach. taught.": "lessons/27/tts/d080a637fe29.m.mp3",
"0|bring. brought.": "lessons/27/tts/e2ddc86f8196.m.mp3",
"0|hear. heard.": "lessons/27/tts/cee547d2a0c9.m.mp3",
"0|i watched a movie at the cinema last weekend.": "lessons/27/tts/32002794fddd.m.mp3",
"1|what movie did you watch?": "lessons/27/tts/1f7a0f9f8378.f.mp3",
"0|a movie about space.": "lessons/27/tts/79889dfab6bd.m.mp3",
"1|who did you go with?": "lessons/27/tts/faf9708d909d.f.mp3",
"0|my best friend lan.": "lessons/27/tts/f174028637ce.m.mp3",
"1|how much was the ticket?": "lessons/27/tts/e8ba533b2c3b.f.mp3",
"0|about 120,000 vnd.": "lessons/27/tts/37509c5b4cb0.m.mp3",
"0|why did you return it? · did the shop give you a refund? · did you buy another jacket?": "lessons/27/tts/e654f3bd3640.m.mp3",
"0|where was the night market? · who did you go with? · what did you eat? · did you buy anything?": "lessons/27/tts/50c22eed1f83.m.mp3",
"0|where did you buy it?": "lessons/27/tts/6969dc39f464.m.mp3",
"0|washed /wɒʃt/": "lessons/27/tts/1739cb348e55.m.mp3",
"0|watched /wɒtʃt/": "lessons/27/tts/c00ff09ca387.m.mp3",
"0|laughed /læft/": "lessons/27/tts/5fc261a9f9c5.m.mp3",
"0|stopped /stɒpt/": "lessons/27/tts/d8a07c5c0bfc.m.mp3",
"0|cooked /kʊkt/": "lessons/27/tts/9dfb0cda8c4e.m.mp3",
"0|wanted /ˈwɒntɪd/": "lessons/27/tts/29af935ce028.m.mp3",
"0|needed /ˈniːdɪd/": "lessons/27/tts/20b7f7613def.m.mp3",
"0|painted /ˈpeɪntɪd/": "lessons/27/tts/2f82cfa34aa3.m.mp3",
"0|visited /ˈvɪzɪtɪd/": "lessons/27/tts/dda12a99e0d2.m.mp3",
"0|played /pleɪd/": "lessons/27/tts/4269c9cc5363.m.mp3",
"0|lived /lɪvd/": "lessons/27/tts/01a00b9dc5cf.m.mp3",
"0|cleaned /kliːnd/": "lessons/27/tts/5e396a327329.m.mp3",
"0|enjoyed /ɪnˈdʒɔɪd/": "lessons/27/tts/15a537c6a363.m.mp3",
"0|i watched a movie last night.": "lessons/27/tts/5c67952f94b3.m.mp3",
"0|we went shopping last weekend.": "lessons/27/tts/017d8ae1b2be.m.mp3",
"0|i didn't go out last night.": "lessons/27/tts/6d9bf7bec399.m.mp3",
"0|she didn't buy anything.": "lessons/27/tts/49a4c17d4522.m.mp3",
"0|did you stay up late? – yes, i did.": "lessons/27/tts/ed4ddce67207.m.mp3",
"0|who did you go with? – my best friend.": "lessons/27/tts/166cefbabf86.m.mp3",
"0|what did you do last weekend?": "lessons/27/tts/9440a15da79f.m.mp3",
"0|i stayed at home and watched a movie.": "lessons/27/tts/7d26b5d6f9bb.m.mp3",
"0|who did you go with?": "lessons/27/tts/3cf936468bc3.m.mp3",
"0|i went with my best friend.": "lessons/27/tts/967d887355e7.m.mp3",
"0|what movie did you watch?": "lessons/27/tts/5aaa87c596c3.m.mp3",
"0|how much was the ticket?": "lessons/27/tts/54d5158b1d34.m.mp3",
"0|did you have a good time?": "lessons/27/tts/ae46bd542282.m.mp3",
"0|why did you return it?": "lessons/27/tts/afff0c4b0aff.m.mp3",
"0|did the shop give you a refund?": "lessons/27/tts/39db409f5ecd.m.mp3",
"0|when was the last time you went shopping?": "lessons/27/tts/a28cd5c859c0.m.mp3",
"0|i stayed up late last night.": "lessons/27/tts/5655b50218ad.m.mp3",
"0|how come?": "lessons/27/tts/625705ca9490.m.mp3",
"0|went": "lessons/27/tts/9bc1b275432a.m.mp3",
"0|saw": "lessons/27/tts/b72c32c12ef5.m.mp3",
"0|wrote": "lessons/27/tts/2030c4ca5d5e.m.mp3",
"0|gave": "lessons/27/tts/0eb5feea80b3.m.mp3",
"0|drove": "lessons/27/tts/a7c37b52a602.m.mp3",
"0|sat": "lessons/27/tts/a10e50362d67.m.mp3",
"0|found": "lessons/27/tts/637d6cc2ead3.m.mp3",
"0|thought": "lessons/27/tts/e393eb505581.m.mp3",
"0|i came home late, so i slept until nine.": "lessons/27/tts/dc0b91d06253.m.mp3",
"0|she gave me a nice gift, and i thanked her.": "lessons/27/tts/3749b44b6f59.m.mp3",
"0|we found a small café and sat there for two hours.": "lessons/27/tts/fde1a1177234.m.mp3",
"0|last sunday i sat in a café near my apartment and watched a football match.": "lessons/27/tts/0cebf71229fb.m.mp3",
"0|he was too tired to wash the dishes, so he went to bed early.": "lessons/27/tts/05a4787a4734.m.mp3",
"0|washed · watched · laughed · stopped · cooked": "lessons/27/tts/c52c5cfcf9d9.m.mp3",
"0|wanted · needed · painted · visited": "lessons/27/tts/926976680563.m.mp3",
"0|played · lived · cleaned · enjoyed": "lessons/27/tts/d022329017d9.m.mp3",
"0|watched": "lessons/27/tts/f2e80878dc7a.m.mp3",
"0|played": "lessons/27/tts/448b441df516.m.mp3",
"0|wanted": "lessons/27/tts/08d910671103.m.mp3",
"0|cooked": "lessons/27/tts/973faafa947f.m.mp3",
"0|cleaned": "lessons/27/tts/e9480c7fa2c3.m.mp3",
"0|needed": "lessons/27/tts/931b323817ac.m.mp3",
"0|stopped": "lessons/27/tts/f6b2d0589b4e.m.mp3",
"0|enjoyed": "lessons/27/tts/b41ef101879b.m.mp3",
"0|visited": "lessons/27/tts/90af6dfb0963.m.mp3",
"0|washed": "lessons/27/tts/ac4c8a21995f.m.mp3",
"0|lived": "lessons/27/tts/d26b80febf43.m.mp3",
"0|painted": "lessons/27/tts/e08536edc542.m.mp3",
"0|decided": "lessons/27/tts/336c3fa57fd9.m.mp3",
"0|ate": "lessons/27/tts/844adec5ede3.m.mp3",
"0|flew": "lessons/27/tts/ec5a9d375ca0.m.mp3",
"0|heard": "lessons/27/tts/a45f8ab0cd14.m.mp3",
"0|taught": "lessons/27/tts/a04739af04fa.m.mp3",
"0|slept": "lessons/27/tts/ff5060863048.m.mp3",
"0|we went to da nang last weekend.": "lessons/27/tts/dc47dac59114.m.mp3",
"0|she wrote a long email to her boss.": "lessons/27/tts/cfc4972bd800.m.mp3",
"0|he spoke english in front of the class.": "lessons/27/tts/ea1b0864f179.m.mp3",
"0|i gave my sister a nice present.": "lessons/27/tts/938fbc406b97.m.mp3",
"0|they drove to the beach on saturday.": "lessons/27/tts/ace294a36fd6.m.mp3",
"0|i slept for nine hours last night.": "lessons/27/tts/aa4f9ae31a3a.m.mp3",
"0|he ran in the park this morning.": "lessons/27/tts/66b2a519ea9c.m.mp3",
"0|we flew to hanoi two days ago.": "lessons/27/tts/d3d1c3527706.m.mp3",
"0|i found my keys under the sofa.": "lessons/27/tts/9c1a9d72ba12.m.mp3",
"0|she taught me a new song.": "lessons/27/tts/38eb1a2ec9ac.m.mp3",
"0|stayed": "lessons/27/tts/d7c6d82fa6ad.m.mp3",
"0|hi, kim! how was your weekend?": "lessons/27/tts/b69bfa4eeeb6.m.mp3",
"1|it was great! i went to vung tau with my family.": "lessons/27/tts/a5e544d969f5.f.mp3",
"0|nice! how did you get there?": "lessons/27/tts/5c0822719276.m.mp3",
"1|we drove. we left at six o'clock and arrived at nine.": "lessons/27/tts/0cc9a503a9dc.f.mp3",
"0|did you swim in the sea?": "lessons/27/tts/435db17bd8f6.m.mp3",
"1|yes, i did. but the water was cold, so we stayed in only for an hour.": "lessons/27/tts/295955e46198.f.mp3",
"0|what did you eat?": "lessons/27/tts/48ffa18f3197.m.mp3",
"1|we ate fresh seafood at a small restaurant. it cost about five hundred thousand dong.": "lessons/27/tts/9dd4ec190cf0.f.mp3",
"0|wow! did you take any photos?": "lessons/27/tts/72139b0d746d.m.mp3",
"1|of course! i took a lot. i also bought some gifts for my colleagues.": "lessons/27/tts/1678907e30f3.f.mp3",
"0|thank you! did you sleep well?": "lessons/27/tts/492ecc8b4dcd.m.mp3",
"1|not really. we came home late, and i slept only five hours.": "lessons/27/tts/b3877d0de4c9.f.mp3",
"0|poor you. i just stayed at home and watched a movie.": "lessons/27/tts/ca9a11750d06.m.mp3",
"1|which movie did you watch?": "lessons/27/tts/06d54c3bac66.f.mp3",
"0|a comedy. i laughed a lot!": "lessons/27/tts/80d8a88f82ee.m.mp3",
"0|i went shopping with my friends.": "lessons/27/tts/4c199ee2da20.m.mp3",
"0|i went to karaoke with my family.": "lessons/27/tts/6254d00f09d2.m.mp3",
"0|where did you go last weekend?": "lessons/27/tts/4c45eb1eebaa.m.mp3",
"0|i went to the park.": "lessons/27/tts/08a69b17b5fb.m.mp3",
"0|i didn't go anywhere. i stayed at home.": "lessons/27/tts/e9cc09f4aa75.m.mp3",
"0|i went with my family.": "lessons/27/tts/458feac6421b.m.mp3",
"0|i ate noodles and drank tea.": "lessons/27/tts/aa932e997db0.m.mp3",
"0|we ate pizza.": "lessons/27/tts/9469968c8b87.m.mp3",
"0|did you stay up late last night?": "lessons/27/tts/6f78486ead4d.m.mp3",
"0|yes, i did. i watched a movie until midnight.": "lessons/27/tts/ad4defbfe4cd.m.mp3",
"0|no, i didn't. i went to bed early.": "lessons/27/tts/f5d3b507c439.m.mp3",
"0|yes, i did. it was fantastic!": "lessons/27/tts/c658a34e17c7.m.mp3",
"0|not really. it was boring.": "lessons/27/tts/6d2938062828.m.mp3",
"0|i went to a karaoke bar with my friends last friday.": "lessons/27/tts/67b69e2a54a6.m.mp3",
"0|which karaoke bar did you go to? what songs did you sing? did you have a good time?": "lessons/27/tts/9debe33ebcf4.m.mp3",
"0|i stayed at home and played games all weekend.": "lessons/27/tts/1636c4c5076e.m.mp3",
"0|what games did you play? did you play with your friends?": "lessons/27/tts/ddb4b65956e7.m.mp3",
"0|when was the last time you went shopping? what did you buy?": "lessons/27/tts/ed82cb320912.m.mp3",
"0|i went shopping last saturday. i bought a new shirt and some shoes.": "lessons/27/tts/6396f11d260d.m.mp3",
"0|when was the last time someone visited your home? who was it?": "lessons/27/tts/53017d1d92ed.m.mp3",
"0|my cousin visited me two weeks ago. he stayed for two days.": "lessons/27/tts/5940a4c1a79c.m.mp3",
"0|tell us about the last time you went to a restaurant.": "lessons/27/tts/af0eb4f535e4.m.mp3",
"0|i went to a noodle restaurant with my friends last week. we ate beef noodles and drank iced tea.": "lessons/27/tts/ec34e320068d.m.mp3",
"0|tell us about a new skill you learned recently.": "lessons/27/tts/bfcb4b85bf80.m.mp3",
"0|i learned to swim last summer. my teacher taught me every saturday.": "lessons/27/tts/02716250e685.m.mp3",
"0|tell us about the last time you went to the cinema.": "lessons/27/tts/f8982882e81a.m.mp3",
"0|i went to the cinema last month. i saw a comedy and i laughed a lot.": "lessons/27/tts/e2edb90e050c.m.mp3",
"0|what was the last thing you cooked?": "lessons/27/tts/78711ff2eedb.m.mp3",
"0|i cooked fried rice yesterday. it was easy and delicious.": "lessons/27/tts/aa32433e6fc4.m.mp3",
"0|tell us about the last time you went out with your friends.": "lessons/27/tts/a208906b53a7.m.mp3",
"0|i went out with my friends on friday. we sat in a café and talked for two hours.": "lessons/27/tts/9edb4a3fd1c5.m.mp3",
"0|did you stay up late last night? what did you do?": "lessons/27/tts/faf40fa2a31e.m.mp3",
"0|yes, i did. i watched a series on my phone until midnight.": "lessons/27/tts/f40ffa5ac36e.m.mp3",
"0|when was the last time that you felt stressed? how come?": "lessons/27/tts/8fd7ca61996f.m.mp3",
"0|i felt stressed last week because i had a lot of work.": "lessons/27/tts/e631c35f4456.m.mp3",
"0|when did you last eat fast food? what did you eat?": "lessons/27/tts/53ead2669230.m.mp3",
"0|i ate fast food two days ago. i had a burger and fries.": "lessons/27/tts/2f7ef7ce9a29.m.mp3",
"0|i wanted to buy a new dress yesterday.": "lessons/27/tts/68c03f922fd7.m.mp3",
"0|she visited her grandparents last weekend.": "lessons/27/tts/cb4366608dc4.m.mp3",
"0|we watched a movie last night.": "lessons/27/tts/557577e5d644.m.mp3",
"0|he stopped the car near the supermarket.": "lessons/27/tts/78301236cf66.m.mp3",
"0|they played football after school.": "lessons/27/tts/a08243705cb7.m.mp3",
"0|my mother cooked dinner for the family.": "lessons/27/tts/b325af64fce9.m.mp3",
"0|i cleaned my room yesterday morning.": "lessons/27/tts/72b0d5260a1e.m.mp3",
"0|she washed her clothes last sunday.": "lessons/27/tts/8e943c3d99a0.m.mp3",
"0|we enjoyed the party very much.": "lessons/27/tts/a0558069d6a4.m.mp3",
"0|he needed some help with his homework.": "lessons/27/tts/43760bbbb0bc.m.mp3",
"0|i went to the cinema with my best friend last weekend.": "lessons/27/tts/a19c6b59849f.m.mp3",
"0|last weekend i went to see a movie with my best friend.": "lessons/27/tts/035bb825e13e.m.mp3",
"0|how much did the ticket cost?": "lessons/27/tts/9818824ccb5c.m.mp3",
"0|why did you return the jacket?": "lessons/27/tts/83a05cbfad66.m.mp3",
"0|why did you return that jacket?": "lessons/27/tts/f64d9696761c.m.mp3",
"0|i stayed up late last night and slept late this morning.": "lessons/27/tts/7caa4763bf5d.m.mp3",
"0|he drove home and wrote an email to his boss.": "lessons/27/tts/3a95665d90f5.m.mp3",
"0|the ticket was one hundred and twenty thousand dong.": "lessons/27/tts/a265f6e465c1.m.mp3",
"0|i bought the jacket for two hundred and fifty thousand dong.": "lessons/27/tts/96923681df90.m.mp3",
"0|we left at a quarter past seven.": "lessons/27/tts/6bbbd7aaa735.m.mp3",
"0|the movie started at half past eight.": "lessons/27/tts/dce668eeda66.m.mp3",
"0|i arrived home on the thirteenth of march.": "lessons/27/tts/dd21941342e5.m.mp3",
"0|i went to the cinema last night.": "lessons/27/tts/718ca8e42ca6.m.mp3",
"0|did you see the new movie?": "lessons/27/tts/2713397c5213.m.mp3",
"0|she didn't write an email to him.": "lessons/27/tts/91cf1d8e1452.m.mp3",
"0|we ate noodles for dinner.": "lessons/27/tts/af7361f90e17.m.mp3",
"0|he spoke english in the meeting.": "lessons/27/tts/5db145c4b0e7.m.mp3",
"0|they didn't come to the party.": "lessons/27/tts/c02356818201.m.mp3",
"0|what did you buy at the market?": "lessons/27/tts/85579676d142.m.mp3",
"0|i flew to hanoi last week.": "lessons/27/tts/648e8862c1c8.m.mp3",
"0|she stopped the car near the shop.": "lessons/27/tts/c175e8eaeb8f.m.mp3",
"0|last weekend, i went to da lat with my family. we drove there on saturday morning and arrived at noon. in the afternoon, we visited a flower garden and took a lot of photos. in the evening, we ate hot pot and drank hot tea because it was cold. i slept very well that night. it was a fantastic weekend, and i felt very happy.": "lessons/27/tts/056cda0dd1cd.m.mp3"
});
/* TTS-CLIPS-END */
