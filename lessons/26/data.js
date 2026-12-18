/* ====== DỮ LIỆU BÀI 26 · PAST EVENTS 2 (Các sự kiện trong quá khứ 2) ======
   Ngữ pháp: Past Simple với động từ thường (V2 / -ed, did / didn't + V1, Did…?, Wh- did…?) + động từ bất quy tắc.
   Thứ tự phần: 1 Từ vựng (irregular verbs) · 2 Ngữ pháp · 3 Nghe · 4 Nói · 5 Đọc · 6 Sắp xếp câu · 7 Điền hội thoại · 8 Đời thực · 9 Nâng cao.
   Cô Hồng yêu cầu: nhiều irregular verbs + học viên TỰ ĐẶT CÂU HỎI (phần translation, grammar 2D, speaking 4B/4C, advanced 9D). */
(function(){
/* Riêng bài 26: câu hỏi nhiều dòng (A: … / B: …) và ví dụ nhiều dòng hiển thị xuống dòng */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=26(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-26")) return;
  const st = document.createElement("style"); st.id = "theme-26";
  st.textContent = ".q{white-space:pre-line}.remind b{white-space:pre-line;display:inline-block;line-height:1.5}";
  (document.head || document.documentElement).appendChild(st);
})();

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
 {w:"begin > began",say:"begin. began.",ipa:"/bɪˈɡɪn/ → /bɪˈɡæn/",vi:"bắt đầu",ex:"The class began at eight o'clock.",img:"Begin"},
 {w:"break > broke",say:"break. broke.",ipa:"/breɪk/ → /broʊk/",vi:"làm vỡ, làm hỏng",ex:"I broke a plate yesterday.",img:"Break"},
 {w:"build > built",say:"build. built.",ipa:"/bɪld/ → /bɪlt/",vi:"xây, xây dựng",ex:"They built a house last year.",img:"Build"},
 {w:"buy > bought",say:"buy. bought.",ipa:"/baɪ/ → /bɔːt/",vi:"mua",ex:"She bought a new bag last week.",img:"Buy"},
 {w:"draw > drew",say:"draw. drew.",ipa:"/drɔː/ → /druː/",vi:"vẽ",ex:"My daughter drew a lion yesterday.",img:"Draw"},
 {w:"drink > drank",say:"drink. drank.",ipa:"/drɪŋk/ → /dræŋk/",vi:"uống",ex:"He drank a bottle of water after the game.",img:"Drink"},
 {w:"eat > ate",say:"eat. ate.",ipa:"/iːt/ → /eɪt/",vi:"ăn",ex:"She ate a burger for lunch.",img:"Eat"},
 {w:"drive > drove",say:"drive. drove.",ipa:"/draɪv/ → /droʊv/",vi:"lái xe",ex:"My mom drove to work this morning.",img:"Drive"},
 {w:"feel > felt",say:"feel. felt.",ipa:"/fiːl/ → /felt/",vi:"cảm thấy",ex:"I felt tired after the trip.",img:"Feel"},
 {w:"make > made",say:"make. made.",ipa:"/meɪk/ → /meɪd/",vi:"làm, tạo ra, nấu",ex:"We made a cake for her birthday.",img:"Make"},
 {w:"see > saw",say:"see. saw.",ipa:"/siː/ → /sɔː/",vi:"nhìn thấy, gặp",ex:"He saw a bird through the binoculars.",img:"See"},
 {w:"read > read",say:"read. read.",ipa:"/riːd/ → /red/",vi:"đọc (quá khứ viết giống nhưng đọc là /red/)",ex:"We read a story in class yesterday.",img:"read"},
 {w:"write > wrote",say:"write. wrote.",ipa:"/raɪt/ → /roʊt/",vi:"viết",ex:"I wrote a letter to my friend.",img:"Write"},
 {w:"think > thought",say:"think. thought.",ipa:"/θɪŋk/ → /θɔːt/",vi:"nghĩ",ex:"I thought it was a good idea.",img:"Think"},
 {w:"win > won",say:"win. won.",ipa:"/wɪn/ → /wʌn/",vi:"thắng, giành được",ex:"Our team won the cup last year.",img:"Win"}
];

const PHRASES = [
 ["","What did you do last weekend?","Cuối tuần trước bạn đã làm gì?"],
 ["","I stayed at home and watched a movie.","Tôi ở nhà và xem phim."],
 ["","Where did you go?","Bạn đã đi đâu?"],
 ["","I went to Da Nang last month.","Tháng trước tôi đã đi Đà Nẵng."],
 ["","Did you have a good time?","Bạn có vui không?"],
 ["","Yes, I did. It was fantastic!","Có, vui lắm. Tuyệt vời!"],
 ["","It was boring. / It wasn't very good.","Chán lắm. / Không hay lắm."],
 ["","What time did you get home?","Bạn về nhà lúc mấy giờ?"],
 ["","I got home at ten o'clock.","Tôi về nhà lúc mười giờ."],
 ["","Who did you meet?","Bạn đã gặp ai?"],
 ["","I lost my phone yesterday.","Hôm qua tôi làm mất điện thoại."],
 ["","How was your steak? – Delicious!","Món bò bít tết thế nào? – Ngon tuyệt!"]
];

const UKUS = [
 ["cinema","movie theater","rạp chiếu phim"],
 ["film","movie","bộ phim"],
 ["holiday","vacation","kỳ nghỉ"],
 ["biscuit","cookie","bánh quy"],
 ["trainers","sneakers","giày thể thao"],
 ["rubbish","trash","rác"]
];

const IRR20 = [
 ["go","went","đi"],["come","came","đến"],["eat","ate","ăn"],["drink","drank","uống"],["see","saw","nhìn thấy"],
 ["do","did","làm"],["have","had","có, ăn"],["make","made","làm, tạo ra"],["get","got","nhận, đến, lấy"],["take","took","lấy, đi (xe)"],
 ["buy","bought","mua"],["bring","brought","mang đến"],["teach","taught","dạy"],["think","thought","nghĩ"],["catch","caught","bắt, bắt kịp"],
 ["feel","felt","cảm thấy"],["leave","left","rời đi"],["lose","lost","làm mất, thua"],["meet","met","gặp"],["send","sent","gửi"]
];
const IRR_MORE = [
 ["begin","began","bắt đầu"],["break","broke","làm vỡ"],["build","built","xây"],["draw","drew","vẽ"],["drive","drove","lái xe"],
 ["read","read /red/","đọc"],["write","wrote","viết"],["win","won","thắng"],["sit","sat","ngồi"],["stand","stood","đứng"],
 ["run","ran","chạy"],["sleep","slept","ngủ"],["give","gave","cho, tặng"],["know","knew","biết"],["say","said","nói"],
 ["tell","told","kể, bảo"],["speak","spoke","nói"],["wear","wore","mặc"],["sing","sang","hát"],["swim","swam","bơi"],
 ["fly","flew","bay"],["pay","paid","trả tiền"],["find","found","tìm thấy"],["forget","forgot","quên"],["wake up","woke up","thức dậy"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Irregular verbs with pictures · Động từ bất quy tắc có hình",words:VOCAB.map(v=>v.w)},
 {type:"grammar",c:"lemon",title:"Past Simple · Action verbs (động từ thường)",items:[
   {rule:"(+) S + V2 / V-ed + O",ex:["I booked a return ticket yesterday.","We stayed in a hotel for two days.","She decided to study abroad."],note:"Hành động đã xảy ra và đã kết thúc trong quá khứ."},
   {rule:"(–) S + did not (didn't) + V1 + O",ex:["I didn't book a return ticket yesterday.","We didn't stay in a hotel for two days.","She didn't decide to study abroad."],note:"Sau didn't dùng động từ nguyên mẫu (V1), KHÔNG dùng V2: I didn't go (✗ I didn't went). Didn't thường đọc nhanh là /ˈdɪn/."},
   {rule:"(?) Did + S + V1 + O?",ex:["Did you arrive home on time? – Yes, I did. I arrived home at 9 P.M.","Did you arrive home on time? – No, I didn't. I was late."]},
   {rule:"(?) Wh- / How + did + S + V1 + O?",ex:["What did you do last night? – I stayed in bed and watched a movie.","Where did you go last weekend? – I went to Hội An."]}
 ]},
 {type:"grammar",c:"mint",title:"V2 or -ed? · Regular and irregular verbs",items:[
   {rule:"Regular verbs: V + -ed",ex:["walk → walked","play → played","visit → visited","stay → stayed"],note:"Quy tắc: like → liked · study → studied · stop → stopped."},
   {rule:"Irregular verbs: không thêm -ed, phải học thuộc",ex:["eat → ate","swim → swam","go → went","buy → bought"]}
 ]},
 {type:"compare",c:"peach",title:"Time expressions · Từ chỉ thời gian trong quá khứ",items:[
   ["yesterday","hôm qua (yesterday morning / afternoon / evening)","I visited my grandma yesterday."],
   ["last + time","… trước (last week / month / Sunday)","We watched a movie last Sunday."],
   ["time + ago","cách đây … (two days ago / a week ago)","She moved to London two years ago."],
   ["in + year · when I was…","vào năm … · khi tôi còn …","I was born in 1995. When I was a child, I lived in Huế."]
 ]},
 {type:"table",c:"lav",title:"Irregular verbs · From the slide (1–20)",table:{head:["V1","V2 (past)","Nghĩa"],rows:IRR20}},
 {type:"table",c:"sky",title:"More irregular verbs · Học thêm",table:{head:["V1","V2 (past)","Nghĩa"],rows:IRR_MORE},note:"Mỗi ngày học thuộc 5 động từ, đọc to cả hai dạng: go – went, eat – ate…"},
 {type:"images",c:"mint",title:"Reading · We followed our dream",images:[{src:"We_followed_our_dream.jpg",alt:"We followed our dream"}],note:"Read out loud and translate into Vietnamese. Đọc to bài đọc, rồi dịch sang tiếng Việt."},
 {type:"dialogs",c:"sky",title:"Three conversations · Past events",groups:[
   {title:"Conversation 1 · At the movies",lines:[["A","Hey, Emma, let's go!"],["B","What?"],["A","Let's go!"],["B","Why? What's the problem?"],["A","This movie. It's terrible."],["B","Really? I think it's all right."],["A","Oh, come on. Let's go."],["B","No, I want to stay."],["C","Ssshhh!"],["B","Have some popcorn."],["A","No, thanks."]]},
   {title:"Conversation 2 · In a restaurant",lines:[["A","How was your steak?"],["B","Delicious, just right. I really liked it. How was your chicken?"],["A","Urgh, I didn't like it. It wasn't very good."],["B","Oh well, here's the ice cream. Thank you."],["A","What do you think of the ice cream?"],["B","Mmm. It's fantastic!"],["A","Yes, this is good."]]},
   {title:"Conversation 3 · About a party",lines:[["A","Hi, Emma. How are you?"],["B","Fine, thanks, and you?"],["A","I'm OK. Um, were you at Warren's party yesterday?"],["B","Yeah."],["A","How was it?"],["B","It was all right…"],["A","But…?"],["B","Mmm. Well, it was boring. There weren't a lot of people there."],["A","Ah."],["B","So where were you?"],["A","Ah, well. I went to Adam's party."],["B","Adam's party?"],["A","Yeah."],["B","I didn't know about it."],["A","Uh, sorry…"],["B","Oh. How was it?"],["A","Er… it was very good."]]}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Talking about the past",phrases:PHRASES}
];

const AUD_ALL = [{label:"Three conversations (movie · restaurant · party)",src:"audio/conversations_past.mp3"}];
const AUD_1 = [{label:"Conversation 1",src:"audio/conv_1.mp3"}];
const AUD_2 = [{label:"Conversation 2",src:"audio/conv_2.mp3"}];
const AUD_3 = [{label:"Conversation 3",src:"audio/conv_3.mp3"}];
const AUD_JOURNEY = [{label:"Listen and check: 6 sentences",src:"audio/journey_sentences.mp3"}];
const READING_TEXT = "My wife and I always wanted to live abroad. But Miriam and I both work in the UK – she's a doctor and I'm a designer – and we have two small children, Sacha and Elena. Then an American university, Duke, in Durham, North Carolina, asked Miriam to go and work there for a year. At first, we weren't sure what to do. There were so many questions. What about Sacha's school? What do we do with our house? But finally, we decided to go!";

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Irregular Verbs",tvi:"Từ vựng: Động từ bất quy tắc",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Irregular verbs from the slide",d:IRR20.map(function(r,i){ return {en:r[0]+" → "+r[1],vi:r[2],ex:[
    "I go to work by bus. / I went to Da Nang last month.","He comes home late. / They came home at ten.","She eats rice. / She ate a burger for lunch.","We drink tea. / We drank coffee this morning.","I see him every day. / I saw him yesterday.",
    "What do you do? / What did you do last night?","I have a car. / We had a great time.","I make dinner. / I made a cake yesterday.","I get up at six. / I got a text from my boss.","I take the bus. / We took a taxi.",
    "I buy fruit here. / She bought a new jacket.","Bring your book. / He brought his dog to the park.","She teaches English. / She taught me to swim.","I think so. / I thought it was a good idea.","He catches the bus. / I caught the last train.",
    "I feel tired. / I felt happy after the game.","They leave at five. / She left the party early.","Don't lose your keys. / I lost my wallet.","I meet him on Mondays. / I met an old friend today.","I send emails. / He sent me a message."][i]}; })},
  {sub:"1C · Match the picture",d:"Match each picture with the correct verb. Tap a picture, then tap a word.",items:[
   {t:"match",id:"1c1",pairs:["began","broke","built","bought","drew"]},
   {t:"match",id:"1c2",pairs:["drank","ate","drove","felt","made"]},
   {t:"match",id:"1c3",pairs:["saw","read","wrote","thought","won"]}
  ]},
  {sub:"1D · Look and choose",d:"Look at the picture. Choose the past form of the verb.",noPrompt:true,items:[
   {t:"mcq",id:"1d1",img:"Begin",q:"",o:["began","begun","beginned"],a:0,compact:true,e:"begin – began."},
   {t:"mcq",id:"1d2",img:"Break",q:"",o:["breaked","broke","brake"],a:1,compact:true,e:"break – broke."},
   {t:"mcq",id:"1d3",img:"Build",q:"",o:["builded","built","build"],a:1,compact:true,e:"build – built."},
   {t:"mcq",id:"1d4",img:"Buy",q:"",o:["bought","buyed","buy"],a:0,compact:true,e:"buy – bought."},
   {t:"mcq",id:"1d5",img:"Draw",q:"",o:["drawed","drew","drawn"],a:1,compact:true,e:"draw – drew."},
   {t:"mcq",id:"1d6",img:"Drink",q:"",o:["drank","drinked","drunk"],a:0,compact:true,e:"drink – drank."},
   {t:"mcq",id:"1d7",img:"Eat",q:"",o:["ate","eated","eat"],a:0,compact:true,e:"eat – ate."},
   {t:"mcq",id:"1d8",img:"Drive",q:"",o:["drived","drove","drave"],a:1,compact:true,e:"drive – drove."}
  ]},
  {sub:"1E · Spelling",d:"Write the past form. Tap 💡 for a hint.",items:[
   {t:"type",id:"1f1",q:"break → b____",ans:["broke"],hint:"đã làm vỡ",e:"break – broke."},
   {t:"type",id:"1f2",q:"build → b____",ans:["built"],hint:"đã xây",e:"build – built."},
   {t:"type",id:"1f3",q:"buy → b______",ans:["bought"],hint:"đã mua",e:"buy – bought."},
   {t:"type",id:"1f4",q:"draw → d___",ans:["drew"],hint:"đã vẽ",e:"draw – drew."},
   {t:"type",id:"1f5",q:"drink → d____",ans:["drank"],hint:"đã uống",e:"drink – drank."},
   {t:"type",id:"1f6",q:"drive → d____",ans:["drove"],hint:"đã lái xe",e:"drive – drove."},
   {t:"type",id:"1f7",q:"write → w____",ans:["wrote"],hint:"đã viết",e:"write – wrote."},
   {t:"type",id:"1f8",q:"think → t______",ans:["thought"],hint:"đã nghĩ",e:"think – thought."},
   {t:"type",id:"1f9",q:"read → r___",ans:["read"],hint:"đã đọc (viết giống V1, đọc là /red/)",e:"read – read. Viết giống nhau nhưng đọc /riːd/ → /red/."},
   {t:"type",id:"1f10",q:"win → w__",ans:["won"],hint:"đã thắng",e:"win – won."}
  ]},
  {sub:"1F · Listen and write",noPrompt:true,d:"Tap 🔊 and write the past form of the verb you hear.",items:[
   {t:"type",id:"1g1",say:"began",q:"",ans:["began"],e:"begin – began."},
   {t:"type",id:"1g2",say:"felt",q:"",ans:["felt"],e:"feel – felt."},
   {t:"type",id:"1g3",say:"made",q:"",ans:["made"],e:"make – made."},
   {t:"type",id:"1g4",say:"saw",q:"",ans:["saw"],e:"see – saw."},
   {t:"type",id:"1g5",say:"ate",q:"",ans:["ate"],e:"eat – ate."},
   {t:"type",id:"1g6",say:"taught",q:"",ans:["taught"],e:"teach – taught."},
   {t:"type",id:"1g7",say:"caught",q:"",ans:["caught"],e:"catch – caught."},
   {t:"type",id:"1g8",say:"brought",q:"",ans:["brought"],e:"bring – brought."}
  ]},
  {sub:"1G · Choose the past form",d:"Choose the correct past form.",items:[
   {t:"mcq",id:"1h1",q:"Last year we ___ to Da Nang by train.",o:["go","went","goed"],a:1,compact:true,e:"go – went."},
   {t:"mcq",id:"1h2",q:"They ___ home at ten o'clock last night.",o:["came","comed","come"],a:0,compact:true,e:"come – came."},
   {t:"mcq",id:"1h3",q:"I ___ my homework before dinner.",o:["doed","did","done"],a:1,compact:true,e:"do – did."},
   {t:"mcq",id:"1h4",q:"She ___ a long email to her boss.",o:["sended","sent","send"],a:1,compact:true,e:"send – sent."},
   {t:"mcq",id:"1h5",q:"He ___ his phone on the bus yesterday.",o:["losed","lost","lose"],a:1,compact:true,e:"lose – lost."},
   {t:"mcq",id:"1h6",q:"We ___ our teacher at the shopping mall.",o:["met","meeted","meet"],a:0,compact:true,e:"meet – met."},
  ]},
  {sub:"1H · More irregular verbs",d:"Write the past form of the verb in brackets.",items:[
   {t:"type",id:"1i1",q:"Yesterday I ____ (get) a text from my sister.",ans:["got"],hint:"get → ?",e:"get – got."},
   {t:"type",id:"1i2",q:"We ____ (have) lunch at a small café.",ans:["had"],hint:"have → ?",e:"have – had."},
   {t:"type",id:"1i3",q:"She ____ (sit) next to me in class.",ans:["sat"],hint:"sit → ?",e:"sit – sat."},
   {t:"type",id:"1i4",q:"I ____ (sleep) for nine hours last night.",ans:["slept"],hint:"sleep → ?",e:"sleep – slept."},
   {t:"type",id:"1i5",q:"He ____ (give) me a nice present.",ans:["gave"],hint:"give → ?",e:"give – gave."},
   {t:"type",id:"1i6",q:"They ____ (swim) in the sea last summer.",ans:["swam"],hint:"swim → ?",e:"swim – swam."},
   {t:"type",id:"1i7",q:"We ____ (fly) to Bangkok two years ago.",ans:["flew"],hint:"fly → ?",e:"fly – flew."},
  ]},
  {sub:"1I · Translation",items:[
   {t:"mcq",id:"1j1",say:"We booked our flights and packed seven heavy suitcases.",q:"“We booked our flights and packed seven heavy suitcases.”",o:["Chúng tôi đã đặt vé máy bay và đóng gói bảy vali nặng.","Chúng tôi đã mua vé tàu và mang theo hai túi nhẹ.","Chúng tôi đã đổi vé máy bay và mở bảy vali nặng."],a:0,e:"booked = đã đặt; packed = đã đóng gói; heavy suitcases = những vali nặng."},
   {t:"mcq",id:"1j2",say:"I didn't eat breakfast this morning, so I was hungry.",q:"“I didn't eat breakfast this morning, so I was hungry.”",o:["Sáng nay tôi không ăn sáng nên tôi bị đói.","Sáng nay tôi ăn nhiều nên tôi no.","Sáng nay tôi nấu bữa sáng nên tôi mệt."],a:0,e:"didn't eat = đã không ăn (didn't + V1); so = nên."},
   {t:"mcq",id:"1j3",say:"Did you see the new movie last night? It was fantastic!",q:"“Did you see the new movie last night? It was fantastic!”",o:["Tối qua bạn có xem bộ phim mới không? Nó tuyệt vời!","Tối qua bạn có mua vé phim không? Nó rất đắt!","Hôm qua bạn có thấy phim cũ không? Nó chán lắm!"],a:0,e:"Did you see…? = Bạn có xem… không?; fantastic = tuyệt vời."},
   {t:"type",id:"1j4",q:"Hôm qua bạn đã làm gì?",ans:alt("What did you do{ yesterday|}","What did you do {last night|yesterday evening|yesterday afternoon|yesterday morning}"),hint:"What did you … ?",e:"What did you do yesterday? (did + V1)"},
   {t:"type",id:"1j5",q:"Bạn đã mua cái này ở đâu?",ans:alt("Where did you buy {this|it|that}"),hint:"Where did you … this?",e:"Where did you buy this?"},
   {t:"type",id:"1j6",q:"Cô ấy không viết email cho anh ấy.",ans:alt("She didn't write an email to him","She did not write an email to him","She didn't write him an email","She did not write him an email","She didn't write {the|any} email to him"),hint:"didn't + write",e:"She didn't write an email to him. (didn't + V1, không dùng wrote)"},
   {t:"type",id:"1j7",q:"Tuần trước chúng tôi đã đi Đà Nẵng bằng tàu hỏa.",ans:alt("We went to Da Nang by train last week","Last week we went to Da Nang by train","We took the train to Da Nang last week","Last week we took the train to Da Nang","We went to Da Nang {by train|on the train} a week ago"),hint:"went to … by train",e:"We went to Da Nang by train last week."},
   {t:"mcq",id:"1j8",say:"I went to a karaoke bar last night, but I didn't sing.",q:"“I went to a karaoke bar last night, but I didn't sing.”",o:["Tối qua tôi đi quán karaoke nhưng tôi không hát.","Tối qua tôi ở nhà xem karaoke và tôi hát rất nhiều.","Tối qua tôi đến quán cà phê nhưng tôi không uống."],a:0,e:"karaoke – Bài 22 (Entertainment); went / didn't sing – Bài 26."},
   {t:"mcq",id:"1j9",say:"She bought a beautiful dress, but it didn't fit her.",q:"“She bought a beautiful dress, but it didn't fit her.”",o:["Cô ấy mua một chiếc váy đẹp nhưng nó không vừa với cô ấy.","Cô ấy bán một chiếc áo đẹp và nó rất rẻ.","Cô ấy mặc một chiếc váy đẹp nên mọi người thích."],a:0,e:"dress, fit – Bài 19 (Clothes and Shopping); bought / didn't fit – Bài 26."},
   {t:"type",id:"1j10",q:"Hôm qua tôi mua bánh mì ở tiệm bánh gần trạm xe buýt.",ans:alt("I bought {some |}bread at the bakery {near|next to|close to} the bus stop {yesterday|}","Yesterday I bought {some |}bread at the bakery {near|next to|close to} the bus stop"),hint:"bought · bakery · bus stop",e:"bakery, bus stop – Bài 24 (Places); bought – Bài 26."},
   {t:"type",id:"1j11",q:"Hôm qua anh ấy quá lười để chơi cầu lông.",ans:alt("He was too lazy to play badminton {yesterday|}","Yesterday he was too lazy to play badminton"),hint:"too lazy to …",e:"lazy – Bài 16; badminton – Bài 21; was – Bài 25."},
   {t:"type",id:"1j12",q:"Tuần trước chúng tôi dọn phòng khách và đổ rác.",ans:alt("We cleaned the living room and took out the {rubbish|trash|garbage} {last week|}","Last week we cleaned the living room and took out the {rubbish|trash|garbage}"),hint:"cleaned · took out",e:"take out the rubbish – Bài 18; living room – Bài 23; cleaned / took – Bài 26."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures: Past Simple",tvi:"Ngữ pháp: Quá khứ đơn với động từ thường",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"(+) S + V2 / V-ed + O",vi:"khẳng định: hành động đã xảy ra và kết thúc",ex:"We booked our flights. / I went to Da Nang."},
   {en:"(–) S + did not (didn't) + V1 + O",vi:"phủ định: sau didn't dùng V1",ex:"I didn't book a ticket. / She didn't go."},
   {en:"(?) Did + S + V1 + O?",vi:"câu hỏi Yes / No",ex:"Did you arrive on time? – Yes, I did. / No, I didn't."},
   {en:"(?) Wh- / How + did + S + V1 + O?",vi:"câu hỏi Wh-",ex:"What did you do last night? – I watched a movie."},
   {en:"Regular: V + -ed (walk → walked)\nIrregular: học thuộc (eat → ate)",vi:"động từ có quy tắc / bất quy tắc",ex:"I visited Hoi An. I went to Da Nang."},
   {en:"yesterday · last week · two days ago · in 2020",vi:"dấu hiệu của quá khứ đơn",ex:"She moved to London two years ago."}
  ]},
  {sub:"2A · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2a1",q:"I ___ a return ticket yesterday.",o:["book","booked","booking"],a:1,compact:true,e:"booked = V-ed (quá khứ)."},
   {t:"mcq",id:"2a2",q:"We ___ in a hotel for two days.",o:["stay","stayed","staying"],a:1,compact:true,e:"stayed."},
   {t:"mcq",id:"2a3",q:"I didn't ___ breakfast this morning.",o:["eat","ate","eaten"],a:0,compact:true,e:"didn't + V1: didn't eat."},
   {t:"mcq",id:"2a4",q:"She didn't ___ to school yesterday.",o:["went","go","goes"],a:1,compact:true,e:"didn't + V1: didn't go."},
   {t:"mcq",id:"2a5",q:"___ you arrive home on time?",o:["Do","Did","Were"],a:1,compact:true,e:"Did you arrive…?"},
   {t:"mcq",id:"2a6",q:"Did they ___ the film last night?",o:["saw","see","seen"],a:1,compact:true,e:"Did + S + V1: Did they see…?"},
   {t:"mcq",id:"2a7",q:"A: Did you call her? B: No, I ___.",o:["don't","didn't","wasn't"],a:1,compact:true,e:"No, I didn't."},
   {t:"mcq",id:"2a8",q:"What ___ you do last night?",o:["do","did","were"],a:1,compact:true,e:"What did you do…?"},
  ]},
  {sub:"2B · Put the verbs in brackets into the correct form",d:"Write the correct form. In two-gap sentences, write BOTH words (e.g. “Did you go”).",items:[
   {t:"type",id:"2b1",q:"My sister ____ (watch) a movie last night.",ans:["watched"],hint:"V-ed",e:"watched."},
   {t:"type",id:"2b2",q:"____ ____ (you / go) to the supermarket yesterday?",ans:["did you go"],hint:"Did + you + V1",e:"Did you go to the supermarket yesterday?"},
   {t:"type",id:"2b3",q:"We ____ (not / visit) our grandparents last weekend.",ans:alt("didn't visit","did not visit"),hint:"didn't + V1",e:"We didn't visit our grandparents last weekend."},
   {t:"type",id:"2b4",q:"Tom ____ (buy) a new schoolbag two days ago.",ans:["bought"],hint:"bất quy tắc",e:"buy – bought."},
   {t:"type",id:"2b5",q:"They ____ (attend) an event after school yesterday.",ans:["attended"],hint:"V-ed",e:"attended."},
   {t:"type",id:"2b6",q:"____ ____ (she / see) her best friend last Sunday?",ans:["did she see"],hint:"Did + she + V1",e:"Did she see her best friend last Sunday?"},
   {t:"type",id:"2b7",q:"My father ____ (work) in the garden yesterday morning.",ans:["worked"],hint:"V-ed",e:"worked."},
   {t:"type",id:"2b8",q:"I ____ (not / eat) breakfast this morning.",ans:alt("didn't eat","did not eat"),hint:"didn't + V1",e:"I didn't eat breakfast this morning."},
   {t:"type",id:"2b9",q:"He ____ (study) English last night.",ans:["studied"],hint:"study → studi + ed",e:"study – studied (y → ied)."},
   {t:"type",id:"2b10",q:"We ____ (take) many photos on our holiday last summer.",ans:["took"],hint:"bất quy tắc",e:"take – took."},
   {t:"type",id:"2b11",q:"Where ____ ____ (you / go) last weekend?",ans:["did you go"],hint:"did + you + V1",e:"Where did you go last weekend?"},
   {t:"type",id:"2b12",q:"What ____ ____ (she / buy) at the supermarket yesterday?",ans:["did she buy"],hint:"did + she + V1",e:"What did she buy at the supermarket yesterday?"},
   {t:"type",id:"2b13",q:"How often ____ ____ (they / visit) their parents?",ans:["did they visit"],hint:"did + they + V1",e:"How often did they visit their parents?"},
   {t:"type",id:"2b14",q:"Why ____ ____ (he / leave) the party early last night?",ans:["did he leave"],hint:"did + he + V1",e:"Why did he leave the party early last night?"}
  ]},
  {sub:"2C · Ask the question",d:"Read B's answer. Write A's question. Tap 💡 for a hint.",items:[
   {t:"type",id:"2d1",q:"A: ______________?\nB: I ate fish and rice for dinner.",qvi:"Hỏi: tối qua bạn đã ăn gì?",ans:alt("What did you eat{ for dinner| last night|}"),hint:"What did you … ?",e:"What did you eat for dinner?"},
   {t:"type",id:"2d2",q:"A: ______________?\nB: I went to Hội An last summer.",qvi:"Hỏi: bạn đã đi đâu?",ans:alt("Where did you go{ last summer|}"),hint:"Where did you … ?",e:"Where did you go?"},
   {t:"type",id:"2d3",q:"A: ______________?\nB: Yes, I did. I saw Tom yesterday.",qvi:"Hỏi (Yes/No): bạn có gặp Tom hôm qua không?",ans:alt("Did you see Tom{ yesterday|}"),hint:"Did you … Tom?",e:"Did you see Tom yesterday?"},
   {t:"type",id:"2d4",q:"A: ______________?\nB: I bought it two days ago.",qvi:"Hỏi: bạn mua cái điện thoại khi nào?",ans:alt("When did you buy {it|your phone|the phone|this phone|that phone}"),hint:"When did you … ?",e:"When did you buy it?"},
   {t:"type",id:"2d5",q:"A: ______________?\nB: I left the party early because I was tired.",qvi:"Hỏi: tại sao bạn rời bữa tiệc sớm?",ans:alt("Why did you leave{ the party|} early","Why did you leave the party"),hint:"Why did you … ?",e:"Why did you leave the party early?"},
   {t:"type",id:"2d6",q:"A: ______________?\nB: I got to work by bus.",qvi:"Hỏi: bạn đến chỗ làm bằng gì?",ans:alt("How did you get to work{ this morning| today|}"),hint:"How did you … ?",e:"How did you get to work?"},
   {t:"type",id:"2d7",q:"A: ______________?\nB: I woke up at six o'clock.",qvi:"Hỏi: bạn thức dậy lúc mấy giờ?",ans:alt("What time did you {wake up|get up}{ this morning| today| yesterday|}"),hint:"What time did you … ?",e:"What time did you wake up?"},
   {t:"type",id:"2d8",q:"A: ______________?\nB: No, she didn't. She bought the blue one.",qvi:"Hỏi (Yes/No): cô ấy có mua cái váy đỏ không?",ans:alt("Did she buy the red {dress|one|bag|shirt|jacket}"),hint:"Did she … the red dress?",e:"Did she buy the red dress?"}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Movie, Restaurant, Party",tvi:"Nghe: Phim, nhà hàng, bữa tiệc",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · What is it about?",d:"Listen to three conversations. Are the conversations about a movie (F), a party (P) or a restaurant meal (R)? Choose the answer.",audioTitle:"🎧 Listen:",audio:AUD_ALL,items:[
   {t:"mcq",id:"3a1",q:"Conversation 1",o:["a movie (F)","a party (P)","a restaurant meal (R)"],a:0,e:"Hội thoại 1: “This movie. It's terrible.” → a movie (F)."},
   {t:"mcq",id:"3a2",q:"Conversation 2",o:["a movie (F)","a party (P)","a restaurant meal (R)"],a:2,e:"Hội thoại 2: steak, chicken, ice cream → a restaurant meal (R)."},
   {t:"mcq",id:"3a3",q:"Conversation 3",o:["a movie (F)","a party (P)","a restaurant meal (R)"],a:1,e:"Hội thoại 3: Warren's party, Adam's party → a party (P)."}
  ]},
  {sub:"3B · Match the phrases",d:"Listen again. Match phrases 1–6 with a)–f).",audioTitle:"🎧 Listen:",audio:AUD_ALL,items:[
   {t:"match",id:"3b",left:["1  “It's fantastic.”","2  “It was very good.”","3  “It's terrible.”","4  “It was boring.”","5  “It wasn't very good.”","6  “Delicious.”"],pairs:["d) ice cream","f) Adam's party","e) movie","c) Warren's party","b) chicken","a) steak"]}
  ]},
  {sub:"3C · Conversation 1: fill in the gaps",d:"Listen to Conversation 1. Write ONE word in each gap.",audioTitle:"🎧 Listen:",audio:AUD_1,noPrompt:true,items:[
   {t:"type",id:"3c1",q:"A: Hey, Emma, let's ____!",ans:["go"],hint:"đi thôi",e:"Hey, Emma, let's go!"},
   {t:"type",id:"3c2",q:"A: This movie. It's ____.",ans:["terrible"],hint:"tệ hại",e:"This movie. It's terrible."},
   {t:"type",id:"3c3",q:"B: Really? I think it's all ____.",ans:["right"],hint:"all … = cũng được",e:"I think it's all right."},
   {t:"type",id:"3c4",q:"B: No, I want to ____.",ans:["stay"],hint:"ở lại",e:"No, I want to stay."},
   {t:"type",id:"3c5",q:"B: Have some ____.",ans:["popcorn"],hint:"bắp rang bơ",e:"Have some popcorn."}
  ]},
 ]},

 {id:"p4",c:"peach",n:"4",t:"Speaking: Ask and Answer about the Past",tvi:"Nói: Hỏi và trả lời về quá khứ",tag:"Nói",short:"Speaking",blocks:[
  {sub:"4A · Answer the questions",d:"Answer each question out loud with a full sentence. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4a1",say:"What did you do yesterday?",q:"What did you do yesterday?",model:["I worked in the morning. In the evening, I cooked dinner and watched TV."]},
   {t:"speak",id:"4a2",say:"What did you eat for breakfast this morning?",q:"What did you eat for breakfast this morning?",model:["I ate bread and eggs.","I didn't eat breakfast. I only drank coffee."]},
   {t:"speak",id:"4a3",say:"Where did you go last weekend?",q:"Where did you go last weekend?",model:["I went to the park with my family.","I didn't go anywhere. I stayed at home."]},
   {t:"speak",id:"4a4",say:"Did you watch a movie last night?",q:"Did you watch a movie last night?",model:["Yes, I did. I watched a comedy.","No, I didn't. I read a book."]},
   {t:"speak",id:"4a5",say:"What time did you get up today?",q:"What time did you get up today?",model:["I got up at six thirty."]},
   {t:"speak",id:"4a6",say:"Did you buy anything last week?",q:"Did you buy anything last week?",model:["Yes, I did. I bought a new jacket.","No, I didn't buy anything."]},
   {t:"speak",id:"4a7",say:"How did you come to class today?",q:"How did you come to class today?",model:["I came by motorbike.","I took a bus and walked for five minutes."]},
   {t:"speak",id:"4a8",say:"What did you drink this morning?",q:"What did you drink this morning?",model:["I drank a cup of coffee."]}
  ]},
  {sub:"4B · Ask your partner",d:"Ask your partner a question with the words given. Say the whole question out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4b1",q:"Ask: what / eat / for lunch",qvi:"Hỏi bạn: trưa nay bạn đã ăn gì?",model:["What did you eat for lunch?"]},
   {t:"speak",id:"4b2",q:"Ask: where / go / last holiday",qvi:"Hỏi bạn: kỳ nghỉ trước bạn đã đi đâu?",model:["Where did you go on your last holiday?"]},
   {t:"speak",id:"4b3",q:"Ask: what time / get home / last night",qvi:"Hỏi bạn: tối qua bạn về nhà lúc mấy giờ?",model:["What time did you get home last night?"]},
   {t:"speak",id:"4b4",q:"Ask: Did / see / a movie / last weekend",qvi:"Hỏi bạn (Yes/No): cuối tuần trước bạn có xem phim không?",model:["Did you see a movie last weekend?","Did you watch a movie last weekend?"]},
   {t:"speak",id:"4b5",q:"Ask: when / buy / your phone",qvi:"Hỏi bạn: bạn đã mua điện thoại khi nào?",model:["When did you buy your phone?"]},
   {t:"speak",id:"4b6",q:"Ask: who / meet / yesterday",qvi:"Hỏi bạn: hôm qua bạn đã gặp ai?",model:["Who did you meet yesterday?"]},
   {t:"speak",id:"4b7",q:"Ask: how / come / here today",qvi:"Hỏi bạn: hôm nay bạn đến đây bằng cách nào?",model:["How did you come here today?","How did you get here today?"]},
   {t:"speak",id:"4b8",q:"Ask: Did / sleep well / last night",qvi:"Hỏi bạn (Yes/No): tối qua bạn có ngủ ngon không?",model:["Did you sleep well last night?"]},
   {t:"speak",id:"4b9",q:"Ask: why / not come / to class yesterday",qvi:"Hỏi bạn: tại sao hôm qua bạn không đến lớp?",model:["Why didn't you come to class yesterday?"]},
   {t:"speak",id:"4b10",q:"Ask: what / do / after work yesterday",qvi:"Hỏi bạn: hôm qua sau giờ làm bạn đã làm gì?",model:["What did you do after work yesterday?"]}
  ]},
  {sub:"4C · Role play: answer, then ask back",d:"Answer your partner, then ask a question back. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4c1",who:"Friend",line:"Hi! How was your weekend?",linevi:"Chào! Cuối tuần của bạn thế nào?",say:"Hi! How was your weekend?",q:"Answer, then ask: What did you do?",qvi:"Trả lời, rồi hỏi lại: bạn đã làm gì?",model:["It was great! I went to the beach. What did you do?"]},
   {t:"speak",id:"4c2",who:"Colleague",line:"I went to Da Nang last month.",linevi:"Tháng trước tôi đã đi Đà Nẵng.",say:"I went to Da Nang last month.",q:"Ask him two questions: where he stayed and what he ate.",qvi:"Hỏi anh ấy hai câu: anh ấy ở đâu và đã ăn gì.",model:["Really? Where did you stay? What did you eat there?"]},
   {t:"speak",id:"4c3",who:"Waiter",line:"How was your steak?",linevi:"Món bò bít tết của bạn thế nào?",say:"How was your steak?",q:"Answer politely. Then ask for the ice cream.",qvi:"Trả lời lịch sự. Rồi xin gọi món kem.",model:["It was delicious, thank you. Can I have the ice cream, please?"]},
   {t:"speak",id:"4c4",who:"Friend",line:"I lost my phone yesterday!",linevi:"Hôm qua tôi làm mất điện thoại!",say:"I lost my phone yesterday!",q:"Show sympathy. Ask where he lost it and if he found it.",qvi:"Chia sẻ, rồi hỏi anh ấy mất ở đâu và có tìm thấy không.",model:["Oh no! Where did you lose it? Did you find it?"]},
   {t:"speak",id:"4c5",who:"Teacher",line:"Why were you late for class yesterday?",linevi:"Tại sao hôm qua em đến muộn?",say:"Why were you late for class yesterday?",q:"Give a reason. Say what happened.",qvi:"Nói lý do và chuyện đã xảy ra.",model:["I'm sorry. I missed the bus, so I took a taxi."]},
   {t:"speak",id:"4c6",who:"Neighbor",line:"We had a party last Saturday.",linevi:"Thứ Bảy tuần trước nhà tôi có tổ chức tiệc.",say:"We had a party last Saturday.",q:"Ask about the party: how it was, who came, what you ate.",qvi:"Hỏi về bữa tiệc: thế nào, ai đến, ăn gì.",model:["Oh, nice! How was it? Who came? What did you eat?"]}
  ]},
  {sub:"4D · What did they do?",d:"Look at the picture. Say 2 sentences about what happened. Use the past tense. Record yourself.",items:[
   {t:"speak",id:"4d1",img:"Drink",q:"What did the boy do?",qvi:"Cậu bé đã làm gì?",model:["He drank some water. He was thirsty."]},
   {t:"speak",id:"4d2",img:"Eat",q:"What did the girl do?",qvi:"Cô bé đã làm gì?",model:["She ate a burger. She was very hungry."]},
   {t:"speak",id:"4d3",img:"Draw",q:"What did the girl do?",qvi:"Cô bé đã làm gì?",model:["She drew a picture. She used green and blue pencils."]},
   {t:"speak",id:"4d4",img:"Drive",q:"What did the woman do?",qvi:"Người phụ nữ đã làm gì?",model:["She drove a car to work. She wore sunglasses."]},
   {t:"speak",id:"4d5",img:"Win",q:"What did the team do?",qvi:"Đội đã làm gì?",model:["They won the cup. They felt very happy."]},
   {t:"speak",id:"4d6",img:"Break",q:"What happened to the plate?",qvi:"Điều gì đã xảy ra với cái đĩa?",model:["It broke. I dropped it on the floor."]}
  ]},
  {sub:"4E · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"4e1",q:"Hôm qua tôi không đi làm vì tôi bị ốm.",model:["I didn't go to work yesterday because I was sick."]},
   {t:"speak",id:"4e2",q:"Tuần trước chúng tôi đã xây một cái nhà nhỏ.",model:["Last week we built a small house.","We built a small house last week."]},
   {t:"speak",id:"4e3",q:"Bạn đã mua cái váy này ở đâu?",model:["Where did you buy this dress?"]},
   {t:"speak",id:"4e4",q:"Cô ấy viết một lá thư cho mẹ hai ngày trước.",model:["She wrote a letter to her mother two days ago."]},
   {t:"speak",id:"4e5",q:"Bạn có thích bộ phim đó không?",model:["Did you like that movie?","Did you like that film?"]},
   {t:"speak",id:"4e6",q:"Tối qua tôi ngủ rất ngon.",model:["I slept very well last night."]}
  ]}
 ]},

 {id:"p5",c:"mint",n:"5",t:"Reading: We followed our dream",tvi:"Đọc hiểu: Chúng tôi theo đuổi giấc mơ",tag:"Đọc",short:"Reading",blocks:[
  {sub:"5A · Read the story",d:"Read the text out loud. Then translate it into Vietnamese in your notebook.",images:[{src:"We_followed_our_dream.jpg",alt:"We followed our dream"}]},
  {sub:"5B · Read aloud",d:"Read the text aloud. Record yourself, then tap “See examples” and compare.",items:[
   {t:"speak",id:"5b1",q:"Read the whole text aloud.",qvi:"Đọc to cả bài.",model:[READING_TEXT]}
  ]},
  {sub:"5C · Answer the questions",d:"Read the text again and choose the correct answer.",items:[
   {t:"mcq",id:"5c1",q:"Dominic and his wife wanted to live ___.",o:["in another country","in another place in their country"],a:0,e:"“always wanted to live abroad” – abroad = ở nước ngoài."},
   {t:"mcq",id:"5c2",q:"Duke University offered ___ a job in the USA.",o:["Dominic","Miriam"],a:1,compact:true,e:"“asked Miriam to go and work there for a year.”"},
   {t:"mcq",id:"5c3",q:"In the beginning, they ___ sure if they wanted to go.",o:["were","weren't"],a:1,compact:true,e:"“At first, we weren't sure what to do.”"},
   {t:"mcq",id:"5c4",q:"What is Miriam's job?",o:["a designer","a doctor","a teacher"],a:1,compact:true,e:"“she's a doctor and I'm a designer.”"},
   {t:"mcq",id:"5c5",q:"How many children do they have?",o:["one","two","three"],a:1,compact:true,e:"“two small children, Sacha and Elena.”"},
   {t:"mcq",id:"5c6",q:"Where is Duke University?",o:["in London","in Durham, North Carolina","in New York"],a:1,e:"“Duke, in Durham, North Carolina.”"},
   {t:"mcq",id:"5c7",q:"How long was the job?",o:["a month","a year","five years"],a:1,compact:true,e:"“for a year.”"},
   {t:"mcq",id:"5c8",q:"They both work in the UK.",o:["True","False"],a:0,compact:true,e:"Đúng: “Miriam and I both work in the UK.”"},
   {t:"mcq",id:"5c9",q:"In the end, they decided not to go.",o:["True","False"],a:1,compact:true,e:"Sai: “But finally, we decided to go!”"},
   {t:"mcq",id:"5c10",q:"“abroad” means…",o:["in another country","at home","near the school"],a:0,e:"abroad = ở nước ngoài."}
  ]},
  {sub:"5D · Match the sentences to the photos",d:"Look at each photo and choose the sentence. Then listen and check.",audioTitle:"🎧 Listen and check:",audio:AUD_JOURNEY,items:[
   {t:"mcq",id:"5e1",img:"Rent_house",q:"Photo A",o:["We rented a house near the university.","We booked our flights.","We packed seven heavy suitcases."],a:0,e:"rent – rented."},
   {t:"mcq",id:"5e2",img:"Book_flights",q:"Photo B",o:["We invited our friends to our local pub.","We booked our flights.","We arrived in North Carolina."],a:1,e:"book – booked."},
   {t:"mcq",id:"5e3",img:"Invite_friends",q:"Photo C",o:["We rented a house.","We packed seven suitcases.","We invited our friends to our local pub to say goodbye."],a:2,e:"invite – invited."},
   {t:"mcq",id:"5e4",img:"Pack_suitcases",q:"Photo D",o:["We packed seven heavy suitcases.","We booked our flights.","We rented a house."],a:0,e:"pack – packed."},
   {t:"mcq",id:"5e5",img:"Children_books",q:"Photo E",o:["We arrived in North Carolina.","Sacha played with Lego and Elena looked at books.","We invited our friends."],a:1,e:"The children didn't want to sleep on the plane. Sacha played with Lego and Elena looked at books."},
   {t:"mcq",id:"5e6",img:"Arrive_plane",q:"Photo F",o:["When we arrived in North Carolina, we were very tired.","We packed seven suitcases.","We rented a house."],a:0,e:"arrive – arrived."}
  ]},
  {sub:"5E · Complete the chart",d:"Complete the sentences with the past form of the verbs. Tap 💡 for a hint.",items:[
   {t:"type",id:"5f1",q:"We ____ our flights. (book)",ans:["booked"],hint:"book + ed",e:"book – booked."},
   {t:"type",id:"5f2",q:"We ____ in North Carolina. (arrive)",ans:["arrived"],hint:"arrive + d",e:"arrive – arrived."},
   {t:"type",id:"5f3",q:"They ____ want to. (not)",ans:alt("didn't","did not"),hint:"did + not",e:"They didn't want to. (didn't + V1)"},
   {t:"type",id:"5f4",q:"We ____ a house near the university. (rent)",ans:["rented"],hint:"rent + ed",e:"rent – rented."},
   {t:"type",id:"5f5",q:"We ____ our friends to our local pub. (invite)",ans:["invited"],hint:"invite + d",e:"invite – invited."},
   {t:"type",id:"5f6",q:"We ____ seven heavy suitcases. (pack)",ans:["packed"],hint:"pack + ed",e:"pack – packed."}
  ]}
 ]},

 {id:"p6",c:"lav",n:"6",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"6a",w:["the movie","Did you","last night?","see"],ans:"Did you see the movie last night?",e:"Did + S + V1…? (see, không phải saw)"},
   {t:"order",id:"6b",w:["buy","a new phone.","She","didn't"],ans:"She didn't buy a new phone.",e:"didn't + V1."},
   {t:"order",id:"6c",w:["to Da Lat","two days ago.","We drove"],ans:"We drove to Da Lat two days ago.",e:"drive – drove."},
   {t:"order",id:"6d",w:["did you eat","for breakfast?","What"],ans:"What did you eat for breakfast?",e:"What + did + you + V1…?"},
   {t:"order",id:"6e",w:["to his boss.","He wrote","a long email"],ans:"He wrote a long email to his boss.",e:"write – wrote."},
   {t:"order",id:"6f",w:["go to","They didn't","school yesterday."],ans:"They didn't go to school yesterday.",e:"didn't + go."},
   {t:"order",id:"6g",w:["you meet","your wife?","Where did"],ans:"Where did you meet your wife?",e:"Where did you meet…?"},
   {t:"order",id:"6h",w:["my keys","last week.","I lost"],ans:"I lost my keys last week.",e:"lose – lost."}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"A weekend in Da Lat",d:"Tom and Lan are talking about last weekend. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"7a",q:"Tom: Hi, Lan! What ____ you do last weekend?",ans:["did"],hint:"trợ động từ quá khứ",e:"What did you do last weekend?"},
   {t:"type",id:"7b",q:"Lan: I ____ to Da Lat with my family.",ans:["went"],hint:"go → ?",e:"I went to Da Lat with my family."},
   {t:"type",id:"7c",q:"Tom: Wow! ____ you have a good time?",ans:["Did"],hint:"có … không? (quá khứ)",e:"Did you have a good time?"},
   {t:"type",id:"7d",q:"Lan: Yes, we ____. It was fantastic!",ans:["did"],hint:"Yes, we …",e:"Yes, we did."},
   {t:"type",id:"7e",q:"Lan: We ____ a lot of photos.",ans:["took"],hint:"take → ?",e:"We took a lot of photos."},
   {t:"type",id:"7f",q:"Tom: What did you ____ there?",ans:["eat"],hint:"ăn (sau did dùng V1)",e:"What did you eat there?"},
   {t:"type",id:"7g",q:"Lan: We ____ hot pot. It was delicious!",ans:["ate"],hint:"eat → ?",e:"We ate hot pot."},
   {t:"type",id:"7h",q:"Tom: ____ you buy anything?",ans:["Did"],hint:"có … không? (quá khứ)",e:"Did you buy anything?"},
   {t:"type",id:"7i",q:"Lan: No, I ____. I didn't have much money.",ans:alt("didn't","did not"),hint:"không (quá khứ)",e:"No, I didn't."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"8A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"8B · British vs American English",d:"Both are correct. Remember: film = movie, rubbish = trash.",table:{head:["British English","American English","Nghĩa"],rows:UKUS}},
  {sub:"8C · Listen for numbers and years",d:"Tap 🔊 and write the number or year you hear (use digits, e.g. 1995).",noPrompt:true,items:[
   {t:"type",id:"8c1",say:"I was born in nineteen ninety-five.",q:"",ans:["1995","nineteen ninety-five"],e:"nineteen ninety-five = 1995."},
   {t:"type",id:"8c2",say:"The company started in two thousand and eight.",q:"",ans:["2008","two thousand and eight"],e:"two thousand and eight = 2008."},
   {t:"type",id:"8c3",say:"I bought this phone twenty days ago.",q:"",ans:["20","twenty"],e:"twenty = 20."},
   {t:"type",id:"8c4",say:"We stayed in Da Nang for fifteen nights.",q:"",ans:["15","fifteen"],e:"fifteen = 15 (15 ≠ 50: fifteen /fɪfˈtiːn/, fifty /ˈfɪfti/)."},
   {t:"type",id:"8c5",say:"I got home at half past eleven.",q:"",ans:["11.30","11:30","1130","eleven thirty","half past eleven"],e:"half past eleven = 11:30."}
  ]},
  {sub:"8D · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"8d1",q:"You want to ask a friend what he did last night.",qvi:"Bạn muốn hỏi bạn mình tối qua đã làm gì.",o:["What did you do last night?","What you did last night?","What did you did last night?"],a:0,e:"What did you do…? (did + V1)"},
   {t:"mcq",id:"8d2",q:"Your friend says: “I lost my wallet.” You want to show sympathy.",qvi:"Bạn của bạn nói đã làm mất ví. Bạn muốn chia sẻ.",o:["Oh no! Did you find it?","That's wonderful!","Yes, I did."],a:0,e:"Oh no! Did you find it? = Ôi không! Bạn tìm thấy chưa?"},
   {t:"mcq",id:"8d3",q:"Someone asks: “How was your steak?” It was very good.",qvi:"Có người hỏi món bít tết thế nào. Nó rất ngon.",o:["Delicious, thank you!","I did, thank you.","Yes, it is steak."],a:0,e:"Delicious! = Ngon tuyệt!"},
   {t:"mcq",id:"8d4",q:"You didn't like the movie. A friend asks: “Did you enjoy it?”",qvi:"Bạn không thích bộ phim. Bạn của bạn hỏi bạn có thích không.",o:["No, I didn't. It was boring.","No, I wasn't. It didn't boring.","Yes, I didn't. It was boring."],a:0,e:"No, I didn't. It was boring."},
   {t:"mcq",id:"8d5",q:"You want to ask where a friend bought her bag.",qvi:"Bạn muốn hỏi bạn mình đã mua cái túi ở đâu.",o:["Where did you buy your bag?","Where you bought your bag?","Where did you bought your bag?"],a:0,e:"Where did you buy…? (buy, không phải bought)"}
  ]}
 ]},

 {id:"p9",c:"lemon",n:"9",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"9A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"9a1",s:"I goed to the market yesterday.",bad:1,fix:"I went to the market yesterday.",e:"go – went (không có “goed”)."},
   {t:"err",id:"9a2",s:"Did you went to school yesterday?",bad:2,fix:"Did you go to school yesterday?",e:"Did + S + V1: go."},
   {t:"err",id:"9a3",s:"She didn't bought a new phone.",bad:2,fix:"She didn't buy a new phone.",e:"didn't + V1: buy."},
   {t:"err",id:"9a4",s:"We eated pizza last night.",bad:1,fix:"We ate pizza last night.",e:"eat – ate."},
   {t:"err",id:"9a5",s:"He maked a cake for me.",bad:1,fix:"He made a cake for me.",e:"make – made."},
   {t:"err",id:"9a6",s:"They didn't came to the party.",bad:2,fix:"They didn't come to the party.",e:"didn't + V1: come."},
   {t:"err",id:"9a7",s:"What did you bought yesterday?",bad:3,fix:"What did you buy yesterday?",e:"did you + V1: buy."},
   {t:"err",id:"9a8",s:"I see my teacher yesterday.",bad:1,fix:"I saw my teacher yesterday.",e:"yesterday → quá khứ: saw."},
   {t:"err",id:"9a9",s:"I met him two days after.",bad:5,fix:"I met him two days ago.",e:"two days ago = cách đây hai ngày."}
  ]},
  {sub:"9B · Natural responses",d:"Choose the most natural and polite answer.",items:[
   {t:"mcq",id:"9c1",who:"Friend",line:"I lost my phone yesterday.",q:"",o:["Oh no! Did you find it?","That's wonderful!","I did my phone."],a:0,e:"Oh no! + hỏi thêm."},
   {t:"mcq",id:"9c2",who:"Colleague",line:"Did you enjoy the party?",q:"",o:["Yes, I did. It was fantastic!","Yes, I was. It did fantastic.","No, I didn't. It were good."],a:0,e:"Did you…? → Yes, I did."},
   {t:"mcq",id:"9c3",who:"Friend",line:"I won a prize last week!",q:"",o:["Wow, congratulations! What did you win?","I'm sorry to hear that!","Where did you won?"],a:0,e:"Congratulations! = Chúc mừng! What did you win? (win – V1 sau did)"},
   {t:"mcq",id:"9c4",who:"Waiter",line:"How was your meal?",q:"",o:["It was very good, thank you.","I ate very good, thank you.","Yes, I did, thank you."],a:0,e:"How was…? → It was + tính từ."}
  ]},
  {sub:"9C · Say it in English: ask the question",d:"Write the question in English. Tap 💡 for a hint.",items:[
   {t:"type",id:"9d1",q:"Hôm qua bạn đã ăn gì vào bữa trưa?",ans:alt("What did you {eat|have} for lunch yesterday","What did you {eat|have} yesterday for lunch","Yesterday what did you {eat|have} for lunch"),hint:"What did you eat …?",e:"What did you eat for lunch yesterday?"},
   {t:"type",id:"9d2",q:"Bạn đã đi đâu vào cuối tuần trước?",ans:alt("Where did you go {last weekend|at the weekend|on the weekend|last week}"),hint:"Where did you … ?",e:"Where did you go last weekend?"},
   {t:"type",id:"9d3",q:"Tối qua bạn có xem phim không?",ans:alt("Did you {watch|see} {a|the} {movie|film} last night","Did you {watch|see} {a|the} {movie|film}"),hint:"Did you … ?",e:"Did you watch a movie last night?"},
   {t:"type",id:"9d4",q:"Bạn đã mua cái áo này khi nào?",ans:alt("When did you buy this {shirt|jacket|T-shirt|sweater|top|dress|blouse}"),hint:"When did you … this shirt?",e:"When did you buy this shirt?"},
   {t:"type",id:"9d5",q:"Tại sao hôm qua bạn không đi làm?",ans:alt("Why didn't you go to work yesterday","Why did you not go to work yesterday","Why didn't you come to work yesterday"),hint:"Why didn't you … ?",e:"Why didn't you go to work yesterday?"},
   {t:"type",id:"9d6",q:"Bạn đã gặp cô ấy ở đâu?",ans:alt("Where did you meet her"),hint:"Where did you … ?",e:"Where did you meet her?"},
   {t:"type",id:"9d7",q:"Hôm qua bạn thức dậy lúc mấy giờ?",ans:alt("What time did you {get up|wake up}{ yesterday|}","What time did you {get up|wake up} yesterday morning"),hint:"What time did you … ?",e:"What time did you wake up yesterday?"},
   {t:"type",id:"9d8",q:"Bạn đã nói gì với anh ấy?",ans:alt("What did you say to him"),hint:"What did you … ?",e:"What did you say to him?"}
  ]},
  {sub:"9D · Writing",d:"Write 50–80 words: Describe your last weekend. Where did you go? What did you do? What did you eat? How was it? Use at least FIVE past verbs, and TWO of them irregular. Your teacher will mark this part.",items:[
   {t:"free",id:"9e",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Where you went · Bạn đã đi đâu","What you did and ate · Bạn đã làm và ăn gì","At least 5 past verbs (2 irregular) · Ít nhất 5 động từ quá khứ (2 bất quy tắc)","How it was · Cuối tuần thế nào"],model:"Last weekend, I went to Da Lat with my family. We left Ho Chi Minh City on Saturday morning and drove for six hours. In the afternoon, we visited a flower garden and took a lot of photos. In the evening, we ate hot pot and drank hot tea because it was cold. I didn't sleep much, but I felt very happy. It was a fantastic weekend!"}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["26"] = { id:"26", title:"Lesson 26: Past events 2", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|begin. began.": "lessons/26/tts/171dcf0caced.m.mp3",
"0|the class began at eight o'clock.": "lessons/26/tts/a84e0632cb1e.m.mp3",
"0|break. broke.": "lessons/26/tts/2b510270457b.m.mp3",
"0|i broke a plate yesterday.": "lessons/26/tts/f54e0bd5fd12.m.mp3",
"0|build. built.": "lessons/26/tts/a5d9e798771d.m.mp3",
"0|they built a house last year.": "lessons/26/tts/3bab70b9597b.m.mp3",
"0|buy. bought.": "lessons/26/tts/da2fcce91b51.m.mp3",
"0|she bought a new bag last week.": "lessons/26/tts/013f784bfd09.m.mp3",
"0|draw. drew.": "lessons/26/tts/7062d6251e13.m.mp3",
"0|my daughter drew a lion yesterday.": "lessons/26/tts/5dc28ed7be94.m.mp3",
"0|drink. drank.": "lessons/26/tts/978a6271fe01.m.mp3",
"0|he drank a bottle of water after the game.": "lessons/26/tts/0a740a86c773.m.mp3",
"0|eat. ate.": "lessons/26/tts/57d26bb2b240.m.mp3",
"0|she ate a burger for lunch.": "lessons/26/tts/5dfd25b741bd.m.mp3",
"0|drive. drove.": "lessons/26/tts/012419415ff1.m.mp3",
"0|my mom drove to work this morning.": "lessons/26/tts/2e7493737d29.m.mp3",
"0|feel. felt.": "lessons/26/tts/60b6074ad6eb.m.mp3",
"0|i felt tired after the trip.": "lessons/26/tts/1df5f9f210f3.m.mp3",
"0|make. made.": "lessons/26/tts/337e1c412af5.m.mp3",
"0|we made a cake for her birthday.": "lessons/26/tts/1dd8ef476924.m.mp3",
"0|see. saw.": "lessons/26/tts/d1d8c08b2077.m.mp3",
"0|he saw a bird through the binoculars.": "lessons/26/tts/18a46adb53a5.m.mp3",
"0|read. read.": "lessons/26/tts/653fc735c42c.m.mp3",
"0|we read a story in class yesterday.": "lessons/26/tts/cc7f33ea8d21.m.mp3",
"0|write. wrote.": "lessons/26/tts/a4944db87a0a.m.mp3",
"0|i wrote a letter to my friend.": "lessons/26/tts/0566096aa6dc.m.mp3",
"0|think. thought.": "lessons/26/tts/eb36e6230e23.m.mp3",
"0|i thought it was a good idea.": "lessons/26/tts/c46169ba925d.m.mp3",
"0|win. won.": "lessons/26/tts/64d8267d70e8.m.mp3",
"0|our team won the cup last year.": "lessons/26/tts/4bf1b55c711b.m.mp3",
"0|i booked a return ticket yesterday.": "lessons/26/tts/2bafbd91981f.m.mp3",
"0|we stayed in a hotel for two days.": "lessons/26/tts/10431ecb5676.m.mp3",
"0|she decided to study abroad.": "lessons/26/tts/16a3f0cb4b49.m.mp3",
"0|i didn't book a return ticket yesterday.": "lessons/26/tts/b175d139402e.m.mp3",
"0|we didn't stay in a hotel for two days.": "lessons/26/tts/b4897ea6b097.m.mp3",
"0|she didn't decide to study abroad.": "lessons/26/tts/f26319e15efa.m.mp3",
"0|did you arrive home on time? – yes, i did. i arrived home at 9 p.m.": "lessons/26/tts/ad4307b175b2.m.mp3",
"0|did you arrive home on time? – no, i didn't. i was late.": "lessons/26/tts/f934084bb94b.m.mp3",
"0|what did you do last night? – i stayed in bed and watched a movie.": "lessons/26/tts/cff017a067eb.m.mp3",
"0|where did you go last weekend? – i went to hội an.": "lessons/26/tts/c5008dc5f789.m.mp3",
"0|walk → walked": "lessons/26/tts/dc870b9ad0b3.m.mp3",
"0|play → played": "lessons/26/tts/bbc6ae327373.m.mp3",
"0|visit → visited": "lessons/26/tts/698e2a90b486.m.mp3",
"0|stay → stayed": "lessons/26/tts/db06118870f2.m.mp3",
"0|eat → ate": "lessons/26/tts/595cba5e5f39.m.mp3",
"0|swim → swam": "lessons/26/tts/1edc3b5e3b61.m.mp3",
"0|go → went": "lessons/26/tts/27d778d3f386.m.mp3",
"0|buy → bought": "lessons/26/tts/80476e31dbb9.m.mp3",
"0|i visited my grandma yesterday.": "lessons/26/tts/0ae8eb713dad.m.mp3",
"0|we watched a movie last sunday.": "lessons/26/tts/5f447dea466a.m.mp3",
"0|she moved to london two years ago.": "lessons/26/tts/484acaa98efa.m.mp3",
"0|i was born in 1995. when i was a child, i lived in huế.": "lessons/26/tts/de1a60b9c18a.m.mp3",
"0|hey, emma, let's go!": "lessons/26/tts/2cd1520e4e3b.m.mp3",
"1|what?": "lessons/26/tts/30a80f8abfc1.f.mp3",
"0|let's go!": "lessons/26/tts/78d61c4bff7d.m.mp3",
"1|why? what's the problem?": "lessons/26/tts/11d10a203305.f.mp3",
"0|this movie. it's terrible.": "lessons/26/tts/fdc1e416b1b9.m.mp3",
"1|really? i think it's all right.": "lessons/26/tts/7f32628648c0.f.mp3",
"0|oh, come on. let's go.": "lessons/26/tts/2f211e32a318.m.mp3",
"1|no, i want to stay.": "lessons/26/tts/ed1d828f1997.f.mp3",
"1|ssshhh!": "lessons/26/tts/c67f56b649c7.f.mp3",
"1|have some popcorn.": "lessons/26/tts/9e0aa15372ba.f.mp3",
"0|no, thanks.": "lessons/26/tts/eed481ba22f2.m.mp3",
"0|how was your steak?": "lessons/26/tts/301b59e3f093.m.mp3",
"1|delicious, just right. i really liked it. how was your chicken?": "lessons/26/tts/216433d34a63.f.mp3",
"0|urgh, i didn't like it. it wasn't very good.": "lessons/26/tts/57d8348b75c6.m.mp3",
"1|oh well, here's the ice cream. thank you.": "lessons/26/tts/2cef4b42dcdd.f.mp3",
"0|what do you think of the ice cream?": "lessons/26/tts/feaec7706a51.m.mp3",
"1|mmm. it's fantastic!": "lessons/26/tts/d76f038dc61a.f.mp3",
"0|yes, this is good.": "lessons/26/tts/0c81c38afe8c.m.mp3",
"0|hi, emma. how are you?": "lessons/26/tts/042868b1e5b9.m.mp3",
"1|fine, thanks, and you?": "lessons/26/tts/3353b61a7ded.f.mp3",
"0|i'm ok. um, were you at warren's party yesterday?": "lessons/26/tts/a589f9c70434.m.mp3",
"1|yeah.": "lessons/26/tts/e1dee3350098.f.mp3",
"0|how was it?": "lessons/26/tts/31be01f512f5.m.mp3",
"1|it was all right…": "lessons/26/tts/019cef913eb4.f.mp3",
"0|but…?": "lessons/26/tts/95fb772bf7a7.m.mp3",
"1|mmm. well, it was boring. there weren't a lot of people there.": "lessons/26/tts/f7b8ea3e3d5a.f.mp3",
"0|ah.": "lessons/26/tts/4a515129f81e.m.mp3",
"1|so where were you?": "lessons/26/tts/254adf00b3cb.f.mp3",
"0|ah, well. i went to adam's party.": "lessons/26/tts/41cc785ece95.m.mp3",
"1|adam's party?": "lessons/26/tts/e47808682caa.f.mp3",
"0|yeah.": "lessons/26/tts/a65ca59f3be5.m.mp3",
"1|i didn't know about it.": "lessons/26/tts/3c56ac441ebf.f.mp3",
"0|uh, sorry…": "lessons/26/tts/4ae49ccd7fa3.m.mp3",
"1|oh. how was it?": "lessons/26/tts/45ec25917bd9.f.mp3",
"0|er… it was very good.": "lessons/26/tts/329bef096c36.m.mp3",
"0|what did you do last weekend?": "lessons/26/tts/9440a15da79f.m.mp3",
"0|i stayed at home and watched a movie.": "lessons/26/tts/7d26b5d6f9bb.m.mp3",
"0|where did you go?": "lessons/26/tts/9a588f9d76dc.m.mp3",
"0|i went to da nang last month.": "lessons/26/tts/ee1b091116ff.m.mp3",
"0|did you have a good time?": "lessons/26/tts/ae46bd542282.m.mp3",
"0|yes, i did. it was fantastic!": "lessons/26/tts/c658a34e17c7.m.mp3",
"0|it was boring.": "lessons/26/tts/141e05fec80c.m.mp3",
"0|what time did you get home?": "lessons/26/tts/78456d8db0af.m.mp3",
"0|i got home at ten o'clock.": "lessons/26/tts/9734592803b1.m.mp3",
"0|who did you meet?": "lessons/26/tts/ab1cb3f3ec1a.m.mp3",
"0|i lost my phone yesterday.": "lessons/26/tts/15798ceff086.m.mp3",
"0|how was your steak? – delicious!": "lessons/26/tts/42b6d5336c5e.m.mp3",
"0|i go to work by bus. / i went to da nang last month.": "lessons/26/tts/87395c1cb2cc.m.mp3",
"0|he comes home late. / they came home at ten.": "lessons/26/tts/df000654b665.m.mp3",
"0|she eats rice. / she ate a burger for lunch.": "lessons/26/tts/39d24474d682.m.mp3",
"0|we drink tea. / we drank coffee this morning.": "lessons/26/tts/2790256501b1.m.mp3",
"0|i see him every day. / i saw him yesterday.": "lessons/26/tts/fcf208b0b22d.m.mp3",
"0|what do you do? / what did you do last night?": "lessons/26/tts/05f83160803e.m.mp3",
"0|i have a car. / we had a great time.": "lessons/26/tts/e472d9530560.m.mp3",
"0|i make dinner. / i made a cake yesterday.": "lessons/26/tts/7a3edc285fb0.m.mp3",
"0|i get up at six. / i got a text from my boss.": "lessons/26/tts/fab0cf79a600.m.mp3",
"0|i take the bus. / we took a taxi.": "lessons/26/tts/3025b2e45fb8.m.mp3",
"0|i buy fruit here. / she bought a new jacket.": "lessons/26/tts/c4f9622a8a4a.m.mp3",
"0|bring your book. / he brought his dog to the park.": "lessons/26/tts/f6288993697d.m.mp3",
"0|she teaches english. / she taught me to swim.": "lessons/26/tts/f4df6a45bf78.m.mp3",
"0|i think so. / i thought it was a good idea.": "lessons/26/tts/2fd551fa5142.m.mp3",
"0|he catches the bus. / i caught the last train.": "lessons/26/tts/82e6542a9418.m.mp3",
"0|i feel tired. / i felt happy after the game.": "lessons/26/tts/004c158353ac.m.mp3",
"0|they leave at five. / she left the party early.": "lessons/26/tts/0bc60baba2ec.m.mp3",
"0|don't lose your keys. / i lost my wallet.": "lessons/26/tts/cd731767bd42.m.mp3",
"0|i meet him on mondays. / i met an old friend today.": "lessons/26/tts/23e05b587e13.m.mp3",
"0|i send emails. / he sent me a message.": "lessons/26/tts/3a13b334c108.m.mp3",
"0|began": "lessons/26/tts/a18e1a5e98dc.m.mp3",
"0|broke": "lessons/26/tts/5ac136a0e453.m.mp3",
"0|built": "lessons/26/tts/be03d81c2649.m.mp3",
"0|bought": "lessons/26/tts/bd6d7728a148.m.mp3",
"0|drew": "lessons/26/tts/b1d149686404.m.mp3",
"0|drank": "lessons/26/tts/019e5ba4776b.m.mp3",
"0|ate": "lessons/26/tts/844adec5ede3.m.mp3",
"0|drove": "lessons/26/tts/a7c37b52a602.m.mp3",
"0|felt": "lessons/26/tts/52ac35ec2402.m.mp3",
"0|made": "lessons/26/tts/aaceda54b9c3.m.mp3",
"0|saw": "lessons/26/tts/b72c32c12ef5.m.mp3",
"0|read": "lessons/26/tts/e4083118efcf.m.mp3",
"0|wrote": "lessons/26/tts/2030c4ca5d5e.m.mp3",
"0|thought": "lessons/26/tts/e393eb505581.m.mp3",
"0|won": "lessons/26/tts/736cdd5df393.m.mp3",
"0|taught": "lessons/26/tts/a04739af04fa.m.mp3",
"0|caught": "lessons/26/tts/fc823f799ab3.m.mp3",
"0|brought": "lessons/26/tts/4b2fdcbca826.m.mp3",
"0|we booked our flights and packed seven heavy suitcases.": "lessons/26/tts/01e1ebea9582.m.mp3",
"0|i didn't eat breakfast this morning, so i was hungry.": "lessons/26/tts/2decf1d5b391.m.mp3",
"0|did you see the new movie last night? it was fantastic!": "lessons/26/tts/83d3625d5cc6.m.mp3",
"0|i went to a karaoke bar last night, but i didn't sing.": "lessons/26/tts/8a6ffb9e01e7.m.mp3",
"0|she bought a beautiful dress, but it didn't fit her.": "lessons/26/tts/4bb93c0fd433.m.mp3",
"0|we booked our flights. / i went to da nang.": "lessons/26/tts/7f39df55b9d7.m.mp3",
"0|i didn't book a ticket. / she didn't go.": "lessons/26/tts/5545822240a6.m.mp3",
"0|did you arrive on time? – yes, i did. / no, i didn't.": "lessons/26/tts/530db663aed6.m.mp3",
"0|what did you do last night? – i watched a movie.": "lessons/26/tts/5ed63dcef8d8.m.mp3",
"0|i visited hoi an. i went to da nang.": "lessons/26/tts/50ff7a822bac.m.mp3",
"0|d) ice cream": "lessons/26/tts/235693b780b9.m.mp3",
"0|f) adam's party": "lessons/26/tts/3107af9eedc4.m.mp3",
"0|e) movie": "lessons/26/tts/a58e0ae61ee3.m.mp3",
"0|c) warren's party": "lessons/26/tts/b8d1319d984d.m.mp3",
"0|b) chicken": "lessons/26/tts/8ccf37d40bd2.m.mp3",
"0|a) steak": "lessons/26/tts/bc7c3e2fe722.m.mp3",
"0|what did you do yesterday?": "lessons/26/tts/ef09830b81ce.m.mp3",
"0|i worked in the morning. in the evening, i cooked dinner and watched tv.": "lessons/26/tts/f938ae3ac0bb.m.mp3",
"0|what did you eat for breakfast this morning?": "lessons/26/tts/746a54c8b614.m.mp3",
"0|i ate bread and eggs.": "lessons/26/tts/2ce170a12b50.m.mp3",
"0|i didn't eat breakfast. i only drank coffee.": "lessons/26/tts/70c0f31fb8c7.m.mp3",
"0|where did you go last weekend?": "lessons/26/tts/4c45eb1eebaa.m.mp3",
"0|i went to the park with my family.": "lessons/26/tts/832fd52ecc00.m.mp3",
"0|i didn't go anywhere. i stayed at home.": "lessons/26/tts/e9cc09f4aa75.m.mp3",
"0|did you watch a movie last night?": "lessons/26/tts/eca7dee880ad.m.mp3",
"0|yes, i did. i watched a comedy.": "lessons/26/tts/873c568a0b68.m.mp3",
"0|no, i didn't. i read a book.": "lessons/26/tts/8952961f2fd4.m.mp3",
"0|what time did you get up today?": "lessons/26/tts/fb180244d7ae.m.mp3",
"0|i got up at six thirty.": "lessons/26/tts/b3c1407d8a31.m.mp3",
"0|did you buy anything last week?": "lessons/26/tts/1035b8a787d9.m.mp3",
"0|yes, i did. i bought a new jacket.": "lessons/26/tts/bd28cb215770.m.mp3",
"0|no, i didn't buy anything.": "lessons/26/tts/2277f7ebb806.m.mp3",
"0|how did you come to class today?": "lessons/26/tts/0125b037e4dc.m.mp3",
"0|i came by motorbike.": "lessons/26/tts/29cc60a53c0e.m.mp3",
"0|i took a bus and walked for five minutes.": "lessons/26/tts/8e43627ba868.m.mp3",
"0|what did you drink this morning?": "lessons/26/tts/478fab09f9d1.m.mp3",
"0|i drank a cup of coffee.": "lessons/26/tts/b4ddfa0fb215.m.mp3",
"0|what did you eat for lunch?": "lessons/26/tts/ac7473bbe4ea.m.mp3",
"0|where did you go on your last holiday?": "lessons/26/tts/ae3e3ab46a37.m.mp3",
"0|what time did you get home last night?": "lessons/26/tts/81f0dd02ec01.m.mp3",
"0|did you see a movie last weekend?": "lessons/26/tts/561b5358271a.m.mp3",
"0|did you watch a movie last weekend?": "lessons/26/tts/f02c20207043.m.mp3",
"0|when did you buy your phone?": "lessons/26/tts/c1b8a694b836.m.mp3",
"0|who did you meet yesterday?": "lessons/26/tts/cbd4f7a849db.m.mp3",
"0|how did you come here today?": "lessons/26/tts/e42b8d4eb234.m.mp3",
"0|how did you get here today?": "lessons/26/tts/d6226b1ea177.m.mp3",
"0|did you sleep well last night?": "lessons/26/tts/9dae6ecb1da7.m.mp3",
"0|why didn't you come to class yesterday?": "lessons/26/tts/cf1dd357277b.m.mp3",
"0|what did you do after work yesterday?": "lessons/26/tts/8a9daa18c006.m.mp3",
"0|hi! how was your weekend?": "lessons/26/tts/f0613741c3a3.m.mp3",
"0|it was great! i went to the beach. what did you do?": "lessons/26/tts/7f319c0efa10.m.mp3",
"0|really? where did you stay? what did you eat there?": "lessons/26/tts/2d4f7b348750.m.mp3",
"0|it was delicious, thank you. can i have the ice cream, please?": "lessons/26/tts/7579d894bdfb.m.mp3",
"0|i lost my phone yesterday!": "lessons/26/tts/e9f25b8a29b1.m.mp3",
"0|oh no! where did you lose it? did you find it?": "lessons/26/tts/0c29864832e4.m.mp3",
"0|why were you late for class yesterday?": "lessons/26/tts/55ea58f1cd76.m.mp3",
"0|i'm sorry. i missed the bus, so i took a taxi.": "lessons/26/tts/d8e6cb6f8107.m.mp3",
"0|we had a party last saturday.": "lessons/26/tts/65abe72dfa3e.m.mp3",
"0|oh, nice! how was it? who came? what did you eat?": "lessons/26/tts/0c2e81e6e46c.m.mp3",
"0|he drank some water. he was thirsty.": "lessons/26/tts/3b6b945f9c5a.m.mp3",
"0|she ate a burger. she was very hungry.": "lessons/26/tts/3c5833ff81be.m.mp3",
"0|she drew a picture. she used green and blue pencils.": "lessons/26/tts/848042718119.m.mp3",
"0|she drove a car to work. she wore sunglasses.": "lessons/26/tts/209b99210acb.m.mp3",
"0|they won the cup. they felt very happy.": "lessons/26/tts/5297ff374de5.m.mp3",
"0|it broke. i dropped it on the floor.": "lessons/26/tts/479713d02109.m.mp3",
"0|i didn't go to work yesterday because i was sick.": "lessons/26/tts/667926490997.m.mp3",
"0|last week we built a small house.": "lessons/26/tts/e93bd6865a77.m.mp3",
"0|we built a small house last week.": "lessons/26/tts/4ffb5b93d0bb.m.mp3",
"0|where did you buy this dress?": "lessons/26/tts/2887807683c5.m.mp3",
"0|she wrote a letter to her mother two days ago.": "lessons/26/tts/2d942474d133.m.mp3",
"0|did you like that movie?": "lessons/26/tts/d7e657f0993e.m.mp3",
"0|did you like that film?": "lessons/26/tts/d760821e50c5.m.mp3",
"0|i slept very well last night.": "lessons/26/tts/120c7fceba90.m.mp3",
"0|my wife and i always wanted to live abroad. but miriam and i both work in the uk – she's a doctor and i'm a designer – and we have two small children, sacha and elena. then an american university, duke, in durham, north carolina, asked miriam to go and work there for a year. at first, we weren't sure what to do. there were so many questions. what about sacha's school? what do we do with our house? but finally, we decided to go!": "lessons/26/tts/6980b7079fc0.m.mp3",
"0|i was born in nineteen ninety-five.": "lessons/26/tts/4c9b74141e98.m.mp3",
"0|the company started in two thousand and eight.": "lessons/26/tts/942160180cf2.m.mp3",
"0|i bought this phone twenty days ago.": "lessons/26/tts/0d5139e5a34c.m.mp3",
"0|we stayed in da nang for fifteen nights.": "lessons/26/tts/8840c7594fb2.m.mp3",
"0|i got home at half past eleven.": "lessons/26/tts/45e201a9426d.m.mp3",
"0|i went to the market yesterday.": "lessons/26/tts/f7fd92186921.m.mp3",
"0|did you go to school yesterday?": "lessons/26/tts/68c7c0505111.m.mp3",
"0|she didn't buy a new phone.": "lessons/26/tts/20549caf8d56.m.mp3",
"0|we ate pizza last night.": "lessons/26/tts/2fd7435345b5.m.mp3",
"0|he made a cake for me.": "lessons/26/tts/326777cebf5d.m.mp3",
"0|they didn't come to the party.": "lessons/26/tts/c02356818201.m.mp3",
"0|what did you buy yesterday?": "lessons/26/tts/493baf355e63.m.mp3",
"0|i saw my teacher yesterday.": "lessons/26/tts/213bce246adf.m.mp3",
"0|i met him two days ago.": "lessons/26/tts/38261880deaf.m.mp3",
"0|last weekend, i went to da lat with my family. we left ho chi minh city on saturday morning and drove for six hours. in the afternoon, we visited a flower garden and took a lot of photos. in the evening, we ate hot pot and drank hot tea because it was cold. i didn't sleep much, but i felt very happy. it was a fantastic weekend!": "lessons/26/tts/074463ac7e79.m.mp3"
});
/* TTS-CLIPS-END */
