// Calibrated Suno V6 Studio Blueprint & Prompt Architect Taxonomy
// Distilled from suno_v6_calibrated_taxonomy.json (schema_version: "2.0.0-suno-v6-calibrated")
// and harmonized with the 5 strict Forbidden Style Box rules:
//   1. Zero numeric BPM
//   2. Zero specific musical keys, scales, or maqam names
//   3. Zero vocal gender or gendered registers
//   4. Zero word "live"
//   5. Only Arabic, Egyptian, Khaleeji, and Kuwaiti language/dialect tokens

import { FIREWALL_EXCLUDES, KARAOKE_EXCLUDES, KARAOKE_PHRASE } from './knowledge.js';
import { scrubForbiddenStyle, mergeExclude, cleanExclude, splitExclude } from './styleLint.js';
import { buildGuitarClause, buildStringsClause } from './palettes.js';

export const TAXONOMY_VERSION = '2.0.0-suno-v6-calibrated';
export const MANDATORY_PROPOSALS_COUNT = 3;

export const COMPLEXITY_TIERS = [
  {
    id: 'beginner',
    label: { en: 'Beginner', ar: 'مبتدئ' },
    desc: { en: 'Core genre, non-BPM pulse, 1–10 energy arc & firewall', ar: 'النوع الأساسي، النبض بلا BPM، قوس الطاقة وجدار العزل' },
    modules: ['core'],
  },
  {
    id: 'expert',
    label: { en: 'Expert', ar: 'خبير' },
    desc: { en: 'Core + Sound & Production (adaptive spectral mix) + Vocals', ar: 'الأساس + الصوت والإنتاج (المزج الطيفي التكيفي) + الغناء' },
    modules: ['core', 'sound_and_production', 'vocals'],
  },
  {
    id: 'pro',
    label: { en: 'Pro', ar: 'محترف Pro' },
    desc: { en: 'All 7 studio modules: Groove, Bass, Safe Harmony & Ear-Candy', ar: 'كل الوحدات السبع: الإيقاع، الباص، الهارموني الآمن والفضاء' },
    modules: ['core', 'sound_and_production', 'rhythm_and_groove', 'bass_and_tone', 'harmony_and_form', 'ear_candy_and_space', 'vocals'],
  },
];

export const ADAPTIVE_SPECTRAL_CLAUSES = {
  profile_a_warm_acoustic: {
    id: 'profile_a_warm_acoustic',
    short: 'Profile A',
    label: { en: 'Warm Acoustic & Ribbon Air', ar: 'أكوستيك دافئ وهواء شريطي (A)' },
    clause: 'vocal way up front, open low-mids, silky ribbon-mic highs, natural studio room depth',
  },
  profile_b_tight_funk: {
    id: 'profile_b_tight_funk',
    short: 'Profile B',
    label: { en: 'Tight Funk & Punchy Transients', ar: 'فانك محكم ونبضات حادة (B)' },
    clause: 'dry foregrounded vocal, punchy transient definition, separated low-mids, tight low end',
  },
  profile_b_funk_strings: {
    id: 'profile_b_funk_strings',
    short: 'Profile B+',
    label: { en: 'Funk + Controlled Silky Strings', ar: 'فانك مع وتريات حريرية منضبطة (B+)' },
    clause: 'dry foregrounded vocal, uncluttered midrange, silky controlled string highs, tight low end',
  },
  profile_c_dense_balanced: {
    id: 'profile_c_dense_balanced',
    short: 'Profile C',
    label: { en: 'Dense Balanced Sub & Midrange', ar: 'مزيج كثيف متوازن وصب منضبط (C)' },
    clause: 'clear vocal focus, uncluttered midrange, controlled sub-bass, consistent mix balance',
  },
};

export const QUICK_STUDIO_CORES = [
  {
    id: 'brass_funk_unison_violins',
    label: {
      en: '70s Theatrical Brass-Funk + Kinetic Unison Violins',
      ar: 'فانك نحاسيات السبعينيات + كمنجات استوديو حركية موحدة',
    },
    exclude: 'darbuka, tabla, riq, oriental percussion',
    model: 'v6-wild',
    scenario: 'S5_ORGANIC_GRIT',
    route: 'firewall',
    mixProfile: 'profile_b_funk_strings',
    palette: { genre: 'funk-disco', guitarKind: 'clean-strat', guitarStyle: 'funk-chops', guitarWhere: 'bed', stringSection: 'disco-soul', stringStyle: 'disco-stabs', stringWhere: 'turnarounds' },
    blueprint: {
      genre: 'Funk', subgenre: 'Late-70s Theatrical Brass-Funk', pulse: 'locked_mid_tempo', energy: 8,
      moods: ['Funky', 'Confident', 'Dramatic'], productionStyle: 'Analog / Vintage', mixMaster: 'Clean Transients',
      instruments: ['Tight Studio Horns', 'Clavinet'], drums: ['Dry punchy studio funk kit'], groove: ['Syncopated bounce'],
      bass: ['Syncopated sixteenth-note slap bass locked with kick'], keys: ['Retro poly keys'],
      harmony: ['Suspended chord tension resolving on downbeat'], form: ['Post-chorus instrumental trading break'],
      earCandy: ['Sharp spiccato string stabs & portamento slides'], space: ['Tight room ambience'],
    },
  },
  {
    id: 'late_90s_neosoul_rnb',
    label: {
      en: 'Late-90s Neo-Soul R&B + Rhodes & Clean Guitar',
      ar: 'نيو-سول R&B أواخر التسعينيات + رودز وجيتار نقي',
    },
    exclude: 'darbuka, tabla, harsh distortion, heavy hall reverb',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'firewall',
    mixProfile: 'profile_a_warm_acoustic',
    palette: { genre: 'ar-west-neosoul', guitarKind: 'clean-strat', guitarStyle: 'percussive-jazz', guitarWhere: 'turnarounds', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'R&B', subgenre: 'Late-90s Neo-Soul', pulse: 'laid_back_pocket', energy: 4,
      moods: ['Intimate', 'Warm', 'Smooth'], productionStyle: 'Analog / Vintage', mixMaster: 'Warm & Rounded',
      instruments: ['Rhodes', 'Rimshots'], drums: ['Tight ghost snares'], groove: ['Laid-back pocket'],
      bass: ['Warm fingered electric bass'], keys: ['Warm ninth Rhodes chord comping'],
      harmony: ['Lush extended ninth and eleventh chords'], form: ['Strong verse / chorus contrast'],
      earCandy: ['Call-and-response motifs darting into vocal gaps'], space: ['Short plate reverb'],
    },
  },
  {
    id: 'khaleeji_rumba_nylon_violin',
    label: {
      en: 'Acoustic Rumba Fusion + Nylon Guitar & Portamento Violin',
      ar: 'رومبا أكوستيك هجينة + جيتار نايلون وكمان بورتامينتو',
    },
    exclude: 'electronic drums, harsh synth lead, autotune',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'general',
    mixProfile: 'profile_a_warm_acoustic',
    palette: { genre: 'flamenco-bolero', guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'break-solo' },
    blueprint: {
      genre: 'Rumba & Bolero', subgenre: 'Acoustic Rumba Fusion', pulse: 'measured_walking', energy: 6,
      moods: ['Romantic', 'Warm', 'Sensual'], productionStyle: 'Acoustic / Natural', mixMaster: 'Dry & Upfront',
      instruments: ['Congas', 'Fretless Bass'], drums: ['Brushed studio rimshot kit'], groove: ['Syncopated bounce'],
      bass: ['Woody walking upright bass'], keys: ['Close-miked felt piano voicings'],
      harmony: ['Bittersweet modal cadence'], form: ['Post-chorus instrumental trading break'],
      earCandy: ['Fill-ins and turnarounds'], space: ['Front / back depth contrast'],
    },
  },
  {
    id: 'motown_60s_soul_studio',
    label: {
      en: '1960s Motown Studio Soul + Tambourine Backbeat & Horns',
      ar: 'سول استوديو موتاون الستينيات + دف خلفي ونحاسيات',
    },
    exclude: 'darbuka, tabla, modern trap hats, autotune',
    model: 'v6-wild',
    scenario: 'S5_ORGANIC_GRIT',
    route: 'firewall',
    mixProfile: 'profile_b_tight_funk',
    palette: { genre: 'funk-disco', guitarKind: 'tele', guitarStyle: 'funk-chops', guitarWhere: 'bed', stringSection: 'chamber', stringStyle: 'unison-hook', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'Soul', subgenre: '1960s Motown Studio Soul', pulse: 'brisk_driving', energy: 7,
      moods: ['Uplifting', 'Soulful', 'Retro'].filter((x) => x !== 'Soulful').concat(['Groovy']),
      productionStyle: 'Tape Saturated', mixMaster: 'Tape Glue',
      instruments: ['Tambourine', 'Horns'], drums: ['Stomp + clap layer'], groove: ['Driving train-like motion'],
      bass: ['Warm fingered electric bass'], keys: ['Warm ninth Rhodes chord comping'],
      harmony: ['Luminous open triad and ninth voicings'], form: ['Hook-first arrangement'],
      earCandy: ['Call-and-response motifs darting into vocal gaps'], space: ['Short plate reverb'],
    },
  },
  {
    id: 'chamber_tango_art_pop',
    label: {
      en: 'Modern Chamber Tango Art-Pop + Bandoneon & Marcato Strings',
      ar: 'تانغو حجرة آرت-بوب حديث + باندونيون ووتريات حادة',
    },
    exclude: 'darbuka, tabla, EDM risers, autotune',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'firewall',
    mixProfile: 'profile_c_dense_balanced',
    palette: { genre: 'ar-west-ballad', guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'intro-outro', stringSection: 'quartet', stringStyle: 'staccato', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'Tango / Chamber Pop', subgenre: 'Chamber Pop', pulse: 'locked_mid_tempo', energy: 7,
      moods: ['Dramatic', 'Tense', 'Mysterious'], productionStyle: 'Orchestral Hybrid', mixMaster: 'Dynamic (less limited)',
      instruments: ['Bandoneon', 'Upright Bass'], drums: ['Brushed studio rimshot kit'], groove: ['Stop-and-go dynamics'],
      bass: ['Woody walking upright bass'], keys: ['Close-miked felt piano voicings'],
      harmony: ['Dramatic half-step cadence tension'], form: ['Cinematic narrative arc'],
      earCandy: ['Sharp spiccato string stabs & portamento slides'], space: ['Front / back depth contrast'],
    },
  },
  {
    id: 'orchestral_felt_piano_ballad',
    label: {
      en: 'Orchestral Pop Ballad + Close-Miked Felt Piano & Studio Strings',
      ar: 'بالاد بوب أوركسترالي + بيانو لباد حميمي ووتريات استوديو',
    },
    exclude: 'electronic drums, synth bass, autotune, distortion',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'firewall',
    mixProfile: 'profile_a_warm_acoustic',
    palette: { genre: 'ar-west-ballad', guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'symphonic', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'Pop', subgenre: 'Orchestral Pop Ballad', pulse: 'rubato_to_steady', energy: 5,
      moods: ['Intimate', 'Bittersweet', 'Tender'], productionStyle: 'Acoustic / Natural', mixMaster: 'Upfront Vocals',
      instruments: ['Felt Piano', 'Cello'], drums: ['Brushed studio rimshot kit'], groove: ['Laid-back pocket'],
      bass: ['Woody walking upright bass'], keys: ['Close-miked felt piano voicings'],
      harmony: ['Luminous open triad and ninth voicings'], form: ['Big payoff chorus'],
      earCandy: ['Fill-ins and turnarounds'], space: ['Ducked reverb clarity'],
    },
  },
  {
    id: 'modern_nu_funk_disco',
    label: {
      en: 'Modern Nu-Funk Disco Pop + Octave Bass & Clean Guitar Chops',
      ar: 'نو-فانك ديسكو بوب حديث + باص أوكتاف وتقطيع جيتار نقي',
    },
    exclude: 'darbuka, tabla, riq, muddy hall reverb',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'firewall',
    mixProfile: 'profile_b_tight_funk',
    palette: { genre: 'funk-disco', guitarKind: 'clean-strat', guitarStyle: 'funk-chops', guitarWhere: 'bed', stringSection: 'disco-soul', stringStyle: 'disco-stabs', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'Funk', subgenre: 'Modern Nu-Funk', pulse: 'locked_mid_tempo', energy: 8,
      moods: ['Groovy', 'Bouncy', 'Confident'], productionStyle: 'Radio-Clean / Modern', mixMaster: 'Tight Low-End',
      instruments: ['Clavinet', 'Punchy Kick'], drums: ['Punchy four-on-the-floor'], groove: ['Straight dance groove'],
      bass: ['Slap attack bass'], keys: ['Glossy pluck layers'],
      harmony: ['Extended jazz chords'], form: ['Hook-first arrangement'],
      earCandy: ['Call-and-response motifs darting into vocal gaps'], space: ['Tight room ambience'],
    },
  },
  {
    id: 'deep_house_sunset',
    label: {
      en: 'Deep House Sunset + Warm Analog Pads & Tight Sub',
      ar: 'ديب هاوس غروبي دافئ + وسائد تناظرية وصب محكم',
    },
    exclude: 'harsh distortion, acoustic rock drums, screaming vocals',
    model: 'v6',
    scenario: 'S1_TEXT_BLUEPRINT',
    route: 'general',
    mixProfile: 'profile_c_dense_balanced',
    palette: { genre: 'deep-afro-house', guitarKind: 'ambient-swell', guitarStyle: 'palm-muted', guitarWhere: 'turnarounds', stringSection: 'none', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
    blueprint: {
      genre: 'House', subgenre: 'Deep House', pulse: 'locked_mid_tempo', energy: 6,
      moods: ['Hypnotic', 'Warm', 'Breezy'], productionStyle: 'Programmed / Tight', mixMaster: 'Sidechain Pump',
      instruments: ['Shaker', 'Analog Synth'], drums: ['Punchy four-on-the-floor'], groove: ['Straight dance groove'],
      bass: ['Rolling subline'], keys: ['Warm analog pads'],
      harmony: ['Lush extended ninth and eleventh chords'], form: ['Long build + release'],
      earCandy: ['Reverse FX swells'], space: ['Wide stereo image'],
    },
  },
];

// Module 1: CORE --------------------------------------------------------------
export const TAXONOMY_GENRES = [
  'Pop', 'Indie', 'Alternative', 'R&B', 'Soul', 'Funk', 'Disco', 'Jazz', 'Blues', 'Folk', 'Rock',
  'Classical', 'Cinematic', 'Rumba & Bolero', 'Khaleeji & Kuwaiti', 'Egyptian Tarab & Art-Pop',
  'World', 'Acoustic Ballad', 'Tango / Chamber Pop', 'House', 'Dance', 'Techno', 'Trance',
  'EDM', 'Electro', 'Drum & Bass', 'Dubstep', 'Breakbeat', '2-Step Garage', 'Jungle', 'Hard Dance',
  'Hip-Hop', 'Metal', 'Punk', 'Country', 'Ambient', 'Lo-fi', 'Chillout', 'Synthwave', 'Vaporwave',
  'Chiptune', 'Reggae', 'Reggaeton', 'Afrobeats', 'Amapiano', 'Modern Dance-Pop', 'Bright Synth-Pop',
  'Gospel', 'Experimental',
];

export const SUBGENRES_MAP = {
  Pop: ['Indie Pop', 'Orchestral Pop Ballad', 'Art-Pop', 'Synth-Pop', 'Acoustic Studio Pop', 'Chamber Pop', 'Nu-Disco Pop'],
  'R&B': ['Late-90s Neo-Soul', 'Contemporary Studio R&B', 'Alternative R&B', 'Quiet Storm Ballad'],
  Soul: ['1960s Motown Studio Soul', '70s Orchestral Soul', 'Retro Analog Soul', 'Jazz-Soul'],
  Funk: ['Late-70s Theatrical Brass-Funk', 'Modern Nu-Funk', 'Jazz-Funk', 'Slap-Bass Boogie Funk'],
  'Rumba & Bolero': ['Acoustic Rumba Fusion', 'Studio Bossa Nova', 'Modern Electro-Tango', 'Acoustic Bolero'],
  'Khaleeji & Kuwaiti': ['Kuwaiti Sawt Orchestral Ballad', 'Khaleeji Samri Groove', 'Modern Khaleeji Studio Pop', 'Khaleeji Khabiti Percussion Groove'],
  'Egyptian Tarab & Art-Pop': ['Modern Egyptian Tarab Ballad', 'Egyptian Chamber Art-Pop', 'Acoustic Maqsoum Studio Song'],
  Rock: ['Slow Atmospheric Studio Rock Ballad', 'Indie Rock', 'Blues-Inflected Soft Rock', 'Post-Rock'],
  Jazz: ['Cool Brushed Studio Jazz', 'Jazz-Pop Crossover', 'Modal Lounge Jazz', 'Chamber Jazz'],
  Cinematic: ['Hybrid Orchestral Score', 'Intimate Felt-Piano Drama', 'Suspense Pulse', 'Sweeping Studio Strings'],
  House: ['Deep House', 'Analog Filter House', 'Melodic House', 'Organic House'],
  'Lo-fi': ['Lo-fi Study Beats', 'Warm Tape Chillhop', 'Dusty Rhodes Beat'],
};

export const VOCAL_DIALECT_CONTEXTS = [
  {
    id: 'egyptian_cairene',
    langCode: 'ar-eg',
    label: { en: 'Egyptian Arabic (Connected Phrasing)', ar: 'مصري (أداء متصل سلس)' },
    slot4Token: 'conversational Egyptian Arabic phrasing',
    firewall: 'darbuka, tabla, riq, oriental percussion',
  },
  {
    id: 'kuwaiti_cadence',
    langCode: 'ar-kw',
    label: { en: 'Kuwaiti Arabic (Expressive Cadence)', ar: 'كويتي (قفلات وتعبير أصيل)' },
    slot4Token: 'expressive Kuwaiti Arabic vocal cadence',
    firewall: 'darbuka, mizmar, Egyptian street percussion',
  },
  {
    id: 'khaleeji_cadence',
    langCode: 'ar-kh',
    label: { en: 'Khaleeji Arabic (Expressive Cadence)', ar: 'خليجي (نبر وقفلات خليجية)' },
    slot4Token: 'expressive Khaleeji Arabic vocal cadence',
    firewall: 'darbuka, mizmar, Egyptian street percussion',
  },
  {
    id: 'msa_fusha',
    langCode: 'ar',
    label: { en: 'Poetic Arabic (Clear Art-Pop Diction)', ar: 'عربي فصيح غنائي (مخارج صافية)' },
    slot4Token: 'clear poised Arabic diction',
    firewall: 'darbuka, tabla, street percussion',
  },
  {
    id: 'neutral_instrumental',
    langCode: 'ar',
    label: { en: 'Neutral / Instrumental (No Dialect Cue)', ar: 'محايد / موسيقى فقط (بلا إشارة لهجة)' },
    slot4Token: '',
    firewall: '',
  },
];

export const MOOD_RECOMMENDED_CAP = 3;
export const MOOD_OPTIONS = [
  'Uplifting', 'Happy', 'Confident', 'Energetic', 'Romantic', 'Melancholic', 'Dark', 'Dreamy',
  'Chill', 'Aggressive', 'Nostalgic', 'Epic', 'Euphoric', 'Hopeful', 'Bittersweet', 'Sensual',
  'Playful', 'Funky', 'Groovy', 'Bouncy', 'Cinematic', 'Mysterious', 'Tense', 'Serene',
  'Calm', 'Sad', 'Poignant', 'Intimate', 'Raw', 'Gritty', 'Smooth', 'Warm', 'Bright', 'Cold',
  'Futuristic', 'Retro', 'Hypnotic', 'Haunting', 'Spiritual', 'Triumphant', 'Motivational',
  'Dramatic', 'Quirky', 'Minimal', 'Lush', 'Atmospheric', 'Intense', 'Breezy', 'Wistful',
  'Defiant', 'Tender', 'Cosmic',
];

export const PERCEIVED_PULSES = [
  { id: 'adagio_ballad', syncopatedBlocked: true, label: { en: 'Slow Adagio Ballad Pulse', ar: 'نبض بالاد أداجيو بطيء' }, prose: 'slow adagio ballad pulse' },
  { id: 'unhurried_sway', syncopatedBlocked: true, label: { en: 'Unhurried Late-Night Sway', ar: 'تمايل ليلي هادئ غير متعجل' }, prose: 'steady late-night gentle sway' },
  { id: 'measured_walking', syncopatedBlocked: false, label: { en: 'Measured Walking Pulse', ar: 'نبض خطوة متزن' }, prose: 'measured walking studio pulse' },
  { id: 'laid_back_pocket', syncopatedBlocked: false, label: { en: 'Laid-Back Behind-the-Beat Pocket', ar: 'جيب مسترخٍ خلف النبضة' }, prose: 'laid-back behind-the-beat snare pocket' },
  { id: 'locked_mid_tempo', syncopatedBlocked: false, label: { en: 'Tight Locked Mid-Tempo Groove', ar: 'إيقاع متوسط محكم ومقفول' }, prose: 'tight locked mid-tempo studio groove' },
  { id: 'brisk_driving', syncopatedBlocked: false, label: { en: 'Brisk Driving Pulse', ar: 'نبض دافع نشط' }, prose: 'brisk driving rhythmic pulse' },
  { id: 'ahead_energetic', syncopatedBlocked: false, label: { en: 'Ahead-of-the-Beat Energetic Push', ar: 'اندفاع حيوي متقدم على النبضة' }, prose: 'ahead-of-the-beat energetic push' },
  { id: 'rubato_to_steady', syncopatedBlocked: false, label: { en: 'Rubato Opening → Steady Groove', ar: 'مفتتح حر يستقر في نبض ثابت' }, prose: 'exposed rubato opening settling into a steady studio pulse' },
];

export const ENERGY_ARC_PROSE = {
  1: { prose: 'whisper-quiet stripped dynamic intimacy', ar: '١ · همس حميمي مجرد للغاية' },
  2: { prose: 'delicate sparse late-night restraint', ar: '٢ · رقة ليلية مقتصدة وهادئة' },
  3: { prose: 'gentle understated studio warmth', ar: '٣ · دفء استوديوي رصين وناعم' },
  4: { prose: 'relaxed conversational dynamic flow', ar: '٤ · انسياب حواري مريح' },
  5: { prose: 'balanced controlled studio dynamics', ar: '٥ · ديناميكا استوديو متوازنة ومنضبطة' },
  6: { prose: 'engaged rhythmic forward momentum', ar: '٦ · زخم إيقاعي متقدم ومتفاعل' },
  7: { prose: 'lively punchy chorus lift and crisp drive', ar: '٧ · اتساع لازمة نابض واندفاع واضح' },
  8: { prose: 'high-energy kinetic studio propulsion', ar: '٨ · طاقة حركية استوديوية عالية' },
  9: { prose: 'commanding full-ensemble climactic intensity', ar: '٩ · ذروة كاملة الحضور بكامل الفرقة' },
  10: { prose: 'explosive maximum dynamic payoff with disciplined headroom', ar: '١٠ · أقصى انفجار ديناميكي مع سقف صوتي منضبط' },
};

export const GOAL_USE_CASES = [
  { id: 'song', value: 'Song', label: { en: 'Song (Full Release)', ar: 'أغنية كاملة' } },
  { id: 'minus_one', value: 'Pure -1 Backing Track (Minus-One)', label: { en: 'Pure -1 Backing Track (Minus-One)', ar: 'مسار مرافقة صافي (-1)' } },
  { id: 'loop', value: 'Loop', label: { en: 'Seamless Loop', ar: 'حلقة متصلة Loop' } },
  { id: 'instrumental', value: 'Instrumental', label: { en: 'Instrumental Feature', ar: 'مقطوعة موسيقية' } },
  { id: 'jingle', value: 'Jingle', label: { en: 'Short Jingle / Hook', ar: 'جينغل قصير' } },
  { id: 'bgm', value: 'Background Music', label: { en: 'Background Underscore', ar: 'موسيقى خلفية' } },
  { id: 'intro', value: 'Intro', label: { en: 'Show / Album Intro', ar: 'مقدمة Intro' } },
  { id: 'outro', value: 'Outro', label: { en: 'Resolved Outro', ar: 'خاتمة Outro' } },
  { id: 'trailer', value: 'Trailer Cue', label: { en: 'Cinematic Trailer Cue', ar: 'مقطع إعلاني سينمائي' } },
  { id: 'sfx_bed', value: 'Transition / SFX Bed', label: { en: 'Transition / Texture Bed', ar: 'جسر انتقالي' } },
  { id: 'meditation', value: 'Meditation', label: { en: 'Calm / Reflection', ar: 'تأمل وهدوء' } },
  { id: 'workout', value: 'Workout', label: { en: 'High-Drive Workout', ar: 'حماسي للتمرين' } },
  { id: 'study', value: 'Study / Focus', label: { en: 'Study / Deep Focus', ar: 'تركيز ومذاكرة' } },
  { id: 'game', value: 'Game / 8-bit', label: { en: 'Game / Chiptune Cue', ar: 'ألعاب / 8-bit' } },
];

export const EXCLUDE_FIREWALL_PRESETS = [
  { id: 'arabic_over_western_groove', label: { en: 'Arabic over Western Groove', ar: 'عربي فوق إيقاع غربي' }, value: 'darbuka, tabla, riq, oriental percussion' },
  { id: 'pure_minus_one_bed', label: { en: 'Pure -1 Minus-One Bed', ar: 'مسار مرافقة -1 صافي' }, value: 'lead melody, solos, counter-melodies, vocal-like hooks' },
  { id: 'dry_intimate_studio', label: { en: 'Dry Intimate Studio', ar: 'استوديو جاف وحميمي' }, value: 'heavy hall reverb, electronic drums, harsh distortion, autotune' },
  { id: 'clean_acoustic_ballad', label: { en: 'Clean Acoustic Ballad', ar: 'بالاد أكوستيك نقي' }, value: 'electronic drums, 808 bass, synth lead, autotune' },
];

export const SONG_STRUCTURES = [
  {
    id: 'v_pc_c_b',
    value: 'Song (Verse / Pre-Chorus / Chorus / Bridge)',
    label: { en: 'Song · Verse / Pre-Chorus / Chorus / Bridge', ar: 'أغنية · مقطع / تمهيد / لازمة / جسر' },
    sections: ['intro', 'verse1', 'pre', 'chorus', 'verse2', 'chorus', 'break', 'bridge', 'finalChorus', 'outro'],
  },
  {
    id: 'v_c_b',
    value: 'Song (Verse / Chorus / Bridge)',
    label: { en: 'Song · Verse / Chorus / Bridge', ar: 'أغنية · مقطع / لازمة / جسر' },
    sections: ['intro', 'verse1', 'chorus', 'verse2', 'chorus', 'bridge', 'finalChorus', 'outro'],
  },
  {
    id: 'short_v_c',
    value: 'Short Song (Verse / Chorus)',
    label: { en: 'Short Song · Verse / Chorus', ar: 'أغنية قصيرة · مقطع / لازمة' },
    sections: ['intro', 'verse1', 'chorus', 'outro'],
  },
  {
    id: 'solo_break',
    value: 'Song with Post-Chorus Solo Break (Verse / Chorus / Solo Break / Bridge / Final Chorus)',
    label: { en: 'Song + Post-Chorus Solo Break (<75%)', ar: 'أغنية مع صولو بعد اللازمة (<75%)' },
    sections: ['intro', 'verse1', 'chorus', 'break', 'verse2', 'bridge', 'finalChorus', 'outro'],
  },
  {
    id: 'aaba',
    value: 'Song (AABA)',
    label: { en: 'Classic AABA Jazz / Tarab Form', ar: 'قالب AABA الكلاسيكي' },
    sections: ['intro', 'verse1', 'verse2', 'bridge', 'finalChorus', 'outro'],
  },
  {
    id: 'ababcb',
    value: 'Song (ABABCB)',
    label: { en: 'Pop Standard ABABCB', ar: 'قالب البوب القياسي ABABCB' },
    sections: ['verse1', 'chorus', 'verse2', 'chorus', 'bridge', 'finalChorus', 'outro'],
  },
  {
    id: 'edm_build_drop',
    value: 'Pop / EDM (Build / Drop / Hook)',
    label: { en: 'Club / Dance · Build / Drop / Hook', ar: 'دانس · تصاعد / دروب / خطاف' },
    sections: ['intro', 'verse1', 'build', 'drop', 'verse2', 'build', 'finalChorus', 'outro'],
  },
  {
    id: 'loop_seamless',
    value: 'Loop (Seamless)',
    label: { en: 'Loop · Seamless Pocket', ar: 'حلقة إيقاعية متصلة' },
    sections: ['grooveA', 'grooveB', 'outro'],
  },
  {
    id: 'inst_build_drop',
    value: 'Instrumental (Build / Drop)',
    label: { en: 'Instrumental · Build / Drop', ar: 'موسيقى · تصاعد / ذروة' },
    sections: ['intro', 'themeA', 'build', 'drop', 'outro'],
  },
  {
    id: 'inst_theme_var',
    value: 'Instrumental (Theme + Variation)',
    label: { en: 'Instrumental · Theme + Variation', ar: 'موسيقى · ثيمة وتنويعات' },
    sections: ['intro', 'themeA', 'variation', 'break', 'themeReturn', 'outro'],
  },
  {
    id: 'trailer_rise_hit',
    value: 'Trailer (Rise / Hit / Rise / Hit)',
    label: { en: 'Trailer · Rise / Hit / Climax', ar: 'تريلر سينمائي · تصاعد وضربات' },
    sections: ['intro', 'build', 'drop', 'build2', 'climax', 'outro'],
  },
];

// Module 2: SOUND & PRODUCTION ------------------------------------------------
export const RECOMMENDED_INSTRUMENT_CAP = 5;
export const MINUS_ONE_BANNED_LEADS = [
  'Solo Violin (Portamento)', 'Unison Studio Violins', 'Saxophone', 'Trumpet',
  'Oud', 'Wooden Ney Flute', 'Qanun', 'Sitar', 'Synth Lead', 'Whistle', 'Vocals', 'Choir',
];

export const INSTRUMENT_OPTIONS = [
  'Acoustic Studio Drums', 'Brushed Jazz Studio Kit', 'Electronic Drums', 'Drum Machine',
  'Punchy Kick', '808 Kick', 'Snare', 'Claps', 'Rimshots', 'Hi-Hats', 'Shaker', 'Tambourine',
  'Congas', 'Bongos', 'Djembe', 'Taiko Drums', 'Timpani', 'Percussion', 'Breakbeats',
  'Sub Bass', 'Synth Bass', '808 Bass', 'Electric Bass', 'Slap Bass', 'Fretless Bass', 'Upright Bass',
  'Felt Piano', 'Grand Piano', 'Electric Piano', 'Rhodes', 'Wurlitzer', 'Organ', 'Clavinet', 'Harpsichord', 'Bandoneon',
  'Analog Synth', 'FM Synth', 'Wavetable Synth', 'Pluck Synth', 'Synth Lead', 'Arpeggios', 'Pads',
  'Nylon-String Acoustic Guitar', 'Acoustic Guitar', 'Clean Guitar', 'Tremolo Electric Guitar',
  'Distorted Guitar', 'Palm Mutes', 'Funk Guitar', 'Guitar Arps', 'Ukulele', 'Banjo', 'Mandolin',
  'String Ensemble', 'Unison Studio Violins', 'Solo Violin (Portamento)', 'Cello', 'Staccato Strings', 'Pizzicato Strings',
  'Oud', 'Qanun', 'Wooden Ney Flute', 'Sitar', 'Harp',
  'Tight Studio Horns', 'Brass', 'Horns', 'Trumpet', 'Trombone', 'Saxophone', 'Flute', 'Clarinet',
  'Kalimba', 'Marimba', 'Vibraphone', 'Glockenspiel', 'Bells',
  'Risers', 'Impacts', 'Sweep FX', 'Vinyl Noise', 'Tape Hiss', 'Choir', 'Whistle',
];

export const PRODUCTION_STYLES = [
  'Radio-Clean / Modern', 'Acoustic Studio Band', 'Analog / Vintage', 'Acoustic / Natural',
  'Orchestral Hybrid', 'Cinematic / Wide', 'Indie Polished', 'Minimal / Modern',
  'Airy / Dreamy', 'Programmed / Tight', 'Lo-fi / Warm', 'Tape Saturated', 'Vinyl Dusty',
  'Clean Digital', 'Saturated Drive', 'Club / Festival', 'Underground Club', 'Festival Loud',
  'Bedroom / Demo', 'Modern Trap', '2-Step Garage Shuffle', 'Analog Filter-House', 'Future Rave',
  'Industrial / Gritty', 'Ambient / Textural', '80s Retro', '90s Throwback', '2000s Pop',
];

export const MIX_MASTER_OPTIONS = [
  'Dry & Upfront', 'Upfront Vocals', 'Warm & Rounded', 'Clean Transients', 'Tight Low-End',
  'Punchy Loud Master', 'Bright & Crisp', 'Wide Stereo Airy Top', 'Big Sub', 'Airy Top-End',
  'Mono Compatible', 'Dynamic (less limited)', 'Compressed (glued)', 'Glue Compression',
  'Sidechain Pump', 'Reverb Rich', 'Reverb Wash', 'Gated Reverb', 'Lo-fi Mix', 'Tape Glue',
  'Vinyl Dust', 'Soft Clip Master', 'Big Drums',
];

// Module 3: RHYTHM & GROOVE (Pro) ---------------------------------------------
export const DRUM_DESIGNS = [
  'Punchy four-on-the-floor', 'Swing / shuffle hats', 'Syncopated kick pattern',
  'Tight ghost snares', 'Dry punchy studio funk kit', 'Brushed studio rimshot kit',
  'Tribal percussion stack', 'Breakbeat chops', '2-step garage hat skip',
  'Rolling hi-hat grid', 'Stomp + clap layer', 'Minimal clicky drums',
  'Hard distorted kicks', 'Aggressive drum transients',
];

export const GROOVE_FEELS = [
  'Straight dance groove', 'Syncopated bounce', 'Laid-back pocket',
  'Driving train-like motion', 'Broken rhythm flow', 'Triplet swing feel',
  'Offbeat skank feel', 'Half-time heavy feel', 'Polyrhythmic layering',
  'Stop-and-go dynamics',
];

// Module 4: BASS & TONE (Pro) -------------------------------------------------
export const BASS_LOW_END = [
  'Tight controlled sub', 'Rolling subline',
  'Syncopated sixteenth-note slap bass locked with kick', 'Warm fingered electric bass',
  'Woody walking upright bass', 'Sidechained bass movement', 'Warm analog bass',
  'Gritty reese bass', 'FM wobble bass', '808 glide bass', 'Slap attack bass',
  'Sustained drone bass', 'Distorted mid-bass grit',
];

export const SYNTH_KEYS_TEXTURES = [
  'Warm ninth Rhodes chord comping', 'Close-miked felt piano voicings',
  'Wide supersaw stack', 'Glossy pluck layers', 'Warm analog pads',
  'FM bell texture', 'Moving wavetable texture', 'Detuned lead stack',
  'Acid-style line', 'Retro poly keys', 'Granular texture bed',
  'Resampled noise synth FX',
];

// Module 5: HARMONY & FORM (Pro — Scale-Free Quarter-Tone Safe) ---------------
export const HARMONY_COLORS_SAFE = [
  'Luminous open triad and ninth voicings', 'Bittersweet modal cadence',
  'Lush extended ninth and eleventh chords', 'Extended jazz chords',
  'Suspended chord tension resolving on downbeat', 'Chromatic passing movement',
  'Pedal-tone harmony', 'Simple diatonic progression', 'Cinematic parallel voicing',
  'Dramatic half-step cadence tension',
];

export const ARRANGEMENT_FORMS = [
  'Hook-first arrangement', 'Big payoff chorus', 'Long build + release',
  'Drop-focused structure', 'Strong verse / chorus contrast',
  'Minimal intro fast entry', 'Poignant bridge lift',
  'Post-chorus instrumental trading break', 'Crisp hard-stop ending',
  'DJ-friendly intro / outro', 'Loop with micro-variation', 'Cinematic narrative arc',
];

// Module 6: EAR-CANDY & SPACE (Pro) -------------------------------------------
export const EAR_CANDY_OPTIONS = [
  'Call-and-response motifs darting into vocal gaps', 'Fill-ins and turnarounds',
  'Sharp spiccato string stabs & portamento slides', 'Vocal chop ear-candy',
  'Reverse FX swells', 'Glitch micro-hits', 'Risers + impacts',
  'Pitch-drop transitions', 'Vinyl / tape texture moments',
  'Stutter gate edits', 'Subtle foley ticks',
];

export const SPACE_DELAY_REVERB = [
  'Tight room ambience', 'Ducked reverb clarity', 'Front / back depth contrast',
  'Short plate reverb', 'Wide stereo image', 'Mono-focused center',
  'Long hall tails', 'Tempo-synced delay', 'Ping-pong delay movement',
  'Immersive ambient tails',
];

// Module 7: VOCALS (Expert + Pro — Strictly Gender-Neutral) -------------------
export const VOCAL_TYPES = [
  { id: 'solo_lead', label: { en: 'Solo Lead Vocal (Gender-Neutral)', ar: 'غناء رئيسي منفرد (محايد بلا جنس)' }, token: 'close-miked expressive lead vocal' },
  { id: 'intimate_close', label: { en: 'Intimate Ribbon-Mic Lead', ar: 'غناء حميمي قريب بميكروفون شريطي' }, token: 'intimate ribbon-miked lead vocal' },
  { id: 'two_voice_duet', label: { en: 'Contrasting Two-Voice Duet', ar: 'ثنائي غنائي بصوتين متباينين' }, token: 'contrasting two-voice duet' },
  { id: 'choir_ensemble', label: { en: 'Choir / Studio Ensemble', ar: 'كورال / مجموعة استوديو' }, token: 'layered studio choir ensemble' },
  { id: 'saved_voice_clone', label: { en: 'Saved Suno Voice Clone (Omit Register)', ar: 'بصمة صوت محفوظة (بدون وصف طبقة)' }, token: 'upfront lead vocal phrasing' },
  { id: 'no_vocals', label: { en: 'No Vocals (Instrumental = On)', ar: 'بدون غناء (Instrumental)' }, token: '' },
];

export const VOCAL_CHARACTER_CAP = 2;
export const VOCAL_CHARACTERS = [
  'Warm', 'Soulful', 'Breathy', 'Powerful', 'Raspy', 'Smooth',
  'Melodic', 'Soft', 'Head-Voice', 'Operatic', 'Aggressive', 'Delicate',
];

export const VOCAL_EFFECTS = [
  'Harmonies', 'Group Call-and-Response Shouts', 'Whisper',
  'Spoken Word', 'Vocoder', 'Autotune', 'Plate Slapback',
];

// SUNO V6 CALIBRATED SETTINGS MATRIX (S1 .. S10) ------------------------------
export const SETTINGS_MATRIX = [
  {
    id: 'S1_TEXT_BLUEPRINT',
    code: 'S1',
    label: { en: 'Text-Only Engineered Blueprint', ar: 'مخطط نصي مهندس بالكامل' },
    model: 'v6',
    mode: 'Custom',
    weirdBand: [20, 30],
    styleBand: [80, 85],
    audioBand: null,
    variety: 0,
    maxMode: 'auto_over_2m',
    instrumental: false,
    rule: { en: 'Estimated length + 15s tight buffer + [End]', ar: 'المدة المقدرة + ١٥ ثانية هامش محكم + وسم [End]' },
  },
  {
    id: 'S2_COVER_FIDELITY',
    code: 'S2',
    label: { en: 'Uploaded Demo Cover (Preserve Melody & Tempo)', ar: 'تغطية ديمو مرفوع (حفظ اللحن والسرعة)' },
    model: 'v6',
    mode: 'Cover',
    weirdBand: [10, 20],
    styleBand: [55, 60],
    audioBand: [65, 75],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'No hard duration cap; block adagio/unhurried on syncopated melodies', ar: 'بلا سقف مدة صلب؛ يُمنع adagio/unhurried مع الألحان المتزامنة' },
  },
  {
    id: 'S3_COVER_INJECT',
    code: 'S3',
    label: { en: 'Demo Cover (Inject Ensemble Layers e.g. Unison Violins)', ar: 'تغطية ديمو (حقن طبقات جديدة كالكمنجات الموحدة)' },
    model: 'v6',
    mode: 'Cover',
    weirdBand: [20, 30],
    styleBand: [85, 90],
    audioBand: [35, 45],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'High Style Influence forces new ensemble players over demo melody', ar: 'تأثير أسلوب مرتفع يفرض الآلات الجديدة فوق لحن الديمو' },
  },
  {
    id: 'S4_COVER_GENRE_SWAP',
    code: 'S4',
    label: { en: 'Genre-Transfer Cover (Keep Vocal Melody, Replace Groove)', ar: 'نقل النوع عبر Cover (بقاء اللحن وتغيير الإيقاع كلياً)' },
    model: 'v6',
    mode: 'Cover',
    weirdBand: [15, 25],
    styleBand: [85, 90],
    audioBand: [15, 30],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'Low Audio Influence drops source drums while retaining vocal contour', ar: 'Audio منخفض يسقط طبول المصدر ويحفظ مسار اللحن الغنائي' },
  },
  {
    id: 'S5_ORGANIC_GRIT',
    code: 'S5',
    label: { en: 'Organic Funk / Motown Soul / Rock / Fingerstyle', ar: 'فانك عضوي / سول موتاون / روك / فينغرستايل' },
    model: 'v6-wild',
    mode: 'Custom / Cover',
    weirdBand: [15, 25],
    styleBand: [80, 85],
    audioBand: null,
    variety: 0,
    maxMode: 'auto_over_2m',
    instrumental: false,
    rule: { en: 'Low Weirdness on v6-wild captures organic room grit without chaos; lock Duration + [End]', ar: 'غرابة منخفضة على v6-wild تمنح حيوية عضوية بلا فوضى؛ اقفل المدة + [End]' },
  },
  {
    id: 'S6_WILD_POLISH',
    code: 'S6',
    label: { en: 'Polish a v6-wild Discovery into Clean v6 Studio Mix', ar: 'صقل اكتشاف v6-wild إلى مزج استوديو v6 نقي' },
    model: 'v6',
    mode: 'Cover',
    weirdBand: [10, 20],
    styleBand: [75, 85],
    audioBand: [65, 75],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'Pass 2 relay: locks wild groove & phrasing while cleaning high-end air', ar: 'تمريرة الصقل الثانية: تثبّت روح wild وتنظف الترددات العليا' },
  },
  {
    id: 'S7_HOOK_SEED',
    code: 'S7',
    label: { en: 'Short Melodic Seed / Motif Expansion', ar: 'توسيع بذرة لحنية أو ريف قصير' },
    model: 'v6',
    mode: 'Cover / Extend',
    weirdBand: [10, 20],
    styleBand: [70, 75],
    audioBand: [50, 65],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'Grows a 15–30s vocal or guitar motif into a full structured arrangement', ar: 'ينمّي جملة قصيرة (١٥–٣٠ ثانية) إلى أغنية كاملة المهيكلة' },
  },
  {
    id: 'S8_VOICE_CLONE',
    code: 'S8',
    label: { en: 'Saved Suno Voices Clone Lock', ar: 'قفل بصمة الصوت المحفوظة Voices' },
    model: 'v6',
    mode: 'Voices',
    weirdBand: [10, 25],
    styleBand: [45, 60],
    audioBand: [80, 85],
    variety: 0,
    maxMode: true,
    instrumental: false,
    rule: { en: 'Omit vocal gender and register descriptors from Style Box; high Audio locks timbre', ar: 'احذف الجنس والطبقة من صندوق الأسلوب؛ Audio مرتفع يثبّت خامة الصوت' },
  },
  {
    id: 'S9_MINUS_ONE',
    code: 'S9',
    label: { en: 'Pure -1 Accompaniment Backing Track', ar: 'مسار مرافقة صافي (-1) بدون لحن قيادي' },
    model: 'v6',
    mode: 'Instrumental = On',
    weirdBand: [10, 20],
    styleBand: [85, 90],
    audioBand: null,
    variety: 0,
    maxMode: true,
    instrumental: true,
    excludeLock: 'lead melody, solos, counter-melodies, vocal-like hooks',
    rule: { en: 'Locks Exclude Styles against lead hooks and bans melodic solo instruments', ar: 'يقفل الاستبعادات ضد الخطوط اللحنية ويحظر آلات الصولو' },
  },
  {
    id: 'S10_DIALECT_DRAFT',
    code: 'S10',
    label: { en: 'Fast 2-Sentence Meter & Dialect Test Draft', ar: 'مسودة سريعة من جملتين لفحص الوزن واللهجة' },
    model: 'v6-mini',
    mode: 'Draft',
    weirdBand: [30, 40],
    styleBand: [75, 80],
    audioBand: null,
    variety: 0,
    maxMode: false,
    instrumental: false,
    rule: { en: 'Cheap prosody & Arabic word-splitting check before full v6 render', ar: 'فحص سريع للتقطيع والنطق قبل صرف الأرصدة على التوليد الكامل' },
  },
];

// Default Blueprint State -----------------------------------------------------
export const DEFAULT_BLUEPRINT = {
  tier: 'expert',
  coreId: '',
  genre: 'Pop',
  subgenre: 'Orchestral Pop Ballad',
  dialectCtx: 'egyptian_cairene',
  moods: ['Intimate', 'Warm'],
  pulse: 'laid_back_pocket',
  energy: 5,
  goal: 'Song',
  structure: 'v_pc_c_b',
  eraNotes: '',
  instruments: ['Felt Piano'],
  productionStyle: 'Acoustic / Natural',
  mixMaster: 'Upfront Vocals',
  mixProfile: 'profile_a_warm_acoustic',
  drums: [],
  groove: [],
  bass: [],
  keys: [],
  harmony: [],
  form: [],
  earCandy: [],
  space: [],
  vocalType: 'solo_lead',
  vocalChars: ['Warm', 'Breathy'],
  vocalEffects: [],
  customTags: '',
};

export function dialectIdForLang(langCode, instrumental = false) {
  if (instrumental) return 'neutral_instrumental';
  if (langCode === 'ar-eg') return 'egyptian_cairene';
  if (langCode === 'ar-kw') return 'kuwaiti_cadence';
  if (langCode === 'ar-kh') return 'khaleeji_cadence';
  return 'msa_fusha';
}

const lc = (s) => String(s || '').toLowerCase();
const isWesternGenre = (genre = '', sub = '') => !/\b(khaleeji|kuwaiti|egyptian|arabic|tarab|sawt|samri|khabiti|maqsoum)\b/i.test(`${genre} ${sub}`);

export function inferSpectralProfile(bp = {}, pal = {}) {
  if (bp.mixProfile && ADAPTIVE_SPECTRAL_CLAUSES[bp.mixProfile]) return bp.mixProfile;
  const g = lc(`${bp.genre} ${bp.subgenre} ${bp.productionStyle}`);
  const hasStrings = pal?.stringSection && pal.stringSection !== 'none';
  if (/\b(funk|disco|motown|boogie)\b/.test(g)) {
    return hasStrings ? 'profile_b_funk_strings' : 'profile_b_tight_funk';
  }
  if (/\b(house|techno|edm|trap|dubstep|drum & bass|hip-hop|tango|metal|club)\b/.test(g)) {
    return 'profile_c_dense_balanced';
  }
  return 'profile_a_warm_acoustic';
}

// Builds a complete compound English Lyrics Box meta-tag skeleton from any of the 11 calibrated structures
export function buildStructureSkeleton(structureId = 'v_pc_c_b', palette = {}, { instrumental = false } = {}) {
  const st = SONG_STRUCTURES.find((x) => x.id === structureId) || SONG_STRUCTURES[0];
  const hasG = palette.guitarKind && palette.guitarKind !== 'none';
  const hasS = palette.stringSection && palette.stringSection !== 'none';
  const gName = hasG ? 'Clean Guitar' : 'Felt Piano';
  const sName = hasS ? 'Studio Strings' : 'Warm Pad';
  const vox = (cue) => (instrumental ? 'Expressive Dynamic Lead' : cue);

  const map = {
    intro: `[Short Instrumental Intro | ${gName}, Subtle Bass | Unhurried Rubato Sway]`,
    verse1: `[Verse 1 | Sparse ${gName}, Dry Rimshot | ${vox('Intimate Close Vocal')}]`,
    pre: `[Pre-Chorus | Rising Bass, Soft Swell | ${vox('Breathy Gradual Lift')}]`,
    chorus: `[Chorus | Tight Studio Kit, ${sName} | ${vox('Expressive Foreground Lead')}]`,
    verse2: `[Verse 2 | Locked Bass Pocket, ${gName} | ${vox('Conversational Delivery')}]`,
    break: `[Instrumental Break | ${hasS ? 'Solo Strings' : gName} | Expressive Melodic Feature]`,
    bridge: `[Bridge | Stripped Piano, Hushed Room | ${vox('Tender Close Phrasing')}]`,
    finalChorus: `[Final Chorus | Full Studio Ensemble | ${vox('Soaring Stacked Harmonies')}]`,
    build: `[Build | Rising Snare Pulse, Filter Lift | Mounting Tension]`,
    build2: `[Second Build | Low Brass, Driving Percussion | Climactic Surge]`,
    drop: `[Drop | Locked Sub-Bass, Crisp Transients | High-Energy Payoff]`,
    climax: `[Climax | Full Ensemble Hit, Wide Stereo | Maximum Payoff]`,
    grooveA: `[Groove A | Locked Rhythm Section, ${gName} | Steady Pocket]`,
    grooveB: `[Groove B | Subtle Turnaround Fill, ${sName} | Micro-Variation]`,
    themeA: `[Main Theme | ${gName}, Warm Bass | Clear Melodic Statement]`,
    variation: `[Variation | ${sName}, Counter-Groove | Expanding Texture]`,
    themeReturn: `[Theme Return | Full Studio Ensemble | Resolved Dynamic Lift]`,
    outro: `[Outro | Fading ${gName}, Warm Room Decay | ${vox('Resolved Gentle Cadence')}]`,
  };

  const blocks = st.sections.map((sec) => {
    const header = map[sec] || `[Section | Studio Ensemble | Balanced Delivery]`;
    if (instrumental || sec === 'intro' || sec === 'break' || sec === 'outro' || sec === 'drop' || sec === 'climax') {
      return header;
    }
    return `${header}\n…`;
  });
  blocks.push('[End]');
  return `${blocks.join('\n\n')}\n`;
}

// Deterministic 3-Proposal Studio Blueprint Compiler --------------------------
// Guarantees:
// - 3 distinct calibrated variants (mandatory_proposals_count: 3)
// - Each inside 350–650 chars, 0 forbidden tokens, Genre-Slot Firewall compliant
export function compileBlueprintProposals(song = {}, rawBp = {}, rawPal = {}) {
  const bp = { ...DEFAULT_BLUEPRINT, ...(song.blueprint || {}), ...rawBp };
  const pal = { ...(song.palette || {}), ...rawPal };

  const isMinusOne = Boolean(song.karaoke || bp.goal === 'Pure -1 Backing Track (Minus-One)');
  const isInst = Boolean(song.instrumental || isMinusOne || bp.vocalType === 'no_vocals' || bp.goal === 'Instrumental');
  const isVoiceClone = Boolean(song.voiceAttached || bp.vocalType === 'saved_voice_clone');
  const isDuet = Boolean(song.duet || bp.vocalType === 'two_voice_duet');

  const genreBase = (bp.subgenre && bp.subgenre.trim()) || bp.genre || 'Contemporary Studio Pop';
  const western = isWesternGenre(bp.genre, bp.subgenre);
  const dialectObj = VOCAL_DIALECT_CONTEXTS.find((d) => d.id === bp.dialectCtx)
    || VOCAL_DIALECT_CONTEXTS.find((d) => d.id === dialectIdForLang(song.language, isInst))
    || VOCAL_DIALECT_CONTEXTS[0];
  const needsFirewall = !isInst && western && Boolean(dialectObj.slot4Token) && song.route !== 'regional';
  const effRoute = isMinusOne ? (song.route || 'general') : (needsFirewall ? 'firewall' : (song.route || 'general'));

  const moods = (bp.moods || []).slice(0, MOOD_RECOMMENDED_CAP).map((m) => lc(m));
  const moodPrefix = moods.length ? `${moods.slice(0, 2).join(' ')} ` : 'intimate ';

  const vTypeObj = VOCAL_TYPES.find((v) => v.id === bp.vocalType) || VOCAL_TYPES[0];
  const vChars = isVoiceClone ? [] : (bp.vocalChars || []).slice(0, VOCAL_CHARACTER_CAP).map((c) => lc(c));
  const charPrefix = vChars.length ? `${vChars.join(' ')} ` : '';
  const leadAnchor = isMinusOne
    ? 'minus-one accompaniment bed'
    : isInst
      ? 'expressive instrumental studio piece'
      : isDuet
        ? `${charPrefix}contrasting two-voice duet`.trim()
        : isVoiceClone
          ? 'upfront close-miked lead vocal'
          : `${charPrefix}${vTypeObj.token || 'close-miked expressive lead vocal'}`.trim();

  const pulseObj = PERCEIVED_PULSES.find((p) => p.id === bp.pulse) || PERCEIVED_PULSES[3];
  const energyObj = ENERGY_ARC_PROSE[bp.energy] || ENERGY_ARC_PROSE[5];
  const prod = bp.productionStyle ? lc(bp.productionStyle).replace(/\s*\/\s*/g, ' ') : 'natural studio';
  const mix = bp.mixMaster ? lc(bp.mixMaster).replace(/\s*\([^)]*\)/g, '').trim() : 'clean transients';
  const era = bp.eraNotes ? scrubForbiddenStyle(bp.eraNotes).replace(/[.]+$/, '') : '';
  const custom = bp.customTags ? scrubForbiddenStyle(bp.customTags).replace(/[.]+$/, '') : '';

  // Active players: combine Guitar + Strings + selected Sound & Production instruments (filtering -1 banned leads!)
  const gClause = buildGuitarClause(pal);
  const sClause = buildStringsClause(pal, effRoute, isMinusOne);
  const bannedSet = new Set(MINUS_ONE_BANNED_LEADS.map(lc));
  const pickedInst = (bp.instruments || [])
    .filter((inst) => !isMinusOne || !bannedSet.has(lc(inst)))
    .filter((inst) => effRoute !== 'firewall' || !/\b(oud|qanun|darbuka|tabla|riq)\b/i.test(inst))
    .slice(0, 3)
    .map((inst) => lc(inst).replace(/\s*\(([^)]+)\)/g, ' with $1'));

  const drumPick = (bp.drums || [])[0] ? lc(bp.drums[0]) : 'crisp studio rimshot and kick';
  const groovePick = (bp.groove || [])[0] ? lc(bp.groove[0]) : '';
  const bassPick = (bp.bass || [])[0] ? lc(bp.bass[0]) : 'warm fingerstyle bass locked with kick';
  const keysPick = (bp.keys || [])[0] ? lc(bp.keys[0]) : '';
  const harmPick = (bp.harmony || [])[0] ? lc(bp.harmony[0]) : 'luminous extended ninth voicings';
  const formPick = (bp.form || [])[0] ? lc(bp.form[0]) : 'strong verse-to-chorus contrast';
  const candyPick = (bp.earCandy || [])[0] ? lc(bp.earCandy[0]) : 'subtle turnaround replies in vocal gaps';
  const spacePick = (bp.space || [])[0] ? lc(bp.space[0]) : 'controlled short plate depth';
  const vFx = !isInst && (bp.vocalEffects || []).length ? ` with ${bp.vocalEffects.slice(0, 2).map(lc).join(' and ')}` : '';

  const dialectClause = !isInst && dialectObj.slot4Token ? `, ${dialectObj.slot4Token}` : '';
  const vocalSlot4 = isMinusOne
    ? KARAOKE_PHRASE
    : isInst
      ? `purely instrumental focus with dynamic melodic phrasing across ${spacePick}`
      : `close-miked upfront phrasing${dialectClause}${vFx}, dry intimate verses opening into an expressive chorus`;

  const playerList = [
    gClause,
    sClause,
    keysPick,
    ...pickedInst.filter((p) => !gClause.includes(p) && !sClause.includes(p) && !keysPick.includes(p)),
  ].filter(Boolean);
  const corePlayers = playerList.slice(0, 3).join(', ') || 'close-miked felt piano, warm clean guitar comping';

  const profileId = inferSpectralProfile(bp, pal);
  const primarySpectral = ADAPTIVE_SPECTRAL_CLAUSES[profileId]?.clause || ADAPTIVE_SPECTRAL_CLAUSES.profile_a_warm_acoustic.clause;
  const tightSpectral = ADAPTIVE_SPECTRAL_CLAUSES.profile_b_tight_funk.clause;
  const balancedSpectral = ADAPTIVE_SPECTRAL_CLAUSES.profile_c_dense_balanced.clause;

  // Exclude firewall assembly (keep concise <= 6 items unless user typed more)
  const coreObj = bp.coreId ? QUICK_STUDIO_CORES.find((c) => c.id === bp.coreId) : null;
  let exclude = cleanExclude(bp.defaultExclude || coreObj?.exclude || song.exclude || '');
  if (isMinusOne) exclude = mergeExclude(KARAOKE_EXCLUDES.join(', '), splitExclude(exclude));
  else if (needsFirewall) exclude = mergeExclude(FIREWALL_EXCLUDES.join(', '), splitExclude(exclude));
  if (!exclude) exclude = 'autotune, harsh distortion, muddy low-mids';
  const exParts = splitExclude(exclude);
  if (!song.exclude && exParts.length > 6) exclude = exParts.slice(0, 6).join(', ');

  const fitLength = (sentences, spectralClause) => {
    const body = sentences.filter(Boolean).map((x) => x.trim().replace(/[;.,]+$/, '')).filter(Boolean);
    let text = `${body.join('; ')}; ${spectralClause}.`;
    if (text.length < 365) {
      body.splice(body.length - 1, 0, `${harmPick} and ${spacePick} preserving open 1-3 kHz clarity`);
      text = `${body.join('; ')}; ${spectralClause}.`;
    }
    // Keep Slot 3 players (gClause + sClause) & Slot 4 vocal dialect intact while trimming excess tail modifiers
    if (text.length > 645 && body.length >= 5) {
      body[4] = `${energyObj.prose}, resolved studio ending`;
      text = `${body.join('; ')}; ${spectralClause}.`;
    }
    if (text.length > 645 && playerList.length >= 2) {
      body[2] = playerList.slice(0, 2).join(', ');
      text = `${body.join('; ')}; ${spectralClause}.`;
    }
    if (text.length > 645) {
      body[1] = `${pulseObj.prose}, ${drumPick}`;
      text = `${body.join('; ')}; ${spectralClause}.`;
    }
    if (text.length > 645 && !isInst && body[3]) {
      body[3] = `close-miked upfront phrasing${dialectClause}${vFx}`;
      text = `${body.join('; ')}; ${spectralClause}.`;
    }
    return scrubForbiddenStyle(text);
  };

  // Proposal 1: Studio Core & Foreground Intimacy (Slot 4 dialect strictly after Slot 3 players)
  const p1Sentences = [
    `${moodPrefix}${genreBase}, ${leadAnchor}, ${prod} production${era ? `, ${era}` : ''}`,
    `${pulseObj.prose} anchored by ${bassPick} and ${drumPick}`,
    `${corePlayers}`,
    vocalSlot4,
    `${energyObj.prose}, ${formPick} into a resolved studio ending${custom ? `, ${custom}` : ''}`,
  ];

  // Proposal 2: Kinetic Pocket & Turnaround Dialogue
  const p2Sentences = [
    `${genreBase} with ${prod} character, ${leadAnchor}, ${mix} mix focus`,
    `${pulseObj.prose}${groovePick ? ` with ${groovePick}` : ''}, ${drumPick} locked to ${bassPick}`,
    `${corePlayers}, ${candyPick}`,
    vocalSlot4,
    `${energyObj.prose} with clean late-song headroom`,
  ];

  // Proposal 3: Dynamic Sectional Arc & Harmonic Depth
  const p3Profile = profileId === 'profile_a_warm_acoustic' ? 'profile_c_dense_balanced' : profileId;
  const p3Spectral = ADAPTIVE_SPECTRAL_CLAUSES[p3Profile]?.clause || balancedSpectral;
  const p3Sentences = [
    `${moodPrefix}${genreBase}, ${leadAnchor}, ${prod} studio depth${era ? `, ${era}` : ''}`,
    `${pulseObj.prose} with ${bassPick} and ${spacePick}`,
    `${corePlayers} voicing ${harmPick}`,
    vocalSlot4,
    `${formPick} rising to ${energyObj.prose} and a clean resolved outro`,
  ];

  const scenario = isMinusOne
    ? 'S9_MINUS_ONE'
    : isVoiceClone
      ? 'S8_VOICE_CLONE'
      : /\b(funk|motown|rock)\b/i.test(genreBase)
        ? 'S5_ORGANIC_GRIT'
        : 'S1_TEXT_BLUEPRINT';

  return [
    {
      id: 'prop-a',
      badge: 'A',
      title: { en: 'Proposal 1 · Studio Core & Foreground Clarity', ar: 'المقترح ١ · نواة الاستوديو وصدارة الغناء' },
      style: fitLength(p1Sentences, primarySpectral),
      exclude,
      route: effRoute,
      mixProfile: profileId,
      scenario,
    },
    {
      id: 'prop-b',
      badge: 'B',
      title: { en: 'Proposal 2 · Kinetic Pocket & Call-and-Response', ar: 'المقترح ٢ · الجيب الحركي وحوار الفواصل' },
      style: fitLength(p2Sentences, profileId.startsWith('profile_b') ? primarySpectral : tightSpectral),
      exclude,
      route: effRoute,
      mixProfile: profileId.startsWith('profile_b') ? profileId : 'profile_b_tight_funk',
      scenario,
    },
    {
      id: 'prop-c',
      badge: 'C',
      title: { en: 'Proposal 3 · Harmonic Depth & Dynamic Payoff', ar: 'المقترح ٣ · العمق الهارموني والقوس الديناميكي' },
      style: fitLength(p3Sentences, p3Spectral),
      exclude,
      route: effRoute,
      mixProfile: p3Profile,
      scenario,
    },
  ];
}

// Builds a complete newSong() initializer from any of the 8 Quick Studio Cores
export function buildQuickCoreSongInit(coreId, language = 'ar-eg', overrides = {}) {
  const core = QUICK_STUDIO_CORES.find((c) => c.id === coreId) || QUICK_STUDIO_CORES[0];
  const isInst = Boolean(overrides.instrumental || overrides.karaoke);
  const bp = {
    ...DEFAULT_BLUEPRINT,
    ...core.blueprint,
    coreId: core.id,
    mixProfile: core.mixProfile,
    dialectCtx: dialectIdForLang(language, isInst),
  };
  const pal = { ...(core.palette || {}) };
  const proposals = compileBlueprintProposals({ language, route: core.route, ...overrides }, bp, pal);
  const first = proposals[0];
  const sc = SETTINGS_MATRIX.find((x) => x.id === core.scenario) || SETTINGS_MATRIX[0];
  const mid = (r, fb) => (r ? Math.round((r[0] + r[1]) / 2) : fb);
  return {
    title: overrides.title || core.label.en.split('+')[0].trim(),
    language,
    route: first.route,
    style: first.style,
    exclude: first.exclude,
    palette: pal,
    blueprint: bp,
    settings: {
      scenario: core.scenario,
      goal: 'final',
      family: core.model === 'v6-wild' ? 'raw' : 'polished',
      minutes: 3.5,
      divergent: false,
      model: core.model,
      variety: 0,
      maxMode: true,
      styleInf: mid(sc.styleBand, 82),
      weirdness: mid(sc.weirdBand, 22),
      audioInf: mid(sc.audioBand, null),
      duration: '3:45',
    },
    pipeline: { style: true },
    ...overrides,
  };
}
