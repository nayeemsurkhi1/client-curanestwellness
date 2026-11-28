const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menuButton.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');button.classList.add('active');const category=button.dataset.filter;document.querySelectorAll('.service-card').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category})}));
const track=document.getElementById('testimonialTrack');const cards=[...track.children];const dots=document.getElementById('sliderDots');let slide=0;cards.forEach((_,i)=>{const dot=document.createElement('button');dot.setAttribute('aria-label',`Show testimonial ${i+1}`);dot.addEventListener('click',()=>go(i));dots.append(dot)});function go(i){slide=(i+cards.length)%cards.length;const card=cards[slide];track.scrollTo({left:card.offsetLeft-track.offsetLeft,behavior:'smooth'});[...dots.children].forEach((d,n)=>d.classList.toggle('active',n===slide))}document.querySelector('.prev').addEventListener('click',()=>go(slide-1));document.querySelector('.next').addEventListener('click',()=>go(slide+1));go(0);
document.getElementById('consultForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());const message=`Hello CURANEST Team 🌿 I would like to book a consultation.\nName: ${data.name}\nPhone: ${data.phone}\nCity: ${data.city}\nEmail: ${data.email}\nHealth concern: ${data.concern}\nPreference: ${data.preference}`;window.open(`https://wa.me/919036093733?text=${encodeURIComponent(message)}`,'_blank','noopener')});


/* Browser-local demo content editor integration. */
(() => {
  const KEY = "curanestSiteContent";
  const defaults = {
    heroEyebrow:"✦ Heal • Balance • Transform",
    heroTitle:"Reverse Lifestyle Diseases",
    heroAccent:"Naturally Without Medicines",
    heroDescription:"Heal your body naturally through Acupuncture, Nutrition, Hijama, Acupressure & Holistic Wellness guidance by CURANEST Holistic Health Hub.",
    aboutTitle:"True healing begins when body, mind & energy are treated together",
    aboutDescription:"At CURANEST, we believe true healing begins when the body, mind, emotions, and energy are treated together in a holistic way.",
    phone:"+91 90360 93733",email:"curanestholistic@gmail.com",location:"In-Clinic • Bangalore",
    seoTitle:"CURANEST | Holistic Health Hub",seoDescription:"Natural healing, acupuncture, hijama, nutrition and holistic wellness at CURANEST Bangalore."
  };
  for(let i=1;i<=6;i++){defaults["service"+i+"Title"]="";defaults["service"+i+"Description"]="";}
  function apply(){
    let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch{}
    const data={...defaults,...saved};
    document.querySelectorAll("[data-content]").forEach(el=>{const k=el.dataset.content;if(data[k])el.textContent=data[k];});
    document.querySelectorAll("[data-contact-phone]").forEach(el=>el.textContent=data.phone);
    document.querySelectorAll("[data-contact-email]").forEach(el=>el.textContent=data.email);
    document.querySelectorAll("[data-contact-location]").forEach(el=>el.textContent=data.location);
    if(data.seoTitle)document.title=data.seoTitle;
    const meta=document.querySelector('meta[name="description"]');if(meta&&data.seoDescription)meta.content=data.seoDescription;
  }
  apply();window.addEventListener("storage",e=>{if(e.key===KEY)apply();});
})();
