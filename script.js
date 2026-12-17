{
  /* ------------------------------------------------------------------
     Configuration
     Set the bot's Telegram username (without @) and every
     "Open / Start in Telegram" button will point to it.
     ------------------------------------------------------------------ */
  const BOT_USERNAME = '';
  const BOT_URL = BOT_USERNAME ? `https://t.me/${BOT_USERNAME}` : 'https://t.me/';

  for (const a of document.querySelectorAll('[data-bot]')) {
    a.href = BOT_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  }

  /* ------------------------------------------------------------------
     Moods — names and example replies, in the order the bot uses
     ------------------------------------------------------------------ */
  const MOODS = [
    { en: ['Terrible', 'That sounds really heavy, and it makes sense to feel this way. You don’t have to fix everything today — name one thing within your control right now, and let that be enough.'],
      ru: ['Ужасно', 'Похоже, сейчас очень тяжело, и так себя чувствовать — нормально. Не нужно решать всё сегодня. Назови одну вещь, которая в твоих силах прямо сейчас, — этого достаточно.'] },
    { en: ['Anxious', 'Anxiety often speaks about the future as if it has already happened. Notice the thought, then come back to what is true right now. A slow breath in, a longer breath out.'],
      ru: ['Тревожно', 'Тревога часто говорит о будущем так, будто оно уже случилось. Заметь эту мысль и вернись к тому, что правда сейчас. Медленный вдох — и выдох чуть длиннее.'] },
    { en: ['Sad', 'Sadness is a sign that something matters to you. Let it be here without judging yourself. A short walk or a message to someone close can soften the day a little.'],
      ru: ['Грустно', 'Грусть — знак того, что для тебя что-то важно. Позволь ей быть, не осуждая себя. Короткая прогулка или сообщение близкому человеку могут немного смягчить день.'] },
    { en: ['Okay', 'An ordinary day is a good day to notice small things. What went quietly well today counts too, even if it didn’t feel like a big deal.'],
      ru: ['Нормально', 'Обычный день — хороший повод заметить мелочи. То, что сегодня тихо получилось, тоже считается, даже если это не кажется чем-то большим.'] },
    { en: ['Joyful', 'Love that. Take a second to notice what brought this joy — it’s a useful hint about what you need more of.'],
      ru: ['Радостно', 'Как здорово! Задержись на секунду и заметь, что принесло эту радость, — это подсказка, чего тебе стоит делать больше.'] },
    { en: ['Cheerful', 'Your energy comes through. Share a little of it with someone today — good moods grow when they’re passed along.'],
      ru: ['Весело', 'Твоя энергия чувствуется! Поделись ею с кем-нибудь сегодня — хорошее настроение растёт, когда его передают дальше.'] },
    { en: ['Wonderful', 'What a feeling. Remember this moment — on harder days it will remind you that good days are real, and they come back.'],
      ru: ['Прекрасно', 'Какое чувство! Запомни этот момент — в трудные дни он напомнит, что хорошие дни реальны и они возвращаются.'] }
  ];

  /* ------------------------------------------------------------------
     Russian copy. English lives in the HTML and is captured on load.
     ------------------------------------------------------------------ */
  const RU = {
    'skip': 'Перейти к содержанию',
    'nav.how': 'Как это работает',
    'nav.moods': 'Эмоции',
    'nav.features': 'Возможности',
    'nav.privacy': 'Приватность',
    'nav.faq': 'Вопросы',
    'cta.open': 'Открыть в Telegram',
    'cta.start': 'Начать в Telegram',
    'cta.how': 'Как это работает',
    'hero.pill': 'AI-компаньон для ежедневной рефлексии',
    'hero.title': 'Минута в день, чтобы услышать себя.',
    'hero.lead': 'Ландао начинает твоё утро с короткого наставления. Расскажи, что чувствуешь, в голосовом или кружке до минуты — и получи тёплый, вдумчивый ответ. Без оценок и лишнего шума.',
    'hero.f1': 'Бесплатно',
    'hero.f2': 'Ничего не нужно устанавливать',
    'hero.f3': 'Приватно по умолчанию',
    'ph.status': 'бот',
    'ph.guideLbl': 'Наставление дня',
    'ph.guide': 'Отдели то, что можешь изменить, от того, что не можешь. Сегодня трать силы только на первое.',
    'ph.ask': 'Как ты себя чувствуешь?',
    'ph.reply': 'Тревога была, но важное всё равно сделано. Это и есть навык — и он растёт с практикой.',
    'ph.input': 'Сообщение',
    'ph.caption': 'Пример диалога',
    'fl.match': 'У вас мэтч',
    'fl.matchSub': 'Вы поддержали друг друга',
    'fl.stream': 'В потоке',
    'fl.live': 'В эфире',
    'fl.streamSub': 'Без имени · исчезнет через 16 ч',
    'how.title': 'Одной минуты в день достаточно.',
    'how.lead': 'Ландао живёт в мессенджере, которым ты уже пользуешься. Три небольших момента складываются в привычку замечать себя.',
    's1.now': 'сейчас',
    's1.notif': 'Отдели то, что можешь изменить, от того, что не можешь.',
    's1.when': 'Утро',
    's1.title': 'Наставление дня',
    's1.text': 'Короткая практичная мысль из годового цикла стоической мудрости — 366 дней. Один абзац, без нотаций.',
    's2.when': 'В любое время',
    's2.title': 'Расскажи, что чувствуешь',
    's2.text': 'Выбери одну из семи эмоций и запиши голосовое или кружок до 60 секунд.',
    's3.bubble': 'Чувство замечено, а не загнано вглубь. С этого и начинаются перемены.',
    's3.tag': 'С опорой на техники КПТ',
    's3.when': 'Через мгновение',
    's3.title': 'Получи бережный ответ',
    's3.text': 'Ландао слушает и отвечает с сочувствием, опираясь на техники КПТ. Отражает, поддерживает и никогда не осуждает.',
    'moods.title': 'Начни с того, что чувствуешь на самом деле.',
    'moods.lead': 'Семь эмоций — от «ужасно» до «прекрасно». Ландао принимает тебя в любом состоянии, а поток показывает вейвы людей, которые сегодня чувствуют то же самое.',
    'moods.you': 'Эмоция',
    'moods.example': 'Пример ответа Ландао',
    'feat.title': 'Маленькие ритуалы. Настоящая связь.',
    'feat.lead': 'Всё в Ландао занимает около минуты — и даёт что-то взамен.',
    'f1.title': 'Год наставлений',
    'f1.text': '366 уроков о контроле, выборе, ясности и спокойствии — каждый в одном абзаце, который можно применить сегодня.',
    'f1.d1': 'День 1', 'f1.t1': 'Контроль и выбор',
    'f1.d2': 'День 2', 'f1.t2': 'Образование — это свобода',
    'f1.d3': 'День 3', 'f1.t3': 'Умение говорить «нет»',
    'f1.d4': 'День 4', 'f1.t4': 'Большая тройка стоицизма',
    'f1.d5': 'День 5', 'f1.t5': 'Проясни свои намерения',
    'f2.title': 'Голос или кружок',
    'f2.text': 'Говори, как с другом. До минуты — Ландао сам расшифрует запись.',
    'f3.ring': '24 ч',
    'f3.title': 'Поток, который исчезает',
    'f3.text': 'Поделись вейвом с теми, кто чувствует то же. Он живёт в потоке 24 часа — и исчезает.',
    'f4.title': 'Мэтчи со смыслом',
    'f4.text': 'Когда вы с кем-то поддержали вейвы друг друга, Ландао вас познакомит.',
    'f5.q': 'Удалить вейв?',
    'f5.no': 'Отменить',
    'f5.yes': 'Удалить',
    'f5.title': 'Удалить можно всегда',
    'f5.text': 'Хочешь убрать? Любой опубликованный вейв удаляется в два касания.',
    'road.title': 'Куда движется Ландао.',
    'road.lead': 'Сначала Ландао помогает соединиться с собой. Потом — найти своих людей: по тому, кто ты есть, а не по фото.',
    'r1.tag': 'Уже доступно',
    'r1.title': 'Компаньон в Telegram',
    'r1.text': 'Эмоции, голосовые размышления, ответы AI, поток и мэтчи.',
    'r2.tag': 'В разработке',
    'r2.title': 'Вопрос дня',
    'r2.text': 'Ежедневный вопрос, 24 часа на размышление текстом, голосом или видео — и стрик, который хочется сохранить.',
    'r3.tag': 'В планах',
    'r3.title': 'Память и личность',
    'r3.text': 'Календарь твоих дней с итогами и портрет личности, который растёт с каждым размышлением.',
    'r4.tag': 'В планах',
    'r4.title': 'Найти своих',
    'r4.text': 'Друзья, любовь и дело — подбор по близости личностей, в чате, который не хранит историю.',
    'road.note': 'План может меняться по мере развития Ландао.',
    'priv.title': 'Твой внутренний мир остаётся твоим.',
    'priv.lead': 'Рефлексия работает, только когда безопасно. Поэтому у Ландао несколько простых правил.',
    'p1': 'Размышления остаются личными, пока ты не решишь ими поделиться.',
    'p2': 'Опубликованные вейвы не показывают твоё имя и уходят из потока через 24 часа.',
    'p3': 'Твой ник открывается только при взаимном мэтче.',
    'p4': 'Ландао поддерживает, но не ставит диагнозов и не заменяет специалиста.',
    'vis.q': 'Кто видит это размышление?',
    'vis.me': 'Только я',
    'vis.meSub': 'Ответ Ландао — только для тебя',
    'vis.stream': 'Поток',
    'vis.streamSub': 'Без имени · 24 часа',
    'vis.foot': 'Приватно по умолчанию. Делиться — всегда твой выбор.',
    'faq.title': 'Ответы на вопросы.',
    'faq.lead': 'Коротко: это просто, приватно и занимает минуту.',
    'q1': 'Ландао — это психолог?',
    'a1': 'Нет. Ландао — AI-компаньон для саморефлексии. Он поддерживает и помогает бережно взглянуть на ситуацию, опираясь на техники КПТ, но не ставит диагнозов и не заменяет специалиста. Если тебе очень плохо, позвони в местную экстренную службу.',
    'q2': 'Сколько это стоит?',
    'a2': 'Начать можно бесплатно: открой бота в Telegram и сразу запиши первое размышление.',
    'q3': 'Какой длины может быть запись?',
    'a3': 'До 60 секунд — голосовое или кружок. В краткости и смысл: минуты хватает, чтобы заметить, что происходит.',
    'q4': 'Кто видит мои записи?',
    'a4': 'Только ты — пока не нажмёшь «Отправить в поток». Чтобы расшифровать запись и ответить, её обрабатывают модели AI (OpenAI). Опубликованные вейвы показываются без имени и исчезают из потока через 24 часа.',
    'q5': 'Как работают мэтчи?',
    'a5': 'В потоке можно реагировать на вейвы других людей. Когда вы с кем-то отреагировали друг на друга, Ландао сообщит об этом обоим и покажет ники — можно написать.',
    'q6': 'На каком языке говорит Ландао?',
    'a6': 'Сейчас — на русском. Английский появится вместе с веб-приложением.',
    'q7': 'Для кого Ландао?',
    'a7': 'Для взрослых (18+), которые хотят чуть лучше понимать себя — по минуте в день.',
    'end.title': 'Первое размышление займёт минуту.',
    'end.text': 'Открой Ландао в Telegram, выбери эмоцию и скажи вслух, что на душе.',
    'foot.note': 'Ландао не является медицинским сервисом и не заменяет профессиональную помощь. В кризисной ситуации позвони в местную экстренную службу.'
  };

  const META = {
    en: { title: document.title, desc: document.querySelector('meta[name=description]').content },
    ru: { title: 'Landao — AI-компаньон для ежедневной рефлексии',
          desc: 'Landao — AI-компаньон для ежедневной рефлексии в Telegram. Утреннее наставление, размышление голосом или кружком за минуту и тёплый, вдумчивый ответ.' }
  };

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const EN = new Map(nodes.map(n => [n, n.textContent]));
  const KEY = 'landao.lang';
  let lang = 'en';
  let current = 1; // index of the selected mood (Anxious)

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } }
  };

  function setLang(next, save) {
    lang = next === 'ru' ? 'ru' : 'en';
    document.documentElement.lang = lang;
    for (const n of nodes) {
      const k = n.dataset.i18n;
      n.textContent = lang === 'ru' && RU[k] ? RU[k] : EN.get(n);
    }
    document.title = META[lang].title;
    document.querySelector('meta[name=description]').content = META[lang].desc;
    for (const b of document.querySelectorAll('[data-lang]')) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    }
    renderPicker();
    showMood(current, false);
    if (save) store.set(lang);
  }

  for (const b of document.querySelectorAll('[data-lang]')) {
    b.addEventListener('click', () => setLang(b.dataset.lang, true));
  }

  /* ------------------------------------------------------------------
     Mood picker
     ------------------------------------------------------------------ */
  const picker = document.getElementById('picker');
  const ansImg = document.getElementById('ans-img');
  const ansName = document.getElementById('ans-name');
  const ansText = document.getElementById('ans-text');

  function renderPicker() {
    picker.setAttribute('aria-label', lang === 'ru' ? 'Эмоция' : 'Mood');
    picker.innerHTML = MOODS.map((m, i) => `
      <button type="button" class="mood" role="radio" id="mood-${i + 1}" data-i="${i}"
        aria-checked="${i === current}" tabindex="${i === current ? 0 : -1}">
        <img src="assets/face-${i + 1}.png" alt="" width="64" height="64">
        <span>${m[lang][0]}</span>
      </button>`).join('');
  }

  function showMood(i, animate) {
    current = i;
    for (const b of picker.querySelectorAll('.mood')) {
      const on = Number(b.dataset.i) === i;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    }
    const [name, text] = MOODS[i][lang];
    const apply = () => {
      ansImg.src = `assets/face-${i + 1}.png`;
      ansName.textContent = name;
      ansText.textContent = text;
      ansText.classList.remove('fade');
    };
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ansText.classList.add('fade');
      setTimeout(apply, 160);
    } else {
      apply();
    }
  }

  picker.addEventListener('click', e => {
    const b = e.target.closest('.mood');
    if (b) showMood(Number(b.dataset.i), true);
  });

  picker.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let i = null;
    if (step) i = (current + step + MOODS.length) % MOODS.length;
    if (e.key === 'Home') i = 0;
    if (e.key === 'End') i = MOODS.length - 1;
    if (i === null) return;
    e.preventDefault();
    showMood(i, true);
    const b = picker.querySelector(`[data-i="${i}"]`);
    b.focus();
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------
     Voice-note waveforms
     ------------------------------------------------------------------ */
  const WAVE = [6, 10, 16, 12, 20, 24, 14, 9, 18, 22, 26, 17, 11, 8, 14, 21, 25, 19, 12, 7, 11, 16, 13, 9, 6, 10, 15, 12, 8, 5];
  for (const el of document.querySelectorAll('.bars')) {
    const count = el.closest('.phone') ? 22 : 30;
    el.innerHTML = WAVE.slice(0, count).map(h => `<i style="height:${h}px"></i>`).join('');
  }

  /* ------------------------------------------------------------------
     Header hairline once the page scrolls
     ------------------------------------------------------------------ */
  const header = document.getElementById('top');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  const saved = store.get();
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  setLang(saved || (/^ru\b/i.test(browser) ? 'ru' : 'en'), false);
}
