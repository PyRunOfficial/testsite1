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

function buildSlides(topic, count, lang, notes) {
  const t = copy[lang];
  const sectionNames = {
    uz: ["Mavzuga kirish", "Tarixiy shakllanishi", "Asosiy tushunchalar", "Tarkibi va tuzilishi", "Rivojlanish bosqichlari", "Amaliy misollar", "Afzalliklari", "Muammolar va cheklovlar", "Bugungi kundagi ahamiyati", "Kelajak istiqbollari", "Tahliliy qarash"],
    en: ["Introduction", "Historical background", "Key concepts", "Structure and components", "Development stages", "Practical examples", "Advantages", "Challenges and limitations", "Present-day relevance", "Future outlook", "Critical analysis"],
    ru: ["Введение в тему", "Исторические предпосылки", "Основные понятия", "Структура и компоненты", "Этапы развития", "Практические примеры", "Преимущества", "Проблемы и ограничения", "Актуальность сегодня", "Перспективы будущего", "Аналитический обзор"]
  };
  const descriptions = [t.intro, t.context, t.core, t.detail, t.analysis, t.example, t.impact, t.analysis, t.impact, t.analysis, t.core];
  const total = Math.max(6, Math.min(15, count));
  const coverText = lang === "en" ? "A focused presentation" : lang === "ru" ? "Тематическая презентация" : "Mavzuga bag‘ishlangan taqdimot";
  const slides = [{title:topic, body:coverText, type:"cover"}];
  const includeSources = total >= 8;
  const interiorCount = total - 2 - (includeSources ? 1 : 0);
  for (let i = 0; i < interiorCount; i++) {
    const index = Math.min(i, sectionNames[lang].length - 1);
    slides.push({title:sectionNames[lang][index], body:descriptions[index], type:"content"});
  }
  if (includeSources) slides.push({title:lang === "en" ? "Further reading" : lang === "ru" ? "Источники и литература" : "Manbalar va adabiyotlar", body:t.sources, type:"content"});
  slides.push({title:lang === "en" ? "Conclusion" : lang === "ru" ? "Выводы" : "Xulosa", body:t.conclusion, type:"closing"});
  if (notes.trim() && slides.length > 2) slides[1].body += " " + notes.trim();
  return slides;
}

function renderSlides() {
  $("emptyState").classList.add("hidden");
  $("result").classList.remove("hidden");
  $("previewTag").textContent = "REJA TAYYOR";
  $("previewTag").style.color = "#269c75";
  $("resultTopic").textContent = currentTopic;
  $("resultCount").textContent = currentSlides.length + " ta slayd";
  $("slidesList").innerHTML = "";
  currentSlides.forEach((slide,i) => {
    const row = document.createElement("div");
    row.className = "slide-row";
    const num = document.createElement("div"); num.className="slide-number"; num.textContent=String(i+1).padStart(2,"0");
    const info = document.createElement("div"); info.className="slide-info";
    const title = document.createElement("strong"); title.textContent=slide.title;
    const body = document.createElement("p"); body.textContent=slide.body;
    info.append(title,body); row.append(num,info); $("slidesList").append(row);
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
      slide.addText(item.title,{x:0.8,y:2.05,w:11.2,h:1.55,fontFace:"Aptos Display",fontSize:30,bold:true,color:palette.text,breakLine:false,fit:"shrink",margin:0.05,valign:"mid"});
      slide.addShape(pptx.ShapeType.line,{x:0.82,y:4.0,w:1.2,h:0,line:{color:palette.accent,width:3}});
      slide.addText(item.body,{x:0.85,y:4.25,w:9.8,h:0.55,fontSize:16,color:palette.sub,margin:0});
    } else {
      slide.addText(item.title,{x:0.8,y:1.05,w:11.1,h:0.9,fontFace:"Aptos Display",fontSize:26,bold:true,color:palette.text,fit:"shrink",margin:0});
      slide.addShape(pptx.ShapeType.roundRect,{x:0.85,y:2.25,w:10.9,h:2.45,rectRadius:0.12,fill:{color:theme==="bold"?"342B56":theme==="academic"?"FFFFFF":"FFFFFF"},line:{color:theme==="bold"?"4B416D":"E7E5F2",width:1},radius:0.12});
      slide.addShape(pptx.ShapeType.rect,{x:0.85,y:2.25,w:0.09,h:2.45,fill:{color:palette.accent},line:{color:palette.accent}});
      slide.addText(item.body,{x:1.25,y:2.8,w:10.0,h:1.45,fontFace:"Aptos",fontSize:19,color:palette.sub,breakLine:false,fit:"shrink",valign:"mid",margin:0.04});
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
