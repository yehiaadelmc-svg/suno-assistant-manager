// Domain knowledge distilled from the "Suno AI Song Creation Algorithm" guide
// (Suno v6 closed-loop production state machine). Every bilingual entry is
// { en, ar } and is resolved at render time through L() in i18n.js.

export const MODELS = {
  'v6': {
    id: 'v6', name: 'v6', codename: 'chirp-hawk',
    role: { en: 'Stable, precise, broadcast-ready', ar: 'ثابت ودقيق وجاهز للبث' },
    best: { en: 'Vocal jazz, polished neo-soul, pop, -1 beds, accurate covers, dense Arabic lyrics.', ar: 'الجاز الغنائي، النيو-سول المصقول، البوب، مسارات المرافقة -1، الأغلفة الدقيقة، والنصوص العربية الكثيفة.' },
    watch: { en: 'Can sound too polite on rock/raw soul; narrower stereo; drifts slow on Duration: Auto.', ar: 'قد يبدو مؤدباً أكثر من اللازم في الروك والسول الخام؛ ستريو أضيق؛ يميل للبطء على Duration: Auto.' },
    varietyDefault: 'Normal → set Off',
  },
  'v6-wild': {
    id: 'v6-wild', name: 'v6-wild', codename: 'chirp-hawk-wild',
    role: { en: 'High-entropy explorer, organic textures', ar: 'مستكشف عالي الإنتروبيا بخامات عضوية' },
    best: { en: 'Rock, metal, raw soul, acoustic Khaleeji ballads, electro-swing, afro-futurist hybrids.', ar: 'الروك، الميتال، السول الخام، البالاد الخليجي الأكوستيك، الإلكترو-سوينغ والهجين.' },
    watch: { en: 'Wildly variable length (~50s → ~7min); lock Custom Duration + [End].', ar: 'مدة متقلبة بشدة (~50 ثانية إلى ~7 دقائق)؛ اقفل Custom Duration ووسم [End].' },
    varietyDefault: 'Off (0)',
  },
  'v6-mini': {
    id: 'v6-mini', name: 'v6-mini', codename: 'chirp-goose',
    role: { en: 'Low-latency drafts', ar: 'مسودات سريعة منخفضة الكمون' },
    best: { en: 'Testing Arabic word-splitting and prosody across styles in seconds.', ar: 'اختبار تقطيع الكلمات العربية والوزن عبر أنماط مختلفة في ثوانٍ.' },
    watch: { en: 'Simpler quality, visible digital artifacts — never for commercial finals.', ar: 'جودة أبسط وشوائب رقمية أوضح — لا يُعتمد للإصدارات النهائية.' },
    varietyDefault: 'Normal',
  },
  'custom': {
    id: 'custom', name: 'Custom Model', codename: 'fine-tuned v6',
    role: { en: 'Locks your catalogue identity', ar: 'يثبّت هوية كتالوجك' },
    best: { en: 'Album-wide consistency, fixing stereotyped rock vocal drift; pairs with a Voice.', ar: 'توحيد طابع الألبوم وعلاج انحراف الصوت النمطي؛ يقبل الدمج مع بصمة Voice.' },
    watch: { en: 'Strip generic production phrases from the Style Box; keep genre + section direction.', ar: 'احذف جمل الإنتاج العامة من صندوق الأسلوب وأبقِ النوع وتوجيه الأقسام.' },
    varietyDefault: 'Normal → set Off',
  },
};

export const VARIETY_TIERS = [
  { v: 0, en: 'Off', ar: 'مغلق', code: 'Off (0)' },
  { v: 1, en: 'Low', ar: 'منخفض', code: 'Low (1)' },
  { v: 2, en: 'Normal', ar: 'عادي', code: 'Normal (2)' },
  { v: 3, en: 'High', ar: 'مرتفع', code: 'High (3)' },
  { v: 4, en: 'Max', ar: 'أقصى', code: 'Max (4)' },
];

export const COSTS = { press: 10, pressMax: 20, customModel: 100 };

export const PLANS = {
  free: { credits: 50, downloads: 0, label: 'Free' },
  pro: { credits: 2500, downloads: 20, label: 'Pro' },
  premier: { credits: 10000, downloads: 60, label: 'Premier' },
};

// Low-load window: 06:00–11:00 UTC (09:00–14:00 Kuwait, AST/UTC+3)
export const LOW_LOAD_UTC = { start: 6, end: 11 };

export const LIMITS = {
  styleMax: 999, styleMin: 350, styleIdeal: 650, styleFloor: 120, excludeMax: 1000,
  lyricsMax: 5000, wordsMin: 220, wordsMax: 400, hiphopMin: 400, hiphopMax: 600,
};

export const PIPELINE = [
  { id: 'prosody', title: { en: 'Lyric grid & selective tashkeel', ar: 'ضبط الشبكة الشعرية والتشكيل الانتقائي' },
    body: { en: '220–400 words total (4–6 words per ballad line), ±2 syllables between mirrored lines, chorus written out in full every time, native script, one dialect, numbers spelled out.', ar: '٢٢٠–٤٠٠ كلمة إجمالاً (٤–٦ كلمات لسطر البالاد)، توازن ±٢ مقطع بين الأسطر المتناظرة، اللازمة مكتوبة كاملة في كل تكرار، خط أصلي ولهجة واحدة، والأرقام مكتوبة بالحروف.' } },
  { id: 'tags', title: { en: 'Compound meta-tags', ar: 'زرع وسوم الميتا المركبة' },
    body: { en: 'One English header per section: [Section | Groove & Scoped Players | Vocal Delivery] — max 3 cues, under 10 words. Solo before 75%. Close with [Outro …] then [End].', ar: 'وسم إنجليزي مركب قبل كل قسم: [Section | Groove & Players | Vocal Delivery] بحد أقصى ٣ مؤشرات وأقل من ١٠ كلمات. الصولو قبل ٧٥٪، والختام بـ [Outro …] ثم [End].' } },
  { id: 'style', title: { en: 'Style Box brief & Exclude Styles', ar: 'تركيب صندوق الأسلوب وعزل الاستبعادات' },
    body: { en: '350–650 characters across the six slots, separated by semicolons. Apply the Genre-Slot Firewall when needed, append the adaptive v6 spectral clause, move every negation into Exclude Styles as bare nouns.', ar: '٣٥٠–٦٥٠ حرفاً عبر الخانات الست مفصولة بـ ; مع جدار العزل الثقافي عند الحاجة، وجملة التعويض الطيفي التكيفية لـ v6، ونقل كل المنفيات إلى Exclude Styles كأسماء مجردة.' } },
  { id: 'mini', title: { en: 'Quick prosody pass on v6-mini', ar: 'فحص الوزن السريع على v6-mini' },
    body: { en: 'Two-sentence brief, Max Mode Off — check phrasing and pronunciation before spending on a full render.', ar: 'موجز من جملتين وMax Mode مغلق — تحقق من التقطيع والنطق قبل صرف الأرصدة على التوليد الكامل.' } },
  { id: 'route', title: { en: 'Route the model & lock Variety', ar: 'توجيه النموذج وقفل بوابة Variety' },
    body: { en: 'Custom Mode in Chrome, Variety = Off (0). v6 for polished layers (Style 75–85%, Weirdness 20–35%) or v6-wild for organic textures (Weirdness 10–30% + Custom Duration).', ar: 'Custom Mode على Chrome وVariety = Off. اختر v6 للتوزيعات المصقولة (Style 75–85٪، Weirdness 20–35٪) أو v6-wild للخامات العضوية (Weirdness 10–30٪ مع Custom Duration).' } },
  { id: 'max', title: { en: 'Max Mode & low-load window', ar: 'تفعيل Max Mode وجدولة نافذة التوليد' },
    body: { en: 'Max Mode On for finals over 2 minutes, covers and Voices (Off for compressed electronic and drafts). Render finals 06:00–11:00 UTC and listen to both takes.', ar: 'Max Mode للمسارات النهائية الأطول من دقيقتين والأغلفة والبصمات (مغلق للإلكترونيك والمسودات). ولّد النسخ النهائية بين 06:00–11:00 UTC واستمع للنسختين.' } },
  { id: 'mcp', title: { en: 'Free forensic check via Suno MCP', ar: 'التدقيق الجنائي المجاني عبر Suno MCP' },
    body: { en: 'Run audio-analysis and audio-lyrics-alignment on the promising take: no rhythm leakage, critical words timed correctly.', ar: 'افحص النسخة الواعدة بـ audio-analysis وaudio-lyrics-alignment: لا تسرب إيقاعي وتوقيت الكلمات الحرجة سليم.' } },
  { id: 'derive', title: { en: 'Targeted derivative upgrade', ar: 'الترقية الاشتقاقية الموجهة' },
    body: { en: 'Re-cover a wild take on v6 (Audio 60–75%), Cover for genre transfer (Audio 15–35%, Style 80–90%), Same-Song Mashup for density, Remaster for mix only.', ar: 'Re-cover لنسخة wild على v6 (Audio 60–75٪)، Cover لنقل النوع (Audio 15–35٪، Style 80–90٪)، Same-Song Mashup للتكثيف، وRemaster للمزج فقط.' } },
  { id: 'surgery', title: { en: 'Local surgery & dot-trick', ar: 'الجراحة الموضعية وحيلة النقطة' },
    body: { en: 'Fix a stumbling word or weak bridge with Replace Section at natural breath points; add then remove a “.” in Edit Lyrics to realign before a second edit.', ar: 'أصلح الكلمة المتعثرة أو الجسر الضعيف عبر Replace Section عند حدود التنفس، وأضف ثم احذف نقطة في Edit Lyrics لإعادة المحاذاة قبل أي جراحة ثانية.' } },
  { id: 'studio', title: { en: 'Comp & export in Studio 2.0, master', ar: 'التوليف والتصدير في Studio 2.0 والماسترنغ' },
    body: { en: 'Comp from Take Lanes, check timing (Shift-C), export 32-bit WAV / 12 stems outside the monthly cap, master to −14 LUFS ±0.5, ≤ −1.0 dBTP.', ar: 'ادمج أفضل المقاطع من Take Lanes، افحص التوقيت (Shift-C)، صدّر 32-bit WAV أو ١٢ مساراً خارج سقف التنزيل، وماستر عند −14 LUFS ±0.5 وسقف ≤ −1.0 dBTP.' } },
];

// The 6-Slot Style Box Algorithm, with curated chips obeying the 5 forbidden rules.
export const SLOTS = [
  { id: 'identity', n: 1,
    title: { en: 'Identity, era & place', ar: 'الهوية والحقبة والمكان' },
    hint: { en: 'A precise sub-genre anchored to an era or studio scene. Max two sub-influences, no artist names or non-allowed languages.', ar: 'نوع فرعي دقيق مقترن بحقبة أو مشهد استوديوي. مؤثران فرعيان كحد أقصى وبلا أسماء فنانين أو لغات غير مسموحة.' },
    placeholder: 'Late-90s neo-soul studio ballad, warm close-miked lead vocal',
    chips: ['Late-90s neo-soul studio ballad', '1960s intimate bossa nova lounge jazz', 'Small-ensemble vocal jazz', 'Late-70s tight studio funk', 'Intimate contemporary chamber pop ballad', 'Atmospheric slow romantic rock ballad', 'Modern Khaleeji orchestral pop', 'Modern Kuwaiti Sawt ballad', 'Egyptian art-pop'] },
  { id: 'pulse', n: 2,
    title: { en: 'Pulse, groove & bass-kick lock', ar: 'النبض والجيب الإيقاعي وقفل الباص بالركلة' },
    hint: { en: 'Describe rhythmic pocket, subdivision and bass-kick lock — never write a numeric BPM, specific key, or the word “live”.', ar: 'صِف الجيب الإيقاعي والتقسيم وقفل الباص بالركلة — يُمنع كتابة رقم BPM أو مفتاح موسيقي أو كلمة live.' },
    placeholder: 'unhurried adagio sway with behind-the-beat fretless bass locking softly with dry rimshot and kick',
    chips: ['unhurried adagio sway with behind-the-beat fretless bass locking softly with dry rimshot and kick', 'driving four-on-the-floor deep house kick locked with rolling sub-bass', 'heavy half-time trap pocket with crisp snare and sub-808 glide', 'laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass', 'unhurried brushed late-night sway', 'Saidi Maqsoum darabuka groove', 'double-headed Mirwas, resonant Teeran frame drums and polyrhythmic Tasfeeq hand-claps'] },
  { id: 'vocal', n: 3,
    title: { en: 'Vocal texture, mic & dialect', ar: 'ملمس الغناء والميكروفون واللهجة' },
    hint: { en: 'Texture, performance arc, mic placement & allowed language (Arabic, Egyptian, Khaleeji, Kuwaiti) — never state vocal gender.', ar: 'الملمس، حركة الأداء، موضع الميكروفون، واللغة المسموحة (عربي، مصري، خليجي، كويتي) — يُمنع ذكر جنس المغني.' },
    placeholder: 'breathy close-miked lead vocal, conversational dry verses opening into a soulful belted final chorus',
    chips: ['breathy close-miked lead vocal', 'warm expressive lead vocal', 'husky resonant vocal texture', 'gritty soulful rasp', 'conversational dry close-up verses opening into a soulful belted final chorus', 'close-miked with subtle slapback', 'wet backing harmonies wide in stereo', 'conversational Egyptian Arabic phrasing', 'expressive Kuwaiti Arabic vocal cadence', 'expressive Khaleeji Arabic phrasing', 'expressive Arabic vocal phrasing'] },
  { id: 'players', n: 4,
    title: { en: 'Kinetic players & 1–3 kHz ownership', ar: 'الآلات الحركية وملكية نطاق 1–3 kHz' },
    hint: { en: '3–5 instruments tied to physical playing verbs; never two lead instruments fighting the singer at once.', ar: '٣–٥ آلات مرتبطة بأفعال عزف فيزيائية؛ لا تتصادم آلتان قياديتان مع المغني في اللحظة ذاتها.' },
    placeholder: 'warm tremolo electric piano voicing extended minor ninths, clean muted electric guitar arpeggios, breathy flugelhorn answering vocal cadences in turnarounds',
    chips: ['warm tremolo electric piano voicing extended minor ninths and elevenths', 'clean muted electric guitar arpeggios', 'breathy flugelhorn answering vocal cadences in turnarounds', 'solo violin entering only in the middle break', 'close-miked felt piano', 'fingerpicked nylon guitar', 'expressive bowed solo violin with fluid portamento slides entering only in the middle break', 'fretless Arabic Oud', 'Qanun zither'] },
  { id: 'arc', n: 5,
    title: { en: 'Sectional arc & 2:30 guard', ar: 'القوس الديناميكي وحاجز الدقيقة 2:30' },
    hint: { en: 'Explicit energy contrast. Widen the last chorus through vocal delivery, not new dense instruments.', ar: 'تباين مقطعي صريح، ووسّع اللازمة الأخيرة عبر الأداء الصوتي لا بحشد آلات جديدة.' },
    placeholder: 'sparse exposed intro, dry narrow verse, gradual pre-chorus lift, wider final chorus via vocal delivery and stacked replies without added dense clutter',
    chips: ['sparse exposed intro, dry narrow verse, gradual pre-chorus lift, wider final chorus via vocal delivery and stacked replies without added dense clutter', 'restrained verses blooming into a full-band chorus', 'intimate start building to an anthemic final refrain'] },
  { id: 'spectral', n: 6,
    title: { en: 'v6 spectral compensation & ending', ar: 'التعويض الطيفي لـ v6 وقفل النهاية' },
    hint: { en: 'v6 loses 2–3.4 dB at 2–12 kHz. Close every dense prompt with an air/clarity clause and a resolved ending.', ar: 'يفقد v6 من 2 إلى 3.4 dB في نطاق 2–12 kHz. اختم كل أمر كثيف بجملة هواء ونقاء ونهاية محسومة.' },
    placeholder: 'vocal way up front, open defined low-mids, clear high-end air, crisp transients, controlled low end, stable tonal balance',
    chips: ['vocal way up front, open defined low-mids, clear high-end air, crisp transients, controlled low end, stable tonal balance', 'silky ribbon-mic highs', 'complete every written lyric before a resolved intimate outro', 'natural studio room sound, clear vocal focus'] },
];

export const SPECTRAL_CLAUSE = 'vocal way up front, open defined low-mids, clear high-end air, crisp transients, controlled low end, stable tonal balance';
export const FIREWALL_EXCLUDES = ['darbuka', 'tabla', 'riq', 'oriental percussion'];
export const KARAOKE_EXCLUDES = ['lead melody', 'solos', 'counter-melodies', 'vocal-like instrumental hooks'];
export const KARAOKE_PHRASE = 'accompaniment arrangement, minus-one backing bed, chordal comping only, open melodic center in upper midrange';

// Compound section headers — ready to insert into the Lyrics Box.
export const TAG_TEMPLATES = [
  '[Short Instrumental Intro | Felt Piano, Solo Cello | Unhurried Rubato Sway]',
  '[Verse 1 | Sparse Felt Piano, Nylon Guitar | Intimate Close Vocal]',
  '[Pre-Chorus | Gradual Lift | Breathy Rising Delivery]',
  '[Chorus | Soft Brush Drums, Unison Violins | Expressive Belted Lead]',
  '[Verse 2 | Walking Bass Enters | Conversational Delivery]',
  '[Bridge | Stripped Piano | Hushed Close Vocal]',
  '[Instrumental Break | Solo Violin | Portamento Slides]',
  '[Final Chorus | Full Band | Belted Stacked Harmonies]',
  '[Outro | Solo Felt Piano, Fading Cello | Intimate Whispered Cadence]',
  '[Lead Vocal]', '[Harmony Vocal]', '[Duet Vocals]',
  '[End]',
];

// Version-improvement playbook: symptom → first algorithmic action.
export const SYMPTOMS = [
  { id: 'word', icon: 'scalpel',
    title: { en: 'A mispronounced word or weak bridge in an otherwise great take', ar: 'كلمة منطوقة خطأ أو جسر ضعيف في مسار ممتاز' },
    steps: { en: ['Do not Cover. Open Song Editor → Edit Lyrics / Replace Section.', 'Match syllable count and stress positions of the replacement.', 'Select from the breath intake to the fade of the last sustained letter.', 'After the first merge apply the dot-trick: add “.” in Edit Lyrics, save, remove it, save — then do any second edit.'],
      ar: ['لا تستخدم Cover؛ افتح Song Editor ← Edit Lyrics / Replace Section.', 'طابق عدد المقاطع ومواقع النبر في البديل.', 'ظلّل من بداية أخذ النفس حتى تلاشي آخر حرف مد.', 'بعد الدمج الأول طبّق حيلة النقطة: أضف «.» واحفظ ثم احذفها واحفظ — قبل أي تعديل ثانٍ.'] },
    settings: [] },
  { id: 'dull', icon: 'sparkle',
    title: { en: 'Melody and arrangement are perfect, but the mix is dull or diction is unclear', ar: 'اللحن والتوزيع مثاليان لكن المزج باهت أو المخارج غير صافية' },
    steps: { en: ['Use Remaster before thinking of a re-arrangement via Cover.', 'Subtle for diction clarity; Normal to refresh the mix; High only to vary texture.'],
      ar: ['استخدم Remaster قبل التفكير في إعادة التوزيع عبر Cover.', 'Subtle لنقاء النطق، وNormal لإنعاش المزج، وHigh لتنويع الملمس فقط.'] },
    settings: ['Remaster: Subtle / Normal'] },
  { id: 'cover-drift', icon: 'compass',
    title: { en: 'A Cover drifts away from the original melody and loses structure', ar: 'نسخة Cover بعيدة عن اللحن الأصلي وتفقد هيكلها' },
    steps: { en: ['Confirm Variety = Off (0) — Variety causes melodic drift in covers.', 'Confirm Max Mode = On.', 'Then raise Audio Influence gradually, one step per pass.'],
      ar: ['تأكد أولاً أن Variety = Off (0) — تشغيله يسبب انجراف اللحن.', 'تأكد أن Max Mode = On.', 'ثم ارفع Audio Influence تدريجياً خطوة في كل تمريرة.'] },
    settings: ['Variety: Off', 'Max Mode: On', 'Audio Influence ↑'] },
  { id: 'cover-clone', icon: 'copy',
    title: { en: 'A Cover is a carbon copy of the source and refuses the new style', ar: 'نسخة Cover مستنسخة حرفياً وترفض الأسلوب الجديد' },
    steps: { en: ['Lower Audio Influence into the 15–35% range,', 'or raise Weirdness by one small step — change only one variable per pass.'],
      ar: ['اخفض Audio Influence إلى نطاق 15–35٪،', 'أو ارفع Weirdness خطوة صغيرة واحدة — متغير واحد فقط في كل تمريرة.'] },
    settings: ['Audio Influence: 15–35%', 'Weirdness +1 step'] },
  { id: 'generic', icon: 'dice',
    title: { en: 'Output is generic and too safe — or stiff and wooden', ar: 'المخرج نمطي وآمن أكثر من اللازم — أو جامد خشبي' },
    steps: { en: ['Generic: raise Weirdness slightly OR lower Style Influence slightly (only one), or do a first pass on v6-wild.', 'Wooden: lower Style Influence slightly or reduce adjective stacking in the prompt.'],
      ar: ['للنمطية: ارفع Weirdness قليلاً أو اخفض Style Influence قليلاً (أحدهما فقط) أو ابدأ بتمريرة على v6-wild.', 'للجمود: اخفض Style Influence قليلاً أو قلّص تكدس الصفات في النص.'] },
    settings: ['Weirdness ↑ or Style ↓', 'v6-wild first pass'] },
  { id: 'late', icon: 'wave',
    title: { en: 'Second half degrades after 2:30, or the ending is cut off', ar: 'تدهور وكتمة النصف الثاني بعد 2:30 أو نهاية مبتورة' },
    steps: { en: ['Cut ending: Extend from the last fully stable point (not the degraded last second), max 2–3 extends.', 'Muffled final chorus: trim it in Studio and run a Split-and-Rescue Cover (Audio 100%, empty Style, Weirdness 0%, Variety Off, Max On), then crossfade.', 'Persona bleed on extend: only extend after an [Instrumental Break].'],
      ar: ['للنهاية المبتورة: Extend من آخر نقطة استقرار كامل (لا من الثانية المتدهورة) وبحد أقصى ٢–٣ تمديدات.', 'للازمة الأخيرة المكتومة: قصّها في Studio ومررها كـ Split-and-Rescue Cover (Audio 100٪، Style فارغ، Weirdness 0٪، Variety Off، Max On) ثم ادمج بـ crossfade.', 'لنزيف الـ Persona عند التمديد: مدّد بعد [Instrumental Break] فقط.'] },
    settings: ['Audio 100%', 'Style: empty', 'Weirdness 0%', 'Variety Off', 'Max On'] },
  { id: 'voice-drift', icon: 'mic',
    title: { en: 'A saved Voice drifts in the big choruses', ar: 'انجراف بصمة الصوت المحفوظة في اللازمات الكبيرة' },
    steps: { en: ['One-click upgrade the Voice to the v6 Voice (new) engine.', 'Max Mode On, Audio Influence 75–85%, remove gender from the Style Box.', 'If drift persists, combine the Voice with your Custom Model.'],
      ar: ['رقِّ بصمتك بضغطة واحدة إلى محرك Voice (new) في v6.', 'Max Mode On وAudio Influence 75–85٪ واحذف الجنس من صندوق الأسلوب.', 'إذا استمر الانجراف، ادمج البصمة مع نموذجك المخصص Custom Model.'] },
    settings: ['Max Mode: On', 'Audio Influence: 75–85%', 'No gender in Style'] },
];

// Derivative tools: which one to reach for.
export const TOOLS = [
  { id: 'cover', name: 'Cover',
    input: { en: 'One finished track or an uploaded audio file.', ar: 'مسار مكتمل أو ملف صوتي مرفوع.' },
    behavior: { en: 'Keeps melody and core structure; reshapes genre, singer, arrangement or groove.', ar: 'يحفظ اللحن والهيكل ويعيد تشكيل النوع أو المغني أو التوزيع جذرياً.' },
    when: { en: 'Turn an uploaded Arabic demo into bossa nova or electronic soul while keeping the melody.', ar: 'تحويل ديمو عربي مرفوع إلى بوسا نوفا أو سول إلكتروني مع بقاء اللحن.' },
    personas: true },
  { id: 'recover', name: 'Re-cover / Recreate',
    input: { en: 'A generated/covered track, or a stem on the Studio timeline.', ar: 'مسار سبق توليده/تغطيته، أو ستيم على خط Studio الزمني.' },
    behavior: { en: 'Studio Cover always returns to the root recording; Recreate derives from the current audio on the track.', ar: 'في Studio يعود Cover دائماً للتسجيل الجذري، بينما Recreate يشتق من الصوت الحالي على المسار.' },
    when: { en: 'Iteratively develop an instrument stem, or polish a v6-wild take with a Re-cover on v6 (Audio 60–75%).', ar: 'التطوير التراكمي لستيم آلة، أو تلميع مخرج v6-wild بتمريرة Re-cover على v6 (Audio 60–75٪).' },
    personas: true },
  { id: 'remaster', name: 'Remaster',
    input: { en: 'One mature, finished track.', ar: 'مسار مكتمل ناضج اللحن والتوزيع.' },
    behavior: { en: 'Structure, lyrics, arrangement and length stay fixed; only balance and diction are refined.', ar: 'يُبقي الهيكل والكلمات والتوزيع والمدة ثابتة ويصقل التوازن ونقاء المخارج فقط.' },
    when: { en: 'Clean up a final mix without touching the arrangement.', ar: 'تحسين نقاء المزج النهائي دون المساس بالتوزيع.' },
    personas: false },
  { id: 'mashup', name: 'Mashup',
    input: { en: 'Two finished tracks (or multiple text sources in v6).', ar: 'مساران مكتملان (أو مصادر نصية متعددة في v6).' },
    behavior: { en: 'A neural collision that generates a third hybrid song — not a linear DJ blend. Personas locked.', ar: 'تصادم عصبي يولّد أغنية ثالثة هجينة — ليس مزج DJ خطياً. Personas مغلقة.' },
    when: { en: 'Vocal donor + rhythm donor at ~50%, or the Same-Song Mashup hack to densify studio clarity.', ar: 'مانح غناء + مانح إيقاع عند ~50٪، أو حيلة دمج الأغنية مع نفسها لتكثيف النقاء.' },
    personas: false },
  { id: 'inspo', name: 'Inspo',
    input: { en: 'A playlist of 3–4 songs including at least one of yours.', ar: 'قائمة من ٣–٤ أغانٍ تضم أغنية واحدة على الأقل من حسابك.' },
    behavior: { en: 'Extracts the playlist’s aesthetic fingerprint and writes a 100% new melody and structure.', ar: 'يستخلص البصمة الجمالية للقائمة ويؤلف لحناً وهيكلة جديدة ١٠٠٪.' },
    when: { en: 'New songs with a shared soul across one album, without cloning melodies.', ar: 'أغانٍ جديدة متجانسة الروح ضمن ألبوم واحد دون استنساخ اللحن.' },
    personas: true },
  { id: 'sample', name: 'Sample',
    input: { en: 'A 30-second slice from a track or upload.', ar: 'شريحة مدتها ٣٠ ثانية من مسار أو ملف مرفوع.' },
    behavior: { en: 'Uses the phrase or riff as a seed and builds an entirely new song around it. Personas locked.', ar: 'يتخذ الجملة أو الريف بذرة ويبني حولها أغنية جديدة بالكامل. Personas مغلقة.' },
    when: { en: 'Isolate a guitar phrase or hook from an unfinished take and grow a full song from it.', ar: 'عزل جملة جيتار أو لازمة من توليد غير مكتمل وبناء أغنية حولها.' },
    personas: false },
];

// Decision flow for picking a derivative tool.
export const TOOL_QUESTIONS = [
  { id: 'q1', q: { en: 'What do you want to keep?', ar: 'ماذا تريد أن تحفظ؟' },
    options: [
      { label: { en: 'Everything — just a cleaner mix', ar: 'كل شيء — فقط مزج أنقى' }, tool: 'remaster' },
      { label: { en: 'The melody — new genre, singer or groove', ar: 'اللحن — بنوع أو مغنٍ أو إيقاع جديد' }, tool: 'cover' },
      { label: { en: 'The vibe of a whole playlist, with a new melody', ar: 'روح قائمة كاملة بلحن جديد' }, tool: 'inspo' },
      { label: { en: 'One 30-second riff or hook', ar: 'جملة أو لازمة مدتها ٣٠ ثانية' }, tool: 'sample' },
      { label: { en: 'The best parts of two different tracks', ar: 'أفضل ما في مسارين مختلفين' }, tool: 'mashup' },
      { label: { en: 'A raw v6-wild take I want studio-polished', ar: 'نسخة v6-wild خام أريد صقلها استوديوياً' }, tool: 'recover' },
    ] },
];

export const MASTERING_CHAIN = [
  { en: 'De-reverb the separated vocal (BS-Roformer-Dereverb in UVR5).', ar: 'جفّف الصدى المدمج من الغناء المفصول (BS-Roformer-Dereverb في UVR5).' },
  { en: 'De-clipper to remove distorted peaks.', ar: 'إزالة القمم المشوهة (De-Clipper).' },
  { en: 'Dynamic Mid/Side EQ: −3 dB at 250 Hz in the mid, side HPF under 100 Hz, tame 3.2 kHz resonance.', ar: 'معادل Mid/Side ديناميكي: −3 dB عند 250 Hz في المنتصف، قطع الجوانب تحت 100 Hz، وكبح رنين 3.2 kHz.' },
  { en: 'Even-order tape harmonics.', ar: 'حقن توافقيات الشريط الزوجية.' },
  { en: 'Multiband compression (<120 Hz, 120 Hz–2.5 kHz, >2.5 kHz).', ar: 'ضغط متعدد النطاقات (‎<120 Hz، 120 Hz–2.5 kHz، ‎>2.5 kHz).' },
  { en: 'Widen side air above 8 kHz only.', ar: 'توسيع الهواء الجانبي فوق 8 kHz فقط.' },
  { en: 'True-peak limiter 8× at ≤ −1.0 dBTP, integrated −14.0 LUFS ±0.5.', ar: 'محدد قمة حقيقية 8× عند ≤ −1.0 dBTP وجهارة −14.0 LUFS ±0.5.' },
];
