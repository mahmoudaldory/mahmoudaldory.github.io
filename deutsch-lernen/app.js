
// ===================================
// وظيفة النطق
// ===================================


function speakWord(text, speed) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "de-DE";
    speech.rate = Math.max(0.1, Math.min(speed || 1, 1));
    speech.pitch = 1;
    speech.volume = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}

window.speakWord = speakWord;



// ===================================
// عناصر التطبيق
// ===================================

const dictionaryBtn = document.getElementById("dictionaryBtn");
const quizBtn = document.getElementById("quizBtn");
const reviewBtn = document.getElementById("reviewBtn");
const progressBtn = document.getElementById("progressBtn");
const verbsBtn = document.getElementById("verbsBtn");

const progress = document.getElementById("progress");
const progressBackBtn = document.getElementById("progressBackBtn");

const dictionary = document.getElementById("dictionary");
const quiz = document.getElementById("quiz");
const review = document.getElementById("review");
const verbsPage = document.getElementById("verbs");

const menu = document.querySelector(".menu");

const backBtn = document.getElementById("backBtn");
const quizBackBtn = document.getElementById("quizBackBtn");
const reviewBackBtn = document.getElementById("reviewBackBtn");
const verbsBackBtn = document.getElementById("verbsBackBtn");

const searchWord = document.getElementById("searchWord");
const wordsList = document.getElementById("wordsList");

const levelsContainer = document.getElementById("levels");
const questionArea = document.getElementById("questionArea");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

const reviewLevels = document.getElementById("reviewLevels");
const reviewQuestionArea = document.getElementById("reviewQuestionArea");
const reviewQuestionNumber = document.getElementById("reviewQuestionNumber");
const reviewQuestionWord = document.getElementById("reviewQuestionWord");
const reviewAnswer = document.getElementById("reviewAnswer");
const checkReviewBtn = document.getElementById("checkReviewBtn");
const reviewFeedback = document.getElementById("reviewFeedback");
const reviewSoundArea = document.getElementById("reviewSoundArea");
const nextReviewBtn = document.getElementById("nextReviewBtn");

// عناصر تصريف الأفعال
const verbSearch = document.getElementById("verbSearch");
const verbsList = document.getElementById("verbsList");


// ===================================
// فتح قاموس الكلمات
// ===================================

dictionaryBtn.onclick = function () {
    menu.style.display = "none";
    quiz.style.display = "none";
    review.style.display = "none";
    progress.style.display = "none";
    verbsPage.style.display = "none";
    dictionary.style.display = "block";

    searchWord.value = "";
    displayWords(words);
};


// العودة للرئيسية من القاموس

backBtn.onclick = function () {
    dictionary.style.display = "none";
    menu.style.display = "grid";
    searchWord.value = "";
};


// ===================================
// عرض الكلمات في القاموس
// ===================================


// ===================================
// عرض الكلمات في القاموس
// ===================================

function displayWords(list) {
    wordsList.innerHTML = "";

    if (list.length === 0) {
        wordsList.textContent = "لا توجد كلمات مطابقة.";
        return;
    }

    list.forEach(function (word) {
        const card = document.createElement("div");

        card.style.cssText =
            "background:white;padding:15px;margin:10px 0;" +
            "border-radius:12px;border:1px solid #dce5ef;" +
            "text-align:right;";

        const number = document.createElement("span");
        number.textContent = word.id;
        number.style.cssText =
            "background:#173b63;color:white;padding:6px 12px;" +
            "border-radius:8px;margin-left:10px;font-weight:bold;";

        const german = document.createElement("h3");
        german.textContent = word.de;
        german.style.color = "#173b63";

        const arabic = document.createElement("p");
        arabic.textContent = "المعنى: " + word.ar;

        const plural = document.createElement("p");
        plural.textContent = "الجمع: " + word.pl;

        const unit = document.createElement("small");
        unit.textContent = "الوحدة: " + word.unit;

        // حاوية تجمع المعلومات وأزرار النطق
        const content = document.createElement("div");
        content.style.cssText =
            "display:flex;justify-content:space-between;" +
            "align-items:center;gap:10px;";

        // قسم المعلومات
        const info = document.createElement("div");
        info.style.cssText = "flex:1;min-width:0;";

        info.appendChild(number);
        info.appendChild(german);
        info.appendChild(arabic);
        info.appendChild(plural);
        info.appendChild(unit);

        // قسم أزرار النطق على اليسار
        // قسم أزرار النطق على اليسار
        const speakBox = document.createElement("div");
        speakBox.style.cssText =
            "display:flex;flex-direction:column;" +
            "gap:9px;align-items:center;";

        const normalSpeakBtn = document.createElement("button");
        normalSpeakBtn.textContent = "🔊";
        normalSpeakBtn.title = "نطق عادي";
        normalSpeakBtn.style.cssText =
            "width:48px;height:48px;font-size:25px;" +
            "border-radius:10px;cursor:pointer;";

        normalSpeakBtn.onclick = function () {
            speakWord(word.de, 1);
        };

        const slowSpeakBtn = document.createElement("button");
        slowSpeakBtn.textContent = "🐢";
        slowSpeakBtn.title = "نطق بطيء";
        slowSpeakBtn.style.cssText =
            "width:48px;height:48px;font-size:25px;" +
            "border-radius:10px;cursor:pointer;";

        slowSpeakBtn.onclick = function () {
            speakWord(word.de, 0.4);
        };

        speakBox.appendChild(normalSpeakBtn);
        speakBox.appendChild(slowSpeakBtn);

        content.appendChild(info);
        content.appendChild(speakBox);

        card.appendChild(content);
        wordsList.appendChild(card);
        });
        }


// البحث عن كلمة

searchWord.addEventListener("input", function () {
    const search = searchWord.value.trim().toLowerCase();

    const results = words.filter(function (word) {
        return word.de.toLowerCase().includes(search) ||
            word.ar.includes(search) ||
            String(word.pl).toLowerCase().includes(search);
    });

    displayWords(results);
});


// ===================================
// خلط ترتيب العناصر عشوائياً
// ===================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ===================================
// بيانات الاختبار
// ===================================

let currentQuestions = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let currentLevel = 0;

let unlockedLevel =
    Number(localStorage.getItem("unlockedLevel")) || 1;


// إنشاء مستويات الاختبار

function createLevels() {
    levelsContainer.innerHTML = "";

    for (let i = 1; i <= 48; i++) {
        const levelBtn = document.createElement("button");

        levelBtn.className = "levelBtn";
        levelBtn.dataset.level = i;

        if (i <= unlockedLevel) {
            levelBtn.textContent = "المستوى " + i + " 🔓";
        } else {
            levelBtn.textContent = "المستوى " + i + " 🔒";
            levelBtn.disabled = true;
        }

        levelsContainer.appendChild(levelBtn);
    }
}

createLevels();


// فتح صفحة الاختبار

quizBtn.onclick = function () {
    menu.style.display = "none";
    dictionary.style.display = "none";
    review.style.display = "none";
    progress.style.display = "none";
    verbsPage.style.display = "none";
    quiz.style.display = "block";

    levelsContainer.style.display = "block";
    questionArea.style.display = "none";
};


// العودة للرئيسية من الاختبار

quizBackBtn.onclick = function () {
    quiz.style.display = "none";
    menu.style.display = "grid";

    levelsContainer.style.display = "block";
    questionArea.style.display = "none";

    currentQuestions = [];
    currentQuestionIndex = 0;
    correctAnswers = 0;
    currentLevel = 0;
};


// اختيار مستوى الاختبار

levelsContainer.addEventListener("click", function (event) {
    const button = event.target.closest(".levelBtn");

    if (!button || button.disabled) return;

    currentLevel = Number(button.dataset.level);

    const start = (currentLevel - 1) * 15;
    const levelWords = words.slice(start, start + 15);

    currentQuestions = shuffleArray(levelWords);
    currentQuestionIndex = 0;
    correctAnswers = 0;

    levelsContainer.style.display = "none";
    questionArea.style.display = "block";

    showQuestion();
});


// عرض سؤال الاختبار

function showQuestion() {
    const question = currentQuestions[currentQuestionIndex];

    document.getElementById("questionNumber").textContent =
        "السؤال " + (currentQuestionIndex + 1) +
        " من " + currentQuestions.length;

    const questionWord = document.getElementById("questionWord");
    questionWord.innerHTML = "";

    const germanText = document.createElement("span");
    germanText.textContent = question.de;

    const normalBtn = document.createElement("button");
    normalBtn.className = "soundBtn normalSound";
    normalBtn.textContent = "▶";
    normalBtn.title = "نطق عادي";
    normalBtn.onclick = function () {
        speakWord(question.de, 1);
    };

    const slowBtn = document.createElement("button");
    slowBtn.className = "soundBtn slowSound";
    slowBtn.textContent = "🐢";
    slowBtn.title = "نطق بطيء";
    slowBtn.onclick = function () {
        speakWord(question.de, 0.4);
    };

    questionWord.appendChild(germanText);
    questionWord.appendChild(normalBtn);
    questionWord.appendChild(slowBtn);

    const answersContainer = document.getElementById("answers");
    answersContainer.innerHTML = "";

    document.getElementById("feedback").textContent = "";
    nextQuestionBtn.style.display = "none";

    const wrongAnswers = shuffleArray(
        words.filter(function (word) {
            return word.id !== question.id;
        })
    ).slice(0, 3);

    const choices = shuffleArray([question, ...wrongAnswers]);

    choices.forEach(function (choice) {
        const answerBtn = document.createElement("button");

        answerBtn.className = "answerBtn";
        answerBtn.textContent = choice.ar;

        answerBtn.onclick = function () {
            checkAnswer(choice, question);
        };

        answersContainer.appendChild(answerBtn);
    });
}


// فحص إجابة الاختبار

function checkAnswer(choice, question) {
    const feedback = document.getElementById("feedback");
    const answerButtons = document.querySelectorAll(".answerBtn");

    answerButtons.forEach(function (btn) {
        btn.disabled = true;
    });

    if (choice.id === question.id) {
        feedback.textContent = "✅ إجابتك صحيحة!";
        feedback.style.color = "green";
        correctAnswers++;
    } else {
        feedback.textContent =
            "❌ إجابتك خطأ، التصحيح هو: " + question.ar;
        feedback.style.color = "red";
    }

    nextQuestionBtn.style.display = "block";

    nextQuestionBtn.textContent =
        currentQuestionIndex === currentQuestions.length - 1
            ? "عرض النتيجة"
            : "السؤال التالي";
}


// الانتقال للسؤال التالي في الاختبار

nextQuestionBtn.onclick = function () {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        finishLevel();
    }
};


// نهاية مستوى الاختبار

function finishLevel() {
    const totalQuestions = currentQuestions.length;
    const passingScore = Math.ceil(totalQuestions * 0.8);
    const passed = correctAnswers >= passingScore;

    questionArea.style.display = "none";
    levelsContainer.style.display = "block";

    if (passed) {
        const oldCompleted = Number(localStorage.getItem("quizCompletedLevel")) ||
            Math.max(0, unlockedLevel - 1);

        if (currentLevel > oldCompleted) {
            localStorage.setItem("quizCompletedLevel", currentLevel);
        }

        if (currentLevel >= unlockedLevel && currentLevel < 48) {
            unlockedLevel = currentLevel + 1;
            localStorage.setItem("unlockedLevel", unlockedLevel);
        }

        alert(
            "🎉 مبروك! نجحت في المستوى " + currentLevel +
            "\nإجابات صحيحة: " + correctAnswers +
            " من " + totalQuestions +
            "\nتم اجتياز المستوى بنجاح!"
        );
    } else {
        alert(
            "حاول مرة أخرى!\n" +
            "إجابات صحيحة: " + correctAnswers +
            " من " + totalQuestions +
            "\nتحتاج إلى " + passingScore +
            " إجابات صحيحة للنجاح."
        );
    }

    createLevels();
}


// ===================================
// نظام مراجعة الكلمات
// ===================================

let reviewQuestions = [];
let reviewQuestionIndex = 0;
let reviewCorrectAnswers = 0;
let reviewCurrentLevel = 0;

let reviewUnlockedLevel =
    Number(localStorage.getItem("reviewUnlockedLevel")) || 1;


// إنشاء مستويات المراجعة

function createReviewLevels() {
    reviewLevels.innerHTML = "";

    for (let i = 1; i <= 48; i++) {
        const levelBtn = document.createElement("button");

        levelBtn.className = "levelBtn";
        levelBtn.dataset.level = i;

        if (i <= reviewUnlockedLevel) {
            levelBtn.textContent = "المستوى " + i + " 🔓";
        } else {
            levelBtn.textContent = "المستوى " + i + " 🔒";
            levelBtn.disabled = true;
        }

        reviewLevels.appendChild(levelBtn);
    }
}

createReviewLevels();


// فتح صفحة المراجعة

reviewBtn.onclick = function () {
    menu.style.display = "none";
    dictionary.style.display = "none";
    quiz.style.display = "none";
    progress.style.display = "none";
    verbsPage.style.display = "none";
    review.style.display = "block";

    reviewLevels.style.display = "block";
    reviewQuestionArea.style.display = "none";

    createReviewLevels();
};


// العودة للرئيسية من المراجعة

reviewBackBtn.onclick = function () {
    review.style.display = "none";
    menu.style.display = "grid";

    reviewLevels.style.display = "block";
    reviewQuestionArea.style.display = "none";

    reviewQuestions = [];
    reviewQuestionIndex = 0;
    reviewCorrectAnswers = 0;
    reviewCurrentLevel = 0;
};



// اختيار مستوى المراجعة

reviewLevels.addEventListener("click", function (event) {
    const button = event.target.closest(".levelBtn");

    if (!button || button.disabled) return;

    reviewCurrentLevel = Number(button.dataset.level);

    const start = (reviewCurrentLevel - 1) * 15;
    const levelWords = words.slice(start, start + 15);

    reviewQuestions = shuffleArray(levelWords);
    reviewQuestionIndex = 0;
    reviewCorrectAnswers = 0;

    reviewLevels.style.display = "none";
    reviewQuestionArea.style.display = "block";

    showReviewQuestion();
});



// عرض سؤال المراجعة

function showReviewQuestion() {
    const question = reviewQuestions[reviewQuestionIndex];

    reviewQuestionNumber.textContent =
        "السؤال " + (reviewQuestionIndex + 1) +
        " من " + reviewQuestions.length;

    reviewQuestionWord.textContent = question.ar;

    reviewAnswer.value = "";
    reviewAnswer.disabled = false;

    reviewFeedback.textContent = "";
    reviewSoundArea.innerHTML = "";
    reviewSoundArea.style.display = "none";

    checkReviewBtn.style.display = "block";
    checkReviewBtn.disabled = false;

    nextReviewBtn.style.display = "none";

    reviewAnswer.focus();
}


// توحيد شكل الإجابة

function normalizeGermanAnswer(value) {
    return String(value)
        .trim()
        .toLocaleLowerCase("de-DE")
        .replace(/\s+/g, " ");
}


// استخراج الإجابات المقبولة

function getAcceptedGermanAnswers(word) {
    return String(word.de)
        .split("/")
        .map(function (part) {
            return normalizeGermanAnswer(part);
        })
        .filter(Boolean);
}


// إضافة أزرار النطق

function showReviewSound(word) {
    reviewSoundArea.innerHTML = "";
    reviewSoundArea.style.display = "block";

    const normalBtn = document.createElement("button");
    normalBtn.className = "soundBtn normalSound";
    normalBtn.textContent = "▶";
    normalBtn.title = "نطق عادي";
    normalBtn.onclick = function () {
        speakWord(word.de, 1);
    };

    const slowBtn = document.createElement("button");
    slowBtn.className = "soundBtn slowSound";
    slowBtn.textContent = "🐢";
    slowBtn.title = "نطق بطيء";
    slowBtn.onclick = function () {
        speakWord(word.de, 0.4);
    };

    reviewSoundArea.appendChild(normalBtn);
    reviewSoundArea.appendChild(slowBtn);
}


// التحقق من إجابة المراجعة

function checkReviewAnswer() {
    if (checkReviewBtn.disabled) return;

    const question = reviewQuestions[reviewQuestionIndex];
    const userAnswer = normalizeGermanAnswer(reviewAnswer.value);

    if (!userAnswer) {
        reviewFeedback.textContent = "اكتب الإجابة أولاً.";
        reviewFeedback.style.color = "#b45309";
        reviewAnswer.focus();
        return;
    }

    const acceptedAnswers = getAcceptedGermanAnswers(question);
    const isCorrect = acceptedAnswers.includes(userAnswer);

    reviewAnswer.disabled = true;
    checkReviewBtn.disabled = true;
    checkReviewBtn.style.display = "none";

    if (isCorrect) {
        reviewFeedback.textContent = "✅ إجابة صحيحة! أحسنت.";
        reviewFeedback.style.color = "green";
        reviewCorrectAnswers++;
    } else {
        reviewFeedback.textContent =
            "❌ الإجابة غير صحيحة.\nالإجابة الصحيحة: " + question.de;
        reviewFeedback.style.color = "red";
        reviewFeedback.style.whiteSpace = "pre-line";
    }

    showReviewSound(question);

    nextReviewBtn.textContent =
        reviewQuestionIndex === reviewQuestions.length - 1
            ? "عرض نتيجة المستوى"
            : "السؤال التالي";

    nextReviewBtn.style.display = "block";
}

checkReviewBtn.onclick = checkReviewAnswer;


// التحقق بزر Enter

reviewAnswer.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !checkReviewBtn.disabled) {
        checkReviewAnswer();
    }
});


// الانتقال للسؤال التالي

nextReviewBtn.onclick = function () {
    reviewQuestionIndex++;

    if (reviewQuestionIndex < reviewQuestions.length) {
        showReviewQuestion();
    } else {
        finishReviewLevel();
    }
};


// نهاية مستوى المراجعة

function finishReviewLevel() {
    const totalQuestions = reviewQuestions.length;
    const passingScore = Math.ceil(totalQuestions * 0.8);
    const passed = reviewCorrectAnswers >= passingScore;

    reviewQuestionArea.style.display = "none";
    reviewLevels.style.display = "block";

    if (passed) {
        const oldReviewCompleted =
            Number(localStorage.getItem("reviewCompletedLevel")) ||
            Math.max(0, reviewUnlockedLevel - 1);

        if (reviewCurrentLevel > oldReviewCompleted) {
            localStorage.setItem("reviewCompletedLevel", reviewCurrentLevel);
        }

        if (reviewCurrentLevel >= reviewUnlockedLevel &&
            reviewCurrentLevel < 48) {

            reviewUnlockedLevel = reviewCurrentLevel + 1;

            localStorage.setItem(
                "reviewUnlockedLevel",
                reviewUnlockedLevel
            );
        }

        alert(
            "🎉 مبروك! اجتزت مستوى المراجعة " + reviewCurrentLevel +
            "\nإجابات صحيحة: " + reviewCorrectAnswers +
            " من " + totalQuestions +
            "\nتم فتح المستوى التالي."
        );
    } else {
        alert(
            "حاول مرة أخرى.\n" +
            "إجابات صحيحة: " + reviewCorrectAnswers +
            " من " + totalQuestions +
            "\nتحتاج إلى " + passingScore +
            " إجابات صحيحة للنجاح."
        );
    }

    createReviewLevels();
}


// ===================================
// صفحة مستوى التقدم
// ===================================

function updateProgressPage() {
    const totalLevels = 48;

    const quizCompleted = Math.max(
        Number(localStorage.getItem("quizCompletedLevel")) || 0,
        Math.max(0, unlockedLevel - 1)
    );

    const reviewCompleted = Math.max(
        Number(localStorage.getItem("reviewCompletedLevel")) || 0,
        Math.max(0, reviewUnlockedLevel - 1)
    );

    const quizPercent = Math.round((quizCompleted / totalLevels) * 100);
    const reviewPercent = Math.round((reviewCompleted / totalLevels) * 100);

    document.getElementById("quizProgressText").textContent =
        "اجتزت " + quizCompleted + " من " + totalLevels +
        " مستوى — المستوى المفتوح حاليًا: " + unlockedLevel;

    document.getElementById("reviewProgressText").textContent =
        "اجتزت " + reviewCompleted + " من " + totalLevels +
        " مستوى — المستوى المفتوح حاليًا: " + reviewUnlockedLevel;

    document.getElementById("quizProgressBar").style.width =
        quizPercent + "%";

    document.getElementById("reviewProgressBar").style.width =
        reviewPercent + "%";
}

progressBtn.onclick = function () {
    dictionary.style.display = "none";
    quiz.style.display = "none";
    review.style.display = "none";
    verbsPage.style.display = "none";
    menu.style.display = "none";
    progress.style.display = "block";

    updateProgressPage();
    window.scrollTo(0, 0);
};

progressBackBtn.onclick = function () {
    progress.style.display = "none";
    menu.style.display = "grid";
    window.scrollTo(0, 0);
};


// ===================================
// صفحة تصريفات الأفعال الألمانية
// ===================================

const pronouns = [
    "ich",
    "du",
    "er / sie / es",
    "wir",
    "ihr",
    "sie / Sie"
];


// إنشاء بطاقة الفعل


// إنشاء بطاقة الفعل


function createVerbCard(verb) {
    const card = document.createElement("div");

    card.style.cssText =
        "background:white;padding:15px;margin:12px 0;" +
        "border-radius:12px;border:1px solid #dce5ef;" +
        "text-align:right;";

    const title = document.createElement("h3");
    title.textContent = verb.de;
    title.style.color = "#173b63";

    const meaning = document.createElement("p");
    meaning.textContent = "المعنى: " + verb.ar;

    const normalBtn = document.createElement("button");
    normalBtn.textContent = "🔊 نطق الفعل";
    normalBtn.onclick = function () {
        speakWord(verb.de, 1);
    };

    const slowBtn = document.createElement("button");
    slowBtn.textContent = "🐢 نطق بطيء";
    slowBtn.onclick = function () {
        speakWord(verb.de, 0.4);
    };

    const heading = document.createElement("h4");
    heading.style.cssText = "margin-top:15px;color:#173b63;";

    const switchBox = document.createElement("div");
    switchBox.style.cssText =
        "display:flex;gap:8px;margin:12px 0;flex-wrap:wrap;";

    const presentBtn = document.createElement("button");
    presentBtn.textContent = "Präsens - المضارع";

    const perfektBtn = document.createElement("button");
    perfektBtn.textContent = "Perfekt - الماضي";

    // زر الماضي البسيط يظهر فقط عند وجود التصريفات
    const hasPrateritum =
        Array.isArray(verb.prateritum) &&
        verb.prateritum.length >= 6;

    const prateritumBtn = document.createElement("button");
    prateritumBtn.textContent = "Präteritum - الماضي البسيط";

    const table = document.createElement("table");
    table.style.cssText =
        "width:100%;border-collapse:collapse;margin-top:10px;";

    // عرض زمن المضارع Präsens
    function showPrasens() {
        heading.textContent = "التصريف في زمن المضارع Präsens";
        table.innerHTML = "";

        pronouns.forEach(function (pronoun, index) {
            const row = document.createElement("tr");

            const pronounCell = document.createElement("td");
            pronounCell.textContent = pronoun;

            const formCell = document.createElement("td");
            formCell.textContent = verb.forms[index] || "—";

            pronounCell.style.cssText =
                "padding:9px;border:1px solid #dce5ef;font-weight:bold;";

            formCell.style.cssText =
                "padding:9px;border:1px solid #dce5ef;color:#173b63;";

            const speakCell = document.createElement("td");
            speakCell.style.cssText =
                "padding:5px;border:1px solid #dce5ef;";

            const soundBtn = document.createElement("button");
            soundBtn.textContent = "🔊";
            soundBtn.onclick = function () {
                speakWord(verb.forms[index], 1);
            };

            const slowSoundBtn = document.createElement("button");
            slowSoundBtn.textContent = "🐢";
            slowSoundBtn.onclick = function () {
                speakWord(verb.forms[index], 0.4);
            };

            speakCell.appendChild(soundBtn);
            speakCell.appendChild(slowSoundBtn);

            row.appendChild(pronounCell);
            row.appendChild(formCell);
            row.appendChild(speakCell);

            table.appendChild(row);
        });

        presentBtn.style.background = "#173b63";
        presentBtn.style.color = "white";

        perfektBtn.style.background = "";
        perfektBtn.style.color = "";

        prateritumBtn.style.background = "";
        prateritumBtn.style.color = "";
    }

    // عرض زمن الماضي المركب Perfekt
    function showPerfekt() {
        heading.textContent = "التصريف في زمن الماضي المركب Perfekt";
        table.innerHTML = "";

        const data = perfektData[verb.de];

        // الأفعال الناقصة Modalverben
        const modalVerbs = {
            "können": "gekonnt",
            "müssen": "gemusst",
            "dürfen": "gedurft",
            "sollen": "gesollt",
            "wollen": "gewollt",
            "mögen": "gemocht"
        };

        if (modalVerbs[verb.de]) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 3;
            cell.textContent =
                "هذا فعل ناقص. عند استخدامه مع فعل آخر في Perfekt " +
                "نستخدم Ersatzinfinitiv، مثل: Ich habe lernen können. " +
                "أما استخدامه وحده فيكون: Ich habe das " +
                modalVerbs[verb.de] + ".";

            cell.style.cssText =
                "padding:12px;border:1px solid #dce5ef;text-align:right;line-height:1.8;";

            row.appendChild(cell);
            table.appendChild(row);

        } else if (!data) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 3;
            cell.textContent =
                "لم تتم إضافة تصريف هذا الفعل في زمن Perfekt بعد.";

            cell.style.cssText =
                "padding:12px;border:1px solid #dce5ef;text-align:center;";

            row.appendChild(cell);
            table.appendChild(row);

        } else {
            const auxForms = perfektAuxForms[data.aux];

            if (!auxForms) {
                const row = document.createElement("tr");
                const cell = document.createElement("td");

                cell.colSpan = 3;
                cell.textContent =
                    "بيانات الفعل المساعد لهذا الفعل غير مكتملة.";

                row.appendChild(cell);
                table.appendChild(row);

            } else {
                const reflexivePronouns = [
                    "mich", "dich", "sich",
                    "uns", "euch", "sich"
                ];

                const isReflexive = verb.de.startsWith("sich ");

                const reflexivePrepositions = {
                    "sich freuen auf": "auf etwas",
                    "sich freuen über": "über etwas",
                    "sich erinnern an": "an etwas"
                };

                const extraPhrase =
                    reflexivePrepositions[verb.de] || "";

                pronouns.forEach(function (pronoun, index) {
                    const row = document.createElement("tr");

                    const pronounCell = document.createElement("td");
                    pronounCell.textContent = pronoun;

                    const formCell = document.createElement("td");

                    let fullForm;

                    if (isReflexive) {
                        fullForm =
                            auxForms[index] + " " +
                            reflexivePronouns[index] + " " +
                            (extraPhrase ? extraPhrase + " " : "") +
                            data.part;
                    } else {
                        fullForm = auxForms[index] + " " + data.part;
                    }

                    formCell.textContent = fullForm;

                    pronounCell.style.cssText =
                        "padding:9px;border:1px solid #dce5ef;font-weight:bold;";

                    formCell.style.cssText =
                        "padding:9px;border:1px solid #dce5ef;color:#173b63;";

                    const speakCell = document.createElement("td");
                    speakCell.style.cssText =
                        "padding:5px;border:1px solid #dce5ef;";

                    const soundBtn = document.createElement("button");
                    soundBtn.textContent = "🔊";
                    soundBtn.onclick = function () {
                        speakWord(fullForm, 1);
                    };

                    const slowSoundBtn = document.createElement("button");
                    slowSoundBtn.textContent = "🐢";
                    slowSoundBtn.onclick = function () {
                        speakWord(fullForm, 0.4);
                    };

                    speakCell.appendChild(soundBtn);
                    speakCell.appendChild(slowSoundBtn);

                    row.appendChild(pronounCell);
                    row.appendChild(formCell);
                    row.appendChild(speakCell);

                    table.appendChild(row);
                });
            }
        }

        perfektBtn.style.background = "#173b63";
        perfektBtn.style.color = "white";

        presentBtn.style.background = "";
        presentBtn.style.color = "";

        prateritumBtn.style.background = "";
        prateritumBtn.style.color = "";
    }

    // عرض زمن الماضي البسيط Präteritum
    function showPrateritum() {
        if (!hasPrateritum) return;

        heading.textContent = "التصريف في زمن الماضي البسيط Präteritum";
        table.innerHTML = "";

        pronouns.forEach(function (pronoun, index) {
            const row = document.createElement("tr");

            const pronounCell = document.createElement("td");
            pronounCell.textContent = pronoun;

            const formCell = document.createElement("td");
            formCell.textContent = verb.prateritum[index];

            pronounCell.style.cssText =
                "padding:9px;border:1px solid #dce5ef;font-weight:bold;";

            formCell.style.cssText =
                "padding:9px;border:1px solid #dce5ef;color:#173b63;";

            const speakCell = document.createElement("td");
            speakCell.style.cssText =
                "padding:5px;border:1px solid #dce5ef;";

            const soundBtn = document.createElement("button");
            soundBtn.textContent = "🔊";
            soundBtn.onclick = function () {
                speakWord(verb.prateritum[index], 1);
            };

            const slowSoundBtn = document.createElement("button");
            slowSoundBtn.textContent = "🐢";
            slowSoundBtn.onclick = function () {
                speakWord(verb.prateritum[index], 0.4);
            };

            speakCell.appendChild(soundBtn);
            speakCell.appendChild(slowSoundBtn);

            row.appendChild(pronounCell);
            row.appendChild(formCell);
            row.appendChild(speakCell);

            table.appendChild(row);
        });

        prateritumBtn.style.background = "#173b63";
        prateritumBtn.style.color = "white";

        presentBtn.style.background = "";
        presentBtn.style.color = "";

        perfektBtn.style.background = "";
        perfektBtn.style.color = "";
    }

    // ربط أزرار التبديل
    presentBtn.onclick = showPrasens;
    perfektBtn.onclick = showPerfekt;
    prateritumBtn.onclick = showPrateritum;

    switchBox.appendChild(presentBtn);
    switchBox.appendChild(perfektBtn);

    if (hasPrateritum) {
        switchBox.appendChild(prateritumBtn);
    }

    card.appendChild(title);
    card.appendChild(meaning);
    card.appendChild(normalBtn);
    card.appendChild(slowBtn);
    card.appendChild(heading);
    card.appendChild(switchBox);
    card.appendChild(table);

    showPrasens();

    return card;
}

// عرض الأفعال
function displayVerbs(list) {
    verbsList.innerHTML = "";

    if (list.length === 0) {
        verbsList.textContent = "لا توجد أفعال مطابقة.";
        return;
    }

    list.forEach(function (verb) {
        verbsList.appendChild(createVerbCard(verb));
    });
}


// فتح صفحة تصريف الأفعال
verbsBtn.onclick = function () {
    menu.style.display = "none";
    dictionary.style.display = "none";
    quiz.style.display = "none";
    review.style.display = "none";
    progress.style.display = "none";

    verbsPage.style.display = "block";

    verbSearch.value = "";
    displayVerbs(verbs);

    window.scrollTo(0, 0);
};


// العودة للرئيسية من التصريفات
verbsBackBtn.onclick = function () {
    verbsPage.style.display = "none";
    menu.style.display = "grid";
    verbSearch.value = "";

    window.scrollTo(0, 0);
};


// البحث عن فعل
verbSearch.addEventListener("input", function () {
    const search = verbSearch.value.trim().toLocaleLowerCase("de-DE");

    const results = verbs.filter(function (verb) {
        return verb.de.toLocaleLowerCase("de-DE").includes(search) ||
            verb.ar.includes(search) ||
            verb.forms.some(function (form) {
                return form.toLocaleLowerCase("de-DE").includes(search);
            });
    });

    displayVerbs(results);
});


// ===================================
// صفحة قواعد اللغة الألمانية Grammatik
// ===================================

const grammarBtn = document.getElementById("grammarBtn");
const grammarPage = document.getElementById("grammar");
const grammarBackBtn = document.getElementById("grammarBackBtn");
const grammarList = document.getElementById("grammarList");

// إنشاء بطاقة لكل موضوع
function createGrammarCard(topic) {
    const card = document.createElement("div");

    card.style.cssText =
        "background:white;padding:15px;margin:12px 0;" +
        "border-radius:12px;border:1px solid #dce5ef;" +
        "text-align:right;";

    const title = document.createElement("h3");
    title.textContent = topic.title || "";
    title.style.color = "#173b63";

    const unit = document.createElement("small");
    unit.textContent = topic.unit || "";

    const explanation = document.createElement("p");
    explanation.textContent = topic.explanation || "";
    explanation.style.whiteSpace = "pre-line";

    card.appendChild(title);
    card.appendChild(unit);
    card.appendChild(explanation);

    // الأمثلة
    if (Array.isArray(topic.examples)) {
        const examplesTitle = document.createElement("h4");
        examplesTitle.textContent = "أمثلة:";
        card.appendChild(examplesTitle);

        topic.examples.forEach(function (example) {
            const exampleText = document.createElement("p");

            if (typeof example === "string") {
                exampleText.textContent = example;
            } else {
                exampleText.textContent =
                    [example.de, example.ar]
                    .filter(Boolean)
                    .join(" — ");
            }

            exampleText.style.whiteSpace = "pre-line";
            card.appendChild(exampleText);
        });
    }

    // ملاحظات إضافية
    if (topic.notes) {
        const notes = document.createElement("p");
        notes.textContent = "💡 ملاحظة: " + topic.notes;
        notes.style.cssText =
            "background:#f1f5f9;padding:10px;" +
            "border-radius:8px;white-space:pre-line;";

        card.appendChild(notes);
    }

    return card;
}

// عرض جميع موضوعات الجرامر
function displayGrammar() {
    grammarList.innerHTML = "";

    grammarTopics.forEach(function (topic) {
        grammarList.appendChild(createGrammarCard(topic));
    });
}

// فتح صفحة الجرامر
grammarBtn.onclick = function () {
    menu.style.display = "none";

    dictionary.style.display = "none";
    quiz.style.display = "none";
    review.style.display = "none";
    progress.style.display = "none";
    verbsPage.style.display = "none";

    grammarPage.style.display = "block";

    displayGrammar();
    window.scrollTo(0, 0);
};

// العودة للرئيسية من الجرامر
grammarBackBtn.onclick = function () {
    grammarPage.style.display = "none";
    menu.style.display = "grid";

    window.scrollTo(0, 0);
};


// ===================================
// زر الرجوع لأعلى الصفحة
// ===================================

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
    scrollTopBtn.style.display =
        document.documentElement.scrollTop > 300 ? "block" : "none";
});

scrollTopBtn.onclick = function () {
    window.scrollTo(0, 0);
};

// ===================================
// التحكم في زر الرجوع الخاص بالموبايل
// ===================================

history.replaceState({ appHome: true }, "", location.href);

// تسجيل فتح الصفحات الداخلية
[
    dictionaryBtn,
    quizBtn,
    reviewBtn,
    progressBtn,
    verbsBtn,
    grammarBtn
].forEach(function (btn) {
    btn.addEventListener("click", function () {
        history.pushState({ appPage: true }, "", location.href);
    });
});

// التعامل مع سهم الرجوع في الموبايل
window.addEventListener("popstate", function () {

    // الرجوع من القاموس
    if (dictionary.style.display !== "none") {
        backBtn.click();
        return;
    }

    // الرجوع من تصريف الأفعال
    if (verbsPage.style.display !== "none") {
        verbsBackBtn.click();
        return;
    }

    // الرجوع من صفحة الجرامر
    if (grammarPage.style.display !== "none") {
        grammarBackBtn.click();
        return;
    }
    
    // الرجوع من مستوى التقدم
    if (progress.style.display !== "none") {
        progressBackBtn.click();
        return;
    }

    // الرجوع من الاختبار
    if (quiz.style.display !== "none") {

        if (questionArea.style.display !== "none") {
            questionArea.style.display = "none";
            levelsContainer.style.display = "block";

            currentQuestions = [];
            currentQuestionIndex = 0;
            correctAnswers = 0;

            history.pushState({ appPage: true }, "", location.href);
        } else {
            quizBackBtn.click();
        }

        return;
    }

    // الرجوع من المراجعة
    if (review.style.display !== "none") {

        if (reviewQuestionArea.style.display !== "none") {
            reviewQuestionArea.style.display = "none";
            reviewLevels.style.display = "block";

            reviewQuestions = [];
            reviewQuestionIndex = 0;
            reviewCorrectAnswers = 0;

            history.pushState({ appPage: true }, "", location.href);
        } else {
            reviewBackBtn.click();
        }

    }

});
