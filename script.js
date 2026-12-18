{
  /* ------------------------------------------------------------------
     Настройка: адрес веб-приложения Landao.
     Все кнопки «Открыть Landao» и «Начать свою книгу» ведут сюда.
     Пока адрес пустой, кнопки никуда не уводят со страницы.
     ------------------------------------------------------------------ */
  const APP_URL = '';   // например 'https://landao.app/'

  if (APP_URL) {
    for (const a of document.querySelectorAll('[data-app]')) a.href = APP_URL;
  }

  /* ------------------------------------------------------------------
     English. Russian lives in the HTML; keys match data-i18n,
     data-i18n-alt and data-i18n-aria.
     ------------------------------------------------------------------ */
  const EN = {
    'skip': 'Skip to content',
    'nav.label': 'Sections',
    'nav.how': 'How it works',
    'nav.book': 'Your book',
    'nav.path': 'Stoic path',
    'nav.people': 'People',
    'nav.privacy': 'Privacy',
    'nav.faq': 'FAQ',
    'lang.label': 'Language',
    'cta.open': 'Open Landao',
    'cta.start': 'Start your book',
    'cta.how': 'See how it works',
    'hero.pill': 'A web app for phone and desktop',
    'hero.title': 'A book about you. One page a day.',
    'hero.lead': 'Every day Landao gives you one idea and one question. Answer out loud — Landao writes a page of your book, asks a deeper question and remembers what matters. Then it helps you find kindred spirits.',
    'hero.f1': 'No install — runs in your browser',
    'hero.f2': 'Sign in with email, Google or Telegram',
    'hero.f3': 'Only you see your answers',
    'hero.caption': 'Real Landao screens',
    'fl.fire': 'Your fire is lit',
    'fl.fireSub': 'Day one in a row',
    'fl.xp': 'Lesson 1 complete',
    'strip.label': 'At a glance',
    'strip.1': 'Phone and desktop, one book',
    'strip.2': 'Add it to your home screen',
    'strip.3': 'English and Russian',
    'strip.4': 'Light and dark theme',
    'how.title': 'One question a day. Answer out loud.',
    'how.lead': 'No journaling, no hunting for the right words. Just talk — Landao turns it into writing.',
    's1.title': 'An idea and a question',
    's1.text': 'A short lesson of stoic wisdom and a question for you. Not your topic today? Tap “Another topic”.',
    's2.title': 'Answer out loud',
    's2.text': 'Tap the mic and talk. Landao writes it up as a page of your book, in the third person, and keeps your voice alongside.',
    's3.title': 'Landao asks a deeper question',
    's3.text': 'The next question comes from your own words. Answer as long as you like — every answer is a new page.',
    'web.title': 'It opens wherever you are.',
    'web.lead': 'Landao is a web app. Open it in a browser on your computer or phone — or add it to your home screen and it opens like a regular app. One book on every device.',
    'book.title': 'A book that writes itself.',
    'book.lead': 'Every day is a page; every week, month and year is a chapter. Landao titles the chapters and writes their summaries from your pages.',
    'book.1': 'Flip back to any past day, week, month or year.',
    'book.2': 'The first page is your birthday.',
    'book.3': 'Fill in the past too: Landao asks what you remember about that day.',
    'book.4': 'Landao remembers details — a month later it asks about something you mentioned.',
    'lv.day': 'Day',
    'lv.week': 'Week',
    'lv.month': 'Month',
    'lv.year': 'Year',
    'path.title': 'The Stoic Path: 366 lessons for a year.',
    'path.lead': 'Lessons go in order — from clarity of mind to meditations on mortality. Answers earn XP; days in a row keep your fire burning. Miss a day and the same lesson comes back with a reminder.',
    'st.lessons': 'lessons',
    'st.chapters': 'chapters',
    'st.parts': 'parts',
    'st.levels': 'levels',
    'pt.1n': 'Part I',
    'pt.1': 'The Discipline of Perception',
    'pt.2n': 'Part II',
    'pt.2': 'The Discipline of Action',
    'pt.3n': 'Part III',
    'pt.3': 'The Discipline of Will',
    'ch.1': 'Clarity',
    'ch.2': 'Passions and Emotions',
    'ch.3': 'Awareness',
    'ch.4': 'Unbiased Thought',
    'ch.5': 'Right Action',
    'ch.6': 'Problem Solving',
    'ch.7': 'Duty',
    'ch.8': 'Pragmatism',
    'ch.9': 'Fortitude and Resilience',
    'ch.10': 'Virtue and Kindness',
    'ch.11': 'Acceptance',
    'ch.12': 'Meditation on Mortality',
    'more.title': 'Talk to yourself. Share when you want to.',
    'more.lead': 'Your book doesn’t just pile up — you can talk to it, and share its best pages.',
    'c1.title': 'Chat with yourself',
    'c1.text': 'Ask “What matters most to me right now?” and Landao answers from your own entries. By text or voice.',
    'c2.title': 'A wave — a reel from your answer',
    'c2.text': 'Build a 9:16 reel from your voice, photos and captions. Share it or just download it.',
    'c3.title': 'Your profile is a book',
    'c3.text': 'Pages you open are visible by link or on your profile. You see who reacted and how many people viewed.',
    'ppl.eyebrow': 'Then',
    'ppl.title': 'People who get you.',
    'ppl.lead': 'No forms, no swiping on photos. One question — “Who are you looking for?” — and your open book tells them about you. Matching works both ways: you see people you’re right for, too.',
    'ppl.m1': 'Friends',
    'ppl.m2': 'Dating',
    'ppl.m3': 'Work',
    'ppl.1': 'Landao introduces you and suggests where to start.',
    'ppl.2': 'A live conversation: they see you type. No “Send” button and no history — a line disappears after a day.',
    'ppl.3': 'Matching uses only what you chose to show on your profile.',
    'ppl.4': 'Hide, Close conversation and Report are one tap away.',
    'priv.title': 'Your book is yours.',
    'priv.lead': 'Being honest with yourself only works when it feels safe. So Landao keeps a few simple rules.',
    'p1': 'Every answer is visible only to you by default.',
    'p2': 'Sharing is your call: by link or on your profile. You can close a link anytime.',
    'p3': 'You can delete any entry.',
    'p4': 'OpenAI models transcribe your voice and write the replies — you agree to this when you sign up.',
    'p5': '18+ only. Landao supports you, but doesn’t diagnose or replace a specialist.',
    'vis.q': 'Who sees this entry?',
    'vis.me': 'Only me',
    'vis.meSub': 'Every entry starts this way',
    'vis.link': 'By link',
    'vis.linkSub': 'Until you close access',
    'vis.profile': 'On my profile',
    'vis.profileSub': 'Visible to anyone who opens your profile',
    'faq.title': 'Questions, answered.',
    'faq.lead': 'The short version: open it in a browser, answer out loud — your page is ready.',
    'q1': 'Do I need to install anything?',
    'a1': 'No. Landao opens in the browser on your phone and computer. On your phone you can add it to the home screen and it opens like an app.',
    'q2': 'How do I sign in?',
    'a2': 'With a code from an email — no password — or with Google or Telegram. The first time, Landao asks for your name and date of birth and for your consent to process your data.',
    'q3': 'How much does it cost?',
    'a3': 'Landao is free right now.',
    'q4': 'Who can see my answers?',
    'a4': 'Only you, until you share by link or on your profile. To transcribe your voice and reply, entries are processed by OpenAI models.',
    'q5': 'Is Landao a therapist?',
    'a5': 'No. Landao helps you understand yourself: it asks questions, writes things down and remembers. It doesn’t diagnose and doesn’t replace a specialist. If you’re in crisis right now, call your local emergency number.',
    'q6': 'Which languages?',
    'a6': 'English and Russian — both the interface and the lessons. You can switch in settings.',
    'q7': 'Who is Landao for?',
    'a7': 'For adults who want to understand themselves better and find their people. Landao is only for people aged 18 and over.',
    'end.title': 'Your first page is today.',
    'end.text': 'Open Landao, answer today’s question — and your book begins.',
    'foot.tag': 'Connect with yourself. Then with your people.',
    'foot.label': 'Footer',
    'foot.note': 'Landao is not a medical service and does not replace professional help. If you’re in crisis right now, call your local emergency number.',
    'alt.day': 'Lesson of the day in Landao: an idea, a question and tasks',
    'alt.day2': 'Lesson of the day: title, idea and question',
    'alt.answer': 'A page of the book Landao wrote from a voice answer',
    'alt.iv': 'Landao asks the next question based on the person’s words',
    'alt.desktop': 'Landao on a computer: the lesson of the day, with the day’s contents on the left',
    'alt.week': 'Landao on a phone: a page of the book',
    'alt.week2': 'Chapter of the week: a title and summary written by Landao',
    'alt.result': 'Lesson complete screen: plus 20 XP, chapter and streak',
    'alt.chat': 'Chat with yourself: a question and Landao’s answer',
    'alt.reel': 'A 9:16 reel made from an answer, ready to share or download',
    'alt.reactions': 'The author sees who reacted to an entry and how many viewed it',
    'alt.matches': 'Matches in Friends mode: people you are right for, too',
    'alt.live': 'Live conversation: the other person’s line appears as they type'
  };

  const META = {
    ru: { title: document.title, desc: document.querySelector('meta[name=description]').content },
    en: { title: 'Landao — a book about you, one page a day',
          desc: 'Landao is a web app for phone and desktop. One idea and one question a day: answer out loud, and Landao writes a page of your book, asks deeper and remembers what matters. Then it helps you find kindred spirits.' }
  };

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  const text = [...document.querySelectorAll('[data-i18n]')].map(n => [n, n.dataset.i18n, n.textContent]);
  const alts = [...document.querySelectorAll('[data-i18n-alt]')].map(n => [n, n.dataset.i18nAlt, n.alt]);
  const arias = [...document.querySelectorAll('[data-i18n-aria]')].map(n => [n, n.dataset.i18nAria, n.getAttribute('aria-label')]);
  const shots = [...document.querySelectorAll('img[data-shot]')];
  const KEY = 'landao.lang';

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } }
  };

  function setLang(next, save) {
    const lang = next === 'en' ? 'en' : 'ru';
    const en = lang === 'en';
    document.documentElement.lang = lang;
    for (const [n, k, ru] of text) n.textContent = en && EN[k] ? EN[k] : ru;
    for (const [n, k, ru] of alts) n.alt = en && EN[k] ? EN[k] : ru;
    for (const [n, k, ru] of arias) n.setAttribute('aria-label', en && EN[k] ? EN[k] : ru);
    for (const img of shots) {
      const src = `assets/app/${img.dataset.shot}-${lang}.webp`;
      if (!img.src.endsWith(src)) img.src = src;
    }
    document.title = META[lang].title;
    document.querySelector('meta[name=description]').content = META[lang].desc;
    for (const b of document.querySelectorAll('[data-lang]')) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    }
    if (save) store.set(lang);
  }

  for (const b of document.querySelectorAll('[data-lang]')) {
    b.addEventListener('click', () => setLang(b.dataset.lang, true));
  }

  /* ------------------------------------------------------------------
     Header hairline once the page scrolls
     ------------------------------------------------------------------ */
  const header = document.getElementById('top');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Start: saved choice, else the browser's language (ru* → Russian)
     ------------------------------------------------------------------ */
  const saved = store.get();
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'ru';
  const first = saved || (/^ru\b/i.test(browser) ? 'ru' : 'en');
  if (first !== 'ru') setLang(first, false);
}
