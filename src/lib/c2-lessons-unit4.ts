import { LessonContent } from './a1-lessons';

export const c2Unit4Lessons: Record<string, LessonContent> = {
  'C2-u04-l01': {
    lessonId: 'C2-u04-l01',
    passingScore: 70,
    vocab: [
      { english: 'Source text', arabic: 'النص المصدر', example: 'The source text was written in classical Arabic.', exampleAr: 'كُتب النص المصدر بالعربية الفصحى.' },
      { english: 'Target text', arabic: 'النص الهدف', example: 'The target text must read naturally in English.', exampleAr: 'يجب أن يُقرأ النص الهدف بصورة طبيعية بالإنجليزية.' },
      { english: 'Equivalence', arabic: 'التكافؤ', example: 'The translator sought dynamic equivalence rather than word-for-word fidelity.', exampleAr: 'سعى المترجم إلى التكافؤ الديناميكي لا إلى الأمانة الحرفية.' },
      { english: 'Transposition', arabic: 'التبديل النحوي', example: 'Transposition turns a noun into a verb during translation.', exampleAr: 'يحوّل التبديل النحوي الاسم إلى فعل أثناء الترجمة.' },
      { english: 'Modulation', arabic: 'التغيير الدلالي', example: 'Modulation shifts the point of view of a whole phrase.', exampleAr: 'يغيّر التغيير الدلالي زاوية النظر في العبارة بأكملها.' },
      { english: 'Calque', arabic: 'الاقتراض التركيبي', example: 'A calque copies the structure of the source phrase.', exampleAr: 'ينسخ الاقتراض التركيبي بنية العبارة المصدر.' },
      { english: 'Borrowing', arabic: 'الاقتراض اللغوي', example: 'Borrowing retains the original term, such as "sharia".', exampleAr: 'يحتفظ الاقتراض اللغوي بالمصطلح الأصلي مثل "الشريعة".' },
      { english: 'Compensation', arabic: 'التعويض', example: 'Compensation makes up for a lost pun elsewhere in the text.', exampleAr: 'يعوّض التعويض عن تلاعب لفظي ضائع في موضع آخر من النص.' },
      { english: 'Explicitation', arabic: 'الإيضاح', example: 'Explicitation spells out information that the source leaves implicit.', exampleAr: 'يُصرّح الإيضاح بمعلومات يتركها النص المصدر ضمنية.' },
      { english: 'Domestication', arabic: 'التوطين', example: 'Domestication brings the text closer to the target culture.', exampleAr: 'يقرّب التوطين النص من ثقافة اللغة الهدف.' },
    ],
    sentences: [
      { english: 'Equivalence is the central concern of translation theory.', arabic: 'التكافؤ هو الشاغل المركزي في نظرية الترجمة.' },
      { english: 'Transposition and modulation are the translator\'s most reliable tools.', arabic: 'التبديل النحوي والتغيير الدلالي هما أداتا المترجم الأكثر موثوقية.' },
      { english: 'A calque often produces awkward phrasing in the target language.', arabic: 'غالباً ما يُنتج الاقتراض التركيبي صياغة ركيكة في اللغة الهدف.' },
      { english: 'Domestication and foreignization represent opposing strategies.', arabic: 'يمثّل التوطين والتغريب استراتيجيتين متعارضتين.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي استراتيجية تحوّل الاسم إلى فعل أثناء الترجمة؟',
        data: { options: ['التبديل النحوي', 'التكافؤ', 'الاقتراض', 'الحذف'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح ترجمي مع معناه العربي',
        data: {
          pairs: [
            { english: 'Equivalence', arabic: 'التكافؤ' },
            { english: 'Compensation', arabic: 'التعويض' },
            { english: 'Calque', arabic: 'الاقتراض التركيبي' },
            { english: 'Domestication', arabic: 'التوطين' },
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The translator added a footnote to make the allusion explicit, a strategy known as ___.',
        data: { answer: 'explicitation' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: يسعى المترجم إلى التكافؤ الديناميكي لا إلى الأمانة الحرفية',
        data: { answer: 'The translator seeks dynamic equivalence rather than literal fidelity', alternatives: ['The translator aims for dynamic equivalence, not literal fidelity'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة سليمة',
        data: { words: ['Borrowing', 'preserves', 'the', 'original', 'term', 'in', 'the', 'target', 'text'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Equivalence" في الدراسات الترجمية؟',
        data: { options: ['التكافؤ بين النصين', 'الترجمة الحرفية', 'الحذف الكامل', 'النقل الصوتي'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي استراتيجية تعوّض خسارة التلاعب اللفظي في موضع آخر؟',
        data: { options: ['التعويض', 'الحذف', 'الاقتراض', 'التوطين'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Bringing a text closer to the target culture is called ___.',
        data: { answer: 'domestication' },
        points: 10
      },
    ],
  },
  'C2-u04-l02': {
    lessonId: 'C2-u04-l02',
    passingScore: 70,
    vocab: [
      { english: 'Literal translation', arabic: 'الترجمة الحرفية', example: 'A literal translation of the idiom sounded absurd.', exampleAr: 'بدت الترجمة الحرفية للتعبير الاصطلاحي سخيفة.' },
      { english: 'Free translation', arabic: 'الترجمة الحرة', example: 'Free translation conveys the sense rather than the wording.', exampleAr: 'تنقل الترجمة الحرة المعنى لا الألفاظ.' },
      { english: 'Adaptation', arabic: 'التكييف', example: 'Adaptation replaces a cultural reference with a local one.', exampleAr: 'يستبدل التكييف إشارة ثقافية بأخرى محلية.' },
      { english: 'Omission', arabic: 'الحذف', example: 'Omission is justified when a word carries no meaning in context.', exampleAr: 'يُبرَّر الحذف عندما لا تحمل الكلمة معنى في السياق.' },
      { english: 'Addition', arabic: 'الإضافة', example: 'Addition clarifies a pronoun that Arabic leaves implicit.', exampleAr: 'توضّح الإضافة ضميراً تتركه العربية ضمنياً.' },
      { english: 'Word order', arabic: 'ترتيب الكلمات', example: 'Word order must be reshuffled when verb-initial clauses become English.', exampleAr: 'يجب إعادة ترتيب الكلمات عند تحويل الجمل الفعلية إلى الإنجليزية.' },
      { english: 'Nominalization', arabic: 'الاسمية', example: 'Nominalization turns a whole clause into a noun phrase.', exampleAr: 'تحوّل الاسمية الجملة بأكملها إلى عبارة اسمية.' },
      { english: 'Passive voice', arabic: 'المبني للمجهول', example: 'The passive voice foregrounds the patient rather than the agent.', exampleAr: 'يبرز المبني للمجهول المفعول بدلاً من الفاعل.' },
      { english: 'Cohesion', arabic: 'التماسك', example: 'Cohesion is maintained through reference and conjunction.', exampleAr: 'يُحافظ على التماسك عبر الإحالة وأدوات الربط.' },
      { english: 'Anaphora', arabic: 'الإحالة الضميرية', example: 'Anaphora links a pronoun to its earlier antecedent.', exampleAr: 'تربط الإحالة الضميرية الضمير بمرجعه السابق.' },
    ],
    sentences: [
      { english: 'Arabic favours verb-initial clauses, while English requires an explicit subject.', arabic: 'تفضّل العربية الجملة الفعلية، بينما تتطلب الإنجليزية فاعلاً صريحاً.' },
      { english: 'Nominalization is a hallmark of formal academic English.', arabic: 'الاسمية سمة مميزة للإنجليزية الأكاديمية الرسمية.' },
      { english: 'The agent may be deleted when the passive voice is used.', arabic: 'قد يُحذف الفاعل عند استخدام المبني للمجهول.' },
      { english: 'Cohesive devices differ markedly between the two languages.', arabic: 'تختلف أدوات التماسك اختلافاً واضحاً بين اللغتين.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي خيار يصف تحويل الجملة الفعلية إلى عبارة اسمية؟',
        data: { options: ['الاسمية', 'الحذف', 'الإضافة', 'التكييف'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The letter ___ sent yesterday, so the agent remains unknown.',
        data: { answer: 'was' }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة إنجليزية سليمة',
        data: { words: ['English', 'requires', 'an', 'explicit', 'subject', 'in', 'every', 'clause'], correctOrder: [0, 1, 2, 3, 4, 5, 6, 7] }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: تفضّل العربية الجملة الفعلية بينما تتطلب الإنجليزية فاعلاً صريحاً',
        data: { answer: 'Arabic prefers the verbal sentence while English requires an explicit subject', alternatives: ['Arabic favours verb-initial clauses whereas English demands an explicit subject'] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل استراتيجية ترجمية مع وصفها',
        data: {
          pairs: [
            { english: 'Literal translation', arabic: 'نقل الألفاظ كما هي' },
            { english: 'Adaptation', arabic: 'استبدال الإشارة الثقافية' },
            { english: 'Omission', arabic: 'حذف عنصر بلا معنى في السياق' },
            { english: 'Addition', arabic: 'إضافة توضيح ضمني' },
          ]
        }
      },
      {
        type: 'mcq',
        promptAr: 'متى يُحذف الفاعل في الترجمة الإنجليزية؟',
        data: { options: ['عند استخدام المبني للمجهول', 'عند وجود فعل قوي', 'عند الترجمة الحرة', 'عند الاقتراض'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Nominalization"؟',
        data: { options: ['تحويل الفعل أو الصفة إلى اسم', 'حذف الاسم', 'جمع الأسماء', 'ترجمة الأسماء'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي جملة تستخدم المبني للمجهول؟',
        data: { options: ['The report was drafted overnight.', 'The team drafted the report.', 'The report drafts quickly.', 'Drafting the report took hours.'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: ___ devices such as pronouns keep a long text unified.',
        data: { answer: 'Cohesive' },
        points: 10
      },
    ],
  },
  'C2-u04-l03': {
    lessonId: 'C2-u04-l03',
    passingScore: 70,
    vocab: [
      { english: 'Simultaneous interpreting', arabic: 'الترجمة الفورية المتزامنة', example: 'Simultaneous interpreting demands near-total automation of both languages.', exampleAr: 'تتطلب الترجمة الفورية المتزامنة أتمتة شبه كاملة للغتين.' },
      { english: 'Consecutive interpreting', arabic: 'الترجمة التتابعية', example: 'Consecutive interpreting allows the interpreter to take notes.', exampleAr: 'تتيح الترجمة التتابعية للمترجم تدوين الملاحظات.' },
      { english: 'Sight translation', arabic: 'الترجمة المنظورة', example: 'Sight translation means reading a written text aloud in another language.', exampleAr: 'الترجمة المنظورة تعني قراءة نص مكتوب بصوت عالٍ بلغة أخرى.' },
      { english: 'Whispered interpreting', arabic: 'الترجمة الهمسية', example: 'Whispered interpreting serves one or two listeners only.', exampleAr: 'تخدم الترجمة الهمسية مستمعاً أو مستمعين اثنين فقط.' },
      { english: 'Relay interpreting', arabic: 'الترجمة الوسيطة', example: 'Relay interpreting passes through a third language.', exampleAr: 'تمر الترجمة الوسيطة عبر لغة ثالثة.' },
      { english: 'Note-taking', arabic: 'تدوين الملاحظات', example: 'Her note-taking system uses symbols rather than words.', exampleAr: 'يستخدم نظام تدوين ملاحظاتها رموزاً لا كلمات.' },
      { english: 'Décalage', arabic: 'فارق التزامن', example: 'A short décalage keeps the simultaneous rendition accurate.', exampleAr: 'يحافظ فارق التزامن القصير على دقة الأداء المتزامن.' },
      { english: 'Booth', arabic: 'كابينة الترجمة', example: 'The interpreters work from a soundproof booth.', exampleAr: 'يعمل المترجمون من كابينة عازلة للصوت.' },
      { english: 'Source-language speaker', arabic: 'المتحدث باللغة المصدر', example: 'The source-language speaker accelerated towards the end.', exampleAr: 'تسارع المتحدث باللغة المصدر نحو النهاية.' },
      { english: 'Target audience', arabic: 'الجمهور المستهدف', example: 'The target audience was unfamiliar with the technical terms.', exampleAr: 'لم يكن الجمهور المستهدف على دراية بالمصطلحات التقنية.' },
    ],
    sentences: [
      { english: 'Consecutive interpreters take notes while the speaker pauses.', arabic: 'يدوّن مترجمو التتابع ملاحظاتهم أثناء توقف المتحدث.' },
      { english: 'Simultaneous interpreting leaves almost no time for reflection.', arabic: 'لا تترك الترجمة الفورية المتزامنة وقتاً يُذكر للتأمل.' },
      { english: 'A relay interpreter works from a colleague\'s rendition, not from the original.', arabic: 'يعمل المترجم الوسيط انطلاقاً من أداء زميله لا من النص الأصلي.' },
      { english: 'Sight translation is common in legal and medical settings.', arabic: 'تشتهر الترجمة المنظورة في السياقات القانونية والطبية.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي نوع من الترجمة الشفهية يتم أثناء توقف المتحدث؟',
        data: { options: ['الترجمة التتابعية', 'الترجمة الفورية', 'الترجمة الهمسية', 'الترجمة المنظورة'], correct: 0 }
      },
      {
        type: 'mcq',
        promptAr: 'ما وظيفة تدوين الملاحظات في الترجمة التتابعية؟',
        data: { options: ['استعادة بنية الكلام بعد انتهاء المقطع', 'تسجيل الحضور', 'ترجمة أسماء المتحدثين', 'قياس سرعة الكلام'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: In ___ interpreting, the interpreter speaks at the same time as the speaker.',
        data: { answer: 'simultaneous' }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل نوع من الترجمة الشفهية مع وصفه',
        data: {
          pairs: [
            { english: 'Consecutive', arabic: 'الترجمة بعد توقف المتحدث' },
            { english: 'Simultaneous', arabic: 'الترجمة أثناء الكلام' },
            { english: 'Whispered', arabic: 'ترجمة همس لمستمع واحد' },
            { english: 'Relay', arabic: 'الترجمة عبر لغة وسيطة' },
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: تتطلب الترجمة الفورية تركيزاً استثنائياً',
        data: { answer: 'Simultaneous interpreting requires exceptional concentration', alternatives: ['Simultaneous interpretation demands extraordinary focus'] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما الفرق الجوهري بين الترجمة الفورية والتتابعية؟',
        data: { options: ['التوقيت: أثناء الكلام مقابل بعده', 'الدقة: الفورية أدق دائماً', 'اللغة: التتابعية لا تحتاج لغة مصدر', 'المكان: التتابعية في كابينة فقط'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما معنى "Décalage" في الترجمة الفورية؟',
        data: { options: ['فارق التزامن بين المتحدث والمترجم', 'ارتفاع النبرة', 'خطأ في المصطلح', 'توقف الجهاز'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يحدث في الترجمة الوسيطة (relay)؟',
        data: { options: ['تُترجم عبر لغة ثالثة وسيطة', 'تُترجم مباشرة من المصدر', 'تُحذف المصطلحات الصعبة', 'تُكتب بدلاً من النطق'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u04-l04': {
    lessonId: 'C2-u04-l04',
    passingScore: 70,
    vocab: [
      { english: 'Idiom', arabic: 'تعبير اصطلاحي', example: 'The idiom "to break the ice" has no literal equivalent.', exampleAr: 'لا يوجد مقابل حرفي للتعبير الاصطلاحي "كسر الجليد".' },
      { english: 'Proverb', arabic: 'مَثَل', example: 'Proverbs carry the accumulated wisdom of a culture.', exampleAr: 'تحمل الأمثال حكمة ثقافة متراكمة.' },
      { english: 'Euphemism', arabic: 'التلطيف', example: 'A euphemism softens a harsh expression for a polite audience.', exampleAr: 'يلطّف التعبير الملطّف عبارة قاسية لجمهور مهذب.' },
      { english: 'Sarcasm', arabic: 'السخرية', example: 'Sarcasm depends on tone as much as on words.', exampleAr: 'تعتمد السخرية على النبرة بقدر اعتمادها على الكلمات.' },
      { english: 'Colloquialism', arabic: 'تعبير عامي', example: 'The colloquialism belongs in dialogue, not in a treaty.', exampleAr: 'التعبير العامي مكانه الحوار لا المعاهدات.' },
      { english: 'Register', arabic: 'السجل اللغوي', example: 'Register must match the relationship between speaker and listener.', exampleAr: 'يجب أن يطابق السجل اللغوي العلاقة بين المتحدث والمستمع.' },
      { english: 'Connotation', arabic: 'الدلالة الضمنية', example: 'The word "cheap" carries a negative connotation.', exampleAr: 'تحمل كلمة "رخيص" دلالة ضمنية سلبية.' },
      { english: 'Tone', arabic: 'النبرة', example: 'The tone of the letter shifted from warm to glacial.', exampleAr: 'تحوّلت نبرة الرسالة من الدفء إلى البرود الشديد.' },
      { english: 'Taboo language', arabic: 'اللغة المحظورة', example: 'Taboo language is often rendered by a milder equivalent.', exampleAr: 'غالباً ما تُترجم اللغة المحظورة بمقابل ألطف.' },
      { english: 'Formality', arabic: 'الرسمية', example: 'Formality increases with social distance.', exampleAr: 'تزداد الرسمية مع اتساع المسافة الاجتماعية.' },
    ],
    sentences: [
      { english: 'Translating sarcasm without losing the irony is notoriously difficult.', arabic: 'من الصعب للغاية ترجمة السخرية دون فقدان المفارقة.' },
      { english: 'A euphemism protects the listener from an unpleasant truth.', arabic: 'يحمي التلطيف المستمع من حقيقة مؤلمة.' },
      { english: 'Register must be adjusted when a formal text becomes a conversation.', arabic: 'يجب تعديل السجل اللغوي عندما يتحول نص رسمي إلى محادثة.' },
      { english: 'Proverbs rarely survive literal translation intact.', arabic: 'نادراً ما تنجو الأمثال من الترجمة الحرفية سليمة.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي عبارة تلطّف معنى قاسياً؟',
        data: { options: ['التلطيف', 'السخرية', 'العامية', 'النبرة'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح مع معناه العربي',
        data: {
          pairs: [
            { english: 'Idiom', arabic: 'تعبير اصطلاحي' },
            { english: 'Proverb', arabic: 'مَثَل' },
            { english: 'Euphemism', arabic: 'التلطيف' },
            { english: 'Connotation', arabic: 'الدلالة الضمنية' },
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The translator raised the ___ to suit a formal diplomatic setting.',
        data: { answer: 'register' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: يصعب نقل السخرية دون فقدان المفارقة',
        data: { answer: 'It is difficult to convey sarcasm without losing the irony', alternatives: ['Translating sarcasm without losing the irony is difficult'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتب الكلمات لتكوين جملة سليمة',
        data: { words: ['Proverbs', 'rarely', 'survive', 'literal', 'translation', 'intact'], correctOrder: [0, 1, 2, 3, 4, 5] }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "Register" في الترجمة؟',
        data: { options: ['مستوى اللغة الملائم للسياق', 'سجل الحضور', 'دفتر الملاحظات', 'لهجة إقليمية'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'أي تعبير يُستخدم لتلطيف خبر مؤلم؟',
        data: { options: ['He passed away.', 'He died.', 'He is dead.', 'He perished.'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'لماذا يصعب نقل السخرية بين اللغات؟',
        data: { options: ['لأنها تعتمد على النبرة والسياق الثقافي', 'لأنها دائماً كلمات نادرة', 'لأنها غير موجودة في العربية', 'لأنها تحتاج ترجمة حرفية'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u04-l05': {
    lessonId: 'C2-u04-l05',
    passingScore: 70,
    vocab: [
      { english: 'False friend', arabic: 'الصديق الزائف', example: 'The French "actuel" is a false friend of the English "actual".', exampleAr: 'الكلمة الفرنسية "actuel" صديق زائف لكلمة "actual" الإنجليزية.' },
      { english: 'Cognate', arabic: 'كلمة متشابهة الأصل', example: 'Cognates look alike because they share a root.', exampleAr: 'تتشابه الكلمات المتشابهة الأصل لأنها تشترك في الجذر.' },
      { english: 'Collocation', arabic: 'التلازم اللفظي', example: 'Strong collocations make a translation sound native.', exampleAr: 'تجعل التلازمات اللفظية القوية الترجمة تبدو لسانية أصلية.' },
      { english: 'Terminological consistency', arabic: 'اتساق المصطلحات', example: 'Terminological consistency matters more than stylistic variety in technical texts.', exampleAr: 'اتساق المصطلحات أهم من التنوع الأسلوبي في النصوص التقنية.' },
      { english: 'Glossary', arabic: 'معجم المصطلحات', example: 'A glossary locks down recurring terms before the project begins.', exampleAr: 'يثبّت معجم المصطلحات الألفاظ المتكررة قبل بدء المشروع.' },
      { english: 'Style guide', arabic: 'دليل الأسلوب', example: 'The style guide prescribes British spelling throughout.', exampleAr: 'يفرض دليل الأسلوب الإملاء البريطاني في كل النص.' },
      { english: 'Back-translation', arabic: 'الترجمة العكسية', example: 'Back-translation reveals errors that monolingual proofreading misses.', exampleAr: 'تكشف الترجمة العكسية أخطاءً يفوّتها التدقيق أحادي اللغة.' },
      { english: 'Proofreading', arabic: 'التدقيق اللغوي', example: 'Proofreading catches typos but not mistranslations.', exampleAr: 'يلتقط التدقيق اللغوي الأخطاء المطبعية لا أخطاء الترجمة.' },
      { english: 'Quality assurance', arabic: 'ضمان الجودة', example: 'Quality assurance combines revision, review and sampling.', exampleAr: 'يجمع ضمان الجودة بين المراجعة والتدقيق وأخذ العينات.' },
      { english: 'Localization', arabic: 'التوطين', example: 'Localization adapts dates, currencies and imagery, not just words.', exampleAr: 'يكيّف التوطين التواريخ والعملات والصور لا الكلمات فحسب.' },
    ],
    sentences: [
      { english: 'False friends cause more embarrassment than outright ignorance.', arabic: 'تسبب الأصدقاء الزائفة إحراجاً أكثر من الجهل الصريح.' },
      { english: 'Collocations must be checked in a corpus, not guessed.', arabic: 'يجب التحقق من التلازمات اللفظية في مدونة لغوية لا تخمينها.' },
      { english: 'Back-translation is a crude but effective quality check.', arabic: 'الترجمة العكسية فحص جودة بدائي لكنه فعّال.' },
      { english: 'A style guide prevents drift across a long project.', arabic: 'يمنع دليل الأسلوب الانحراف عبر مشروع طويل.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ما معنى "False friend" في الترجمة؟',
        data: { options: ['كلمة متشابهة الشكل ومختلفة المعنى', 'صديق لا يعرف اللغة', 'ترجمة حرفية صحيحة', 'مصطلح تقني نادر'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح مع معناه العربي',
        data: {
          pairs: [
            { english: 'Cognate', arabic: 'كلمة متشابهة الأصل' },
            { english: 'Collocation', arabic: 'التلازم اللفظي' },
            { english: 'Glossary', arabic: 'معجم المصطلحات' },
            { english: 'Proofreading', arabic: 'التدقيق اللغوي' },
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: A ___ translation back into the source language exposes mistranslations.',
        data: { answer: 'back' }
      },
      {
        type: 'translation',
        promptAr: 'ترجم: اتساق المصطلحات أهم من التنوع الأسلوبي في النصوص التقنية',
        data: { answer: 'Terminological consistency matters more than stylistic variety in technical texts', alternatives: ['Terminology consistency is more important than stylistic variation in technical texts'] }
      },
      {
        type: 'mcq',
        promptAr: 'ما الهدف الأساسي من الترجمة العكسية؟',
        data: { options: ['كشف أخطاء الفهم في الترجمة', 'تحسين الأسلوب الأدبي', 'تسريع العمل', 'توطين الصور'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي كلمة تُعد صديقاً زائفاً للمتعلم العربي عند ترجمة "actually"؟',
        data: { options: ['حالياً (actuellement)', 'فعلياً بمعنى في الواقع', 'مؤكداً', 'سريعاً'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما فائدة معجم المصطلحات (glossary) في مشروع ترجمة؟',
        data: { options: ['تثبيت ترجمة المصطلحات المتكررة', 'ترجمة النصوص الأدبية', 'قياس سرعة المترجم', 'تدقيق الإملاء فقط'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Adapting dates, currencies and imagery for a new market is called ___.',
        data: { answer: 'localization' },
        points: 10
      },
    ],
  },
};
