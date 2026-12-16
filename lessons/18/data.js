/* ====== DỮ LIỆU BÀI 18 · COMMON PHRASES (Housework & Present Continuous) ======
   vocab   : từ vựng (thẻ từ, bài giảng, ôn tập). img = tên file ảnh trong img/ (không cần .jpg)
   lecture : tóm tắt bài giảng
   parts   : các phần bài tập */
(function(){
/* alt("{My mother|My mum} {is|'s} cooking") → tất cả các cách viết được chấp nhận */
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
 {w:"Make the bed",ipa:"/meɪk ðə bed/",vi:"dọn giường, gấp chăn",ex:"She's making the bed right now.",img:"Make_the_bed"},
 {w:"Do housework",ipa:"/duː ˈhaʊs.wɜːk/",vi:"làm việc nhà",ex:"We're doing housework this morning.",img:"Do_housework"},
 {w:"Cook dinner",ipa:"/kʊk ˈdɪn.ər/",vi:"nấu bữa tối",ex:"Dad is cooking dinner in the kitchen.",img:"Cook_dinner"},
 {w:"Wash the dishes",ipa:"/wɒʃ ðə ˈdɪʃ.ɪz/",vi:"rửa bát đĩa",ex:"I'm washing the dishes. Can I call you back?",img:"Wash_dishes"},
 {w:"Sweep the floor",ipa:"/swiːp ðə flɔːr/",vi:"quét nhà",ex:"He's sweeping the floor in the living room.",img:"Sweep_the_floor"},
 {w:"Do the laundry",ipa:"/duː ðə ˈlɔːn.dri/",vi:"giặt giũ quần áo",ex:"I'm doing the laundry at the moment.",img:"Do_the_laundry"},
 {w:"Take out the rubbish",ipa:"/teɪk aʊt ðə ˈrʌb.ɪʃ/",vi:"đi đổ rác",ex:"Can you take out the rubbish, please?",img:"Take_out_rubbish"},
 {w:"Hang out",ipa:"/hæŋ aʊt/",vi:"đi chơi, tụ tập (với bạn bè)",ex:"I'm hanging out with my friends tonight.",img:"Hang_out"},
 {w:"Get dressed",ipa:"/ɡet drest/",vi:"mặc quần áo (chuẩn bị đi đâu)",ex:"Hurry up! I'm getting dressed.",img:"Get_dressed"},
 {w:"Have fun",ipa:"/hæv fʌn/",vi:"vui vẻ, vui chơi",ex:"The kids are having fun in the park.",img:"Have_fun"},
 {w:"Play the guitar",ipa:"/pleɪ ðə ɡɪˈtɑːr/",vi:"chơi đàn ghi-ta",ex:"My brother is playing the guitar in his room.",img:"Play_the_guitar"},
 {w:"Do exercise",ipa:"/duː ˈek.sə.saɪz/",vi:"tập thể dục",ex:"She's doing some exercise on her yoga mat.",img:"Do_exercise"}
];

const DIALOG = [
 ["Tom","Hi, Mai. It's me. What are you doing?"],
 ["Mai","Hi, Tom! I'm doing the laundry. Where are you?"],
 ["Tom","I'm still at the office, but I'm leaving soon. Are the kids at home?"],
 ["Mai","Yes. Nam is doing his homework in his room."],
 ["Tom","And Lily? Is she watching TV again?"],
 ["Mai","No, she isn't. She's helping me. She's folding the clothes."],
 ["Tom","Wow, that's great! Is anyone cooking dinner?"],
 ["Mai","Not yet. Can you buy some noodles on your way home?"],
 ["Tom","Sure. Oh, and are we going to your parents' house tomorrow?"],
 ["Mai","Yes, we're having lunch with them at twelve."],
 ["Tom","OK. Then I'm washing the car in the morning."],
 ["Mai","Good idea. And don't forget to take out the rubbish tonight!"],
 ["Tom","I won't. See you in about forty minutes."],
 ["Mai","See you. Drive carefully!"]
];

const PHRASES = [
 ["Hỏi đang làm gì","What are you doing?","Bạn đang làm gì vậy?"],
 ["Hỏi đang làm gì","What are you up to?","Bạn đang làm gì đấy? (thân mật)"],
 ["Hỏi đang làm gì","Are you busy right now?","Bây giờ bạn có bận không?"],
 ["Trả lời","I'm in the middle of cooking.","Tôi đang dở tay nấu ăn."],
 ["Trả lời","Not much. I'm just relaxing.","Không có gì đâu, tôi đang nghỉ ngơi thôi."],
 ["Trả lời","Can I call you back? I'm driving.","Tôi gọi lại sau được không? Tôi đang lái xe."],
 ["Việc nhà","Whose turn is it to do the dishes?","Đến lượt ai rửa bát?"],
 ["Việc nhà","Can you give me a hand?","Bạn giúp tôi một tay được không?"],
 ["Việc nhà","I'll take out the rubbish.","Để tôi đi đổ rác."],
 ["Kế hoạch","What are you doing this weekend?","Cuối tuần này bạn làm gì?"],
 ["Kế hoạch","I'm meeting some friends on Saturday.","Thứ Bảy tôi gặp mấy người bạn."],
 ["Kế hoạch","Are you doing anything tonight?","Tối nay bạn có định làm gì không?"]
];

const UKUS = [
 ["rác","rubbish","trash / garbage"],
 ["thùng rác","bin","trash can"],
 ["rửa bát","do the washing-up","do the dishes"],
 ["đồ cần giặt","washing","laundry"],
 ["hút bụi","hoover","vacuum"],
 ["căn hộ","flat","apartment"]
];

const COLLOC = [
 ["make","the bed, dinner, noise, a mess","Please don't make noise. The baby is sleeping."],
 ["do","housework, the laundry, the dishes, exercise","I'm doing the laundry now."],
 ["have","fun, a party, dinner, a shower","We're having fun at the beach."],
 ["get","dressed, up, home, ready","Hurry up and get dressed!"]
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Vocabulary · Housework and free time",words:VOCAB.map(function(v){ return v.w; }),audio:{label:"Nghe bản đọc mẫu",src:"audio/vocab_housework.mp3"}},
 {type:"compare",c:"peach",title:"Make, Do, Have or Get?",items:COLLOC},
 {type:"grammar",c:"lav",title:"Grammar · Present continuous (Thì hiện tại tiếp diễn)",items:[
   {rule:"(+) S + am/is/are + V-ing",ex:["I'm working now.","You're sitting in my chair.","We're having dinner now."]},
   {rule:"(−) S + am/is/are + not + V-ing",ex:["I'm not working now.","He isn't cooking.","We aren't having dinner now."]},
   {rule:"(?) Am/Is/Are + S + V-ing? → Yes, S + am/is/are. / No, S + am/is/are not.",ex:["Are you playing badminton right now? – Yes, I am.","Is he texting his friend? – No, he isn't. He's cooking dinner."]},
   {rule:"Wh- + am/is/are + S + V-ing?",ex:["What are you doing now? – I'm scrolling social media.","Where are you going? – I'm going to the shopping mall."]},
   {rule:"Cách dùng 1: việc đang xảy ra lúc nói · now, right now, at the moment, at present, Look!, Listen!, Be quiet!, Be careful!",ex:["He is coming here right now.","Look! She is cooking in the kitchen."]},
   {rule:"Cách dùng 2: kế hoạch đã sắp xếp trong tương lai · tomorrow, next week, the day after tomorrow, in 3 days…",ex:["I'm going on a trip with my close friends tomorrow.","I'm moving to a new place tomorrow morning."],note:"Chính tả: make → making · swim → swimming · play → playing · lie → lying."}
 ]},
 {type:"images",c:"sky",title:"Listening · A noisy house",images:[{src:"noisy_house.jpg",alt:"Ngôi nhà ồn ào"},{src:"noisy_text.jpg",alt:"Hai đoạn hội thoại: Max và Lucy, Paul và Isabel"}],audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/listening_noisy_house.mp3"},note:"Nghe và điền: trying, making, practising, playing, cooking, listening, happening, barking, having."},
 {type:"phrases",c:"lemon",title:"Mở rộng · Mẫu câu hữu ích",phrases:PHRASES},
 {type:"table",c:"mint",title:"Mở rộng · Anh-Anh và Anh-Mỹ",table:{head:["Nghĩa","🇬🇧 Anh-Anh","🇺🇸 Anh-Mỹ"],rows:UKUS}}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng qua hình ảnh",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",subvi:"Thẻ từ vựng",d:"Tap a card to see the meaning and an example. Tap 🔊 to listen.",dvi:"Bấm vào thẻ để lật xem nghĩa và câu ví dụ. Bấm 🔊 để nghe.",flash:true},
  {sub:"1B · Look and choose",subvi:"Nhìn hình, chọn đáp án đúng",d:"Look at the picture. What is the person doing?",dvi:"Nhìn hình và chọn hoạt động đúng.",items:[
   {t:"mcq",id:"1b1",img:"Make_the_bed",q:"What's she doing?",o:["sweeping the floor","making the bed","doing the laundry","getting dressed"],a:1,e:"make the bed = dọn giường."},
   {t:"mcq",id:"1b2",img:"Sweep_the_floor",q:"What's he doing?",o:["sweeping the floor","washing the dishes","doing exercise","taking out the rubbish"],a:0,e:"sweep the floor = quét nhà."},
   {t:"mcq",id:"1b3",img:"Take_out_rubbish",q:"What is this person doing?",o:["doing the laundry","cooking dinner","taking out the rubbish","making the bed"],a:2,e:"take out the rubbish = đi đổ rác."},
   {t:"mcq",id:"1b4",img:"Do_the_laundry",q:"What's she doing?",o:["washing the dishes","doing the laundry","sweeping the floor","hanging out"],a:1,e:"do the laundry = giặt quần áo."},
   {t:"mcq",id:"1b5",img:"Hang_out",q:"What are they doing?",o:["doing housework","doing exercise","cooking dinner","hanging out"],a:3,e:"hang out = đi chơi, tụ tập với bạn bè."},
   {t:"mcq",id:"1b6",img:"Wash_dishes",q:"What is this person doing?",o:["washing the dishes","doing the laundry","cooking dinner","taking out the rubbish"],a:0,e:"wash the dishes = rửa bát."},
   {t:"mcq",id:"1b7",img:"Play_the_guitar",q:"What's he doing?",o:["having fun","doing exercise","playing the guitar","getting dressed"],a:2,e:"play the guitar = chơi đàn ghi-ta. Nhớ có the trước nhạc cụ."},
   {t:"mcq",id:"1b8",img:"Cook_dinner",q:"What's she doing?",o:["washing the dishes","cooking dinner","making the bed","doing housework"],a:1,e:"cook dinner = nấu bữa tối."}
  ]},
  {sub:"1C · Match",subvi:"Nối hình với cụm từ",d:"Tap a picture on the left, then tap the correct phrase on the right.",dvi:"Bấm một hình ở cột trái, rồi bấm cụm từ đúng ở cột phải.",items:[
   {t:"match",id:"1c",pairs:["Do housework","Have fun","Do exercise","Get dressed","Wash the dishes","Make the bed"]}
  ]},
  {sub:"1D · Spelling",subvi:"Sắp xếp chữ cái",d:"Tap the letters in the correct order. Look at the picture for help.",dvi:"Bấm các chữ cái theo đúng thứ tự để tạo thành từ. Nhìn hình để đoán.",noPrompt:true,items:[
   {t:"scramble",id:"1d1",word:"laundry",img:"Do_the_laundry",e:"do the laundry = giặt quần áo."},
   {t:"scramble",id:"1d2",word:"rubbish",img:"Take_out_rubbish",e:"take out the rubbish = đi đổ rác."},
   {t:"scramble",id:"1d3",word:"sweep",img:"Sweep_the_floor",e:"sweep the floor = quét nhà."},
   {t:"scramble",id:"1d4",word:"dishes",img:"Wash_dishes",e:"wash the dishes = rửa bát."},
   {t:"scramble",id:"1d5",word:"guitar",img:"Play_the_guitar",e:"play the guitar = chơi đàn ghi-ta."},
   {t:"scramble",id:"1d6",word:"dressed",img:"Get_dressed",e:"get dressed = mặc quần áo."}
  ]},
  {sub:"1E · Listen and write",subvi:"Nghe và viết cụm từ",noPrompt:true,items:[
   {t:"type",id:"1e1",say:"do the laundry",q:"",ans:["do the laundry"],e:"do the laundry = giặt quần áo."},
   {t:"type",id:"1e2",say:"take out the rubbish",q:"",ans:["take out the rubbish","take the rubbish out"],e:"take out the rubbish = đi đổ rác."},
   {t:"type",id:"1e3",say:"make the bed",q:"",ans:["make the bed"],e:"make the bed = dọn giường."},
   {t:"type",id:"1e4",say:"hang out",q:"",ans:["hang out"],e:"hang out = đi chơi, tụ tập."},
   {t:"type",id:"1e5",say:"do housework",q:"",ans:["do housework","do the housework"],e:"do housework = làm việc nhà."},
   {t:"type",id:"1e6",say:"sweep the floor",q:"",ans:["sweep the floor"],e:"sweep the floor = quét nhà."}
  ]},
  {sub:"1F · Translation",subvi:"Dịch các câu dưới đây sang tiếng Việt / tiếng Anh",items:[
   {t:"mcq",id:"1f1",say:"I'm doing the laundry at the moment.",q:"“I'm doing the laundry at the moment.”",o:["Tôi thường giặt quần áo.","Lúc này tôi đang giặt quần áo.","Tôi đã giặt quần áo xong."],a:1,e:"am doing + at the moment = đang làm ngay lúc này."},
   {t:"mcq",id:"1f2",say:"Are you cooking dinner?",q:"“Are you cooking dinner?”",o:["Bạn đã ăn tối chưa?","Bạn có biết nấu ăn không?","Bạn đang nấu bữa tối à?"],a:2,e:"Are you + V-ing? = Bạn đang… à?"},
   {t:"mcq",id:"1f3",say:"I'm moving to a new place next week.",q:"“I'm moving to a new place next week.”",o:["Tuần sau tôi chuyển đến chỗ ở mới.","Tôi đang dọn dẹp nhà mới.","Tuần trước tôi đã chuyển nhà."],a:0,e:"Hiện tại tiếp diễn + next week = kế hoạch trong tương lai."},
   {t:"type",id:"1f4",q:"Mẹ tôi đang nấu bữa tối.",ans:alt("My {mother|mum|mom} {is|'s} cooking dinner"),e:"S + is + V-ing: My mother is cooking dinner."},
   {t:"type",id:"1f5",q:"Bạn đang làm gì vậy?",ans:alt("What are you doing","What are you doing now","What are you doing right now","What are you up to"),e:"What are you doing? Thân mật hơn: What are you up to?"},
   {t:"type",id:"1f6",q:"Họ đang đi chơi với bạn bè.",ans:alt("{They are|They're} hanging out with {friends|their friends}","{They are|They're} going out with {friends|their friends}"),e:"hang out with friends = đi chơi với bạn bè."},
   {t:"type",id:"1f7",q:"Ngày mai tôi đi du lịch với bạn bè.",ans:alt("{I am|I'm} going on a trip with {my friends|friends} tomorrow","Tomorrow {I am|I'm} going on a trip with {my friends|friends}","{I am|I'm} {travelling|traveling} with {my friends|friends} tomorrow","Tomorrow {I am|I'm} {travelling|traveling} with {my friends|friends}"),e:"Kế hoạch đã sắp xếp: I'm going on a trip … tomorrow."},
   {t:"mcq",id:"1f8",say:"My lazy brother is sleeping on the sofa again.",q:"“My lazy brother is sleeping on the sofa again.”",o:["Anh trai tôi đang dọn ghế sofa.","Ông anh lười của tôi lại đang ngủ trên ghế sofa.","Anh trai tôi không bao giờ ngủ trên ghế sofa."],a:1,e:"lazy (Bài 16) = lười. is sleeping = đang ngủ."},
   {t:"mcq",id:"1f9",say:"She's getting dressed. She's putting on her new jacket.",q:"“She's getting dressed. She's putting on her new jacket.”",o:["Cô ấy đang mặc quần áo. Cô ấy đang mặc chiếc áo khoác mới.","Cô ấy đang đi mua áo khoác mới.","Cô ấy đang giặt áo khoác mới."],a:0,e:"get dressed = mặc quần áo. put on a jacket (Bài 19) = mặc áo khoác vào."},
   {t:"type",id:"1f10",q:"Anh ấy lười đến mức không chịu đi đổ rác.",ans:alt("{He is|He's} too lazy to take {out the {rubbish|trash|garbage}|the {rubbish|trash|garbage} out}"),e:"He's too lazy to take out the rubbish. (lazy – Bài 16)"},
   {t:"type",id:"1f11",q:"Người phụ nữ tóc dài đang giặt quần áo.",ans:alt("The {woman with long hair|woman with the long hair|long-haired woman|long haired woman} {is|'s} {doing the laundry|washing {the |}clothes}"),e:"The woman with long hair is doing the laundry. (long hair – Bài 16)"},
   {t:"type",id:"1f12",q:"Em gái tôi rất hay giúp đỡ. Em ấy đang dọn giường.",ans:alt("My {little |younger |}sister is very helpful. {She is|She's} making {the|her} bed","My {little |younger |}sister is very helpful and {she is|she's} making {the|her} bed"),e:"My sister is very helpful. She's making the bed. (helpful – Bài 16)"}
  ]}
 ]},

 {id:"p2",c:"lav",n:"2",t:"Grammar and Structures",tvi:"Thì hiện tại tiếp diễn",tag:"Cơ bản",short:"Grammar",blocks:[
  {sub:"Quick reminder",subvi:"Nhớ nhanh",d:[
   {en:"(+) S + am / is / are + V-ing",vi:"Khẳng định: I am · he/she/it is · you/we/they are",ex:"I'm working now."},
   {en:"(−) S + am not / isn't / aren't + V-ing",vi:"Phủ định",ex:"He isn't cooking dinner."},
   {en:"(?) Am / Is / Are + S + V-ing?",vi:"Câu hỏi Yes/No · trả lời: Yes, I am. / No, he isn't.",ex:"Are you playing badminton right now?"},
   {en:"Wh- + am / is / are + S + V-ing?",vi:"Câu hỏi có từ để hỏi (What, Where, Who…)",ex:"What are you doing now?"},
   {en:"Use 1: happening now · now, right now, at the moment, Look!, Listen!",vi:"Việc đang xảy ra ngay lúc nói",ex:"Look! She is cooking in the kitchen."},
   {en:"Use 2: future plans · tomorrow, next week, this weekend",vi:"Kế hoạch đã sắp xếp trong tương lai",ex:"I'm going on a trip with my friends tomorrow."},
   {en:"Spelling: make → making · swim → swimming · play → playing",vi:"Bỏ e câm · gấp đôi phụ âm cuối · giữ nguyên",ex:"He's swimming and she's making dinner."}
  ],items:[
   {t:"mcq",id:"2a",q:"Look! The children ___ in the garden.",o:["play","are playing","plays"],a:1,e:"Look! → việc đang xảy ra: are playing."},
   {t:"mcq",id:"2b",q:"I ___ dinner right now. Can I call you back?",o:["cook","cooking","am cooking"],a:2,e:"right now → am cooking. Không bỏ am."},
   {t:"mcq",id:"2c",q:"She ___ the floor at the moment.",o:["is sweeping","are sweeping","sweeping"],a:0,e:"She → is sweeping."},
   {t:"mcq",id:"2d",q:"They ___ watching TV. They're doing housework.",o:["isn't","aren't","don't"],a:1,e:"They → aren't + V-ing."},
   {t:"mcq",id:"2e",q:"___ you doing the laundry now?",o:["Do","Is","Are"],a:2,e:"Câu hỏi với you: Are you + V-ing?"},
   {t:"mcq",id:"2f",q:"A: Is he texting his friend?  B: No, he ___. He's cooking dinner.",o:["isn't","doesn't","not"],a:0,e:"Is he…? → No, he isn't."},
   {t:"mcq",id:"2g",q:"What ___ your sister doing?",o:["are","is","does"],a:1,e:"your sister (số ít) → is."},
   {t:"mcq",id:"2h",q:"He is ___ out the rubbish.",o:["takeing","taking","takking"],a:1,e:"take → taking (bỏ e)."},
   {t:"mcq",id:"2i",q:"The kids are ___ in the pool.",o:["swiming","swimming","swimmming"],a:1,e:"swim → swimming (gấp đôi m)."},
   {t:"mcq",id:"2j",q:"I ___ a trip with my friends tomorrow.",o:["am going on","go on","going on"],a:0,e:"Kế hoạch tương lai: am going on … tomorrow."},
   {t:"mcq",id:"2k",q:"Which sentence is about the FUTURE?",qvi:"Câu nào nói về tương lai?",o:["I'm cooking dinner now.","I'm meeting my friends tomorrow evening.","Look! It's raining."],a:1,e:"tomorrow evening → kế hoạch tương lai."},
   {t:"mcq",id:"2l",q:"Listen! Someone ___ the guitar.",o:["is playing","are playing","play"],a:0,e:"Someone đi với động từ số ít: is playing."}
  ]}
 ]},

 {id:"p3",c:"sky",n:"3",t:"Listening: A Phone Call Home",tvi:"Nghe hội thoại: Cuộc gọi về nhà",tag:"Nghe",short:"Listening",blocks:[
  {sub:"Listen and answer",subvi:"Nghe và trả lời",d:"Tap ▶ to listen to Tom calling his wife, Mai. Try to listen before you read the conversation.",dvi:"Bấm ▶ để nghe Tom gọi điện cho vợ là Mai. Cố gắng nghe trước khi xem lời thoại.",dialog:DIALOG,items:[
   {t:"mcq",id:"3a",q:"What is Mai doing?",o:["cooking dinner","doing the laundry","washing the dishes"],a:1,e:"I'm doing the laundry."},
   {t:"mcq",id:"3b",q:"Where is Tom?",o:["at home","at the office","at the supermarket"],a:1,e:"I'm still at the office."},
   {t:"mcq",id:"3c",q:"What is Nam doing?",o:["watching TV","doing his homework","playing games"],a:1,e:"Nam is doing his homework in his room."},
   {t:"mcq",id:"3d",q:"What is Lily doing?",o:["watching TV","sleeping","folding the clothes"],a:2,e:"She's helping me. She's folding the clothes. (fold = gấp)"},
   {t:"mcq",id:"3e",q:"What does Mai ask Tom to buy?",o:["rice","noodles","bread"],a:1,e:"Can you buy some noodles on your way home?"},
   {t:"mcq",id:"3f",q:"What are they doing tomorrow?",o:["having lunch with Mai's parents","going on a trip","moving house"],a:0,e:"We're having lunch with them at twelve. (kế hoạch tương lai)"},
   {t:"mcq",id:"3g",q:"What must Tom do tonight?",o:["wash the car","take out the rubbish","cook dinner"],a:1,e:"Don't forget to take out the rubbish tonight! Rửa xe là sáng mai."}
  ]}
 ]},

 {id:"p4",c:"lemon",n:"4",t:"Sentence Order",tvi:"Sắp xếp câu",tag:"Cơ bản",short:"Word order",blocks:[
  {sub:"Make sentences",subvi:"Ghép từ thành câu",d:"Tap the words in order to make a correct sentence. Tap a chosen word to remove it.",dvi:"Bấm lần lượt các từ để ghép thành câu đúng. Bấm vào từ đã chọn để bỏ ra.",noPrompt:true,items:[
   {t:"order",id:"5a",w:["cooking","Dad","now.","is","dinner"],ans:"Dad is cooking dinner now.",e:"S + is + V-ing."},
   {t:"order",id:"5b",w:["doing","What","right now?","are","you"],ans:"What are you doing right now?",e:"Wh- + are + you + V-ing?"},
   {t:"order",id:"5c",w:["the floor","isn't","at the moment.","She","sweeping"],ans:"She isn't sweeping the floor at the moment.",e:"Phủ định: isn't + V-ing."},
   {t:"order",id:"5d",w:["doing","Are","the laundry?","you"],ans:"Are you doing the laundry?",e:"Câu hỏi Yes/No: Are + you + V-ing?"},
   {t:"order",id:"5e",w:["with","I'm","tonight.","hanging out","my friends"],ans:"I'm hanging out with my friends tonight.",e:"Kế hoạch tối nay: I'm hanging out…"},
   {t:"order",id:"5f",w:["taking","Who","the rubbish?","is","out"],ans:"Who is taking out the rubbish?",e:"Who + is + V-ing?"}
  ]}
 ]},

 {id:"p5",c:"pink",n:"5",t:"Complete the Conversation",tvi:"Điền từ vào hội thoại",tag:"Trung bình",short:"Fill in",blocks:[
  {sub:"A phone call",subvi:"Một cuộc điện thoại",d:"Write one word in each gap. Tap 💡 for a hint.",dvi:"Điền một từ vào mỗi chỗ trống. Bấm 💡 nếu cần gợi ý.",items:[
   {t:"type",id:"6a",q:"Hoa: Hi, Linh! What ____ you doing?",ans:["are"],hint:"you → am / is / are?",e:"What are you doing?"},
   {t:"type",id:"6b",q:"Linh: Hi, Hoa! I'm ____ my room. It's really messy!",ans:["cleaning","tidying"],hint:"dọn dẹp",e:"clean / tidy my room = dọn phòng."},
   {t:"type",id:"6c",q:"Hoa: Oh no! Are you ____ the bed too?",ans:["making"],hint:"___ the bed = dọn giường",e:"make the bed → making."},
   {t:"type",id:"6d",q:"Linh: Yes, I ____. And my brother is sweeping the floor.",ans:["am"],hint:"Yes, I ___. / No, I'm not.",e:"Trả lời ngắn: Yes, I am."},
   {t:"type",id:"6e",q:"Hoa: Wow, you're very busy! What ____ your mum doing?",ans:["is"],hint:"your mum (số ít)",e:"What is your mum doing?"},
   {t:"type",id:"6f",q:"Linh: She's ____ dinner in the kitchen.",ans:["cooking","making"],hint:"nấu",e:"cook dinner → She's cooking dinner."},
   {t:"type",id:"6g",q:"Hoa: We're ____ out at the café tonight. Do you want to come?",ans:["hanging","going"],hint:"đi chơi = ___ out",e:"hang out → We're hanging out."},
   {t:"type",id:"6h",q:"Linh: Great! Give me ten minutes. I'm ____ dressed now.",ans:["getting"],hint:"mặc quần áo = ___ dressed",e:"get dressed → I'm getting dressed."}
  ]}
 ]},

 {id:"p6",c:"peach",n:"6",t:"Real-life English",tvi:"Mở rộng: Tiếng Anh ngoài đời thực",tag:"Mở rộng",short:"Real life",blocks:[
  {sub:"6A · Useful phrases",subvi:"Mẫu câu hữu ích",d:"Tap 🔊, listen and repeat.",dvi:"Bấm 🔊 để nghe và nhắc lại theo.",phrases:PHRASES},
  {sub:"6B · British vs American English",subvi:"Anh-Anh và Anh-Mỹ",d:"The same thing can have different names in the UK and the US.",dvi:"Cùng một thứ, người Anh và người Mỹ gọi khác nhau.",table:{head:["Nghĩa","🇬🇧 Anh-Anh","🇺🇸 Anh-Mỹ"],rows:UKUS}},
  {sub:"6C · Listening for times and days",subvi:"Nghe giờ và ngày",d:"Tap 🔊 and choose what you hear.",dvi:"Bấm 🔊 và chọn thông tin bạn nghe được.",noPrompt:true,items:[
   {t:"mcq",id:"7c1",say:"I'm meeting Lan at half past seven.",q:"",o:["6:30","7:30","7:15"],a:1,e:"half past seven = 7:30."},
   {t:"mcq",id:"7c2",say:"We're flying to Da Nang on Thursday.",q:"",o:["Tuesday","Thursday","Saturday"],a:1,e:"Thursday = thứ Năm. Tuesday = thứ Ba."},
   {t:"mcq",id:"7c3",say:"The party is starting at a quarter to nine.",q:"",o:["9:15","9:45","8:45"],a:2,e:"a quarter to nine = 9 giờ kém 15 = 8:45."},
   {t:"mcq",id:"7c4",say:"My parents are arriving in fifteen minutes.",q:"",o:["15 minutes","50 minutes","5 minutes"],a:0,e:"fifteen (15) – nhấn âm sau. fifty (50) – nhấn âm đầu."}
  ]},
  {sub:"6D · What would you say?",subvi:"Bạn sẽ nói gì?",d:"Choose the best sentence for each situation.",dvi:"Chọn câu phù hợp nhất cho tình huống.",items:[
   {t:"mcq",id:"7d1",q:"A friend calls you, but you're cooking.",qvi:"Bạn bè gọi điện nhưng bạn đang nấu ăn.",o:["I cook. Call later.","Sorry, I'm cooking. Can I call you back?","I am cook now."],a:1,e:"Can I call you back? = Tôi gọi lại sau nhé?"},
   {t:"mcq",id:"7d2",q:"Your flatmate's music is very loud and you're trying to study.",qvi:"Bạn cùng phòng mở nhạc rất to trong khi bạn đang cố học.",o:["Stop noise!","You are noise.","Could you turn it down a bit? I'm trying to study."],a:2,e:"turn it down = vặn nhỏ lại. Could you…? là cách nhờ lịch sự."},
   {t:"mcq",id:"7d3",q:"What does “What are you up to this weekend?” mean?",qvi:"Câu này nghĩa là gì?",o:["Cuối tuần này bạn định làm gì?","Cuối tuần bạn dậy lúc mấy giờ?","Cuối tuần trước bạn làm gì?"],a:0,e:"be up to = đang/định làm gì (thân mật)."},
   {t:"mcq",id:"7d4",q:"Your shopping bags are heavy. You want some help.",qvi:"Túi đồ của bạn nặng, bạn muốn nhờ giúp.",o:["Can you give me a hand?","Give me your hand.","Can you hand me?"],a:0,e:"give somebody a hand = giúp ai một tay."},
   {t:"mcq",id:"7d5",q:"Someone asks: “Are you busy?” You aren't busy.",qvi:"Ai đó hỏi bạn có bận không. Bạn không bận.",o:["Yes, I free.","No, I'm not busy now is.","Not really. What's up?"],a:2,e:"Not really. What's up? = Không bận lắm. Có chuyện gì thế?"}
  ]}
 ]},

 {id:"p7",c:"lav",n:"7",t:"Advanced",tvi:"Nâng cao",tag:"Nâng cao ⭐",short:"Advanced",blocks:[
  {sub:"7A · Find the mistake",subvi:"Tìm lỗi sai",d:"Each sentence has one wrong word. Tap the wrong word to see the correction.",dvi:"Mỗi câu có một từ sai. Bấm vào từ sai để xem cách sửa.",noPrompt:true,items:[
   {t:"err",id:"8a1",s:"She is cook dinner now.",bad:2,fix:"She is cooking dinner now.",e:"be + V-ing: is cooking."},
   {t:"err",id:"8a2",s:"They is hanging out with friends.",bad:1,fix:"They are hanging out with friends.",e:"They → are."},
   {t:"err",id:"8a3",s:"Look! The baby are sleeping.",bad:3,fix:"Look! The baby is sleeping.",e:"The baby (số ít) → is."},
   {t:"err",id:"8a4",s:"I am makeing the bed.",bad:2,fix:"I am making the bed.",e:"make → making (bỏ e)."},
   {t:"err",id:"8a5",s:"What do you doing now?",bad:1,fix:"What are you doing now?",e:"Hiện tại tiếp diễn dùng are, không dùng do."},
   {t:"err",id:"8a6",s:"He doesn't washing the dishes now.",bad:1,fix:"He isn't washing the dishes now.",e:"Phủ định: isn't + V-ing."}
  ]},
  {sub:"7B · make, do, have or get?",subvi:"Phân biệt make, do, have, get",d:"make the bed / noise / dinner · do housework / the laundry / the dishes / exercise · have fun / a party · get dressed / up / home",dvi:"Mỗi động từ đi với những cụm từ cố định. Hãy học cả cụm.",items:[
   {t:"mcq",id:"8b1",q:"Please don't ___ noise. The baby is sleeping.",o:["make","do","have"],a:0,e:"make noise = gây ồn."},
   {t:"mcq",id:"8b2",q:"I usually ___ the dishes after dinner.",o:["make","get","do"],a:2,e:"do the dishes = rửa bát."},
   {t:"mcq",id:"8b3",q:"Hurry up and ___ dressed! We're late.",o:["have","get","do"],a:1,e:"get dressed = mặc quần áo."},
   {t:"mcq",id:"8b4",q:"Are you ___ fun at the party?",o:["having","making","doing"],a:0,e:"have fun = vui vẻ."},
   {t:"mcq",id:"8b5",q:"Who is ___ the bed?",o:["doing","making","having"],a:1,e:"make the bed = dọn giường."},
   {t:"mcq",id:"8b6",q:"She ___ exercise every morning.",o:["makes","gets","does"],a:2,e:"do exercise = tập thể dục."}
  ]},
  {sub:"7C · Natural responses",subvi:"Phản hồi tự nhiên",d:"Choose the most natural and polite answer.",dvi:"Chọn câu trả lời tự nhiên và lịch sự nhất.",items:[
   {t:"mcq",id:"8c1",who:"Friend",line:"Hey, what are you up to?",q:"Your answer:",o:["I'm up.","Not much, just doing some housework. You?","Yes, I am."],a:1,e:"Trả lời rồi hỏi lại (You?) để cuộc trò chuyện tự nhiên."},
   {t:"mcq",id:"8c2",who:"Mum",line:"Can you help me with the dishes?",q:"Your answer:",o:["Sure, I'm coming!","I am help.","No dishes."],a:0,e:"I'm coming! = Con tới đây!"},
   {t:"mcq",id:"8c3",who:"Colleague",line:"Are you free for a quick chat?",q:"You're busy. You say:",qvi:"Bạn đang bận. Bạn nói:",o:["No. Busy.","I don't free.","Sorry, I'm in the middle of something. Can we talk later?"],a:2,e:"I'm in the middle of something = tôi đang dở việc."},
   {t:"mcq",id:"8c4",who:"Neighbour",line:"Sorry, are we making too much noise?",q:"Your answer:",o:["Yes. Stop it.","Just a little. Could you turn the music down a bit?","You are noisy people."],a:1,e:"Just a little + lời nhờ lịch sự."},
   {t:"mcq",id:"8c5",who:"Friend",line:"Are you doing anything on Saturday?",q:"Your answer:",o:["Yes, I visit grandparents.","I'm visit my grandparents.","Yes, I'm visiting my grandparents."],a:2,e:"Kế hoạch tương lai: I'm visiting…"}
  ]},
  {sub:"7D · Writing",subvi:"Viết đoạn văn",d:"Write 50–80 words: It's Sunday morning at your home. What are you and your family doing right now? What are you doing this afternoon? Your teacher will mark this part.",dvi:"Viết 50–80 từ: Bây giờ là sáng Chủ nhật ở nhà bạn. Bạn và gia đình đang làm gì? Chiều nay bạn định làm gì? Phần này giáo viên chấm.",items:[
   {t:"free",id:"8d",q:"Write your paragraph here:",qvi:"Viết đoạn văn của bạn:",checks:["Use the present continuous at least 5 times · Dùng thì hiện tại tiếp diễn ít nhất 5 lần","Use at least 4 housework phrases · Dùng ít nhất 4 cụm từ về việc nhà","Write about a plan for later (this afternoon / tonight) · Viết về một kế hoạch sắp tới","Use now / right now / at the moment · Dùng từ chỉ thời gian"],model:"It's Sunday morning, and everyone in my family is busy. Right now, I'm doing the laundry. My mum is cooking lunch in the kitchen, and my dad is sweeping the floor. My little brother isn't helping. He's playing video games in his room! My sister is making her bed. This afternoon, we aren't doing any housework. We're visiting my grandparents, and in the evening I'm hanging out with my friends."}
  ]}
 ]},

 {id:"p8",c:"sky",n:"8",t:"Speaking",tvi:"Phản xạ giao tiếp",tag:"Nói",short:"Speaking",blocks:[
  {sub:"Speak out loud",subvi:"Nói thành tiếng",d:"Read the situation and say your answer out loud. Tap ⏺ Record to record yourself, listen again, then tap “See examples”. Your teacher will listen to your recordings.",dvi:"Đọc tình huống, nói câu trả lời thành tiếng. Bấm ⏺ Record để thu giọng, nghe lại, rồi bấm \"See examples\" để xem câu mẫu. Giáo viên sẽ nghe bài ghi âm của bạn.",items:[
   {t:"speak",id:"9a",q:"A friend calls and asks: “What are you doing?”",qvi:"Bạn bè gọi điện và hỏi bạn đang làm gì.",model:["I'm washing the dishes. What about you?","Not much. I'm just relaxing on the sofa and watching TV."]},
   {t:"speak",id:"9b",q:"Describe what your family members are doing right now (or imagine it's Sunday morning).",qvi:"Tả xem các thành viên trong gia đình bạn đang làm gì lúc này (hoặc tưởng tượng là sáng Chủ nhật).",model:["My mum is cooking lunch, my dad is reading the newspaper, and my sister is doing her homework.","Right now, my husband is doing the laundry and my kids are playing in the living room."]},
   {t:"speak",id:"9c",q:"Ask your flatmate or family member to take out the rubbish.",qvi:"Nhờ bạn cùng phòng hoặc người nhà đi đổ rác.",model:["Could you take out the rubbish, please? I'm cooking.","Can you give me a hand? The rubbish needs to go out."]},
   {t:"speak",id:"9d",q:"A colleague asks: “What are you doing this weekend?” Tell them your plans.",qvi:"Đồng nghiệp hỏi cuối tuần này bạn làm gì. Hãy kể kế hoạch của bạn.",model:["On Saturday I'm cleaning my flat, and on Sunday I'm hanging out with my friends.","I'm visiting my parents in the countryside. We're having a big family lunch."]},
   {t:"speak",id:"9e",q:"A friend calls, but you're busy. Say what you're doing and offer to call back.",qvi:"Bạn bè gọi nhưng bạn đang bận. Nói bạn đang làm gì và hẹn gọi lại.",model:["Sorry, I'm in the middle of cooking. Can I call you back in twenty minutes?","I'm driving right now. I'll call you back later, OK?"]},
   {t:"speak",id:"9f",q:"Play “Guess what I'm doing”: describe an action without saying it. (e.g. “I'm in the kitchen. I'm using water and soap…”) Then give the answer.",qvi:"Trò chơi \"Đoán xem tôi đang làm gì\": mô tả một hành động mà không nói tên nó, sau đó nói đáp án.",model:["I'm in the kitchen. I'm using water and soap. The plates are dirty. … I'm washing the dishes!","I'm in my bedroom. I'm putting the pillow and the blanket in the right place. … I'm making the bed!"]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["18"] = { id:"18", title:"Lesson 18: Common Phrases", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|make the bed": "lessons/18/tts/22faa4a18fe2.m.mp3",
"0|she's making the bed right now.": "lessons/18/tts/68ea2ff6347e.m.mp3",
"0|do housework": "lessons/18/tts/f38a7e0c986a.m.mp3",
"0|we're doing housework this morning.": "lessons/18/tts/dea93c8eca7f.m.mp3",
"0|cook dinner": "lessons/18/tts/bb24cdd11dbd.m.mp3",
"0|dad is cooking dinner in the kitchen.": "lessons/18/tts/472c8a42aed9.m.mp3",
"0|wash the dishes": "lessons/18/tts/aa89adf7f379.m.mp3",
"0|i'm washing the dishes. can i call you back?": "lessons/18/tts/35b342199c3d.m.mp3",
"0|sweep the floor": "lessons/18/tts/560b2920187f.m.mp3",
"0|he's sweeping the floor in the living room.": "lessons/18/tts/9f3d19f86928.m.mp3",
"0|do the laundry": "lessons/18/tts/35953cb028a8.m.mp3",
"0|i'm doing the laundry at the moment.": "lessons/18/tts/cae58bbb747b.m.mp3",
"0|take out the rubbish": "lessons/18/tts/2be2e5781c4b.m.mp3",
"0|can you take out the rubbish, please?": "lessons/18/tts/79210f0dbc45.m.mp3",
"0|hang out": "lessons/18/tts/ad65099b5faa.m.mp3",
"0|i'm hanging out with my friends tonight.": "lessons/18/tts/f63eaff1fb10.m.mp3",
"0|get dressed": "lessons/18/tts/557fd79be3db.m.mp3",
"0|hurry up! i'm getting dressed.": "lessons/18/tts/6211d67ddb5c.m.mp3",
"0|have fun": "lessons/18/tts/af2ad61eca2e.m.mp3",
"0|the kids are having fun in the park.": "lessons/18/tts/455213940823.m.mp3",
"0|play the guitar": "lessons/18/tts/c197f691206b.m.mp3",
"0|my brother is playing the guitar in his room.": "lessons/18/tts/ba0c2be327c0.m.mp3",
"0|do exercise": "lessons/18/tts/a8c666e5b58c.m.mp3",
"0|she's doing some exercise on her yoga mat.": "lessons/18/tts/5fc65e82c110.m.mp3",
"0|please don't make noise. the baby is sleeping.": "lessons/18/tts/2693d878e676.m.mp3",
"0|i'm doing the laundry now.": "lessons/18/tts/34e319223d03.m.mp3",
"0|we're having fun at the beach.": "lessons/18/tts/1c5c808ecad6.m.mp3",
"0|hurry up and get dressed!": "lessons/18/tts/83ed02df2264.m.mp3",
"0|i'm working now.": "lessons/18/tts/b2eaddf217a1.m.mp3",
"0|you're sitting in my chair.": "lessons/18/tts/7bb26bc4c854.m.mp3",
"0|we're having dinner now.": "lessons/18/tts/fecbcead3dd9.m.mp3",
"0|i'm not working now.": "lessons/18/tts/3640a357358f.m.mp3",
"0|he isn't cooking.": "lessons/18/tts/a8afb1ffeeff.m.mp3",
"0|we aren't having dinner now.": "lessons/18/tts/fc2df75a80c6.m.mp3",
"0|are you playing badminton right now? – yes, i am.": "lessons/18/tts/b590b66a83c7.m.mp3",
"0|is he texting his friend? – no, he isn't. he's cooking dinner.": "lessons/18/tts/d3268e8e18aa.m.mp3",
"0|what are you doing now? – i'm scrolling social media.": "lessons/18/tts/726058e3bcaf.m.mp3",
"0|where are you going? – i'm going to the shopping mall.": "lessons/18/tts/d9a83e6ff09a.m.mp3",
"0|he is coming here right now.": "lessons/18/tts/56794d95de8b.m.mp3",
"0|look! she is cooking in the kitchen.": "lessons/18/tts/686e97633178.m.mp3",
"0|i'm going on a trip with my close friends tomorrow.": "lessons/18/tts/3db82b954cb6.m.mp3",
"0|i'm moving to a new place tomorrow morning.": "lessons/18/tts/c23d82cd1f9b.m.mp3",
"0|what are you doing?": "lessons/18/tts/1bbd7f41590a.m.mp3",
"0|what are you up to?": "lessons/18/tts/37af6fb0329d.m.mp3",
"0|are you busy right now?": "lessons/18/tts/488bda5187e0.m.mp3",
"0|i'm in the middle of cooking.": "lessons/18/tts/3c9b96ea3d52.m.mp3",
"0|not much. i'm just relaxing.": "lessons/18/tts/55d093ef0307.m.mp3",
"0|can i call you back? i'm driving.": "lessons/18/tts/0eb3a200c7b0.m.mp3",
"0|whose turn is it to do the dishes?": "lessons/18/tts/b6ccf85c7c13.m.mp3",
"0|can you give me a hand?": "lessons/18/tts/3996d04aa312.m.mp3",
"0|i'll take out the rubbish.": "lessons/18/tts/88e9d3525a36.m.mp3",
"0|what are you doing this weekend?": "lessons/18/tts/f38eb890f51d.m.mp3",
"0|i'm meeting some friends on saturday.": "lessons/18/tts/fd3e6bdedde5.m.mp3",
"0|are you doing anything tonight?": "lessons/18/tts/3ac3df207c35.m.mp3",
"0|laundry": "lessons/18/tts/3aa558005d9a.m.mp3",
"0|rubbish": "lessons/18/tts/5e045f214855.m.mp3",
"0|sweep": "lessons/18/tts/5be91b404d92.m.mp3",
"0|dishes": "lessons/18/tts/c4a39f2f722e.m.mp3",
"0|guitar": "lessons/18/tts/cfabba16cb22.m.mp3",
"0|dressed": "lessons/18/tts/dde0e52cbfdb.m.mp3",
"0|are you cooking dinner?": "lessons/18/tts/368679d326d8.m.mp3",
"0|i'm moving to a new place next week.": "lessons/18/tts/d28640324f65.m.mp3",
"0|my lazy brother is sleeping on the sofa again.": "lessons/18/tts/6e37fda892b5.m.mp3",
"0|she's getting dressed. she's putting on her new jacket.": "lessons/18/tts/f79576b814fa.m.mp3",
"0|he isn't cooking dinner.": "lessons/18/tts/379bc38fc562.m.mp3",
"0|are you playing badminton right now?": "lessons/18/tts/1cce835f5cdb.m.mp3",
"0|what are you doing now?": "lessons/18/tts/6186b20d23d5.m.mp3",
"0|i'm going on a trip with my friends tomorrow.": "lessons/18/tts/441fdf799679.m.mp3",
"0|he's swimming and she's making dinner.": "lessons/18/tts/9addba882a86.m.mp3",
"0|hi, mai. it's me. what are you doing?": "lessons/18/tts/48bdfa72dfaa.m.mp3",
"1|hi, tom! i'm doing the laundry. where are you?": "lessons/18/tts/2d81aa36a507.f.mp3",
"0|i'm still at the office, but i'm leaving soon. are the kids at home?": "lessons/18/tts/5ee8d809a5a0.m.mp3",
"1|yes. nam is doing his homework in his room.": "lessons/18/tts/027da580557a.f.mp3",
"0|and lily? is she watching tv again?": "lessons/18/tts/214abf993639.m.mp3",
"1|no, she isn't. she's helping me. she's folding the clothes.": "lessons/18/tts/c86c2830acee.f.mp3",
"0|wow, that's great! is anyone cooking dinner?": "lessons/18/tts/d6bd88fd20ee.m.mp3",
"1|not yet. can you buy some noodles on your way home?": "lessons/18/tts/f81cc2a952c4.f.mp3",
"0|sure. oh, and are we going to your parents' house tomorrow?": "lessons/18/tts/660cb70b9dfe.m.mp3",
"1|yes, we're having lunch with them at twelve.": "lessons/18/tts/338359d0fd51.f.mp3",
"0|ok. then i'm washing the car in the morning.": "lessons/18/tts/b0aa0d35ba4b.m.mp3",
"1|good idea. and don't forget to take out the rubbish tonight!": "lessons/18/tts/3c556bc6868f.f.mp3",
"0|i won't. see you in about forty minutes.": "lessons/18/tts/bd22a213ac84.m.mp3",
"1|see you. drive carefully!": "lessons/18/tts/ed85b1574f6e.f.mp3",
"0|i'm meeting lan at half past seven.": "lessons/18/tts/f51c3c619a36.m.mp3",
"0|we're flying to da nang on thursday.": "lessons/18/tts/005ddda9ff3c.m.mp3",
"0|the party is starting at a quarter to nine.": "lessons/18/tts/fc352c170603.m.mp3",
"0|my parents are arriving in fifteen minutes.": "lessons/18/tts/fefa3c46ed5f.m.mp3",
"0|she is cooking dinner now.": "lessons/18/tts/3f10d49716da.m.mp3",
"0|they are hanging out with friends.": "lessons/18/tts/5ed2c28596b3.m.mp3",
"0|look! the baby is sleeping.": "lessons/18/tts/eb6d66c39d5a.m.mp3",
"0|i am making the bed.": "lessons/18/tts/d19348d36314.m.mp3",
"0|he isn't washing the dishes now.": "lessons/18/tts/6cff117398fc.m.mp3",
"0|it's sunday morning, and everyone in my family is busy. right now, i'm doing the laundry. my mum is cooking lunch in the kitchen, and my dad is sweeping the floor. my little brother isn't helping. he's playing video games in his room! my sister is making her bed. this afternoon, we aren't doing any housework. we're visiting my grandparents, and in the evening i'm hanging out with my friends.": "lessons/18/tts/bc48388da6d7.m.mp3",
"0|i'm washing the dishes. what about you?": "lessons/18/tts/e327bbb47231.m.mp3",
"0|not much. i'm just relaxing on the sofa and watching tv.": "lessons/18/tts/13078223e6db.m.mp3",
"0|my mum is cooking lunch, my dad is reading the newspaper, and my sister is doing her homework.": "lessons/18/tts/efddc7ab7790.m.mp3",
"0|right now, my husband is doing the laundry and my kids are playing in the living room.": "lessons/18/tts/f8715840d809.m.mp3",
"0|could you take out the rubbish, please? i'm cooking.": "lessons/18/tts/268ba129c09f.m.mp3",
"0|can you give me a hand? the rubbish needs to go out.": "lessons/18/tts/9c8f34f291f9.m.mp3",
"0|on saturday i'm cleaning my flat, and on sunday i'm hanging out with my friends.": "lessons/18/tts/3eba5d7708bb.m.mp3",
"0|i'm visiting my parents in the countryside. we're having a big family lunch.": "lessons/18/tts/db83c763ba5c.m.mp3",
"0|sorry, i'm in the middle of cooking. can i call you back in twenty minutes?": "lessons/18/tts/e0cc0115f0f1.m.mp3",
"0|i'm driving right now. i'll call you back later, ok?": "lessons/18/tts/d1afa085436d.m.mp3",
"0|i'm in the kitchen. i'm using water and soap. the plates are dirty. … i'm washing the dishes!": "lessons/18/tts/8967c8037201.m.mp3",
"0|i'm in my bedroom. i'm putting the pillow and the blanket in the right place. … i'm making the bed!": "lessons/18/tts/704f2c817a0c.m.mp3"
});
/* TTS-CLIPS-END */
