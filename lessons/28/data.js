/* ====== DỮ LIỆU BÀI 28 · LISTENING PRACTICE ======
   Slide: mô tả tranh với giới từ chỉ vị trí (bedroom), nghe điền từ, gọi đồ ở quán cà phê, chọn câu đáp lại.
   Bài tập về nhà (theo yêu cầu cô Hồng): 3 bài nghe từ english-practice.net
     Nghe 1 = A1 Listening Test 10 · Part 1 (nối tên với người trong tranh)
     Nghe 2 = A1 Listening Test 10 · Part 4 (nghe và tick)
     Nghe 3 = A1 Listening Test 22 · Part 4 (nghe và tick)
   Mỗi bài nghe có thêm dictation: CẢ ĐOẠN hội thoại khuyết chữ (item t:"cloze", không tách từng câu).
   File nghe audio/listen1-3.mp3 được tạo bằng giọng Edge TTS từ transcript (chưa tải được file gốc);
   thay bằng file gốc cùng tên nếu cô tải về. */
(function(){

/* Riêng bài 28: nút (Check, Hint, loa, Record…) nhỏ lại như bài 27 */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=28(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-28")) return;
  const st = document.createElement("style"); st.id = "theme-28";
  st.textContent = ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}" +
    ".qimg{max-width:520px;width:100%;height:auto;object-fit:contain}";
  (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [];

const PHRASES = [
 ["","Look at picture 1. I can see a bedside table next to the bed.","Nhìn vào bức tranh 1. Tôi thấy một cái tủ đầu giường cạnh giường."],
 ["","There is a big rug under the bed.","Có một tấm thảm lớn dưới giường."],
 ["","There is a desk under the window.","Có một cái bàn dưới cửa sổ."],
 ["","Next to the desk, there is a wardrobe.","Cạnh cái bàn có một cái tủ quần áo."],
 ["","The girl in the red skirt is queuing for lunch.","Cô bé mặc váy đỏ đang xếp hàng lấy bữa trưa."],
 ["","The boy is carrying a chair.","Cậu bé đang bê một cái ghế."],
 ["","I'd like a glass of freshly squeezed orange juice.","Cho tôi một ly nước cam vắt."],
 ["","Would you like a regular or large?","Bạn muốn cỡ vừa hay cỡ lớn?"],
 ["","To eat in or take away?","Ăn tại chỗ hay mang đi?"],
 ["","Here's your change.","Đây là tiền thối của bạn."]
];

const LECTURE = [
 {type:"table",c:"sky",title:"Prepositions of place · Giới từ chỉ vị trí",table:{head:["Preposition","Nghĩa","Example"],rows:[
   ["in","trong","The lamp is in the bedroom."],
   ["on","trên (có tiếp xúc)","There is a computer on the desk."],
   ["under","dưới","There is a rug under the bed."],
   ["over","phía trên (không chạm)","There is a picture over the bed."],
   ["next to","bên cạnh","The wardrobe is next to the desk."],
   ["in front of","phía trước","The chair is in front of the desk."],
   ["behind","phía sau","The bag is behind the door."],
   ["between","ở giữa (hai vật)","The lamp is between the two beds."],
   ["opposite","đối diện","The shop is opposite the bank."],
   ["near","gần","My school is near my house."]
 ]},note:"Bedroom words: bedside table (bàn đầu giường) · wardrobe (tủ quần áo) · rug (thảm) · drawers (ngăn kéo) · lamp (đèn)."},
 {type:"grammar",c:"lemon",title:"Listening · Which bedroom is she describing?",audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/bedroom.mp3"},items:[
   {rule:"My bedroom has a big bed in front of the door. There are two bedside tables, one on each side of the bed. There is a large picture on the wall over the bed and a big rug under the bed. There is a desk under a window next to the door, with a computer and a lamp on it, and there's a chair in front of the desk. Next to the desk, there's a wardrobe with some drawers.",ex:["Đáp án điền từ: bedside · side · large · rug · lamp · wardrobe · drawers"]}
 ]},
 {type:"table",c:"mint",title:"Ordering in a café · Match A with B",audio:{label:"Nghe bài nghe trong bài giảng",src:"audio/cafe.mp3"},table:{head:["A","B"],rows:[
   ["1. I'd like a glass of","d. freshly squeezed orange juice."],
   ["2. Our orange juice is","g. freshly made."],
   ["3. Would you like a regular","b. or large?"],
   ["4. We also have","e. bottled juices."],
   ["5. I'll have tea","f. instead."],
   ["6. To eat in","a. or take away?"],
   ["7. Here's","c. your change."]
 ]}},
 {type:"phrases",c:"pink",title:"Useful phrases · Describing pictures and ordering",phrases:PHRASES}
];

/* Bài nghe: file audio của từng bài */
const A1 = [{label:"Listening 1 · At the school canteen",src:"audio/listen1.mp3"}];
const A2 = [{label:"Listening 2 · Listen and tick",src:"audio/listen2.mp3"}];
const A3 = [{label:"Listening 3 · Listen and tick",src:"audio/listen3.mp3"}];

/* Dictation: cả đoạn hội thoại, chỗ trống viết {{đáp án|đáp án khác}} */
const DICT1 =
"Woman: Hello, Sam. Are you {{hungry}}?\n" +
"Boy: Oh, hello, Miss Green … yes I am.\n" +
"Woman: Are these {{children}} in your class?\n" +
"Boy: Yes, there's my friend Paul.\n" +
"Woman: Is he the boy who's {{carrying}} his lunch to the table?\n" +
"Boy: Yes, he's got {{French fries|fries}} and an apple.\n" +
"Woman: Who's the girl with the long, {{blonde}} hair?\n" +
"Boy: Do you mean the girl who's {{eating}} sandwiches?\n" +
"Woman: Yes.\n" +
"Boy: That's {{Daisy}}. I like her.\n" +
"Boy: Look at {{Jim}}!\n" +
"Woman: I can't see him. Where is he?\n" +
"Boy: He's {{helping}} Mrs Cross.\n" +
"Woman: Oh, yes. He's carrying a {{chair}} for her.\n" +
"Boy: There's {{Jill}}! She's choosing something to eat.\n" +
"Woman: Oh … there are {{two}} girls there.\n" +
"Boy: Yes, but Jill's the one with the {{red}} skirt.\n" +
"Woman: Oh, yes, I can see now.\n" +
"Woman: I like Fred's new {{glasses}}.\n" +
"Boy: Where is he?\n" +
"Woman: There! Look, he's wearing a {{blue}} sweater.\n" +
"Boy: Oh, sorry. I didn't see him there.\n" +
"Boy: Who's the {{new}} girl? Do you know?\n" +
"Woman: Which one do you mean?\n" +
"Boy: She's sitting there, {{reading}} a book. She's wearing {{green}} trousers.\n" +
"Woman: Oh, that's {{Sally}}. It's her {{first}} day at this school. Would you like to sit with her?\n" +
"Boy: OK. I can help her.";

const DICT2 =
"Example\n" +
"Woman: Good morning, Nick! Would you like some {{breakfast}}?\n" +
"Boy: Yes, please, Mum. Can I have some {{eggs}}?\n" +
"Woman: Sorry, Nick. I haven't got any. You can have some {{fruit}} or some bread and {{cheese}}.\n" +
"Boy: No, thanks. I don't want that.\n" +
"Conversation 1\n" +
"Woman: Hello, May. What are you {{doing}}?\n" +
"Girl: I'm trying to find my {{sister}}. She went to buy an {{ice cream}} and now I can't see her.\n" +
"Woman: I can help you. Has she got {{fair}} hair like you?\n" +
"Girl: Yes … and she's wearing a {{blue}} coat.\n" +
"Woman: There she is … look!\n" +
"Conversation 2\n" +
"Man: What did you do at the {{weekend}}, Kim?\n" +
"Girl: We played with our {{kites}}. It was great.\n" +
"Man: Did you go to the {{beach}}?\n" +
"Girl: No. I played in the {{field}}.\n" +
"Man: Which one – behind your {{house}}?\n" +
"Girl: Yes, it was very {{windy}} up there. It's better than the one next to the {{river}}.\n" +
"Conversation 3\n" +
"Woman: Did you enjoy the {{zoo}}, Sam?\n" +
"Boy: Yes, thanks. We saw all the {{animals}}.\n" +
"Woman: Which did you like best – the {{lions}}?\n" +
"Boy: No, my brother liked them, but I liked the {{pandas}} best.\n" +
"Woman: Oh, yes … they're OK. But the {{bears}} are my favourite.\n" +
"Conversation 4\n" +
"Man: Hello, Jill. Did you go to the {{shops}} after school?\n" +
"Girl: Yes. I wanted to buy something for Sue – it's her {{birthday}} today.\n" +
"Man: Oh right. What did you choose – a {{CD}}?\n" +
"Girl: No, she didn't want one. I bought a {{video}}.\n" +
"Man: That's good. Her mum and dad gave her some new {{skates}}.\n" +
"Conversation 5\n" +
"Boy: What are you doing, Mum?\n" +
"Woman: I'm {{cooking}} supper. Are you hungry?\n" +
"Boy: Yes, I am! Is it {{chicken}}?\n" +
"Woman: No, it's {{pasta}} today.\n" +
"Boy: Oh! Can we have {{French fries|fries}}?\n" +
"Woman: No, we can't have them every day!";

const DICT3 =
"Example\n" +
"Girl: Where's {{Dad}}, Mum? Is he {{cooking}} dinner?\n" +
"Woman: No, Lucy. I think he's watching a {{DVD}}.\n" +
"Girl: But he's not in the {{living room}}.\n" +
"Woman: Look … he's {{cleaning}} his {{motorbike}}.\n" +
"Girl: Oh, yes. Thanks!\n" +
"Conversation 1\n" +
"Boy: Where's the new {{bird cage|birdcage}}? I want to put it in my bedroom. Is it in the {{garden}}?\n" +
"Woman: No. It's out on the {{balcony}}, Sam. I put it there this {{morning}}.\n" +
"Boy: Can I go and get it?\n" +
"Woman: Yes, but carry it very {{carefully}}.\n" +
"Conversation 2\n" +
"Man: Peter started {{work}} in the city today.\n" +
"Woman: Did he?\n" +
"Man: Yes. He {{drove}} there in his car, but it was very {{slow}}.\n" +
"Woman: Oh.\n" +
"Man: Yes. It's easier and quicker to catch a {{bus}} or go on the {{train}}.\n" +
"Conversation 3\n" +
"Woman: Did you go {{skating}} again yesterday, Tom?\n" +
"Boy: No, I don't like that now. I played {{table tennis}}.\n" +
"Woman: And do you like table tennis best now?\n" +
"Boy: Hmm. I think {{basketball}} is better. That's my {{favourite}}.\n" +
"Conversation 4\n" +
"Woman: I bought this new {{coat}} today in town.\n" +
"Man: Did you, May? But you wanted a {{skirt}}! You told me this morning!\n" +
"Woman: I know. But I saw this and I loved it. It's {{grey|gray}}, like my favourite sweater.\n" +
"Man: OK.\n" +
"Conversation 5\n" +
"Girl: Where's {{Grandma|Grandmother}}, Dad? Did she go for a walk with the {{dog}}?\n" +
"Man: No, Sally. She went to {{bed}} because she's got a {{headache}}.\n" +
"Girl: Oh dear! Is she OK?\n" +
"Man: Oh, yes. Go and make her a cup of {{tea}}.\n" +
"Girl: All right.";

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Listening 1 · At the school canteen",tvi:"Nghe 1: Ở căng-tin trường",tag:"Listening",short:"Listening 1",blocks:[
  {sub:"1A · Listen and match",
   d:"Listen and match each name to the correct person. There is one example: Paul = the boy in the yellow T-shirt carrying a tray.",
   audioTitle:"🎧 Listen:",audio:A1,images:[{src:"canteen.jpg",alt:"School canteen"}],items:[
   {t:"match",id:"1a",left:["Daisy","Jim","Jill","Fred","Sally"],pairs:[
     "the girl with long blonde hair, eating sandwiches",
     "the boy carrying a chair for Mrs Cross",
     "the girl in the red skirt, choosing her lunch",
     "the boy with glasses and a blue sweater",
     "the girl in green trousers, reading a book"]}
  ]},
  {sub:"1B · Dictation: fill in the gaps",
   d:"Listen again and write the missing words in the conversation.",
   audioTitle:"🎧 Listen:",audio:A1,items:[
   {t:"cloze",id:"1b",text:DICT1,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 {id:"p2",c:"sky",n:"2",t:"Listening 2 · Listen and tick",tvi:"Nghe 2: Nghe và chọn tranh đúng",tag:"Listening",short:"Listening 2",blocks:[
  {sub:"2A · Listen and tick (✓) the box",
   d:"There is one example: What does Nick want for breakfast? → B (eggs).",
   noPrompt:true,audioTitle:"🎧 Listen:",audio:A2,images:[{src:"t10_q0.jpg",alt:"Example: What does Nick want for breakfast?"}],items:[
   {t:"mcq",id:"2a1",q:"Which girl is May's sister?",img:"t10_q1.jpg",o:["A","B","C"],a:1,compact:true,e:"Em gái May có tóc vàng (fair hair) và mặc áo khoác xanh (blue coat) → B."},
   {t:"mcq",id:"2a2",q:"Where did Kim play?",img:"t10_q2.jpg",o:["A","B","C"],a:2,compact:true,e:"Kim chơi thả diều ở cánh đồng phía sau nhà (in the field behind my house) → C."},
   {t:"mcq",id:"2a3",q:"Which animals did Sam like best at the zoo?",img:"t10_q3.jpg",o:["A","B","C"],a:0,compact:true,e:"Sam thích gấu trúc nhất (I liked the pandas best) → A."},
   {t:"mcq",id:"2a4",q:"What did Jill buy at the shops?",img:"t10_q4.jpg",o:["A","B","C"],a:0,compact:true,e:"Jill không mua đĩa CD mà mua một cuốn video (I bought a video) → A."},
   {t:"mcq",id:"2a5",q:"What is Ben's mum cooking for supper?",img:"t10_q5.jpg",o:["A","B","C"],a:2,compact:true,e:"Không phải gà, hôm nay mẹ nấu mì Ý (it's pasta today) → C."}
  ]},
  {sub:"2B · Dictation: fill in the gaps",
   d:"Listen again and write the missing words in the conversations.",
   audioTitle:"🎧 Listen:",audio:A2,items:[
   {t:"cloze",id:"2b",text:DICT2,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 {id:"p3",c:"mint",n:"3",t:"Listening 3 · Listen and tick",tvi:"Nghe 3: Nghe và chọn tranh đúng",tag:"Listening",short:"Listening 3",blocks:[
  {sub:"3A · Listen and tick (✓) the box",
   d:"There is one example: What's Lucy's father doing? → C (cleaning his motorbike).",
   noPrompt:true,audioTitle:"🎧 Listen:",audio:A3,images:[{src:"t22_q0.jpg",alt:"Example: What's Lucy's father doing?"}],items:[
   {t:"mcq",id:"3a1",q:"Where's the new bird cage?",img:"t22_q1.jpg",o:["A","B","C"],a:0,compact:true,e:"It's out on the balcony → A."},
   {t:"mcq",id:"3a2",q:"How did Peter go to work today?",img:"t22_q2.jpg",o:["A","B","C"],a:1,compact:true,e:"He drove there in his car (but it was very slow) → B."},
   {t:"mcq",id:"3a3",q:"Which is Tom's favourite sport?",img:"t22_q3.jpg",o:["A","B","C"],a:0,compact:true,e:"Tom đã bỏ trượt băng, chơi bóng bàn, nhưng yêu thích nhất là bóng rổ (basketball) → A."},
   {t:"mcq",id:"3a4",q:"What did May buy in the shop today?",img:"t22_q4.jpg",o:["A","B","C"],a:2,compact:true,e:"May định mua váy nhưng đã mua một chiếc áo khoác (coat) màu xám → C."},
   {t:"mcq",id:"3a5",q:"Where's Sally's grandma?",img:"t22_q5.jpg",o:["A","B","C"],a:1,compact:true,e:"She went to bed because she's got a headache → B."}
  ]},
  {sub:"3B · Dictation: fill in the gaps",
   d:"Listen again and write the missing words in the conversations.",
   audioTitle:"🎧 Listen:",audio:A3,items:[
   {t:"cloze",id:"3b",text:DICT3,e:"Nghe lại và đối chiếu với các từ đúng màu đỏ."}
  ]}
 ]},

 {id:"p4",c:"lemon",n:"4",t:"Speaking",tvi:"Luyện nói: mô tả tranh và gọi đồ",tag:"Speaking",short:"Speaking",blocks:[
  {sub:"4A · Describe the pictures",d:"Record yourself. Say 3 or 4 sentences about each picture: who is there, where they are and what they are doing. Use: next to, in front of, behind, between, on, in.",items:[
   {t:"speak",id:"4a1",img:"gallery.jpg",q:"Picture 1: Describe the picture.",model:["Two people are in an art gallery. A man and a woman are looking at paintings.","The man is pointing at a painting on the wall. He is wearing a brown vest and a white T-shirt.","The woman is next to him. She has long red hair and she is smiling.","There is a white statue behind them."]},
   {t:"speak",id:"4a2",img:"family.jpg",q:"Picture 2: Describe the picture.",model:["A family is having dinner at home. There are four people at the table: a father, a mother and two children.","The father is between the girl and the boy. He is wearing a blue shirt.","There is a roast chicken on the table, and there are potatoes and vegetables in the bowls.","They are all smiling. They look happy."]},
   {t:"speak",id:"4a3",img:"pizza.jpg",q:"Picture 3: Describe the picture.",model:["Three friends are sitting in a café. They are eating pizza and drinking juice.","The woman on the left is taking a selfie with her phone. She is wearing a denim jacket.","The woman in the middle is holding a slice of pizza.","The woman on the right is drinking juice through a straw. There are two pizzas on the table."]}
  ]},
  {sub:"4B · Ordering in a café",d:"Record yourself answering the café assistant.",items:[
   {t:"speak",id:"4b1",who:"Café assistant",line:"What would you like?",linevi:"Nhân viên hỏi bạn muốn dùng gì.",q:"Order a drink and something to eat.",model:["I'd like a glass of freshly squeezed orange juice and a cookie, please."]},
   {t:"speak",id:"4b2",who:"Café assistant",line:"Would you like a regular or large?",linevi:"Nhân viên hỏi bạn chọn cỡ vừa hay lớn.",q:"Choose the size.",model:["A large one, please.","Regular, please."]},
   {t:"speak",id:"4b3",who:"Café assistant",line:"To eat in or take away?",linevi:"Nhân viên hỏi bạn ăn tại chỗ hay mang đi.",q:"Answer the question.",model:["To eat in, please.","Take away, please."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["28"] = { id:"28", title:"Lesson 28: Listening Practice", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|đáp án điền từ: bedside · side · large · rug · lamp · wardrobe · drawers": "lessons/28/tts/753c05c12bf6.m.mp3",
"0|look at picture 1. i can see a bedside table next to the bed.": "lessons/28/tts/81bd175cced2.m.mp3",
"0|there is a big rug under the bed.": "lessons/28/tts/92835bf1283f.m.mp3",
"0|there is a desk under the window.": "lessons/28/tts/4c1954b90a13.m.mp3",
"0|next to the desk, there is a wardrobe.": "lessons/28/tts/2556c89ab1bf.m.mp3",
"0|the girl in the red skirt is queuing for lunch.": "lessons/28/tts/5ebbd11559e3.m.mp3",
"0|the boy is carrying a chair.": "lessons/28/tts/a3f26ce4ae98.m.mp3",
"0|i'd like a glass of freshly squeezed orange juice.": "lessons/28/tts/08c63af998c8.m.mp3",
"0|would you like a regular or large?": "lessons/28/tts/b6edcd6f69f8.m.mp3",
"0|to eat in or take away?": "lessons/28/tts/7c0d85d62d5a.m.mp3",
"0|here's your change.": "lessons/28/tts/3cd71d4f23c5.m.mp3",
"0|the girl with long blonde hair, eating sandwiches": "lessons/28/tts/58aee22c085f.m.mp3",
"0|the boy carrying a chair for mrs cross": "lessons/28/tts/4321fe81570c.m.mp3",
"0|the girl in the red skirt, choosing her lunch": "lessons/28/tts/b8f9a83b5458.m.mp3",
"0|the boy with glasses and a blue sweater": "lessons/28/tts/cae114809c9a.m.mp3",
"0|the girl in green trousers, reading a book": "lessons/28/tts/29ce1b03f4d4.m.mp3",
"0|two people are in an art gallery. a man and a woman are looking at paintings.": "lessons/28/tts/64a54afe3161.m.mp3",
"0|the man is pointing at a painting on the wall. he is wearing a brown vest and a white t-shirt.": "lessons/28/tts/8fd50eb50f20.m.mp3",
"0|the woman is next to him. she has long red hair and she is smiling.": "lessons/28/tts/7bcaa9d26970.m.mp3",
"0|there is a white statue behind them.": "lessons/28/tts/2e102a686da7.m.mp3",
"0|a family is having dinner at home. there are four people at the table: a father, a mother and two children.": "lessons/28/tts/fa8405f99115.m.mp3",
"0|the father is between the girl and the boy. he is wearing a blue shirt.": "lessons/28/tts/13f2de8154a7.m.mp3",
"0|there is a roast chicken on the table, and there are potatoes and vegetables in the bowls.": "lessons/28/tts/04868bd7e0b2.m.mp3",
"0|they are all smiling. they look happy.": "lessons/28/tts/f4aad8e5e88c.m.mp3",
"0|three friends are sitting in a café. they are eating pizza and drinking juice.": "lessons/28/tts/f60606337217.m.mp3",
"0|the woman on the left is taking a selfie with her phone. she is wearing a denim jacket.": "lessons/28/tts/54aaf8d5ad2c.m.mp3",
"0|the woman in the middle is holding a slice of pizza.": "lessons/28/tts/98480b76dccc.m.mp3",
"0|the woman on the right is drinking juice through a straw. there are two pizzas on the table.": "lessons/28/tts/9aa95ab61384.m.mp3",
"0|i'd like a glass of freshly squeezed orange juice and a cookie, please.": "lessons/28/tts/6c3039742832.m.mp3",
"0|a large one, please.": "lessons/28/tts/3b6a1d8f7e16.m.mp3",
"0|regular, please.": "lessons/28/tts/13c5b9b5f2e5.m.mp3",
"0|to eat in, please.": "lessons/28/tts/8e8c22f00d9f.m.mp3",
"0|take away, please.": "lessons/28/tts/c54210225335.m.mp3"
});
/* TTS-CLIPS-END */
