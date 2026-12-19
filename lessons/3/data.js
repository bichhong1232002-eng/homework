/* ====== DỮ LIỆU BÀI 3 · PRONUNCIATION RULES ======
   Slide: ending sounds, word stress, sentence stress, intonation, linking sounds, elision.
   Bài tập cô gửi (Homework Lesson 3): ghi âm đọc cụm nối âm, từ nhấn âm đầu / âm sau, câu hỏi Yes/No (lên giọng), câu hỏi Wh- (xuống giọng), hỏi - đáp.
   Cô đã bỏ: Translation, Complete the Conversation, Real-life, Advanced. Phần Speaking nằm ở số 6. */
(function(){

/* Riêng bài 3: nút nhỏ gọn, ảnh flashcard vừa khung, đoạn đọc nổi bật */
(function(){
  const onThisLesson = window.STANDALONE || (/lesson\.html$/i.test(location.pathname) && /[?&]id=3(&|$)/.test(location.search));
  if (!onThisLesson || document.getElementById("theme-3")) return;
  const st = document.createElement("style"); st.id = "theme-3";
  st.textContent = "p,.qwords{white-space:pre-line}.face img{object-fit:contain;background:#fff;padding:6px;box-sizing:border-box}" +
    ".btn-main,.btn-soft,.btn-pink,.rec,.spk{min-height:30px;padding:3px 11px;font-size:13.5px;border-radius:10px;border-width:1.5px}.spk,.card .spk{min-height:26px;min-width:26px;padding:1px 6px;font-size:12px}";
              (document.head || document.documentElement).appendChild(st);
})();

const VOCAB = [
 {w:"Table",ipa:"/ˈteɪ.bl/",vi:"cái bàn",ex:"The keys are on the table.",img:"Table"},
 {w:"Doctor",ipa:"/ˈdɒk.tər/",vi:"bác sĩ",ex:"My sister is a doctor.",img:"Doctor"},
 {w:"Window",ipa:"/ˈwɪn.dəʊ/",vi:"cửa sổ",ex:"Please open the window.",img:"Window"},
 {w:"Teacher",ipa:"/ˈtiː.tʃər/",vi:"giáo viên",ex:"My teacher is very kind.",img:"Teacher"},
 {w:"Mother",ipa:"/ˈmʌð.ər/",vi:"mẹ",ex:"My mother cooks every day.",img:"Mother"},
 {w:"Father",ipa:"/ˈfɑː.ðər/",vi:"bố, cha",ex:"My father works in a bank.",img:"Father"},
 {w:"Happy",ipa:"/ˈhæp.i/",vi:"vui, hạnh phúc",ex:"I'm happy to see you.",img:"Happy"},
 {w:"Clever",ipa:"/ˈklev.ər/",vi:"thông minh",ex:"Your son is very clever.",img:"Clever"},
 {w:"Tiger",ipa:"/ˈtaɪ.gər/",vi:"con hổ",ex:"A tiger is a big cat.",img:"Tiger"},
 {w:"Pretty",ipa:"/ˈprɪt.i/",vi:"xinh, đẹp",ex:"That's a pretty dress.",img:"Pretty"},
 {w:"Hotel",ipa:"/həʊˈtel/",vi:"khách sạn",ex:"We stay in a small hotel.",img:"Hotel"},
 {w:"Guitar",ipa:"/gɪˈtɑː/",vi:"đàn ghi-ta",ex:"He plays the guitar well.",img:"Guitar"},
 {w:"Relax",ipa:"/rɪˈlæks/",vi:"thư giãn",ex:"I relax at home on Sunday.",img:"Relax"},
 {w:"Begin",ipa:"/bɪˈgɪn/",vi:"bắt đầu",ex:"The class begins at seven.",img:"Begin"},
 {w:"Alone",ipa:"/əˈləʊn/",vi:"một mình",ex:"I don't like eating alone.",img:"Alone"},
 {w:"Enjoy",ipa:"/ɪnˈdʒɔɪ/",vi:"thích, tận hưởng",ex:"I enjoy learning English.",img:"Enjoy"},
 {w:"Decide",ipa:"/dɪˈsaɪd/",vi:"quyết định",ex:"I can't decide. Both look nice.",img:"Decide"},
 {w:"Arrive",ipa:"/əˈraɪv/",vi:"đến nơi",ex:"What time do you arrive?",img:"Arrive"},
 {w:"Forget",ipa:"/fəˈget/",vi:"quên",ex:"Don't forget your keys!",img:"Forget"},
 {w:"Surprise",ipa:"/səˈpraɪz/",vi:"bất ngờ, điều bất ngờ",ex:"What a nice surprise!",img:"Surprise"}
];

const LECTURE = [
 {type:"vocab",c:"pink",title:"Word stress · Stress on the 1st syllable",words:["Table","Doctor","Window","Teacher","Mother","Father","Happy","Clever","Tiger","Pretty"]},
 {type:"vocab",c:"sky",title:"Word stress · Stress on the 2nd syllable",words:["Hotel","Guitar","Relax","Begin","Alone","Enjoy","Decide","Arrive","Forget","Surprise"]},
 {type:"grammar",c:"mint",title:"1. Ending sounds · Âm cuối",items:[
   {rule:"Khi từ kết thúc bằng một PHỤ ÂM, phải đọc rõ âm cuối đó.",ex:["fine /faɪn/ = khỏe, ổn","five /faɪv/ = số 5","file /faɪl/ = tài liệu"],note:"Âm cuối giúp phân biệt các từ có âm gần giống nhau. Nếu nuốt âm cuối, người nghe sẽ hiểu nhầm."},
   {rule:"Luyện đọc rõ âm cuối:",ex:["cat /kæt/","doctor /ˈdɒk.tər/","finish /ˈfɪn.ɪʃ/","open /ˈəʊ.pən/","important /ɪmˈpɔː.tənt/"]}
 ]},
 {type:"grammar",c:"lav",title:"2. Word stress · Trọng âm của từ",items:[
   {rule:"Trọng âm là âm tiết được đọc to, cao và rõ hơn các âm tiết khác trong từ.",ex:["Table /ˈteɪ.bl/","About /əˈbaʊt/"],note:"Trong từ điển, dấu ˈ đứng ngay trước âm tiết được nhấn. Âm không nhấn thường đọc nhẹ và lướt."},
   {rule:"Nhấn âm đầu:",ex:["TAble","DOCtor","WINdow","TEAcher","MOther","FAther","HAPpy","CLEver","TIger","PREtty"]},
   {rule:"Nhấn âm sau:",ex:["hoTEL","guiTAR","reLAX","beGIN","aLONE","enJOY","deCIDE","arRIVE","forGET","surPRISE"]}
 ]},
 {type:"grammar",c:"peach",title:"3. Sentence stress · Trọng âm của câu",items:[
   {rule:"Từ mang nghĩa chính trong câu được nhấn mạnh: danh từ, động từ, tính từ, trạng từ.",ex:["I BUY this CHICKEN for my SON.","I WANT to BUY a NEW PHONE.","She DOESN'T LIKE COFFEE.","We are GOING to the CINEMA tonight.","He COMPLETED his HOMEWORK already.","They are LOOKING for a NEW JOB."],note:"Danh từ: job, coffee · Động từ: want, need · Tính từ: big, important · Trạng từ: now, today."}
 ]},
 {type:"table",c:"sky",title:"4. Intonation · Ngữ điệu",table:{head:["Loại câu","Giọng","Ví dụ"],rows:[
   ["Câu trần thuật","↘ xuống giọng","I work here."],
   ["Câu hỏi Yes/No","↗ lên giọng","Do you work here?"],
   ["Câu hỏi Wh- / How","↘ xuống giọng","Where do you work?"],
   ["Câu cảm thán","↗ lên giọng","Really?! · What a nice man!"]
 ]},note:"Ngữ điệu giúp người nghe hiểu cảm xúc và ý nghĩa của bạn."},
 {type:"table",c:"lemon",title:"5. Linking sounds · Nối âm",table:{head:["Kiểu nối","Ví dụ","Nghe như"],rows:[
   ["Phụ âm + nguyên âm","Turn off · Check it out","/tɜːn‿ɒf/ · /tʃek‿ɪt‿aʊt/"],
   ["/t/ + /j/ → /tʃ/","Don't you","/dəʊntʃu/"],
   ["/d/ + /j/ → /dʒ/","Did you","/dɪdʒu/"],
   ["Hai phụ âm giống nhau → một âm dài","Big girl · Black cat","/bɪgːɜːl/ · /blækːæt/"]
 ]},note:"Nối âm làm câu nói tự nhiên, trôi chảy hơn."},
 {type:"table",c:"pink",title:"6. Elision · Nuốt âm",table:{head:["Kiểu nuốt âm","Ví dụ","Nghe như"],rows:[
   ["/t/ hoặc /d/ giữa 2 phụ âm → bỏ /t/, /d/","last night","/lɑːs naɪt/"],
   ["Bỏ nguyên âm yếu /ə/ ở giữa","interesting · every","/ˈɪntrəstɪŋ/ · /ˈevri/"],
   ["Phụ âm + /h/ → bỏ /h/","tell him · like her","/tel ɪm/ · /laɪk ər/"],
   ["/t/ giữa 2 nguyên âm → /d/ nhẹ (giọng Mỹ)","water · better","/ˈwɔːdər/ · /ˈbedər/"]
 ]},note:"Đây là cách người bản xứ nói nhanh. Hiểu để nghe tốt hơn, chưa cần bắt chước ngay."}
];

const PARTS = [
 {id:"p1",c:"pink",n:"1",t:"Vocabulary",tvi:"Từ vựng: trọng âm của từ",tag:"Cơ bản",short:"Vocabulary",blocks:[
  {sub:"1A · Flashcards",flash:true},
  {sub:"1B · Look and choose",noPrompt:true,items:[
    {t:"mcq",id:"1b1",img:"Table",q:"",o:["Table","Teacher","Tiger","Tomato"],a:0,e:"/ˈteɪ.bl/ = table (cái bàn), nhấn âm đầu."},
    {t:"mcq",id:"1b2",img:"Teacher",q:"",o:["Teacher","Table","Father","Pretty"],a:0,e:"/ˈtiː.tʃər/ = teacher (giáo viên)."},
    {t:"mcq",id:"1b3",img:"Mother",q:"",o:["Father","Mother","Happy","Clever"],a:1,e:"/ˈmʌð.ər/ = mother (mẹ). Father là /ˈfɑː.ðər/."},
    {t:"mcq",id:"1b4",img:"Father",q:"",o:["Mother","Teacher","Father","Doctor"],a:2,e:"/ˈfɑː.ðər/ = father (bố)."},
    {t:"mcq",id:"1b5",img:"Happy",q:"",o:["Pretty","Happy","Clever","Hotel"],a:1,e:"/ˈhæp.i/ = happy (vui)."},
    {t:"mcq",id:"1b6",img:"Clever",q:"",o:["Clever","Pretty","Window","Tiger"],a:0,e:"/ˈklev.ər/ = clever (thông minh)."},
    {t:"mcq",id:"1b7",img:"Tiger",q:"",o:["Teacher","Table","Tiger","Window"],a:2,e:"/ˈtaɪ.gər/ = tiger (con hổ)."},
    {t:"mcq",id:"1b8",img:"Pretty",q:"",o:["Happy","Pretty","Clever","Mother"],a:1,e:"/ˈprɪt.i/ = pretty (xinh)."}
  ]},
  {sub:"1E · Listen and write",noPrompt:true,items:[
    {t:"type",id:"1e1",say:"relax",q:"",ans:["relax"],e:"Relax = thư giãn. Nhấn âm sau: reLAX."},
    {t:"type",id:"1e2",say:"guitar",q:"",ans:["guitar"],e:"Guitar = đàn ghi-ta. Nhấn âm sau: guiTAR."},
    {t:"type",id:"1e3",say:"window",q:"",ans:["window"],e:"Window = cửa sổ. Nhấn âm đầu: WINdow."},
    {t:"type",id:"1e4",say:"teacher",q:"",ans:["teacher"],e:"Teacher = giáo viên. Nhấn âm đầu: TEAcher."},
    {t:"type",id:"1e5",say:"hotel",q:"",ans:["hotel"],e:"Hotel = khách sạn. Nhấn âm sau: hoTEL."},
    {t:"type",id:"1e6",say:"begin",q:"",ans:["begin"],e:"Begin = bắt đầu. Nhấn âm sau: beGIN."}
  ]}
 ]},
 {id:"p2",c:"lav",n:"2",t:"Pronunciation Rules",tvi:"Quy tắc phát âm: trọng âm, ngữ điệu, nối âm",tag:"Cơ bản",short:"Rules",blocks:[
  {sub:"Nhớ nhanh: Âm cuối",d:[
    {en:"Đọc rõ phụ âm cuối của từ",vi:"fine /faɪn/, five /faɪv/, file /faɪl/ là ba từ khác nhau.",ex:"I'm fine. · I have five classes."}
  ]},
  {sub:"Nhớ nhanh: Trọng âm",d:[
    {en:"Trọng âm của từ: một âm tiết đọc to, rõ hơn",vi:"Dấu ˈ nằm ngay trước âm tiết được nhấn.",ex:"TAble /ˈteɪ.bl/ · aBOUT /əˈbaʊt/"},
    {en:"Trọng âm của câu: nhấn các từ chính",vi:"Từ chính là danh từ, động từ, tính từ, trạng từ. Các từ a, the, to đọc nhẹ.",ex:"I WANT to BUY a NEW PHONE."}
  ]},
  {sub:"Nhớ nhanh: Ngữ điệu",d:[
    {en:"Câu trần thuật và câu hỏi Wh-: xuống giọng ↘",vi:"Cuối câu, giọng đi xuống.",ex:"I work here. ↘  Where do you work? ↘"},
    {en:"Câu hỏi Yes/No và câu cảm thán: lên giọng ↗",vi:"Cuối câu, giọng đi lên.",ex:"Do you work here? ↗  Really?! ↗"}
  ]},
  {sub:"Nhớ nhanh: Nối âm và nuốt âm",d:[
    {en:"Nối âm: phụ âm cuối nối với nguyên âm của từ sau",vi:"Đọc liền hai từ thành một.",ex:"turn off → “tur-noff” · check it out → “che-ki-taut”"},
    {en:"Nuốt âm: khi nói nhanh, một số âm yếu bị bỏ",vi:"Bạn nghe được là đủ, chưa cần bắt chước ngay.",ex:"last night → “las night” · tell him → “tell im”"}
  ]},
  {sub:"2A · Practice",noPrompt:true,items:[
    {t:"mcq",id:"2e",q:"“Do you work here?” Your voice goes…",o:["up ↗","down ↘"],a:0,compact:true,e:"Câu hỏi Yes/No: lên giọng."},
    {t:"mcq",id:"2f",q:"“Where do you work?” Your voice goes…",o:["up ↗","down ↘"],a:1,compact:true,e:"Câu hỏi Wh-: xuống giọng."},
    {t:"mcq",id:"2g",q:"“I work here.” Your voice goes…",o:["up ↗","down ↘"],a:1,compact:true,e:"Câu trần thuật: xuống giọng."},
    {t:"mcq",id:"2h",q:"“Really?!” (you are surprised) Your voice goes…",o:["up ↗","down ↘"],a:0,compact:true,e:"Câu cảm thán, ngạc nhiên: lên giọng."},
    {t:"mcq",id:"2i",q:"“Turn off the light” sounds like…",o:["“tur-noff”","“turn … off” with a pause","“turf”"],a:0,e:"Nối âm: phụ âm n nối với nguyên âm o: tur-noff."},
    {t:"mcq",id:"2j",q:"In fast speech, “Did you” sounds like…",o:["“did-yoo” (two clear words)","“di-joo”","“dick-you”"],a:1,e:"/d/ + /j/ = /dʒ/: Did you → /dɪdʒu/."},
    {t:"mcq",id:"2k",q:"In fast speech, “last night” sounds like…",o:["“las night” (the t disappears)","“lastnight” with a very strong t","“lat night”"],a:0,e:"/t/ giữa hai phụ âm thường bị nuốt: last night → /lɑːs naɪt/."},
    {t:"mcq",id:"2l",q:"Which word ends with the sound /v/?",o:["fine","five","file"],a:1,e:"five /faɪv/. fine kết thúc bằng /n/, file kết thúc bằng /l/."}
  ]},
 ]},
 {id:"p3",c:"sky",n:"3",t:"Listening",tvi:"Nghe âm cuối",tag:"Nghe",short:"Listening",blocks:[
  {sub:"3A · Ending sounds",noPrompt:true,items:[
    {t:"mcq",id:"3h1",say:"five",q:"",o:["fine","five","file"],a:1,e:"five /faɪv/ kết thúc bằng /v/."},
    {t:"mcq",id:"3h2",say:"file",q:"",o:["fine","five","file"],a:2,e:"file /faɪl/ kết thúc bằng /l/."},
    {t:"mcq",id:"3h3",say:"cap",q:"",o:["cat","cap","can"],a:1,e:"cap /kæp/ kết thúc bằng /p/."},
    {t:"mcq",id:"3h4",say:"back",q:"",o:["bag","back","bad"],a:1,e:"back /bæk/ kết thúc bằng /k/."},
    {t:"mcq",id:"3h5",say:"rice",q:"",o:["right","ride","rice"],a:2,e:"rice /raɪs/ kết thúc bằng /s/."},
    {t:"mcq",id:"3h6",say:"bus",q:"",o:["bus","bug","but"],a:0,e:"bus /bʌs/ kết thúc bằng /s/."}
  ]}
 ]},
 {id:"p4",c:"sky",n:"4",t:"Speaking",tvi:"Phản xạ giao tiếp: đọc to và ghi âm",tag:"Nói",short:"Speaking",blocks:[
  {sub:"4A · Ghi âm đọc bài tập",d:"Đọc to các bài tập sau và ghi âm giọng của bạn.",items:[
    {t:"speak",id:"6a",q:"Đọc nối âm:\npick it - take it - put it - turn on - turn off - come in - sit down - stand up - look at - call him - get up - wake up - go out - help me - ask her - tell him - find out - open it - close it - read it",say:"Pick it. Take it. Put it. Turn on. Turn off. Come in. Sit down. Stand up. Look at. Call him. Get up. Wake up. Go out. Help me. Ask her. Tell him. Find out. Open it. Close it. Read it.",model:["Pi-kit - Ta-kit - Pu-tit - Tur-non - Tur-noff","Co-min - Si-tdown - Stan-dup - Loo-kat - Call-im"]},
    {t:"speak",id:"6b",q:"Đọc to và nhấn âm đầu:\nTAble - DOCtor - WINdow - TEAcher - MOther - FAther - HAPpy - CLEver - TIger - PREtty",model:["TAble, DOCtor, WINdow, TEAcher, MOther.","FAther, HAPpy, CLEver, TIger, PREtty."]},
    {t:"speak",id:"6c",q:"Đọc to và nhấn âm sau:\nhoTEL - guiTAR - reLAX - beGIN - aLONE - enJOY - deCIDE - arRIVE - forGET - surPRISE",model:["hoTEL, guiTAR, reLAX, beGIN, aLONE.","enJOY, deCIDE, arRIVE, forGET, surPRISE."]},
    {t:"speak",id:"6d",q:"Câu hỏi Yes/No, lên giọng ở cuối câu ↗:\nAre you OK? - Is she home? - Do you like pizza? - Can he swim? - Are they ready? - Do you study English? - Is it your bag? - Can we go now?",model:["Are you OK? ↗ Is she home? ↗ Do you like pizza? ↗ Can he swim? ↗","Are they ready? ↗ Do you study English? ↗ Is it your bag? ↗ Can we go now? ↗"]},
    {t:"speak",id:"6e",q:"Câu hỏi Wh-, xuống giọng ở cuối câu ↘:\nWhat's your name? - Where do you live? - How old are you? - What time is it? - Why are you sad? - Who is she? - When do you study? - How do you go to school?",model:["What's your name? ↘ Where do you live? ↘ How old are you? ↘ What time is it? ↘","Why are you sad? ↘ Who is she? ↘ When do you study? ↘ How do you go to school? ↘"]},
    {t:"speak",id:"6f",q:"Trả lời về bản thân bạn:\nWhat's your name? - What's your address? - What's your phone number? - What do you do? - Where do you work?",model:["My name is Lan. I'm a doctor. I work at a hospital.","I live at 25 Tran Hung Dao Street. My phone number is 0988 456 123."]}
  ]},
  {sub:"4B · Nối âm",d:"Nối các từ lại và đọc như một từ.",items:[
    {t:"speak",id:"6g",q:"Phụ âm cuối nối với nguyên âm của từ sau (tur-noff - che-ki-taut):\nTurn off - Check it out",say:"Turn off. Check it out.",model:["Tur-noff - Turn off the light.","Che-ki-taut - Check it out."]},
    {t:"speak",id:"6h",q:"Âm t + you nghe như “ch” (don-chu - can-chu):\nDon't you - Can't you",say:"Don't you. Can't you.",model:["Don-chu - Don't you like it?","Can-chu - Can't you come?"]},
    {t:"speak",id:"6i",q:"Âm d + you nghe như “j” (di-ju - wou-ju):\nDid you - Would you",say:"Did you. Would you.",model:["Di-ju - Did you eat?","Wou-ju - Would you help me?"]},
    {t:"speak",id:"6j",q:"Hai phụ âm giống nhau nối thành một âm dài, chỉ đọc một lần (bi-girl - bla-cat):\nBig girl - Black cat",say:"Big girl. Black cat.",model:["Big girl - A big girl.","Black cat - A black cat."]}
  ]},
  {sub:"4C · Nuốt âm",d:"Đọc nhanh như người bản xứ.",items:[
    {t:"speak",id:"6k",q:"Âm t hoặc d ở giữa hai phụ âm bị nuốt (las night - nex day):\nLast night - Next day",say:"Last night. Next day.",model:["Las night - I slept well last night.","Nex day - See you the next day."]},
    {t:"speak",id:"6l",q:"Nguyên âm yếu ở giữa từ bị nuốt (in-tres-ting - ev-ri):\nInteresting - Every",say:"Interesting. Every.",model:["In-tres-ting - It's an interesting book.","Ev-ri - Every day."]},
    {t:"speak",id:"6m",q:"Âm h sau phụ âm bị bỏ (tel-im - lai-ker):\nTell him - Like her",say:"Tell him. Like her.",model:["Tel-im - Tell him the news.","Lai-ker - I like her."]},
    {t:"speak",id:"6n",q:"Âm t giữa hai nguyên âm nghe như d nhẹ, giọng Mỹ (wo-der - be-der):\nWater - Better",say:"Water. Better.",model:["Wo-der - A glass of water.","Be-der - It's better now."]}
  ]}
 ]}
];

window.LESSON_DATA = window.LESSON_DATA || {};
window.LESSON_DATA["3"] = { id:"3", title:"Lesson 3: Pronunciation Rules", vocab:VOCAB, lecture:LECTURE, parts:PARTS };
})();
/* TTS-CLIPS-START */
window.TTS_CLIPS = Object.assign(window.TTS_CLIPS || {}, {
"0|table": "lessons/3/tts/f47b0bb79257.m.mp3",
"0|the keys are on the table.": "lessons/3/tts/a00fc1833bfa.m.mp3",
"0|doctor": "lessons/3/tts/0ab29972914f.m.mp3",
"0|my sister is a doctor.": "lessons/3/tts/1b734727f77b.m.mp3",
"0|window": "lessons/3/tts/a8c986d687b0.m.mp3",
"0|please open the window.": "lessons/3/tts/940da4225143.m.mp3",
"0|teacher": "lessons/3/tts/9597be611b49.m.mp3",
"0|my teacher is very kind.": "lessons/3/tts/3ce07c375097.m.mp3",
"0|mother": "lessons/3/tts/01e5ac37cf8b.m.mp3",
"0|my mother cooks every day.": "lessons/3/tts/5362fe765c31.m.mp3",
"0|father": "lessons/3/tts/b0d590988aa8.m.mp3",
"0|my father works in a bank.": "lessons/3/tts/7d21440c5edf.m.mp3",
"0|happy": "lessons/3/tts/96da385b76b1.m.mp3",
"0|i'm happy to see you.": "lessons/3/tts/0387b7dc020b.m.mp3",
"0|clever": "lessons/3/tts/01bbc4cec729.m.mp3",
"0|your son is very clever.": "lessons/3/tts/885fe2429463.m.mp3",
"0|tiger": "lessons/3/tts/7a5f74a016a3.m.mp3",
"0|a tiger is a big cat.": "lessons/3/tts/1c7a094fb754.m.mp3",
"0|pretty": "lessons/3/tts/63c16b9f1f94.m.mp3",
"0|that's a pretty dress.": "lessons/3/tts/672b3d97e2d5.m.mp3",
"0|hotel": "lessons/3/tts/b454dfdeaceb.m.mp3",
"0|we stay in a small hotel.": "lessons/3/tts/79ab118bcab0.m.mp3",
"0|guitar": "lessons/3/tts/cfabba16cb22.m.mp3",
"0|he plays the guitar well.": "lessons/3/tts/ace7574572ea.m.mp3",
"0|relax": "lessons/3/tts/6dbb21aaffdc.m.mp3",
"0|i relax at home on sunday.": "lessons/3/tts/f4fa032008da.m.mp3",
"0|begin": "lessons/3/tts/98ff27f2988b.m.mp3",
"0|the class begins at seven.": "lessons/3/tts/da282cbeaa1d.m.mp3",
"0|alone": "lessons/3/tts/afed5179e663.m.mp3",
"0|i don't like eating alone.": "lessons/3/tts/50bbf7675ccf.m.mp3",
"0|enjoy": "lessons/3/tts/1d2bb6420cce.m.mp3",
"0|i enjoy learning english.": "lessons/3/tts/83805975b303.m.mp3",
"0|decide": "lessons/3/tts/38ed8651b4d8.m.mp3",
"0|i can't decide. both look nice.": "lessons/3/tts/65767d1bde47.m.mp3",
"0|arrive": "lessons/3/tts/1f0bde9ac80b.m.mp3",
"0|what time do you arrive?": "lessons/3/tts/26ba2b896f82.m.mp3",
"0|forget": "lessons/3/tts/9bc8c3df3ce6.m.mp3",
"0|don't forget your keys!": "lessons/3/tts/a18eb5c71eff.m.mp3",
"0|surprise": "lessons/3/tts/d90f0a9315ed.m.mp3",
"0|what a nice surprise!": "lessons/3/tts/87031ffb843f.m.mp3",
"0|fine /faɪn/ = khỏe, ổn": "lessons/3/tts/a506446d1fa4.m.mp3",
"0|five /faɪv/ = số 5": "lessons/3/tts/4f0e57c6bac1.m.mp3",
"0|file /faɪl/ = tài liệu": "lessons/3/tts/0d290666c52e.m.mp3",
"0|cat /kæt/": "lessons/3/tts/74e818f12646.m.mp3",
"0|doctor /ˈdɒk.tər/": "lessons/3/tts/db8a4d9370a6.m.mp3",
"0|finish /ˈfɪn.ɪʃ/": "lessons/3/tts/4df16b06ba5e.m.mp3",
"0|open /ˈəʊ.pən/": "lessons/3/tts/f2b7a84d4ab7.m.mp3",
"0|important /ɪmˈpɔː.tənt/": "lessons/3/tts/77f124157c4c.m.mp3",
"0|table /ˈteɪ.bl/": "lessons/3/tts/82ff8cff1f72.m.mp3",
"0|about /əˈbaʊt/": "lessons/3/tts/85a5b8b51240.m.mp3",
"0|i buy this chicken for my son.": "lessons/3/tts/74a4505ec143.m.mp3",
"0|i want to buy a new phone.": "lessons/3/tts/1de27035ad1f.m.mp3",
"0|she doesn't like coffee.": "lessons/3/tts/07543c2ec727.m.mp3",
"0|we are going to the cinema tonight.": "lessons/3/tts/83206530f34f.m.mp3",
"0|he completed his homework already.": "lessons/3/tts/7c9da2a5015d.m.mp3",
"0|they are looking for a new job.": "lessons/3/tts/00e23a5432d1.m.mp3",
"0|i'm fine. · i have five classes.": "lessons/3/tts/de44232ebd50.m.mp3",
"0|table /ˈteɪ.bl/ · about /əˈbaʊt/": "lessons/3/tts/2493736bf87a.m.mp3",
"0|i work here. ↘ where do you work? ↘": "lessons/3/tts/c50951e6a3d5.m.mp3",
"0|do you work here? ↗ really?! ↗": "lessons/3/tts/9e3c7ec13198.m.mp3",
"0|turn off → “tur-noff” · check it out → “che-ki-taut”": "lessons/3/tts/b2abd4455a6c.m.mp3",
"0|last night → “las night” · tell him → “tell im”": "lessons/3/tts/b1de7f7fa9b4.m.mp3",
"0|five": "lessons/3/tts/d8b55b47e77e.m.mp3",
"0|file": "lessons/3/tts/9181bb7776b9.m.mp3",
"0|cap": "lessons/3/tts/f3fd4361359b.m.mp3",
"0|back": "lessons/3/tts/ab1769f785ba.m.mp3",
"0|rice": "lessons/3/tts/4895eac001ab.m.mp3",
"0|bus": "lessons/3/tts/fe904b784bb7.m.mp3",
"0|pick it. take it. put it. turn on. turn off. come in. sit down. stand up. look at. call him. get up. wake up. go out. help me. ask her. tell him. find out. open it. close it. read it.": "lessons/3/tts/dd2fcf96087e.m.mp3",
"0|pi-kit - ta-kit - pu-tit - tur-non - tur-noff": "lessons/3/tts/91daeff8bac0.m.mp3",
"0|co-min - si-tdown - stan-dup - loo-kat - call-im": "lessons/3/tts/9a67b3969400.m.mp3",
"0|table, doctor, window, teacher, mother.": "lessons/3/tts/8b96addee9be.m.mp3",
"0|father, happy, clever, tiger, pretty.": "lessons/3/tts/17c25ae3dc91.m.mp3",
"0|hotel, guitar, relax, begin, alone.": "lessons/3/tts/1c7910b3c7ac.m.mp3",
"0|enjoy, decide, arrive, forget, surprise.": "lessons/3/tts/3b2d7321d0c2.m.mp3",
"0|are you ok? ↗ is she home? ↗ do you like pizza? ↗ can he swim? ↗": "lessons/3/tts/021065c3bc74.m.mp3",
"0|are they ready? ↗ do you study english? ↗ is it your bag? ↗ can we go now? ↗": "lessons/3/tts/c025cb2d7d50.m.mp3",
"0|what's your name? ↘ where do you live? ↘ how old are you? ↘ what time is it? ↘": "lessons/3/tts/b478d99eef8c.m.mp3",
"0|why are you sad? ↘ who is she? ↘ when do you study? ↘ how do you go to school? ↘": "lessons/3/tts/6859ea18241f.m.mp3",
"0|my name is lan. i'm a doctor. i work at a hospital.": "lessons/3/tts/b0353db395ff.m.mp3",
"0|i live at 25 tran hung dao street. my phone number is 0988 456 123.": "lessons/3/tts/af8bc8316264.m.mp3",
"0|turn off. check it out.": "lessons/3/tts/027032215750.m.mp3",
"0|tur-noff - turn off the light.": "lessons/3/tts/162dcd6c525e.m.mp3",
"0|che-ki-taut - check it out.": "lessons/3/tts/cb0a02d5236b.m.mp3",
"0|don't you. can't you.": "lessons/3/tts/56034524b8aa.m.mp3",
"0|don-chu - don't you like it?": "lessons/3/tts/ce3256b0c60a.m.mp3",
"0|can-chu - can't you come?": "lessons/3/tts/b6324ddd2f09.m.mp3",
"0|did you. would you.": "lessons/3/tts/933f51308c6f.m.mp3",
"0|di-ju - did you eat?": "lessons/3/tts/da1b7562825d.m.mp3",
"0|wou-ju - would you help me?": "lessons/3/tts/45514e05fe31.m.mp3",
"0|big girl. black cat.": "lessons/3/tts/cfa8b5ca53e2.m.mp3",
"0|big girl - a big girl.": "lessons/3/tts/e3ae6832a2c9.m.mp3",
"0|black cat - a black cat.": "lessons/3/tts/1bbe7a0e1070.m.mp3",
"0|last night. next day.": "lessons/3/tts/8b06f0f25bd9.m.mp3",
"0|las night - i slept well last night.": "lessons/3/tts/a78c2f7faeff.m.mp3",
"0|nex day - see you the next day.": "lessons/3/tts/6df8047f1ea5.m.mp3",
"0|interesting. every.": "lessons/3/tts/989c99325670.m.mp3",
"0|in-tres-ting - it's an interesting book.": "lessons/3/tts/ea1fbbf19839.m.mp3",
"0|ev-ri - every day.": "lessons/3/tts/14e70850cef9.m.mp3",
"0|tell him. like her.": "lessons/3/tts/4766093f1b26.m.mp3",
"0|tel-im - tell him the news.": "lessons/3/tts/0d5cb9af28b1.m.mp3",
"0|lai-ker - i like her.": "lessons/3/tts/017714b137d7.m.mp3",
"0|water. better.": "lessons/3/tts/85a799ca7883.m.mp3",
"0|wo-der - a glass of water.": "lessons/3/tts/1d6c1a7b28ef.m.mp3",
"0|be-der - it's better now.": "lessons/3/tts/1699fe7a18a5.m.mp3"
});
/* TTS-CLIPS-END */
