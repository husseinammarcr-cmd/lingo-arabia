import { LessonContent } from './a1-lessons';

export const c2Unit5Lessons: Record<string, LessonContent> = {
  'C2-u05-l01': {
    lessonId: 'C2-u05-l01',
    passingScore: 70,
    vocab: [
      { english: 'Dialect', arabic: 'لهجة', example: 'The Yorkshire dialect preserves many Old Norse words.', exampleAr: 'تحفظ لهجة يوركشير كثيراً من الكلمات النوردية القديمة.' },
      { english: 'Accent', arabic: 'لكنة', example: 'He speaks fluent English with a strong Egyptian accent.', exampleAr: 'يتحدث الإنجليزية بطلاقة بلكنة مصرية قوية.' },
      { english: 'Idiolect', arabic: 'لهجة فردية', example: 'Every speaker has an idiolect shaped by personal experience.', exampleAr: 'لكل متحدث لهجة فردية تشكّلها تجربته الشخصية.' },
      { english: 'Sociolect', arabic: 'لهجة اجتماعية', example: 'The sociolect of the legal profession is dense with Latin terms.', exampleAr: 'تزخر اللهجة الاجتماعية لمهنة القانون بمصطلحات لاتينية.' },
      { english: 'Vernacular', arabic: 'العامية', example: 'The poem was composed in the vernacular, not in Latin.', exampleAr: 'نُظمت القصيدة بالعامية لا باللاتينية.' },
      { english: 'Standard English', arabic: 'الإنجليزية المعيارية', example: 'Standard English is the variety taught in schools.', exampleAr: 'الإنجليزية المعيارية هي الصورة التي تُدرّس في المدارس.' },
      { english: 'Regionalism', arabic: 'تعبير إقليمي', example: 'Regionalisms such as "bairn" betray the speaker\'s origin.', exampleAr: 'تكشف التعبيرات الإقليمية مثل "bairn" عن أصل المتحدث.' },
      { english: 'Isogloss', arabic: 'خط التوزيع اللهجي', example: 'An isogloss marks the boundary of a linguistic feature.', exampleAr: 'يحدّد خط التوزيع اللهجي حدود سمة لغوية.' },
      { english: 'Dialect continuum', arabic: 'سلسلة اللهجات المتصلة', example: 'Villages along the border form a dialect continuum.', exampleAr: 'تشكّل القرى على طول الحدود سلسلة لهجات متصلة.' },
      { english: 'Mutual intelligibility', arabic: 'الفهم المتبادل', example: 'Mutual intelligibility decides whether two varieties count as separate languages.', exampleAr: 'يحدد الفهم المتبادل ما إذا كانت صورتان لغويتان تُعدّان لغتين منفصلتين.' },
    ],
    sentences: [
      { english: 'A dialect differs from an accent in vocabulary and grammar, not only in pronunciation.', arabic: 'تختلف اللهجة عن اللكنة في المفردات والقواعد لا في النطق وحده.' },
      { english: 'Mutual intelligibility is the usual test for distinguishing a language from a dialect.', arabic: 'الفهم المتبادل هو الاختبار المعتاد للتمييز بين اللغة واللهجة.' },
      { english: 'Standard English is itself a dialect that acquired political prestige.', arabic: 'الإنجليزية المعيارية نفسها لهجة اكتسبت هيبة سياسية.' },
      { english: 'Sociolects reveal a speaker\'s class, profession and generation.', arabic: 'تكشف اللهجات الاجتماعية عن طبقة المتحدث ومهنته وجيله.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ماذا يشمل مفهوم "Dialect" بخلاف اللكنة؟',
        data: { options: ['المفردات والقواعد والنطق', 'النطق فقط', 'المفردات فقط', 'الكتابة فقط'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح لغوي مع معناه العربي',
        data: {
          pairs: [
            { english: 'Idiolect', arabic: 'لهجة فردية' },
            { english: 'Sociolect', arabic: 'لهجة اجتماعية' },
            { english: 'Isogloss', arabic: 'خط التوزيع اللهجي' },
            { english: 'Vernacular', arabic: 'العامية' },
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Two varieties are separate languages when they lack mutual ___.',
        data: { answer: 'intelligibility' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: تختلف اللهجة عن اللكنة في المفردات والقواعد',
        data: { answer: 'A dialect differs from an accent in vocabulary and grammar', alternatives: ['A dialect differs from an accent in its vocabulary and grammar'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة سليمة',
        data: { words: ['Standard', 'English', 'is', 'itself', 'a', 'dialect'], correctOrder: [0, 1, 2, 3, 4, 5] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما الفرق بين Dialect و Accent؟',
        data: { options: ['اللهجة أشمل وتشمل المفردات والقواعد', 'لا فرق بينهما', 'اللكنة أشمل', 'كلاهما يتعلق بالكتابة'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما معنى "Mutual intelligibility"؟',
        data: { options: ['قدرة متحدثي صورتين لغويتين على فهم بعضهم', 'الترجمة المتبادلة', 'تشابه الكتابة', 'وحدة القواعد'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما "Sociolect"؟',
        data: { options: ['لهجة مرتبطة بطبقة أو جماعة اجتماعية', 'لكنة إقليمية', 'لغة ميتة', 'أسلوب كتابي رسمي'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u05-l02': {
    lessonId: 'C2-u05-l02',
    passingScore: 70,
    vocab: [
      { english: 'Past participle', arabic: 'التصريف الثالث', example: 'Americans say "gotten", while the British prefer "got".', exampleAr: 'يقول الأمريكيون "gotten" بينما يفضّل البريطانيون "got".' },
      { english: 'Prepositional difference', arabic: 'اختلاف حرف الجر', example: 'The British say "at the weekend"; Americans say "on the weekend".', exampleAr: 'يقول البريطانيون "at the weekend" والأمريكيون "on the weekend".' },
      { english: 'Collective noun agreement', arabic: 'مطابقة اسم الجمع', example: 'In British English "the team are winning" is acceptable.', exampleAr: 'في الإنجليزية البريطانية تُقبل جملة "the team are winning".' },
      { english: 'Present perfect', arabic: 'المضارع التام', example: 'British English uses the present perfect with "just": I have just eaten.', exampleAr: 'تستخدم البريطانية المضارع التام مع "just": لقد أكلت للتو.' },
      { english: 'Tag question', arabic: 'السؤال الذيل', example: 'Britons ask "isn\'t it?", while Americans rarely use tags.', exampleAr: 'يسأل البريطانيون "isn\'t it?" بينما نادراً ما يستخدم الأمريكيون الأسئلة الذيلية.' },
      { english: 'Subjunctive', arabic: 'صيغة الوجوب', example: 'Americans insist "I demand that he be present".', exampleAr: 'يصرّ الأمريكيون على صيغة "I demand that he be present".' },
      { english: 'Modal verb', arabic: 'الفعل الناقص', example: 'The modal verb "shall" survives mainly in British English.', exampleAr: 'يبقى الفعل الناقص "shall" أساساً في الإنجليزية البريطانية.' },
      { english: 'Auxiliary verb', arabic: 'الفعل المساعد', example: 'British English allows "have got" where American prefers "have".', exampleAr: 'تسمح البريطانية بـ "have got" حيث تفضّل الأمريكية "have".' },
      { english: 'Irregular plural', arabic: 'جمع غير قياسي', example: 'British "maths" contrasts with American "math".', exampleAr: 'تقابل "maths" البريطانية "math" الأمريكية.' },
      { english: 'Inversion', arabic: 'قلب ترتيب الكلمات', example: 'Inversion after "nor" is compulsory in both varieties.', exampleAr: 'قلب الترتيب بعد "nor" إلزامي في كلا الصورتين.' },
    ],
    sentences: [
      { english: 'British English prefers the present perfect where American English accepts the simple past.', arabic: 'تفضّل البريطانية المضارع التام حيث تقبل الأمريكية الماضي البسيط.' },
      { english: 'Collective nouns take plural verbs in Britain but singular verbs in America.', arabic: 'تأخذ أسماء الجمع أفعالاً جمعاً في بريطانيا وأفعالاً مفردة في أمريكا.' },
      { english: 'Prepositions differ stubbornly between the two standard varieties.', arabic: 'تختلف حروف الجر بعناد بين الصورتين المعياريتين.' },
      { english: 'The subjunctive survives more robustly in American formal writing.', arabic: 'تبقى صيغة الوجوب أقوى في الكتابة الأمريكية الرسمية.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي صيغة يستخدمها الأمريكيون عادةً مع "just"؟',
        data: { options: ['I just ate.', 'I have just eaten.', 'I had just eaten.', 'I am just eating.'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The British say "at the weekend", but Americans say ___ the weekend.',
        data: { answer: 'on' }
      },
      {
        type: 'mcq',
        promptAr: 'أي جملة تُعد مقبولة في الإنجليزية البريطانية أكثر من الأمريكية؟',
        data: { options: ['The team are playing well.', 'The team is playing well.', 'The team plays well.', 'The team has played well.'], correct: 0 }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: تفضّل البريطانية المضارع التام حيث تقبل الأمريكية الماضي البسيط',
        data: { answer: 'British English prefers the present perfect where American English accepts the simple past', alternatives: ['British English favours the present perfect whereas American English accepts the simple past'] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح نحوي مع معناه العربي',
        data: {
          pairs: [
            { english: 'Present perfect', arabic: 'المضارع التام' },
            { english: 'Subjunctive', arabic: 'صيغة الوجوب' },
            { english: 'Tag question', arabic: 'السؤال الذيل' },
            { english: 'Collective noun', arabic: 'اسم الجمع' },
          ]
        }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة صحيحة',
        data: { words: ['Collective', 'nouns', 'take', 'plural', 'verbs', 'in', 'Britain'], correctOrder: [0, 1, 2, 3, 4, 5, 6] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي كلمة تُعد التصريف الثالث الأمريكي للفعل get؟',
        data: { options: ['gotten', 'got', 'get', 'getting'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'كيف يكتب البريطانيون اختصار الرياضيات؟',
        data: { options: ['maths', 'math', 'mathematics', 'maths. (بلا اختلاف)'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي صيغة وجوب تفضّلها الإنجليزية الأمريكية الرسمية؟',
        data: { options: ['I demand that he be present.', 'I demand that he is present.', 'I demand him to be present.', 'I demand he present.'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u05-l03': {
    lessonId: 'C2-u05-l03',
    passingScore: 70,
    vocab: [
      { english: 'Received Pronunciation', arabic: 'النطق المعياري', example: 'Received Pronunciation was long the accent of the BBC.', exampleAr: 'كان النطق المعياري طويلاً لكنة هيئة الإذاعة البريطانية.' },
      { english: 'Estuary English', arabic: 'إنجليزية المصب', example: 'Estuary English spreads outwards from the Thames estuary.', exampleAr: 'تنتشر إنجليزية المصب من مصب نهر التايمز إلى الخارج.' },
      { english: 'Cockney', arabic: 'لهجة كوكني', example: 'Cockney rhyming slang confuses most outsiders.', exampleAr: 'تُربك العامية الإيقاعية الكوكنية معظم الغرباء.' },
      { english: 'Geordie', arabic: 'لهجة جوردي', example: 'Geordie is spoken around Newcastle upon Tyne.', exampleAr: 'تُتحدث لهجة جوردي حول نيوكاسل أبون تاين.' },
      { english: 'Scouse', arabic: 'لهجة سكاوس', example: 'Scouse vowels are instantly recognisable to Britons.', exampleAr: 'صوائت لهجة سكاوس يُعرفها البريطانيون فوراً.' },
      { english: 'General American', arabic: 'الإنجليزية الأمريكية العامة', example: 'General American lacks the broad distinctions of Boston or Brooklyn.', exampleAr: 'تفتقر الأمريكية العامة إلى الفروق الواسعة في بوسطن أو بروكلين.' },
      { english: 'Rhoticity', arabic: 'نطق الراء', example: 'Rhoticity distinguishes most American accents from RP.', exampleAr: 'يميّز نطق الراء معظم اللكنات الأمريكية عن النطق المعياري.' },
      { english: 'Vowel shift', arabic: 'تحول الصوائت', example: 'The Great Vowel Shift reshaped English pronunciation.', exampleAr: 'أعاد تحول الصوائت الكبير تشكيل النطق الإنجليزي.' },
      { english: 'Glottal stop', arabic: 'الوقف الحنجري', example: 'The glottal stop replaces /t/ in many urban accents.', exampleAr: 'يستبدل الوقف الحنجري صوت /t/ في لكنات حضرية كثيرة.' },
      { english: 'Intonation pattern', arabic: 'نمط التنغيم', example: 'Australian English often ends statements with a rising intonation pattern.', exampleAr: 'غالباً ما تنتهي الإنجليزية الأسترالية الجمل الخبرية بنمط تنغيم صاعد.' },
    ],
    sentences: [
      { english: 'Received Pronunciation is no longer the monopoly of broadcasters.', arabic: 'لم يعد النطق المعياري حكراً على المذيعين.' },
      { english: 'Speakers of General American pronounce the final /r/ in "car".', arabic: 'ينطق متحدثو الأمريكية العامة الراء الأخيرة في كلمة "car".' },
      { english: 'The glottal stop is spreading through southern British accents.', arabic: 'ينتشر الوقف الحنجري في اللكنات البريطانية الجنوبية.' },
      { english: 'Listeners identify regional accents from vowel quality alone.', arabic: 'يتعرّف المستمعون على اللكنات الإقليمية من جودة الصوائت وحدها.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ما هو Received Pronunciation؟',
        data: { options: ['النطق المعياري البريطاني', 'النطق الأمريكي العام', 'النطق الأسترالي', 'النطق الأيرلندي'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل لكنة مع المنطقة التي ترتبط بها',
        data: {
          pairs: [
            { english: 'Cockney', arabic: 'لندن' },
            { english: 'Geordie', arabic: 'نيوكاسل' },
            { english: 'Scouse', arabic: 'ليفربول' },
            { english: 'Estuary English', arabic: 'مصب التايمز' },
          ]
        }
      },
      {
        type: 'mcq',
        promptAr: 'ما السمة التي تميّز معظم اللكنات الأمريكية عن النطق المعياري البريطاني؟',
        data: { options: ['نطق الراء في نهاية المقطع', 'إسقاط الصوائت', 'استخدام الوقف الحنجري', 'التنغيم الصاعد'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The ___ stop often replaces /t/ in urban British accents.',
        data: { answer: 'glottal' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: يتعرّف المستمعون على اللكنات الإقليمية من جودة الصوائت',
        data: { answer: 'Listeners identify regional accents by vowel quality', alternatives: ['Listeners recognise regional accents from vowel quality alone'] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أين نشأت لهجة Cockney؟',
        data: { options: ['لندن', 'مانشستر', 'ليفربول', 'اسكتلندا'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما معنى "Rhoticity"؟',
        data: { options: ['نطق صوت الراء بعد الصائت', 'إسقاط الراء', 'إطالة الصوائت', 'رفع النبرة'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي لكنة ترتبط بمدينة ليفربول؟',
        data: { options: ['Scouse', 'Geordie', 'Cockney', 'Estuary'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u05-l04': {
    lessonId: 'C2-u05-l04',
    passingScore: 70,
    vocab: [
      { english: 'Slang', arabic: 'لغة الشارع', example: 'Slang ages faster than any other layer of vocabulary.', exampleAr: 'تشيخ لغة الشارع أسرع من أي طبقة مفردات أخرى.' },
      { english: 'Jargon', arabic: 'المصطلحات المهنية', example: 'Medical jargon excludes patients from their own consultations.', exampleAr: 'تُقصي المصطلحات الطبية المرضى عن استشاراتهم.' },
      { english: 'Register', arabic: 'السجل اللغوي', example: 'Switching register mid-sentence can sound ironic.', exampleAr: 'قد يبدو تغيير السجل اللغوي في منتصف الجملة ساخراً.' },
      { english: 'Code-switching', arabic: 'التبديل اللغوي', example: 'Bilinguals code-switch to signal group membership.', exampleAr: 'يبدّل ثنائيو اللغة لغتهم للإشارة إلى الانتماء الجماعي.' },
      { english: 'Diglossia', arabic: 'الازدواجية اللغوية', example: 'Arabic diglossia separates formal writing from everyday speech.', exampleAr: 'تفصل الازدواجية اللغوية العربية الكتابة الرسمية عن الكلام اليومي.' },
      { english: 'Prestige', arabic: 'الهيبة اللغوية', example: 'Overt prestige attaches to the standard variety.', exampleAr: 'ترتبط الهيبة الظاهرة بالصورة المعيارية.' },
      { english: 'Stigma', arabic: 'الوصمة', example: 'Regional accents once carried social stigma.', exampleAr: 'حملت اللكنات الإقليمية يوماً وصمة اجتماعية.' },
      { english: 'Accommodation', arabic: 'التكيّف اللغوي', example: 'Speakers accommodate their accent to match their interlocutor.', exampleAr: 'يكيّف المتحدثون لكنتهم لتطابق مخاطبهم.' },
      { english: 'Politeness strategy', arabic: 'استراتيجية التأدب', example: 'Indirect requests are a common politeness strategy.', exampleAr: 'الطلبات غير المباشرة استراتيجية تأدب شائعة.' },
      { english: 'Address form', arabic: 'صيغة المخاطبة', example: 'The address form "sir" marks distance, not intimacy.', exampleAr: 'صيغة المخاطبة "سيدي" تدل على المسافة لا على الألفة.' },
    ],
    sentences: [
      { english: 'Code-switching is a skilled communicative resource, not a defect.', arabic: 'التبديل اللغوي مورد تواصلي ماهر لا عيب.' },
      { english: 'Diglossia forces speakers to choose between two registers every day.', arabic: 'تُجبر الازدواجية اللغوية المتحدثين على الاختيار بين سجلين كل يوم.' },
      { english: 'Accommodation often happens below the level of conscious awareness.', arabic: 'غالباً ما يحدث التكيّف اللغوي دون وعي.' },
      { english: 'What counts as polite in Cairo may seem brusque in London.', arabic: 'ما يُعدّ مهذباً في القاهرة قد يبدو فظاً في لندن.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Code-switching"؟',
        data: { options: ['التبديل بين لغتين أو سجلين في الحوار', 'تعلم لغة جديدة', 'نسيان اللغة الأم', 'ترجمة النصوص'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح مع معناه العربي',
        data: {
          pairs: [
            { english: 'Diglossia', arabic: 'الازدواجية اللغوية' },
            { english: 'Prestige', arabic: 'الهيبة اللغوية' },
            { english: 'Accommodation', arabic: 'التكيّف اللغوي' },
            { english: 'Jargon', arabic: 'المصطلحات المهنية' },
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Arabic ___ separates the written standard from everyday speech.',
        data: { answer: 'diglossia' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: التبديل اللغوي مورد تواصلي ماهر لا عيب',
        data: { answer: 'Code-switching is a skilled communicative resource, not a defect', alternatives: ['Code-switching is a skilful communicative resource rather than a defect'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة سليمة',
        data: { words: ['Speakers', 'accommodate', 'their', 'accent', 'to', 'their', 'interlocutor'], correctOrder: [0, 1, 2, 3, 4, 5, 6] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Diglossia"؟',
        data: { options: ['وجود صورتين لغويتين لوظيفتين مختلفتين', 'التحدث بلغتين بطلاقة', 'خلط اللغات في الجملة', 'نسيان اللغة الأم'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يعني "Accommodation" في علم اللغة الاجتماعي؟',
        data: { options: ['تكييف الكلام ليقترب من المخاطب', 'استئجار مكان للمحاضرة', 'تصحيح أخطاء الآخرين', 'فرض اللهجة المعيارية'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي عبارة تصف "Slang"؟',
        data: { options: ['مفردات غير رسمية سريعة التغير', 'مصطلحات قانونية دقيقة', 'لغة ميتة', 'قواعد نحوية ثابتة'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u05-l05': {
    lessonId: 'C2-u05-l05',
    passingScore: 70,
    vocab: [
      { english: 'Pidgin', arabic: 'لغة مبسطة', example: 'A pidgin arises when groups without a common language need to trade.', exampleAr: 'تنشأ اللغة المبسطة عندما تحتاج جماعات بلا لغة مشتركة إلى التجارة.' },
      { english: 'Creole', arabic: 'لغة كريولية', example: 'A creole develops when a pidgin becomes a mother tongue.', exampleAr: 'تتطور اللغة الكريولية عندما تصبح اللغة المبسطة لغة أم.' },
      { english: 'Lingua franca', arabic: 'لغة التواصل المشترك', example: 'English serves as the lingua franca of aviation.', exampleAr: 'تعمل الإنجليزية لغة تواصل مشترك في الطيران.' },
      { english: 'Language shift', arabic: 'التحول اللغوي', example: 'Urban migration accelerates language shift.', exampleAr: 'تُسرّع الهجرة إلى المدن التحول اللغوي.' },
      { english: 'Language death', arabic: 'اندثار اللغة', example: 'Language death usually begins with the youngest generation.', exampleAr: 'يبدأ اندثار اللغة عادةً مع الجيل الأصغر.' },
      { english: 'Endangered language', arabic: 'لغة مهددة', example: 'An endangered language may have fewer than a thousand speakers.', exampleAr: 'قد يكون عدد متحدثي اللغة المهددة أقل من ألف.' },
      { english: 'Revitalization', arabic: 'الإحياء اللغوي', example: 'Revitalization depends on immersion schooling.', exampleAr: 'يعتمد الإحياء اللغوي على التعليم بالانغماس.' },
      { english: 'Borrowing', arabic: 'الاقتراض اللغوي', example: 'Centuries of borrowing left English with a hybrid vocabulary.', exampleAr: 'تركت قرون من الاقتراض معجماً إنجليزياً هجيناً.' },
      { english: 'Neologism', arabic: 'لفظ مستحدث', example: 'Every technology brings a fresh crop of neologisms.', exampleAr: 'تجلب كل تقنية محصولاً جديداً من الألفاظ المستحدثة.' },
      { english: 'Prescriptivism', arabic: 'النزعة المعيارية', example: 'Prescriptivism tells speakers what they ought to say.', exampleAr: 'تخبر النزعة المعيارية المتحدثين بما ينبغي أن يقولوه.' },
    ],
    sentences: [
      { english: 'A creole is a pidgin that has acquired native speakers.', arabic: 'اللغة الكريولية لغة مبسطة اكتسبت متحدثين أصليين.' },
      { english: 'Language shift rarely happens without economic pressure.', arabic: 'نادراً ما يحدث التحول اللغوي دون ضغط اقتصادي.' },
      { english: 'Revitalization succeeds when a community controls the curriculum.', arabic: 'ينجح الإحياء اللغوي عندما يتحكم المجتمع في المنهج.' },
      { english: 'Prescriptivism describes usage rules; descriptivism records actual usage.', arabic: 'تصف النزعة المعيارية قواعد الاستخدام بينما تسجل الوصفية الاستخدام الفعلي.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ما الفرق بين Pidgin و Creole؟',
        data: { options: ['الكريول تصبح لغة أم بينما المبسطة لا', 'لا فرق بينهما', 'المبسطة أقدم', 'الكريول بلا قواعد'], correct: 0 }
      },
      {
        type: 'mcq',
        promptAr: 'أي مصطلح يصف لغة مشتركة بين جماعات مختلفة الألسنة؟',
        data: { options: ['Lingua franca', 'Pidgin', 'Dialect', 'Idiolect'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: A ___ language may have only a few hundred remaining speakers.',
        data: { answer: 'endangered' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: نادراً ما يحدث التحول اللغوي دون ضغط اقتصادي',
        data: { answer: 'Language shift rarely happens without economic pressure', alternatives: ['Language shift seldom occurs without economic pressure'] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح مع معناه العربي',
        data: {
          pairs: [
            { english: 'Creole', arabic: 'لغة كريولية' },
            { english: 'Revitalization', arabic: 'الإحياء اللغوي' },
            { english: 'Neologism', arabic: 'لفظ مستحدث' },
            { english: 'Language death', arabic: 'اندثار اللغة' },
          ]
        }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Lingua franca"؟',
        data: { options: ['لغة تواصل مشتركة بين جماعات مختلفة', 'لغة ميتة', 'لهجة إقليمية', 'لغة اصطناعية'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا تعني "Prescriptivism"؟',
        data: { options: ['وصف ما ينبغي أن يُقال من قواعد', 'تسجيل الاستخدام الفعلي', 'دراسة اللهجات', 'ترجمة النصوص'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي عملية تعيد لغة مهددة إلى الاستخدام اليومي؟',
        data: { options: ['الإحياء اللغوي', 'التحول اللغوي', 'الاقتراض', 'الاندثار'], correct: 0 },
        points: 10
      },
    ],
  },
};
