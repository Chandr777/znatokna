'use strict';
const solutions = {
 pvc: {name:'Окна и двери ПВХ',image:'portfolio/olimp-pvc-1.jpg',alt:'Пластиковые окна на жилом объекте',badge:'ПВХ · окна и двери',title:'ПВХ-системы VEKA.',description:'ПВХ-системы VEKA для окон и дверей. Основные параметры и изображение профиля производителя показаны ниже.',tags:['VEKA Euroline','VEKA Softline','VEKA Softline 82'],profiles:[['veka-euroline','VEKA Euroline','3 камеры · 58 мм','veka-euroline-official.png'],['veka-softline','VEKA Softline','5 камер · 70 мм','veka-softline-official.png'],['veka-softline82','VEKA Softline 82','7 / 6 камер · 82 мм','veka-softline82-official.png']]},
 aluminum: {name:'Алюминиевые окна',image:'slide3.jpg',alt:'Алюминиевые окна с тёмными рамами и видом на город',badge:'Алюминий · оконные системы',title:'Алюминиевые окна Alumark.',description:'Тёплая система S70 и холодная S50. Ниже показаны сечения и основные параметры выбранной системы.',tags:['Alumark S70 · тёплая','Alumark S50 · холодная'],profiles:[['s70','Alumark S70','Тёплая система · 70 мм','alumark-s70-profile.png'],['s50','Alumark S50','Холодная система · без терморазрыва','alumark-s50-profile.png']]},
 sliding: {name:'Раздвижные алюминиевые двери',image:'slide1.jpg',alt:'Панорамные раздвижные двери в светлом интерьере',badge:'Алюминий · раздвижные двери',title:'Панорамные раздвижные двери.',description:'Подъёмно-сдвижная система KRAUSS KRLS-64 для крупных проёмов. Нажмите карточку системы, чтобы увидеть её изображение и характеристики.',tags:['KRAUSS KRLS-64'],profiles:[['krls64','KRAUSS KRLS-64','Подъёмно-сдвижная система','krauss-krls64-profile.jpg']]},
 facade: {name:'Фасадные витражи',image:'portfolio/commercial-facade-1.jpg',alt:'Фасадное остекление коммерческого здания',badge:'Алюминий · фасадные конструкции',title:'Фасадные витражи Alumark F50.',description:'Стоечно-ригельная система для светопрозрачных фасадов. Конфигурация и технические параметры определяются проектом.',tags:['Alumark F50','Параметры — по проекту'],profiles:[['f50','Alumark F50','Фасадная система','portfolio/commercial-facade-1.jpg']]},
 garden: {name:'Зимние сады',image:'portfolio/winter-garden-1.jpg',alt:'Зимний сад с панорамным остеклением',badge:'Проектирование и монтаж',title:'Зимние сады.',description:'Конфигурацию светопрозрачных конструкций подбираем под архитектуру и задачи объекта. Строительные и отделочные работы не входят в услугу.',tags:['Индивидуальная конфигурация'],profiles:[['garden','Индивидуальный проект','Подбор системы под объект','portfolio/winter-garden-1.jpg']]},
 wood: {name:'Деревянные окна',image:'wooden-profile-placeholder.webp',alt:'Сечение деревянного оконного профиля со стеклопакетом',badge:'Раздел готовится',title:'Деревянные окна — система подбирается.',description:'Модели пока не выбраны. В качестве направлений рассматриваем сосну, лиственницу и дуб; производитель и характеристики будут добавлены после подбора.',tags:['Сосна','Лиственница','Дуб'],profiles:[['wood','Система уточняется','Модель и производитель ещё не выбраны','wooden-profile-placeholder.webp']]}
};
const profileImage = Object.fromEntries(Object.values(solutions).flatMap(item => item.profiles.map(([key,, , image]) => [key,image])));
const $ = (selector) => document.querySelector(selector);
const tabs = [...document.querySelectorAll('[data-solution]')];
let currentSolution = 'windows';
const portfolioOpen = $('#portfolio-open');
const mediaLibrary = $('#media-library');
function openPortfolio() {
  mediaLibrary.hidden = false;
  portfolioOpen.setAttribute('aria-expanded', 'true');
  mediaLibrary.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  $('#portfolio-close').focus({ preventScroll: true });
}
function closePortfolio() {
  mediaLibrary.hidden = true;
  portfolioOpen.setAttribute('aria-expanded', 'false');
  portfolioOpen.focus({ preventScroll: true });
}
portfolioOpen.addEventListener('click', openPortfolio);
$('#portfolio-close').addEventListener('click', closePortfolio);
const solutionPanel = $('#solution-panel');
const profileSpecs = $('#profile-specs');
const profileLibrary = $('#profile-library');
const profileDetail = $('#profile-detail');
const solutionOverview = $('#solution-overview');
function profileFallback(key) {
  const custom = {
    f50: '<p class="profile-product-intro">Alumark F50 — стоечно-ригельная алюминиевая система для фасадного остекления. Схема профиля, заполнение и расчётные параметры зависят от проектной конфигурации; точные значения уточняются по технической документации.</p><dl class="s70-spec-grid"><div class="s70-spec"><dt>Назначение</dt><dd>Фасадное остекление</dd></div><div class="s70-spec"><dt>Расчёт параметров</dt><dd>По проекту и размерам объекта</dd></div></dl><a class="manufacturer-source" href="https://alumark.ru/protokoly-ispytanij" target="_blank" rel="noopener">Документы и испытания ALUMARK</a>',
    garden: '<p class="profile-product-intro">Готовую профильную систему для зимнего сада подбирают после уточнения размеров, архитектуры, ветровых и тепловых требований. Сейчас карточка служит заглушкой; конкретная система ещё не выбрана.</p><dl class="s70-spec-grid"><div class="s70-spec"><dt>Система</dt><dd>Уточняется после обследования объекта</dd></div><div class="s70-spec"><dt>Параметры</dt><dd>Будут добавлены после выбора системы</dd></div></dl>',
    wood: '<p class="profile-product-intro">Раздел готовится. В качестве вариантов древесины рассматриваются сосна, лиственница и дуб. Профиль, производитель, сечение и параметры ещё не выбраны — карточка не является предложением конкретной модели.</p><dl class="s70-spec-grid"><div class="s70-spec"><dt>Материал</dt><dd>Сосна · лиственница · дуб</dd></div><div class="s70-spec"><dt>Профиль и производитель</dt><dd>Уточняются</dd></div><div class="s70-spec"><dt>Технические характеристики</dt><dd>Будут добавлены после подбора системы</dd></div></dl>'
  };
  const article=document.createElement('article'); article.className='profile-content profile-fallback';
  const image=document.createElement('img'); image.src=profileImage[key]; image.alt=key==='wood' ? 'Сечение деревянного оконного профиля со стеклопакетом' : 'Фото категории продукции'; image.loading='lazy'; image.className='fallback-product-image';
  const copy=document.createElement('div'); copy.innerHTML=custom[key]; article.append(image,copy); return article;
}
function selectProfile(key) {
  profileSpecs.querySelectorAll('[data-profile]').forEach(button => {
    const selected=button.dataset.profile===key;
    button.classList.toggle('selected',selected); button.setAttribute('aria-expanded',String(selected));
  });
  if (!key) { profileDetail.innerHTML='<p class="profile-prompt">Выберите профильную систему: здесь сразу появятся схема, фотография и параметры.</p>'; solutionOverview.hidden=false; $('#open-image').hidden=false; return; }
  const content=profileLibrary.querySelector(`#profile-${key}-content`);
  const panel=content ? content.cloneNode(true) : profileFallback(key);
  panel.hidden=false; panel.setAttribute('aria-labelledby',`profile-${key}-tab`);
  if (['veka-euroline','veka-softline','veka-softline82'].includes(key)) {
    const intro=panel.querySelector('.profile-product-intro'), specs=panel.querySelector('.s70-spec-grid');
    const figure=document.createElement('figure'); figure.className='s70-illustration';
    const image=document.createElement('img'); image.src=profileImage[key]; image.alt=`Схематичное сечение профиля ${key.replace('veka-','VEKA ')}`; image.loading='lazy';
    const caption=document.createElement('figcaption'); caption.textContent='Изображение профиля с официального сайта VEKA'; figure.append(image,caption);
    const overview=document.createElement('div'); overview.className='s70-overview'; const description=document.createElement('div'); description.className='s70-description';
    if(intro) description.append(intro); if(specs) description.append(specs); overview.append(figure,description);
    panel.insertBefore(overview,panel.firstChild);
  }
  profileDetail.replaceChildren(panel); solutionOverview.hidden=false; $('#open-image').hidden=true;
  if (matchMedia('(max-width: 700px)').matches) profileDetail.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});
}
function selectSolution(key) {
  if (!Object.hasOwn(solutions,key)) return;
  currentSolution=key; const data=solutions[key];
  tabs.forEach(tab => { const selected=tab.dataset.solution===key; tab.classList.toggle('selected',selected); tab.setAttribute('aria-expanded',String(selected)); });
  solutionPanel.hidden=false; solutionPanel.setAttribute('aria-labelledby',`tab-${key}`);
  $('#solution-image').src=data.image; $('#solution-image').alt=data.alt;
  $('#open-image').setAttribute('aria-label',`Рассмотреть: ${data.name.toLowerCase()}`);
  $('#solution-badge').textContent=data.badge; $('#solution-title').textContent=data.title; $('#solution-description').textContent=data.description;
  $('#profile-heading').textContent=key==='wood' ? 'Пока подбираем систему' : 'Профильные системы';
  profileSpecs.setAttribute('aria-label',`Системы: ${data.name}`);
  profileSpecs.replaceChildren(...data.profiles.map(([profileKey,name,detail,image])=>{
    const button=document.createElement('button'); button.type='button'; button.className='profile-option'; button.id=`profile-${profileKey}-tab`; button.setAttribute('aria-controls',`profile-${profileKey}-content`); button.setAttribute('aria-expanded','false'); button.dataset.profile=profileKey;
    const thumb=document.createElement('img'); thumb.src=image; thumb.alt=''; thumb.loading='lazy';
    const copy=document.createElement('span'); copy.className='profile-copy'; const title=document.createElement('strong'); title.textContent=name; const description=document.createElement('span'); description.textContent=detail; copy.append(title,description); button.append(thumb,copy); return button;
  }));
  $('#solution-tags').replaceChildren(...data.tags.map(label=>{const span=document.createElement('span');span.textContent=label;return span;})); $('#solution-tags').hidden=true;
  selectProfile(data.profiles[0]?.[0] || null);
  $('#solution-panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
profileSpecs.addEventListener('click',event=>{const button=event.target.closest('[data-profile]');if(button)selectProfile(button.dataset.profile);});
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>selectSolution(tab.dataset.solution));
  tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();tabs[next].focus();}});
});
$('#solution-discuss').addEventListener('click', () => {
  const topic = $('#selected-topic');
  topic.textContent = `Вас интересует: ${solutions[currentSolution].name.toLowerCase()}`;
  topic.hidden = false;
  $('#contacts').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  $('.contact-phone').focus({ preventScroll: true });
});
// A phone call is the contact action; no data is sent by the page.
$('#copy-phone').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('+79629446464');
    $('#copy-status').textContent = 'Номер скопирован: +7 (962) 944-64-64';
  } catch { $('#copy-status').textContent = 'Номер для копирования: +7 (962) 944-64-64'; }
});
const menuToggle = $('.menu-toggle');
const navigation = $('#navigation');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
  navigation.classList.remove('open');
}
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Закрыть меню' : 'Открыть меню');
  navigation.classList.toggle('open', expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menuToggle.focus(); }
});
matchMedia('(max-width: 700px)').addEventListener('change', closeMenu);
const slides = [...document.querySelectorAll('.hero-slide')];
const captions = ['Панорамное остекление', 'Зимний сад у дома', 'Алюминиевые окна', 'Тепло вашего пространства', 'Архитектура зимнего сада'];
let slideIndex = 0;
let timer;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let userPaused = reducedMotion.matches;
let controlsFocused = false;
let pointerOverControls = false;
function updatePauseControl() {
  $('#slide-pause').setAttribute('aria-pressed', String(userPaused));
  $('#slide-pause').setAttribute('aria-label', userPaused ? 'Продолжить слайдер' : 'Приостановить слайдер');
  $('#pause-icon').textContent = userPaused ? '▶' : 'Ⅱ';
}
function resetTimer() {
  clearInterval(timer);
  if (!userPaused && !document.hidden && !controlsFocused && !pointerOverControls) timer = setInterval(() => showSlide(slideIndex + 1), 10000);
}
function prepareSlide(index) {
  const slide = slides[index];
  if (!slide || !slide.dataset.src) return Promise.resolve();
  if (!slide.dataset.loading) {
    slide.dataset.loading = 'true';
    slide.sizes = slide.dataset.sizes;
    slide.srcset = slide.dataset.srcset;
    slide.src = slide.dataset.src;
  }
  return slide.decode ? slide.decode().catch(() => {}) : Promise.resolve();
}
let slideRequest = 0;
function showSlide(next) {
  const target = (next + slides.length) % slides.length;
  const request = ++slideRequest;
  prepareSlide(target).then(() => {
    if (request !== slideRequest) return;
    slides[slideIndex].classList.remove('active');
    slideIndex = target;
    slides[slideIndex].classList.add('active');
  $('#slide-number').textContent = String(slideIndex + 1).padStart(2, '0');
  $('#slide-caption').textContent = captions[slideIndex];
    if (!userPaused) prepareSlide((slideIndex + 1) % slides.length);
  });
}
$('#slide-next').addEventListener('click', () => { showSlide(slideIndex + 1); resetTimer(); });
$('#slide-prev').addEventListener('click', () => { showSlide(slideIndex - 1); resetTimer(); });
$('#slide-pause').addEventListener('click', () => { userPaused = !userPaused; updatePauseControl(); resetTimer(); });
const controls = $('.slider-controls');
controls.addEventListener('mouseenter', () => { pointerOverControls = true; resetTimer(); });
controls.addEventListener('mouseleave', () => { pointerOverControls = false; resetTimer(); });
controls.addEventListener('focusin', () => { controlsFocused = true; resetTimer(); });
controls.addEventListener('focusout', event => { controlsFocused = controls.contains(event.relatedTarget); resetTimer(); });
document.addEventListener('visibilitychange', resetTimer);
reducedMotion.addEventListener('change', event => {
  if (event.matches) { userPaused = true; updatePauseControl(); resetTimer(); }
});
updatePauseControl(); resetTimer();
window.addEventListener('load', () => {
  if (!userPaused) prepareSlide(1);
}, { once: true });
const imageDialog = $('#image-dialog');
$('#open-image').addEventListener('click', () => {
  const data = solutions[currentSolution];
  $('#dialog-image').src = data.image;
  $('#dialog-image').alt = data.alt;
  $('#dialog-caption').textContent = data.name;
  imageDialog.showModal();
  document.body.style.overflow = 'hidden';
});
$('#close-image').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => {
  if (event.target !== imageDialog) return;
  const bounds = imageDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) imageDialog.close();
});
imageDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  $('#open-image').focus({ preventScroll: true });
});

const applicationForm = $('#application-form');
applicationForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(applicationForm);
  const body = [
    `Имя: ${formData.get('name')}`,
    `Телефон: ${formData.get('phone')}`,
    `Что нужно остеклить: ${formData.get('project') || 'не указано'}`
  ].join('\\n');
  const mailto = `mailto:oknaznat@yandex.ru?subject=${encodeURIComponent('Заявка с сайта «Знатные окна»')}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});
