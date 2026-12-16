// Curated Suno v6 Sonic Palettes: Genres, Guitar Kinds & Playing Styles,
// and Strings Sections & Bowing Styles — engineered around Kinetic ADSR
// Players, 1–3 kHz vocal pocket ownership, the Genre-Slot Firewall, and
// strict compliance with the 5 Forbidden Style Box rules (zero BPM, zero
// specific keys, zero vocal gender, zero "live", only Arabic/Egyptian/Khaleeji/Kuwaiti).

import { SPECTRAL_CLAUSE, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES, KARAOKE_PHRASE } from './knowledge.js';
import { composeSlots, mergeExclude } from './styleLint.js';

export const GENRE_GROUPS = [
  { id: 'all', en: 'All genres', ar: 'كل الأنواع' },
  { id: 'arabic', en: 'Arabic & Khaleeji', ar: 'عربي وخليجي' },
  { id: 'soul-pop', en: 'Soul, Pop & Jazz', ar: 'سول وبوب وجاز' },
  { id: 'rock-folk', en: 'Rock, Metal & Folk', ar: 'روك وميتال وفولك' },
  { id: 'electronic-score', en: 'Club, Hip-Hop & Score', ar: 'إلكتروني وهيب هوب وسينمائي' },
];

export const GENRE_PRESETS = [
  // Arabic, Khaleeji & Cross-Cultural
  {
    id: 'ar-west-ballad', group: 'arabic', route: 'firewall', family: 'polished', libCat: 'B09',
    name: { en: 'Arabic Chamber Ballad · Western Groove', ar: 'بالاد غربي حميمي بغناء عربي' },
    sub: { en: 'Firewall · felt piano, Western pocket, Arabic vocal', ar: 'جدار عزل · بيانو دافئ وجيب غربي وغناء عربي' },
    identity: 'Intimate contemporary chamber pop ballad',
    pulse: 'unhurried adagio sway with fretless bass locking softly with dry rimshot',
    basePlayers: ['close-miked felt piano'],
    arc: 'sparse dry verse opening into a wider vocal-driven final chorus',
    excludes: [...FIREWALL_EXCLUDES, 'autotune'],
    defaults: { guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'break-solo' },
  },
  {
    id: 'ar-west-neosoul', group: 'arabic', route: 'firewall', family: 'polished', libCat: 'B09',
    name: { en: 'Arabic Late-Night Neo-Soul', ar: 'نيو-سول ليلي بغناء عربي' },
    sub: { en: 'Firewall · Rhodes minor-9ths, deep R&B pocket', ar: 'جدار عزل · كوردات رودز وجيب R&B عميق' },
    identity: 'Late-90s neo-soul studio ballad',
    pulse: 'unhurried behind-the-beat rimshot locked with gliding fingerstyle bass',
    basePlayers: ['warm Rhodes voicing minor ninths'],
    arc: 'intimate dry verses opening into a wide soulful final chorus',
    excludes: [...FIREWALL_EXCLUDES, 'harsh distortion', 'EDM drop'],
    defaults: { guitarKind: 'clean-strat', guitarStyle: 'percussive-jazz', guitarWhere: 'turnarounds', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
  },
  {
    id: 'khaleeji-sawt', group: 'arabic', route: 'regional', family: 'acoustic', libCat: 'B11',
    name: { en: 'Kuwaiti Sawt & Khaleeji Orchestral', ar: 'صوت كويتي وخليجي أوركسترالي' },
    sub: { en: 'Mirwas, Teeran, Tasfeeq, Oud & lush Khaleeji strings', ar: 'مرواس وتيران وتصفيق وعود ووتريات خليجية' },
    identity: 'Authentic Kuwaiti Sawt and Khaleeji orchestral ballad',
    pulse: 'syncopated Khaleeji cycle on Mirwas, resonant Teeran and Tasfeeq claps locked with warm bass',
    basePlayers: ['expressive fretless Arabic Oud'],
    arc: 'poetic intimate verse blooming into a regal sweeping chorus with group replies',
    excludes: ['foreign accent', 'EDM supersaw', 'trap hi-hats', 'autotune'],
    defaults: { guitarKind: 'none', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'arabic-firqa', stringStyle: 'portamento', stringWhere: 'chorus-lift' },
  },
  {
    id: 'khaleeji-samri', group: 'arabic', route: 'regional', family: 'raw', libCat: 'B11',
    name: { en: 'Khaleeji Samri & Khabiti Groove', ar: 'سامري وخبيتي خليجي أصيل' },
    sub: { en: 'Hypnotic Khaleeji frame-drum bounce & warm Oud', ar: 'نبض الدفوف الخليجية المتمايل مع العود' },
    identity: 'Traditional-meets-modern Khaleeji Samri groove',
    pulse: 'hypnotic swaying Samri pulse with layered Teeran, Mirwas accents and warm bass lock',
    basePlayers: ['close-miked fretless Oud picking ornamental phrases'],
    arc: 'mesmerizing steady verse groove lifting into a celebratory unison-reply chorus',
    excludes: ['foreign accent', 'western country twang', 'heavy metal'],
    defaults: { guitarKind: 'none', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'arabic-firqa', stringStyle: 'unison-hook', stringWhere: 'turnarounds' },
  },
  {
    id: 'egypt-tarab', group: 'arabic', route: 'regional', family: 'acoustic', libCat: 'B10',
    name: { en: 'Modern Egyptian Tarab & Cairo Art-Pop', ar: 'طرب مصري حديث وآرت-بوب قاهري' },
    sub: { en: 'Warm Cairo acoustic ensemble & subtle Maqsoum', ar: 'فرقة قاهرية دافئة مع مقسوم راقٍ' },
    identity: 'Modern Cairo tarab art-pop ballad',
    pulse: 'unhurried Maqsoum groove on warm darbuka and riq locked with upright bass',
    basePlayers: ['resonant Qanun flourishes'],
    arc: 'intimate opening verse rising through tarab swells into a soaring refrain',
    excludes: ['foreign accent', 'robotic autotune', 'EDM drop'],
    defaults: { guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'intro-outro', stringSection: 'arabic-firqa', stringStyle: 'portamento', stringWhere: 'chorus-lift' },
  },

  // Soul, Pop, Jazz & Funk
  {
    id: 'neosoul-rnb', group: 'soul-pop', route: 'general', family: 'polished', libCat: 'A01',
    name: { en: 'Neo-Soul & Contemporary R&B', ar: 'نيو-سول وR&B معاصر' },
    sub: { en: 'Warm Wurlitzer, swung pocket, analog warmth', ar: 'وورليتزر دافئ وجيب متأرجح ودفء تناظري' },
    identity: 'Late-1990s analog neo-soul and R&B slow jam',
    pulse: 'laid-back swung pocket with crisp snare and round fingerstyle bass lock',
    basePlayers: ['warm Wurlitzer voicing ninth chords'],
    arc: 'close whispered verses opening into a stacked-harmony final chorus',
    excludes: ['autotune', 'harsh distortion', 'EDM drop', 'trap hi-hats'],
    defaults: { guitarKind: 'archtop', guitarStyle: 'percussive-jazz', guitarWhere: 'bed', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
  },
  {
    id: 'modern-pop', group: 'soul-pop', route: 'general', family: 'polished', libCat: 'A02',
    name: { en: 'Modern Alt-Pop & Midnight Dark Pop', ar: 'بوب حديث ودارك بوب ليلي' },
    sub: { en: 'Tight sub-bass, atmospheric analog synths, crisp hook', ar: 'صب-باص محكم وسينث دافئ ولازمة لامعة' },
    identity: 'Nocturnal contemporary alt-pop production',
    pulse: 'tight punchy kick locked with mono analog sub-bass and crisp rim-clicks',
    basePlayers: ['warm Juno analog synth pads'],
    arc: 'minimalist tense verse lifting into a wide vocal-driven final chorus',
    excludes: ['muddy low-mids', 'metal screaming', 'lo-fi crackle'],
    defaults: { guitarKind: 'chorus-clean', guitarStyle: 'palm-muted', guitarWhere: 'bed', stringSection: 'tape-hybrid', stringStyle: 'tremolo', stringWhere: 'chorus-lift' },
  },
  {
    id: 'jazz-bossa', group: 'soul-pop', route: 'general', family: 'acoustic', libCat: 'A10',
    name: { en: 'Vocal Jazz & 1960s Bossa Lounge', ar: 'جاز غنائي وبوسا نوفا كلاسيكية' },
    sub: { en: 'Brushed drums, upright bass, intimate small room', ar: 'طبول بالفرشاة وكونترباص وغرفة دافئة' },
    identity: '1960s intimate bossa nova and small-room vocal jazz',
    pulse: 'unhurried brushed snare syncopation locked with walking upright bass',
    basePlayers: ['close-miked grand piano comping altered chords'],
    arc: 'relaxed storytelling verses, brief middle dialogue and warm outro',
    excludes: ['EDM synth drop', 'autotune', 'brickwall compression'],
    defaults: { guitarKind: 'nylon', guitarStyle: 'percussive-jazz', guitarWhere: 'bed', stringSection: 'solo-cello', stringStyle: 'countermelody', stringWhere: 'intro-outro' },
  },
  {
    id: 'funk-disco', group: 'soul-pop', route: 'general', family: 'polished', libCat: 'A11',
    name: { en: '70s Studio Funk & Philly Disco Soul', ar: 'فانك استوديو وديسكو سول السبعينيات' },
    sub: { en: 'Ghost-note groove, elastic bassline, tape punch', ar: 'إيقاع فانك محكم وباص مطاطي ووتريات ديسكو' },
    identity: 'Late-1970s analog Philly disco-funk and classic soul',
    pulse: 'driving four-on-the-floor kick locked with syncopated fingerstyle bass',
    basePlayers: ['punchy Rhodes stabs'],
    arc: 'infectious tight verse groove lifting into a euphoric chorus',
    excludes: ['trap 808', 'autotune', 'metal distortion', 'muddy room'],
    defaults: { guitarKind: 'clean-strat', guitarStyle: 'funk-chops', guitarWhere: 'bed', stringSection: 'disco-soul', stringStyle: 'disco-stabs', stringWhere: 'chorus-lift' },
  },

  // Rock, Metal, Folk & Flamenco
  {
    id: 'indie-folk', group: 'rock-folk', route: 'general', family: 'acoustic', libCat: 'A12',
    name: { en: 'Indie Folk & Acoustic Chamber', ar: 'إندي فولك وأكوستيك حجرة' },
    sub: { en: 'Woody close mics, natural breath, organic dynamics', ar: 'ميكروفونات قريبة دافئة وديناميكا طبيعية' },
    identity: 'Intimate indie folk and acoustic chamber ballad',
    pulse: 'gentle breathing pulse with mallet tom swells and warm upright bass',
    basePlayers: ['soft felt upright piano'],
    arc: 'whisper-quiet solo verse blooming into a harmony-rich final refrain',
    excludes: ['electronic drums', 'EDM synths', 'autotune', 'heavy distortion'],
    defaults: { guitarKind: 'steel', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'quartet', stringStyle: 'pizzicato', stringWhere: 'intro-outro' },
  },
  {
    id: 'rock-anthem', group: 'rock-folk', route: 'general', family: 'raw', libCat: 'A04',
    name: { en: 'Atmospheric Rock & Alternative Anthem', ar: 'روك جوي وألترناتيف استوديوي' },
    sub: { en: 'Studio room drums, dynamic quiet-loud contrast', ar: 'طبول استوديو طبيعية وتباين درامي بين الهدوء والذروة' },
    identity: '1990s-inspired atmospheric alternative rock anthem',
    pulse: 'punchy studio-room drums locked tightly with warm picked P-bass',
    basePlayers: ['subtle Hammond organ pad'],
    arc: 'restrained moody verses exploding into a soaring wide final chorus',
    excludes: ['autotune', 'trap hi-hats', 'EDM synth drop'],
    defaults: { guitarKind: 'crunch', guitarStyle: 'blues-bends', guitarWhere: 'turnarounds', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
  },
  {
    id: 'symphonic-metal', group: 'rock-folk', route: 'general', family: 'heavy', libCat: 'A05',
    name: { en: 'Progressive & Symphonic Metal', ar: 'ميتال سيمفوني وبروغريسيف' },
    sub: { en: 'Tight double-kick precision + epic orchestral contrast', ar: 'دقة إيقاعية ثقيلة مع أوركسترا ملحمية' },
    identity: 'Modern progressive symphonic metal',
    pulse: 'rapid precision double-kick drums locked with articulate distorted bass',
    basePlayers: ['dramatic choir accents'],
    arc: 'tense syncopated verse riffs building into a towering final chorus',
    excludes: ['ukulele', 'lo-fi hiss', 'mumble rap', 'tropical synth'],
    defaults: { guitarKind: 'high-gain', guitarStyle: 'riff-hooks', guitarWhere: 'bed', stringSection: 'symphonic', stringStyle: 'staccato', stringWhere: 'chorus-lift' },
  },
  {
    id: 'flamenco-bolero', group: 'rock-folk', route: 'general', family: 'acoustic', libCat: 'A14',
    name: { en: 'Flamenco Nuevo & Acoustic Bolero', ar: 'فلامنكو حديث وبوليرو أكوستيك' },
    sub: { en: 'Cajón, palmas, woody acoustic fire & romance', ar: 'كاخون وتصفيق بالماس وعزف أكوستيك ناري' },
    identity: 'Passionate contemporary flamenco nuevo and acoustic bolero',
    pulse: 'expressive woody cajon, crisp palmas claps and fretless bass pocket',
    basePlayers: ['intimate acoustic piano'],
    arc: 'smoldering restrained verse rising into a fiery chorus climax',
    excludes: ['EDM supersaw', 'metal screaming', 'robotic autotune'],
    defaults: { guitarKind: 'flamenco', guitarStyle: 'rasgueado', guitarWhere: 'bed', stringSection: 'solo-violin-west', stringStyle: 'legato-swells', stringWhere: 'break-solo' },
  },

  // Club, Hip-Hop & Cinematic
  {
    id: 'hiphop-boombap', group: 'electronic-score', route: 'general', family: 'electronic', libCat: 'A06',
    name: { en: 'Soulful Boom Bap & Melodic Hip-Hop', ar: 'هيب هوب لحني وبوم باب روحي' },
    sub: { en: 'Dusty swung drums, warm sub, soulful Rhodes chords', ar: 'طبول مقرمشة وباص دافئ وكوردات رودز' },
    identity: 'Soulful analog boom bap and melodic hip-hop',
    pulse: 'unhurried swung MPC drum break locked with warm upright-and-sub bassline',
    basePlayers: ['mellow Rhodes electric piano'],
    arc: 'open-pocket verses for clear diction lifting into a melodic chorus',
    excludes: ['country pedal steel', 'EDM supersaw', 'stadium rock'],
    defaults: { guitarKind: 'archtop', guitarStyle: 'percussive-jazz', guitarWhere: 'bed', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'intro-outro' },
  },
  {
    id: 'deep-afro-house', group: 'electronic-score', route: 'general', family: 'electronic', libCat: 'A07',
    name: { en: 'Deep House, Afro House & Melodic Club', ar: 'ديب هاوس وأفرو هاوس وميلوديك كلوب' },
    sub: { en: 'Hypnotic four-on-the-floor pulse, organic percussion & warm sub', ar: 'نبض رباعي عميق مع إيقاعات عضوية وصب دافئ' },
    identity: 'Hypnotic sunset afro-deep house',
    pulse: 'driving four-on-the-floor kick locked with rolling sub-bass and shaker groove',
    basePlayers: ['warm analog synth swells'],
    arc: 'gradual build and stripped breakdown into a clean euphoric drop',
    excludes: ['country strumming', 'rock drum fills', 'harsh clipping'],
    defaults: { guitarKind: 'ambient-swell', guitarStyle: 'palm-muted', guitarWhere: 'turnarounds', stringSection: 'symphonic', stringStyle: 'tremolo', stringWhere: 'break-solo' },
  },
  {
    id: 'cinematic-score', group: 'electronic-score', route: 'general', family: 'acoustic', libCat: 'A17',
    name: { en: 'Cinematic Orchestral & Neo-Classical', ar: 'أوركسترا سينمائية ونيو-كلاسيك' },
    sub: { en: 'Concert-hall depth, felt piano & sweeping orchestra', ar: 'عمق قاعة أوركسترالية وبيانو حميمي' },
    identity: 'Modern neoclassical cinematic ballad',
    pulse: 'fluid rubato pulse anchored by resonant low bass and soft percussion',
    basePlayers: ['intimate felt piano'],
    arc: 'fragile theme swelling into a panoramic climax and hushed coda',
    excludes: ['trap hi-hats', 'lo-fi crackle', 'EDM synth drop', 'autotune'],
    defaults: { guitarKind: 'ambient-swell', guitarStyle: 'fingerpicked', guitarWhere: 'intro-outro', stringSection: 'symphonic', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
  },
];

// Guitar Kinds (physical instrument + tone character) -------------------------
export const GUITAR_KINDS = [
  { id: 'none', name: { en: 'No guitar', ar: 'بدون جيتار' }, tag: '', phrase: '' },
  { id: 'nylon', name: { en: 'Nylon Classical', ar: 'كلاسيك نايلون' }, tag: 'Nylon Guitar', phrase: 'close-miked nylon-string guitar' },
  { id: 'steel', name: { en: 'Steel Acoustic', ar: 'أكوستيك ستيل' }, tag: 'Acoustic Guitar', phrase: 'warm steel-string acoustic guitar' },
  { id: 'twelve-string', name: { en: '12-String Acoustic', ar: 'أكوستيك ١٢ وتراً' }, tag: '12-String Guitar', phrase: 'shimmering twelve-string acoustic guitar' },
  { id: 'flamenco', name: { en: 'Flamenco Cypress', ar: 'فلامنكو سيبرس' }, tag: 'Flamenco Guitar', phrase: 'percussive flamenco cypress guitar' },
  { id: 'clean-strat', name: { en: 'Clean Strat (Single-Coil)', ar: 'إلكتريك Strat نقي' }, tag: 'Clean Electric Guitar', phrase: 'glassy clean single-coil electric guitar' },
  { id: 'chorus-clean', name: { en: '80s Chorus Clean', ar: 'إلكتريك Chorus مخملي' }, tag: 'Chorus Guitar', phrase: 'lush chorus-soaked clean electric guitar' },
  { id: 'tele', name: { en: 'Twangy Telecaster', ar: 'إلكتريك Telecaster' }, tag: 'Telecaster Guitar', phrase: 'crisp twangy Telecaster electric guitar' },
  { id: 'archtop', name: { en: 'Hollowbody Jazz Archtop', ar: 'جاز Hollowbody دافئ' }, tag: 'Jazz Guitar', phrase: 'warm hollowbody jazz archtop guitar' },
  { id: 'crunch', name: { en: 'Warm Tube Overdrive', ar: 'أوفردرايف أنبوبي وبلوز' }, tag: 'Overdriven Guitar', phrase: 'warm tube-overdriven electric guitar' },
  { id: 'high-gain', name: { en: 'Dual-Amp High-Gain', ar: 'هاي-جين مزدوج ثقيل' }, tag: 'Heavy Guitars', phrase: 'tight dual-amp high-gain electric guitars' },
  { id: 'ambient-swell', name: { en: 'Volume Swell & Tape Delay', ar: 'تموجات مع Delay شريطي' }, tag: 'Swell Guitar', phrase: 'volume-swell electric guitar with tape delay' },
];

// Guitar Playing Styles (ADSR articulation) -----------------------------------
export const GUITAR_STYLES = [
  { id: 'fingerpicked', name: { en: 'Fingerpicked Arpeggios', ar: 'أربيجات أصابع حميمية' }, lead: false, cue: 'Delicate Arpeggios', phrase: 'playing delicate fingerpicked arpeggios' },
  { id: 'percussive-jazz', name: { en: 'Jazz / Neo-Soul Comping', ar: 'كوردات جاز ونيو-سول' }, lead: false, cue: 'Minor-9th Comping', phrase: 'voicing percussive minor-ninth chords' },
  { id: 'funk-chops', name: { en: 'Clipped 16th Funk Chops', ar: 'تقطيع فانك إيقاعي' }, lead: false, cue: 'Tight Funk Chops', phrase: 'locking clipped sixteenth-note funk chops' },
  { id: 'palm-muted', name: { en: 'Palm-Muted Pulse', ar: 'نبض مكتوم Palm-Mute' }, lead: false, cue: 'Palm-Muted Pulse', phrase: 'picking tight palm-muted pulse notes' },
  { id: 'open-strum', name: { en: 'Warm Brushed Strumming', ar: 'عزف إيقاعي مفتوح' }, lead: false, cue: 'Warm Strumming', phrase: 'strumming an open breathing rhythm' },
  { id: 'tremolo', name: { en: 'Vintage Amp-Tremolo Chords', ar: 'كوردات تريمولو كلاسيكية' }, lead: false, cue: 'Tremolo Chords', phrase: 'shimmering with slow amp-tremolo chords' },
  { id: 'rasgueado', name: { en: 'Flamenco Rasgueado & Golpe', ar: 'ضربات راسغيادو وفلامنكو' }, lead: true, cue: 'Fiery Rasgueado', phrase: 'driving fiery rasgueado strums and golpe taps' },
  { id: 'blues-bends', name: { en: 'Soulful Bends & Vibrato', ar: 'انحناءات بلوز تعبيرية' }, lead: true, cue: 'Soulful Bends', phrase: 'singing with expressive blues bends and vibrato' },
  { id: 'riff-hooks', name: { en: 'Syncopated Riffs & Octaves', ar: 'ريفات وخطافات أوكتاف' }, lead: true, cue: 'Syncopated Riff', phrase: 'driving punchy syncopated octave riffs' },
];

// Strings Sections (ensemble size & timbre) -----------------------------------
export const STRING_SECTIONS = [
  { id: 'none', name: { en: 'No strings', ar: 'بدون وتريات' }, tag: '', phrase: '', regionalPhrase: '' },
  { id: 'solo-violin-east', name: { en: 'Eastern / Arabic Solo Violin', ar: 'كمان شرقي منفرد تعبيري' }, tag: 'Solo Violin', phrase: 'expressive bowed solo violin', regionalPhrase: 'expressive tarab solo violin' },
  { id: 'solo-violin-west', name: { en: 'Chamber Solo Violin', ar: 'كمان غربي منفرد حميمي' }, tag: 'Solo Violin', phrase: 'close-miked chamber solo violin', regionalPhrase: 'close-miked chamber solo violin' },
  { id: 'solo-cello', name: { en: 'Warm Resonant Solo Cello', ar: 'تشيللو منفرد عميق' }, tag: 'Solo Cello', phrase: 'warm resonant solo cello', regionalPhrase: 'warm resonant solo cello' },
  { id: 'quartet', name: { en: 'Intimate String Quartet', ar: 'رباعي وتري حميمي' }, tag: 'String Quartet', phrase: 'close-miked woody string quartet', regionalPhrase: 'close-miked woody string quartet' },
  { id: 'chamber', name: { en: 'Lush Chamber Strings (8–12)', ar: 'وتريات حجرة دافئة' }, tag: 'Chamber Strings', phrase: 'lush warm chamber string section', regionalPhrase: 'lush warm chamber string section' },
  { id: 'arabic-firqa', name: { en: 'Arabic / Khaleeji Unison Violins', ar: 'فرقة كمنجات عربية/خليجية' }, tag: 'Unison Violins', phrase: 'sweeping unison violin ensemble', regionalPhrase: 'sweeping Arabic firqa unison violins' },
  { id: 'disco-soul', name: { en: '70s Philly-Soul Strings', ar: 'وتريات سول وديسكو 70s' }, tag: 'Disco Strings', phrase: 'bright 1970s Philly-soul string section', regionalPhrase: 'bright 1970s Philly-soul string section' },
  { id: 'symphonic', name: { en: 'Full Symphonic Strings', ar: 'أوركسترا وترية سينمائية' }, tag: 'Orchestral Strings', phrase: 'soaring symphonic string orchestra', regionalPhrase: 'soaring symphonic string orchestra' },
  { id: 'tape-hybrid', name: { en: 'Tape-Mellotron & Bowed Cellos', ar: 'ميلوترون شريطي وتشيللو مقوس' }, tag: 'Tape Strings', phrase: 'velvety tape-strings blended with warm bowed cellos', regionalPhrase: 'velvety tape-strings blended with warm bowed cellos' },
];

// Strings Playing / Bowing Styles ---------------------------------------------
export const STRING_STYLES = [
  { id: 'legato-swells', name: { en: 'Lush Legato Swells', ar: 'موجات ليغاتو ممتدة' }, lead: false, cue: 'Legato Swells', phrase: 'weaving lush legato swells' },
  { id: 'portamento', name: { en: 'Fluid Portamento & Slides', ar: 'انزلاقات بورتامينتو شرقية' }, lead: true, cue: 'Portamento Slides', phrase: 'with fluid portamento slides and grace-note turns' },
  { id: 'staccato', name: { en: 'Crisp Staccato / Spiccato', ar: 'نبض ستاكاتو قصير' }, lead: false, cue: 'Crisp Spiccato', phrase: 'driving a crisp spiccato short-bow ostinato' },
  { id: 'pizzicato', name: { en: 'Intimate Pizzicato Plucks', ar: 'قرص بيتزيكاتو رقيق' }, lead: false, cue: 'Pizzicato Plucks', phrase: 'playing delicate pizzicato finger-plucks' },
  { id: 'tremolo', name: { en: 'Shimmering Tremolo Tension', ar: 'تريمولو قوسي متصاعد' }, lead: false, cue: 'Tremolo Swell', phrase: 'building shimmering bow-tremolo tension' },
  { id: 'unison-hook', name: { en: 'Soaring Unison Octave Line', ar: 'خط لحني موحد بالأوكتاف' }, lead: true, cue: 'Soaring Unison Line', phrase: 'carrying a soaring unison octave line' },
  { id: 'countermelody', name: { en: 'Warm Low Counter-Melody', ar: 'خط لحني مضاد دافئ' }, lead: false, cue: 'Warm Counter-Line', phrase: 'tracing a warm low counter-melody' },
  { id: 'disco-stabs', name: { en: 'Syncopated Runs & Stabs', ar: 'قفزات أوكتاف إيقاعية' }, lead: true, cue: 'Octave String Runs', phrase: 'punctuating with syncopated octave runs' },
];

// Temporal placement in the mix (protects 1–3 kHz vocal intelligibility) -----
export const PLAYER_PLACEMENTS = [
  { id: 'bed', name: { en: 'Pocket bed throughout', ar: 'خلفية هادئة طوال الأغنية' }, scoped: false, suffix: '' },
  { id: 'turnarounds', name: { en: 'Answer vocal turnarounds', ar: 'يرد بين جمل المغني' }, scoped: true, suffix: 'answering vocal turnarounds' },
  { id: 'chorus-lift', name: { en: 'Enter on chorus lift', ar: 'يدخل لتوسيع اللازمة' }, scoped: true, suffix: 'entering on the chorus lift' },
  { id: 'break-solo', name: { en: 'Middle break solo (<75%)', ar: 'صولو الفاصل الأوسط فقط' }, scoped: true, suffix: 'entering only in the middle break' },
  { id: 'intro-outro', name: { en: 'Frame intro & outro', ar: 'في المقدمة والخاتمة فقط' }, scoped: true, suffix: 'framing the intro and outro' },
];

export const DEFAULT_PALETTE = {
  genre: '',
  guitarKind: 'none',
  guitarStyle: 'fingerpicked',
  guitarWhere: 'bed',
  stringSection: 'none',
  stringStyle: 'legato-swells',
  stringWhere: 'chorus-lift',
};

const byId = (list, id) => list.find((x) => x.id === id);

export function buildGuitarClause(palette = {}) {
  const kind = byId(GUITAR_KINDS, palette.guitarKind);
  if (!kind || kind.id === 'none') return '';
  const style = byId(GUITAR_STYLES, palette.guitarStyle) || GUITAR_STYLES[0];
  const where = byId(PLAYER_PLACEMENTS, palette.guitarWhere) || PLAYER_PLACEMENTS[0];
  return [kind.phrase, style.phrase, where.suffix].filter(Boolean).join(' ');
}

export function buildStringsClause(palette = {}, route = 'general', karaoke = false) {
  const sec = byId(STRING_SECTIONS, palette.stringSection);
  if (!sec || sec.id === 'none') return '';
  const style = byId(STRING_STYLES, palette.stringStyle) || STRING_STYLES[0];
  const where = byId(PLAYER_PLACEMENTS, palette.stringWhere) || PLAYER_PLACEMENTS[0];
  let base = route === 'regional' && sec.regionalPhrase ? sec.regionalPhrase : sec.phrase;
  if (karaoke) base = base.replace(/\bsolo\s+/gi, 'warm ');
  return [base, style.phrase, where.suffix].filter(Boolean).join(' ');
}

export function checkPaletteCollision(palette = {}, karaoke = false) {
  const gk = byId(GUITAR_KINDS, palette.guitarKind);
  const gs = byId(GUITAR_STYLES, palette.guitarStyle);
  const gw = byId(PLAYER_PLACEMENTS, palette.guitarWhere);
  const ss = byId(STRING_SECTIONS, palette.stringSection);
  const st = byId(STRING_STYLES, palette.stringStyle);
  const sw = byId(PLAYER_PLACEMENTS, palette.stringWhere);
  const hasG = gk && gk.id !== 'none';
  const hasS = ss && ss.id !== 'none';

  if (karaoke && ((hasG && gs?.lead) || (hasS && st?.lead) || (hasS && /^solo-/.test(ss.id)))) {
    return {
      en: 'Minus-one (-1) bed: switch solo/lead players to ensemble strings, comping, legato pads or pizzicato so the 1–3 kHz vocal pocket stays open.',
      ar: 'مسار مرافقة (-1): استبدل الآلات المنفردة وأساليب الصولو بفرقة وتريات أو كوردات أو ليغاتو ليبقى نطاق 1–3 kHz مفتوحاً للمطرب.',
    };
  }
  if (hasG && hasS && gs?.lead && st?.lead && !gw?.scoped && !sw?.scoped) {
    return {
      en: '1–3 kHz collision alert: both guitar and strings are set to unscoped lead roles. Scope one to “Answer vocal turnarounds” or “Middle break solo (<75%)”.',
      ar: 'تنبيه تصادم 1–3 kHz: الجيتار والوتريات كلاهما في دور قيادي مفتوح. قيد أحدهما بـ «يرد بين جمل المغني» أو «صولو الفاصل الأوسط فقط».',
    };
  }
  return null;
}

export function defaultVocalPhrase(song = {}) {
  if (song.karaoke) return KARAOKE_PHRASE;
  if (song.instrumental) return 'purely instrumental lead focus with expressive dynamic phrasing';
  // Strictly limited to the allowed languages: Arabic, Egyptian, Khaleeji, Kuwaiti.
  const dialectMap = {
    'ar-eg': 'conversational Egyptian Arabic phrasing',
    'ar-kw': 'expressive Kuwaiti Arabic vocal cadence',
    'ar-kh': 'expressive Khaleeji Arabic vocal cadence',
    'ar': 'expressive Arabic vocal phrasing',
  };
  const dialect = dialectMap[song.language] || dialectMap['ar'];
  if (song.duet) {
    return `close-miked contrasting two-singer duet, ${dialect}`;
  }
  return `close-miked intimate delivery, ${dialect}`;
}

export function applyPaletteToSong(song, palette = song.palette || DEFAULT_PALETTE, { resetVocal = true } = {}) {
  const preset = byId(GENRE_PRESETS, palette.genre);
  const nextRoute = preset ? preset.route : (song.route || 'general');
  const gClause = buildGuitarClause(palette);
  const sClause = buildStringsClause(palette, nextRoute, Boolean(song.karaoke));
  const curSlots = song.slots || {};

  const rawIdentity = preset ? preset.identity : (curSlots.identity || 'Contemporary studio ballad');
  const voiceLead = !song.instrumental && !song.karaoke && !/\b(duet|choir|vocal|vocalist|singer)\b/i.test(rawIdentity.slice(0, 110))
    ? (song.duet ? ', expressive two-voice duet' : ', close-miked lead vocal')
    : '';
  const identity = `${rawIdentity}${voiceLead}`;
  const pulse = preset ? preset.pulse : (curSlots.pulse || 'unhurried behind-the-beat bass and dry rimshot-kick pocket');
  const vocal = (!resetVocal && curSlots.vocal?.trim()) ? curSlots.vocal.trim() : defaultVocalPhrase({ ...song, route: nextRoute });
  const basePlayers = preset ? [...preset.basePlayers] : [];
  const players = [...basePlayers, gClause, sClause].filter(Boolean).join(', ') || curSlots.players || 'close-miked felt piano';
  const arc = preset ? preset.arc : (curSlots.arc || 'sparse intimate verse building into a wide vocal-driven final chorus');
  const spectral = SPECTRAL_CLAUSE;

  const slots = { identity, pulse, vocal, players, arc, spectral };
  const style = composeSlots(slots, Boolean(song.vocalsFirst));

  let exclude = preset ? '' : (song.exclude || '');
  if (preset?.excludes?.length) exclude = mergeExclude(exclude, preset.excludes);
  if (nextRoute === 'firewall') exclude = mergeExclude(exclude, FIREWALL_EXCLUDES);
  if (song.karaoke) exclude = mergeExclude(exclude, KARAOKE_EXCLUDES);

  return {
    palette: { ...DEFAULT_PALETTE, ...palette },
    slots,
    style,
    exclude,
    route: nextRoute,
    family: preset?.family || song.settings?.family || 'polished',
  };
}

// Injects or replaces just a single instrument clause (guitar or strings) inside
// an existing free-text Style Box brief without destroying the rest of the brief.
export function injectInstrumentClause(currentStyle = '', clause = '', kind = 'guitar') {
  const cleanClause = clause.trim().replace(/[;.,]+$/, '');
  if (!cleanClause) return currentStyle;
  const trimmed = currentStyle.trim();
  if (!trimmed) return `${cleanClause.charAt(0).toUpperCase() + cleanClause.slice(1)}; ${SPECTRAL_CLAUSE}.`;

  const sentences = trimmed.replace(/\.$/, '').split(/;\s*/).map((s) => s.trim()).filter(Boolean);
  const re = kind === 'guitar'
    ? /\b(?:close-miked |warm |shimmering |percussive |glassy |lush |crisp |tight )?(?:nylon-string|steel-string|twelve-string|flamenco cypress|clean single-coil|chorus-soaked clean|twangy telecaster|hollowbody jazz archtop|tube-overdriven|dual-amp high-gain|volume-swell|fingerpicked nylon)[^,;.]*\bguitar[s]?[^;.]*/i
    : /\b(?:expressive bowed solo violin|expressive tarab solo violin|close-miked chamber solo violin|warm resonant solo cello|close-miked woody string quartet|lush warm chamber string section|sweeping (?:arabic firqa )?unison violin(?:s| ensemble| choir)|bright 1970s philly-soul (?:octave )?string section|soaring symphonic string orchestra|wide soaring symphonic string orchestra|velvety (?:analog )?tape-strings)[^;.]*/i;

  for (let i = 0; i < sentences.length; i++) {
    if (re.test(sentences[i])) {
      sentences[i] = sentences[i].replace(re, cleanClause);
      return `${sentences.join('; ')}.`;
    }
  }
  const insertAt = sentences.length >= 2 ? sentences.length - 1 : sentences.length;
  sentences.splice(insertAt, 0, cleanClause);
  return `${sentences.join('; ')}.`;
}

// Generates ready-to-insert compound Lyrics Box meta-tags tailored to the song's chosen Guitar & Strings.
export function paletteSectionTags(palette = {}) {
  const gk = byId(GUITAR_KINDS, palette.guitarKind);
  const gs = byId(GUITAR_STYLES, palette.guitarStyle);
  const ss = byId(STRING_SECTIONS, palette.stringSection);
  const st = byId(STRING_STYLES, palette.stringStyle);
  const hasG = gk && gk.id !== 'none';
  const hasS = ss && ss.id !== 'none';
  const tags = [];

  if (hasG && palette.guitarWhere === 'intro-outro') {
    tags.push(`[Short Instrumental Intro | ${gk.tag} | ${gs?.cue || 'Unhurried Sway'}]`);
  } else if (hasS && palette.stringWhere === 'intro-outro') {
    tags.push(`[Short Instrumental Intro | ${ss.tag} | ${st?.cue || 'Rubato Swell'}]`);
  }
  if (hasG) {
    tags.push(`[Verse 1 | Sparse ${gk.tag} | Intimate Close Vocal]`);
  }
  if (hasS && (palette.stringWhere === 'chorus-lift' || palette.stringWhere === 'bed')) {
    const pair = hasG && palette.guitarWhere !== 'break-solo' ? `${ss.tag}, ${gk.tag}` : ss.tag;
    tags.push(`[Chorus | ${pair} | Expressive Belted Lead]`);
  } else if (hasG && palette.guitarWhere === 'chorus-lift') {
    tags.push(`[Chorus | ${gk.tag}, Full Rhythm | Expressive Lead]`);
  }
  if (hasS && palette.stringWhere === 'break-solo') {
    tags.push(`[Instrumental Break | ${ss.tag} | ${st?.cue || 'Expressive Solo'}]`);
  } else if (hasG && palette.guitarWhere === 'break-solo') {
    tags.push(`[Instrumental Break | ${gk.tag} | ${gs?.cue || 'Expressive Solo'}]`);
  } else if (hasS) {
    tags.push(`[Instrumental Break | ${ss.tag} | ${st?.cue || 'Melodic Feature'}]`);
  }
  return tags;
}

// Smart Prompt Library filter presets for Guitars, Strings, and Genres --------
export const LIBRARY_SONIC_FILTERS = [
  { id: '', en: 'All 800', ar: 'كل الـ٨٠٠', match: () => true },
  { id: 'ar-khaleeji', en: 'Arabic & Khaleeji', ar: 'عربي وخليجي', match: (p) => ['A03', 'B09', 'B10', 'B11'].includes(p.cat) },
  { id: 'g-acoustic', en: 'Nylon & Acoustic Guitar', ar: 'جيتار نايلون وأكوستيك', match: (p) => /\b(nylon|acoustic guitar|fingerpicked|flamenco|rasgueado|classical guitar)\b/i.test(p.text) },
  { id: 'g-electric', en: 'Clean, Jazz & Funk Guitar', ar: 'جيتار إلكتريك وجاز وفانك', match: (p) => /\b(telecaster|strat|chorus[- ]pedal|hollowbody|archtop|clean[a-z -]*guitar|funk[a-z -]*guitar|muted[a-z -]*guitar|tremolo[a-z -]*guitar)\b/i.test(p.text) },
  { id: 'g-heavy', en: 'Overdrive & Heavy Riffs', ar: 'جيتار روك وميتال وريفات', match: (p) => /\b(overdriv|distort|dual-amp|high-gain|riff|fuzz|power chord|crunch)\b/i.test(p.text) && /\bguitar/i.test(p.text) },
  { id: 's-solo', en: 'Solo Violin & Cello', ar: 'كمان وتشيللو منفرد', match: (p) => /\b(solo violin|solo cello|portamento|bowed cello|cello swell|fiddle)\b/i.test(p.text) },
  { id: 's-ensemble', en: 'Chamber & Orchestral Strings', ar: 'رباعي وأوركسترا وتريات', match: (p) => /\b(string orchestra|string section|string quartet|orchestral strings|chamber strings|unison violins|violin ensemble|pizzicato|spiccato|symphonic strings)\b/i.test(p.text) },
  { id: 'minus-one', en: 'Minus-One (-1) Beds', ar: 'مسارات مرافقة (-1)', match: (p) => p.cat === 'B19' || /minus-one|backing bed/i.test(p.text) },
];
