
const screens = [...document.querySelectorAll('.screen')];

const answers = {};

const names = [
  'غذای مورد علاقه',
  'چیزی که بیشتر از همه خوشحالت می‌کنه',
  'حس طراح بهت',
  'حس تو به طراح',
  'بهترین کاری که کسی برات انجام داده',
  'اعتمادت به پسری که می‌گه دوستت داره'
];

const TELEGRAM_USERNAME = 'PRO_MAX1253';

// نمایش صفحات
function show(id) {
  screens.forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// بررسی فرم ورود
document.getElementById('gateForm').addEventListener('submit', e => {
  e.preventDefault();

  const value = document.getElementById('nameInput').value.trim().toLowerCase();
  const err = document.getElementById('gateError');

  if (!/^[a-z]+$/.test(value)) {
    err.textContent = 'لطفاً اسم رو فقط با حروف انگلیسی و بدون عدد بنویس 💗';
    return;
  }

  if (value !== 'shenya') {
    err.textContent = 'این اسم با رمز ورود یکی نیست؛ دوباره امتحان کن 🌸';
    return;
  }

  err.textContent = '';

  show('checking');

  setTimeout(() => {
    show('welcome');
  }, 1500);
});

// رفتن به صفحات بعدی
document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => {
    show(button.dataset.next);
  });
});

// دکمه نه
document.getElementById('noBtn').addEventListener('click', () => {
  document.getElementById('noMessage').textContent =
    'اشکالی نداره، عجله‌ای نیست! هر وقت آماده شدی روی «ارههه» بزن 💕';
});

// ذخیره پاسخ‌ها
function save(ids) {
  for (const id of ids) {
    const element = document.getElementById(id);
    const value = element.value.trim();

    if (!value) {
      element.focus();
      throw new Error('لطفاً به همه سؤال‌ها جواب بده 🌷');
    }

    answers[id] = value;
  }
}

// مدیریت رفتن به مرحله بعد
function advance(ids, next, notice) {
  try {
    save(ids);

    if (notice) {
      alert(notice);
    }

    show(next);
  } catch (error) {
    alert(error.message);
  }
}

// مرحله اول
document.getElementById('toStage2').addEventListener('click', () => {
  advance(
    ['q1', 'q2'],
    'stage2',
    'آفرین شنیا! جواب‌هات ثبت شد 💗 راستی یه لیوان آب هم بخور که یادت نره 💧'
  );
});

// مرحله دوم
document.getElementById('toStage3').addEventListener('click', () => {
  advance(
    ['q3', 'q4'],
    'stage3',
    'دیدی هنوز خسته نشدی؟ فقط دو سؤال دیگه مونده، ادامه بده قشنگم 🌸'
  );
});

// مرحله سوم
document.getElementById('toFinal').addEventListener('click', () => {
  advance(
    ['q5', 'q6'],
    'final',
    'آفرین! به آخرش رسیدیم 💝'
  );
});

// ساخت متن نهایی پیام
function buildMessage() {
  const lines = [
    'سلام! جواب‌های شنیا 💗',
    ''
  ];

  ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].forEach((id, index) => {
    const value = answers[id] ||
      document.getElementById(id).value.trim();

    lines.push(`${index + 1}. ${names[index]}: ${value}`);
  });

  const finalMessage =
    document.getElementById('finalMessage').value.trim();

  lines.push(
    '',
    'پیام شنیا برای طراح:',
    finalMessage || 'پیامی ننوشته.'
  );

  return lines.join('\n');
}

// ارسال به تلگرام
document.getElementById('sendTelegram').addEventListener('click', () => {
  const consent = document.getElementById('consent');
  const msg = document.getElementById('finalMessage').value.trim();
  const hint = document.getElementById('sendHint');

  if (!consent.checked) {
    hint.textContent = 'برای ادامه، لطفاً رضایتت رو تأیید کن.';
    return;
  }

  if (!msg) {
    document.getElementById('finalMessage').focus();
    hint.textContent = 'اول یه پیام کوتاه برای طراح بنویس 💌';
    return;
  }

  // ساخت متن کامل پاسخ‌ها
  const text = buildMessage();

  // ذخیره نسخه پشتیبان
  try {
    localStorage.setItem(
      'shenya_answers',
      JSON.stringify({
        ...answers,
        finalMessage: msg
      })
    );

    localStorage.setItem('shenya_message', text);
  } catch (error) {
    console.warn('ذخیره اطلاعات انجام نشد:', error);
  }

  // لینک مستقیم چت خصوصی تلگرام با متن آماده
  const telegramUrl =
    `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;

  hint.textContent =
    'در حال انتقال به گفت‌وگوی خصوصی تلگرام... 💗';

  // انتقال به تلگرام
  window.location.assign(telegramUrl);
});

// کپی پیام
document.getElementById('copyMessage').addEventListener('click', async () => {
  const text = buildMessage();
  const copyHint = document.getElementById('copyHint');

  try {
    await navigator.clipboard.writeText(text);

    copyHint.textContent =
      'متن با موفقیت کپی شد 💗 حالا در چت @PRO_MAX1253 جای‌گذاری و ارسالش کن.';
  } catch (error) {
    copyHint.textContent =
      'کپی خودکار ممکن نیست؛ لطفاً از قابلیت کپی مرورگر استفاده کن.';
  }
});
