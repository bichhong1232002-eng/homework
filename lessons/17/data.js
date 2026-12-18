/* ====== DỮ LIỆU BÀI 17 · SEASONS AND WEATHER ======
   Slide: 4 mùa, từ vựng thời tiết, "What's the weather like?", "What do you usually do in ...?", role play, can / can't.
   Bài tập cô gửi: Vocabulary check, Making sentences, Reading "Weather and Clothes", Speaking, Writing.
   Phần nghe: dùng file A2_weather_forecast.mp3 + bài tập PDF (British Council "Weather forecast"); bỏ bài nghe Laura. */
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

/* Riêng bài 17: giữ nguyên các đoạn văn của bài Reading */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=17(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-17")) return;
  const st = document.createElement("style"); st.id = "theme-17";
  st.textContent = "@import url('https://fonts.googleapis.com/css2?family=Playwrite+US+Modern:wght@100..400&display=swap');" +
    "p{white-space:pre-line}input[placeholder^='Type']::placeholder{color:transparent}ul.check input[type=checkbox]{display:none}ul.check li label::before{content:'\\1F338';margin-right:8px}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}" +
    "#p4 .pbody>.sub:first-child h3{text-align:center;font-size:30px;margin:6px 0 10px}" +
    "#p4 .pbody>.sub:first-child p{font-family:'Playwrite US Modern','Segoe Script','Comic Sans MS',cursive;color:#14213d;font-size:19px;line-height:2;font-weight:400}" +
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)){background:linear-gradient(135deg,#ffe29a,#ffc6d9);border:3px solid #ff8fab;border-radius:18px;box-shadow:0 6px 18px rgba(255,120,150,.3);padding:14px 16px}" +
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)) h3{font-size:24px;color:#a1174a}" +
    "#p8 .pbody>.sub:has(+.q:nth-last-child(2)) p{font-size:17px;font-weight:600;color:#3b1a2a}" +
    "#p8 .pbody>.q:nth-last-child(2){border:3px solid #ff8fab;border-radius:18px;background:#fff8fb;box-shadow:0 6px 18px rgba(255,120,150,.25);padding:16px;margin-top:10px}" +
    "#p8 .pbody>.q:nth-last-child(2) .qtext{font-size:20px}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Spring",ipa:"/sprɪŋ/",vi:"mùa xuân",ex:"Flowers grow in spring.",img:"Spring"},
 {w:"Summer",ipa:"/ˈsʌmər/",vi:"mùa hè",ex:"It's hot and sunny in summer.",img:"Summer"},
 {w:"Autumn",ipa:"/ˈɔːtəm/",vi:"mùa thu",ex:"The leaves are red and orange in autumn.",img:"Autumn"},
 {w:"Winter",ipa:"/ˈwɪntər/",vi:"mùa đông",ex:"I wear a coat and a scarf in winter.",img:"Winter"},
 {w:"Sunny",ipa:"/ˈsʌni/",vi:"có nắng",ex:"It's sunny today. Let's go for a walk.",img:"Sunny"},
 {w:"Weather forecast",ipa:"/ˈweðər ˈfɔːrkæst/",vi:"dự báo thời tiết",ex:"The weather forecast says it will rain tomorrow.",img:"Weather_forecast"},
 {w:"Rainy",ipa:"/ˈreɪni/",vi:"có mưa",ex:"You need an umbrella because it's rainy.",img:"Rainy"},
 {w:"Windy",ipa:"/ˈwɪndi/",vi:"có gió",ex:"It's windy, so I don't use my umbrella.",img:"Windy"},
 {w:"Foggy",ipa:"/ˈfɔːɡi/",vi:"có sương mù",ex:"Be careful when driving. It's foggy this morning.",img:"Foggy"},
 {w:"Wet",ipa:"/wet/",vi:"ướt, ẩm ướt",ex:"My shoes are wet because of the rain.",img:"Wet"},
 {w:"Dry",ipa:"/draɪ/",vi:"khô, khô ráo",ex:"It's dry and cloudy in the west today.",img:"Dry"},
 {w:"Cloudy",ipa:"/ˈklaʊdi/",vi:"nhiều mây",ex:"It's cloudy, but it isn't going to rain.",img:"Cloudy"},
 {w:"Snowy",ipa:"/ˈsnoʊi/",vi:"có tuyết",ex:"It's snowy in winter. The ground is full of snow.",img:"Snowy"},
 {w:"Stormy",ipa:"/ˈstɔːrmi/",vi:"có bão",ex:"It isn't safe to go outside when it's stormy.",img:"Stormy"},
 {w:"Mild",ipa:"/maɪld/",vi:"ôn hòa, ấm áp dễ chịu",ex:"It's mild and pleasant in spring.",img:"Mild"},
 {w:"Hot",ipa:"/hɒt/ (UK) · /hɑːt/ (US)",vi:"nóng",ex:"It's hot in summer.",img:"Hot"},
 {w:"Scorching",ipa:"/ˈskɔːrtʃɪŋ/",vi:"nóng như thiêu đốt",ex:"It's scorching in summer. It is 38°C.",img:"Scorching"},
 {w:"Cool",ipa:"/kuːl/",vi:"mát mẻ",ex:"It's cool and windy in autumn.",img:"Cool"},
 {w:"Chilly",ipa:"/ˈtʃɪli/",vi:"lạnh se se",ex:"It's chilly this morning. Take a jacket.",img:"Chilly"},
 {w:"Cold",ipa:"/koʊld/",vi:"lạnh",ex:"It's cold and snowy in winter.",img:"Cold"}
];

const PHRASES = [
 ["","What's the weather like today?","Hôm nay thời tiết thế nào?"],
 ["","How's the weather?","Thời tiết thế nào?"],
 ["","It's chilly and wet. It's rainy all day today.","Trời se lạnh và ẩm ướt. Hôm nay mưa cả ngày."],
 ["","What do you usually do in summer?","Mùa hè bạn thường làm gì?"],
 ["","I often go swimming on the weekend.","Cuối tuần tôi thường đi bơi."],
 ["","What's your favourite season?","Bạn thích mùa nào nhất?"],
 ["","I prefer winter to spring.","Tôi thích mùa đông hơn mùa xuân."],
 ["","Don't forget your umbrella.","Đừng quên mang ô nhé."],
 ["","It looks like rain.","Trời có vẻ sắp mưa."],
 ["","Can I park here?","Tôi đỗ xe ở đây được không?"],
 ["","Sorry, you can't park there.","Xin lỗi, bạn không được đỗ xe ở đó."],
 ["","Let's check the weather forecast.","Mình xem dự báo thời tiết đi."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Seasons · Bốn mùa",words:["Spring","Summer","Autumn","Winter"],audio:{label:"Seasons",src:"audio/vocab_seasons.mp3"}},
 {type:"vocab",c:"sky",title:"Weather · Thời tiết (1)",words:["Sunny","Weather forecast","Rainy","Windy","Foggy","Wet","Dry","Cloudy"],audio:{label:"Weather 1",src:"audio/vocab_weather1.mp3"}},
 {type:"vocab",c:"mint",title:"Weather · Thời tiết (2)",words:["Snowy","Stormy","Mild","Hot","Scorching","Cool","Chilly","Cold"],audio:{label:"Weather 2",src:"audio/vocab_weather2.mp3"}},
 {type:"table",c:"lemon",title:"From hot to cold · Từ nóng đến lạnh",table:{head:["Word","Nghĩa","Ví dụ"],rows:[
   ["Scorching","nóng như thiêu đốt","It's scorching. It is 38°C."],
   ["Hot","nóng","It's hot in summer."],
   ["Mild","ôn hòa, dễ chịu","It's mild in spring."],
   ["Cool","mát mẻ","It's cool in autumn."],
   ["Chilly","lạnh se se","It's chilly this morning."],
   ["Cold","lạnh","It's cold in winter."]
 ]},note:"Wet ↔ Dry: ẩm ướt ↔ khô ráo."},
 {type:"grammar",c:"peach",title:"Let's talk · Asking and answering about weather and seasons",items:[
   {rule:"What's the weather like? / How's the weather? → It's + adj",ex:["What's the weather like today? – It's chilly and wet.","How's the weather? – It's rainy all day today."]},
   {rule:"What do you usually do in ____? → I often ____.",ex:["What do you usually do in summer? – I often go swimming on the weekend.","I often jog / take a nap / surf / go camping."],note:"often · usually · sometimes đứng TRƯỚC động từ thường: I often go swimming."}
 ]},
 {type:"dialogs",c:"sky",title:"Role play · What's the weather like?",groups:[
   {title:"Seasons in Vietnam",lines:[
     ["John","Hi Mai! How many seasons are there in Vietnam?"],
     ["Mai","Hello John! In my country, there are four seasons. We have spring, summer, autumn and winter."],
     ["John","So what's the weather like in spring?"],
     ["Mai","It's mild and pleasant. I really love going on picnics in spring."],
     ["John","I prefer winter to spring because I like sleeping all day in bed."],
     ["Mai","That sounds great!"]
   ]}
 ]},
 {type:"grammar",c:"lemon",title:"Grammar · can / can't (permission and possibility)",items:[
   {rule:"(+) S + can + V1",ex:["I can park here.","You can sit here.","He can help us.","We can have lunch outside.","They can come to dinner tonight."]},
   {rule:"(–) S + can't + V1",ex:["I can't park there.","You can't sit here.","He can't help us.","We can't have lunch outside.","They can't come to dinner tonight."]},
   {rule:"Pronunciation",ex:["can /kən/ – đọc lướt, không nhấn","can /kæn/ – nhấn mạnh","can't /kɑːnt/ (BrE) · /kænt/ (AmE)"],note:"Câu khẳng định: can đọc lướt /kən/. can't luôn được nhấn mạnh."}
 ]},
 {type:"phrases",c:"pink",title:"Useful phrases · Weather talk",phrases:PHRASES}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary: Seasons and Weather",tvi:"Từ vựng: Các mùa và thời tiết",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Look and choose",noPrompt:true,d:"Choose the correct word for each picture.",items:[
   {t:"mcq",id:"1b1",q:"",img:"Sunny",o:["Sunny","Rainy","Foggy"],a:0,compact:true,e:"Sunny = có nắng."},
   {t:"mcq",id:"1b2",q:"",img:"Rainy",o:["Windy","Rainy","Cloudy"],a:1,compact:true,e:"Rainy = có mưa."},
   {t:"mcq",id:"1b3",q:"",img:"Windy",o:["Snowy","Dry","Windy"],a:2,compact:true,e:"Windy = có gió."},
   {t:"mcq",id:"1b4",q:"",img:"Foggy",o:["Foggy","Sunny","Wet"],a:0,compact:true,e:"Foggy = có sương mù."},
   {t:"mcq",id:"1b5",q:"",img:"Snowy",o:["Rainy","Snowy","Chilly"],a:1,compact:true,e:"Snowy = có tuyết."},
   {t:"mcq",id:"1b6",q:"",img:"Stormy",o:["Stormy","Mild","Cloudy"],a:0,compact:true,e:"Stormy = có bão."},
  ]},
  {sub:"1C · Match",items:[
   {t:"match",id:"1c",pairs:["Spring","Autumn","Winter","Scorching","Foggy","Stormy"]}
  ]},
  {sub:"1D · Spelling",items:[
   {t:"scramble",id:"1d1",word:"rainy",img:"Rainy"},
   {t:"scramble",id:"1d2",word:"windy",img:"Windy"},
   {t:"scramble",id:"1d3",word:"cloudy",img:"Cloudy"},
   {t:"scramble",id:"1d4",word:"snowy",img:"Snowy"},
   {t:"scramble",id:"1d5",word:"stormy",img:"Stormy"},
   {t:"scramble",id:"1d6",word:"autumn",img:"Autumn"}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,d:"Tap 🔊 and write the word you hear.",items:[
   {t:"type",id:"1e1",say:"foggy",q:"",ans:["foggy"],e:"foggy /ˈfɔːɡi/ = có sương mù."},
   {t:"type",id:"1e2",say:"chilly",q:"",ans:["chilly"],e:"chilly /ˈtʃɪli/ = lạnh se se."},
   {t:"type",id:"1e3",say:"scorching",q:"",ans:["scorching"],e:"scorching /ˈskɔːrtʃɪŋ/ = nóng như thiêu đốt."},
   {t:"type",id:"1e4",say:"snowy",q:"",ans:["snowy"],e:"snowy /ˈsnoʊi/ = có tuyết."},
   {t:"type",id:"1e5",say:"autumn",q:"",ans:["autumn"],e:"autumn /ˈɔːtəm/ = mùa thu (chữ n không đọc)."},
   {t:"type",id:"1e6",say:"weather forecast",q:"",ans:["weather forecast"],e:"weather forecast = dự báo thời tiết."}
  ]},
  {sub:"1F · Translation",items:[
   {t:"mcq",id:"1f1",say:"It's scorching today, so I don't want to go outside.",q:"“It's scorching today, so I don't want to go outside.”",o:["Hôm nay trời nóng như thiêu đốt nên tôi không muốn ra ngoài.","Hôm nay trời nóng như thiêu đốt nên tôi muốn ra ngoài.","Hôm nay trời se lạnh nên tôi không muốn ra ngoài.","Hôm nay trời nóng như thiêu đốt nên tôi không thể ra ngoài."],a:0,e:"scorching = nóng như thiêu đốt; so = nên."},
   {t:"mcq",id:"1f2",say:"The weather forecast says it will be cloudy and windy tomorrow.",q:"“The weather forecast says it will be cloudy and windy tomorrow.”",o:["Dự báo thời tiết nói ngày mai trời nhiều mây và có gió.","Dự báo thời tiết nói hôm nay trời nhiều mây và có gió.","Dự báo thời tiết nói ngày mai trời nhiều mây và có mưa.","Dự báo thời tiết nói ngày mai trời nắng và có gió."],a:0,e:"weather forecast = dự báo thời tiết; cloudy = nhiều mây; windy = có gió."},
   {t:"mcq",id:"1f3",say:"It's chilly in the morning, but it's mild in the afternoon.",q:"“It's chilly in the morning, but it's mild in the afternoon.”",o:["Buổi sáng trời se lạnh nhưng buổi chiều thì ôn hòa.","Buổi sáng trời ôn hòa nhưng buổi chiều thì se lạnh.","Buổi sáng trời se lạnh nhưng buổi chiều thì nóng.","Buổi sáng trời lạnh nhưng buổi chiều thì mát mẻ."],a:0,e:"chilly = lạnh se se; mild = ôn hòa, dễ chịu."},
   {t:"type",id:"1f4",q:"Mùa xuân ở đây ôn hòa và dễ chịu.",ans:alt("Spring {here |}is mild and {pleasant|nice|comfortable}","The spring {here |}is mild and {pleasant|nice|comfortable}","It's mild and {pleasant|nice|comfortable} here in spring","It's mild and {pleasant|nice|comfortable} in spring here","In spring, it's mild and {pleasant|nice|comfortable} here","Here, spring is mild and {pleasant|nice|comfortable}"),hint:"spring · mild · pleasant",e:"Spring here is mild and pleasant."},
   {t:"type",id:"1f5",q:"Hôm nay trời nhiều sương mù.",ans:alt("It's {very |really |quite |}foggy {today|}","Today is {very |really |}foggy","It's a foggy day {today|}","There's {a lot of|so much|lots of} fog today"),hint:"foggy",e:"It's foggy today."},
   {t:"type",id:"1f6",q:"Mùa đông ở Hà Nội lạnh và khô.",ans:alt("It's cold and dry in Hanoi in {the |}winter","It's cold and dry in {the |}winter in Hanoi","In Hanoi, it's cold and dry in {the |}winter","In {the |}winter, it's cold and dry in Hanoi","{The |}winter in Hanoi is cold and dry","{The |}winter is cold and dry in Hanoi"),hint:"winter · cold · dry",e:"Winter in Hanoi is cold and dry."},
   {t:"type",id:"1f7",q:"Tôi thích mùa thu vì trời mát mẻ.",ans:alt("I like {autumn|fall} because {it's|the weather is} cool","I like {autumn|fall} because it's {nice|mild} and cool","I like {autumn|fall} because the weather is {cool|nice|mild}","I like {autumn|fall} because it's {cool|nice|mild}"),hint:"autumn · because · cool",e:"I like autumn because it's cool."},
   {t:"mcq",id:"1f8",say:"It's too chilly to wear sandals, so I put on a jacket and a scarf.",q:"“It's too chilly to wear sandals, so I put on a jacket and a scarf.”",o:["Trời quá lạnh để đi dép xăng đan nên tôi mặc áo khoác và quàng khăn.","Trời quá lạnh để đi dép xăng đan nên tôi mặc áo khoác và đội mũ.","Trời hơi lạnh nên tôi đi dép xăng đan và quàng khăn.","Trời quá lạnh để mặc áo khoác nên tôi đi dép xăng đan và quàng khăn."],a:0,e:"chilly – Bài 17; sandals, jacket, scarf – Bài 19; too … to … = quá … để …."},
   {t:"mcq",id:"1f9",say:"It's stormy, so we stay at home and do the laundry.",q:"“It's stormy, so we stay at home and do the laundry.”",o:["Trời có bão nên chúng tôi ở nhà và giặt quần áo.","Trời có bão nên chúng tôi ở nhà và rửa bát.","Trời có mưa nên chúng tôi ở nhà và giặt quần áo.","Trời có bão nên chúng tôi ở nhà và nấu bữa tối."],a:0,e:"stormy – Bài 17; do the laundry – Bài 18."},
   {t:"type",id:"1f10",q:"Hôm nay trời nóng như thiêu đốt nên tôi uống một ly cà phê đá.",ans:alt("It's scorching today, so I {drink|have|am having|drank} {an|a} iced coffee","It's scorching today so I {drink|have} {an|a} iced coffee","It's scorching today, so I {drink|have} {an|a} iced coffee","Today is scorching, so I {drink|have} {an|a} iced coffee","It's scorching today, so I {drink|have} {a glass of|a cup of} iced coffee"),hint:"scorching · iced coffee",e:"scorching – Bài 17; iced coffee – Bài 12."},
   {t:"type",id:"1f11",q:"Trời mưa nên tôi ở nhà nấu bữa tối.",ans:alt("It's {rainy|raining}, so I {stay|stayed} at home and cook dinner","It's {rainy|raining} so I {stay|stayed} at home and cook dinner","It's {rainy|raining}, so I {stay|stayed} home and cook dinner","It's {rainy|raining}, so I {stay|stayed} at home to cook dinner","It's {rainy|raining} today, so I {stay|stayed} at home and cook dinner"),hint:"rainy · cook dinner",e:"rainy – Bài 17; cook dinner – Bài 18."},
   {t:"type",id:"1f12",q:"Thời tiết hôm nay đẹp nên chúng tôi đi picnic ở công viên.",ans:alt("The weather is {nice|beautiful|great|good|lovely} today, so we {have|are having|go for|are going on|'re going on|will have} a picnic in the park","The weather is {nice|beautiful|great|good|lovely} today so we {have|are having} a picnic in the park","It's {sunny|nice|beautiful} today, so we {have|are having} a picnic in the park","The weather's {nice|beautiful|great|good|lovely} today, so we {have|are having} a picnic in the park","The weather is {nice|beautiful|great|good|lovely} today, so we {go on|went on} a picnic in the park"),hint:"nice weather · have a picnic",e:"have a picnic – Bài 22."}
  ]},
  {sub:"1G · Vocabulary check: Match the words with their meanings",d:"Tap a word on the left, then tap its meaning on the right.",items:[
   {t:"match",id:"1g",left:["1. Scorching","2. Clear","3. Wet","4. Dry","5. Foggy","6. Chilly","7. Bright","8. Mild"],pairs:["Extremely hot","Having no cloud in the sky","Covering with water","Having no water on it","Having fog in the air","Very cold, but not freezing","Full of strong sunlight","Not hot or cold"]}
  ]},
  {sub:"1H · Vocabulary check: Choose the correct word",d:"Choose the correct word to fill in the blank.",items:[
   {t:"mcq",id:"1h1",q:"You need an umbrella because it's ____ outside.",o:["sunny","rainy","foggy","snowy"],a:1,compact:true,e:"rainy = có mưa → cần ô."},
   {t:"mcq",id:"1h2",q:"It's ____ today. The sun is shining brightly.",o:["sunny","rainy","windy","snowy"],a:0,compact:true,e:"sunny = có nắng."},
   {t:"mcq",id:"1h3",q:"It's very ____ in summer. It is 38°C.",o:["rainy","windy","scorching","snowy"],a:2,compact:true,e:"38°C = scorching (nóng như thiêu đốt)."},
   {t:"mcq",id:"1h4",q:"Be careful when driving. It's very ____ this morning.",o:["sunny","foggy","windy","snowy"],a:1,compact:true,e:"foggy = có sương mù → khó nhìn khi lái xe."},
   {t:"mcq",id:"1h5",q:"It's ____ today. The trees are moving because of the strong wind.",o:["foggy","rainy","snowy","windy"],a:3,compact:true,e:"windy = có gió."},
   {t:"mcq",id:"1h6",q:"It's ____ in winter. The ground is full of snow.",o:["sunny","snowy","scorching","rainy"],a:1,compact:true,e:"snowy = có tuyết."}
  ]}
 ]},

 {id:"p2",c:"lemon",n:"2",t:"Grammar and Structures",tvi:"Ngữ pháp: Hỏi đáp về thời tiết và can / can't",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",d:[
   {en:"What's the weather like? / How's the weather? → It's + adj",vi:"hỏi và trả lời về thời tiết",ex:"What's the weather like today? – It's chilly and wet."},
   {en:"What do you usually do in ____? → I often ____.",vi:"often / usually / sometimes đứng trước động từ thường",ex:"I often go swimming on the weekend."},
   {en:"prefer A to B (not “than”)",vi:"thích A hơn B",ex:"I prefer winter to spring."},
   {en:"(+) S + can + V1",vi:"được phép / có thể; sau can dùng V1",ex:"You can sit here."},
   {en:"(–) S + can't + V1",vi:"không được phép / không thể",ex:"You can't park there."},
   {en:"can /kən/",vi:"phát âm nhẹ, không nhấn (câu khẳng định)",ex:"I can help you."},
   {en:"can't /kɑːnt/",vi:"phát âm nhấn mạnh (câu phủ định)",ex:"I can't help you."}
  ]},
  {sub:"2A · What's the weather like?",d:"Choose the best answer.",items:[
   {t:"mcq",id:"2a1",q:"What's the weather like today?",o:["It's chilly and wet.","It's a nice day.","I like the weather."],a:0,e:"What's the weather like? → It's + adj."},
   {t:"mcq",id:"2a2",q:"How's the weather in Da Lat?",o:["It's cool and foggy.","It's 400 km from here.","I go there by bus."],a:0,e:"How's the weather? → It's + adj."},
   {t:"mcq",id:"2a5",q:"It's cold and ____ in winter. We can build a snowman.",o:["snowy","foggy","dry"],a:0,compact:true,e:"snowy = có tuyết."},
   {t:"mcq",id:"2a6",q:"It's ____ today. I can't see far.",o:["sunny","foggy","hot"],a:1,compact:true,e:"foggy = có sương mù."},
   {t:"mcq",id:"2a7",q:"A: What's the weather like in spring? B: ____",o:["It's mild and pleasant.","I like spring.","It's April."],a:0,e:"It's + adj."},
   {t:"mcq",id:"2a8",q:"A: ____ the weather like today? B: It's windy and cloudy.",o:["What's","Who's","Where's"],a:0,compact:true,e:"What's the weather like today?"}
  ]},
  {sub:"2B · Choose the correct answer",d:"Choose the correct answer.",items:[
   {t:"mcq",id:"2b1",q:"I ____ go swimming on the weekend.",o:["often","am often","often am"],a:0,compact:true,e:"often đứng trước động từ thường: I often go."},
   {t:"mcq",id:"2b2",q:"What do you usually do ____ summer?",o:["in","on","at"],a:0,compact:true,e:"in + mùa: in summer."},
   {t:"mcq",id:"2b3",q:"I prefer winter ____ spring.",o:["to","than","from"],a:0,compact:true,e:"prefer A to B."},
   {t:"mcq",id:"2b4",q:"She sometimes ____ a nap in the afternoon.",o:["takes","take","is taking"],a:0,compact:true,e:"She + V-s: takes a nap."},
   {t:"mcq",id:"2b5",q:"I like ____ all day in bed when it's rainy.",o:["sleeping","sleep","to sleeps"],a:0,compact:true,e:"like + V-ing."},
   {t:"mcq",id:"2b6",q:"I like winter ____ I can sleep all day.",o:["because","so","but"],a:0,compact:true,e:"because = vì."},
  ]},
  {sub:"2C · Listen and circle",noPrompt:true,d:"Tap 🔊 and choose the sentence you hear.",items:[
   {t:"mcq",id:"2d1",say:"We can park here.",q:"",o:["We can park here.","We can't park here."],a:0,e:"We can park here."},
   {t:"mcq",id:"2d2",say:"I can't help you.",q:"",o:["I can help you.","I can't help you."],a:1,e:"I can't help you."},
   {t:"mcq",id:"2d3",say:"You can sit here.",q:"",o:["You can sit here.","You can't sit here."],a:0,e:"You can sit here."},
   {t:"mcq",id:"2d4",say:"Max can't go with me.",q:"",o:["Max can go with me.","Max can't go with me."],a:1,e:"Max can't go with me."},
  ]},
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: Weather Forecast",tvi:"Nghe: Bản tin dự báo thời tiết",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Preparation: match the pictures with the words",noPrompt:true,d:"Before you listen, choose the correct word for each picture.",items:[
   {t:"mcq",id:"3a1",q:"",img:"L_dry",o:["rainy","windy","dry","cloudy"],a:2,compact:true,e:"dry = khô, khô ráo."},
   {t:"mcq",id:"3a2",q:"",img:"L_rainy",o:["rainy","thunderstorm","sunny","dry"],a:0,compact:true,e:"rainy = có mưa."},
   {t:"mcq",id:"3a3",q:"",img:"L_thunderstorm",o:["windy","thunderstorm","sunny","cloudy"],a:1,compact:true,e:"thunderstorm = cơn dông (sấm sét)."},
   {t:"mcq",id:"3a4",q:"",img:"L_sunny",o:["rainy","dry","sunny","cloudy"],a:2,compact:true,e:"sunny = có nắng."},
   {t:"mcq",id:"3a5",q:"",img:"L_cloudy",o:["windy","sunny","dry","cloudy"],a:3,compact:true,e:"cloudy = nhiều mây."},
   {t:"mcq",id:"3a6",q:"",img:"L_windy",o:["windy","thunderstorm","dry","rainy"],a:0,compact:true,e:"windy = có gió."}
  ]},
  {sub:"3B · Check your understanding: matching",d:"Listen to the weather forecast. Tap a sentence on the left, then tap its ending on the right.",audioTitle:"🎧 Listen:",audio:[{label:"Weather forecast",src:"audio/weather_forecast.mp3"}],items:[
   {t:"match",id:"3b",left:["1. The weather in the north is mostly …","2. The weather in the east is mostly …","3. The weather in the west is mostly …","4. The weather in the south is mostly …"],pairs:["windy.","rainy.","dry and cloudy.","cloudy and sunny."]}
  ]},
  {sub:"3C · Dictation: fill in the missing words",d:"Listen to the weather forecast again and write the missing words.",audioTitle:"🎧 Listen:",audio:[{label:"Weather forecast",src:"audio/weather_forecast.mp3"}],items:[
   {t:"cloze",id:"3c",text:
    "Welcome to the weather forecast. Now, let's see what the weather is {{like}} today.\n" +
    "In the {{north}} of the country it's very {{windy}} and {{cold}}. There is a {{chance}} of some rain, too. So don't leave home without your {{umbrella}}. The temperature is around 10 {{degrees}} centigrade.\n" +
    "In the {{east}} it's {{rainy|raining}} all day today, I'm afraid. There may be a {{thunderstorm}} in the afternoon. The {{temperature}} is a bit higher, at around 13 degrees.\n" +
    "In the {{west}} and middle of the country the weather is {{dry}} but {{cloudy}}. So no rain for you but it is quite {{windy}}. And the temperature is just 10 degrees.\n" +
    "The {{south}} of the country has the {{best}} weather today. It's cloudy most of the time but {{sunny}} this afternoon. The temperature is around 15 degrees.",
    e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]},
  {sub:"3D · Listen again: details",d:"Listen again and choose the correct answer.",audioTitle:"🎧 Listen:",audio:[{label:"Weather forecast",src:"audio/weather_forecast.mp3"}],items:[
   {t:"mcq",id:"3e1",q:"What does the forecaster say you need in the north?",o:["Your umbrella","Your sunglasses","Your scarf"],a:0,compact:true,e:"“Don't leave home without your umbrella.”"},
   {t:"mcq",id:"3e2",q:"What is the temperature in the north?",o:["About 10 degrees","About 13 degrees","About 15 degrees"],a:0,compact:true,e:"“around 10 degrees centigrade”."},
   {t:"mcq",id:"3e4",q:"When may there be a thunderstorm in the east?",o:["In the morning","In the afternoon","At night"],a:1,compact:true,e:"“in the afternoon”."},
  ]},
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: Weather and Clothes",tvi:"Đọc hiểu: Thời tiết và quần áo",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Weather and Clothes",d:"There are four seasons: winter, spring, summer, and autumn. The weather changes in each season, so people wear different clothes.\n\nIn winter, the weather is cold and windy. People wear a coat, jacket, hat, scarf, and gloves to stay warm. In summer, the weather is hot and sunny. People wear a t-shirt, shorts, dress, or skirt.\n\nSome clothes are good for all weather. When it rains, people wear a raincoat, boots, and use an umbrella. On cool days, many people like to wear a jumper and jeans.\n\nWearing the right clothes helps people feel comfortable in every season.",images:[{src:"Weather_clothes.jpg",alt:"Clothes for winter, summer and rainy days"}]},
  {sub:"Questions",d:"Read the text and answer the following questions.",items:[
   {t:"mcq",id:"4a",q:"How many seasons are there?",o:["Two","Three","Four"],a:2,compact:true,e:"“There are four seasons.”"},
   {t:"mcq",id:"4b",q:"What are the four seasons?",o:["Winter, spring, summer and autumn","Winter, summer, rainy and dry","Spring, summer, hot and cold"],a:0,e:"winter, spring, summer, and autumn."},
   {t:"mcq",id:"4e",q:"What clothes do people wear in winter?",o:["A coat, jacket, hat, scarf and gloves","A t-shirt, dress or skirt","A raincoat and boots"],a:0,e:"“In winter … people wear a coat, jacket, hat, scarf, and gloves to stay warm.”"},
   {t:"mcq",id:"4c",q:"What is the weather like in summer?",o:["Cold and windy","Hot and sunny","Cool and rainy"],a:1,compact:true,e:"“In summer, the weather is hot and sunny.”"},
   {t:"mcq",id:"4d",q:"What clothes do people wear when it rains?",o:["A raincoat and boots, and they use an umbrella","A t-shirt and shorts","A coat and gloves"],a:0,e:"“When it rains, people wear a raincoat, boots, and use an umbrella.”"},
  ]}
 ]},

 {id:"p5",c:"lav",n:"5",t:"Making Sentences",tvi:"Viết câu và hội thoại",tag:"Trung bình",short:"Sentences",blocks:[
  {sub:"5A · Look at the pictures and make sentences using the English prompts",d:"Write a full sentence with each prompt. Tap 💡 for a hint.",items:[
   {t:"type",id:"5a1",img:"Walk",q:"sunny / today / go for a walk",ans:alt("It's sunny today, so {I|we|they} {go|can go|will go|am going|are going|want to go} for a walk","It's sunny today, so {he|she} {goes|can go|will go|is going|wants to go} for a walk","It's sunny today. {I|We|They} {go|can go|will go|am going|are going|want to go} for a walk","It's sunny today. {He|She} {goes|can go|will go|is going|wants to go} for a walk","It's sunny today, so let's go for a walk","It's sunny today. Let's go for a walk","It's sunny today, {I|we|they} {go|can go|will go} for a walk","Today is sunny, so {I|we|they} {go|can go|will go|am going|are going} for a walk","Today is sunny, so {he|she} {goes|can go|will go|is going} for a walk","{I|We|They} {go|can go} for a walk because it's sunny today","{He|She} {goes|can go} for a walk because it's sunny today","It's sunny today and {I|we|they} {go|can go} for a walk"),hint:"It's sunny today, so …",e:"It's sunny today, so I go for a walk."},
   {t:"type",id:"5a2",img:"Swim",q:"often / go swimming / summer",ans:alt("{I|We|They} often go swimming in {the |}summer","In {the |}summer, {I|we|they} often go swimming","In {the |}summer {I|we|they} often go swimming","{He|She} often goes swimming in {the |}summer","In {the |}summer, {he|she} often goes swimming","In {the |}summer {he|she} often goes swimming","{I|We|They} often go swimming in {the |}summer {holidays|}"),hint:"often + V",e:"I often go swimming in summer."},
   {t:"type",id:"5a3",img:"Jacket",q:"winter / wear a jacket / cold",ans:alt("In {the |}winter, {I|we|they} wear a jacket because it's cold","In {the |}winter {I|we|they} wear a jacket because it's cold","It's cold in {the |}winter, so {I|we|they} wear a jacket","It's cold in {the |}winter so {I|we|they} wear a jacket","{I|We|They} wear a jacket in {the |}winter because it's cold","In {the |}winter, {he|she} wears a jacket because it's cold","In {the |}winter {he|she} wears a jacket because it's cold","It's cold in {the |}winter, so {he|she} wears a jacket","{He|She} wears a jacket in {the |}winter because it's cold","In {the |}winter, it's cold, so {I|we|they} wear a jacket","In {the |}winter it's cold so {I|we|they} wear a jacket","In {the |}winter, it's cold, so {he|she} wears a jacket"),hint:"… because it's cold",e:"In winter, I wear a jacket because it's cold."},
   {t:"type",id:"5a4",img:"Jog",q:"morning / can / go jogging",ans:alt("{I|We|They|You} can go jogging in the morning","In the morning, {I|we|they|you} can go jogging","In the morning {I|we|they|you} can go jogging","{I|We|They|You} can go jogging this morning","This morning, {I|we|they|you} can go jogging","This morning {I|we|they|you} can go jogging","{He|She} can go jogging in the morning","In the morning, {he|she} can go jogging","In the morning {he|she} can go jogging","{He|She} can go jogging this morning","This morning, {he|she} can go jogging"),hint:"S + can + V1",e:"I can go jogging in the morning."}
  ]},
  {sub:"5B · Look at the pictures and make sentences using the Vietnamese prompts",d:"Write a full English sentence with each prompt. Tap 💡 for a hint.",items:[
   {t:"type",id:"5b1",img:"Nap",q:"thường xuyên / ngủ trưa / cuối tuần",ans:alt("{I|We|They} often take a nap {on|at} {the |}weekends","{I|We|They} often take a nap {on|at} the weekend","On {the |}weekends, {I|we|they} often take a nap","On {the |}weekends {I|we|they} often take a nap","On the weekend, {I|we|they} often take a nap","On the weekend {I|we|they} often take a nap","At {the |}weekends, {I|we|they} often take a nap","At the weekend, {I|we|they} often take a nap","{He|She} often takes a nap {on|at} {the |}weekends","{He|She} often takes a nap {on|at} the weekend","On {the |}weekends, {he|she} often takes a nap","On the weekend, {he|she} often takes a nap"),hint:"often take a nap",e:"I often take a nap on the weekend."},
   {t:"type",id:"5b2",img:"Umbrella",q:"thời tiết / hôm nay / mưa?",ans:alt("Is the weather rainy today","Is it rainy today","Is it raining today","Is the weather today rainy","Is today rainy","Is the weather rainy","Is it rainy","Is it raining","Is the weather rainy today or not","Is it a rainy day today"),hint:"Is the weather … ?",e:"Is the weather rainy today?"},
   {t:"type",id:"5b3",img:"Storm_indoors",q:"không an toàn / đi ra ngoài / trời bão",ans:alt("It's not safe to go {outside|out} when it's stormy","It's not safe to go {outside|out} when it is stormy","It's not safe to go {outside|out} when there's a storm","It's not safe to go {outside|out} in a storm","It's not safe to go {outside|out} during a storm","It's not safe to go {outside|out} because it's stormy","It's not safe to go {outside|out} because of the storm","It's not safe to go {outside|out} when the weather is stormy","It's not safe to go {outside|out} in stormy weather","It's not safe to go {outside|out} if it's stormy","It's not safe to go {outside|out} when it's a storm","It's not safe to go {outside|out}, it's stormy","It's not safe to go {outside|out} because the weather is stormy","It isn't safe to go {outside|out} when it's stormy","It isn't safe to go {outside|out} in a storm","It isn't safe to go {outside|out} because it's stormy","It isn't safe to go {outside|out} during a storm","When it's stormy, it's not safe to go {outside|out}","When it's stormy it's not safe to go {outside|out}","When it's stormy, it isn't safe to go {outside|out}","Going {outside|out} is not safe when it's stormy","It's not safe to go {outside|out} when the weather's stormy"),hint:"It's not safe to …",e:"It's not safe to go outside when it's stormy."},
   {t:"type",id:"5b4",img:"Surf",q:"thỉnh thoảng / lướt sóng / cuối tuần",ans:alt("{I|We|They} sometimes {go surfing|surf} {on|at} {the |}weekends","{I|We|They} sometimes {go surfing|surf} {on|at} the weekend","On {the |}weekends, {I|we|they} sometimes {go surfing|surf}","On {the |}weekends {I|we|they} sometimes {go surfing|surf}","On the weekend, {I|we|they} sometimes {go surfing|surf}","On the weekend {I|we|they} sometimes {go surfing|surf}","At {the |}weekends, {I|we|they} sometimes {go surfing|surf}","At the weekend, {I|we|they} sometimes {go surfing|surf}","{He|She} sometimes {goes surfing|surfs} {on|at} {the |}weekends","{He|She} sometimes {goes surfing|surfs} {on|at} the weekend","On {the |}weekends, {he|she} sometimes {goes surfing|surfs}","On the weekend, {he|she} sometimes {goes surfing|surfs}"),hint:"sometimes go surfing",e:"I sometimes go surfing on the weekend."}
  ]},
  {sub:"5C · Sentence order",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",noPrompt:true,items:[
   {t:"order",id:"5c1",w:["the weather","like today?","What's"],ans:"What's the weather like today?",e:"What's the weather like…?"},
   {t:"order",id:"5c2",w:["chilly","and wet.","It's"],ans:"It's chilly and wet.",e:"It's + adj."},
   {t:"order",id:"5c3",w:["do you","What","usually do","in summer?"],ans:"What do you usually do in summer?",e:"What do you usually do in …?"},
   {t:"order",id:"5c4",w:["often","I","go swimming","on the weekend."],ans:"I often go swimming on the weekend.",e:"often đứng trước động từ thường."},
   {t:"order",id:"5c5",w:["winter","I prefer","to spring."],ans:"I prefer winter to spring.",e:"prefer A to B."},
   {t:"order",id:"5c6",w:["can't","You","park there."],ans:"You can't park there.",e:"can't + V1."},
  ]},
  {sub:"5D · Complete the conversation",d:"John and Mai are talking about the seasons. Write ONE missing word in each gap. Tap 💡 for a hint.",items:[
   {t:"type",id:"5d1",q:"John: Hi Mai! How many ____ are there in Vietnam?",ans:["seasons"],hint:"các mùa",e:"How many seasons are there in Vietnam?"},
   {t:"type",id:"5d2",q:"Mai: Hello John! In my country, there are ____ seasons.",ans:["four","4"],hint:"số 4",e:"There are four seasons."},
   {t:"type",id:"5d3",q:"Mai: We have spring, summer, ____ and winter.",ans:["autumn","fall"],hint:"mùa thu",e:"spring, summer, autumn and winter."},
   {t:"type",id:"5d4",q:"John: So what's the ____ like in spring?",ans:["weather"],hint:"thời tiết",e:"What's the weather like in spring?"},
   {t:"type",id:"5d5",q:"Mai: It's ____ and pleasant.",ans:["mild"],hint:"ôn hòa",e:"It's mild and pleasant."},
   {t:"type",id:"5d6",q:"Mai: I really love going on ____ in spring.",ans:["picnics","picnic","a picnic"],hint:"đi dã ngoại",e:"I really love going on picnics in spring."},
   {t:"type",id:"5d7",q:"John: I ____ winter to spring because I like sleeping all day in bed.",ans:["prefer"],hint:"thích hơn",e:"I prefer winter to spring."},
   {t:"type",id:"5d8",q:"Mai: That ____ great!",ans:["sounds"],hint:"nghe có vẻ",e:"That sounds great!"}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Speaking: Weather and Seasons",tvi:"Nói: Thời tiết và các mùa",tag:"Nói",short:"Speaking",blocks:[
  {sub:"6A · Discussion",d:"Answer each question with 2–3 sentences. Don't read from paper. Use the words and structures of the lesson. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"6a1",say:"What's the weather like today?",q:"What's the weather like today?",model:["It's sunny and hot today. It's about 34 degrees. I think it's a good day for the swimming pool.","It's cloudy and mild today. It looks like rain, so I have an umbrella."]},
   {t:"speak",id:"6a2",say:"What is your favourite season? Why?",q:"What is your favourite season? Why?",model:["My favourite season is autumn because it's cool and pleasant. I often go for a walk in the park.","My favourite season is summer. It's hot and sunny, so I often go swimming on the weekend."]},
   {t:"speak",id:"6a3",say:"What do you usually do in summer?",q:"What do you usually do in summer?",model:["I often go swimming and I sometimes go camping with my friends. In the afternoon I take a nap.","In summer, I usually take my children to the park in the evening. We enjoy the sunshine and drink iced tea."]},
   {t:"speak",id:"6a4",say:"What do you usually do when it's rainy?",q:"What do you usually do when it's rainy?",model:["When it's rainy, I stay indoors. I drink hot tea and watch a movie.","When it's rainy, I often take a nap or surf on my phone at home."]}
  ]},
  {sub:"6B · About your city",d:"Answer each question with 2–3 sentences. Use “It's usually …” and “It usually …”. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"6c1",say:"What is the weather usually like in your city or town?",q:"What is the weather usually like in your city or town?",model:["It's usually hot and sunny. It usually rains in the afternoon.","It's usually cool and cloudy. It sometimes rains in the evening."]},
   {t:"speak",id:"6c2",say:"Does it often rain in your city?",q:"Does it often rain in your city?",model:["Yes, it does. It rains a lot from May to October.","No, it doesn't. It's usually dry here."]},
   {t:"speak",id:"6c3",say:"Is it windy or foggy in your city?",q:"Is it windy or foggy in your city?",model:["It's sometimes windy, but it isn't foggy.","It's often foggy in the morning in winter."]},
   {t:"speak",id:"6c4",say:"What do you wear when it's chilly?",q:"What do you wear when it's chilly?",model:["I wear a jacket and a scarf when it's chilly.","When it's chilly, I wear a jumper and jeans."]},
   {t:"speak",id:"6c5",say:"Do you prefer summer or winter? Why?",q:"Do you prefer summer or winter? Why?",model:["I prefer summer to winter because I like swimming.","I prefer winter to summer because it's cool and I can sleep well."]},
   {t:"speak",id:"6c6",say:"Where can you go outdoors when it's sunny?",q:"Where can you go outdoors when it's sunny?",model:["I can go to the park or the beach.","I can go jogging by the river."]}
  ]},
  {sub:"6C · Read out loud",d:"Read each sentence out loud. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"6e1",q:"Welcome to the weather forecast.",model:["Welcome to the weather forecast."]},
   {t:"speak",id:"6e2",q:"In the north of the country it's very windy and cold.",model:["In the north of the country it's very windy and cold."]},
   {t:"speak",id:"6e3",q:"There may be a thunderstorm in the afternoon.",model:["There may be a thunderstorm in the afternoon."]},
   {t:"speak",id:"6e4",q:"The weather is dry but cloudy in the west.",model:["The weather is dry but cloudy in the west."]},
   {t:"speak",id:"6e5",q:"I can park here, but you can't park there.",model:["I can park here, but you can't park there."]},
   {t:"speak",id:"6e6",q:"It's cloudy most of the time but sunny this afternoon.",model:["It's cloudy most of the time but sunny this afternoon."]}
  ]},
  {sub:"6D · Say it in English",d:"Say the sentence in English. Record yourself, then tap “See examples”.",items:[
   {t:"speak",id:"6f1",q:"Hôm nay thời tiết thế nào?",model:["What's the weather like today?","How's the weather today?"]},
   {t:"speak",id:"6f2",q:"Hôm nay trời se lạnh và ẩm ướt.",model:["It's chilly and wet today."]},
   {t:"speak",id:"6f3",q:"Mùa hè bạn thường làm gì?",model:["What do you usually do in summer?"]},
   {t:"speak",id:"6f4",q:"Cuối tuần tôi thường đi bơi.",model:["I often go swimming on the weekend."]},
   {t:"speak",id:"6f5",q:"Tôi thích mùa đông hơn mùa xuân.",model:["I prefer winter to spring."]},
   {t:"speak",id:"6f6",q:"Dự báo thời tiết nói ngày mai trời mưa.",model:["The weather forecast says it will rain tomorrow.","The weather forecast says it's going to be rainy tomorrow."]},
   {t:"speak",id:"6f7",q:"Ở đây bạn không được đỗ xe.",model:["You can't park here."]},
   {t:"speak",id:"6f8",q:"Trời bão nên không an toàn để ra ngoài.",model:["It's stormy, so it isn't safe to go outside."]}
  ]}
 ]},

 {id:"p7",c:"sky",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",d:"Tap 🔊, listen and repeat.",phrases:PHRASES},
  {sub:"7B · British vs American English",d:"Both are correct. Remember: autumn = fall, jumper = sweater.",table:{head:["British English","American English","Nghĩa"],rows:[
   ["autumn","fall","mùa thu"],
   ["jumper","sweater","áo len"],
   ["wellies (wellington boots)","rain boots","ủng đi mưa"],
   ["trousers","pants","quần dài"],
   ["hot /hɒt/","hot /hɑːt/","nóng"],
   ["10°C (Celsius)","50°F (Fahrenheit)","độ C / độ F"]
  ]}},
  {sub:"7C · Listen for temperatures",noPrompt:true,d:"Tap 🔊 and write the number you hear (use digits, e.g. 25).",items:[
   {t:"type",id:"7c1",say:"It's twenty-five degrees today.",q:"",ans:["25","twenty-five","twenty five"],e:"twenty-five = 25."},
   {t:"type",id:"7c2",say:"It's thirty-eight degrees in the sun.",q:"",ans:["38","thirty-eight","thirty eight"],e:"thirty-eight = 38."},
   {t:"type",id:"7c3",say:"The temperature is around thirteen degrees.",q:"",ans:["13","thirteen"],e:"thirteen = 13 (≠ thirty = 30)."},
   {t:"type",id:"7c4",say:"It's fifteen degrees in the south.",q:"",ans:["15","fifteen"],e:"fifteen = 15 (≠ fifty = 50)."},
  ]},
  {sub:"7D · What would you say?",d:"Choose the best sentence for each situation.",items:[
   {t:"mcq",id:"7d1",q:"You want to ask a friend about today's weather.",qvi:"Bạn muốn hỏi bạn mình về thời tiết hôm nay.",o:["What's the weather like today?","How is weather like today?","What weather today is?"],a:0,e:"What's the weather like today?"},
   {t:"mcq",id:"7d2",q:"Your friend is going out. It looks like rain.",qvi:"Bạn của bạn sắp ra ngoài. Trời có vẻ sắp mưa.",o:["Don't forget your umbrella.","Don't forget your sunglasses.","Don't forget your ice cream."],a:0,e:"Don't forget your umbrella."},
   {t:"mcq",id:"7d3",q:"You want to know your friend's favourite season.",qvi:"Bạn muốn biết mùa yêu thích của bạn mình.",o:["What's your favourite season?","What season you like?","Which is season favourite?"],a:0,e:"What's your favourite season?"},
   {t:"mcq",id:"7d4",q:"You want to park in front of a shop. You ask a security guard.",qvi:"Bạn muốn đỗ xe trước cửa hàng. Bạn hỏi bảo vệ.",o:["Excuse me, can I park here?","Excuse me, I can park here.","Excuse me, do I can park here?"],a:0,e:"Can I park here?"},
  ]}
 ]},

 {id:"p8",c:"lemon",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"It's rain today, so take an umbrella.",bad:1,fix:"It's rainy today, so take an umbrella.",e:"It's + adj: rainy (rain là danh từ / động từ)."},
   {t:"err",id:"8a2",s:"I am usually go swimming in summer.",bad:1,fix:"I usually go swimming in summer.",e:"usually + V (không dùng am)."},
   {t:"err",id:"8a3",s:"She can goes jogging in the morning.",bad:2,fix:"She can go jogging in the morning.",e:"can + V1: go."},
   {t:"err",id:"8a4",s:"He often play badminton when it is sunny.",bad:2,fix:"He often plays badminton when it is sunny.",e:"He + V-s: plays."},
   {t:"err",id:"8a5",s:"We can't to go outside because it's stormy.",bad:2,fix:"We can't go outside because it's stormy.",e:"can't + V1 (không có to)."},
   {t:"err",id:"8a6",s:"I prefer winter than summer.",bad:3,fix:"I prefer winter to summer.",e:"prefer A to B."},
  ]},
  {sub:"8B · Choose the best word",d:"Choose the best word for each sentence.",items:[
   {t:"mcq",id:"8b1",q:"The weather in Da Lat is ____ in the morning, so people wear a jacket.",o:["chilly","scorching","dry"],a:0,compact:true,e:"chilly = lạnh se se → mặc áo khoác."},
   {t:"mcq",id:"8b2",q:"It's ____ outside. Don't forget your sunglasses and a hat.",o:["scorching","foggy","stormy"],a:0,compact:true,e:"scorching → kính râm và mũ."},
   {t:"mcq",id:"8b3",q:"My shoes are ____ because I walked in the rain.",o:["wet","dry","mild"],a:0,compact:true,e:"wet = ướt."},
  ]},
  {sub:"8C · Natural responses",d:"Choose the most natural answer.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"I'm going to the market. It looks like rain.",q:"",o:["Take an umbrella!","I can rain.","It's a good umbrella."],a:0,e:"Take an umbrella!"},
   {t:"mcq",id:"8c2",who:"Colleague",line:"It's scorching today!",q:"",o:["I know! Let's have an iced coffee.","Yes, it's snowy.","I prefer scorching than hot."],a:0,e:"I know! + gợi ý."},
   {t:"mcq",id:"8c3",who:"Friend",line:"What do you usually do when it's rainy?",q:"",o:["I usually stay at home and watch a movie.","I usually rainy.","I am usually go out."],a:0,e:"I usually + V."},
   {t:"mcq",id:"8c4",who:"Friend",line:"Can I sit here?",q:"",o:["Sure, you can.","Yes, you sit.","No, I can."],a:0,e:"Can I …? – Sure, you can. / Sorry, you can't."}
  ]},
  {sub:"8D · Writing: Translate these sentences into English",d:"Write the English sentence. Tap 💡 for a hint.",items:[
   {t:"type",id:"8d1",q:"Tôi thích mùa thu vì thời tiết mát mẻ, dễ chịu.",ans:alt("I like {autumn|fall} because the weather is cool and {pleasant|comfortable|nice}","I like {autumn|fall} because it's cool and {pleasant|comfortable|nice}","I like {autumn|fall} because the weather is {cool|mild} and {pleasant|comfortable|nice}","I like {autumn|fall} because it's {cool|mild} and {pleasant|comfortable|nice}","I like {autumn|fall} because {the weather is|it's} cool and {pleasant|comfortable|nice}","I like {autumn|fall} because the weather is cool and {pleasant|comfortable|nice} then"),hint:"I like … because …",e:"I like autumn because the weather is cool and pleasant."},
   {t:"type",id:"8d2",q:"Mùa đông tôi thường đi học muộn vì tôi ngủ nướng. (sleep in)",ans:alt("In {the |}winter, I {often|usually} {go|am|come} {to school|late for school|late to school|to class} late because I sleep in","In {the |}winter I {often|usually} {go|come} {to school|to class} late because I sleep in","In {the |}winter, I {often|usually} {am|'m} late for {school|class} because I sleep in","In {the |}winter I {often|usually} {am|'m} late for {school|class} because I sleep in","I {often|usually} {go|come} {to school|to class} late in {the |}winter because I sleep in","I {often|usually} {am|'m} late for {school|class} in {the |}winter because I sleep in","In {the |}winter, I {often|usually} {go|come} {to school|to class} late because I {sleep in|slept in}","In {the |}winter, I {often|usually} {go|come} {to school|to class} late because I sleep in late"),hint:"often · late for school · sleep in",e:"In winter, I often go to school late because I sleep in."},
   {t:"type",id:"8d3",q:"Mùa hè, tôi thường dẫn con ra công viên vào buổi chiều. (take someone to …)",ans:alt("In {the |}summer, I {often|usually} take my {children|kids|child|son|daughter} to the park in the afternoon","In {the |}summer I {often|usually} take my {children|kids|child|son|daughter} to the park in the afternoon","I {often|usually} take my {children|kids|child|son|daughter} to the park in the afternoon in {the |}summer","I {often|usually} take my {children|kids|child|son|daughter} to the park in {the |}summer in the afternoon","In {the |}summer, I {often|usually} take my {children|kids|child|son|daughter} to the park {in the afternoon|in the afternoons}","In {the |}summer, I {often|usually} take my {children|kids|child|son|daughter} to the park every afternoon"),hint:"take my kids to the park",e:"In summer, I often take my children to the park in the afternoon."},
   {t:"type",id:"8d4",q:"Dự báo thời tiết nói hôm nay trời khá lạnh và có gió.",ans:alt("The weather forecast says {it's|it is|that it's|that it is|it will be|that it will be} {quite|pretty|fairly|rather} {cold|chilly} and windy {today|}","The weather forecast says {it's|it is|that it's|that it is|it will be|that it will be} {quite|pretty|fairly|rather} {cold|chilly} and windy","The weather forecast says today {is|will be} {quite|pretty|fairly|rather} {cold|chilly} and windy","The weather forecast says that today {is|will be} {quite|pretty|fairly|rather} {cold|chilly} and windy","The weather forecast says the weather {is|will be} {quite|pretty|fairly|rather} {cold|chilly} and windy today","The weather forecast says it's {quite|pretty|fairly|rather} {cold|chilly} and windy today","According to the weather forecast, {it's|it is|it will be} {quite|pretty|fairly|rather} {cold|chilly} and windy today"),hint:"The weather forecast says …",e:"The weather forecast says it's quite cold and windy today."},
   {t:"type",id:"8d5",q:"Khi trời mưa, tôi thường chỉ nằm ở nhà và lướt điện thoại.",ans:alt("When it rains, I {usually|often} just {stay|lie|lay} at home and {surf|scroll} {on|through} my phone","When it's rainy, I {usually|often} just {stay|lie|lay} at home and {surf|scroll} {on|through} my phone","When it rains, I {usually|often} just {stay|lie|lay} at home and {surf|scroll} my phone","When it's rainy, I {usually|often} just {stay|lie|lay} at home and {surf|scroll} my phone","When it rains, I {usually|often} just {stay|lie|lay} at home and {use|play with|look at} my phone","When it's rainy, I {usually|often} just {stay|lie|lay} at home and {use|play with|look at} my phone","When it rains, I {usually|often} {stay|lie|lay} at home and {surf|scroll} {on|through} my phone","When it's raining, I {usually|often} just {stay|lie|lay} at home and {surf|scroll} {on|through} my phone","When it's rainy, I {usually|often} {stay|lie|lay} at home and {surf|scroll} {on|through} my phone","When it's raining, I {usually|often} just {stay|lie|lay} at home and {use|play with|look at} my phone","When it rains, I {usually|often} just {lie|lay} in bed and {surf|scroll} {on|through} my phone"),hint:"When it rains, I … at home and … on my phone",e:"When it rains, I usually just stay at home and surf on my phone."}
  ]},
  {sub:"8E · Writing: My favourite season",d:"Write 50–80 words about your favourite season. Use the notes below. Your teacher will mark this part.",items:[
   {t:"free",id:"8e",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["My favourite season is … · Mùa yêu thích của bạn","It's often … (sunny, rainy, windy, cloudy, mild, cool, hot, cold) · Thời tiết thường thế nào","I usually … (go swimming, go jogging, take a nap, surf, go for a walk) · Bạn thường làm gì","How do you feel in that season? · Bạn cảm thấy thế nào"],model:"My favourite season is autumn. It's often cool and windy, and sometimes it's cloudy. In autumn, I usually go for a walk in the park in the morning and I take a nap in the afternoon. On the weekend, I often have a picnic with my family. I prefer autumn to summer because it isn't scorching. I feel relaxed and happy in autumn."}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["17"] = { id:"17", title:"Lesson 17: Seasons and Weather", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|spring": "lessons/17/tts/f859947ade66.m.mp3",
"0|flowers grow in spring.": "lessons/17/tts/db1152d7591a.m.mp3",
"0|summer": "lessons/17/tts/d422f1ee1433.m.mp3",
"0|it's hot and sunny in summer.": "lessons/17/tts/9d0d4d27a584.m.mp3",
"0|autumn": "lessons/17/tts/8e190280d311.m.mp3",
"0|the leaves are red and orange in autumn.": "lessons/17/tts/04ea2fea819a.m.mp3",
"0|winter": "lessons/17/tts/f5b0ed1e9497.m.mp3",
"0|i wear a coat and a scarf in winter.": "lessons/17/tts/0e8ed7d4949a.m.mp3",
"0|sunny": "lessons/17/tts/4edacd3687b2.m.mp3",
"0|it's sunny today. let's go for a walk.": "lessons/17/tts/59b61d451393.m.mp3",
"0|weather forecast": "lessons/17/tts/2223d0c5766d.m.mp3",
"0|the weather forecast says it will rain tomorrow.": "lessons/17/tts/3442d4b3fd9f.m.mp3",
"0|rainy": "lessons/17/tts/4984345ff277.m.mp3",
"0|you need an umbrella because it's rainy.": "lessons/17/tts/0ee7fd39221b.m.mp3",
"0|windy": "lessons/17/tts/437cfa14ff05.m.mp3",
"0|it's windy, so i don't use my umbrella.": "lessons/17/tts/03f3d4eb7431.m.mp3",
"0|foggy": "lessons/17/tts/6991c6b57a7e.m.mp3",
"0|be careful when driving. it's foggy this morning.": "lessons/17/tts/75d3bb0ac98d.m.mp3",
"0|wet": "lessons/17/tts/89d09d5cc187.m.mp3",
"0|my shoes are wet because of the rain.": "lessons/17/tts/f5583d4aacc8.m.mp3",
"0|dry": "lessons/17/tts/158c3fa5432f.m.mp3",
"0|it's dry and cloudy in the west today.": "lessons/17/tts/c08da979c948.m.mp3",
"0|cloudy": "lessons/17/tts/e5c524ec53cc.m.mp3",
"0|it's cloudy, but it isn't going to rain.": "lessons/17/tts/37f4857ee007.m.mp3",
"0|snowy": "lessons/17/tts/668867aad591.m.mp3",
"0|it's snowy in winter. the ground is full of snow.": "lessons/17/tts/34e494eaed88.m.mp3",
"0|stormy": "lessons/17/tts/f3e37bf11e36.m.mp3",
"0|it isn't safe to go outside when it's stormy.": "lessons/17/tts/346dac936e86.m.mp3",
"0|mild": "lessons/17/tts/a5852ecac1de.m.mp3",
"0|it's mild and pleasant in spring.": "lessons/17/tts/640df5ac687e.m.mp3",
"0|hot": "lessons/17/tts/f54960b1de22.m.mp3",
"0|it's hot in summer.": "lessons/17/tts/ded2df58c68d.m.mp3",
"0|scorching": "lessons/17/tts/0407848345ab.m.mp3",
"0|it's scorching in summer. it is 38°c.": "lessons/17/tts/59e25594e306.m.mp3",
"0|cool": "lessons/17/tts/be549fc514d3.m.mp3",
"0|it's cool and windy in autumn.": "lessons/17/tts/1e025ca426fa.m.mp3",
"0|chilly": "lessons/17/tts/bd6e1e0647fc.m.mp3",
"0|it's chilly this morning. take a jacket.": "lessons/17/tts/7b9ac5f33770.m.mp3",
"0|cold": "lessons/17/tts/81f0dad5c1b2.m.mp3",
"0|it's cold and snowy in winter.": "lessons/17/tts/42c069857c9e.m.mp3",
"0|what's the weather like today? – it's chilly and wet.": "lessons/17/tts/782699174b2c.m.mp3",
"0|how's the weather? – it's rainy all day today.": "lessons/17/tts/04e5eace99e3.m.mp3",
"0|what do you usually do in summer? – i often go swimming on the weekend.": "lessons/17/tts/d799b447f784.m.mp3",
"0|i often jog / take a nap / surf / go camping.": "lessons/17/tts/e44961fdd630.m.mp3",
"0|hi mai! how many seasons are there in vietnam?": "lessons/17/tts/23ea2c1a937e.m.mp3",
"1|hello john! in my country, there are four seasons. we have spring, summer, autumn and winter.": "lessons/17/tts/02828fab366e.f.mp3",
"0|so what's the weather like in spring?": "lessons/17/tts/a9ad4f172562.m.mp3",
"1|it's mild and pleasant. i really love going on picnics in spring.": "lessons/17/tts/dfe7af9d7902.f.mp3",
"0|i prefer winter to spring because i like sleeping all day in bed.": "lessons/17/tts/4889ec162b4d.m.mp3",
"1|that sounds great!": "lessons/17/tts/f99bf40aa345.f.mp3",
"0|i can park here.": "lessons/17/tts/d2dab0dbeeff.m.mp3",
"0|you can sit here.": "lessons/17/tts/01413fa54521.m.mp3",
"0|he can help us.": "lessons/17/tts/ebaa974dd91f.m.mp3",
"0|we can have lunch outside.": "lessons/17/tts/f8ba109fb23f.m.mp3",
"0|they can come to dinner tonight.": "lessons/17/tts/71fa5f63c66f.m.mp3",
"0|i can't park there.": "lessons/17/tts/99ac58b6c942.m.mp3",
"0|you can't sit here.": "lessons/17/tts/4ed7aa77cdfb.m.mp3",
"0|he can't help us.": "lessons/17/tts/83edeb04b0c1.m.mp3",
"0|we can't have lunch outside.": "lessons/17/tts/dc51f928cc30.m.mp3",
"0|they can't come to dinner tonight.": "lessons/17/tts/2bce1f8721fd.m.mp3",
"0|can /kən/ – đọc lướt, không nhấn": "lessons/17/tts/75d4f9f50bbd.m.mp3",
"0|can /kæn/ – nhấn mạnh": "lessons/17/tts/f8a4c5da7108.m.mp3",
"0|can't /kɑːnt/ (bre) · /kænt/ (ame)": "lessons/17/tts/37f83cf129fe.m.mp3",
"0|what's the weather like today?": "lessons/17/tts/97bdad91466c.m.mp3",
"0|how's the weather?": "lessons/17/tts/7bdd2ebf0987.m.mp3",
"0|it's chilly and wet. it's rainy all day today.": "lessons/17/tts/514ab29cb9a8.m.mp3",
"0|what do you usually do in summer?": "lessons/17/tts/d1d993706017.m.mp3",
"0|i often go swimming on the weekend.": "lessons/17/tts/8f636407b960.m.mp3",
"0|what's your favourite season?": "lessons/17/tts/360971e3fc3c.m.mp3",
"0|i prefer winter to spring.": "lessons/17/tts/207782cc0ee0.m.mp3",
"0|don't forget your umbrella.": "lessons/17/tts/e0db9386dbbc.m.mp3",
"0|it looks like rain.": "lessons/17/tts/98a02ebd802b.m.mp3",
"0|can i park here?": "lessons/17/tts/2b559e109f15.m.mp3",
"0|sorry, you can't park there.": "lessons/17/tts/d05b0112c352.m.mp3",
"0|let's check the weather forecast.": "lessons/17/tts/bb56f93c66dd.m.mp3",
"0|it's scorching today, so i don't want to go outside.": "lessons/17/tts/c54863fd90c1.m.mp3",
"0|the weather forecast says it will be cloudy and windy tomorrow.": "lessons/17/tts/b59c5acb941f.m.mp3",
"0|it's chilly in the morning, but it's mild in the afternoon.": "lessons/17/tts/57a2a358dddf.m.mp3",
"0|it's too chilly to wear sandals, so i put on a jacket and a scarf.": "lessons/17/tts/f77997764f04.m.mp3",
"0|it's stormy, so we stay at home and do the laundry.": "lessons/17/tts/4a13b9d33aa8.m.mp3",
"0|extremely hot": "lessons/17/tts/021612faa2ac.m.mp3",
"0|having no cloud in the sky": "lessons/17/tts/e8ee6a7e8b1a.m.mp3",
"0|covering with water": "lessons/17/tts/3d0acd9d6901.m.mp3",
"0|having no water on it": "lessons/17/tts/f1214dfafea9.m.mp3",
"0|having fog in the air": "lessons/17/tts/a8d11f91568a.m.mp3",
"0|very cold, but not freezing": "lessons/17/tts/55a4c3e86a48.m.mp3",
"0|full of strong sunlight": "lessons/17/tts/4424c02326ba.m.mp3",
"0|not hot or cold": "lessons/17/tts/e8ae56e0b878.m.mp3",
"0|you can't park there.": "lessons/17/tts/9db24f62145d.m.mp3",
"0|i can help you.": "lessons/17/tts/26ed87a67163.m.mp3",
"0|i can't help you.": "lessons/17/tts/6e14cd1a8b85.m.mp3",
"0|we can park here.": "lessons/17/tts/4b8a074cf9c6.m.mp3",
"0|max can't go with me.": "lessons/17/tts/9d0a6c290a19.m.mp3",
"0|windy.": "lessons/17/tts/069a38b2c5c6.m.mp3",
"0|rainy.": "lessons/17/tts/56f4f5e1fbd7.m.mp3",
"0|dry and cloudy.": "lessons/17/tts/664b4e060c8a.m.mp3",
"0|cloudy and sunny.": "lessons/17/tts/b33e32ccc907.m.mp3",
"0|it's sunny and hot today. it's about 34 degrees. i think it's a good day for the swimming pool.": "lessons/17/tts/ae887b10d761.m.mp3",
"0|it's cloudy and mild today. it looks like rain, so i have an umbrella.": "lessons/17/tts/05494b559a72.m.mp3",
"0|what is your favourite season? why?": "lessons/17/tts/75fe1c5808f8.m.mp3",
"0|my favourite season is autumn because it's cool and pleasant. i often go for a walk in the park.": "lessons/17/tts/ea6713772bf8.m.mp3",
"0|my favourite season is summer. it's hot and sunny, so i often go swimming on the weekend.": "lessons/17/tts/1ffbd0dc4c20.m.mp3",
"0|i often go swimming and i sometimes go camping with my friends. in the afternoon i take a nap.": "lessons/17/tts/8183d8d4e0ff.m.mp3",
"0|in summer, i usually take my children to the park in the evening. we enjoy the sunshine and drink iced tea.": "lessons/17/tts/4b4be4876542.m.mp3",
"0|what do you usually do when it's rainy?": "lessons/17/tts/1f146bf699b9.m.mp3",
"0|when it's rainy, i stay indoors. i drink hot tea and watch a movie.": "lessons/17/tts/34d363bd3c5c.m.mp3",
"0|when it's rainy, i often take a nap or surf on my phone at home.": "lessons/17/tts/756629ef7a58.m.mp3",
"0|what is the weather usually like in your city or town?": "lessons/17/tts/3ddcb8f97252.m.mp3",
"0|it's usually hot and sunny. it usually rains in the afternoon.": "lessons/17/tts/3c491469ebe1.m.mp3",
"0|it's usually cool and cloudy. it sometimes rains in the evening.": "lessons/17/tts/76e245086b25.m.mp3",
"0|does it often rain in your city?": "lessons/17/tts/60d3e1f1bc19.m.mp3",
"0|yes, it does. it rains a lot from may to october.": "lessons/17/tts/9d5d0ade8567.m.mp3",
"0|no, it doesn't. it's usually dry here.": "lessons/17/tts/2d80dc2deee0.m.mp3",
"0|is it windy or foggy in your city?": "lessons/17/tts/9685db7084bf.m.mp3",
"0|it's sometimes windy, but it isn't foggy.": "lessons/17/tts/580d8056345f.m.mp3",
"0|it's often foggy in the morning in winter.": "lessons/17/tts/5591f8092ed6.m.mp3",
"0|what do you wear when it's chilly?": "lessons/17/tts/294a79d0b904.m.mp3",
"0|i wear a jacket and a scarf when it's chilly.": "lessons/17/tts/50d2776e9eae.m.mp3",
"0|when it's chilly, i wear a jumper and jeans.": "lessons/17/tts/dd080e075dd8.m.mp3",
"0|do you prefer summer or winter? why?": "lessons/17/tts/0e4f08378ca8.m.mp3",
"0|i prefer summer to winter because i like swimming.": "lessons/17/tts/d3367045c537.m.mp3",
"0|i prefer winter to summer because it's cool and i can sleep well.": "lessons/17/tts/26301ec9a1ac.m.mp3",
"0|where can you go outdoors when it's sunny?": "lessons/17/tts/abb0edcb9ccd.m.mp3",
"0|i can go to the park or the beach.": "lessons/17/tts/c378f2935891.m.mp3",
"0|i can go jogging by the river.": "lessons/17/tts/bfbf7d0b0290.m.mp3",
"0|welcome to the weather forecast.": "lessons/17/tts/2e121a4eb925.m.mp3",
"0|in the north of the country it's very windy and cold.": "lessons/17/tts/54d3372964af.m.mp3",
"0|there may be a thunderstorm in the afternoon.": "lessons/17/tts/adb49fbbb7ed.m.mp3",
"0|the weather is dry but cloudy in the west.": "lessons/17/tts/d024824d678e.m.mp3",
"0|i can park here, but you can't park there.": "lessons/17/tts/c6de8419ced2.m.mp3",
"0|it's cloudy most of the time but sunny this afternoon.": "lessons/17/tts/d3c540d7ef0c.m.mp3",
"0|how's the weather today?": "lessons/17/tts/0213a85b9432.m.mp3",
"0|it's chilly and wet today.": "lessons/17/tts/daca98ddb18b.m.mp3",
"0|the weather forecast says it's going to be rainy tomorrow.": "lessons/17/tts/a990dd6a1d03.m.mp3",
"0|you can't park here.": "lessons/17/tts/7a388b910049.m.mp3",
"0|it's stormy, so it isn't safe to go outside.": "lessons/17/tts/e16b7c1d1787.m.mp3",
"0|it's twenty-five degrees today.": "lessons/17/tts/e5d9862aa9a3.m.mp3",
"0|it's thirty-eight degrees in the sun.": "lessons/17/tts/ebcde58a713e.m.mp3",
"0|the temperature is around thirteen degrees.": "lessons/17/tts/d470710c3561.m.mp3",
"0|it's fifteen degrees in the south.": "lessons/17/tts/14cabdd35aa9.m.mp3",
"0|it's rainy today, so take an umbrella.": "lessons/17/tts/bc17731344a6.m.mp3",
"0|i usually go swimming in summer.": "lessons/17/tts/2767f5fe4394.m.mp3",
"0|she can go jogging in the morning.": "lessons/17/tts/b33592801f41.m.mp3",
"0|he often plays badminton when it is sunny.": "lessons/17/tts/a57a90edfc84.m.mp3",
"0|we can't go outside because it's stormy.": "lessons/17/tts/371d54cc1e3c.m.mp3",
"0|i prefer winter to summer.": "lessons/17/tts/0ce4d427475a.m.mp3",
"0|my favourite season is autumn. it's often cool and windy, and sometimes it's cloudy. in autumn, i usually go for a walk in the park in the morning and i take a nap in the afternoon. on the weekend, i often have a picnic with my family. i prefer autumn to summer because it isn't scorching. i feel relaxed and happy in autumn.": "lessons/17/tts/fcfdc04e7531.m.mp3"
});
/* TTS-CLIPS-END */
