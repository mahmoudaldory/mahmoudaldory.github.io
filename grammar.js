
// =============================================
// قاعدة بيانات قواعد اللغة الألمانية
// Grammatik - الصف الثالث الثانوي
// المصدر: كتاب Schritte 3 international
// L10 - L14 + Grammatikübersicht
// =============================================

const grammarTopics = [

    // ===================================
    // 1 - أدوات التعريف والنكرة والنفي
    // ===================================

    {
        id: 1,
        title: "Artikel - أدوات التعريف والنكرة",
        unit: "Grammatikübersicht",

        explanation: `
أدوات التعريف والنكرة تتغير حسب نوع الاسم وحالته الإعرابية.

أولاً: أدوات التعريف (Definiter Artikel)

Nominativ:
مذكر: der
محايد: das
مؤنث: die
جمع: die

Akkusativ:
مذكر: den
محايد: das
مؤنث: die
جمع: die

Dativ:
مذكر: dem
محايد: dem
مؤنث: der
جمع: den

ثانياً: أدوات النكرة (Indefiniter Artikel)

Nominativ:
مذكر: ein
محايد: ein
مؤنث: eine

Akkusativ:
مذكر: einen
محايد: ein
مؤنث: eine

Dativ:
مذكر: einem
محايد: einem
مؤنث: einer

ثالثاً: أداة النفي (Negativartikel)

kein تتصرف مثل ein، وتُستخدم لنفي الاسم.
        `,

        examples: [
            { de: "Der Mann ist hier.", ar: "الرجل هنا." },
            { de: "Ich sehe den Mann.", ar: "أنا أرى الرجل." },
            { de: "Ich helfe dem Mann.", ar: "أنا أساعد الرجل." },
            { de: "Das ist ein Auto.", ar: "هذه سيارة." },
            { de: "Das ist kein Auto.", ar: "هذه ليست سيارة." }
        ]
    },

    // ===================================
    // 2 - أدوات الملكية
    // ===================================

    {
        id: 2,
        title: "Possessivartikel - أدوات الملكية",
        unit: "L10",

        explanation: `
أدوات الملكية توضح لمن ينتمي الشيء.

ich → mein
du → dein
er → sein
sie → ihr
es → sein
wir → unser
ihr → euer
sie → ihr
Sie → Ihr

تتغير نهاية أداة الملكية حسب نوع الاسم وحالته الإعرابية.

في Nominativ:
مذكر: mein
محايد: mein
مؤنث: meine
جمع: meine

في Akkusativ:
مذكر: meinen
محايد: mein
مؤنث: meine
جمع: meine

في Dativ:
مذكر: meinem
محايد: meinem
مؤنث: meiner
جمع: meinen

ملحوظة:
euer قد تصبح eure أو euren حسب الحالة والنوع.
        `,

        examples: [
            { de: "Mein Vater ist Arzt.", ar: "أبي طبيب." },
            { de: "Meine Mutter ist Ärztin.", ar: "أمي طبيبة." },
            { de: "Ich sehe meinen Bruder.", ar: "أنا أرى أخي." },
            { de: "Das ist unser Haus.", ar: "هذا منزلنا." }
        ]
    },

    // ===================================
    // 3 - المفرد والجمع
    // ===================================

    {
        id: 3,
        title: "Nomen - Singular und Plural",
        unit: "Grammatikübersicht",

        explanation: `
الأسماء في اللغة الألمانية لها صيغة مفرد وصيغة جمع.

توجد طرق مختلفة لتكوين الجمع، ومن أشهر النهايات:

-e
-er
-n أو -en
-s

بعض الأسماء يتغير فيها حرف العلة أيضاً.

يجب حفظ صيغة الجمع مع كل اسم؛ لأن تكوين الجمع ليس له قاعدة واحدة تنطبق على جميع الأسماء.
        `,

        examples: [
            { de: "der Apfel → die Äpfel", ar: "التفاحة ← التفاحات" },
            { de: "das Ei → die Eier", ar: "البيضة ← البيض" },
            { de: "das Brot → die Brote", ar: "الخبز ← أنواع الخبز" },
            { de: "die Tomate → die Tomaten", ar: "الطماطم ← حبات الطماطم" },
            { de: "das Brötchen → die Brötchen", ar: "خبز صغير ← أنواع أو قطع الخبز الصغيرة" }
        ]
    },

    // ===================================
    // 4 - الضمائر الشخصية
    // ===================================

    {
        id: 4,
        title: "Personalpronomen - الضمائر الشخصية",
        unit: "L13 - L14",

        explanation: `
الضمائر الشخصية تتغير حسب موقعها في الجملة.

Nominativ:
ich - du - er - es - sie - wir - ihr - sie/Sie

Akkusativ:
mich - dich - ihn - es - sie - uns - euch - sie/Sie

Dativ:
mir - dir - ihm - ihm - ihr - uns - euch - ihnen/Ihnen

Nominativ: الضمير الذي يقوم بالفعل.
Akkusativ: الضمير الذي يقع عليه الفعل.
Dativ: الضمير الذي يأتي مع الأفعال أو التراكيب التي تتطلب Dativ.

الضمير man:
يُستخدم للتعبير عن الناس بصفة عامة.
        `,

        examples: [
            { de: "Ich sehe dich.", ar: "أنا أراك." },
            { de: "Er liebt sie.", ar: "هو يحبها." },
            { de: "Kannst du mir helfen?", ar: "هل تستطيع مساعدتي؟" },
            { de: "Man muss bezahlen.", ar: "يجب على المرء أن يدفع." }
        ]
    },

    // ===================================
    // 5 - ضمائر الإشارة والسؤال
    // ===================================

    {
        id: 5,
        title: "Demonstrativpronomen - ضمائر الإشارة",
        unit: "L13",

        explanation: `
أولاً: der - das - die

تُستخدم للإشارة إلى اسم سبق ذكره أو معروف من السياق.

Nominativ:
مذكر: der
محايد: das
مؤنث: die
جمع: die

Akkusativ:
مذكر: den
محايد: das
مؤنث: die
جمع: die

Dativ:
مذكر: dem
محايد: dem
مؤنث: der
جمع: denen

ثانياً: welcher - dieser

welcher تعني: أيّ؟
dieser تعني: هذا أو هذه.

تتغير الصيغتان حسب النوع والحالة الإعرابية.
        `,

        examples: [
            { de: "Welcher Rock gefällt dir?", ar: "أي تنورة تعجبك؟" },
            { de: "Dieser Rock gefällt mir.", ar: "هذه التنورة تعجبني." },
            { de: "Welches Kleid findest du schön?", ar: "أي فستان تجده جميلاً؟" },
            { de: "Dieses Kleid ist schön.", ar: "هذا الفستان جميل." }
        ]
    },

    // ===================================
    // 6 - حروف الجر
    // ===================================

    {
        id: 6,
        title: "Präpositionen - حروف الجر",
        unit: "L11 - L12",

        explanation: `
أولاً: mit + Dativ

حرف الجر mit يأتي بعده Dativ.

mit dem = مع الـ للمذكر والمحايد
mit der = مع الـ للمؤنث
mit den = مع الـ للجمع

ثانياً: حروف الجر المكانية مع Wo?

للسؤال عن مكان وجود شخص أو شيء نستخدم Wo?

من حروف الجر:
vor - an - auf - bei - hinter
in - neben - über - unter - zwischen

تأتي هذه الحروف مع Dativ عند السؤال Wo?

ثالثاً: حروف الجر مع Wohin?

للسؤال عن الاتجاه أو الوجهة نستخدم Wohin?

من الأمثلة:
zu dem = zum
zu der = zur
nach
in die

رابعاً: حروف الجر الزمنية

vor - nach - bei - in
تأتي مع Dativ في أمثلة الكتاب.

bis و ab تُستخدمان لتحديد حدود الوقت وبدايته.
        `,

        examples: [
            { de: "Ich fahre mit dem Zug.", ar: "أنا أسافر بالقطار." },
            { de: "Das Buch liegt auf dem Tisch.", ar: "الكتاب موجود على الطاولة." },
            { de: "Ich bin in der Schule.", ar: "أنا في المدرسة." },
            { de: "Ich gehe zur Post.", ar: "أنا ذاهب إلى مكتب البريد." },
            { de: "Ich fahre nach Berlin.", ar: "أنا أسافر إلى برلين." },
            { de: "Vor dem Mittagessen.", ar: "قبل الغداء." },
            { de: "Bis morgen.", ar: "حتى الغد." },
            { de: "Ab Montag.", ar: "ابتداءً من يوم الاثنين." }
        ],

        notes: `
الاختصارات المهمة:

an + dem = am
bei + dem = beim
in + dem = im
zu + dem = zum
zu + der = zur
        `
    },

    // ===================================
    // 7 - الأفعال وترتيب الجملة
    // ===================================

    {
        id: 7,
        title: "Verben - الأفعال وترتيب الجملة",
        unit: "L10 - Grammatikübersicht",

        explanation: `
أولاً: Modalverben

الأفعال الناقصة تأتي مع فعل آخر في المصدر.

الفعل الناقص المصرف يأتي في المركز الثاني في الجملة، أما الفعل الأساسي فيأتي في نهاية الجملة بصيغة المصدر.

من الأفعال الناقصة:
können - wollen - möchten - müssen
dürfen - sollen - mögen

ثانياً: sollen

يُستخدم sollen للتعبير عن النصيحة أو ما ينبغي على الشخص فعله.

ثالثاً: Trennbare Verben

بعض الأفعال الألمانية تتكون من جزء أساسي ومقطع منفصل.

في الجملة الرئيسية ينفصل المقطع ويأتي في نهاية الجملة.

ملاحظة:
جداول تصريف الأفعال موجودة في صفحة تصريفات الأفعال بالتطبيق.
        `,

        examples: [
            { de: "Wir sollen zu Hause bleiben.", ar: "ينبغي أن نبقى في المنزل." },
            { de: "Ich muss heute lernen.", ar: "يجب أن أذاكر اليوم." },
            { de: "Ich stehe um sieben Uhr auf.", ar: "أستيقظ الساعة السابعة." },
            { de: "Er kauft heute ein.", ar: "هو يتسوق اليوم." }
        ],

        relatedPage: "verbs"
    },

    // ===================================
    // 8 - الأفعال التي تحتاج Akkusativ أو Dativ
    // ===================================

    {
        id: 8,
        title: "Verben mit Akkusativ und Dativ",
        unit: "Grammatikübersicht - L13",

        explanation: `
بعض الأفعال الألمانية تحتاج إلى مفعول به في حالة Akkusativ.

ومن أمثلة الأفعال المذكورة في الكتاب:
essen - kaufen - kennen
möchten - nehmen - sehen - trinken

أمثلة:
Ich kaufe einen Kugelschreiber.

وبعض الأفعال تحتاج إلى Dativ.

ومن أمثلتها:
gefallen - gehören - passen - stehen

مع هذه الأفعال يأتي الشخص الذي يتلقى المعنى في حالة Dativ.

ملحوظة:
في تراكيب gefallen وما يشبهها، قد يأتي الشيء في بداية الجملة ويأتي الشخص في Dativ.
        `,

        examples: [
            { de: "Ich kaufe einen Kugelschreiber.", ar: "أنا أشتري قلمًا." },
            { de: "Der Mantel gefällt mir.", ar: "المعطف يعجبني." },
            { de: "Das Hemd gehört dir.", ar: "القميص يخصك." },
            { de: "Die Bluse passt ihr.", ar: "البلوزة تناسبها." },
            { de: "Die Schuhe stehen ihm.", ar: "الحذاء يليق به." }
        ]
    },

    // ===================================
    // 9 - زمن Perfekt
    // ===================================

    {
        id: 9,
        title: "Perfekt - الماضي التام",
        unit: "Grammatikübersicht",

        explanation: `
يُستخدم Perfekt للتعبير عن أحداث وقعت في الماضي.

يتكون من:

haben أو sein + Partizip II

معظم الأفعال تستخدم haben.

بعض أفعال الحركة وتغيير الحالة تستخدم sein.

أمثلة على Partizip II:
lernen → gelernt
machen → gemacht
arbeiten → gearbeitet
kaufen → gekauft

ومن أمثلة الأفعال التي تأتي مع sein:
gehen → gegangen
fahren → gefahren
reisen → gereist
kommen → gekommen

الفعل المساعد يكون مصرفاً حسب الضمير، وPartizip II يأتي في نهاية الجملة.
        `,

        examples: [
            { de: "Ich habe Deutsch gelernt.", ar: "لقد تعلمت الألمانية." },
            { de: "Er hat einen Apfel gegessen.", ar: "لقد أكل تفاحة." },
            { de: "Wir sind nach Berlin gefahren.", ar: "لقد سافرنا إلى برلين." },
            { de: "Sie ist nach Hause gegangen.", ar: "لقد ذهبت إلى المنزل." }
        ]
    },

    // ===================================
    // 10 - زمن Präteritum
    // ===================================

    {
        id: 10,
        title: "Präteritum - الماضي البسيط",
        unit: "Grammatikübersicht",

        explanation: `
يعرض ملخص الكتاب تصريف الفعلين:

sein و haben

في زمن Präteritum.

sein:
ich war
du warst
er/sie/es war
wir waren
ihr wart
sie/Sie waren

haben:
ich hatte
du hattest
er/sie/es hatte
wir hatten
ihr hattet
sie/Sie hatten
        `,

        examples: [
            { de: "Ich war krank.", ar: "كنت مريضاً." },
            { de: "Er war zu Hause.", ar: "كان في المنزل." },
            { de: "Wir hatten keine Zeit.", ar: "لم يكن لدينا وقت." }
        ]
    },

    // ===================================
    // 11 - صيغة الأمر
    // ===================================

    {
        id: 11,
        title: "Imperativ - صيغة الأمر",
        unit: "Grammatikübersicht",

        explanation: `
تُستخدم صيغة الأمر لإعطاء تعليمات أو طلب القيام بشيء.

يعرض الكتاب ثلاث صيغ:

du:
تُستخدم مع شخص واحد بطريقة غير رسمية.

ihr:
تُستخدم مع مجموعة بطريقة غير رسمية.

Sie:
تُستخدم مع شخص أو مجموعة بطريقة رسمية.

تختلف صيغة الفعل حسب الضمير المستخدم.
        `,

        examples: [
            { de: "Komm mit!", ar: "تعال معي!" },
            { de: "Lest den Text!", ar: "اقرؤوا النص!" },
            { de: "Geben Sie mir jeden Tag Bescheid!", ar: "أخبرني كل يوم من فضلك!" },
            { de: "Seien Sie leise!", ar: "التزموا الهدوء من فضلكم!" }
        ]
    },

    // ===================================
    // 12 - الطلب المهذب
    // ===================================

    {
        id: 12,
        title: "Konjunktiv II - الطلب المهذب",
        unit: "L12",

        explanation: `
تُستخدم صيغة Konjunktiv II لصياغة الطلب بطريقة مهذبة.

من الصيغ الواردة في الكتاب:

könnten
würden

يمكن استخدام:
Könnten Sie ...?
Würden Sie ...?

ومع du:
Könntest du ...?
Würdest du ...?

تأتي بقية الجملة بعد صيغة الطلب، ويأتي الفعل الأساسي في نهاية الجملة بصيغة المصدر.
        `,

        examples: [
            { de: "Könnten Sie mir bitte helfen?", ar: "هل يمكن أن تساعدني من فضلك؟" },
            { de: "Würden Sie bitte die Rechnung bezahlen?", ar: "هل يمكن أن تدفع الفاتورة من فضلك؟" },
            { de: "Könntest du bitte das Licht anmachen?", ar: "هل يمكنك تشغيل الضوء من فضلك؟" },
            { de: "Würdest du bitte einen Moment warten?", ar: "هل يمكنك الانتظار لحظة من فضلك؟" }
        ]
    },

    // ===================================
    // 13 - النفي
    // ===================================

    {
        id: 13,
        title: "Negation - النفي",
        unit: "Grammatikübersicht",

        explanation: `
يوضح الكتاب أداتي النفي:

nicht
kein

nicht:
تُستخدم لنفي الفعل أو الصفة أو الجملة أو جزء منها.

kein:
تُستخدم لنفي الاسم الذي يأتي معه ein أو الذي لا تسبقه أداة تعريف.

kein تتصرف مثل أداة النكرة حسب النوع والحالة الإعرابية.
        `,

        examples: [
            { de: "Der Stuhl ist nicht schön.", ar: "الكرسي ليس جميلاً." },
            { de: "Das ist doch kein Stuhl.", ar: "هذا ليس كرسياً." },
            { de: "Ich komme heute nicht.", ar: "لن آتي اليوم." }
        ]
    },

    // ===================================
    // 14 - المقارنة
    // ===================================

    {
        id: 14,
        title: "Komparation - المقارنة",
        unit: "L13",

        explanation: `
يعرض الكتاب ثلاث درجات للمقارنة:

Positiv: الصفة أو الحال في صورتها الأصلية.
Komparativ: صيغة المقارنة.
Superlativ: صيغة التفضيل.

أمثلة خاصة واردة في الكتاب:

gut → besser → am besten
جيد → أفضل → الأفضل

gern → lieber → am liebsten
بسرور → أكثر تفضيلاً → الأكثر تفضيلاً

viel → mehr → am meisten
كثير → أكثر → الأكثر
        `,

        examples: [
            { de: "Dieses Kleid ist gut.", ar: "هذا الفستان جيد." },
            { de: "Dieses Kleid ist besser.", ar: "هذا الفستان أفضل." },
            { de: "Dieses Kleid ist am besten.", ar: "هذا الفستان هو الأفضل." },
            { de: "Ich trinke lieber Tee.", ar: "أفضل شرب الشاي." }
        ]
    },

    // ===================================
    // 15 - الأعداد الترتيبية والتاريخ
    // ===================================

    {
        id: 15,
        title: "Ordinalzahlen - الأعداد الترتيبية",
        unit: "L14",

        explanation: `
تُستخدم الأعداد الترتيبية عند كتابة التاريخ والإشارة إلى الترتيب.

من 1 إلى 19:
تُضاف النهاية -te.

من 20 فصاعداً:
تُضاف النهاية -ste.

أمثلة:
1. erste
2. zweite
3. dritte
4. vierte
5. fünfte
20. zwanzigste
21. einundzwanzigste

عند كتابة التاريخ يمكن استخدام am مع العدد الترتيبي.
        `,

        examples: [
            { de: "Am zweiten Mai.", ar: "في الثاني من مايو." },
            { de: "Am zwanzigsten Mai.", ar: "في العشرين من مايو." },
            { de: "Heute ist der dritte Juni.", ar: "اليوم هو الثالث من يونيو." }
        ]
    },

    // ===================================
    // 16 - أداة الربط denn
    // ===================================

    {
        id: 16,
        title: "Konjunktion - denn",
        unit: "L14",

        explanation: `
تُستخدم denn للربط بين جملتين وذكر السبب.

مع denn يظل ترتيب الجملة عادياً:
يأتي الفعل المصرف في المركز الثاني.

لا يتغير ترتيب الجملة كما يحدث مع أدوات ربط أخرى مثل weil.
        `,

        examples: [
            {
                de: "Alle wissen von Timos Zertifikat, denn er hat es in der Küche vergessen.",
                ar: "الجميع يعرفون بشهادة تيمو؛ لأنه نسيها في المطبخ."
            }
        ]
    },

    // ===================================
    // 17 - الفعلان mögen و werden
    // ===================================

    {
        id: 17,
        title: "mögen und werden",
        unit: "L13 - L14",

        explanation: `
mögen:
فعل يُستخدم للتعبير عن الإعجاب أو المحبة.

werden:
يُستخدم في التعبير عن التحول أو حدوث تغيير، ويظهر في أمثلة الكتاب للتعبير عن العمر.

تصريف الفعلين موجود في صفحة تصريفات الأفعال بالتطبيق، لذلك لن نكرر جداول التصريف هنا.
        `,

        examples: [
            { de: "Ich mag Musik.", ar: "أنا أحب الموسيقى." },
            { de: "Ich werde 30.", ar: "سأتم الثلاثين من عمري." }
        ],

        relatedPage: "verbs"
    }

];


// =============================================
// نهاية قاعدة بيانات القواعد
// =============================================
