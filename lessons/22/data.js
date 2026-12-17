/* ====== DỮ LIỆU BÀI 22 · ENTERTAINMENT (Giải trí) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập
   THEME   : màu riêng cho bài 22 (rạp chiếu phim / sân khấu: đỏ nhung, vàng bỏng ngô, tím ánh đèn),
             chỉ áp dụng khi mở bài 22 (không ảnh hưởng bài khác). */
(function(){
/* ---------- Theme riêng của bài 22 ---------- */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=22(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-22")) return;
  const css = `
:root{
  --pink:#ffdbe2;--pink2:#ef7d95;--pinkd:#981c3c;
  --lav:#e8defd;--lav2:#9b7de8;--lavd:#4d2f99;
  --lemon:#fff1c4;--lemon2:#efc04a;--lemond:#765300;
  --peach:#ffe4d0;--peach2:#f29a5e;--peachd:#8f3f10;
  --sky:#dbeafb;--sky2:#6aa7e0;--skyd:#1f5583;
  --mint:#d6f2e6;--mint2:#55c09a;--mintd:#15634a;
  --line:#efe3ea;
}
body{background:linear-gradient(170deg,#fbf3e6 0%,#f8ecef 45%,#f1ebf8 100%) fixed}
.hero{position:relative;overflow:hidden;padding-top:34px;padding-bottom:30px;border:2px solid #c99a3b;
  background:linear-gradient(120deg,#2a1640 0%,#4a1a48 50%,#7a1c3c 100%);box-shadow:0 8px 24px rgba(60,20,50,.25)}
.hero::before,.hero::after{content:"";position:absolute;left:14px;right:14px;height:8px;
  background:radial-gradient(circle,#ffd36b 0 3px,transparent 3.6px) 0 50%/20px 8px repeat-x;opacity:.95}
.hero::before{top:12px}.hero::after{bottom:10px}
.hero h1{color:#ffe7a8;text-shadow:0 2px 6px rgba(0,0,0,.35)}
.hero p,.hero .note{color:#f3e3ee}
.hero-logo{background:#fffaf2;border-radius:16px;padding:6px 10px;height:80px;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.hero input[type=text]{border-color:#e6c27a}
.bar .fill,.hwbar .fill{background:linear-gradient(90deg,#b8264f,#e0a93a,#7a4fd0)}
.tabs button.on{background:#7a1c3c;border-color:#7a1c3c}
.hwbar{border:2px solid #ecd5a5}
@media (max-width:600px){.hero-logo{height:58px;padding:4px 8px}}
.phead h2,.sub h3{letter-spacing:.1px}
`;
  const st = document.createElement("style"); st.id = "theme-22"; st.textContent = css;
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
 {w:"Browse the internet",ipa:"/braʊz ði ˈɪntənet/",vi:"lướt mạng",ex:"I often browse the internet until midnight.",img:"Browse_internet"},
 {w:"Watch a movie",ipa:"/wɒtʃ ə ˈmuːvi/",vi:"xem phim",ex:"Let's watch a movie at the cinema tonight.",img:"Watch_movie"},
 {w:"Have a picnic",ipa:"/hæv ə ˈpɪknɪk/",vi:"đi dã ngoại, đi picnic",ex:"We had a picnic in the park last Sunday.",img:"Have_picnic"},
 {w:"Go for a walk",ipa:"/ɡəʊ fər ə wɔːk/",vi:"đi dạo",ex:"I go for a walk after dinner every evening.",img:"Go_for_walk"},
 {w:"Hang out with friends",ipa:"/hæŋ aʊt wɪð frendz/",vi:"đi chơi với bạn bè",ex:"I usually hang out with my friends at weekends.",img:"Hang_out_friends"},
 {w:"Sing karaoke",ipa:"/sɪŋ ˌkæriˈəʊki/",vi:"hát karaoke",ex:"My colleagues and I love singing karaoke on Friday nights.",img:"Sing_karaoke"},
 {w:"Attend a concert",ipa:"/əˈtend ə ˈkɒnsət/",vi:"đi xem / tham dự buổi hòa nhạc",ex:"We're going to attend a concert at the end of the year.",img:"Attend_concert"},
 {w:"Do gardening",ipa:"/duː ˈɡɑːdnɪŋ/",vi:"làm vườn",ex:"My mum does gardening to reduce stress.",img:"Do_gardening"},
 {w:"Take a cooking class",ipa:"/teɪk ə ˈkʊkɪŋ klɑːs/",vi:"học nấu ăn, tham gia lớp nấu ăn",ex:"She's taking a cooking class on Saturday mornings.",img:"Cooking_class"},
 {w:"Play billiards",ipa:"/pleɪ ˈbɪliədz/",vi:"chơi bi-a",ex:"My dad plays billiards with his friends every Friday.",img:"Play_billiards"}
];

const SCALE = [
 ["😍😍 rất rất thích","be crazy about · love","He's crazy about Zendaya in Spider-Man!"],
 ["😍 rất thích","be a big fan of · be really into · enjoy","I'm a big fan of Doraemon."],
 ["🙂 thích","like · be fond of · be keen on","She's fond of cooking. / He's keen on playing billiards."],
 ["🤔 thích … hơn","would rather + V + than + V · prefer A to B","I'd rather stay at home than go out."],
 ["😐 không thích lắm","not a big fan of · not really into · not my cup of tea","Ballad music is not my cup of tea."],
 ["🙁 không thích","don't like · dislike","She dislikes waking up early."],
 ["😖 ghét, không chịu nổi","hate · can't stand · can't bear","I can't stand waiting in long queues."]
];

const PHRASES = [
 ["","What do you like doing in your free time?","Lúc rảnh bạn thích làm gì?"],
 ["","What do you do for fun at weekends?","Cuối tuần bạn làm gì để giải trí?"],
 ["","Are you a fan of K-pop?","Bạn có phải fan K-pop không?"],
 ["","I'm really into romantic movies.","Tôi rất mê phim lãng mạn."],
 ["","It's not my cup of tea.","Nó không phải gu của tôi."],
 ["","Would you like to go to the cinema with me?","Bạn có muốn đi xem phim với tôi không?"],
 ["","That sounds great! I'd love to.","Nghe tuyệt quá! Tôi rất muốn đi."],
 ["","I'm afraid I can't. I have a class at that time.","Tiếc là tôi không đi được. Lúc đó tôi có lớp học."],
 ["","Sorry, I don't really like horror movies.","Xin lỗi, tôi không thích phim kinh dị lắm."],
 ["","How about going for a walk instead?","Hay là mình đi dạo nhé?"],
 ["","Why don't we sing karaoke on Friday?","Sao mình không đi hát karaoke vào thứ Sáu nhỉ?"],
 ["","Maybe some other time.","Để dịp khác nhé."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Entertainment activities (Hoạt động giải trí)",words:VOCAB.map(function(v){ return v.w; })},
 {type:"grammar",c:"lemon",title:"Structures · Liking verbs (Diễn tả sự yêu thích)",items:[
   {rule:"Love / Like / Enjoy + V-ing / Noun",ex:["I enjoy singing karaoke with my colleagues."]},
   {rule:"be a big fan of + V-ing / Noun",ex:["I am a big fan of Doraemon."]},
   {rule:"be fond of · be keen on + V-ing / Noun",ex:["She is fond of cooking.","He is keen on playing billiards."]},
   {rule:"be crazy about + V-ing / Noun (rất mê)",ex:["He is crazy about Zendaya in Spider-Man!"]},
   {rule:"be into + V-ing / Noun (mê, thích)",ex:["I'm really into watching romantic films."]},
   {rule:"would rather ('d rather) + V + than + V · prefer + V-ing / Noun",ex:["I'd rather stay at home than go out.","I prefer watching movies at home."]}
 ]},
 {type:"grammar",c:"lav",title:"Structures · Disliking verbs (Diễn tả sự không thích)",items:[
   {rule:"be not my cup of tea (không phải gu của tôi)",ex:["Ballad music is not my cup of tea."]},
   {rule:"be not a big fan of + V-ing / Noun",ex:["I'm not a big fan of horror movies."]},
   {rule:"can't stand · can't bear + V-ing / Noun (không chịu nổi)",ex:["I can't stand waiting in long queues."]},
   {rule:"don't like · dislike · hate + V-ing / Noun",ex:["She dislikes waking up early."]}
 ]},
 {type:"grammar",c:"sky",title:"Useful structure · spend + time + V-ing / on + Noun",items:[
   {rule:"spend + thời gian + V-ing",ex:["I spend 3 hours working on my laptop."]},
   {rule:"spend + tiền + on + Noun",ex:["She spends 10 million dong on her new phone."]}
 ]},
 {type:"grammar",c:"mint",title:"Speaking tips · How to give longer answers",items:[
   {rule:"Answer (What / When / Where / Who) + Reason + Example",ex:["I usually watch movies with my husband.","Because it helps me relax after work.","For example, we often watch comedy movies on Netflix at weekends."],note:"Question: What do you do in your free time?"}
 ]},
 {type:"dialogs",c:"peach",title:"Let's talk",groups:[
   {title:"Free time",lines:[["A","What do you usually do in your free time?"],["B","I'm really into watching movies."],["A","Do you prefer staying at home or going out? Why?"],["B","I'd rather stay at home than go out, since I'm usually tired after work."]]},
   {title:"Who and when",lines:[["A","Who do you usually spend your free time with?"],["B","I always spend my free time eating out with my family."],["A","What do you usually do when you feel stressed or tired?"],["B","I often go for a walk with my dog. For example, I walk around the lake near my house."]]}
 ]},
 {type:"phrases",c:"pink",title:"Discussion · Invite, accept, refuse, suggest",phrases:PHRASES}
];

const A1 = [{label:"People talking about entertainment (6 conversations)",src:"audio/ent_ex1.mp3"}];
const A2 = [{label:"Calling friends about the weekend (5 conversations)",src:"audio/ent_ex2.mp3"}];
const A3 = [{label:"Invitations (6 conversations)",src:"audio/ent_ex3.mp3"}];
const A4 = [{label:"Diane's voicemail (5 messages)",src:"audio/ent_ex4.mp3"}];
const A5 = [{label:"Accept or refuse? (5 conversations)",src:"audio/ent_ex5.mp3"}];
const LD = ["😍 Like","😖 Dislike"];
const AR = ["✅ Accept","❌ Refuse"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: Hoạt động giải trí",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture and choose the correct answer.",dvi:"Nhìn hình và chọn đáp án đúng.",items:[
   {t:"mcq",id:"1b1",img:"Sing_karaoke",q:"They're ___.",o:["attending a concert","singing karaoke","taking a cooking class","playing billiards"],a:1,e:"sing karaoke = hát karaoke."},
   {t:"mcq",id:"1b2",img:"Have_picnic",q:"The family is ___ in the park.",o:["having a picnic","doing gardening","going for a walk","browsing the internet"],a:0,e:"have a picnic = đi dã ngoại."},
   {t:"mcq",id:"1b3",img:"Play_billiards",q:"Do you want to play ___ with me?",o:["karaoke","gardening","billiards","picnic"],a:2,e:"play billiards = chơi bi-a."},
   {t:"mcq",id:"1b4",img:"Do_gardening",q:"She's ___. It helps her reduce stress.",o:["doing gardening","hanging out","watching a movie","singing karaoke"],a:0,e:"do gardening = làm vườn. reduce stress = giảm căng thẳng."},
   {t:"mcq",id:"1b5",img:"Cooking_class",q:"They're taking a ___ class.",o:["dancing","cooking","music","yoga"],a:1,e:"take a cooking class = học nấu ăn."},
   {t:"mcq",id:"1b6",img:"Browse_internet",q:"He often ___ the internet until midnight.",o:["watches","plays","browses","attends"],a:2,e:"browse the internet = lướt mạng."},
   {t:"mcq",id:"1b7",img:"Go_for_walk",q:"She goes for a ___ with her dog every evening.",o:["walk","picnic","concert","class"],a:0,e:"go for a walk = đi dạo."},
   {t:"mcq",id:"1b8",img:"Attend_concert",q:"Thousands of people are ___ a concert.",o:["playing","attending","cooking","browsing"],a:1,e:"attend a concert = đi xem / tham dự buổi hòa nhạc."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với từ",d:"Tap a picture on the left, then tap the correct phrase on the right.",dvi:"Bấm một hình ở cột trái, rồi bấm cụm từ đúng ở cột phải.",items:[
   {t:"match",id:"1c",pairs:["Sing karaoke","Play billiards","Do gardening","Have a picnic","Attend a concert","Hang out with friends"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"karaoke",img:"Sing_karaoke"},
   {t:"scramble",id:"1d2",word:"picnic",img:"Have_picnic"},
   {t:"scramble",id:"1d3",word:"concert",img:"Attend_concert"},
   {t:"scramble",id:"1d4",word:"gardening",img:"Do_gardening"},
   {t:"scramble",id:"1d5",word:"billiards",img:"Play_billiards"},
   {t:"scramble",id:"1d6",word:"internet",img:"Browse_internet"}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết cụm từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"watch a movie",q:"",ans:["watch a movie","watch a film"],e:"watch a movie = xem phim."},
   {t:"type",id:"1e2",say:"go for a walk",q:"",ans:["go for a walk"],e:"go for a walk = đi dạo."},
   {t:"type",id:"1e3",say:"hang out with friends",q:"",ans:["hang out with friends","hang out with my friends"],e:"hang out with friends = đi chơi với bạn bè."},
   {t:"type",id:"1e4",say:"attend a concert",q:"",ans:["attend a concert"],e:"attend /əˈtend/ = tham dự. Chú ý: hai chữ t."},
   {t:"type",id:"1e5",say:"take a cooking class",q:"",ans:["take a cooking class"],e:"take a cooking class = học nấu ăn."},
   {t:"type",id:"1e6",say:"browse the internet",q:"",ans:["browse the internet","browse the net"],e:"browse /braʊz/ the internet = lướt mạng."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"I'm a big fan of horror movies.",q:"“I'm a big fan of horror movies.”",o:["Tôi rất sợ phim kinh dị.","Tôi rất mê phim kinh dị.","Tôi là một người hâm mộ quạt điện."],a:1,e:"be a big fan of = rất thích, là fan của. horror movie = phim kinh dị."},
   {t:"mcq",id:"1f2",say:"Singing karaoke is not my cup of tea.",q:"“Singing karaoke is not my cup of tea.”",o:["Hát karaoke không phải gu của tôi.","Tôi vừa hát karaoke vừa uống trà.","Tôi không uống trà khi hát karaoke."],a:0,e:"not my cup of tea = không phải gu của tôi (cách nói không thích một cách nhẹ nhàng)."},
   {t:"mcq",id:"1f3",say:"I'd rather go for a walk than browse the internet.",q:"“I'd rather go for a walk than browse the internet.”",o:["Tôi vừa đi dạo vừa lướt mạng.","Tôi thích lướt mạng hơn đi dạo.","Tôi thích đi dạo hơn là lướt mạng."],a:2,e:"would rather A than B = thích A hơn B (A, B là động từ nguyên mẫu)."},
   {t:"type",id:"1f4",q:"Tôi rất thích đi dã ngoại với gia đình.",ans:alt("I {really |}{love|like|enjoy} {having a picnic|having picnics|going on picnics|going on a picnic|going for a picnic} with my family","I'm {really |}{into|keen on|fond of|crazy about|a big fan of} {having a picnic|having picnics|going on picnics|going on a picnic|picnics} with my family","I am {really |}{into|keen on|fond of|crazy about|a big fan of} {having a picnic|having picnics|going on picnics|going on a picnic|picnics} with my family","I {really |}{love|like|enjoy} {to have a picnic|to have picnics|to go on picnics} with my family"),e:"I really love having picnics with my family. (love / enjoy + V-ing)"},
   {t:"type",id:"1f5",q:"Cuối tuần này chúng ta đi xem phim nhé?",ans:alt("{Shall we|Why don't we|Should we} {go to the cinema|go to the movies|watch a movie|watch a film|go and watch a movie|go and see a movie|see a movie} this weekend","{How about|What about} {going to the cinema|going to the movies|watching a movie|watching a film|seeing a movie} this weekend","Let's {go to the cinema|go to the movies|watch a movie|watch a film|see a movie} this weekend","{Do you want|Would you like} to {go to the cinema|go to the movies|watch a movie|watch a film|see a movie} this weekend","This weekend {shall we|why don't we} {go to the cinema|watch a movie|see a movie}"),e:"Shall we watch a movie this weekend? / How about going to the cinema this weekend?"},
   {t:"type",id:"1f6",q:"Tôi không chịu nổi việc lướt mạng đến nửa đêm.",ans:alt("I {can't|cannot|can not} {stand|bear} {browsing|surfing} the {internet|net|web} {until|till|until after|up to} midnight","I {can't|cannot|can not} {stand|bear} {browsing|surfing} the {internet|net|web} {until|till} {12 o'clock|twelve o'clock|12 at night|midnight}"),e:"I can't stand browsing the internet until midnight. (can't stand + V-ing)"},
   {t:"type",id:"1f7",q:"Mẹ tôi thích làm vườn vì nó giúp bà giảm căng thẳng.",ans:alt("My {mum|mom|mother} {likes|loves|enjoys|is fond of|is keen on|is into} {doing gardening|gardening|doing the gardening} {because|since|as} it helps her {reduce|relieve|lower} {stress|her stress}","My {mum|mom|mother} {likes|loves|enjoys|is fond of|is keen on|is into} {doing gardening|gardening|doing the gardening} {because|since|as} it helps her to {reduce|relieve|lower} {stress|her stress}","My {mum|mom|mother} {likes|loves} to do gardening {because|since|as} it helps her {reduce|relieve|to reduce} stress"),e:"My mum likes doing gardening because it helps her reduce stress. (help sb + V)"},
   {t:"mcq",id:"1f8",say:"My lazy brother would rather lie on the sofa than do the housework.",q:"“My lazy brother would rather lie on the sofa than do the housework.”",o:["Anh trai lười của tôi thích nằm dài trên ghế sofa hơn là làm việc nhà.","Anh trai tôi lười làm việc nhà nhưng thích dọn ghế sofa.","Anh trai tôi vừa nằm trên sofa vừa làm việc nhà."],a:0,e:"lazy (Bài 16) = lười. do the housework (Bài 18) = làm việc nhà. would rather A than B = thích A hơn B."},
   {t:"mcq",id:"1f9",say:"I'm not a big fan of shopping because clothes are so expensive these days.",q:"“I'm not a big fan of shopping because clothes are so expensive these days.”",o:["Tôi rất mê mua sắm vì dạo này quần áo rẻ.","Tôi không thích mua sắm lắm vì dạo này quần áo đắt quá.","Tôi không đi mua sắm vì không có quần áo đẹp."],a:1,e:"not a big fan of = không thích lắm. expensive, clothes (Bài 19)."},
   {t:"type",id:"1f10",q:"Chồng tôi mê bóng đá, nhưng tôi thì thích tập yoga hơn.",ans:alt("My husband {is crazy about|is really into|is into|is a big fan of|loves|is keen on|is fond of} {football|soccer} but I prefer {doing yoga|yoga}","My husband {is crazy about|is really into|is into|is a big fan of|loves|is keen on|is fond of} {football|soccer} but I'd rather do yoga","My husband {is crazy about|is really into|is into|is a big fan of|loves|is keen on|is fond of} {football|soccer} but I would rather do yoga","My husband {is crazy about|is really into|is into|is a big fan of|loves|is keen on|is fond of} {football|soccer} but I {like|love|enjoy} {doing yoga|yoga} more","My husband {is crazy about|is really into|is into|is a big fan of|loves|is keen on|is fond of} {playing football|playing soccer} but I {prefer doing yoga|prefer yoga|'d rather do yoga|would rather do yoga}"),e:"My husband is crazy about football, but I prefer doing yoga. (do yoga – Bài 21; but – Bài 21)"},
   {t:"type",id:"1f11",q:"Bây giờ tôi đang đi chơi với bạn bè ở quán karaoke.",ans:alt("{I'm|I am} hanging out with {my |}friends at {a|the} karaoke {bar|room|place|club|shop} {now|right now|at the moment}","{Now|Right now|At the moment} {I'm|I am} hanging out with {my |}friends at {a|the} karaoke {bar|room|place|club|shop}","{I'm|I am} hanging out with {my |}friends at {a|the} karaoke {bar|room|place|club|shop}","{I'm|I am} {singing karaoke|at a karaoke bar} with {my |}friends {now|right now|at the moment}"),e:"I'm hanging out with my friends at a karaoke bar right now. (thì hiện tại tiếp diễn – Bài 18)"},
   {t:"type",id:"1f12",q:"Cô ấy rất thân thiện và vui tính, nên ai cũng thích đi chơi với cô ấy.",ans:alt("She is {very |really |so |}friendly and funny so {everyone|everybody} {likes|loves|enjoys} hanging out with her","She's {very |really |so |}friendly and funny so {everyone|everybody} {likes|loves|enjoys} hanging out with her","She is {very |really |so |}friendly and funny so {everyone|everybody} {likes|loves} to hang out with her","She's {very |really |so |}friendly and funny so {everyone|everybody} {likes|loves} to hang out with her"),e:"She's very friendly and funny, so everyone likes hanging out with her. (friendly, funny – Bài 16; so – Bài 21)"}
  ]},
  {sub:"1G · Which verb?",subvi:"Chọn động từ đúng",d:"Choose the correct verb for each activity.",dvi:"Chọn động từ đi đúng với mỗi hoạt động.",items:[
   {t:"mcq",id:"1g1",q:"___ karaoke",o:["sing","play","do"],a:0,compact:true,e:"sing karaoke."},
   {t:"mcq",id:"1g2",q:"___ billiards",o:["do","play","go"],a:1,compact:true,e:"play billiards (play + trò chơi)."},
   {t:"mcq",id:"1g3",q:"___ gardening",o:["make","play","do"],a:2,compact:true,e:"do gardening."},
   {t:"mcq",id:"1g4",q:"___ a picnic",o:["have","do","play"],a:0,compact:true,e:"have a picnic."},
   {t:"mcq",id:"1g5",q:"___ a concert",o:["play","attend","make"],a:1,compact:true,e:"attend a concert = go to a concert."},
   {t:"mcq",id:"1g6",q:"___ the internet",o:["watch","play","browse"],a:2,compact:true,e:"browse the internet."},
   {t:"mcq",id:"1g7",q:"___ a cooking class",o:["take","make","play"],a:0,compact:true,e:"take a class = học một lớp."},
   {t:"mcq",id:"1g8",q:"___ for a walk",o:["do","go","have"],a:1,compact:true,e:"go for a walk."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar: Liking and Disliking",tvi:"Cách nói thích / không thích (thay cho like / don't like)",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"love / like / enjoy + V-ing / noun",vi:"yêu thích / thích / thích thú",ex:"I enjoy singing karaoke with my colleagues."},
   {en:"be a big fan of + V-ing / noun",vi:"là fan của, rất thích",ex:"I'm a big fan of Doraemon."},
   {en:"be fond of · be keen on + V-ing / noun",vi:"thích",ex:"He's keen on playing billiards."},
   {en:"be crazy about · be (really) into + V-ing / noun",vi:"rất mê, phát cuồng",ex:"He's crazy about Zendaya in Spider-Man!"},
   {en:"would rather ('d rather) + V + than + V",vi:"thích … hơn … (động từ nguyên mẫu)",ex:"I'd rather stay at home than go out."},
   {en:"prefer + V-ing / noun (+ to + V-ing / noun)",vi:"thích … hơn",ex:"I prefer watching movies at home to going to the cinema."},
   {en:"be not my cup of tea · not a big fan of",vi:"không phải gu của tôi · không thích lắm",ex:"Ballad music is not my cup of tea."},
   {en:"can't stand · can't bear + V-ing / noun",vi:"không chịu nổi",ex:"I can't stand waiting in long queues."},
   {en:"don't like · dislike · hate + V-ing / noun",vi:"không thích · ghét",ex:"She dislikes waking up early."},
   {en:"spend + time + V-ing",vi:"dành thời gian làm gì",ex:"I spend three hours working on my laptop."}
  ],items:[
   {t:"mcq",id:"2a",q:"I'm a big fan ___ Marvel movies.",o:["of","on","about"],a:0,e:"be a big fan of."},
   {t:"mcq",id:"2b",q:"My dad is keen ___ playing billiards.",o:["of","on","in"],a:1,e:"be keen on."},
   {t:"mcq",id:"2c",q:"She's crazy ___ K-pop.",o:["about","of","with"],a:0,e:"be crazy about."},
   {t:"mcq",id:"2d",q:"My grandmother is fond ___ doing gardening.",o:["on","to","of"],a:2,e:"be fond of."},
   {t:"mcq",id:"2e",q:"I can't stand ___ in long queues.",o:["wait","waiting","to waiting"],a:1,e:"can't stand + V-ing."},
   {t:"mcq",id:"2f",q:"I'd rather ___ at home than go out tonight.",o:["stay","staying","to stay"],a:0,e:"would rather + V nguyên mẫu."},
   {t:"mcq",id:"2g",q:"We enjoy ___ karaoke on Friday nights.",o:["sing","to sing","singing"],a:2,e:"enjoy + V-ing."},
   {t:"mcq",id:"2h",q:"Horror movies are not my cup of ___.",o:["coffee","tea","milk"],a:1,e:"not my cup of tea = không phải gu của tôi."},
   {t:"mcq",id:"2i",q:"I'm really ___ watching romantic films.",o:["into","in","on"],a:0,e:"be into sth = thích, mê cái gì."},
   {t:"mcq",id:"2j",q:"He spends two hours ___ the internet every night.",o:["browse","browsing","to browse"],a:1,e:"spend + time + V-ing."},
   {t:"mcq",id:"2k",q:"I prefer going for a walk ___ watching TV.",o:["than","to","of"],a:1,e:"prefer A to B (không dùng than)."},
   {t:"mcq",id:"2l",q:"She ___ waking up early, so she never goes jogging in the morning.",o:["loves","is crazy about","dislikes"],a:2,e:"dislike = không thích. Không thích dậy sớm nên không chạy bộ buổi sáng."}
  ]},
  {sub:"2B · Like or dislike?",subvi:"Người nói thích hay không thích?",d:"Read each sentence. Does the speaker like it or not?",dvi:"Đọc từng câu. Người nói thích hay không thích điều đó?",items:[
   {t:"mcq",id:"2b1",q:"I'm crazy about singing karaoke.",o:LD,a:0,compact:true,e:"crazy about = rất mê."},
   {t:"mcq",id:"2b2",q:"Ballad music is not my cup of tea.",o:LD,a:1,compact:true,e:"not my cup of tea = không phải gu của tôi."},
   {t:"mcq",id:"2b3",q:"My mum is fond of doing gardening.",o:LD,a:0,compact:true,e:"fond of = thích."},
   {t:"mcq",id:"2b4",q:"I can't bear sitting in front of a screen for hours.",o:LD,a:1,compact:true,e:"can't bear = không chịu nổi."},
   {t:"mcq",id:"2b5",q:"He's really into playing billiards.",o:LD,a:0,compact:true,e:"be into = thích, mê."},
   {t:"mcq",id:"2b6",q:"I'm not a big fan of crowded shopping malls.",o:LD,a:1,compact:true,e:"not a big fan of = không thích lắm."},
   {t:"mcq",id:"2b7",q:"We're keen on having picnics in the countryside.",o:LD,a:0,compact:true,e:"keen on = thích."},
   {t:"mcq",id:"2b8",q:"My husband can't stand horror movies.",o:LD,a:1,compact:true,e:"can't stand = không chịu nổi, ghét."}
  ]},
  {sub:"2C · Say it another way",subvi:"Viết lại câu với từ cho sẵn (không dùng like / don't like)",d:"Rewrite the sentence with the word in brackets. Keep the same meaning. Write the full sentence.",dvi:"Viết lại câu, dùng từ trong ngoặc, nghĩa không đổi. Viết cả câu.",items:[
   {t:"type",id:"2c1",q:"I really like horror movies. (fan)",ans:alt("{I'm|I am} a {big |huge |great |}fan of horror {movies|films}"),e:"I'm a big fan of horror movies."},
   {t:"type",id:"2c2",q:"My sister likes cooking. (fond)",ans:alt("My sister is {very |really |}fond of cooking","My sister's {very |really |}fond of cooking"),e:"My sister is fond of cooking."},
   {t:"type",id:"2c3",q:"He likes playing billiards very much. (crazy)",ans:alt("{He is|He's} {really |}crazy about {playing |}billiards"),e:"He's crazy about playing billiards."},
   {t:"type",id:"2c4",q:"I hate waiting in long queues. (stand)",ans:alt("I {can't|cannot|can not} stand waiting in long {queues|lines}"),e:"I can't stand waiting in long queues."},
   {t:"type",id:"2c5",q:"I don't like ballad music. (cup of tea)",ans:alt("Ballad music {is not|isn't|'s not} my cup of tea","Ballads {are not|aren't} my cup of tea"),e:"Ballad music is not my cup of tea."},
   {t:"type",id:"2c6",q:"We enjoy doing gardening. (keen)",ans:alt("{We are|We're} {really |very |}keen on {doing |}gardening"),e:"We're keen on doing gardening."},
   {t:"type",id:"2c7",q:"I prefer staying at home to going out. (rather)",ans:alt("{I'd|I would} rather stay at home than go out","{I'd|I would} rather stay home than go out"),e:"I'd rather stay at home than go out. (would rather + V + than + V)"},
   {t:"type",id:"2c8",q:"She doesn't really like shopping. (big fan)",ans:alt("{She is not|She isn't|She's not} a big fan of {shopping|going shopping}","{She is not|She isn't|She's not} really a big fan of {shopping|going shopping}"),e:"She isn't a big fan of shopping."},
   {t:"type",id:"2c9",q:"Tom likes watching football on TV. (into)",ans:alt("Tom is {really |}into watching {football|soccer} on TV","Tom's {really |}into watching {football|soccer} on TV"),e:"Tom is really into watching football on TV."},
   {t:"type",id:"2c10",q:"I don't like getting up early. (bear)",ans:alt("I {can't|cannot|can not} bear {getting up|waking up} early"),e:"I can't bear getting up early. (can't bear + V-ing)"}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: Giải trí và lời mời",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Number the pictures",subvi:"Nghe và đánh số tranh",d:"People are talking about entertainment. Listen and write the number of the conversation (1–6) for each picture.",dvi:"Mọi người đang nói về hoạt động giải trí. Nghe và điền số thứ tự đoạn hội thoại (1–6) cho mỗi tranh.",audioTitle:"🎧 Listen:",audio:A1,images:[{src:"ent_pictures.jpg",alt:"Sáu tranh: A đi dã ngoại, B trượt patin, C rạp chiếu phim, D đá bóng, E đi mua sắm, F bãi biển"}],items:[
   {t:"type",id:"3a1",q:"Picture A:",ans:["6","six"],e:"Đoạn 6: đạp xe ra công viên và đi picnic (have a picnic)."},
   {t:"type",id:"3a2",q:"Picture B:",ans:["4","four"],e:"Đoạn 4: Let's get the guys and go rollerblading (trượt patin)."},
   {t:"type",id:"3a3",q:"Picture C:",ans:["1","one"],e:"Đoạn 1: đi xem phim có Arnold Schwarzenegger."},
   {t:"type",id:"3a4",q:"Picture D:",ans:["3","three"],e:"Đoạn 3: What time is the game? … Are you playing?"},
   {t:"type",id:"3a5",q:"Picture E:",ans:["5","five"],e:"Đoạn 5: mua quần jeans và áo sơ mi (go shopping – Bài 19)."},
   {t:"type",id:"3a6",q:"Picture F:",ans:["2","two"],e:"Đoạn 2: trời nắng nóng, đi bơi, nằm trên cát ngủ (bãi biển)."}
  ]},
  {sub:"3B · Listen again: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:A1,items:[
   {t:"mcq",id:"3b1",q:"1. Why do they want to see the movie?",o:["It's cheap.","The story is great and they love the actor.","Their friend is in the movie."],a:1,e:"My friend said the story is great. And I love Arnold Schwarzenegger."},
   {t:"mcq",id:"3b2",q:"2. What does the man want to do at the beach?",o:["go swimming","play football","lie on the sand and sleep"],a:2,e:"But I just want to lie on the sand and sleep."},
   {t:"mcq",id:"3b3",q:"3. What time is the game?",o:["at 2:00","at 10:00","at 12:00"],a:0,e:"It's at two o'clock."},
   {t:"mcq",id:"3b4",q:"5. What does the second speaker need to buy?",o:["new shoes","new jeans","a new dress"],a:1,e:"Well, I need some new jeans."},
   {t:"mcq",id:"3b5",q:"6. How will they get to the park?",o:["by bike","by car","on foot"],a:0,e:"It's great exercise… Maybe we can ride to a park → đi xe đạp."}
  ]},
  {sub:"3C · Calling friends: true or false?",subvi:"Gọi điện rủ bạn cuối tuần: đúng hay sai?",d:"These people are calling friends about the weekend. Are these statements true or false?",dvi:"Những người này gọi điện cho bạn bè về kế hoạch cuối tuần. Các câu sau đúng hay sai?",audioTitle:"🎧 Listen:",audio:A2,items:[
   {t:"mcq",id:"3c1",q:"1. Penny agrees to go to a movie with Bob.",o:["True","False"],a:0,compact:true,e:"A movie? Sure. I think I'm free Friday night."},
   {t:"mcq",id:"3c2",q:"2. Anne can't come to the party.",o:["True","False"],a:1,compact:true,e:"Saturday night is fine with me. → Anne đến được."},
   {t:"mcq",id:"3c3",q:"3. Ken invites Nancy to a movie.",o:["True","False"],a:1,compact:true,e:"How about going to a disco with me? → đi nhảy disco, không phải xem phim."},
   {t:"mcq",id:"3c4",q:"4. Anne and Mike are going to see a football game.",o:["True","False"],a:1,compact:true,e:"Oh, sorry. I'm not free on Sunday."},
   {t:"mcq",id:"3c5",q:"5. Wendy can't go to Jack's house.",o:["True","False"],a:0,compact:true,e:"Oh, I'd love to, but I can't tonight. I have too much work to do."}
  ]},
  {sub:"3D · Calling friends: when?",subvi:"Nghe lại: khi nào?",d:"Listen again. Choose the correct answer for each question.",dvi:"Nghe lại và chọn đáp án đúng cho mỗi câu hỏi.",audioTitle:"🎧 Listen:",audio:A2,items:[
   {t:"mcq",id:"3d1",q:"1. When does Bob want to go to the movies?",o:["on the weekend","on Friday morning","on Friday night"],a:2,e:"…would you like to go to a movie on Friday night?"},
   {t:"mcq",id:"3d2",q:"2. When is the party?",o:["on Saturday night","the weekend after next","on Sunday night"],a:0,e:"On Saturday night."},
   {t:"mcq",id:"3d3",q:"3. When does Ken want to go out with Nancy?",o:["on Friday morning","on Friday night","on the weekend"],a:1,e:"I'm calling about Friday night."},
   {t:"mcq",id:"3d4",q:"4. When is the game?",o:["on Sunday night","on Sunday afternoon","on Saturday afternoon"],a:1,e:"There's a football game on Sunday afternoon."},
   {t:"mcq",id:"3d5",q:"5. When is the movie on TV?",o:["Tuesday night","Thursday night","tonight"],a:2,e:"There's a good movie on TV tonight."}
  ]},
  {sub:"3E · Invitations: accept or refuse?",subvi:"Lời mời: nhận lời hay từ chối?",d:"Listen to these invitations. Does each person accept or refuse?",dvi:"Nghe các lời mời. Mỗi người nhận lời hay từ chối?",audioTitle:"🎧 Listen:",audio:A3,items:[
   {t:"mcq",id:"3e1",q:"1. Bobby",o:AR,a:1,compact:true,e:"Oh, I'd love to, but I have to meet my sister for dinner."},
   {t:"mcq",id:"3e2",q:"2. Melissa",o:AR,a:0,compact:true,e:"That sounds great. What time?"},
   {t:"mcq",id:"3e3",q:"3. Jack",o:AR,a:1,compact:true,e:"Oh, sorry. I have to go downtown. I have an appointment."},
   {t:"mcq",id:"3e4",q:"4. Betty",o:AR,a:0,compact:true,e:"Thanks. I'd love to. What time?"},
   {t:"mcq",id:"3e5",q:"5. Ralph",o:AR,a:1,compact:true,e:"Sunday afternoon? I can't. I'm going away for the weekend."},
   {t:"mcq",id:"3e6",q:"6. Jill",o:AR,a:0,compact:true,e:"Friday night? Okay, I'm not doing anything special."}
  ]},
  {sub:"3F · Invitations: what for?",subvi:"Lời mời để làm gì?",d:"Listen again. What is each invitation for?",dvi:"Nghe lại. Mỗi lời mời là để làm gì?",audioTitle:"🎧 Listen:",audio:A3,items:[
   {t:"mcq",id:"3f1",q:"1.",o:["breakfast","dinner","coffee"],a:1,compact:true,e:"…would you like to go out for dinner Thursday?"},
   {t:"mcq",id:"3f2",q:"2.",o:["a concert","a play","a movie"],a:2,compact:true,e:"…would you like to see a movie on Saturday?"},
   {t:"mcq",id:"3f3",q:"3.",o:["coffee","lunch","dinner"],a:0,compact:true,e:"…let's go for coffee after class on Monday."},
   {t:"mcq",id:"3f4",q:"4.",o:["a party","dinner","a barbecue"],a:1,compact:true,e:"…come over to my house for dinner Wednesday?"},
   {t:"mcq",id:"3f5",q:"5.",o:["tennis","a drive","a trip"],a:0,compact:true,e:"…let's play tennis on Sunday afternoon."},
   {t:"mcq",id:"3f6",q:"6.",o:["a walk","a party","shopping"],a:2,compact:true,e:"I'm going shopping Friday night. I need a new dress."}
  ]},
  {sub:"3G · Diane's voicemail",subvi:"Tin nhắn thoại của Diane",d:"Diane is listening to messages on her voicemail. What does each person ask her to do?",dvi:"Diane đang nghe tin nhắn thoại. Mỗi người rủ cô ấy làm gì?",audioTitle:"🎧 Listen:",audio:A4,items:[
   {t:"mcq",id:"3g1",q:"1. Claudio",o:["go shopping","see a play","go for a drive","go dancing","go to the symphony"],a:3,compact:true,e:"Do you want to go dancing on Friday?"},
   {t:"mcq",id:"3g2",q:"2. George",o:["go shopping","see a play","go for a drive","go dancing","go to the symphony"],a:4,compact:true,e:"…would you like to go to the symphony (buổi hòa nhạc giao hưởng)? I have two tickets."},
   {t:"mcq",id:"3g3",q:"3. Mom",o:["go shopping","see a play","go for a drive","go dancing","go to the symphony"],a:1,compact:true,e:"…see your brother in his first play (vở kịch)."},
   {t:"mcq",id:"3g4",q:"4. Michael",o:["go shopping","see a play","go for a drive","go dancing","go to the symphony"],a:2,compact:true,e:"How about if we get together Friday and go for a drive?"},
   {t:"mcq",id:"3g5",q:"5. Betsy",o:["go shopping","see a play","go for a drive","go dancing","go to the symphony"],a:0,compact:true,e:"Do you want to go shopping with me this weekend?"}
  ]},
  {sub:"3H · Accept or refuse? Why?",subvi:"Nhận lời hay từ chối?",d:"Listen to the conversations. Does each person accept or refuse the invitation?",dvi:"Nghe các đoạn hội thoại. Mỗi người nhận lời hay từ chối lời mời?",audioTitle:"🎧 Listen:",audio:A5,items:[
   {t:"mcq",id:"3h1",q:"1. Josh",o:AR,a:1,compact:true,e:"I'd really love to, but I can't. I have a big test tomorrow."},
   {t:"mcq",id:"3h2",q:"2. Rachel",o:AR,a:0,compact:true,e:"The party isn't until Saturday night… I should be able to make it then."},
   {t:"mcq",id:"3h3",q:"3. Jennifer",o:AR,a:0,compact:true,e:"You're right. What time do you want to meet?"},
   {t:"mcq",id:"3h4",q:"4. Andrew",o:AR,a:1,compact:true,e:"I'd love to, but I hurt my leg playing soccer (Bài 21: hurt my leg)."},
   {t:"mcq",id:"3h5",q:"5. Jonah",o:AR,a:0,compact:true,e:"Sure. When?"}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: What do you do for fun?",tvi:"Đọc hiểu: Bạn làm gì để giải trí?",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read the posts",subvi:"Đọc ba bài viết trên diễn đàn",d:"Three people answer the question “What do you do in your free time?”. Read and answer the questions below.",dvi:"Ba người trả lời câu hỏi “Lúc rảnh bạn làm gì?”. Đọc và trả lời các câu hỏi bên dưới."},
  {sub:"💬 Linh, 28 · office worker",d:"I'm a big fan of movies. I spend most of my Friday evenings watching films at the cinema with my husband. I'm really into romantic comedies, but horror movies are not my cup of tea – I can't stand scary scenes! At weekends, I'd rather stay at home and cook than go to crowded shopping malls, so I'm taking a cooking class on Saturday mornings."},
  {sub:"💬 Tuấn, 35 · engineer",d:"I'm crazy about music. I attend at least two concerts a year, and every Friday night I sing karaoke with my colleagues. My wife says I'm a terrible singer, but I don't care! I'm not a big fan of sports, although I sometimes play billiards with my brother. I hate housework, but I always wash the dishes after dinner because my wife does the cooking."},
  {sub:"💬 Mai, 52 · teacher",d:"I'm fond of quiet activities. Every morning I go for a walk in the park, and in the afternoon I do gardening. It helps me reduce stress after work. My grandchildren love browsing the internet, but I can't bear sitting in front of a screen for hours. Next Sunday our whole family is going to have a picnic by the lake."},
  {sub:"Answer the questions",subvi:"Trả lời câu hỏi",items:[
   {t:"mcq",id:"4a",q:"Who goes to the cinema every week?",o:["Linh","Tuấn","Mai"],a:0,compact:true,e:"Linh: I spend most of my Friday evenings watching films at the cinema."},
   {t:"mcq",id:"4b",q:"Who doesn't like sitting in front of a screen?",o:["Linh","Tuấn","Mai"],a:2,compact:true,e:"Mai: I can't bear sitting in front of a screen for hours."},
   {t:"mcq",id:"4c",q:"Who isn't very good at singing?",o:["Linh","Tuấn","Mai"],a:1,compact:true,e:"Tuấn: My wife says I'm a terrible singer."},
   {t:"mcq",id:"4d",q:"What kind of movies doesn't Linh like?",o:["romantic comedies","horror movies","action movies"],a:1,e:"…horror movies are not my cup of tea."},
   {t:"mcq",id:"4e",q:"Why is Linh taking a cooking class?",o:["She'd rather cook than go to shopping malls.","Her husband can't cook.","She wants to be a chef."],a:0,e:"I'd rather stay at home and cook than go to crowded shopping malls."},
   {t:"mcq",id:"4f",q:"Which housework does Tuấn do?",o:["He does the cooking.","He washes the dishes.","He does the laundry."],a:1,e:"I always wash the dishes after dinner (wash the dishes – Bài 18)."},
   {t:"mcq",id:"4g",q:"Tuấn is crazy about sports.",o:["True","False"],a:1,compact:true,e:"Sai: I'm not a big fan of sports."},
   {t:"mcq",id:"4h",q:"Gardening helps Mai reduce stress.",o:["True","False"],a:0,compact:true,e:"Đúng: It helps me reduce stress after work."},
   {t:"mcq",id:"4i",q:"Mai's family had a picnic last Sunday.",o:["True","False"],a:1,compact:true,e:"Sai: Next Sunday… is going to have a picnic (chủ nhật tới, chưa diễn ra)."}
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["until midnight.","browse the internet","I often"],ans:"I often browse the internet until midnight.",e:"browse the internet / until / midnight."},
   {t:"order",id:"5b",w:["reduce stress.","Doing gardening","helps me"],ans:"Doing gardening helps me reduce stress.",e:"V-ing làm chủ ngữ: Doing gardening… help + sb + V."},
   {t:"order",id:"5c",w:["a cooking class.","I'm going to","to take","invite her"],ans:"I'm going to invite her to take a cooking class.",e:"invite sb to + V = mời ai làm gì."},
   {t:"order",id:"5d",w:["at the end of the year.","attend a concert","We will"],ans:"We will attend a concert at the end of the year.",e:"we / attend a concert / end of the year."},
   {t:"order",id:"5e",w:["cup of tea.","Horror movies are","not my"],ans:"Horror movies are not my cup of tea.",e:"be not my cup of tea."},
   {t:"order",id:"5f",w:["than go out","stay at home","tonight.","I'd rather"],ans:"I'd rather stay at home than go out tonight.",e:"would rather + V + than + V."},
   {t:"order",id:"5g",w:["singing karaoke.","about","My sister is crazy"],ans:"My sister is crazy about singing karaoke.",e:"be crazy about + V-ing."},
   {t:"order",id:"5h",w:["every weekend.","playing billiards","three hours","He spends"],ans:"He spends three hours playing billiards every weekend.",e:"spend + time + V-ing."}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Let's hang out this weekend!",subvi:"Cuối tuần đi chơi nhé!",d:"Nam and Hoa are talking about their free time. Each line has TWO gaps. Write the two missing words in order, separated by a comma (e.g. fan, of). Tap 💡 for a hint.",dvi:"Nam và Hoa nói chuyện về thời gian rảnh. Mỗi câu có HAI chỗ trống. Viết 2 từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy (ví dụ: fan, of). Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Nam: What do you usually (1) ____ in your free (2) ____, Hoa?",ans:alt("do, time"),hint:"(1) làm · (2) thời gian",e:"What do you usually do in your free time?"},
   {t:"type",id:"6b",q:"Hoa: I'm really (1) ____ watching movies. I'm a big (2) ____ of Marvel films.",ans:alt("into, fan"),hint:"(1) be ___ = mê · (2) người hâm mộ",e:"I'm really into watching movies. I'm a big fan of Marvel films."},
   {t:"type",id:"6c",q:"Nam: Me too! Do you (1) ____ staying at home (2) ____ going out?",ans:alt("prefer, or"),hint:"(1) thích hơn · (2) hay (lựa chọn)",e:"Do you prefer staying at home or going out?"},
   {t:"type",id:"6d",q:"Hoa: I'd (1) ____ go out (2) ____ stay at home, since I sit at a desk all week.",ans:alt("rather, than"),hint:"(1) would ___ · (2) hơn là",e:"I'd rather go out than stay at home."},
   {t:"type",id:"6e",q:"Nam: Would you (1) ____ to (2) ____ a rock concert with me on Saturday?",ans:alt("like, {attend|see}"),hint:"(1) Would you ___ to…? · (2) tham dự",e:"Would you like to attend a rock concert with me on Saturday?"},
   {t:"type",id:"6f",q:"Hoa: Hmm, rock music is not my cup of (1) ____. I can't (2) ____ loud music.",ans:alt("tea, {stand|bear}"),hint:"(1) cup of ___ · (2) chịu nổi",e:"Rock music is not my cup of tea. I can't stand loud music."},
   {t:"type",id:"6g",q:"Nam: OK. How (1) ____ singing karaoke instead? Or (2) ____ don't we have a picnic?",ans:alt("about, why"),hint:"(1) How ___ + V-ing? · (2) ___ don't we…?",e:"How about singing karaoke instead? Or why don't we have a picnic?"},
   {t:"type",id:"6h",q:"Hoa: A picnic! That (1) ____ great. I'd (2) ____ to!",ans:alt("sounds, love"),hint:"(1) nghe có vẻ · (2) rất muốn",e:"That sounds great. I'd love to!"}
  ]}
 ]},

 {id:"p7",c:"pink",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích: hỏi sở thích, mời, nhận lời, từ chối, gợi ý",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"7B · From love to hate",subvi:"Từ “rất thích” đến “ghét”: nói thay cho like / don't like",d:"Use these instead of always saying “like” and “don't like”.",dvi:"Dùng các cách nói này thay vì lúc nào cũng nói “like” và “don't like”.",table:{head:["Mức độ","Expression","Ví dụ"],rows:SCALE}},
  {sub:"7C · Like or dislike?",subvi:"Nghe: người nói thích hay không thích?",d:"Tap 🔊 and choose what you hear.",dvi:"Bấm 🔊, nghe và chọn đáp án.",noPrompt:true,items:[
   {t:"mcq",id:"7c1",say:"I'm really into jazz music.",q:"",o:LD,a:0,compact:true,e:"I'm really into jazz music."},
   {t:"mcq",id:"7c2",say:"I can't stand reality shows on TV.",q:"",o:LD,a:1,compact:true,e:"I can't stand reality shows on TV."},
   {t:"mcq",id:"7c3",say:"My dad is keen on playing chess.",q:"",o:LD,a:0,compact:true,e:"My dad is keen on playing chess."},
   {t:"mcq",id:"7c4",say:"Camping is not really my cup of tea.",q:"",o:LD,a:1,compact:true,e:"Camping is not really my cup of tea."},
   {t:"mcq",id:"7c5",say:"She's crazy about Korean dramas.",q:"",o:LD,a:0,compact:true,e:"She's crazy about Korean dramas."},
   {t:"mcq",id:"7c6",say:"I'm not a big fan of video games.",q:"",o:LD,a:1,compact:true,e:"I'm not a big fan of video games."}
  ]},
  {sub:"7D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"You want to invite a colleague to a concert on Saturday.",qvi:"Bạn muốn mời một đồng nghiệp đi xem hòa nhạc vào thứ Bảy.",o:["You go to a concert Saturday.","Would you like to go to a concert with me on Saturday?","Concert, yes?"],a:1,e:"Would you like to + V…? = Bạn có muốn…?"},
   {t:"mcq",id:"7d2",q:"A friend invites you to a horror movie. You hate horror movies.",qvi:"Bạn bè rủ đi xem phim kinh dị. Bạn rất ghét phim kinh dị.",o:["No. Horror is bad.","Sorry, horror movies aren't really my cup of tea. How about a comedy instead?","I can't stand you."],a:1,e:"Từ chối lịch sự + gợi ý khác: How about… instead?"},
   {t:"mcq",id:"7d3",q:"Your friend invites you to sing karaoke on Friday. You'd love to go.",qvi:"Bạn bè rủ đi hát karaoke tối thứ Sáu. Bạn rất muốn đi.",o:["That sounds great! I'd love to.","I love.","Yes, I do."],a:0,e:"Nhận lời: That sounds great! I'd love to."},
   {t:"mcq",id:"7d4",q:"Your colleague asks what you do at weekends. You love going for walks.",qvi:"Đồng nghiệp hỏi bạn làm gì vào cuối tuần. Bạn rất thích đi dạo.",o:["I am walk.","I'm really into going for walks in the park.","Weekend is walk."],a:1,e:"be into + V-ing."},
   {t:"mcq",id:"7d5",q:"Friends invite you to play billiards tonight, but you have a class.",qvi:"Bạn bè rủ chơi bi-a tối nay, nhưng bạn có lớp học.",o:["I'm afraid I can't. I have a class at that time. Maybe some other time?","No, I can't play.","I'm not free. Bye."],a:0,e:"I'm afraid I can't… Maybe some other time? = từ chối lịch sự."}
  ]}
 ]},

 {id:"p8",c:"lav",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"I'm keen in watching horror movies.",bad:2,fix:"I'm keen on watching horror movies.",e:"be keen on, không dùng in."},
   {t:"err",id:"8a2",s:"She is fond to singing karaoke.",bad:3,fix:"She is fond of singing karaoke.",e:"be fond of + V-ing."},
   {t:"err",id:"8a3",s:"I can't stand wait in long queues.",bad:3,fix:"I can't stand waiting in long queues.",e:"can't stand + V-ing."},
   {t:"err",id:"8a4",s:"I'd rather staying at home than go out.",bad:2,fix:"I'd rather stay at home than go out.",e:"would rather + V nguyên mẫu."},
   {t:"err",id:"8a5",s:"My husband is crazy for football.",bad:4,fix:"My husband is crazy about football.",e:"be crazy about."},
   {t:"err",id:"8a6",s:"Horror movies are not my cup of coffee.",bad:7,fix:"Horror movies are not my cup of tea.",e:"Thành ngữ cố định: not my cup of tea."},
   {t:"err",id:"8a7",s:"I prefer watching movies than reading books.",bad:4,fix:"I prefer watching movies to reading books.",e:"prefer A to B (không dùng than)."},
   {t:"err",id:"8a8",s:"He spends two hours to browse the internet every night.",bad:4,fix:"He spends two hours browsing the internet every night.",e:"spend + time + V-ing (không dùng to + V)."}
  ]},
  {sub:"8B · would rather or prefer?",subvi:"Phân biệt would rather … than / prefer … to",d:"would rather + V + than + V · prefer + V-ing / noun + to + V-ing / noun",dvi:"would rather + động từ nguyên mẫu + than · prefer + V-ing / danh từ + to",items:[
   {t:"mcq",id:"8b1",q:"I'd rather ___ a movie at home than go to the cinema.",o:["watch","watching","to watch"],a:0,e:"would rather + V nguyên mẫu."},
   {t:"mcq",id:"8b2",q:"I prefer ___ a movie at home.",o:["watch","watching","watched"],a:1,e:"prefer + V-ing (hoặc prefer to + V)."},
   {t:"mcq",id:"8b3",q:"She prefers tea ___ coffee.",o:["than","to","of"],a:1,e:"prefer A to B."},
   {t:"mcq",id:"8b4",q:"We'd rather have a picnic ___ go shopping.",o:["to","than","from"],a:1,e:"would rather A than B."},
   {t:"mcq",id:"8b5",q:"___ you rather sing karaoke or play billiards tonight?",o:["Do","Would","Are"],a:1,e:"Would you rather A or B? = Bạn thích A hay B hơn?"},
   {t:"mcq",id:"8b6",q:"My husband prefers ___ football on TV to going out.",o:["watching","watch","to watch"],a:0,e:"prefer V-ing to V-ing."}
  ]},
  {sub:"8C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"Would you like to go to a concert with me this Saturday?",q:"",o:["I'd love to! What time does it start?","Yes, I would like.","Concert is good."],a:0,e:"Nhận lời và hỏi thêm: I'd love to! What time…?"},
   {t:"mcq",id:"8c2",who:"Colleague",line:"What do you do for fun at weekends?",q:"",o:["Yes, I have fun.","I'm really into hiking. I usually go with my brother.","Weekends are fun."],a:1,e:"Answer + thêm chi tiết (Who / Where…)."},
   {t:"mcq",id:"8c3",who:"Friend",line:"Are you a fan of K-pop?",q:"",o:["No, I'm not a fan. It's not really my cup of tea.","No, I don't fan.","I'm fan K-pop not."],a:0,e:"It's not really my cup of tea = nhẹ nhàng, lịch sự."},
   {t:"mcq",id:"8c4",who:"Friend",line:"Let's sing karaoke tonight!",q:"",o:["I can't stand you.","I'm afraid I can't. I have to work late. How about Friday instead?","Karaoke no."],a:1,e:"Từ chối + lý do + gợi ý ngày khác."},
   {t:"mcq",id:"8c5",who:"New colleague",line:"Do you prefer staying at home or going out?",q:"",o:["Yes, I prefer.","I'd rather go out because I sit at home all week. For example, I often go for a walk by the lake.","Going out at home."],a:1,e:"Answer + Reason + Example."}
  ]},
  {sub:"8D · Writing",subvi:"Viết đoạn văn",d:"Write 60–90 words: What do you do in your free time? Who with? When? Why? What don't you like doing? Use Answer + Reason + Example and at least FIVE different expressions (not only “like / don't like”). Your teacher will mark this part.",dvi:"Viết 60–90 từ: Lúc rảnh bạn làm gì? Với ai? Khi nào? Vì sao? Bạn không thích làm gì? Dùng Answer + Reason + Example và ít nhất NĂM cách nói khác nhau (không chỉ “like / don't like”). Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Answer + Reason + Example · Trả lời + lý do + ví dụ","5 different expressions (big fan of, into, keen on, can't stand, not my cup of tea…) · 5 cách nói khác nhau","Correct form: V-ing after fond of / keen on / can't stand · Dùng đúng V-ing","would rather + V + than + V · Dùng đúng would rather","Say who and when · Nói với ai và khi nào"],model:"In my free time, I'm really into watching movies. I usually watch comedies with my husband on Friday nights because they help me relax after a long week. I'm also a big fan of singing karaoke, so I often go with my colleagues. At weekends, I'd rather go for a walk in the park than browse the internet. For example, last Sunday we had a picnic by the lake. However, horror movies are not my cup of tea, and I can't stand crowded shopping malls."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Don't say “like”!",subvi:"Nói lại câu bằng 2 cách khác, không dùng like / don't like",d:"Listen to the sentence. Say it again in TWO other ways without “like” or “don't like”. Record yourself, then tap “See examples”.",dvi:"Nghe câu mẫu. Nói lại câu đó bằng HAI cách khác, không dùng “like” hay “don't like”. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9a1",say:"I like watching movies.",q:"“I like watching movies.”",model:["I'm a big fan of watching movies.","I'm really into watching movies."]},
   {t:"speak",id:"9a2",say:"I like singing karaoke very much.",q:"“I like singing karaoke very much.”",model:["I'm crazy about singing karaoke.","I love singing karaoke."]},
   {t:"speak",id:"9a3",say:"My mum likes doing gardening.",q:"“My mum likes doing gardening.”",model:["My mum is fond of doing gardening.","My mum is keen on doing gardening."]},
   {t:"speak",id:"9a4",say:"I don't like horror movies.",q:"“I don't like horror movies.”",model:["Horror movies are not my cup of tea.","I'm not a big fan of horror movies."]},
   {t:"speak",id:"9a5",say:"I really don't like waiting in long queues.",q:"“I really don't like waiting in long queues.”",model:["I can't stand waiting in long queues.","I can't bear waiting in long queues."]},
   {t:"speak",id:"9a6",say:"I like staying at home more than going out.",q:"“I like staying at home more than going out.”",model:["I'd rather stay at home than go out.","I prefer staying at home to going out."]}
  ]},
  {sub:"9B · Speak out loud",subvi:"Nói thành tiếng",d:"Read the situation and say your answer out loud. Tap ⏺ Record to record yourself, listen again, then tap “See examples”. Your teacher will listen to your recordings.",dvi:"Đọc tình huống, nói câu trả lời thành tiếng. Bấm ⏺ Record để thu giọng, nghe lại, rồi bấm \"See examples\" để xem câu mẫu. Giáo viên sẽ nghe bài ghi âm của bạn.",items:[
   {t:"speak",id:"9b1",q:"Talk about 3 things you love doing. Use 3 DIFFERENT expressions.",qvi:"Nói về 3 việc bạn rất thích làm. Dùng 3 cách nói KHÁC nhau.",model:["I'm crazy about singing karaoke, I'm really into watching Korean dramas, and I'm fond of cooking for my family.","I'm a big fan of movies. I'm also keen on going for a walk after dinner, and I enjoy hanging out with my friends at weekends."]},
   {t:"speak",id:"9b2",q:"Talk about 2 things you don't like. Don't say “don't like”!",qvi:"Nói về 2 việc bạn không thích. Không được nói “don't like”!",model:["Horror movies are not my cup of tea, and I can't stand waking up early on Sundays.","I'm not a big fan of shopping malls because they're so crowded, and I can't bear doing the housework."]},
   {t:"speak",id:"9b3",q:"Invite a friend to hang out with you this weekend. Say where and when.",qvi:"Rủ một người bạn đi chơi cuối tuần này. Nói rõ đi đâu, khi nào.",model:["Would you like to go to the cinema with me on Saturday evening? There's a new Marvel movie.","Why don't we have a picnic by the lake on Sunday morning? The weather will be nice."]},
   {t:"speak",id:"9b4",q:"Your friend invites you to play billiards, but you can't. Say no politely, give a reason and suggest something else.",qvi:"Bạn bè rủ chơi bi-a nhưng bạn không đi được. Từ chối lịch sự, nêu lý do và gợi ý việc khác.",model:["I'm afraid I can't. I have a class at that time. How about going for a coffee on Sunday instead?","Sorry, I'm not a big fan of billiards. Why don't we sing karaoke instead?"]},
   {t:"speak",id:"9b5",who:"Friend",line:"Would you like to go to a concert with me on Friday?",linevi:"Bạn có muốn đi xem hòa nhạc với mình vào thứ Sáu không?",q:"Accept the invitation and ask one question.",qvi:"Nhận lời và hỏi thêm một câu.",model:["That sounds great! I'd love to. What time does it start?","Sure, I'd love to! Who's playing?"]},
   {t:"speak",id:"9b6",q:"Describe a friend and say what you like doing together.",qvi:"Tả một người bạn và nói hai bạn thích làm gì cùng nhau (ôn Bài 16).",model:["My best friend Lan is tall and slim with long straight hair. She's very funny and friendly. We're both crazy about K-pop, so we often attend concerts together.","My friend Minh is a bit chubby and very kind. We're keen on playing billiards, and we hang out every Friday night."]}
  ]},
  {sub:"9C · Give longer answers",subvi:"Trả lời dài hơn: Answer + Reason + Example",d:"Answer each question with Answer + Reason + Example. Record yourself, then tap “See examples”.",dvi:"Trả lời mỗi câu hỏi theo công thức: Trả lời + Lý do + Ví dụ. Thu âm, rồi bấm “See examples”.",items:[
   {t:"speak",id:"9c1",say:"What do you do in your free time?",q:"What do you do in your free time?",model:["I usually watch movies with my husband, because it helps me relax after work. For example, we often watch comedy movies on Netflix at weekends."]},
   {t:"speak",id:"9c2",say:"What do you do for fun on weekends?",q:"What do you do for fun on weekends?",model:["I'm really into going for walks. It keeps me healthy and I can enjoy the fresh air. For example, last Sunday I walked around West Lake with my sister."]},
   {t:"speak",id:"9c3",say:"Do you prefer staying at home or going out? Why?",q:"Do you prefer staying at home or going out? Why?",model:["I'd rather go out than stay at home, since I sit at a desk all week. For example, I often hang out with my friends at a coffee shop on Saturday afternoons."]},
   {t:"speak",id:"9c4",say:"What do you usually do when you feel stressed or tired?",q:"What do you usually do when you feel stressed or tired?",model:["I often listen to music with my headphones on. It calms me down. For example, I listen to ballads before I go to bed."]}
  ]},
  {sub:"9D · Say it in English",subvi:"Nói câu bằng tiếng Anh",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",dvi:"Đọc câu tiếng Việt, nói to câu đó bằng tiếng Anh và thu âm. Sau đó bấm “See examples” để kiểm tra.",items:[
   {t:"speak",id:"9d1",q:"Tôi rất mê hát karaoke với đồng nghiệp.",model:["I'm crazy about singing karaoke with my colleagues."]},
   {t:"speak",id:"9d2",q:"Phim kinh dị không phải gu của tôi.",model:["Horror movies are not my cup of tea."]},
   {t:"speak",id:"9d3",q:"Tôi thích ở nhà hơn là đi ra ngoài.",model:["I'd rather stay at home than go out.","I prefer staying at home to going out."]},
   {t:"speak",id:"9d4",q:"Bạn có muốn đi dã ngoại với tôi vào Chủ nhật không?",model:["Would you like to have a picnic with me on Sunday?","Do you want to go on a picnic with me on Sunday?"]},
   {t:"speak",id:"9d5",q:"Tôi không chịu nổi việc làm việc nhà vào cuối tuần.",model:["I can't stand doing housework at weekends."]},
   {t:"speak",id:"9d6",q:"Tôi dành hai tiếng lướt mạng mỗi tối.",model:["I spend two hours browsing the internet every evening."]},
   {t:"speak",id:"9d7",q:"Anh ấy là fan bóng đá, nhưng anh ấy không thích chơi cầu lông lắm.",model:["He's a big football fan, but he isn't a big fan of playing badminton.","He's crazy about football, but he's not really into badminton."]},
   {t:"speak",id:"9d8",q:"Tiếc là tôi không đi được. Hay mình đi dạo nhé?",model:["I'm afraid I can't. How about going for a walk instead?","Sorry, I can't. Why don't we go for a walk instead?"]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["22"] = { id:"22", title:"Lesson 22: Entertainment", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|browse the internet": "lessons/22/tts/73a5fa45a739.m.mp3",
"0|i often browse the internet until midnight.": "lessons/22/tts/bb6f695d08ee.m.mp3",
"0|watch a movie": "lessons/22/tts/a5ae74e0fac6.m.mp3",
"0|let's watch a movie at the cinema tonight.": "lessons/22/tts/3b95e454fc12.m.mp3",
"0|have a picnic": "lessons/22/tts/143fa1cfa3f7.m.mp3",
"0|we had a picnic in the park last sunday.": "lessons/22/tts/9dffda05624c.m.mp3",
"0|go for a walk": "lessons/22/tts/b8e8d50a4fe0.m.mp3",
"0|i go for a walk after dinner every evening.": "lessons/22/tts/f048ed94317a.m.mp3",
"0|hang out with friends": "lessons/22/tts/7bbac12a28e4.m.mp3",
"0|i usually hang out with my friends at weekends.": "lessons/22/tts/1b19cffe0a56.m.mp3",
"0|sing karaoke": "lessons/22/tts/7fb7d4516b75.m.mp3",
"0|my colleagues and i love singing karaoke on friday nights.": "lessons/22/tts/33edca98c7ea.m.mp3",
"0|attend a concert": "lessons/22/tts/424ad63039ea.m.mp3",
"0|we're going to attend a concert at the end of the year.": "lessons/22/tts/7b2491cc3ce6.m.mp3",
"0|do gardening": "lessons/22/tts/3282cc490271.m.mp3",
"0|my mum does gardening to reduce stress.": "lessons/22/tts/600dd6745632.m.mp3",
"0|take a cooking class": "lessons/22/tts/a469ce84577f.m.mp3",
"0|she's taking a cooking class on saturday mornings.": "lessons/22/tts/859a6773f52b.m.mp3",
"0|play billiards": "lessons/22/tts/60ed2b620f4a.m.mp3",
"0|my dad plays billiards with his friends every friday.": "lessons/22/tts/f19451cead39.m.mp3",
"0|i enjoy singing karaoke with my colleagues.": "lessons/22/tts/0a7075c3ac83.m.mp3",
"0|i am a big fan of doraemon.": "lessons/22/tts/d0ef71de1a60.m.mp3",
"0|she is fond of cooking.": "lessons/22/tts/88253a1a5613.m.mp3",
"0|he is keen on playing billiards.": "lessons/22/tts/b53ea22e1f8e.m.mp3",
"0|he is crazy about zendaya in spider-man!": "lessons/22/tts/99171045048c.m.mp3",
"0|i'm really into watching romantic films.": "lessons/22/tts/9eeb41a5c8e2.m.mp3",
"0|i'd rather stay at home than go out.": "lessons/22/tts/2810f41152c4.m.mp3",
"0|i prefer watching movies at home.": "lessons/22/tts/a2bed4816a31.m.mp3",
"0|ballad music is not my cup of tea.": "lessons/22/tts/87d7d77aa10a.m.mp3",
"0|i'm not a big fan of horror movies.": "lessons/22/tts/2b81b2acae20.m.mp3",
"0|i can't stand waiting in long queues.": "lessons/22/tts/565243b2fbb2.m.mp3",
"0|she dislikes waking up early.": "lessons/22/tts/6b20f16f5eb6.m.mp3",
"0|i spend 3 hours working on my laptop.": "lessons/22/tts/50fc4f69a958.m.mp3",
"0|she spends 10 million dong on her new phone.": "lessons/22/tts/60a568f79195.m.mp3",
"0|i usually watch movies with my husband.": "lessons/22/tts/d5956a61b548.m.mp3",
"0|because it helps me relax after work.": "lessons/22/tts/cf60886e68fc.m.mp3",
"0|for example, we often watch comedy movies on netflix at weekends.": "lessons/22/tts/79306161cc52.m.mp3",
"0|what do you usually do in your free time?": "lessons/22/tts/d6ed4345c7a5.m.mp3",
"1|i'm really into watching movies.": "lessons/22/tts/c0a2b3e5f240.f.mp3",
"0|do you prefer staying at home or going out? why?": "lessons/22/tts/23262894e2d7.m.mp3",
"1|i'd rather stay at home than go out, since i'm usually tired after work.": "lessons/22/tts/ab5c8dbfb0d7.f.mp3",
"0|who do you usually spend your free time with?": "lessons/22/tts/0f7b6e9ae719.m.mp3",
"1|i always spend my free time eating out with my family.": "lessons/22/tts/d3c5b759dc88.f.mp3",
"0|what do you usually do when you feel stressed or tired?": "lessons/22/tts/09b02d9e9f8e.m.mp3",
"1|i often go for a walk with my dog. for example, i walk around the lake near my house.": "lessons/22/tts/2afca18f03e0.f.mp3",
"0|what do you like doing in your free time?": "lessons/22/tts/b453849ab475.m.mp3",
"0|what do you do for fun at weekends?": "lessons/22/tts/1a4788eb804d.m.mp3",
"0|are you a fan of k-pop?": "lessons/22/tts/31fc6076f24d.m.mp3",
"0|i'm really into romantic movies.": "lessons/22/tts/49e8ee247241.m.mp3",
"0|it's not my cup of tea.": "lessons/22/tts/bdaa3aec21e4.m.mp3",
"0|would you like to go to the cinema with me?": "lessons/22/tts/a594405a7a01.m.mp3",
"0|that sounds great! i'd love to.": "lessons/22/tts/30539145ec91.m.mp3",
"0|i'm afraid i can't. i have a class at that time.": "lessons/22/tts/eb29fa32dedf.m.mp3",
"0|sorry, i don't really like horror movies.": "lessons/22/tts/1bcee4c6afaa.m.mp3",
"0|how about going for a walk instead?": "lessons/22/tts/211977faa7e2.m.mp3",
"0|why don't we sing karaoke on friday?": "lessons/22/tts/62282bc9683a.m.mp3",
"0|maybe some other time.": "lessons/22/tts/fa83ad1927ca.m.mp3",
"0|karaoke": "lessons/22/tts/33cb3b0c056d.m.mp3",
"0|picnic": "lessons/22/tts/93513d30a27e.m.mp3",
"0|concert": "lessons/22/tts/38515544f003.m.mp3",
"0|gardening": "lessons/22/tts/5d77932ef100.m.mp3",
"0|billiards": "lessons/22/tts/12a02d77e720.m.mp3",
"0|internet": "lessons/22/tts/baca11ba92a5.m.mp3",
"0|i'm a big fan of horror movies.": "lessons/22/tts/7229ce6aa522.m.mp3",
"0|singing karaoke is not my cup of tea.": "lessons/22/tts/7f7aa33c43ab.m.mp3",
"0|i'd rather go for a walk than browse the internet.": "lessons/22/tts/168a68bb5193.m.mp3",
"0|my lazy brother would rather lie on the sofa than do the housework.": "lessons/22/tts/17b305a17350.m.mp3",
"0|i'm not a big fan of shopping because clothes are so expensive these days.": "lessons/22/tts/8c9062e6876e.m.mp3",
"0|i'm a big fan of doraemon.": "lessons/22/tts/cb67a11058e4.m.mp3",
"0|he's keen on playing billiards.": "lessons/22/tts/023a06a63080.m.mp3",
"0|he's crazy about zendaya in spider-man!": "lessons/22/tts/78c6020f54fd.m.mp3",
"0|i prefer watching movies at home to going to the cinema.": "lessons/22/tts/1407a4338021.m.mp3",
"0|i spend three hours working on my laptop.": "lessons/22/tts/0210f7c2cef8.m.mp3",
"0|i'm really into jazz music.": "lessons/22/tts/3e43d406a0c9.m.mp3",
"0|i can't stand reality shows on tv.": "lessons/22/tts/90a944067228.m.mp3",
"0|my dad is keen on playing chess.": "lessons/22/tts/b5da4854effb.m.mp3",
"0|camping is not really my cup of tea.": "lessons/22/tts/9e59a1abac15.m.mp3",
"0|she's crazy about korean dramas.": "lessons/22/tts/c394f6eb8ea1.m.mp3",
"0|i'm not a big fan of video games.": "lessons/22/tts/9e625d0fba81.m.mp3",
"0|i'm keen on watching horror movies.": "lessons/22/tts/b3f7619e24bc.m.mp3",
"0|she is fond of singing karaoke.": "lessons/22/tts/8f54a0c0cdc4.m.mp3",
"0|my husband is crazy about football.": "lessons/22/tts/4c6c6da23e75.m.mp3",
"0|horror movies are not my cup of tea.": "lessons/22/tts/9df215bf35ba.m.mp3",
"0|i prefer watching movies to reading books.": "lessons/22/tts/81b0e466b18f.m.mp3",
"0|he spends two hours browsing the internet every night.": "lessons/22/tts/1cfeb7ab4e4c.m.mp3",
"0|in my free time, i'm really into watching movies. i usually watch comedies with my husband on friday nights because they help me relax after a long week. i'm also a big fan of singing karaoke, so i often go with my colleagues. at weekends, i'd rather go for a walk in the park than browse the internet. for example, last sunday we had a picnic by the lake. however, horror movies are not my cup of tea, and i can't stand crowded shopping malls.": "lessons/22/tts/d698e9c1e441.m.mp3",
"0|i like watching movies.": "lessons/22/tts/7fb1cd804daf.m.mp3",
"0|i'm a big fan of watching movies.": "lessons/22/tts/19497d07534c.m.mp3",
"0|i'm really into watching movies.": "lessons/22/tts/06e1e66fd223.m.mp3",
"0|i like singing karaoke very much.": "lessons/22/tts/c7be14f41c5a.m.mp3",
"0|i'm crazy about singing karaoke.": "lessons/22/tts/9ae1935ac809.m.mp3",
"0|i love singing karaoke.": "lessons/22/tts/381cc8592d4a.m.mp3",
"0|my mum likes doing gardening.": "lessons/22/tts/a1dfc64f14ec.m.mp3",
"0|my mum is fond of doing gardening.": "lessons/22/tts/39503395c48a.m.mp3",
"0|my mum is keen on doing gardening.": "lessons/22/tts/06d7a1731961.m.mp3",
"0|i don't like horror movies.": "lessons/22/tts/3a7c628b9791.m.mp3",
"0|i really don't like waiting in long queues.": "lessons/22/tts/226254787e04.m.mp3",
"0|i can't bear waiting in long queues.": "lessons/22/tts/688d4825b43a.m.mp3",
"0|i like staying at home more than going out.": "lessons/22/tts/f43dadc33613.m.mp3",
"0|i prefer staying at home to going out.": "lessons/22/tts/618d9ad0c074.m.mp3",
"0|i'm crazy about singing karaoke, i'm really into watching korean dramas, and i'm fond of cooking for my family.": "lessons/22/tts/e01ca572c0fb.m.mp3",
"0|i'm a big fan of movies. i'm also keen on going for a walk after dinner, and i enjoy hanging out with my friends at weekends.": "lessons/22/tts/37cc52d37da3.m.mp3",
"0|horror movies are not my cup of tea, and i can't stand waking up early on sundays.": "lessons/22/tts/d68a1d31bc7f.m.mp3",
"0|i'm not a big fan of shopping malls because they're so crowded, and i can't bear doing the housework.": "lessons/22/tts/aa09ac50918c.m.mp3",
"0|would you like to go to the cinema with me on saturday evening? there's a new marvel movie.": "lessons/22/tts/3e28c5849547.m.mp3",
"0|why don't we have a picnic by the lake on sunday morning? the weather will be nice.": "lessons/22/tts/733d0846b26b.m.mp3",
"0|i'm afraid i can't. i have a class at that time. how about going for a coffee on sunday instead?": "lessons/22/tts/182cd736ee12.m.mp3",
"0|sorry, i'm not a big fan of billiards. why don't we sing karaoke instead?": "lessons/22/tts/236c0dbdd427.m.mp3",
"0|that sounds great! i'd love to. what time does it start?": "lessons/22/tts/1ed90f483a20.m.mp3",
"0|sure, i'd love to! who's playing?": "lessons/22/tts/b373bdc6db50.m.mp3",
"0|my best friend lan is tall and slim with long straight hair. she's very funny and friendly. we're both crazy about k-pop, so we often attend concerts together.": "lessons/22/tts/ec5d7b2e691e.m.mp3",
"0|my friend minh is a bit chubby and very kind. we're keen on playing billiards, and we hang out every friday night.": "lessons/22/tts/3aeeac16ca72.m.mp3",
"0|what do you do in your free time?": "lessons/22/tts/7671a1a45bb3.m.mp3",
"0|i usually watch movies with my husband, because it helps me relax after work. for example, we often watch comedy movies on netflix at weekends.": "lessons/22/tts/8510e671676e.m.mp3",
"0|what do you do for fun on weekends?": "lessons/22/tts/feeb07b99c63.m.mp3",
"0|i'm really into going for walks. it keeps me healthy and i can enjoy the fresh air. for example, last sunday i walked around west lake with my sister.": "lessons/22/tts/3a24b9c7d7a1.m.mp3",
"0|i'd rather go out than stay at home, since i sit at a desk all week. for example, i often hang out with my friends at a coffee shop on saturday afternoons.": "lessons/22/tts/8ec30120e7dc.m.mp3",
"0|i often listen to music with my headphones on. it calms me down. for example, i listen to ballads before i go to bed.": "lessons/22/tts/238133c0f7e7.m.mp3",
"0|i'm crazy about singing karaoke with my colleagues.": "lessons/22/tts/ebf453244481.m.mp3",
"0|would you like to have a picnic with me on sunday?": "lessons/22/tts/5487b4e64f2a.m.mp3",
"0|do you want to go on a picnic with me on sunday?": "lessons/22/tts/2b9a4fd9a65c.m.mp3",
"0|i can't stand doing housework at weekends.": "lessons/22/tts/4ac964288e53.m.mp3",
"0|i spend two hours browsing the internet every evening.": "lessons/22/tts/e26063b915ff.m.mp3",
"0|he's a big football fan, but he isn't a big fan of playing badminton.": "lessons/22/tts/7b8053a56651.m.mp3",
"0|he's crazy about football, but he's not really into badminton.": "lessons/22/tts/9aa9fe9aa226.m.mp3",
"0|i'm afraid i can't. how about going for a walk instead?": "lessons/22/tts/d399a8a3f585.m.mp3",
"0|sorry, i can't. why don't we go for a walk instead?": "lessons/22/tts/b37373c96844.m.mp3"
});
/* TTS-CLIPS-END */
