/* ====== DỮ LIỆU BÀI 21 · SPORTS AND EXERCISE (Thể thao và tập luyện) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập */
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

const VOCAB = [
 {w:"Football / Soccer",say:"football",ipa:"/ˈfʊtbɔːl/ — /ˈsɒkə/",vi:"bóng đá",ex:"My son plays football every Saturday.",img:"Football"},
 {w:"Basketball",ipa:"/ˈbɑːskɪtbɔːl/",vi:"bóng rổ",ex:"Basketball players are usually very tall.",img:"Basketball"},
 {w:"Cycling",ipa:"/ˈsaɪklɪŋ/",vi:"đạp xe",ex:"I go cycling with my friends on Sunday mornings.",img:"Cycling"},
 {w:"Badminton",ipa:"/ˈbædmɪntən/",vi:"cầu lông",ex:"We play badminton after work twice a week.",img:"Badminton"},
 {w:"Tennis",ipa:"/ˈtenɪs/",vi:"quần vợt",ex:"Do you want to play tennis this weekend?",img:"Tennis"},
 {w:"Yoga",ipa:"/ˈjəʊɡə/",vi:"yoga",ex:"She does yoga every morning before breakfast.",img:"Yoga"},
 {w:"Goal",ipa:"/ɡəʊl/",vi:"khung thành; bàn thắng",ex:"He kicked the ball into the goal.",img:"Goal"},
 {w:"Basket",ipa:"/ˈbɑːskɪt/",vi:"rổ (bóng rổ)",ex:"She threw the ball into the basket.",img:"Basket"},
 {w:"Net",ipa:"/net/",vi:"lưới",ex:"The ball hit the net.",img:"Net"},
 {w:"Shuttlecock",ipa:"/ˈʃʌtlkɒk/",vi:"quả cầu lông",ex:"Hit the shuttlecock over the net.",img:"Shuttlecock"},
 {w:"Tennis ball",ipa:"/ˈtenɪs bɔːl/",vi:"quả bóng tennis",ex:"I need some new tennis balls.",img:"Tennis_ball"},
 {w:"Racket",ipa:"/ˈrækɪt/",vi:"cái vợt",ex:"I left my badminton racket at home.",img:"Racket"},
 {w:"Jump",ipa:"/dʒʌmp/",vi:"nhảy, bật nhảy",ex:"Basketball players can jump really high.",img:"Jump"},
 {w:"Throw",ipa:"/θrəʊ/",vi:"ném",ex:"Throw the ball to me!",img:"Throw"},
 {w:"Catch",ipa:"/kætʃ/",vi:"bắt (bóng)",ex:"The goalkeeper caught the ball.",img:"Catch"},
 {w:"Hit",ipa:"/hɪt/",vi:"đánh (bóng, cầu)",ex:"Hit the ball as hard as you can.",img:"Hit"},
 {w:"Pass",ipa:"/pɑːs/",vi:"chuyền (bóng)",ex:"Pass the ball to Nam. He's free!",img:"Pass"},
 {w:"Score",ipa:"/skɔːr/",vi:"ghi bàn, ghi điểm",ex:"Our team scored two goals in the second half.",img:"Score"},
 {w:"Stretch",ipa:"/stretʃ/",vi:"giãn cơ, duỗi người",ex:"Always stretch before you go running.",img:"Stretch"},
 {w:"Lift",ipa:"/lɪft/",vi:"nâng, nhấc (tạ)",ex:"He lifts weights at the gym three times a week.",img:"Lift"}
];

const PLAYGODO = [
 ["play","ball games, games with a racket, team sports · trò chơi có bóng / vợt, môn đồng đội","play football · play tennis · play basketball · play badminton · play volleyball · play golf"],
 ["go","activities ending in -ing · hoạt động có đuôi -ing","go swimming · go cycling · go running · go hiking · go skiing"],
 ["do","exercise and activities without a ball · tập luyện, không dùng bóng","do yoga · do exercise · do weight training · do boxing"]
];

const PHRASES = [
 ["","Do you play any sports?","Bạn có chơi môn thể thao nào không?"],
 ["","How often do you work out?","Bạn tập thể dục bao lâu một lần?"],
 ["","I go to the gym three times a week.","Tôi đi tập gym ba lần một tuần."],
 ["","You're in great shape!","Trông dáng bạn đẹp quá! / Bạn khỏe khoắn quá!"],
 ["","How do you keep in shape?","Bạn giữ dáng bằng cách nào?"],
 ["","I'm not really into sports.","Tôi không mê thể thao lắm."],
 ["","I'm a big football fan.","Tôi là fan bóng đá cuồng nhiệt."],
 ["","Which team do you support?","Bạn ủng hộ đội nào?"],
 ["","Who won the match?","Đội nào thắng trận đấu?"],
 ["","It was a draw.","Hai đội hòa nhau."],
 ["","Do you want to join us?","Bạn có muốn chơi cùng chúng tôi không?"],
 ["","Let's warm up first.","Khởi động trước đã nhé."]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary A · Sports and Equipment (Môn thể thao và dụng cụ)",words:["Football / Soccer","Basketball","Cycling","Badminton","Tennis","Yoga","Goal","Basket","Net","Shuttlecock","Tennis ball","Racket"],audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_sports.mp3"}},
 {type:"vocab",c:"mint",title:"Vocabulary B · Actions (Hành động)",words:["Jump","Throw","Catch","Hit","Pass","Score","Stretch","Lift"],audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_actions.mp3"}},
 {type:"table",c:"lemon",title:"PLAY, GO or DO?",table:{head:["Verb","Dùng với","Ví dụ"],rows:PLAYGODO},note:"e.g. I usually do yoga after work with my co-workers."},
 {type:"grammar",c:"sky",title:"Grammar · Conjunctions (Liên từ)",items:[
   {rule:"BUT (nhưng) + S + V: hai ý trái ngược",ex:["I like football, but I don't like running."]},
   {rule:"OR (hoặc, hay): lựa chọn",ex:["Do you want tea or coffee?"]},
   {rule:"BECAUSE / SINCE / AS (vì) + S + V",ex:["I stayed at home because it was raining.","We went to the park since the weather was really nice."]},
   {rule:"BECAUSE OF / DUE TO (vì, do) + N / V-ing",ex:["I stayed at home because of the heavy rain."],note:"because + mệnh đề (S + V) · because of + danh từ / V-ing."},
   {rule:"SO (nên, vì vậy) + S + V: kết quả",ex:["It rains heavily, so I stay at home."]},
   {rule:"ALTHOUGH / THOUGH (mặc dù) + S + V",ex:["Although I'm busy, I try to spend time playing sports."],note:"Không dùng although và but trong cùng một câu."}
 ]},
 {type:"grammar",c:"lav",title:"Practice · Listen and fill in the blanks",audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/conjunctions_fill.mp3"},items:[
   {rule:"Nghe và điền vào chỗ trống",ex:["I enjoy playing badminton because it helps me relax after a busy day at work.","I wanted to go cycling with my friends, but I had to stay home because I wasn't feeling well.","She goes swimming twice a week, since she wants to stay fit and healthy.","We can play tennis or badminton this afternoon, but we don't have enough time for both.","Although the weather was quite cold, they still went running in the park."]}
 ]},
 {type:"phrases",c:"peach",title:"Mở rộng · Mẫu câu hữu ích",phrases:PHRASES}
];

const L1_AUDIO = [{label:"Sports and exercise (6 conversations)",src:"audio/sports_talk.mp3"}];
const L2_AUDIO = [{label:"Do you play sports? (6 conversations)",src:"audio/do_you_play_sports.mp3"}];
const FILL_AUDIO = [{label:"Conjunctions (5 sentences)",src:"audio/conjunctions_fill.mp3"}];
const PICS = ["Picture A","Picture B","Picture C","Picture D","Picture E","Picture F"];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng qua hình ảnh",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture and choose the correct word.",dvi:"Nhìn hình và chọn từ đúng.",items:[
   {t:"mcq",id:"1b1",img:"Badminton",q:"They're playing ___.",o:["tennis","badminton","basketball","yoga"],a:1,e:"badminton = cầu lông."},
   {t:"mcq",id:"1b2",img:"Shuttlecock",q:"What's this?",o:["a tennis ball","a net","a shuttlecock","a basket"],a:2,e:"shuttlecock = quả cầu lông."},
   {t:"mcq",id:"1b3",img:"Yoga",q:"They're doing ___.",o:["yoga","cycling","football","boxing"],a:0,e:"do yoga = tập yoga."},
   {t:"mcq",id:"1b4",img:"Racket",q:"You hit the ball with a ___.",o:["goal","basket","racket","net"],a:2,e:"racket = cái vợt."},
   {t:"mcq",id:"1b5",img:"Score",q:"The ball is in the net. He ___ a goal!",o:["caught","scored","threw","stretched"],a:1,e:"score a goal = ghi bàn."},
   {t:"mcq",id:"1b6",img:"Lift",q:"She's ___ weights at the gym.",o:["lifting","jumping","passing","hitting"],a:0,e:"lift weights = nâng tạ."},
   {t:"mcq",id:"1b7",img:"Stretch",q:"He's ___ before his run.",o:["catching","throwing","stretching","scoring"],a:2,e:"stretch = giãn cơ, duỗi người."},
   {t:"mcq",id:"1b8",img:"Catch",q:"The goalkeeper ___ the ball.",o:["catches","passes","lifts","jumps"],a:0,e:"catch = bắt bóng. Thủ môn bắt bóng."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với từ",d:"Tap a picture on the left, then tap the correct word on the right.",dvi:"Bấm một hình ở cột trái, rồi bấm từ đúng ở cột phải.",items:[
   {t:"match",id:"1c",pairs:["Goal","Basket","Net","Tennis ball","Cycling","Basketball"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"tennis",img:"Tennis"},
   {t:"scramble",id:"1d2",word:"throw",img:"Throw"},
   {t:"scramble",id:"1d3",word:"jump",img:"Jump"},
   {t:"scramble",id:"1d4",word:"racket",img:"Racket"},
   {t:"scramble",id:"1d5",word:"pass",img:"Pass"},
   {t:"scramble",id:"1d6",word:"cycling",img:"Cycling"}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"badminton",q:"",ans:["badminton"],e:"badminton = cầu lông."},
   {t:"type",id:"1e2",say:"basketball",q:"",ans:["basketball","basket ball"],e:"basketball = bóng rổ (viết liền)."},
   {t:"type",id:"1e3",say:"stretch",q:"",ans:["stretch"],e:"stretch = giãn cơ. Chú ý: tch."},
   {t:"type",id:"1e4",say:"shuttlecock",q:"",ans:["shuttlecock","shuttle cock"],e:"shuttlecock = quả cầu lông."},
   {t:"type",id:"1e5",say:"score",q:"",ans:["score"],e:"score = ghi bàn, ghi điểm."},
   {t:"type",id:"1e6",say:"catch",q:"",ans:["catch"],e:"catch = bắt (bóng). Quá khứ: caught."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"I like football, but I don't like running.",q:"“I like football, but I don't like running.”",o:["Tôi thích bóng đá và chạy bộ.","Tôi thích bóng đá, nhưng tôi không thích chạy bộ.","Tôi không thích bóng đá vì phải chạy nhiều."],a:1,e:"but = nhưng (hai ý trái ngược)."},
   {t:"mcq",id:"1f2",say:"He scored a goal, so his team won the match.",q:"“He scored a goal, so his team won the match.”",o:["Anh ấy ghi một bàn, nên đội của anh ấy thắng trận.","Anh ấy ghi bàn vì đội của anh ấy thắng.","Đội của anh ấy thua dù anh ấy ghi bàn."],a:0,e:"so = nên, vì vậy (chỉ kết quả). score a goal = ghi bàn."},
   {t:"mcq",id:"1f3",say:"Although she's very busy, she does yoga every morning.",q:"“Although she's very busy, she does yoga every morning.”",o:["Cô ấy rất bận vì sáng nào cũng tập yoga.","Cô ấy rất bận nên không tập yoga.","Mặc dù rất bận, sáng nào cô ấy cũng tập yoga."],a:2,e:"although = mặc dù."},
   {t:"type",id:"1f4",q:"Tôi thường chơi cầu lông với đồng nghiệp sau giờ làm.",ans:alt("I {usually|often|normally} play badminton with my {colleagues|co-workers|coworkers|workmates} after work"),e:"I usually play badminton with my colleagues after work. (play + môn có vợt)"},
   {t:"type",id:"1f5",q:"Bạn muốn chơi tennis hay bóng rổ?",ans:alt("{Do you want|Would you like} to play tennis or basketball","{Do you want|Would you like} to play tennis or {to |}play basketball"),e:"Do you want to play tennis or basketball? (or = hay, hoặc)"},
   {t:"type",id:"1f6",q:"Anh ấy ném quả bóng vào rổ.",ans:alt("He {threw|throws|is throwing|'s throwing} the ball into the basket","He {threw|throws|is throwing|'s throwing} the ball in the basket"),e:"He threw the ball into the basket. (throw – threw – thrown)"},
   {t:"type",id:"1f7",q:"Hãy giãn cơ trước khi chạy bộ.",ans:alt("{|Please |Let's |Remember to |Always }stretch before {you go running|you run|running|going running|you go jogging|jogging|you jog}","{You should|We should} stretch before {you go running|we go running|you run|we run|running|going running|jogging}"),e:"Stretch before you go running."},
   {t:"mcq",id:"1f8",say:"She's very slim because she goes swimming every day.",q:"“She's very slim because she goes swimming every day.”",o:["Cô ấy rất mảnh mai vì ngày nào cô ấy cũng đi bơi.","Cô ấy đi bơi mỗi ngày nên rất mệt.","Cô ấy gầy nên không thích đi bơi."],a:0,e:"slim (Bài 16) = mảnh mai. because + S + V = vì."},
   {t:"mcq",id:"1f9",say:"I'm looking for a new pair of sneakers because I want to go running.",q:"“I'm looking for a new pair of sneakers because I want to go running.”",o:["Tôi đang chạy bộ bằng đôi giày thể thao mới.","Tôi đang tìm một đôi giày thể thao mới vì tôi muốn đi chạy bộ.","Tôi muốn mua giày mới nhưng không thích chạy bộ."],a:1,e:"a pair of sneakers (Bài 19) = một đôi giày thể thao. go running = đi chạy bộ."},
   {t:"type",id:"1f10",q:"Anh trai tôi rất vạm vỡ vì anh ấy tập tạ mỗi ngày.",ans:alt("My {older |elder |big |}brother is {very |really |}muscular {because|since|as} he {lifts weights|does weight training|goes to the gym|works out} every day","My {older |elder |big |}brother is {very |really |}muscular {because|since|as} he {lifts weights|does weight training|goes to the gym|works out} everyday"),e:"My brother is very muscular because he lifts weights every day. (muscular – Bài 16)"},
   {t:"type",id:"1f11",q:"Tôi muốn đi đạp xe, nhưng tôi phải dọn dẹp nhà cửa.",ans:alt("I {want|wanted|would like|'d like} to go cycling{| with my friends} but I {have to|had to|must|need to|needed to} {clean the house|do the housework|tidy the house|tidy up the house|clean up the house|clean my house|tidy my house}"),e:"I want to go cycling, but I have to clean the house. (clean the house / do the housework – Bài 18)"},
   {t:"type",id:"1f12",q:"Mặc dù cây vợt này khá đắt, tôi vẫn mua nó.",ans:alt("{Although|Though|Even though} this racket is {quite |pretty |rather |a bit |}expensive I {still |}{bought|buy|will buy|'ll buy|will still buy|'ll still buy|am going to buy|'m going to buy|am still going to buy|'m still going to buy} it","I {still |}{bought|buy|will buy|'ll buy} this racket {although|though|even though} it is {quite |pretty |rather |a bit |}expensive","I {still |}{bought|buy|will buy|'ll buy} this racket {although|though|even though} it's {quite |pretty |rather |a bit |}expensive"),e:"Although this racket is quite expensive, I still bought it. (expensive, buy – Bài 19). Không thêm but."}
  ]},
  {sub:"1G · Play, go or do?",subvi:"Chọn play, go hay do",d:"Choose the correct verb.",dvi:"Chọn động từ đúng đi với mỗi hoạt động.",items:[
   {t:"mcq",id:"1g1",q:"___ yoga",o:["play","go","do"],a:2,compact:true,e:"do yoga."},
   {t:"mcq",id:"1g2",q:"___ swimming",o:["play","go","do"],a:1,compact:true,e:"go + V-ing: go swimming."},
   {t:"mcq",id:"1g3",q:"___ badminton",o:["play","go","do"],a:0,compact:true,e:"play + môn có vợt/bóng: play badminton."},
   {t:"mcq",id:"1g4",q:"___ cycling",o:["play","go","do"],a:1,compact:true,e:"go cycling."},
   {t:"mcq",id:"1g5",q:"___ weight training",o:["play","go","do"],a:2,compact:true,e:"do weight training (tập tạ)."},
   {t:"mcq",id:"1g6",q:"___ volleyball",o:["play","go","do"],a:0,compact:true,e:"play volleyball."},
   {t:"mcq",id:"1g7",q:"___ hiking",o:["play","go","do"],a:1,compact:true,e:"go hiking (đi bộ đường dài, leo núi)."},
   {t:"mcq",id:"1g8",q:"___ exercise",o:["play","go","do"],a:2,compact:true,e:"do exercise (tập thể dục)."}
  ]}
 ]},

 {id:"p2",c:"lav",n:"2",t:"Grammar: Conjunctions",tvi:"Liên từ: but, or, because, so, although…",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"but + S + V",vi:"nhưng (hai ý trái ngược)",ex:"I like football, but I don't like running."},
   {en:"or",vi:"hoặc, hay (lựa chọn)",ex:"Do you want tea or coffee?"},
   {en:"because / since / as + S + V",vi:"vì (+ mệnh đề)",ex:"I stayed at home because it was raining."},
   {en:"because of / due to + noun / V-ing",vi:"vì, do (+ danh từ)",ex:"I stayed at home because of the heavy rain."},
   {en:"so + S + V",vi:"nên, vì vậy (kết quả)",ex:"It was raining heavily, so I stayed at home."},
   {en:"although / though + S + V",vi:"mặc dù (KHÔNG thêm but)",ex:"Although I'm busy, I try to spend time playing sports."}
  ],items:[
   {t:"mcq",id:"2a",q:"I stayed at home ___ it was raining.",o:["because","because of","but"],a:0,e:"it was raining là mệnh đề (S + V) → because."},
   {t:"mcq",id:"2b",q:"We went to the park ___ the weather was really nice.",o:["since","because of","or"],a:0,e:"since + S + V = vì."},
   {t:"mcq",id:"2c",q:"The match was cancelled ___ the heavy rain.",o:["because","because of","so"],a:1,e:"the heavy rain là danh từ → because of."},
   {t:"mcq",id:"2d",q:"I like tennis, ___ I'm not very good at it.",o:["so","because","but"],a:2,e:"Hai ý trái ngược → but."},
   {t:"mcq",id:"2e",q:"Do you want to go swimming ___ cycling?",o:["or","but","so"],a:0,e:"Lựa chọn → or."},
   {t:"mcq",id:"2f",q:"It was very hot, ___ we didn't go running.",o:["because","so","although"],a:1,e:"Kết quả → so."},
   {t:"mcq",id:"2g",q:"___ he's sixty, he still plays football every weekend.",o:["Although","Because","So"],a:0,e:"Although = mặc dù."},
   {t:"mcq",id:"2h",q:"She goes to the gym ___ she wants to lose weight.",o:["because of","because","but"],a:1,e:"she wants… là mệnh đề → because."},
   {t:"mcq",id:"2i",q:"He couldn't play in the match ___ his knee injury.",o:["as","so","due to"],a:2,e:"his knee injury là danh từ → due to (= because of)."},
   {t:"mcq",id:"2j",q:"___ it was late, we decided to stop playing.",o:["As","But","Or"],a:0,e:"As + S + V = vì."},
   {t:"mcq",id:"2k",q:"We lost the game ___ we played really well.",o:["so","although","because of"],a:1,e:"Thua dù chơi hay → although."},
   {t:"mcq",id:"2l",q:"I didn't go cycling ___ feeling tired.",o:["because","because of","so"],a:1,e:"feeling tired là V-ing → because of."}
  ]},
  {sub:"2B · Listen and fill in the blanks",subvi:"Nghe và điền vào chỗ trống",d:"Listen and write the missing words.",dvi:"Nghe và viết phần còn thiếu trong mỗi câu.",audioTitle:"🎧 Listen:",audio:FILL_AUDIO,items:[
   {t:"type",id:"2b1",q:"1. I enjoy playing badminton because ________ after a busy day at work.",ans:alt("it helps me relax","it helps me to relax"),hint:"4 từ",e:"I enjoy playing badminton because it helps me relax after a busy day at work."},
   {t:"type",id:"2b2",q:"2. I wanted to ________, but I had to stay home because I wasn't feeling well.",ans:alt("go cycling with my friends"),hint:"5 từ",e:"I wanted to go cycling with my friends, but I had to stay home…"},
   {t:"type",id:"2b3",q:"3. She goes swimming twice a week, ________ and healthy.",ans:alt("since she wants to stay fit"),hint:"6 từ",e:"…since she wants to stay fit and healthy."},
   {t:"type",id:"2b4",q:"4. We can play tennis or badminton this afternoon, but ________ for both.",ans:alt("we {don't|do not} have enough time"),hint:"5 từ",e:"…but we don't have enough time for both."},
   {t:"type",id:"2b5",q:"5. ________ cold, they still went running in the park.",ans:alt("{Although|Though} the weather was quite"),hint:"5 từ",e:"Although the weather was quite cold, they still went running in the park."}
  ]},
  {sub:"2C · Join the sentences",subvi:"Nối hai câu bằng liên từ cho sẵn",d:"Join the two sentences with the word in brackets. Write the full sentence.",dvi:"Nối hai câu thành một câu, dùng từ trong ngoặc. Viết cả câu.",items:[
   {t:"type",id:"2c1",q:"It was raining. We played football. (although)",ans:alt("{Although|Though|Even though} it was raining we {still |}played football","We {still |}played football {although|though|even though} it was raining"),e:"Although it was raining, we played football."},
   {t:"type",id:"2c2",q:"I was tired. I went to bed early. (so)",ans:alt("I was {very |really |}tired so I went to bed early"),e:"I was tired, so I went to bed early."},
   {t:"type",id:"2c3",q:"He goes to the gym. He wants to be muscular. (because)",ans:alt("He goes to the gym because he wants to be muscular","Because he wants to be muscular he goes to the gym"),e:"He goes to the gym because he wants to be muscular."},
   {t:"type",id:"2c4",q:"The match was cancelled. There was a storm. (because of)",ans:alt("The match was {cancelled|canceled} because of {the|a} storm","Because of {the|a} storm the match was {cancelled|canceled}"),e:"The match was cancelled because of the storm. (because of + danh từ)"},
   {t:"type",id:"2c5",q:"She likes swimming. She doesn't like cycling. (but)",ans:alt("She likes swimming but she {doesn't|does not} like cycling","She likes swimming but {not|doesn't like|does not like} cycling"),e:"She likes swimming, but she doesn't like cycling."},
   {t:"type",id:"2c6",q:"Do you want to play tennis? Do you want to play badminton? (or)",ans:alt("Do you want to play tennis or badminton","Do you want to play tennis or {to |}play badminton"),e:"Do you want to play tennis or badminton?"},
   {t:"type",id:"2c7",q:"I didn't go running. My knee hurt. (since)",ans:alt("I didn't go running since my knee {hurt|was hurting|hurts}","Since my knee {hurt|was hurting} I didn't go running","I did not go running since my knee {hurt|was hurting}","Since my knee {hurt|was hurting} I did not go running"),e:"I didn't go running since my knee hurt."},
   {t:"type",id:"2c8",q:"He couldn't play. He had a bad back. (due to)",ans:alt("He {couldn't|could not} play due to {his|a} bad back","He {couldn't|could not} play due to having a bad back","Due to {his|a} bad back he {couldn't|could not} play"),e:"He couldn't play due to his bad back. (due to + danh từ)"}
  ]},
  {sub:"2D · Translation: conjunctions",subvi:"Dịch câu sang tiếng Anh, dùng liên từ",d:"Translate into English.",dvi:"Dịch các câu sau sang tiếng Anh.",noPrompt:true,items:[
   {t:"type",id:"2d1",q:"Tôi thích chạy bộ, nhưng tôi không có nhiều thời gian để chạy thường xuyên.",ans:alt("I like {running|jogging|to run|to jog} but I {don't|do not} have {much|a lot of|enough} time to {run|go running|jog|go jogging|do it} {regularly|often}"),e:"I like running, but I don't have much time to run regularly."},
   {t:"type",id:"2d2",q:"Tôi tập thể dục thường xuyên, nên tôi cảm thấy khỏe và có nhiều năng lượng hơn.",ans:alt("I {exercise|do exercise|work out} regularly so I feel {healthy|healthier|strong|stronger|fit|fitter|good|great|well} and {have more energy|I have more energy|more energetic}","I {exercise|do exercise|work out} regularly so I feel {healthy|healthier|strong|stronger|fit|fitter|good|great|well} and have {much |a lot |}more energy"),e:"I exercise regularly, so I feel healthier and have more energy."},
   {t:"type",id:"2d3",q:"Cuối tuần này bạn muốn chơi tennis hay cầu lông?",ans:alt("{Do you want|Would you like} to play tennis or badminton this weekend","This weekend {do you want|would you like} to play tennis or badminton"),e:"Do you want to play tennis or badminton this weekend?"},
   {t:"type",id:"2d4",q:"Trông dáng bạn rất đẹp. Bạn có chơi thể thao không?",ans:alt("{You're|You are} in {great|good|very good|really good|amazing|excellent} shape. Do you play {sports|sport|any sports|any sport}","You look {very |really |so |}{fit|great|good}. Do you play {sports|sport|any sports|any sport}","You have a {great|good|nice|beautiful} {figure|body}. Do you play {sports|sport|any sports|any sport}"),e:"You're in great shape. Do you play any sports? (be in great shape = có thân hình khỏe đẹp)"},
   {t:"type",id:"2d5",q:"Mặc dù không có nhiều thời gian, cô ấy vẫn cố gắng tập thể dục mỗi ngày.",ans:alt("{Although|Though|Even though} she {doesn't|does not} have {much|a lot of} time she {still |}tries to {exercise|do exercise|work out} every day","She {still |}tries to {exercise|do exercise|work out} every day {although|though|even though} she {doesn't|does not} have {much|a lot of} time"),e:"Although she doesn't have much time, she still tries to exercise every day."},
   {t:"type",id:"2d6",q:"Trận đấu bị hoãn vì trời mưa to.",ans:alt("The {match|game} was {postponed|cancelled|canceled|put off|delayed} {because of|due to} {the |}heavy rain","The {match|game} was {postponed|cancelled|canceled|put off|delayed} {because|since|as} it {was raining|rained} {heavily|hard|a lot}"),e:"The match was postponed because of the heavy rain. (because of + danh từ) hoặc …because it was raining heavily."},
   {t:"type",id:"2d7",q:"Anh ấy chuyền bóng cho tôi và tôi ghi bàn.",ans:alt("He {passed|passes} the ball to me and I {scored|score}{| a goal}","He {passed|passes} me the ball and I {scored|score}{| a goal}"),e:"He passed the ball to me and I scored (a goal)."},
   {t:"type",id:"2d8",q:"Tôi đi bơi hai lần một tuần vì tôi muốn giữ dáng.",ans:alt("I go swimming {twice|two times} a week {because|since|as} I want to {stay fit|keep fit|keep in shape|stay in shape|keep my figure|be fit}"),e:"I go swimming twice a week because I want to stay fit."},
   {t:"type",id:"2d9",q:"Tôi bị đau chân, nên hôm nay tôi không thể chơi bóng đá.",ans:alt("{My leg hurts|My leg is hurting|My leg is sore|I have a sore leg|I hurt my leg|My foot hurts|My foot is hurting|I have a sore foot|I hurt my foot} so I {can't|cannot|can not|couldn't} play {football|soccer} today","{My leg hurts|My leg is hurting|My leg is sore|I have a sore leg|I hurt my leg|My foot hurts|My foot is hurting|I have a sore foot|I hurt my foot} so today I {can't|cannot|can not} play {football|soccer}"),e:"My leg hurts, so I can't play football today."},
   {t:"type",id:"2d10",q:"Hôm qua trời rất lạnh, nhưng chúng tôi vẫn đi đạp xe.",ans:alt("It was {very|really|so} cold yesterday but we {still |}went cycling","Yesterday it was {very|really|so} cold but we {still |}went cycling","{Although|Though|Even though} it was {very|really|so} cold yesterday we {still |}went cycling"),e:"It was very cold yesterday, but we still went cycling."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe: Thể thao và tập luyện",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Number the pictures",subvi:"Nghe và đánh số tranh",d:"People are talking about sports and exercise. Listen and write the number of the conversation (1–6) for each picture.",dvi:"Mọi người đang nói về thể thao và tập luyện. Nghe và điền số thứ tự đoạn hội thoại (1–6) cho mỗi tranh.",audioTitle:"🎧 Listen:",audio:L1_AUDIO,images:[{src:"sports_pictures.jpg",alt:"Sáu tranh: A đạp xe, B đi bộ, C nằm xem TV, D bơi, E chống nạng, F đánh tennis"}],items:[
   {t:"type",id:"3a1",q:"Picture A:",ans:["4","four"],e:"Đoạn 4: Ron đạp xe khoảng 20 dặm mỗi cuối tuần."},
   {t:"type",id:"3a2",q:"Picture B:",ans:["6","six"],e:"Đoạn 6: Joe đi bộ… đến McDonald's để mua hamburger!"},
   {t:"type",id:"3a3",q:"Picture C:",ans:["1","one"],e:"Đoạn 1: Rita ghét thể thao, cuối tuần chỉ xem TV."},
   {t:"type",id:"3a4",q:"Picture D:",ans:["3","three"],e:"Đoạn 3: Martha đi bơi khoảng 3 lần một tuần."},
   {t:"type",id:"3a5",q:"Picture E:",ans:["5","five"],e:"Đoạn 5: Anh ấy đi trượt tuyết lần đầu và bị thương."},
   {t:"type",id:"3a6",q:"Picture F:",ans:["2","two"],e:"Đoạn 2: Rod chơi nhiều môn nhưng thích nhất là tennis."}
  ]},
  {sub:"3B · Listen again: details",subvi:"Nghe lại: thông tin chi tiết",d:"Listen again and choose the correct answer.",dvi:"Nghe lại và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:L1_AUDIO,items:[
   {t:"mcq",id:"3b1",q:"What does Rita do on the weekend?",o:["She plays tennis.","She watches her favourite programmes on TV.","She goes swimming."],a:1,e:"I watch my favorite programs on TV."},
   {t:"mcq",id:"3b2",q:"When does Rod play tennis?",o:["every day after work","only on the weekend","once a week"],a:0,e:"I play every day after work."},
   {t:"mcq",id:"3b3",q:"How long does Martha swim each time?",o:["about 20 minutes","about one hour","about two hours"],a:2,e:"…and I swim for about two hours."},
   {t:"mcq",id:"3b4",q:"How far does Ron ride his bike every weekend?",o:["about 2 miles","about 12 miles","about 20 miles"],a:2,e:"I ride my bike about 20 miles every weekend."},
   {t:"mcq",id:"3b5",q:"Does the man often go skiing?",o:["Yes, every winter.","No, it was his first time.","Yes, twice a year."],a:1,e:"No, it was my first time."},
   {t:"mcq",id:"3b6",q:"Why does Joe walk to McDonald's?",o:["to meet his friends","to get a hamburger and fries","because he works there"],a:1,e:"…to get a hamburger and fries. Joe không thật sự tập thể dục!"}
  ]},
  {sub:"3C · Dictation: fill in the missing words",subvi:"Nghe chép chính tả: điền từ còn thiếu",d:"Listen again and write ONE missing word in each gap.",dvi:"Nghe lại và điền MỘT từ còn thiếu vào mỗi chỗ trống.",audioTitle:"🎧 Listen:",audio:L1_AUDIO,items:[
   {t:"type",id:"3c1",q:"1. No, I ____ sports.",ans:["hate"],e:"No, I hate sports. (hate = ghét)"},
   {t:"type",id:"3c2",q:"2. But my favorite sport is ____.",ans:["tennis"],e:"But my favorite sport is tennis."},
   {t:"type",id:"3c3",q:"3. You're in great ____, Martha.",ans:["shape"],e:"You're in great shape. (thân hình khỏe đẹp)"},
   {t:"type",id:"3c4",q:"3. Well, I go to the pool about three ____ a week.",ans:["times"],e:"about three times a week."},
   {t:"type",id:"3c5",q:"4. How do you ____ in shape, Ron?",ans:["keep","stay"],e:"How do you keep in shape? (giữ dáng)"},
   {t:"type",id:"3c6",q:"4. Well, I ride my ____ about 20 miles every weekend.",ans:["bike","bicycle"],e:"I ride my bike… (ride a bike = đạp xe)"},
   {t:"type",id:"3c7",q:"6. Do you get much ____, Joe?",ans:["exercise"],e:"Do you get much exercise? (Bạn có tập thể dục nhiều không?)"}
  ]},
  {sub:"3D · Task 1: Which sport or activity?",subvi:"Người nói đang nói về môn thể thao / hoạt động nào?",d:"Which sports or activities is the person talking about? Listen and choose the correct answer.",dvi:"Người nói đang nói về môn thể thao hoặc hoạt động nào? Nghe và chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:L2_AUDIO,items:[
   {t:"mcq",id:"3d1",q:"1.",o:["swimming","going to the gym","jogging"],a:1,e:"Dave: I go to the gym every day after work, and on Saturdays, too."},
   {t:"mcq",id:"3d2",q:"2.",o:["playing volleyball","playing golf","playing soccer"],a:0,e:"I play volleyball during the week."},
   {t:"mcq",id:"3d3",q:"3.",o:["playing baseball","playing football","playing tennis"],a:2,e:"Ken: I play volleyball on Thursdays, and on Saturdays and Sundays, I play tennis."},
   {t:"mcq",id:"3d4",q:"4.",o:["playing tennis","watching TV","reading"],a:1,e:"I don't like exercising at all. But I do watch a lot of baseball on TV."},
   {t:"mcq",id:"3d5",q:"5.",o:["swimming","jogging","windsurfing"],a:2,e:"In the summer, I enjoy windsurfing (lướt ván buồm)."},
   {t:"mcq",id:"3d6",q:"6.",o:["diving","riding a bicycle","walking"],a:2,e:"About once a week, I walk for an hour."}
  ]},
  {sub:"3E · Task 2: What does the person say next?",subvi:"Người đó sẽ nói gì tiếp theo?",d:"Listen again. What do you think each person says next? Choose the correct answer.",dvi:"Nghe lại. Theo bạn, mỗi người sẽ nói gì tiếp theo? Chọn đáp án đúng.",audioTitle:"🎧 Listen:",audio:L2_AUDIO,items:[
   {t:"mcq",id:"3e1",q:"1.",o:["Yes, about three times a week.","Yeah, I'm getting lazy.","Yeah, I'm tired."],a:0,e:"Câu hỏi cuối: “Do you work out?” → Yes, about three times a week."},
   {t:"mcq",id:"3e2",q:"2.",o:["Yeah, I'm very busy.","Yeah, I'd love to.","Yeah, you're right."],a:1,e:"Lời mời: “Want to play with me and my friends tonight?” → Yeah, I'd love to."},
   {t:"mcq",id:"3e3",q:"3.",o:["Volleyball is tiring.","Volleyball. It's my favorite.","Tennis is expensive."],a:1,e:"“Which one do you like the best?” → Volleyball. It's my favorite."},
   {t:"mcq",id:"3e4",q:"4.",o:["I know, but I'm lazy.","No, thanks. I'm tired.","Yeah, reading is fun."],a:0,e:"“You really should get some exercise.” → I know, but I'm lazy."},
   {t:"mcq",id:"3e5",q:"5.",o:["It's too hot.","I enjoy skiing.","I don't like the cold."],a:2,e:"“Why not?” (vì sao mùa đông không chơi gì) → I don't like the cold."},
   {t:"mcq",id:"3e6",q:"6.",o:["In the car.","In the morning.","In the park."],a:2,e:"“Where do you walk?” → In the park. (hỏi Where → trả lời nơi chốn)"}
  ]}
 ]},

 {id:"p4",c:"mint",n:"4",t:"Reading: My Sporty Family",tvi:"Đọc hiểu: Gia đình mê thể thao",tag:"Đọc",short:"Reading",blocks:[
  {sub:"Read and answer",subvi:"Đọc và trả lời câu hỏi",d:"Hi, I'm Lan, and everyone in my family loves sport. My dad plays football with his friends every Sunday morning. He's 55, but he can still run fast and he often scores goals! My mum doesn't like ball games, so she does yoga three times a week. She says it helps her relax after work. My brother, Minh, is in the school basketball team because he's very tall – he can almost touch the basket when he jumps! As for me, I go cycling to work every day since my office is only five kilometres from home. I wanted to join a tennis club last year, but I didn't have enough time. Although I'm busy, I play badminton with my colleagues on Friday evenings. We always stretch before we play, so nobody gets hurt.",dvi:"Đọc đoạn văn của Lan rồi trả lời các câu hỏi bên dưới.",items:[
   {t:"mcq",id:"4a",q:"Who often scores goals?",o:["Lan's dad","Lan's brother","Lan"],a:0,e:"He's 55, but he can still run fast and he often scores goals!"},
   {t:"mcq",id:"4b",q:"Why does Lan's mum do yoga?",o:["Because she wants to lose weight.","Because it helps her relax after work.","Because her friends do it."],a:1,e:"She says it helps her relax after work."},
   {t:"mcq",id:"4c",q:"Why is Minh in the school basketball team?",o:["because he's very tall","because his dad plays basketball","because he's very fast"],a:0,e:"…because he's very tall."},
   {t:"mcq",id:"4d",q:"How does Lan get to work?",o:["She walks.","She goes by bike.","She takes the bus."],a:1,e:"I go cycling to work every day…"},
   {t:"mcq",id:"4e",q:"Why didn't Lan join a tennis club?",o:["It was too expensive.","She didn't have enough time.","She doesn't like tennis."],a:1,e:"…but I didn't have enough time."},
   {t:"mcq",id:"4f",q:"Lan's dad is too old to play football.",o:["True","False"],a:1,compact:true,e:"Sai: He's 55, but he can still run fast."},
   {t:"mcq",id:"4g",q:"Lan and her colleagues stretch before they play badminton.",o:["True","False"],a:0,compact:true,e:"Đúng: We always stretch before we play."}
  ]}
 ]},

 {id:"p5",c:"lemon",n:"5",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["but","I like football,","like running.","I don't"],ans:"I like football, but I don't like running.",e:"S + V, but + S + V."},
   {t:"order",id:"5b",w:["or badminton?","Do you","play tennis","want to"],ans:"Do you want to play tennis or badminton?",e:"A or B = A hay B."},
   {t:"order",id:"5c",w:["because","goes swimming","she wants to stay fit.","She"],ans:"She goes swimming because she wants to stay fit.",e:"because + S + V."},
   {t:"order",id:"5d",w:["we still","Although","went cycling.","it was cold,"],ans:"Although it was cold, we still went cycling.",e:"Although + S + V, S + still + V."},
   {t:"order",id:"5e",w:["because of","was cancelled","The match","the rain."],ans:"The match was cancelled because of the rain.",e:"because of + danh từ."},
   {t:"order",id:"5f",w:["so","It was raining,","indoors.","we played basketball"],ans:"It was raining, so we played basketball indoors.",e:"…, so + S + V (kết quả)."}
  ]}
 ]},

 {id:"p6",c:"pink",n:"6",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"Let's do some exercise!",subvi:"Cùng tập thể dục nhé!",d:"Nam and Linh are talking about sports. Each line has TWO gaps. Write the two missing words in order, separated by a comma (e.g. play, go). Tap 💡 for a hint.",dvi:"Nam và Linh đang nói chuyện về thể thao. Mỗi câu có HAI chỗ trống. Viết 2 từ còn thiếu theo thứ tự, cách nhau bằng dấu phẩy (ví dụ: play, go). Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Nam: You look really (1) ____, Linh. Do you (2) ____ any sports?",ans:alt("{fit|healthy|strong|great|good}, {play|do}"),hint:"(1) khỏe khoắn, cân đối · (2) chơi (môn thể thao)",e:"You look really fit, Linh. Do you play any sports?"},
   {t:"type",id:"6b",q:"Linh: Yes, I (1) ____ swimming three (2) ____ a week.",ans:alt("go, times"),hint:"(1) play, go hay do + swimming? · (2) ba lần",e:"Yes, I go swimming three times a week."},
   {t:"type",id:"6c",q:"Nam: Wow. I want to swim too, (1) ____ I (2) ____ swim!",ans:alt("but, {can't|cannot|can not}"),hint:"(1) nhưng · (2) không thể",e:"Wow. I want to swim too, but I can't swim!"},
   {t:"type",id:"6d",q:"Linh: Ha ha! Then why don't you (1) ____ yoga with me? It's really (2) ____.",ans:alt("{do|try}, {easy|fun|relaxing|good|great|nice}"),hint:"(1) play, go hay do + yoga? · (2) dễ",e:"Then why don't you do yoga with me? It's really easy."},
   {t:"type",id:"6e",q:"Nam: Is yoga good for you?  Linh: Yes! It (1) ____ me (2) ____ after work.",ans:alt("helps, {relax|unwind}"),hint:"(1) giúp · (2) thư giãn",e:"Yes! It helps me relax after work."},
   {t:"type",id:"6f",q:"Nam: Great. Do you go in the morning (1) ____ in the (2) ____?",ans:alt("or, {evening|afternoon}"),hint:"(1) hay (lựa chọn) · (2) buổi tối",e:"Do you go in the morning or in the evening?"},
   {t:"type",id:"6g",q:"Linh: In the evening, (1) ____ I'm always (2) ____ in the morning.",ans:alt("{because|since|as}, busy"),hint:"(1) vì · (2) bận",e:"In the evening, because I'm always busy in the morning."},
   {t:"type",id:"6h",q:"Nam: OK! (1) ____ I'm a bit (2) ____, I'll try it tomorrow.",ans:alt("{although|though|even though}, {lazy|busy|tired}"),hint:"(1) mặc dù · (2) lười",e:"OK! Although I'm a bit lazy, I'll try it tomorrow."}
  ]}
 ]},

 {id:"p7",c:"peach",n:"7",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"7A · Useful phrases",subvi:"Mẫu câu hữu ích",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"7B · Play, go or do?",subvi:"Khi nào dùng play, go, do?",d:"Football (UK) = soccer (US). In the US, “football” means American football.",dvi:"Người Anh nói football, người Mỹ nói soccer. Ở Mỹ, “football” là bóng bầu dục Mỹ.",table:{head:["Verb","Dùng với","Ví dụ"],rows:PLAYGODO}},
  {sub:"7C · How often?",subvi:"Nghe: bao lâu một lần?",d:"Tap 🔊 and choose what you hear.",dvi:"Bấm 🔊 và chọn thông tin bạn nghe được.",noPrompt:true,items:[
   {t:"mcq",id:"7c1",say:"I go swimming twice a week.",q:"",o:["once a week","twice a week","three times a week"],a:1,compact:true,e:"twice a week = hai lần một tuần."},
   {t:"mcq",id:"7c2",say:"We play football once a month.",q:"",o:["once a week","once a month","once a year"],a:1,compact:true,e:"once a month = mỗi tháng một lần."},
   {t:"mcq",id:"7c3",say:"She does yoga three times a week.",q:"",o:["2 lần/tuần","3 lần/tuần","3 lần/tháng"],a:1,compact:true,e:"three times a week."},
   {t:"mcq",id:"7c4",say:"He goes running every morning.",q:"",o:["mỗi sáng","mỗi tối","mỗi cuối tuần"],a:0,compact:true,e:"every morning = mỗi sáng."},
   {t:"mcq",id:"7c5",say:"Our team won three to one.",q:"",o:["3–0","1–3","3–1"],a:2,compact:true,e:"won three to one = thắng 3–1."}
  ]},
  {sub:"7D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"Your colleague looks very fit. You want to know how.",qvi:"Đồng nghiệp trông rất khỏe khoắn. Bạn muốn biết bí quyết.",o:["Why are you fit?","Do you fit?","How do you keep in shape?"],a:2,e:"How do you keep in shape? = Bạn giữ dáng bằng cách nào?"},
   {t:"mcq",id:"7d2",q:"Friends invite you to play football, but you're too tired.",qvi:"Bạn bè rủ đá bóng nhưng bạn quá mệt.",o:["No. I don't.","Thanks, but I'm really tired today. Maybe next time?","I tired, so no."],a:1,e:"Từ chối lịch sự: Thanks, but… Maybe next time?"},
   {t:"mcq",id:"7d3",q:"You want to invite a friend to go cycling on Sunday.",qvi:"Bạn muốn rủ bạn đi đạp xe vào Chủ nhật.",o:["You go cycling Sunday.","Do you want to go cycling with me on Sunday?","Cycling Sunday, OK?"],a:1,e:"Do you want to + V…? = Bạn có muốn…?"},
   {t:"mcq",id:"7d4",q:"Someone asks if you like sports. You don't really.",qvi:"Ai đó hỏi bạn có thích thể thao không. Bạn không thích lắm.",o:["No sport.","I'm not really into sports, but I like walking.","I sport not."],a:1,e:"not really into = không mê lắm."},
   {t:"mcq",id:"7d5",q:"Your friend watched the match last night. You want to know the result.",qvi:"Bạn của bạn đã xem trận đấu tối qua. Bạn muốn biết kết quả.",o:["Who won the match?","Who did the match?","What was the match doing?"],a:0,e:"Who won the match? = Đội nào thắng?"}
  ]}
 ]},

 {id:"p8",c:"lav",n:"8",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"8A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"Although it was raining, but we played football.",bad:4,fix:"Although it was raining, we played football.",e:"Đã có although thì không dùng but."},
   {t:"err",id:"8a2",s:"I stayed at home because of it was raining.",bad:5,fix:"I stayed at home because it was raining.",e:"Sau because of là danh từ. it was raining là mệnh đề → because."},
   {t:"err",id:"8a3",s:"She plays yoga every morning.",bad:1,fix:"She does yoga every morning.",e:"do yoga, không dùng play."},
   {t:"err",id:"8a4",s:"Let's play swimming this afternoon.",bad:1,fix:"Let's go swimming this afternoon.",e:"go + V-ing: go swimming."},
   {t:"err",id:"8a5",s:"I'm really tired, because I'm going to bed early.",bad:3,fix:"I'm really tired, so I'm going to bed early.",e:"Đi ngủ sớm là kết quả của việc mệt → so."},
   {t:"err",id:"8a6",s:"Do you want to play tennis but badminton?",bad:6,fix:"Do you want to play tennis or badminton?",e:"Lựa chọn giữa hai thứ → or."}
  ]},
  {sub:"8B · because or because of? although or but?",subvi:"Phân biệt because / because of, although / but",d:"because / although + S + V · because of / due to + noun · but joins two sentences",dvi:"because / although + mệnh đề · because of / due to + danh từ · but nối hai câu",items:[
   {t:"mcq",id:"8b1",q:"We couldn't play tennis ___ the rain.",o:["because","because of","although"],a:1,e:"the rain là danh từ → because of."},
   {t:"mcq",id:"8b2",q:"We couldn't play tennis ___ it was raining.",o:["because","because of","due to"],a:0,e:"it was raining là mệnh đề → because."},
   {t:"mcq",id:"8b3",q:"___ the bad weather, the match was cancelled.",o:["Because","Due to","Although"],a:1,e:"Due to + danh từ (the bad weather)."},
   {t:"mcq",id:"8b4",q:"___ he's quite short, he's a great basketball player.",o:["Although","But","Because"],a:0,e:"Although đứng đầu câu: mặc dù thấp nhưng chơi bóng rổ giỏi."},
   {t:"mcq",id:"8b5",q:"He's quite short, ___ he's a great basketball player.",o:["although","but","because"],a:1,e:"Nối hai câu trái ngược ở giữa câu → but."},
   {t:"mcq",id:"8b6",q:"I can't come to the gym tonight ___ I have to work late.",o:["as","due to","or"],a:0,e:"as + S + V = vì."}
  ]},
  {sub:"8C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"We're playing badminton tonight. Do you want to join us?",q:"",o:["I'd love to, but I have to work late. Maybe next time?","No. I don't want.","Join is good."],a:0,e:"Từ chối lịch sự: I'd love to, but… Maybe next time?"},
   {t:"mcq",id:"8c2",who:"Colleague",line:"You're in great shape! How do you keep fit?",q:"",o:["Yes, I'm fit.","Thanks! I go swimming three times a week.","Because I am."],a:1,e:"Cảm ơn lời khen + nói cách giữ dáng."},
   {t:"mcq",id:"8c3",who:"Friend",line:"Who won the match last night?",q:"",o:["Yes, it won.","The match was night.","We did! We won three to one."],a:2,e:"We did! = Đội mình thắng!"},
   {t:"mcq",id:"8c4",who:"New colleague",line:"Are you into sports?",q:"",o:["I am sports.","Not really. I prefer watching them on TV.","Into what?"],a:1,e:"be into sth = thích, mê cái gì."},
   {t:"mcq",id:"8c5",who:"Coach",line:"OK, let's start. Have you warmed up?",q:"",o:["Yes, it's warm today.","I'm not hot.","Not yet. Give me a minute to stretch."],a:2,e:"warm up = khởi động. stretch = giãn cơ."}
  ]},
  {sub:"8D · Writing",subvi:"Viết đoạn văn",d:"Write 50–80 words: How do you keep fit? What sports or exercise do you do (or want to do)? How often? Why? Use at least FOUR conjunctions (but, or, because, so, although…). Your teacher will mark this part.",dvi:"Viết 50–80 từ: Bạn giữ sức khỏe bằng cách nào? Bạn chơi môn thể thao / tập gì (hoặc muốn tập gì)? Bao lâu một lần? Vì sao? Dùng ít nhất BỐN liên từ (but, or, because, so, although…). Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Name at least 2 sports or activities · Kể ít nhất 2 môn thể thao / hoạt động","Use play / go / do correctly · Dùng đúng play / go / do","Say how often (twice a week…) · Nói tần suất","Use 4 conjunctions: but, or, because, so, although · Dùng 4 liên từ","No “although … but” in one sentence · Không dùng although và but trong cùng một câu"],model:"I'm quite busy at work, but I try to keep fit. I go swimming twice a week because it helps me relax. On Saturday mornings, I play badminton or tennis with my colleagues. Although I'm not very good at tennis, I really enjoy it. I don't like going to the gym, so I usually do yoga at home in the evening. Next year I want to go cycling more often since my office is near my house."}
  ]}
 ]},

 {id:"p9",c:"sky",n:"9",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"9A · Speak out loud",subvi:"Nói thành tiếng",d:"Read the situation and say your answer out loud. Tap ⏺ Record to record yourself, listen again, then tap “See examples”. Your teacher will listen to your recordings.",dvi:"Đọc tình huống, nói câu trả lời thành tiếng. Bấm ⏺ Record để thu giọng, nghe lại, rồi bấm \"See examples\" để xem câu mẫu. Giáo viên sẽ nghe bài ghi âm của bạn.",items:[
   {t:"speak",id:"9a",q:"A friend asks: “Do you play any sports? How often?”",qvi:"Bạn bè hỏi bạn có chơi thể thao không, bao lâu một lần.",model:["Yes, I do. I play badminton with my colleagues twice a week, and I go swimming on Sundays.","Not really. I'm very busy, but I go for a walk in the park about three times a week."]},
   {t:"speak",id:"9b",q:"Talk about your favourite sport. Why do you like it?",qvi:"Nói về môn thể thao yêu thích của bạn. Vì sao bạn thích nó?",model:["My favourite sport is football. I like it because I can play with my friends and it keeps me fit.","I love yoga because it helps me relax after a busy day at work. I do it three times a week."]},
   {t:"speak",id:"9c",q:"Invite a colleague to play tennis or badminton with you this weekend.",qvi:"Rủ một đồng nghiệp chơi tennis hoặc cầu lông với bạn cuối tuần này.",model:["Do you want to play tennis or badminton this weekend? We can play on Saturday morning.","Hey, I'm playing badminton on Sunday. Would you like to join us?"]},
   {t:"speak",id:"9d",q:"Your friend invites you to go cycling, but you can't go. Say no politely and give a reason.",qvi:"Bạn bè rủ đi đạp xe nhưng bạn không đi được. Từ chối lịch sự và nói lý do.",model:["I'd love to, but I can't because I have to work on Saturday. Maybe next weekend?","Thanks for asking! I want to go, but my leg hurts, so I need to rest."]},
   {t:"speak",id:"9e",q:"Your colleague is in great shape. Give a compliment and ask how he/she keeps fit.",qvi:"Đồng nghiệp của bạn có thân hình rất khỏe đẹp. Hãy khen và hỏi cách người đó giữ dáng.",model:["You're in great shape! How do you keep fit?","You look really fit! Do you go to the gym or do you play sports?"]},
   {t:"speak",id:"9f",q:"Tell a story: you wanted to play a sport last weekend, but something happened.",qvi:"Kể lại: cuối tuần trước bạn muốn chơi thể thao nhưng có chuyện xảy ra. Dùng but, because, so, although.",model:["Last Saturday I wanted to play football with my friends, but it rained heavily, so we stayed at home and watched a match on TV.","Although I was tired, I went to the gym on Sunday. But I forgot my shoes, so I just did some stretching!"]}
  ]},
  {sub:"9B · Say it in English",subvi:"Nói câu bằng tiếng Anh",d:"Read the Vietnamese sentence. Say it in English out loud and record yourself. Then tap “See examples”.",dvi:"Đọc câu tiếng Việt, nói to câu đó bằng tiếng Anh và thu âm. Sau đó bấm “See examples” để kiểm tra.",items:[
   {t:"speak",id:"9b1",q:"Tôi thích bơi, nhưng tôi không thích đạp xe.",model:["I like swimming, but I don't like cycling."]},
   {t:"speak",id:"9b2",q:"Tối nay bạn muốn chơi cầu lông hay đi bơi?",model:["Do you want to play badminton or go swimming tonight?"]},
   {t:"speak",id:"9b3",q:"Tôi tập yoga vì nó giúp tôi thư giãn.",model:["I do yoga because it helps me relax."]},
   {t:"speak",id:"9b4",q:"Trời mưa to, nên chúng tôi ở nhà.",model:["It was raining heavily, so we stayed at home.","It's raining heavily, so we're staying at home."]},
   {t:"speak",id:"9b5",q:"Mặc dù rất mệt, anh ấy vẫn đi chạy bộ.",model:["Although he was very tired, he still went running."]},
   {t:"speak",id:"9b6",q:"Trận đấu bị hủy vì thời tiết xấu.",model:["The match was cancelled because of the bad weather.","The match was cancelled due to the bad weather."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["21"] = { id:"21", title:"Lesson 21: Sports and Exercise", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|football": "lessons/21/tts/dff0d0f3ca36.m.mp3",
"0|my son plays football every saturday.": "lessons/21/tts/7eced9fdf852.m.mp3",
"0|basketball": "lessons/21/tts/dd4bf969acc8.m.mp3",
"0|basketball players are usually very tall.": "lessons/21/tts/8edf9ab4692f.m.mp3",
"0|cycling": "lessons/21/tts/f3a58747a338.m.mp3",
"0|i go cycling with my friends on sunday mornings.": "lessons/21/tts/63c47ea59c6e.m.mp3",
"0|badminton": "lessons/21/tts/c27aa68de9ca.m.mp3",
"0|we play badminton after work twice a week.": "lessons/21/tts/d1bc7551c1f4.m.mp3",
"0|tennis": "lessons/21/tts/92d0a4e3cea6.m.mp3",
"0|do you want to play tennis this weekend?": "lessons/21/tts/93330f63477c.m.mp3",
"0|yoga": "lessons/21/tts/dfd82ccb26d3.m.mp3",
"0|she does yoga every morning before breakfast.": "lessons/21/tts/28710b33855a.m.mp3",
"0|goal": "lessons/21/tts/0f6d90efec21.m.mp3",
"0|he kicked the ball into the goal.": "lessons/21/tts/a28874b93cf8.m.mp3",
"0|basket": "lessons/21/tts/a5b321669d75.m.mp3",
"0|she threw the ball into the basket.": "lessons/21/tts/9c51cc94e2a2.m.mp3",
"0|net": "lessons/21/tts/e27d7e2b6908.m.mp3",
"0|the ball hit the net.": "lessons/21/tts/34c9887e3760.m.mp3",
"0|shuttlecock": "lessons/21/tts/6199619ed761.m.mp3",
"0|hit the shuttlecock over the net.": "lessons/21/tts/65d0a674a3e3.m.mp3",
"0|tennis ball": "lessons/21/tts/185441caa41f.m.mp3",
"0|i need some new tennis balls.": "lessons/21/tts/f5f5d0eefa7e.m.mp3",
"0|racket": "lessons/21/tts/d06d9737be73.m.mp3",
"0|i left my badminton racket at home.": "lessons/21/tts/a49d1d15bda4.m.mp3",
"0|jump": "lessons/21/tts/815ff3b088d1.m.mp3",
"0|basketball players can jump really high.": "lessons/21/tts/f1f58bf18e60.m.mp3",
"0|throw": "lessons/21/tts/6bf230f1362e.m.mp3",
"0|throw the ball to me!": "lessons/21/tts/c43a57d31038.m.mp3",
"0|catch": "lessons/21/tts/8a6eb74a8b2f.m.mp3",
"0|the goalkeeper caught the ball.": "lessons/21/tts/ef43871b4f53.m.mp3",
"0|hit": "lessons/21/tts/90e778754050.m.mp3",
"0|hit the ball as hard as you can.": "lessons/21/tts/8660a9de4056.m.mp3",
"0|pass": "lessons/21/tts/7be3e8976810.m.mp3",
"0|pass the ball to nam. he's free!": "lessons/21/tts/5473efe71243.m.mp3",
"0|score": "lessons/21/tts/64f6d352a93a.m.mp3",
"0|our team scored two goals in the second half.": "lessons/21/tts/3791603f48d7.m.mp3",
"0|stretch": "lessons/21/tts/87645d6e6be1.m.mp3",
"0|always stretch before you go running.": "lessons/21/tts/70a9e875193e.m.mp3",
"0|lift": "lessons/21/tts/dd2575b33ca3.m.mp3",
"0|he lifts weights at the gym three times a week.": "lessons/21/tts/0f1bc9a031ab.m.mp3",
"0|i like football, but i don't like running.": "lessons/21/tts/b3f97e255711.m.mp3",
"0|do you want tea or coffee?": "lessons/21/tts/5643755862bc.m.mp3",
"0|i stayed at home because it was raining.": "lessons/21/tts/43616918948c.m.mp3",
"0|we went to the park since the weather was really nice.": "lessons/21/tts/bec3665f66ad.m.mp3",
"0|i stayed at home because of the heavy rain.": "lessons/21/tts/faa80808b50c.m.mp3",
"0|it rains heavily, so i stay at home.": "lessons/21/tts/ee79b1df1aa6.m.mp3",
"0|although i'm busy, i try to spend time playing sports.": "lessons/21/tts/34f18b438de4.m.mp3",
"0|i enjoy playing badminton because it helps me relax after a busy day at work.": "lessons/21/tts/6d28995bc5ef.m.mp3",
"0|i wanted to go cycling with my friends, but i had to stay home because i wasn't feeling well.": "lessons/21/tts/ab770b667bd8.m.mp3",
"0|she goes swimming twice a week, since she wants to stay fit and healthy.": "lessons/21/tts/631cd770da69.m.mp3",
"0|we can play tennis or badminton this afternoon, but we don't have enough time for both.": "lessons/21/tts/2823070311c3.m.mp3",
"0|although the weather was quite cold, they still went running in the park.": "lessons/21/tts/d61961c9d376.m.mp3",
"0|do you play any sports?": "lessons/21/tts/356b0aafb231.m.mp3",
"0|how often do you work out?": "lessons/21/tts/3770fe9cff13.m.mp3",
"0|i go to the gym three times a week.": "lessons/21/tts/1e20d3a517e7.m.mp3",
"0|you're in great shape!": "lessons/21/tts/78bf056165a1.m.mp3",
"0|how do you keep in shape?": "lessons/21/tts/db60a9710d40.m.mp3",
"0|i'm not really into sports.": "lessons/21/tts/0c3012067c84.m.mp3",
"0|i'm a big football fan.": "lessons/21/tts/707cf74b91af.m.mp3",
"0|which team do you support?": "lessons/21/tts/c0745fb36e26.m.mp3",
"0|who won the match?": "lessons/21/tts/afe55fe956eb.m.mp3",
"0|it was a draw.": "lessons/21/tts/d0643ddd8bb8.m.mp3",
"0|do you want to join us?": "lessons/21/tts/e140ddc34230.m.mp3",
"0|let's warm up first.": "lessons/21/tts/395e904b09db.m.mp3",
"0|he scored a goal, so his team won the match.": "lessons/21/tts/68bed570b58f.m.mp3",
"0|although she's very busy, she does yoga every morning.": "lessons/21/tts/cf263631cb97.m.mp3",
"0|she's very slim because she goes swimming every day.": "lessons/21/tts/b4534341080f.m.mp3",
"0|i'm looking for a new pair of sneakers because i want to go running.": "lessons/21/tts/9974285b3fec.m.mp3",
"0|it was raining heavily, so i stayed at home.": "lessons/21/tts/c6d1a423fda8.m.mp3",
"0|i go swimming twice a week.": "lessons/21/tts/1267ea63d61c.m.mp3",
"0|we play football once a month.": "lessons/21/tts/2dc1dd8d8a95.m.mp3",
"0|she does yoga three times a week.": "lessons/21/tts/1469cb9772c7.m.mp3",
"0|he goes running every morning.": "lessons/21/tts/0902b23cf93d.m.mp3",
"0|our team won three to one.": "lessons/21/tts/4081acb8b5fb.m.mp3",
"0|although it was raining, we played football.": "lessons/21/tts/2f911ecf8750.m.mp3",
"0|she does yoga every morning.": "lessons/21/tts/348fad28c4af.m.mp3",
"0|let's go swimming this afternoon.": "lessons/21/tts/d940788c53ca.m.mp3",
"0|i'm really tired, so i'm going to bed early.": "lessons/21/tts/7dd6ed4a917e.m.mp3",
"0|do you want to play tennis or badminton?": "lessons/21/tts/26dab0f85279.m.mp3",
"0|i'm quite busy at work, but i try to keep fit. i go swimming twice a week because it helps me relax. on saturday mornings, i play badminton or tennis with my colleagues. although i'm not very good at tennis, i really enjoy it. i don't like going to the gym, so i usually do yoga at home in the evening. next year i want to go cycling more often since my office is near my house.": "lessons/21/tts/5ac0338057fa.m.mp3",
"0|yes, i do. i play badminton with my colleagues twice a week, and i go swimming on sundays.": "lessons/21/tts/d5cf0f0f0648.m.mp3",
"0|not really. i'm very busy, but i go for a walk in the park about three times a week.": "lessons/21/tts/dc7014696a55.m.mp3",
"0|my favourite sport is football. i like it because i can play with my friends and it keeps me fit.": "lessons/21/tts/974df06b598b.m.mp3",
"0|i love yoga because it helps me relax after a busy day at work. i do it three times a week.": "lessons/21/tts/9e72e52e255d.m.mp3",
"0|do you want to play tennis or badminton this weekend? we can play on saturday morning.": "lessons/21/tts/8972e99c849b.m.mp3",
"0|hey, i'm playing badminton on sunday. would you like to join us?": "lessons/21/tts/0824928761e5.m.mp3",
"0|i'd love to, but i can't because i have to work on saturday. maybe next weekend?": "lessons/21/tts/1d9f502b2827.m.mp3",
"0|thanks for asking! i want to go, but my leg hurts, so i need to rest.": "lessons/21/tts/0e8ccb64d574.m.mp3",
"0|you're in great shape! how do you keep fit?": "lessons/21/tts/590b4409bfac.m.mp3",
"0|you look really fit! do you go to the gym or do you play sports?": "lessons/21/tts/0d94df85186b.m.mp3",
"0|last saturday i wanted to play football with my friends, but it rained heavily, so we stayed at home and watched a match on tv.": "lessons/21/tts/0f999966a523.m.mp3",
"0|although i was tired, i went to the gym on sunday. but i forgot my shoes, so i just did some stretching!": "lessons/21/tts/8facbfab45ff.m.mp3",
"0|i like swimming, but i don't like cycling.": "lessons/21/tts/b6e6f2359092.m.mp3",
"0|do you want to play badminton or go swimming tonight?": "lessons/21/tts/646fc5d2d1b5.m.mp3",
"0|i do yoga because it helps me relax.": "lessons/21/tts/69914a040c62.m.mp3",
"0|it was raining heavily, so we stayed at home.": "lessons/21/tts/912928ae36bf.m.mp3",
"0|it's raining heavily, so we're staying at home.": "lessons/21/tts/8946214b29cf.m.mp3",
"0|although he was very tired, he still went running.": "lessons/21/tts/aa7fae38b1b9.m.mp3",
"0|the match was cancelled because of the bad weather.": "lessons/21/tts/5f6f8f7a08a8.m.mp3",
"0|the match was cancelled due to the bad weather.": "lessons/21/tts/db49e5955b38.m.mp3"
});
/* TTS-CLIPS-END */
