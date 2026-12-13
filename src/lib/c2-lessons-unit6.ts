import { LessonContent } from './a1-lessons';

export const c2Unit6Lessons: Record<string, LessonContent> = {
  'C2-u06-l01': {
    lessonId: 'C2-u06-l01',
    passingScore: 70,
    vocab: [
      { english: 'Narrative arc', arabic: 'قوس السرد', example: 'Every effective story follows a discernible narrative arc.', exampleAr: 'كل قصة فعّالة تتبع قوساً سردياً يمكن تبيّنه.' },
      { english: 'Imagery', arabic: 'التصوير الحسي', example: 'Her imagery appeals to all five senses at once.', exampleAr: 'تصويرها الحسي يخاطب الحواس الخمس دفعة واحدة.' },
      { english: 'Metaphor', arabic: 'استعارة', example: 'The metaphor equates memory with a restless ocean.', exampleAr: 'الاستعارة تشبّه الذاكرة بمحيط لا يهدأ.' },
      { english: 'Simile', arabic: 'تشبيه', example: 'A simile draws its comparison with the words "like" or "as".', exampleAr: 'التشبيه يعقد مقارنته بأداة مثل «مثل» أو «كأن».' },
      { english: 'Personification', arabic: 'تجسيد', example: 'Personification lends human traits to inanimate things.', exampleAr: 'التجسيد يمنح الأشياء الجامدة سمات بشرية.' },
      { english: 'Sensory detail', arabic: 'تفصيل حسي', example: 'Sensory detail grounds abstraction in the body.', exampleAr: 'التفصيل الحسي يُرسي التجريد في الجسد.' },
      { english: 'Point of view', arabic: 'وجهة النظر', example: 'The novel shifts point of view between chapters.', exampleAr: 'تنتقل الرواية في وجهة النظر بين الفصول.' },
      { english: 'Narrative voice', arabic: 'الصوت السردي', example: 'Her narrative voice is wry, intimate and unmistakable.', exampleAr: 'صوتها السردي ساخر وحميمي لا يُخطئه أحد.' },
      { english: 'Motif', arabic: 'موتيف، فكرة متكررة', example: 'The river recurs as a motif of loss.', exampleAr: 'يتكرر النهر موتيفاً للفقد.' },
      { english: 'Pacing', arabic: 'إيقاع السرد', example: 'Pacing governs how quickly the reader is carried forward.', exampleAr: 'إيقاع السرد يحكم سرعة اندفاع القارئ إلى الأمام.' },
      { english: 'Symbolism', arabic: 'الرمزية', example: 'Symbolism layers private meaning onto ordinary objects.', exampleAr: 'الرمزية تُضفي معنى خاصاً على أشياء عادية.' },
      { english: 'Show, don\'t tell', arabic: 'أظهر ولا تخبر', example: 'Show, don\'t tell turns summary into lived experience.', exampleAr: '«أظهر ولا تخبر» يحوّل التلخيص إلى تجربة معيشة.' },
    ],
    sentences: [
      { english: 'Imagery anchors abstract emotion in concrete sensation.', arabic: 'التصوير الحسي يرسّخ العاطفة المجردة في إحساس ملموس.' },
      { english: 'A well-placed motif echoes without announcing itself.', arabic: 'الموتيف المحكم يتردد صداه دون أن يعلن عن نفسه.' },
      { english: 'Pacing decides whether a scene breathes or suffocates.', arabic: 'الإيقاع يحدد ما إذا كان المشهد يتنفس أم يختنق.' },
      { english: 'The narrator\'s voice colours every sentence she writes.', arabic: 'صوت الراوي يصبغ كل جملة يكتبها.' },
      { english: 'Show, don\'t tell invites the reader to infer meaning.', arabic: '«أظهر ولا تخبر» يدعو القارئ إلى استنتاج المعنى.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي عنصر سردي يعتمد على الحواس الخمس بشكل مباشر؟',
        data: { options: ['التصوير الحسي', 'قوس السرد', 'وجهة النظر', 'الرمزية'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح سردي بتعريبه:',
        data: {
          pairs: [
            { english: 'narrative arc', arabic: 'قوس السرد' },
            { english: 'imagery', arabic: 'التصوير الحسي' },
            { english: 'motif', arabic: 'فكرة متكررة' },
            { english: 'pacing', arabic: 'إيقاع السرد' },
            { english: 'simile', arabic: 'تشبيه' }
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل المصطلح: A ___ draws a comparison using "like" or "as".',
        data: { answer: 'simile', alternatives: ['Simile'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['sensation', 'Imagery', 'emotion', 'anchors', 'in'], correctOrder: [1, 3, 2, 4, 0] }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: الإيقاع يحكم سرعة السرد.',
        data: { answer: 'Pacing governs the pace of the narrative', alternatives: ['Pacing controls the speed of the narrative', 'Pacing governs how quickly the narrative moves'] }
      },
      {
        type: 'mcq',
        promptAr: 'ما الفرق الجوهري بين الاستعارة والتشبيه؟',
        data: { options: ['الاستعارة تنسب الصفة مباشرة دون أداة تشبيه', 'لا فرق بينهما إطلاقاً', 'التشبيه أبلغ من الاستعارة دائماً', 'الاستعارة تختص بالشعر وحده'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي مصطلح يعني إضفاء سمات بشرية على الأشياء الجامدة؟',
        data: { options: ['التجسيد', 'التشبيه', 'الرمزية', 'الموتيف'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يعني مبدأ «أظهر ولا تخبر» في الكتابة السردية؟',
        data: { options: ['عرض المشهد بتفاصيله ليستنتج القارئ المعنى بنفسه', 'إخفاء المعلومة عن القارئ', 'سرد الأحداث بسرعة دون تفاصيل', 'شرح الفكرة مباشرة في مقدمة النص'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: صوت الراوي يصبغ كل جملة.',
        data: { answer: 'The narrator\'s voice colours every sentence', alternatives: ['The narrator\'s voice colors every sentence', 'The narrative voice colours every sentence'] },
        points: 10
      },
    ],
  },
  'C2-u06-l02': {
    lessonId: 'C2-u06-l02',
    passingScore: 70,
    vocab: [
      { english: 'Sentence variety', arabic: 'تنويع الجمل', example: 'Sentence variety keeps the prose from flattening into monotony.', exampleAr: 'تنويع الجمل يمنع النثر من التسطح إلى رتابة.' },
      { english: 'Cumulative sentence', arabic: 'جملة تراكمية', example: 'A cumulative sentence adds detail after the main clause.', exampleAr: 'الجملة التراكمية تضيف تفاصيل بعد الجملة الرئيسية.' },
      { english: 'Periodic sentence', arabic: 'جملة معلّقة', example: 'A periodic sentence withholds its main clause until the end.', exampleAr: 'الجملة المعلّقة تؤخر جملتها الرئيسية إلى النهاية.' },
      { english: 'Parallelism', arabic: 'التوازي', example: 'Parallelism balances ideas of equal weight.', exampleAr: 'التوازي يوازن بين أفكار متساوية الثقل.' },
      { english: 'Dangling modifier', arabic: 'مسند معلّق', example: 'A dangling modifier attaches to the wrong subject.', exampleAr: 'المسند المعلّق يتعلق بفاعل خاطئ.' },
      { english: 'Tense consistency', arabic: 'اتساق الزمن', example: 'Tense consistency keeps the reader oriented in time.', exampleAr: 'اتساق الزمن يبقي القارئ مهتدياً في الزمن.' },
      { english: 'Active construction', arabic: 'البناء للمعلوم', example: 'Active construction gives the sentence a clear agent.', exampleAr: 'البناء للمعلوم يمنح الجملة فاعلاً واضحاً.' },
      { english: 'Comma splice', arabic: 'وصل بفاصلة خاطئ', example: 'A comma splice joins two independent clauses with a comma.', exampleAr: 'وصل الفاصلة الخاطئ يربط جملتين مستقلتين بفاصلة.' },
      { english: 'Sentence fragment', arabic: 'جملة ناقصة', example: 'A deliberate fragment can quicken the rhythm.', exampleAr: 'الجملة الناقصة المتعمدة قد تسرّع الإيقاع.' },
      { english: 'Subordination', arabic: 'التبعية', example: 'Subordination ranks one idea beneath another.', exampleAr: 'التبعية تُنزل فكرة تحت أخرى.' },
      { english: 'Cadence', arabic: 'نغمة الجملة', example: 'Cadence is the rise and fall of a sentence.', exampleAr: 'النغمة هي صعود الجملة وهبوطها.' },
      { english: 'Free indirect style', arabic: 'السرد الحر غير المباشر', example: 'Free indirect style fuses narrator and character.', exampleAr: 'السرد الحر غير المباشر يدمج الراوي بالشخصية.' },
    ],
    sentences: [
      { english: 'A cumulative sentence gathers detail as it advances.', arabic: 'الجملة التراكمية تجمع التفاصيل كلما تقدمت.' },
      { english: 'Parallelism gives equal weight to equal ideas.', arabic: 'التوازي يمنح الأفكار المتساوية ثقلاً متساوياً.' },
      { english: 'The dangling modifier confuses the reader about who acts.', arabic: 'المسند المعلّق يربك القارئ حول من يقوم بالفعل.' },
      { english: 'A sentence fragment, used sparingly, can land like a punch.', arabic: 'الجملة الناقصة، إذا استُخدمت باعتدال، قد تقع كاللكمة.' },
      { english: 'Tense consistency prevents the narrative from slipping in time.', arabic: 'اتساق الزمن يمنع السرد من الانزلاق في الزمن.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي جملة تحتوي مسنداً معلّقاً (dangling modifier)؟',
        data: { options: ['Walking home, the rain soaked me.', 'Walking home, I was soaked by the rain.', 'As I walked home, the rain soaked me.', 'The rain soaked me as I walked home.'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل بالفعل في الزمن الماضي: She ___ (open) the letter and read it slowly.',
        data: { answer: 'opened' }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة معلّقة صحيحة:',
        data: { words: ['oriented', 'A', 'sentence', 'keeps', 'the', 'reader', 'periodic'], correctOrder: [1, 6, 2, 3, 4, 5, 0] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح نحوي بأسلوبي بتعريبه:',
        data: {
          pairs: [
            { english: 'parallelism', arabic: 'التوازي' },
            { english: 'subordination', arabic: 'التبعية' },
            { english: 'cadence', arabic: 'نغمة الجملة' },
            { english: 'comma splice', arabic: 'وصل بفاصلة خاطئ' },
            { english: 'sentence fragment', arabic: 'جملة ناقصة' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: التوازي يمنح الأفكار المتساوية ثقلاً متساوياً.',
        data: { answer: 'Parallelism gives equal weight to equal ideas', alternatives: ['Parallelism lends equal weight to equal ideas'] }
      },
      {
        type: 'mcq',
        promptAr: 'ما وظيفة التبعية (subordination) في بناء الجملة؟',
        data: { options: ['ترتيب فكرة ثانوية تحت فكرة رئيسية', 'حذف الفاعل من الجملة', 'إطالة الجملة بلا داعٍ', 'تحويل الجملة الخبرية إلى سؤال'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي صياغة تصحح وصل الفاصلة (comma splice)؟',
        data: { options: ['I came, I saw, I conquered.', 'I came; I saw; I conquered.', 'I came I saw I conquered.', 'I came and, I saw.'], correct: 1 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل بالمبني للمجهول: The report ___ (write) by the editor yesterday.',
        data: { answer: 'was written' },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يحقق تنويع الجمل في النثر؟',
        data: { options: ['يمنع الرتابة ويحافظ على انتباه القارئ', 'يطيل النص دون فائدة', 'يزيد الغموض المتعمد', 'يلغي الحاجة إلى المراجعة'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u06-l03': {
    lessonId: 'C2-u06-l03',
    passingScore: 70,
    vocab: [
      { english: 'Manuscript', arabic: 'المخطوطة', example: 'She revised the manuscript four times.', exampleAr: 'راجعت المخطوطة أربع مرات.' },
      { english: 'First draft', arabic: 'المسودة الأولى', example: 'The first draft is only for the writer\'s eyes.', exampleAr: 'المسودة الأولى لعيني الكاتب وحدهما.' },
      { english: 'Revision', arabic: 'المراجعة', example: 'Revision is where the real writing happens.', exampleAr: 'المراجعة هي حيث تحدث الكتابة الحقيقية.' },
      { english: 'Beta reader', arabic: 'قارئ تجريبي', example: 'A beta reader flags confusion before publication.', exampleAr: 'القارئ التجريبي يكشف مواضع الالتباس قبل النشر.' },
      { english: 'Developmental edit', arabic: 'تحرير بنيوي', example: 'A developmental edit rethinks structure, not commas.', exampleAr: 'التحرير البنيوي يعيد النظر في البنية لا في الفواصل.' },
      { english: 'Line edit', arabic: 'تحرير سطري', example: 'A line edit polishes rhythm sentence by sentence.', exampleAr: 'التحرير السطري يصقل الإيقاع جملةً جملة.' },
      { english: 'Proofread', arabic: 'تدقيق لغوي نهائي', example: 'Proofread for typos before the file goes to print.', exampleAr: 'دقّق الأخطاء المطبعية قبل إرسال الملف إلى الطباعة.' },
      { english: 'Excerpt', arabic: 'مقتطف', example: 'The magazine published an excerpt from her novel.', exampleAr: 'نشرت المجلة مقتطفاً من روايتها.' },
      { english: 'Anthology', arabic: 'مختارات', example: 'Her story appears in a new anthology.', exampleAr: 'قصتها تظهر في مختارات جديدة.' },
      { english: 'Workshop', arabic: 'ورشة كتابة', example: 'The workshop scrutinised every opening line.', exampleAr: 'دقّقت الورشة كل سطر افتتاحي.' },
      { english: 'Read aloud', arabic: 'القراءة بصوت عالٍ', example: 'Read aloud to hear where the prose stumbles.', exampleAr: 'اقرأ بصوت عالٍ لتسمع أين يتعثر النثر.' },
      { english: 'Deadline', arabic: 'الموعد النهائي', example: 'The deadline forced her to stop tinkering.', exampleAr: 'أرغمها الموعد النهائي على الكف عن العبث.' },
    ],
    sentences: [
      { english: 'Revision is not polishing; it is re-seeing the whole.', arabic: 'المراجعة ليست تلميعاً بل إعادة رؤية للكل.' },
      { english: 'A beta reader hears what the author can no longer hear.', arabic: 'القارئ التجريبي يسمع ما لم يعد المؤلف يسمعه.' },
      { english: 'Reading aloud exposes awkward rhythm instantly.', arabic: 'القراءة بصوت عالٍ تكشف الإيقاع المتعثر فوراً.' },
      { english: 'The deadline ended her endless tinkering.', arabic: 'أنهى الموعد النهائي عبثها الذي لا ينتهي.' },
      { english: 'A developmental edit can save a book from itself.', arabic: 'قد ينقذ التحرير البنيوي الكتاب من نفسه.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'استمع إلى المقابلة: ماذا تقول الكاتبة عن المسودة الأولى؟',
        data: { options: ['إنها مادة خام لا تُنشر كما هي', 'إنها النسخة النهائية', 'إنها تُنشر دون مراجعة', 'إنها بلا قيمة على الإطلاق'], correct: 0 }
      },
      {
        type: 'mcq',
        promptAr: 'استمع إلى المقابلة: أي نوع من التحرير يعيد النظر في البنية؟',
        data: { options: ['التحرير البنيوي', 'التحرير السطري', 'التدقيق اللغوي النهائي', 'القراءة التجريبية'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل بما سمعته: A ___ reader flags confusion before publication.',
        data: { answer: 'beta', alternatives: ['Beta'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة سمعتها في المقابلة:',
        data: { words: ['hears', 'beta', 'A', 'author', 'reader', 'what', 'the', 'cannot', 'hear'], correctOrder: [2, 1, 4, 0, 5, 6, 3, 7, 8] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح من المقابلة بتعريبه:',
        data: {
          pairs: [
            { english: 'manuscript', arabic: 'المخطوطة' },
            { english: 'revision', arabic: 'المراجعة' },
            { english: 'excerpt', arabic: 'مقتطف' },
            { english: 'anthology', arabic: 'مختارات' },
            { english: 'deadline', arabic: 'الموعد النهائي' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: القراءة بصوت عالٍ تكشف الإيقاع المتعثر.',
        data: { answer: 'Reading aloud exposes awkward rhythm', alternatives: ['Reading aloud reveals an awkward rhythm', 'Reading aloud exposes an awkward rhythm'] }
      },
      {
        type: 'mcq',
        promptAr: 'لماذا تقرأ الكاتبة نصها بصوت عالٍ؟',
        data: { options: ['لتسمع مواضع التعثر في النثر', 'لتسجل صوتها للنشر', 'لترضي الناشر', 'لتختصر النص قبل التسليم'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما الفرق بين التحرير البنيوي والتحرير السطري؟',
        data: { options: ['البنيوي يعيد النظر في البنية الكلية، والسطري يصقل الجمل واحدة واحدة', 'لا فرق بينهما', 'السطري أعمق أثراً من البنيوي', 'البنيوي يقتصر على تصميم الغلاف'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما وظيفة القارئ التجريبي في عملية النشر؟',
        data: { options: ['يكشف مواضع الالتباس قبل النشر', 'يتولى تحرير الكتاب نهائياً', 'يتعاقد مع الناشر', 'يصمم غلاف الكتاب'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: She revised the ___ four times.',
        data: { answer: 'manuscript' },
        points: 10
      },
    ],
  },
  'C2-u06-l04': {
    lessonId: 'C2-u06-l04',
    passingScore: 70,
    vocab: [
      { english: 'Workshop feedback', arabic: 'ملاحظات الورشة', example: 'Workshop feedback should be specific and actionable.', exampleAr: 'ملاحظات الورشة ينبغي أن تكون محددة وقابلة للتنفيذ.' },
      { english: 'Actionable', arabic: 'قابل للتنفيذ', example: 'Give me actionable notes, not vague praise.', exampleAr: 'أعطني ملاحظات قابلة للتنفيذ لا مديحاً غامضاً.' },
      { english: 'Tactful', arabic: 'لبق', example: 'A tactful reader can be devastatingly honest.', exampleAr: 'القارئ اللبق يستطيع أن يكون صريحاً بشكل مدمّر.' },
      { english: 'To workshop a draft', arabic: 'عرض مسودة على الورشة', example: 'She workshopped the draft twice before submitting.', exampleAr: 'عرضت المسودة على الورشة مرتين قبل التسليم.' },
      { english: 'To flag', arabic: 'ينبّه إلى', example: 'Flag the passages where you lost interest.', exampleAr: 'نبّه إلى المقاطع التي فقدت فيها الاهتمام.' },
      { english: 'To derail', arabic: 'يخرج بالمناقشة عن مسارها', example: 'One harsh comment can derail the whole discussion.', exampleAr: 'تعليق قاسٍ واحد قد يخرج المناقشة كلها عن مسارها.' },
      { english: 'To hedge', arabic: 'يتحفظ في الحكم', example: 'Hedge your claims so they sound like opinion.', exampleAr: 'تحفّظ في أحكامك لتبدو رأياً لا حقيقة.' },
      { english: 'Straw man', arabic: 'حجة وهمية', example: 'Do not answer a straw man instead of her argument.', exampleAr: 'لا تردّ على حجة وهمية بدل حجتها الحقيقية.' },
      { english: 'To concede', arabic: 'يسلّم بنقطة', example: 'Concede the point before you counter it.', exampleAr: 'سلّم بالنقطة قبل أن تعترض عليها.' },
      { english: 'To build on', arabic: 'يبني على', example: 'Build on what works instead of listing faults.', exampleAr: 'ابنِ على ما ينجح بدل تعداد العيوب.' },
      { english: 'Line-by-line', arabic: 'سطراً بسطر', example: 'We went line-by-line through the opening scene.', exampleAr: 'مررنا سطراً بسطر على المشهد الافتتاحي.' },
      { english: 'Takeaway', arabic: 'خلاصة قابلة للعمل', example: 'End with one concrete takeaway for the writer.', exampleAr: 'اختم بخلاصة ملموسة واحدة للكاتب.' },
    ],
    sentences: [
      { english: 'Specific feedback beats generous praise.', arabic: 'الملاحظات المحددة تتفوق على المديح السخي.' },
      { english: 'Concede the point, then explain why it still fails.', arabic: 'سلّم بالنقطة ثم اشرح لماذا تظل قاصرة.' },
      { english: 'A straw man flatters the critic and insults the writer.', arabic: 'حجة القش تُطرّي الناقد وتُهين الكاتب.' },
      { english: 'Build on what works before you list what doesn\'t.', arabic: 'ابنِ على ما ينجح قبل تعداد ما لا ينجح.' },
      { english: 'One concrete takeaway is worth ten vague objections.', arabic: 'خلاصة ملموسة واحدة تساوي عشر اعتراضات غامضة.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي عبارة تمثل ملاحظة قابلة للتنفيذ في ورشة كتابة؟',
        data: { options: ['المشهد الثاني يفقد التوتر لأن الحوار يشرح ما فعله الحدث بالفعل', 'المشهد الثاني سيئ', 'لم أحب النص إجمالاً', 'أنت لا تكتب جيداً'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل بالكلمة المناسبة: ___ the point before you counter it.',
        data: { answer: 'Concede', alternatives: ['concede'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['beats', 'feedback', 'praise', 'Specific', 'generous'], correctOrder: [3, 1, 0, 4, 2] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح من الورشة بتعريبه:',
        data: {
          pairs: [
            { english: 'actionable', arabic: 'قابل للتنفيذ' },
            { english: 'tactful', arabic: 'لبق' },
            { english: 'to flag', arabic: 'ينبّه إلى' },
            { english: 'straw man', arabic: 'حجة وهمية' },
            { english: 'takeaway', arabic: 'خلاصة قابلة للعمل' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: ابنِ على ما ينجح قبل تعداد العيوب.',
        data: { answer: 'Build on what works before you list the faults', alternatives: ['Build on what works before listing the faults', 'Build on what works instead of listing the faults'] }
      },
      {
        type: 'mcq',
        promptAr: 'لماذا يُنصح بالتسليم بنقطة الخصم قبل الاعتراض عليها؟',
        data: { options: ['لأن ذلك يجعل النقد أكثر إقناعاً ولباقة', 'لأن الناقد مخطئ دائماً', 'لتقصير مدة النقاش', 'لتجنب الحديث عن النص'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما هي «حجة القش» (straw man)؟',
        data: { options: ['حجة مشوهة تُنسب إلى الخصم ليسهل دحضها', 'حجة قوية مدعومة بالأدلة', 'ملخص محايد للنص', 'سؤال بلاغي بلا جواب'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: الملاحظات المحددة تتفوق على المديح السخي.',
        data: { answer: 'Specific feedback beats generous praise', alternatives: ['Specific notes beat generous praise', 'Specific feedback is better than generous praise'] },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Flag the passages where you ___ interest.',
        data: { answer: 'lost' },
        points: 10
      },
    ],
  },
  'C2-u06-l05': {
    lessonId: 'C2-u06-l05',
    passingScore: 70,
    vocab: [
      { english: 'Narrative arc', arabic: 'قوس السرد', example: 'The narrative arc bends towards an unexpected resolution.', exampleAr: 'ينحني قوس السرد نحو خاتمة غير متوقعة.' },
      { english: 'Imagery', arabic: 'التصوير الحسي', example: 'Imagery does the work that explanation cannot.', exampleAr: 'التصوير الحسي يؤدي ما لا يستطيعه التفسير.' },
      { english: 'Pacing', arabic: 'إيقاع السرد', example: 'The pacing slackens in the middle section.', exampleAr: 'يتراخى إيقاع السرد في القسم الأوسط.' },
      { english: 'Revision', arabic: 'المراجعة', example: 'Revision is re-seeing, not repainting.', exampleAr: 'المراجعة إعادة رؤية لا إعادة طلاء.' },
      { english: 'Beta reader', arabic: 'قارئ تجريبي', example: 'Her beta reader caught the muddled timeline.', exampleAr: 'كشف قارئها التجريبي التسلسل الزمني المشوش.' },
      { english: 'Actionable', arabic: 'قابل للتنفيذ', example: 'Actionable notes name the page and the problem.', exampleAr: 'الملاحظات القابلة للتنفيذ تحدد الصفحة والمشكلة.' },
      { english: 'To concede', arabic: 'يسلّم بنقطة', example: 'Concede the minor point to win the major one.', exampleAr: 'سلّم بالنقطة الصغيرة لتكسب الكبرى.' },
      { english: 'Motif', arabic: 'موتيف، فكرة متكررة', example: 'The motif returns in the final paragraph.', exampleAr: 'يعود الموتيف في الفقرة الأخيرة.' },
      { english: 'Dangling modifier', arabic: 'مسند معلّق', example: 'The dangling modifier betrays a careless revision.', exampleAr: 'المسند المعلّق يفضح مراجعة متعجلة.' },
      { english: 'Free indirect style', arabic: 'السرد الحر غير المباشر', example: 'Free indirect style lets the narrator borrow the character\'s idiom.', exampleAr: 'السرد الحر غير المباشر يتيح للراوي استعارة لغة الشخصية.' },
    ],
    sentences: [
      { english: 'Imagery earns the emotion that summary merely asserts.', arabic: 'التصوير الحسي يستحق العاطفة التي يكتفي التلخيص بتأكيدها.' },
      { english: 'A sagging middle usually signals a failure of pacing.', arabic: 'الوسط المتراخي عادةً يشير إلى خلل في الإيقاع.' },
      { english: 'Concede small points to protect the larger argument.', arabic: 'سلّم بالنقاط الصغيرة لتحمي الحجة الكبرى.' },
      { english: 'Revision begins where the first draft stops pretending.', arabic: 'تبدأ المراجعة حيث تكف المسودة الأولى عن التظاهر.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي عيب أسلوبي يفضح مراجعة متعجلة؟',
        data: { options: ['المسند المعلّق', 'التصوير الحسي', 'الموتيف', 'قوس السرد'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح بتعريبه من دروس الوحدة:',
        data: {
          pairs: [
            { english: 'narrative arc', arabic: 'قوس السرد' },
            { english: 'imagery', arabic: 'التصوير الحسي' },
            { english: 'revision', arabic: 'المراجعة' },
            { english: 'beta reader', arabic: 'قارئ تجريبي' },
            { english: 'motif', arabic: 'فكرة متكررة' }
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The ___ returns in the final paragraph.',
        data: { answer: 'motif' }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['the', 'small', 'argument', 'Concede', 'protect', 'to', 'points', 'larger'], correctOrder: [3, 1, 6, 5, 4, 0, 7, 2] }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: المراجعة إعادة رؤية لا إعادة طلاء.',
        data: { answer: 'Revision is re-seeing, not repainting', alternatives: ['Revision means seeing again, not repainting'] }
      },
      {
        type: 'mcq',
        promptAr: 'ماذا تعني ملاحظة «قابلة للتنفيذ» في سياق الورشة؟',
        data: { options: ['تحدد المشكلة بدقة وتقترح تعديلاً ممكناً', 'تشير إلى ذوق الناقد الشخصي', 'تمدح الكاتب دون تفصيل', 'تلخص القصة كلها'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي اقتران صحيح بين المصطلح ووظيفته؟',
        data: { options: ['الإيقاع — التحكم في سرعة تقدم القارئ', 'الإيقاع — وصف المكان', 'الموتيف — كتابة الحوار', 'التصوير الحسي — تنظيم الفصول'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما الفائدة الأساسية من القارئ التجريبي؟',
        data: { options: ['يكشف مواضع الالتباس قبل النشر', 'يمنح الكتاب شرعية قانونية', 'يحرر النص تحريراً نهائياً', 'يختار غلاف الكتاب'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: سلّم بالنقاط الصغيرة لتحمي الحجة الكبرى.',
        data: { answer: 'Concede small points to protect the larger argument', alternatives: ['Concede the small points to protect the larger argument'] },
        points: 10
      },
    ],
  },
};
