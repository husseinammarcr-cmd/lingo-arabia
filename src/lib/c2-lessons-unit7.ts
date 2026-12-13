import { LessonContent } from './a1-lessons';

export const c2Unit7Lessons: Record<string, LessonContent> = {
  'C2-u07-l01': {
    lessonId: 'C2-u07-l01',
    passingScore: 70,
    vocab: [
      { english: 'Critique', arabic: 'نقد', example: 'Her critique separates intention from achievement.', exampleAr: 'يفصل نقدها بين النية والإنجاز.' },
      { english: 'Review', arabic: 'عرض نقدي، مراجعة', example: 'The review appeared in a weekend supplement.', exampleAr: 'ظهر العرض النقدي في ملحق نهاية الأسبوع.' },
      { english: 'Thesis', arabic: 'أطروحة', example: 'A review needs a defensible thesis, not a plot summary.', exampleAr: 'تحتاج المراجعة إلى أطروحة قابلة للدفاع لا إلى تلخيص حبكة.' },
      { english: 'Evidence', arabic: 'دليل', example: 'Every judgement should rest on textual evidence.', exampleAr: 'كل حكم ينبغي أن يستند إلى دليل من النص.' },
      { english: 'Criterion', arabic: 'معيار', example: 'Apply the same criteria to every film you review.', exampleAr: 'طبّق المعايير نفسها على كل فيلم تراجعه.' },
      { english: 'Verdict', arabic: 'حكم', example: 'The verdict follows the argument, not the reverse.', exampleAr: 'الحكم يتبع الحجة لا العكس.' },
      { english: 'Nuance', arabic: 'فارق دقيق', example: 'She captures the nuance that other critics miss.', exampleAr: 'تلتقط الفارق الدقيق الذي يفوته ناقدون آخرون.' },
      { english: 'Subtext', arabic: 'المعنى المضمر', example: 'The subtext undermines the film\'s stated moral.', exampleAr: 'المعنى المضمر يقوّض المغزى المعلن للفيلم.' },
      { english: 'Self-indulgent', arabic: 'منغمس في الذات', example: 'The final act is self-indulgent and overlong.', exampleAr: 'الفصل الأخير منغمس في الذات ومفرط الطول.' },
      { english: 'Derivative', arabic: 'مقلّد', example: 'The score is derivative of earlier soundtracks.', exampleAr: 'الموسيقى مقلّدة لموسيقى تصويرية أسبق.' },
      { english: 'To pan', arabic: 'يهاجم بقسوة', example: 'To pan a film is not the same as to analyse it.', exampleAr: 'مهاجمة فيلم ليست تحليلاً له.' },
      { english: 'To acclaim', arabic: 'يشيد بـ', example: 'Critics acclaimed the debut for its restraint.', exampleAr: 'أشاد النقاد بالعمل الأول لتحفظه.' },
    ],
    sentences: [
      { english: 'A verdict without evidence is merely a mood.', arabic: 'الحكم بلا دليل مجرد مزاج.' },
      { english: 'The review evaluates the work, not the artist\'s private life.', arabic: 'تقيّم المراجعة العمل لا حياة الفنان الخاصة.' },
      { english: 'Nuance distinguishes criticism from complaint.', arabic: 'الفارق الدقيق يميز النقد من الشكوى.' },
      { english: 'Derivative work borrows the surface and loses the pulse.', arabic: 'العمل المقلّد يستعير السطح ويفقد النبض.' },
      { english: 'Subtext often contradicts what the text announces.', arabic: 'المعنى المضمر كثيراً ما يناقض ما يعلنه النص.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'ما الذي يفصل النقد عن مجرد الشكوى؟',
        data: { options: ['الدليل والفارق الدقيق', 'الحماس والاندفاع', 'طول النص', 'شهرة الناقد'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح نقدي بتعريبه:',
        data: {
          pairs: [
            { english: 'critique', arabic: 'نقد' },
            { english: 'evidence', arabic: 'دليل' },
            { english: 'criterion', arabic: 'معيار' },
            { english: 'verdict', arabic: 'حكم' },
            { english: 'subtext', arabic: 'المعنى المضمر' }
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Every judgement should rest on textual ___.',
        data: { answer: 'evidence' }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['merely', 'verdict', 'evidence', 'A', 'a', 'without', 'mood', 'is'], correctOrder: [3, 1, 5, 2, 7, 0, 4, 6] }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: الحكم بلا دليل مجرد مزاج.',
        data: { answer: 'A verdict without evidence is merely a mood', alternatives: ['A judgement without evidence is merely a mood'] }
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يعني وصف عمل فني بأنه «مقلّد» (derivative)؟',
        data: { options: ['يستعير من أعمال سابقة دون أن يضيف صوتاً خاصاً', 'أنه أصيل تماماً', 'أنه مترجم من لغة أخرى', 'أنه قصير المدة'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي عنصر يجب أن تتضمنه المراجعة النقدية؟',
        data: { options: ['أطروحة قابلة للدفاع مدعومة بأدلة', 'تلخيصاً كاملاً للحبكة', 'رأي المؤلف في نفسه', 'قائمة بأسعار التذاكر'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما معنى «المعنى المضمر» (subtext)؟',
        data: { options: ['معنى خفي يناقض المعنى المعلن أو يعمّقه', 'عنوان العمل الفني', 'ملخص الناشر', 'نوع من أنواع الحوار'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: The ___ follows the argument, not the reverse.',
        data: { answer: 'verdict' },
        points: 10
      },
    ],
  },
  'C2-u07-l02': {
    lessonId: 'C2-u07-l02',
    passingScore: 70,
    vocab: [
      { english: 'Hedging', arabic: 'التحفظ في الحكم', example: 'Hedging softens a claim without emptying it.', exampleAr: 'التحفظ يلطّف الحكم دون أن يفرغه من مضمونه.' },
      { english: 'Qualifier', arabic: 'لفظ تقييدي', example: 'Qualifiers such as "largely" limit the scope of a claim.', exampleAr: 'ألفاظ التقييد مثل «إلى حد كبير» تحدد نطاق الحكم.' },
      { english: 'Concession', arabic: 'تسليم بنقطة', example: 'A concession clause grants a point before rebuttal.', exampleAr: 'جملة التسليم تمنح نقطة قبل الرد.' },
      { english: 'Conditional claim', arabic: 'حكم شرطي', example: 'A conditional claim depends on an unstated premise.', exampleAr: 'الحكم الشرطي يعتمد على مقدمة غير معلنة.' },
      { english: 'Overgeneralisation', arabic: 'تعميم مفرط', example: 'Overgeneralisation is the commonest flaw in student essays.', exampleAr: 'التعميم المفرط أكثر عيوب مقالات الطلاب شيوعاً.' },
      { english: 'Passive evasion', arabic: 'تهرب بالمبني للمجهول', example: 'Passive evasion hides who is responsible.', exampleAr: 'التهرب بالمبني للمجهول يخفي من يتحمل المسؤولية.' },
      { english: 'Nominalisation', arabic: 'الاسمية', example: 'Nominalisation can smother a verb in abstraction.', exampleAr: 'الاسمية قد تخنق الفعل في التجريد.' },
      { english: 'Modality', arabic: 'الصيغة الوجهية', example: 'Modality signals how certain the writer is.', exampleAr: 'الصيغة الوجهية تنبئ بمدى يقين الكاتب.' },
      { english: 'Counterexample', arabic: 'مثال مضاد', example: 'One counterexample can overturn a sweeping rule.', exampleAr: 'مثال مضاد واحد قد يقلب قاعدة شاملة.' },
      { english: 'Scope', arabic: 'نطاق', example: 'Watch the scope of your quantifiers.', exampleAr: 'راقب نطاق أدوات الكم التي تستخدمها.' },
      { english: 'To qualify', arabic: 'يقيّد الحكم', example: 'Qualify the claim so it survives scrutiny.', exampleAr: 'قيّد الحكم ليقاوم التدقيق.' },
      { english: 'Burden of proof', arabic: 'عبء الإثبات', example: 'The burden of proof lies with the one who asserts.', exampleAr: 'عبء الإثبات يقع على من يزعم.' },
    ],
    sentences: [
      { english: '"It could be argued that" softens a claim without weakening it.', arabic: 'عبارة «يمكن القول إن» تلطّف الحكم دون إضعافه.' },
      { english: 'A concession clause makes the rebuttal more credible.', arabic: 'جملة التسليم تجعل الرد أكثر مصداقية.' },
      { english: 'Sweeping quantifiers collapse under a single counterexample.', arabic: 'أدوات الكم الشاملة تنهار أمام مثال مضاد واحد.' },
      { english: 'The passive can hide the agent or simply shift emphasis.', arabic: 'المبني للمجهول قد يخفي الفاعل أو ينقل التركيز فحسب.' },
      { english: 'Qualify the claim before your reader qualifies it for you.', arabic: 'قيّد حكمك قبل أن يقيّده قارئك نيابة عنك.' },
    ],
    exercises: [
      {
        type: 'fill_blank',
        promptAr: 'أكمل بلغة التحفظ: It ___ be argued that the policy failed.',
        data: { answer: 'could', alternatives: ['might', 'may'] }
      },
      {
        type: 'mcq',
        promptAr: 'أي جملة تستخدم تعميماً مفرطاً؟',
        data: { options: ['All politicians lie.', 'Many politicians have lied under oath.', 'Some politicians exaggerate.', 'Politicians sometimes lie.'], correct: 0 }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['rebuttal', 'concession', 'makes', 'A', 'credible', 'the', 'clause'], correctOrder: [3, 1, 6, 2, 5, 0, 4] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح بلاغي بتعريبه:',
        data: {
          pairs: [
            { english: 'hedging', arabic: 'التحفظ في الحكم' },
            { english: 'qualifier', arabic: 'لفظ تقييدي' },
            { english: 'concession', arabic: 'تسليم بنقطة' },
            { english: 'counterexample', arabic: 'مثال مضاد' },
            { english: 'burden of proof', arabic: 'عبء الإثبات' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: عبء الإثبات يقع على من يزعم.',
        data: { answer: 'The burden of proof lies with the one who asserts', alternatives: ['The burden of proof rests on the one who makes the claim'] }
      },
      {
        type: 'mcq',
        promptAr: 'ما خطر التهرب بالمبني للمجهول في الكتابة النقدية؟',
        data: { options: ['إخفاء المسؤول عن الحكم أو الفعل', 'زيادة دقة النص', 'تقصير الجملة', 'تحسين إيقاع الفقرة'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي عبارة تعبّر عن تحفظ مناسب في النقد؟',
        data: { options: ['This would seem to suggest that...', 'This proves beyond doubt that...', 'Everyone knows that...', 'It is obvious that...'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يفعل المثال المضاد بحجة كلية؟',
        data: { options: ['يبطلها أو يحدّ من نطاقها', 'يقوّيها ويزيدها شمولاً', 'لا يؤثر فيها بأي شكل', 'يزيد غموضها فقط'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: جملة التسليم تجعل الرد أكثر مصداقية.',
        data: { answer: 'A concession clause makes the rebuttal more credible', alternatives: ['A concessive clause makes the rebuttal more credible'] },
        points: 10
      },
    ],
  },
  'C2-u07-l03': {
    lessonId: 'C2-u07-l03',
    passingScore: 70,
    vocab: [
      { english: 'Podcast review', arabic: 'مراجعة صوتية', example: 'The podcast review ran for forty minutes.', exampleAr: 'استمرت المراجعة الصوتية أربعين دقيقة.' },
      { english: 'Panel discussion', arabic: 'حلقة نقاش', example: 'The panel discussion split over the ending.', exampleAr: 'انقسمت حلقة النقاش حول النهاية.' },
      { english: 'To summarise', arabic: 'يلخّص', example: 'Summarise the argument before you attack it.', exampleAr: 'لخّص الحجة قبل أن تهاجمها.' },
      { english: 'To paraphrase', arabic: 'يعيد الصياغة', example: 'Paraphrase the claim to test whether you understood it.', exampleAr: 'أعد صياغة الزعم لتختبر فهمك له.' },
      { english: 'To misrepresent', arabic: 'يحرّف', example: 'Do not misrepresent an opponent to win quickly.', exampleAr: 'لا تحرّف رأي خصمك لتكسب بسرعة.' },
      { english: 'To substantiate', arabic: 'يدعم بالأدلة', example: 'Substantiate the charge or withdraw it.', exampleAr: 'ادعم التهمة بالأدلة أو اسحبها.' },
      { english: 'To dismiss', arabic: 'يستبعد بازدراء', example: 'She dismissed the objection without addressing it.', exampleAr: 'استبعدت الاعتراض دون أن تتناوله.' },
      { english: 'To engage with', arabic: 'يتعامل مع', example: 'Engage with the strongest version of the argument.', exampleAr: 'تعامل مع أقوى صيغة للحجة.' },
      { english: 'Steel man', arabic: 'أقوى صيغة للحجة', example: 'Build a steel man before you rebut it.', exampleAr: 'ابنِ أقوى صيغة للحجة قبل أن ترد عليها.' },
      { english: 'Bad faith', arabic: 'سوء نية', example: 'Bad faith argument shuts down inquiry.', exampleAr: 'الجدال بسوء النية يغلق باب البحث.' },
      { english: 'Consensus', arabic: 'توافق', example: 'There is no consensus on the film\'s merit.', exampleAr: 'لا يوجد توافق على قيمة الفيلم.' },
      { english: 'Dissent', arabic: 'اختلاف، معارضة', example: 'Dissent sharpened the discussion.', exampleAr: 'شحذ الاختلاف النقاش.' },
    ],
    sentences: [
      { english: 'Summarise first, then disagree.', arabic: 'لخّص أولاً ثم اختلف.' },
      { english: 'A steel man is harder to refute than a straw man.', arabic: 'أقوى صيغة للحجة أصعب في الدحض من حجة القش.' },
      { english: 'Dismissing an objection is not answering it.', arabic: 'استبعاد الاعتراض ليس إجابة عنه.' },
      { english: 'Bad faith ends inquiry; good faith prolongs it.', arabic: 'سوء النية ينهي البحث، وحسن النية يطيله.' },
      { english: 'Dissent, honestly offered, improves the verdict.', arabic: 'الاختلاف إذا قُدّم بأمانة حسّن الحكم.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'استمع إلى الحلقة: ما الذي ينصح به الناقد قبل الرد على حجة؟',
        data: { options: ['تلخيصها وبناء أقوى صيغة لها', 'تحريفها لتسهيل دحضها', 'تجاهلها تماماً', 'مقاطعة المتحدث'], correct: 0 }
      },
      {
        type: 'mcq',
        promptAr: 'استمع إلى الحلقة: ماذا يعني «الجدال بسوء النية»؟',
        data: { options: ['الجدال بهدف الانتصار لا البحث عن الحقيقة', 'الجدال المدعوم بأدلة قوية', 'الجدال الهادئ المتزن', 'الجدال المكتوب في مقال'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: ___ the charge or withdraw it.',
        data: { answer: 'Substantiate', alternatives: ['substantiate'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة سمعتها في الحلقة:',
        data: { words: ['the', 'Dissent', 'discussion', 'sharpened'], correctOrder: [1, 3, 0, 2] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح من الحلقة بتعريبه:',
        data: {
          pairs: [
            { english: 'consensus', arabic: 'توافق' },
            { english: 'dissent', arabic: 'اختلاف' },
            { english: 'to paraphrase', arabic: 'يعيد الصياغة' },
            { english: 'steel man', arabic: 'أقوى صيغة للحجة' },
            { english: 'bad faith', arabic: 'سوء نية' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: لخّص أولاً ثم اختلف.',
        data: { answer: 'Summarise first, then disagree', alternatives: ['Summarize first, then disagree'] }
      },
      {
        type: 'mcq',
        promptAr: 'لماذا يُعد «رجل القش» خطأً منهجياً في النقاش؟',
        data: { options: ['لأنه يهاجم حجة لم يقدّمها الخصم فعلاً', 'لأنه طويل جداً', 'لأنه يحتاج إلى أدلة', 'لأنه غير مهذب في صياغته'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ما الفرق بين «رجل القش» و«الرجل الفولاذي»؟',
        data: { options: ['الأول يشوّه الحجة والثاني يقوّيها', 'لا فرق بينهما', 'كلاهما يشوّه حجة الخصم', 'الثاني أضعف من الأول'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يتطلب النقد الأمين وفق الحلقة؟',
        data: { options: ['التلخيص الدقيق ثم الرد بالأدلة', 'تجاهل رأي الخصم', 'رفع الصوت لإثبات الحضور', 'تكرار الكلام نفسه'], correct: 0 },
        points: 10
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: Engage with the strongest ___ of the argument.',
        data: { answer: 'version' },
        points: 10
      },
    ],
  },
  'C2-u07-l04': {
    lessonId: 'C2-u07-l04',
    passingScore: 70,
    vocab: [
      { english: 'Editorial meeting', arabic: 'اجتماع التحرير', example: 'The editorial meeting ran over by an hour.', exampleAr: 'تجاوز اجتماع التحرير موعده بساعة.' },
      { english: 'Angle', arabic: 'زاوية المعالجة', example: 'What angle will the piece take?', exampleAr: 'ما زاوية المعالجة التي سيتخذها المقال؟' },
      { english: 'To push back', arabic: 'يعترض', example: 'She pushed back on the claim, politely.', exampleAr: 'اعترضت على الزعم بلباقة.' },
      { english: 'To concede a point', arabic: 'يسلّم بنقطة', example: 'He conceded the point and revised the paragraph.', exampleAr: 'سلّم بالنقطة وراجع الفقرة.' },
      { english: 'To talk past each other', arabic: 'يتحاوران دون تلاقٍ', example: 'We were talking past each other for ten minutes.', exampleAr: 'ظللنا نتحاور دون تلاقٍ عشر دقائق.' },
      { english: 'To straw-man', arabic: 'يشوّه الحجة', example: 'Do not straw-man what I just said.', exampleAr: 'لا تشوّه ما قلته للتو.' },
      { english: 'On the record', arabic: 'قابل للنشر', example: 'Is that on the record or off?', exampleAr: 'هل ذلك قابل للنشر أم لا؟' },
      { english: 'To strike a claim', arabic: 'يحذف زعماً', example: 'Strike the claim if you cannot source it.', exampleAr: 'احذف الزعم إن لم تستطع توثيقه.' },
      { english: 'Editorial independence', arabic: 'استقلالية التحرير', example: 'Editorial independence protects the review.', exampleAr: 'استقلالية التحرير تحمي المراجعة.' },
      { english: 'Conflict of interest', arabic: 'تضارب مصالح', example: 'Declare any conflict of interest up front.', exampleAr: 'أعلن أي تضارب مصالح مقدماً.' },
      { english: 'Fact-check', arabic: 'التحقق من الوقائع', example: 'Fact-check every name and date.', exampleAr: 'تحقق من كل اسم وتاريخ.' },
      { english: 'To stand by', arabic: 'يتمسك بـ', example: 'She stood by her verdict under pressure.', exampleAr: 'تمسكت بحكمها تحت الضغط.' },
    ],
    sentences: [
      { english: 'We were talking past each other, not disagreeing.', arabic: 'كنا نتحاور دون تلاقٍ لا نختلف.' },
      { english: 'Declare the conflict of interest before the review runs.', arabic: 'أعلن تضارب المصالح قبل نشر المراجعة.' },
      { english: 'If you cannot source it, strike it.', arabic: 'إن لم تستطع توثيقه فاحذفه.' },
      { english: 'She pushed back without raising her voice.', arabic: 'اعترضت دون أن ترفع صوتها.' },
      { english: 'Standing by a verdict requires evidence, not stubbornness.', arabic: 'التمسك بالحكم يتطلب أدلة لا عناداً.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'زميلك يقول: «هذا الفيلم سيئ لأني لم أحبه». ما الرد الأنسب في اجتماع التحرير؟',
        data: { options: ['ما المعايير التي تقيس بها هذا الحكم؟', 'أنت مخطئ ببساطة', 'لا وقت لدي لهذا', 'حسناً، لنوافق جميعاً'], correct: 0 }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: If you cannot source it, ___ it.',
        data: { answer: 'strike' }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['the', 'publication', 'Declare', 'interest', 'before', 'conflict', 'of'], correctOrder: [2, 0, 5, 6, 3, 4, 1] }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح تحريري بتعريبه:',
        data: {
          pairs: [
            { english: 'angle', arabic: 'زاوية المعالجة' },
            { english: 'to push back', arabic: 'يعترض' },
            { english: 'conflict of interest', arabic: 'تضارب مصالح' },
            { english: 'fact-check', arabic: 'التحقق من الوقائع' },
            { english: 'to stand by', arabic: 'يتمسك بـ' }
          ]
        }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: كنا نتحاور دون تلاقٍ لا نختلف.',
        data: { answer: 'We were talking past each other, not disagreeing', alternatives: ['We were talking past each other rather than disagreeing'] }
      },
      {
        type: 'mcq',
        promptAr: 'لماذا يصرّ المحرر على التحقق من الوقائع قبل النشر؟',
        data: { options: ['لأن سمعة المنبر تقوم على الدقة', 'لتأخير النشر بلا سبب', 'لتقليل عدد الكلمات', 'لإرضاء المؤلف'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'ماذا يعني أن «نتحدث دون تلاقٍ»؟',
        data: { options: ['أن يخاطب كل طرف حجة غير التي يطرحها الآخر', 'أن نتفق تماماً', 'أن نصمت جميعاً', 'أن نتشاجر بصوت عالٍ'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: إن لم تستطع توثيقه فاحذفه.',
        data: { answer: 'If you cannot source it, strike it', alternatives: ['If you cannot substantiate it, strike it'] },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ما وظيفة إعلان تضارب المصالح في المراجعة؟',
        data: { options: ['حماية مصداقية المراجعة', 'زيادة مبيعات العدد', 'إخفاء العلاقة بالكاتب', 'تجميل أسلوب النص'], correct: 0 },
        points: 10
      },
    ],
  },
  'C2-u07-l05': {
    lessonId: 'C2-u07-l05',
    passingScore: 70,
    vocab: [
      { english: 'Critique', arabic: 'نقد', example: 'A critique evaluates; a complaint merely reacts.', exampleAr: 'النقد يقيّم، أما الشكوى فمجرد رد فعل.' },
      { english: 'Thesis', arabic: 'أطروحة', example: 'State your thesis in the first paragraph.', exampleAr: 'اعرض أطروحتك في الفقرة الأولى.' },
      { english: 'Evidence', arabic: 'دليل', example: 'Evidence, not volume, carries an argument.', exampleAr: 'الدليل لا الضجيج هو ما يحمل الحجة.' },
      { english: 'Hedging', arabic: 'التحفظ في الحكم', example: 'Hedging is precision, not cowardice.', exampleAr: 'التحفظ دقة لا جبن.' },
      { english: 'Qualifier', arabic: 'لفظ تقييدي', example: 'A qualifier narrows a claim to what you can defend.', exampleAr: 'اللفظ التقييدي يحصر الحكم فيما تستطيع الدفاع عنه.' },
      { english: 'Counterexample', arabic: 'مثال مضاد', example: 'Find one counterexample and the rule collapses.', exampleAr: 'اعثر على مثال مضاد واحد تنهار القاعدة.' },
      { english: 'Steel man', arabic: 'أقوى صيغة للحجة', example: 'State the steel man before you dismantle it.', exampleAr: 'اعرض أقوى صيغة للحجة قبل أن تفككها.' },
      { english: 'Consensus', arabic: 'توافق', example: 'Consensus is not proof, only agreement.', exampleAr: 'التوافق ليس دليلاً بل اتفاقاً فحسب.' },
      { english: 'To substantiate', arabic: 'يدعم بالأدلة', example: 'Substantiate the claim with a quotation.', exampleAr: 'ادعم الزعم باقتباس.' },
      { english: 'Conflict of interest', arabic: 'تضارب مصالح', example: 'A conflict of interest taints an otherwise sound review.', exampleAr: 'يشوب تضارب المصالح مراجعة سليمة في غير ذلك.' },
    ],
    sentences: [
      { english: 'An argument survives only as far as its evidence reaches.', arabic: 'لا تصمد الحجة إلا بمقدار ما يبلغه دليلها.' },
      { english: 'Hedging protects the claim you can actually defend.', arabic: 'التحفظ يحمي الحكم الذي تستطيع الدفاع عنه فعلاً.' },
      { english: 'Consensus measures agreement, not truth.', arabic: 'التوافق يقيس الاتفاق لا الحقيقة.' },
      { english: 'A steel man is the shortest route to a real disagreement.', arabic: 'أقوى صيغة للحجة أقصر طريق إلى خلاف حقيقي.' },
    ],
    exercises: [
      {
        type: 'mcq',
        promptAr: 'أي عبارة تصف نقداً مبنياً على أدلة؟',
        data: { options: ['الحكم يستند إلى اقتباسات من النص', 'الحكم يستند إلى ذوق الناقد وحده', 'الحكم يستند إلى شهرة العمل', 'الحكم يستند إلى عدد المشاهدات'], correct: 0 }
      },
      {
        type: 'matching',
        promptAr: 'طابق كل مصطلح بتعريبه من دروس الوحدة:',
        data: {
          pairs: [
            { english: 'thesis', arabic: 'أطروحة' },
            { english: 'evidence', arabic: 'دليل' },
            { english: 'counterexample', arabic: 'مثال مضاد' },
            { english: 'consensus', arabic: 'توافق' },
            { english: 'hedging', arabic: 'التحفظ في الحكم' }
          ]
        }
      },
      {
        type: 'fill_blank',
        promptAr: 'أكمل: ___ the claim with a quotation.',
        data: { answer: 'Substantiate', alternatives: ['substantiate'] }
      },
      {
        type: 'reorder',
        promptAr: 'رتّب الكلمات لتكوين جملة صحيحة:',
        data: { words: ['not', 'agreement', 'Consensus', 'truth', 'measures'], correctOrder: [2, 4, 1, 0, 3] }
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: التحفظ دقة لا جبن.',
        data: { answer: 'Hedging is precision, not cowardice', alternatives: ['Hedging is accuracy, not cowardice'] }
      },
      {
        type: 'mcq',
        promptAr: 'ما الفرق بين التوافق والحقيقة؟',
        data: { options: ['التوافق اتفاق بين الناس، والحقيقة مطابقة للواقع', 'لا فرق بينهما', 'التوافق أدق من الحقيقة', 'الحقيقة هي رأي الأغلبية'], correct: 0 }
      },
    ],
    quiz: [
      {
        type: 'mcq',
        promptAr: 'أي عنصر يجعل النقد قابلاً للدفاع عنه؟',
        data: { options: ['أطروحة واضحة مدعومة بأدلة من النص', 'سخرية لاذعة في كل فقرة', 'طول المراجعة', 'مهاجمة المؤلف شخصياً'], correct: 0 },
        points: 10
      },
      {
        type: 'mcq',
        promptAr: 'ماذا يفعل المثال المضاد بحكم كلي؟',
        data: { options: ['يكشف حدود نطاقه', 'يثبت صحته المطلقة', 'لا معنى له في النقد', 'يزيده عمومية'], correct: 0 },
        points: 10
      },
      {
        type: 'translation',
        promptAr: 'ترجم إلى الإنجليزية: التوافق يقيس الاتفاق لا الحقيقة.',
        data: { answer: 'Consensus measures agreement, not truth', alternatives: ['Consensus measures agreement rather than truth'] },
        points: 10
      },
    ],
  },
};
