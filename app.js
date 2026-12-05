const $ = (id) => document.getElementById(id);
let currentSlides = [];
let currentTopic = "";

const copy = {
  uz: {
    intro: "Mavzuning mazmuni, dolzarbligi va asosiy savoli bilan tanishuv.",
    context: "Mavzuni tushunish uchun zarur bo‘lgan tarixiy, ilmiy yoki amaliy kontekst.",
    core: "Asosiy tushunchalar, muhim jihatlar va ularning o‘zaro bog‘liqligi.",
    detail: "Mavzuning muhim tarkibiy qismlari va ularning xususiyatlari.",
    example: "Hayotiy misollar, dalillar va mavzuni yaxshiroq anglashga yordam beruvchi holatlar.",
    impact: "Mavzuning jamiyat, fan yoki kundalik hayotga ta’siri va ahamiyati.",
    analysis: "Asosiy fikrlarni tahlil qilish, muammolar va imkoniyatlarni ko‘rib chiqish.",
    conclusion: "Muhim xulosalar, eslab qolish kerak bo‘lgan fikrlar va yakuniy natija.",
    sources: "Foydalanilgan adabiyotlar, ishonchli manbalar va qo‘shimcha o‘qish uchun tavsiyalar."
  },
  en: {
    intro: "An introduction to the topic, its relevance, and the central question.",
    context: "Historical, scientific, or practical context needed to understand the subject.",
    core: "Key concepts, important aspects, and how they connect to one another.",
    detail: "Major components of the topic and their defining characteristics.",
    example: "Practical examples and evidence that make the subject easier to understand.",
    impact: "The topic’s significance and its impact on society, science, or daily life.",
    analysis: "A closer look at key ideas, challenges, and possible opportunities.",
    conclusion: "Main takeaways, essential points to remember, and final conclusions.",
    sources: "Further reading and a list of reliable sources to consult."
  },
  ru: {
    intro: "Знакомство с темой, её актуальностью и главным вопросом.",
    context: "Исторический, научный или практический контекст для понимания темы.",
    core: "Основные понятия, важные аспекты и их взаимосвязь.",
    detail: "Ключевые составляющие темы и их характерные особенности.",
    example: "Практические примеры и факты, помогающие лучше понять материал.",
    impact: "Значение темы и её влияние на общество, науку или повседневную жизнь.",
    analysis: "Анализ основных идей, проблем и возможных перспектив.",
    conclusion: "Главные выводы, ключевые мысли и итоговый результат.",
    sources: "Дополнительная литература и список надёжных источников."
  }
};

const topicPacks = [
  {
    keys:["amir temur","temuriy","temuriylar","tamerlane"],
    themes:[
      ["Tarixiy davr va siyosiy vaziyat","XIV asrda Movarounnahrdagi siyosiy tarqoqlik va hokimiyat uchun kurashlar.","Markazlashgan davlat tuzish zarurati hamda mintaqadagi tarixiy sharoitni tushuntiring."],
      ["Amir Temurning hokimiyatga kelishi","Amir Temurning siyosiy maydonga chiqishi va davlatni birlashtirish yo‘lidagi faoliyati.","Muhim voqealarni vaqt ketma-ketligida ko‘rsating; sanalarni ishonchli manba bilan tekshiring."],
      ["Davlat boshqaruvi va qonun-qoidalar","Markaziy boshqaruv, harbiy-ma’muriy tuzilma va tartib-intizom masalalari.","Boshqaruv tizimining davlat barqarorligiga ta’sirini izohlang."],
      ["Harbiy yurishlar va strategiya","Harbiy yurishlarning siyosiy maqsadlari va mintaqaviy oqibatlari.","Xaritadan foydalanib yo‘nalishlar va oqibatlarni muhokama qiling."],
      ["Samarqand va bunyodkorlik","Samarqandning siyosiy, iqtisodiy va madaniy markaz sifatidagi rivoji.","Me’morchilik, hunarmandchilik va savdo rivojiga e’tibor qarating."],
      ["Ilm-fan, savdo va madaniy aloqalar","Turli hududlar o‘rtasidagi savdo, hunarmandchilik va madaniy almashinuv.","Ipak yo‘li va shaharlar taraqqiyoti bilan bog‘liqligini oching."],
      ["Tarixiy meros va baholash","Amir Temur davri merosining keyingi tarix va bugungi xotiradagi o‘rni.","Yutuqlar bilan birga urushlar va siyosiy oqibatlarni ham muvozanatli tahlil qiling."]
    ]
  },
  {
    keys:["sun'iy intellekt","sun’iy intellekt","artificial intelligence"," ai ","mashinaviy o‘rganish","machine learning"],
    themes:[
      ["Sun’iy intellekt nima?","Sun’iy intellekt — ma’lumotlardan foydalanib vazifalarni bajarishga mo‘ljallangan usullar va tizimlar sohasi.","AI, mashinaviy o‘rganish va generativ AI tushunchalarini farqlang."],
      ["Rivojlanish tarixi","AI g‘oyalarining shakllanishi, dastlabki ekspert tizimlari va zamonaviy neyron tarmoqlar.","Asosiy bosqichlarni vaqt chizig‘i orqali ko‘rsating."],
      ["Qanday ishlaydi?","Ma’lumot yig‘ish, modelni o‘qitish, sinash va natijani qo‘llash bosqichlari.","Algoritm, model, ma’lumotlar to‘plami va prompt tushunchalarini izohlang."],
      ["AI turlari va yo‘nalishlari","Matn, tasvir, nutq, tavsiya tizimlari va robototexnika kabi yo‘nalishlar.","Har bir yo‘nalishga kundalik hayotdan bittadan misol keltiring."],
      ["Ta’limdagi qo‘llanilishi","Shaxsiylashtirilgan mashq, tarjima, tushuntirish va o‘quv materiallarini tayyorlash imkoniyatlari.","AI yordamchi ekanini, o‘quvchi fikrlashi va tekshiruvini almashtirmasligini ta’kidlang."],
      ["Afzalliklar va imkoniyatlar","Takroriy vazifalarni tezlashtirish, katta hajmdagi ma’lumotni tahlil qilish va yangi g‘oyalarni sinash.","Vaqt tejalishi va foydalanish qulayligini aniq misollar bilan ko‘rsating."],
      ["Xavflar va mas’uliyat","Noto‘g‘ri javoblar, tarafkashlik, maxfiylik va mualliflik huquqi bilan bog‘liq masalalar.","Natijalarni tekshirish, shaxsiy ma’lumotni himoya qilish va manbalarni ko‘rsatish zarurligini yoritib bering."],
      ["Kelajak va xulosa","AI rivojlanishining ehtimoliy yo‘nalishlari va inson nazoratining ahamiyati.","Imkoniyatlarni real cheklovlar bilan birga baholang."]
    ]
  },
  {
    keys:["iqlim o‘zgarishi","global isish","climate change","global warming"],
    themes:[
      ["Iqlim va uning o‘zgarishi","Iqlim — uzoq muddatli ob-havo ko‘rsatkichlari; iqlim o‘zgarishi esa ularning uzoq davrdagi siljishidir.","Ob-havo va iqlim tushunchalarini farqlang."],
      ["Asosiy sabablar","Issiqxona gazlari, energiya ishlab chiqarish, transport, sanoat va yer foydalanishidagi o‘zgarishlar.","Inson faoliyati va tabiiy omillarni alohida ko‘rib chiqing."],
      ["Ilmiy dalillar va kuzatuvlar","Harorat, muzliklar, dengiz sathi va ekstremal hodisalar bo‘yicha kuzatuvlar.","Aniq raqam ishlatilsa, yil va manbasini ko‘rsating."],
      ["Tabiat va inson hayotiga ta’siri","Ekotizimlar, suv resurslari, qishloq xo‘jaligi va sog‘liq bilan bog‘liq oqibatlar.","Mahalliy va global ta’sirlarni taqqoslang."],
      ["Moslashuv va yechimlar","Energiya samaradorligi, qayta tiklanuvchi energiya, yashil hududlar va xavfga tayyorgarlik.","Yechimlarni qisqa va uzoq muddatli guruhlarga ajrating."],
      ["Xulosa va harakatlar","Davlat, biznes va fuqarolar darajasidagi mas’uliyat hamda hamkorlik.","Takliflarni amaliy va o‘lchab bo‘ladigan shaklda ifodalang."]
    ]
  }
];

const genericThemes = {
  uz:[
    ["Mavzuga kirish","Mavzuning ta’rifi, asosiy mazmuni va nima uchun muhimligi.","Asosiy savol: bu mavzu nimani tushuntiradi va nima sababdan o‘rganiladi?"],
    ["Kelib chiqishi va rivojlanishi","Mavzuning paydo bo‘lishiga olib kelgan sharoitlar va rivojlanish bosqichlari.","Tarixiy yoki mantiqiy ketma-ketlikni vaqt chizig‘i bilan ko‘rsating."],
    ["Asosiy tushunchalar","Mavzuni tushunish uchun zarur bo‘lgan atamalar, ta’riflar va tamoyillar.","Har bir muhim atamani sodda ta’rif va kichik misol bilan tushuntiring."],
    ["Tuzilishi va tarkibiy qismlari","Mavzuni tashkil etuvchi asosiy qismlar va ularning o‘zaro aloqasi.","Jarayon yoki tizim bo‘lsa, uni bosqichma-bosqich sxemada ko‘rsating."],
    ["Ishlash jarayoni yoki asosiy xususiyatlar","Mavzuning qanday ishlashi, namoyon bo‘lishi yoki qo‘llanilishi.","Sabab–jarayon–natija bog‘lanishini ochib bering."],
    ["Amaliy misollar va dalillar","Nazariy fikrlarni hayotiy vaziyatlar, misollar va kuzatuvlar bilan bog‘lash.","Kamida ikki xil misol orqali mavzuni aniqroq ko‘rsating."],
    ["Ahamiyati va qo‘llanilishi","Mavzuning kundalik hayot, jamiyat, fan yoki iqtisodiyotdagi o‘rni.","Kimga, qayerda va qanday foyda berishini izohlang."],
    ["Muammolar va cheklovlar","Mavzu bilan bog‘liq qiyinchiliklar, xavflar, qarama-qarshi fikrlar yoki cheklovlar.","Faqat ijobiy tomonlarni emas, muammolarni ham xolis yoritib bering."],
    ["Rivojlanish istiqbollari","Kelajakdagi imkoniyatlar, kutilayotgan o‘zgarishlar va ochiq savollar.","Taxminlarni fakt sifatida bermang; ehtimoliy ssenariy ekanini belgilang."]
  ],
  en:[
    ["Introduction","Define the topic, its central idea, and why it matters.","Frame the guiding question for the presentation."],
    ["Origins and development","Explain the conditions that led to the topic and its major stages.","Use a timeline where dates are relevant."],
    ["Key concepts","Introduce the essential terms, definitions, and principles.","Explain each term with a simple example."],
    ["Structure and components","Describe the main parts and how they relate to one another.","Use a process diagram or a system map where useful."],
    ["How it works / main features","Explain the process, mechanism, or defining characteristics.","Connect causes, process, and outcomes."],
    ["Examples and evidence","Connect the ideas to practical examples and observations.","Use more than one example to clarify the topic."],
    ["Importance and applications","Show the topic’s role in daily life, society, science, or business.","Explain who benefits and how."],
    ["Challenges and limitations","Discuss difficulties, risks, competing views, and limitations.","Keep the analysis balanced."],
    ["Future outlook","Explore possible developments and unresolved questions.","Label projections as possibilities, not established facts."]
  ],
  ru:[
    ["Введение в тему","Определение темы, её основная идея и актуальность.","Сформулируйте главный вопрос презентации."],
    ["Происхождение и развитие","Условия возникновения темы и основные этапы её развития.","При необходимости используйте хронологию."],
    ["Ключевые понятия","Важнейшие термины, определения и принципы.","Объясните каждый термин на простом примере."],
    ["Структура и компоненты","Основные части темы и связи между ними.","При необходимости добавьте схему процесса."],
    ["Как это работает / основные особенности","Механизм, процесс или характерные свойства темы.","Покажите связь причин, процесса и результата."],
    ["Практические примеры и факты","Связь теории с жизненными ситуациями и наблюдениями.","Используйте несколько разных примеров."],
    ["Значение и применение","Роль темы в жизни общества, науке, экономике или быту.","Объясните, кому и какую пользу это приносит."],
    ["Проблемы и ограничения","Трудности, риски, спорные вопросы и ограничения.","Соблюдайте объективный баланс."],
    ["Перспективы развития","Возможные изменения и вопросы, требующие дальнейшего изучения.","Не выдавайте прогнозы за доказанные факты."]
  ]
};

function buildSlides(topic, count, lang, notes) {
  const total = Math.max(6, Math.min(15, count));
  const normalized = " " + topic.toLowerCase() + " ";
  const pack = topicPacks.find(p => p.keys.some(k => normalized.includes(k)));
  const sourceThemes = pack ? pack.themes : genericThemes[lang];
  const extraThemes = {
    uz:[["Taqqoslash va muqobil qarashlar","Mavzuga turli nuqtai nazarlardan qarash va o‘xshash hodisalar bilan taqqoslash.","Taqqoslash mezonlarini aniq belgilang."],["Kichik amaliy tahlil","Bitta vaziyat yoki misolni tanlab, mavzudagi tushunchalar orqali tahlil qiling.","Misol, kuzatuv va xulosani bir-biridan ajrating."],["Muhim savollar va muhokama","Mavzu bo‘yicha ochiq savollar va auditoriya bilan muhokama qilish mumkin bo‘lgan jihatlar.","Javobi dalil talab qiladigan savollarni tanlang."]],
    en:[["Comparison and alternative views","Compare the topic with related ideas and consider different perspectives.","State the criteria used for comparison."],["A short applied analysis","Choose one case and analyze it using the concepts introduced.","Separate evidence, observation, and interpretation."],["Questions for discussion","Present open questions that invite evidence-based discussion.","Choose questions that do not have simplistic answers."]],
    ru:[["Сравнение и альтернативные взгляды","Сравните тему с близкими явлениями и рассмотрите разные точки зрения.","Чётко обозначьте критерии сравнения."],["Краткий практический анализ","Выберите один пример и проанализируйте его с помощью изученных понятий.","Разделяйте факты, наблюдения и выводы."],["Вопросы для обсуждения","Представьте открытые вопросы для содержательной дискуссии.","Выбирайте вопросы, требующие аргументов."]]
  };
  const themes = sourceThemes.concat(extraThemes[lang], pack ? genericThemes[lang] : []).filter((item,index,array)=>array.findIndex(other=>other[0]===item[0])===index).slice(0, total - 2);
  const cover = lang==="en" ? "A structured, topic-focused presentation" : lang==="ru" ? "Структурированная тематическая презентация" : "Mavzu bo‘yicha tizimli taqdimot";
  const slides = [{title:topic,body:cover,type:"cover",group:lang==="en"?"OVERVIEW":lang==="ru"?"ОБЗОР":"UMUMIY KO‘RINISH",bullets:[]}];
  themes.forEach((item,index) => {
    const bullets = [
      item[1],
      item[2],
      lang==="en" ? "Connect this section to the main topic: " + topic + "." : lang==="ru" ? "Свяжите этот раздел с главной темой: " + topic + "." : "Ushbu bo‘limni asosiy mavzu bilan bog‘lang: " + topic + "."
    ];
    slides.push({title:item[0],body:item[1],bullets,type:"content",group:lang==="en"?"THEMATIC SECTION":lang==="ru"?"ТЕМАТИЧЕСКИЙ РАЗДЕЛ":"MAVZULI BO‘LIM"});
  });
  if (notes.trim() && slides.length>1) slides[1].bullets.push((lang==="en"?"Additional requirement: ":lang==="ru"?"Дополнительное требование: ":"Qo‘shimcha talab: ")+notes.trim());
  slides.push({
    title:lang==="en"?"Conclusion and key takeaways":lang==="ru"?"Выводы и главные мысли":"Xulosa va asosiy fikrlar",
    body:lang==="en"?"Summarize the strongest findings, answer the guiding question, and leave the audience with one clear takeaway.":lang==="ru"?"Обобщите основные результаты, ответьте на главный вопрос и сформулируйте ключевой вывод.":"Eng muhim fikrlarni umumlashtiring, kirishdagi asosiy savolga javob bering va auditoriya eslab qolishi kerak bo‘lgan xulosani ayting.",
    bullets:[lang==="en"?"What was learned":lang==="ru"?"Что удалось понять":"Nimalarni bilib oldik",lang==="en"?"Why it matters":lang==="ru"?"Почему это важно":"Nima uchun bu muhim",lang==="en"?"A final thought or recommendation":lang==="ru"?"Итоговая мысль или рекомендация":"Yakuniy fikr yoki tavsiya"],
    type:"closing",group:lang==="en"?"WRAP-UP":lang==="ru"?"ИТОГ":"YAKUNIY QISM"
  });
  return slides;
}

function renderSlides() {
  $("emptyState").classList.add("hidden");
  $("result").classList.remove("hidden");
  $("previewTag").textContent = "TEMATIK REJA TAYYOR";
  $("previewTag").style.color = "#269c75";
  $("resultTopic").textContent = currentTopic;
  $("resultCount").textContent = currentSlides.length + " ta slayd";
  $("slidesList").innerHTML = "";
  currentSlides.forEach((slide,i) => {
    const row=document.createElement("div"); row.className="slide-row";
    const num=document.createElement("div"); num.className="slide-number"; num.textContent=String(i+1).padStart(2,"0");
    const info=document.createElement("div"); info.className="slide-info";
    const group=document.createElement("small"); group.className="slide-group"; group.textContent=slide.group || "";
    const title=document.createElement("strong"); title.textContent=slide.title;
    info.append(group,title);
    (slide.bullets || [slide.body]).forEach(line=>{const p=document.createElement("p");p.textContent="• "+line;info.append(p);});
    row.append(num,info); $("slidesList").append(row);
  });
}
$("generateBtn").addEventListener("click", () => {
  const topic = $("topic").value.trim();
  if (!topic) { $("topic").focus(); $("topic").style.borderColor="#e57c87"; return; }
  $("topic").style.borderColor="";
  const btn = $("generateBtn"); btn.disabled=true; btn.textContent="Reja tayyorlanmoqda…";
  setTimeout(() => {
    currentTopic=topic;
    currentSlides=buildSlides(topic,Number($("slideCount").value),$("language").value,$("notes").value);
    renderSlides(); btn.disabled=false; btn.innerHTML='<span>✦</span> Taqdimot rejasini yaratish <span class="arrow">→</span>';
  },350);
});

$("downloadBtn").addEventListener("click", async () => {
  if (!currentSlides.length || typeof PptxGenJS === "undefined") {
    alert("PowerPoint kutubxonasi yuklanmadi. Internet aloqasini tekshirib, qayta urinib ko‘ring."); return;
  }
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "SehrliMaktab";
  pptx.subject = currentTopic;
  pptx.title = currentTopic;
  pptx.company = "SehrliMaktab";
  pptx.lang = $("language").value;
  const theme = $("style").value;
  const palette = theme==="bold" ? {bg:"241C42",accent:"F5C86A",text:"FFFFFF",sub:"D8D2EE"} : theme==="academic" ? {bg:"F3F5F8",accent:"285A83",text:"172B3A",sub:"536879"} : {bg:"F7F6FF",accent:"6C5CE7",text:"24243A",sub:"686B82"};
  currentSlides.forEach((item,index) => {
    const slide = pptx.addSlide();
    slide.background = {color:palette.bg};
    slide.addShape(pptx.ShapeType.rect,{x:0,y:0,w:0.16,h:7.5,fill:{color:palette.accent},line:{color:palette.accent}});
    slide.addText("SEHRLIMAKTAB  /  TAQDIMOT",{x:0.55,y:0.35,w:6,h:0.25,fontFace:"Aptos",fontSize:9,bold:true,color:palette.accent,charSpacing:1.4,margin:0});
    if (item.type==="cover") {
      slide.addText(item.title,{x:0.8,y:1.85,w:11.2,h:1.65,fontFace:"Aptos Display",fontSize:30,bold:true,color:palette.text,fit:"shrink",margin:0.05,valign:"mid"});
      slide.addShape(pptx.ShapeType.line,{x:0.82,y:3.85,w:1.2,h:0,line:{color:palette.accent,width:3}});
      slide.addText(item.body,{x:0.85,y:4.15,w:9.8,h:0.7,fontSize:16,color:palette.sub,margin:0});
    } else {
      slide.addText(item.group || "TAQDIMOT BO‘LIMI",{x:0.82,y:0.88,w:10.8,h:0.25,fontFace:"Aptos",fontSize:9,bold:true,color:palette.accent,charSpacing:1.2,margin:0});
      slide.addText(item.title,{x:0.8,y:1.25,w:11.1,h:0.85,fontFace:"Aptos Display",fontSize:25,bold:true,color:palette.text,fit:"shrink",margin:0});
      const points=item.bullets && item.bullets.length ? item.bullets : [item.body];
      const lineGap= Math.min(1.0,3.7/points.length);
      points.forEach((point,j)=>{
        const y=2.35+j*lineGap;
        slide.addShape(pptx.ShapeType.ellipse,{x:0.95,y:y+0.12,w:0.12,h:0.12,fill:{color:palette.accent},line:{color:palette.accent}});
        slide.addText(point,{x:1.25,y:y,w:10.0,h:Math.max(0.55,lineGap-0.08),fontFace:"Aptos",fontSize:Math.min(17,13+Math.floor(3/points.length)),color:palette.sub,fit:"shrink",valign:"mid",margin:0.03,breakLine:false});
      });
      slide.addShape(pptx.ShapeType.line,{x:0.85,y:6.35,w:10.8,h:0,line:{color:theme==="bold"?"4B416D":"E7E5F2",width:1}});
    }
    slide.addText(String(index+1).padStart(2,"0"),{x:11.65,y:6.95,w:0.8,h:0.25,fontSize:10,color:palette.sub,align:"right",margin:0});
  });
  const safeName = currentTopic.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,"-").replace(/^-|-$/g,"").slice(0,45) || "taqdimot";
  await pptx.writeFile({fileName:safeName+".pptx"});
});

$("resetBtn").addEventListener("click", () => {
  $("topic").value=""; $("notes").value=""; currentSlides=[]; currentTopic="";
  $("result").classList.add("hidden"); $("emptyState").classList.remove("hidden");
  $("previewTag").textContent="KUTILMOQDA"; $("previewTag").style.color="";
  $("topic").focus();
});
$("examplesNav").addEventListener("click", () => {
  $("topic").value="Sun’iy intellektning ta’limdagi o‘rni";
  $("notes").value="Afzalliklar, xavflar va real misollarni muvozanatli yoritish.";
  $("topic").focus();
});
