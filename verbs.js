
// قاعدة بيانات تصريفات الأفعال الألمانية
// زمن المضارع Präsens
// ترتيب التصريفات:
// ich - du - er/sie/es - wir - ihr - sie/Sie

const verbs = [

    // الأفعال الأساسية


    { de:"sein", ar:"يكون", forms:["bin","bist","ist","sind","seid","sind"], prateritum:["war","warst","war","waren","wart","waren"] },
    { de:"haben", ar:"يمتلك / لديه", forms:["habe","hast","hat","haben","habt","haben"], prateritum:["hatte","hattest","hatte","hatten","hattet","hatten"] },
    
    { de:"werden", ar:"يصبح / سوف", forms:["werde","wirst","wird","werden","werdet","werden"] },
    { de:"machen", ar:"يفعل / يصنع", forms:["mache","machst","macht","machen","macht","machen"] },
    { de:"lernen", ar:"يتعلم / يذاكر", forms:["lerne","lernst","lernt","lernen","lernt","lernen"] },
    { de:"kommen", ar:"يأتي", forms:["komme","kommst","kommt","kommen","kommt","kommen"] },
    { de:"gehen", ar:"يذهب", forms:["gehe","gehst","geht","gehen","geht","gehen"] },
    { de:"fahren", ar:"يسافر / يقود", forms:["fahre","fährst","fährt","fahren","fahrt","fahren"] },
    { de:"sprechen", ar:"يتحدث", forms:["spreche","sprichst","spricht","sprechen","sprecht","sprechen"] },
    { de:"essen", ar:"يأكل", forms:["esse","isst","isst","essen","esst","essen"] },
    { de:"trinken", ar:"يشرب", forms:["trinke","trinkst","trinkt","trinken","trinkt","trinken"] },
    { de:"lesen", ar:"يقرأ", forms:["lese","liest","liest","lesen","lest","lesen"] },
    { de:"sehen", ar:"يرى", forms:["sehe","siehst","sieht","sehen","seht","sehen"] },
    { de:"schlafen", ar:"ينام", forms:["schlafe","schläfst","schläft","schlafen","schlaft","schlafen"] },
    { de:"nehmen", ar:"يأخذ", forms:["nehme","nimmst","nimmt","nehmen","nehmt","nehmen"] },
    { de:"geben", ar:"يعطي", forms:["gebe","gibst","gibt","geben","gebt","geben"] },
    { de:"helfen", ar:"يساعد (+ Dativ)", forms:["helfe","hilfst","hilft","helfen","helft","helfen"] },
    { de:"schreiben", ar:"يكتب", forms:["schreibe","schreibst","schreibt","schreiben","schreibt","schreiben"] },
    { de:"arbeiten", ar:"يعمل", forms:["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"] },
    { de:"spielen", ar:"يلعب", forms:["spiele","spielst","spielt","spielen","spielt","spielen"] },
    { de:"kaufen", ar:"يشتري", forms:["kaufe","kaufst","kauft","kaufen","kauft","kaufen"] },
    { de:"wohnen", ar:"يسكن", forms:["wohne","wohnst","wohnt","wohnen","wohnt","wohnen"] },
    { de:"finden", ar:"يجد", forms:["finde","findest","findet","finden","findet","finden"] },
    { de:"wissen", ar:"يعرف معلومة", forms:["weiß","weißt","weiß","wissen","wisst","wissen"] },
    { de:"kennen", ar:"يعرف شخصاً أو مكاناً", forms:["kenne","kennst","kennt","kennen","kennt","kennen"] },

    // الأفعال الناقصة Modalverben

    { de:"können", ar:"يستطيع", forms:["kann","kannst","kann","können","könnt","können"] },
    { de:"müssen", ar:"يجب عليه", forms:["muss","musst","muss","müssen","müsst","müssen"] },
    { de:"dürfen", ar:"يُسمح له", forms:["darf","darfst","darf","dürfen","dürft","dürfen"] },
    { de:"sollen", ar:"ينبغي أن", forms:["soll","sollst","soll","sollen","sollt","sollen"] },
    { de:"wollen", ar:"يريد", forms:["will","willst","will","wollen","wollt","wollen"] },
    { de:"mögen", ar:"يحب", forms:["mag","magst","mag","mögen","mögt","mögen"] },
    { de:"möchten", ar:"يرغب في / يود", forms:["möchte","möchtest","möchte","möchten","möchtet","möchten"] },

    // L10 - الصحة والمرض

    { de:"weh tun", ar:"يؤلم", forms:["tue weh","tust weh","tut weh","tun weh","tut weh","tun weh"] },
    { de:"untersuchen", ar:"يفحص طبياً", forms:["untersuche","untersuchst","untersucht","untersuchen","untersucht","untersuchen"] },
    { de:"verschreiben", ar:"يكتب روشتة دواء", forms:["verschreibe","verschreibst","verschreibt","verschreiben","verschreibt","verschreiben"] },
    { de:"einnehmen", ar:"يتناول الدواء", forms:["nehme ein","nimmst ein","nimmt ein","nehmen ein","nehmt ein","nehmen ein"] },
    { de:"sich erkälten", ar:"يُصاب بنزلة برد", forms:["erkälte mich","erkältest dich","erkältet sich","erkälten uns","erkältet euch","erkälten sich"] },
    { de:"husten", ar:"يسعل / يكح", forms:["huste","hustest","hustet","husten","hustet","husten"] },
    { de:"niesen", ar:"يعطس", forms:["niese","niest","niest","niesen","niest","niesen"] },
    { de:"bluten", ar:"ينزف", forms:["blute","blutest","blutet","bluten","blutet","bluten"] },
    { de:"brechen", ar:"يكسر عظمة", forms:["breche","brichst","bricht","brechen","brecht","brechen"] },
    { de:"sich verletzen", ar:"يُصاب / يجرح نفسه", forms:["verletze mich","verletzt dich","verletzt sich","verletzen uns","verletzt euch","verletzen sich"] },
    { de:"heilen", ar:"يشفى / يلتئم", forms:["heile","heilst","heilt","heilen","heilt","heilen"] },
    { de:"sich ausruhen", ar:"يستريح", forms:["ruhe mich aus","ruhst dich aus","ruht sich aus","ruhen uns aus","ruht euch aus","ruhen sich aus"] },
    { de:"sich erholen", ar:"يتعافى", forms:["erhole mich","erholst dich","erholt sich","erholen uns","erholt euch","erholen sich"] },
    { de:"vereinbaren", ar:"يحدد موعداً", forms:["vereinbare","vereinbarst","vereinbart","vereinbaren","vereinbart","vereinbaren"] },
    { de:"absagen", ar:"يلغي موعداً", forms:["sage ab","sagst ab","sagt ab","sagen ab","sagt ab","sagen ab"] },
    { de:"verschieben", ar:"يؤجل موعداً", forms:["verschiebe","verschiebst","verschiebt","verschieben","verschiebt","verschieben"] },
    { de:"messen", ar:"يقيس الحرارة أو الضغط", forms:["messe","misst","misst","messen","messt","messen"] },
    { de:"wiegen", ar:"يزن", forms:["wiege","wiegst","wiegt","wiegen","wiegt","wiegen"] },
    { de:"rauchen", ar:"يدخن", forms:["rauche","rauchst","raucht","rauchen","raucht","rauchen"] },

    // L11 - السفر والمواصلات

    { de:"abfahren", ar:"يغادر / يتحرك", forms:["fahre ab","fährst ab","fährt ab","fahren ab","fahrt ab","fahren ab"] },
    { de:"ankommen", ar:"يصل", forms:["komme an","kommst an","kommt an","kommen an","kommt an","kommen an"] },
    { de:"umsteigen", ar:"يبدل المواصلة", forms:["steige um","steigst um","steigt um","steigen um","steigt um","steigen um"] },
    { de:"einsteigen", ar:"يصعد إلى المواصلة", forms:["steige ein","steigst ein","steigt ein","steigen ein","steigt ein","steigen ein"] },
    { de:"aussteigen", ar:"ينزل من المواصلة", forms:["steige aus","steigst aus","steigt aus","steigen aus","steigt aus","steigen aus"] },
    { de:"fliegen", ar:"يطير / يسافر بالطائرة", forms:["fliege","fliegst","fliegt","fliegen","fliegt","fliegen"] },
    { de:"abfliegen", ar:"تقلع الطائرة", forms:["fliege ab","fliegst ab","fliegt ab","fliegen ab","fliegt ab","fliegen ab"] },
    { de:"landen", ar:"تهبط الطائرة", forms:["lande","landest","landet","landen","landet","landen"] },
    { de:"laufen", ar:"يجري / يمشي بسرعة", forms:["laufe","läufst","läuft","laufen","lauft","laufen"] },
    { de:"abbiegen", ar:"ينعطف", forms:["biege ab","biegst ab","biegt ab","biegen ab","biegt ab","biegen ab"] },
    { de:"überqueren", ar:"يعبر الشارع أو الكوبري", forms:["überquere","überquerst","überquert","überqueren","überquert","überqueren"] },
    { de:"halten", ar:"يتوقف", forms:["halte","hältst","hält","halten","haltet","halten"] },
    { de:"parken", ar:"يركن السيارة", forms:["parke","parkst","parkt","parken","parkt","parken"] },
    { de:"buchen", ar:"يحجز تذكرة أو فندقاً", forms:["buche","buchst","bucht","buchen","bucht","buchen"] },
    { de:"reservieren", ar:"يحجز مقعداً أو طاولة", forms:["reserviere","reservierst","reserviert","reservieren","reserviert","reservieren"] },
    { de:"verpassen", ar:"يفوته القطار أو الموعد", forms:["verpasse","verpasst","verpasst","verpassen","verpasst","verpassen"] },
    { de:"erreichen", ar:"يلحق بـ / يصل إلى", forms:["erreiche","erreichst","erreicht","erreichen","erreicht","erreichen"] },
    { de:"holen", ar:"يُحضر", forms:["hole","holst","holt","holen","holt","holen"] },
    { de:"abholen", ar:"يستقبل / يستلم", forms:["hole ab","holst ab","holt ab","holen ab","holt ab","holen ab"] },

    // L12 - الأجهزة والمنزل والاتصالات

    { de:"funktionieren", ar:"يعمل بشكل سليم", forms:["funktioniere","funktionierst","funktioniert","funktionieren","funktioniert","funktionieren"] },
    { de:"reparieren", ar:"يُصلح", forms:["repariere","reparierst","repariert","reparieren","repariert","reparieren"] },
    { de:"anmachen", ar:"يشغل جهازاً أو ضوءاً", forms:["mache an","machst an","macht an","machen an","macht an","machen an"] },
    { de:"ausmachen", ar:"يطفئ جهازاً أو ضوءاً", forms:["mache aus","machst aus","macht aus","machen aus","macht aus","machen aus"] },
    { de:"einschalten", ar:"يشغل الجهاز", forms:["schalte ein","schaltest ein","schaltet ein","schalten ein","schaltet ein","schalten ein"] },
    { de:"ausschalten", ar:"يطفئ الجهاز", forms:["schalte aus","schaltest aus","schaltet aus","schalten aus","schaltet aus","schalten aus"] },
    { de:"aufmachen", ar:"يفتح الباب أو الشباك", forms:["mache auf","machst auf","macht auf","machen auf","macht auf","machen auf"] },
    { de:"zumachen", ar:"يغلق الباب أو الشباك", forms:["mache zu","machst zu","macht zu","machen zu","macht zu","machen zu"] },
    { de:"öffnen", ar:"يفتح", forms:["öffne","öffnest","öffnet","öffnen","öffnet","öffnen"] },
    { de:"schließen", ar:"يغلق", forms:["schließe","schließt","schließt","schließen","schließt","schließen"] },
    { de:"umtauschen", ar:"يستبدل سلعة بأخرى", forms:["tausche um","tauschst um","tauscht um","tauschen um","tauscht um","tauschen um"] },
    { de:"zurückgeben", ar:"يرجع سلعة", forms:["gebe zurück","gibst zurück","gibt zurück","geben zurück","gebt zurück","geben zurück"] },
    { de:"liefern", ar:"يوصل الطلب", forms:["liefere","lieferst","liefert","liefern","liefert","liefern"] },
    { de:"anrufen", ar:"يتصل هاتفياً", forms:["rufe an","rufst an","ruft an","rufen an","ruft an","rufen an"] },
    { de:"zurückrufen", ar:"يعاود الاتصال هاتفياً", forms:["rufe zurück","rufst zurück","ruft zurück","rufen zurück","ruft zurück","rufen zurück"] },
    { de:"verbinden", ar:"يوصل المكالمة", forms:["verbinde","verbindest","verbindet","verbinden","verbindet","verbinden"] },

    // L13 - الملابس والتسوق

    { de:"tragen", ar:"يرتدي / يحمل", forms:["trage","trägst","trägt","tragen","tragt","tragen"] },
    { de:"anziehen", ar:"يرتدي ملابس", forms:["ziehe an","ziehst an","zieht an","ziehen an","zieht an","ziehen an"] },
    { de:"ausziehen", ar:"يخلع الملابس", forms:["ziehe aus","ziehst aus","zieht aus","ziehen aus","zieht aus","ziehen aus"] },
    { de:"anprobieren", ar:"يقيس الملابس", forms:["probiere an","probierst an","probiert an","probieren an","probiert an","probieren an"] },
    { de:"passen", ar:"يناسب المقاس (+ Dativ)", forms:["passe","passt","passt","passen","passt","passen"] },
    { de:"stehen", ar:"يليق بالشكل واللون (+ Dativ)", forms:["stehe","stehst","steht","stehen","steht","stehen"] },
    { de:"gefallen", ar:"يُعجب (+ Dativ)", forms:["gefalle","gefällst","gefällt","gefallen","gefallt","gefallen"] },
    { de:"verkaufen", ar:"يبيع", forms:["verkaufe","verkaufst","verkauft","verkaufen","verkauft","verkaufen"] },
    { de:"bezahlen", ar:"يدفع الحساب", forms:["bezahle","bezahlst","bezahlt","bezahlen","bezahlt","bezahlen"] },
    { de:"kosten", ar:"يكلّف / ثمنه", forms:["koste","kostest","kostet","kosten","kostet","kosten"] },
    { de:"wechseln", ar:"يغير / يصرف نقوداً", forms:["wechsle","wechselst","wechselt","wechseln","wechselt","wechseln"] },

    // L14 - المناسبات والاحتفالات

    { de:"feiern", ar:"يحتفل", forms:["feiere","feierst","feiert","feiern","feiert","feiern"] },
    { de:"einladen", ar:"يدعو شخصاً", forms:["lade ein","lädst ein","lädt ein","laden ein","ladet ein","laden ein"] },
    { de:"gratulieren", ar:"يهنئ (+ Dativ)", forms:["gratuliere","gratulierst","gratuliert","gratulieren","gratuliert","gratulieren"] },
    { de:"schenken", ar:"يهدي", forms:["schenke","schenkst","schenkt","schenken","schenkt","schenken"] },
    { de:"mitbringen", ar:"يحضر معه هدية أو طعاماً", forms:["bringe mit","bringst mit","bringt mit","bringen mit","bringt mit","bringen mit"] },
    { de:"organisieren", ar:"ينظم", forms:["organisiere","organisierst","organisiert","organisieren","organisiert","organisieren"] },
    { de:"vorbereiten", ar:"يجهز / يعد", forms:["bereite vor","bereitest vor","bereitet vor","bereiten vor","bereitet vor","bereiten vor"] },
    { de:"dekorieren", ar:"يزين المكان", forms:["dekoriere","dekorierst","dekoriert","dekorieren","dekoriert","dekorieren"] },
    { de:"tanzen", ar:"يرقص", forms:["tanze","tanzt","tanzt","tanzen","tanzt","tanzen"] },
    { de:"singen", ar:"يغني", forms:["singe","singst","singt","singen","singt","singen"] },
    { de:"lachen", ar:"يضحك", forms:["lache","lachst","lacht","lachen","lacht","lachen"] },
    { de:"weinen", ar:"يبكي", forms:["weine","weinst","weint","weinen","weint","weinen"] },
    { de:"sich freuen auf", ar:"يتطلع بسعادة لشيء قادم", forms:["freue mich auf","freust dich auf","freut sich auf","freuen uns auf","freut euch auf","freuen sich auf"] },
    { de:"sich freuen über", ar:"يفرح بشيء حدث بالفعل", forms:["freue mich über","freust dich über","freut sich über","freuen uns über","freut euch über","freuen sich über"] },
    { de:"sich bedanken", ar:"يشكر", forms:["bedanke mich","bedankst dich","bedankt sich","bedanken uns","bedankt euch","bedanken sich"] },
    { de:"wünschen", ar:"يتمنى", forms:["wünsche","wünschst","wünscht","wünschen","wünscht","wünschen"] },
    { de:"heiraten", ar:"يتزوج", forms:["heirate","heiratest","heiratet","heiraten","heiratet","heiraten"] },
    { de:"bestehen", ar:"ينجح في امتحان", forms:["bestehe","bestehst","besteht","bestehen","besteht","bestehen"] },

    // CUM - الطعام والشراب

    { de:"schmecken", ar:"يتذوق / يكون مذاقه لذيذاً", forms:["schmecke","schmeckst","schmeckt","schmecken","schmeckt","schmecken"] },
    { de:"bestellen", ar:"يطلب طعاماً أو سلعة", forms:["bestelle","bestellst","bestellt","bestellen","bestellt","bestellen"] },
    { de:"kochen", ar:"يطبخ", forms:["koche","kochst","kocht","kochen","kocht","kochen"] },
    { de:"backen", ar:"يخبز", forms:["backe","bäckst","bäckt","backen","backt","backen"] },

    // CUM - الدراسة والتعلم

    { de:"studieren", ar:"يدرس في الجامعة", forms:["studiere","studierst","studiert","studieren","studiert","studieren"] },
    { de:"verstehen", ar:"يفهم", forms:["verstehe","verstehst","versteht","verstehen","versteht","verstehen"] },
    { de:"fragen", ar:"يسأل", forms:["frage","fragst","fragt","fragen","fragt","fragen"] },
    { de:"antworten", ar:"يجيب", forms:["antworte","antwortest","antwortet","antworten","antwortet","antworten"] },
    { de:"erklären", ar:"يشرح", forms:["erkläre","erklärst","erklärt","erklären","erklärt","erklären"] },
    { de:"wiederholen", ar:"يكرر / يراجع", forms:["wiederhole","wiederholst","wiederholt","wiederholen","wiederholt","wiederholen"] },
    { de:"übersetzen", ar:"يترجم", forms:["übersetze","übersetzt","übersetzt","übersetzen","übersetzt","übersetzen"] },
    { de:"buchstabieren", ar:"يتهجى الحروف", forms:["buchstabiere","buchstabierst","buchstabiert","buchstabieren","buchstabiert","buchstabieren"] },
    { de:"vergessen", ar:"ينسى", forms:["vergesse","vergisst","vergisst","vergessen","vergesst","vergessen"] },
    { de:"sich erinnern an", ar:"يتذكر (+ Akkusativ)", forms:["erinnere mich an","erinnerst dich an","erinnert sich an","erinnern uns an","erinnert euch an","erinnern sich an"] },

    // CUM - الطقس

    { de:"regnen", ar:"تمطر", forms:["regne","regnest","regnet","regnen","regnet","regnen"] },
    { de:"schneien", ar:"تثلج", forms:["schneie","schneist","schneit","schneien","schneit","schneien"] },
    { de:"scheinen", ar:"تشرق الشمس", forms:["scheine","scheinst","scheint","scheinen","scheint","scheinen"] },

    // CUM - السكن والمنزل

    { de:"mieten", ar:"يستأجر", forms:["miete","mietest","mietet","mieten","mietet","mieten"] },
    { de:"vermieten", ar:"يؤجر", forms:["vermiete","vermietest","vermietet","vermieten","vermietet","vermieten"] },
    { de:"umziehen", ar:"ينتقل إلى سكن جديد", forms:["ziehe um","ziehst um","zieht um","ziehen um","zieht um","ziehen um"] },
    { de:"aufräumen", ar:"يرتب المكان", forms:["räume auf","räumst auf","räumt auf","räumen auf","räumt auf","räumen auf"] },
    { de:"putzen", ar:"ينظف", forms:["putze","putzt","putzt","putzen","putzt","putzen"] },
    { de:"saubermachen", ar:"ينظف", forms:["mache sauber","machst sauber","macht sauber","machen sauber","macht sauber","machen sauber"] },
    { de:"waschen", ar:"يغسل الملابس", forms:["wasche","wäschst","wäscht","waschen","wascht","waschen"] },
    { de:"spülen", ar:"يغسل الأطباق", forms:["spüle","spülst","spült","spülen","spült","spülen"] },
    { de:"einkaufen", ar:"يتسوق", forms:["kaufe ein","kaufst ein","kauft ein","kaufen ein","kauft ein","kaufen ein"] },

    // CUM - أفعال عامة إضافية

    { de:"hören", ar:"يسمع", forms:["höre","hörst","hört","hören","hört","hören"] },
    { de:"suchen", ar:"يبحث عن", forms:["suche","suchst","sucht","suchen","sucht","suchen"] },
    { de:"brauchen", ar:"يحتاج إلى", forms:["brauche","brauchst","braucht","brauchen","braucht","brauchen"] },
    { de:"verdienen", ar:"يكسب مالاً", forms:["verdiene","verdienst","verdient","verdienen","verdient","verdienen"] },
    { de:"aufstehen", ar:"يستيقظ / ينهض", forms:["stehe auf","stehst auf","steht auf","stehen auf","steht auf","stehen auf"] },
    { de:"beginnen", ar:"يبدأ", forms:["beginne","beginnst","beginnt","beginnen","beginnt","beginnen"] },
    { de:"anfangen", ar:"يبدأ", forms:["fange an","fängst an","fängt an","fangen an","fangt an","fangen an"] },
    { de:"enden", ar:"ينتهي", forms:["ende","endest","endet","enden","endet","enden"] },
    { de:"aufhören", ar:"يتوقف عن", forms:["höre auf","hörst auf","hört auf","hören auf","hört auf","hören auf"] },
    { de:"bleiben", ar:"يبقى / يمكث", forms:["bleibe","bleibst","bleibt","bleiben","bleibt","bleiben"] },
    { de:"zeigen", ar:"يري / يعرض", forms:["zeige","zeigst","zeigt","zeigen","zeigt","zeigen"] }

];

// تصريف الأفعال المساعدة في زمن Perfekt
// الترتيب: ich - du - er/sie/es - wir - ihr - sie/Sie

const perfektAuxForms = {
    haben: ["habe", "hast", "hat", "haben", "habt", "haben"],
    sein: ["bin", "bist", "ist", "sind", "seid", "sind"]
};

 // بيانات زمن Perfekt
 // aux = الفعل المساعد
 // part = التصريف الثالث Partizip II

 const perfektData = {
    sein:      { aux: "sein", part: "gewesen" },
    haben:     { aux: "haben", part: "gehabt" },
    werden:    { aux: "sein", part: "geworden" },

    lernen:    { aux: "haben", part: "gelernt" },
    machen:    { aux: "haben", part: "gemacht" },
    arbeiten:  { aux: "haben", part: "gearbeitet" },
    spielen:   { aux: "haben", part: "gespielt" },
    kaufen:    { aux: "haben", part: "gekauft" },
    wohnen:    { aux: "haben", part: "gewohnt" },
    finden:    { aux: "haben", part: "gefunden" },
    wissen:    { aux: "haben", part: "gewusst" },
    kennen:    { aux: "haben", part: "gekannt" },

    gehen:     { aux: "sein", part: "gegangen" },
    kommen:    { aux: "sein", part: "gekommen" },
    fahren:    { aux: "sein", part: "gefahren" },
    bleiben:   { aux: "sein", part: "geblieben" },
    laufen:    { aux: "sein", part: "gelaufen" },
    aufstehen: { aux: "sein", part: "aufgestanden" },

    sprechen:  { aux: "haben", part: "gesprochen" },
    essen:     { aux: "haben", part: "gegessen" },
    trinken:   { aux: "haben", part: "getrunken" },
    lesen:     { aux: "haben", part: "gelesen" },
    sehen:     { aux: "haben", part: "gesehen" },
    schlafen:  { aux: "haben", part: "geschlafen" },
    nehmen:    { aux: "haben", part: "genommen" },
    geben:     { aux: "haben", part: "gegeben" },
    helfen:    { aux: "haben", part: "geholfen" },
    
    schreiben:   { aux: "haben", part: "geschrieben" },
    bekommen:    { aux: "haben", part: "bekommen" },
    verstehen:   { aux: "haben", part: "verstanden" },
    vergessen:   { aux: "haben", part: "vergessen" },
    bringen:     { aux: "haben", part: "gebracht" },
    denken:      { aux: "haben", part: "gedacht" },
    treffen:     { aux: "haben", part: "getroffen" },
    suchen:      { aux: "haben", part: "gesucht" },
    besuchen:    { aux: "haben", part: "besucht" },
    bezahlen:    { aux: "haben", part: "bezahlt" },
    feiern:      { aux: "haben", part: "gefeiert" },
    gratulieren: { aux: "haben", part: "gratuliert" },
    tanzen:      { aux: "haben", part: "getanzt" },
    backen:      { aux: "haben", part: "gebacken" },
    putzen:      { aux: "haben", part: "geputzt" },
    aufräumen:   { aux: "haben", part: "aufgeräumt" },
    einkaufen:   { aux: "haben", part: "eingekauft" },
    abfahren:    { aux: "sein", part: "abgefahren" },
    ankommen:    { aux: "sein", part: "angekommen" },
    umsteigen:   { aux: "sein", part: "umgestiegen" },
    einsteigen:  { aux: "sein", part: "eingestiegen" },
    aussteigen:  { aux: "sein", part: "ausgestiegen" },
    fliegen:     { aux: "sein", part: "geflogen" },

    landen:       { aux: "sein", part: "gelandet" },
    aufmachen:    { aux: "haben", part: "aufgemacht" },
    zumachen:     { aux: "haben", part: "zugemacht" },
    anmachen:     { aux: "haben", part: "angemacht" },
    ausmachen:    { aux: "haben", part: "ausgemacht" },
    einschalten:  { aux: "haben", part: "eingeschaltet" },
    ausschalten:  { aux: "haben", part: "ausgeschaltet" },
    aufhören:     { aux: "haben", part: "aufgehört" },
    anfangen:     { aux: "haben", part: "angefangen" },
    fernsehen:    { aux: "haben", part: "ferngesehen" },
    anrufen:      { aux: "haben", part: "angerufen" },
    einladen:     { aux: "haben", part: "eingeladen" },
    mitbringen:   { aux: "haben", part: "mitgebracht" },
    mitnehmen:    { aux: "haben", part: "mitgenommen" },
    vorbereiten:  { aux: "haben", part: "vorbereitet" },
    erklären:     { aux: "haben", part: "erklärt" },
    erzählen:     { aux: "haben", part: "erzählt" },
    verkaufen:    { aux: "haben", part: "verkauft" },
    bestellen:    { aux: "haben", part: "bestellt" },

    empfehlen:    { aux: "haben", part: "empfohlen" },
    untersuchen: { aux: "haben", part: "untersucht" },
    behandeln:   { aux: "haben", part: "behandelt" },
    verschreiben:{ aux: "haben", part: "verschrieben" },
    verletzen:   { aux: "haben", part: "verletzt" },
    erkälten:    { aux: "haben", part: "erkältet" },
    ausruhen:    { aux: "haben", part: "ausgeruht" },
    erholen:     { aux: "haben", part: "erholt" },
    fühlen:      { aux: "haben", part: "gefühlt" },
    hoffen:      { aux: "haben", part: "gehofft" },
    wünschen:    { aux: "haben", part: "gewünscht" },
    versuchen:   { aux: "haben", part: "versucht" },
  
    verlieren:   { aux: "haben", part: "verloren" },
    gewinnen:    { aux: "haben", part: "gewonnen" },
    öffnen:      { aux: "haben", part: "geöffnet" },
    schließen:   { aux: "haben", part: "geschlossen" },
    tragen:      { aux: "haben", part: "getragen" },
    gefallen:    { aux: "haben", part: "gefallen" },

    "weh tun":       { aux: "haben", part: "wehgetan" },
    niesen:          { aux: "haben", part: "geniest" },
    bluten:          { aux: "haben", part: "geblutet" },
    brechen:         { aux: "haben", part: "gebrochen" },
    heilen:          { aux: "haben", part: "geheilt" },
    "sich erkälten": { aux: "haben", part: "erkältet" },
    "sich verletzen":{ aux: "haben", part: "verletzt" },
    "sich ausruhen": { aux: "haben", part: "ausgeruht" },
    "sich erholen":  { aux: "haben", part: "erholt" },
    vereinbaren:     { aux: "haben", part: "vereinbart" },
    absagen:         { aux: "haben", part: "abgesagt" },
    verschieben:     { aux: "haben", part: "verschoben" },
    messen:          { aux: "haben", part: "gemessen" },
    wiegen:          { aux: "haben", part: "gewogen" },
    rauchen:         { aux: "haben", part: "geraucht" },

    abbiegen:     { aux: "sein", part: "abgebogen" },
    überqueren:  { aux: "haben", part: "überquert" },
    halten:      { aux: "haben", part: "gehalten" },
    parken:      { aux: "haben", part: "geparkt" },
    buchen:      { aux: "haben", part: "gebucht" },
    reservieren: { aux: "haben", part: "reserviert" },
    verpassen:   { aux: "haben", part: "verpasst" },
    erreichen:   { aux: "haben", part: "erreicht" },
    holen:       { aux: "haben", part: "geholt" },
    abholen:     { aux: "haben", part: "abgeholt" },

    funktionieren:  { aux: "haben", part: "funktioniert" },
    reparieren:     { aux: "haben", part: "repariert" },

    umtauschen:     { aux: "haben", part: "umgetauscht" },
    zurückgeben:    { aux: "haben", part: "zurückgegeben" },
    liefern:        { aux: "haben", part: "geliefert" },
    zurückrufen:    { aux: "haben", part: "zurückgerufen" },
    verbinden:      { aux: "haben", part: "verbunden" },

    anziehen:     { aux: "haben", part: "angezogen" },
    ausziehen:    { aux: "haben", part: "ausgezogen" },
    anprobieren:  { aux: "haben", part: "anprobiert" },
    passen:       { aux: "haben", part: "gepasst" },
    stehen:       { aux: "haben", part: "gestanden" },

    kosten:       { aux: "haben", part: "gekostet" },
    wechseln:     { aux: "haben", part: "gewechselt" },
    schenken:     { aux: "haben", part: "geschenkt" },
    organisieren: { aux: "haben", part: "organisiert" },
    dekorieren:   { aux: "haben", part: "dekoriert" },
    singen:       { aux: "haben", part: "gesungen" },
    lachen:       { aux: "haben", part: "gelacht" },
    weinen:       { aux: "haben", part: "geweint" },
    heiraten:     { aux: "haben", part: "geheiratet" },
    bestehen:     { aux: "haben", part: "bestanden" },
    schmecken: { aux: "haben", part: "geschmeckt" },
    kochen:    { aux: "haben", part: "gekocht" },
    waschen:   { aux: "haben", part: "gewaschen" },
    spülen:    { aux: "haben", part: "gespült" },
    einnehmen: { aux: "haben", part: "eingenommen" },
    studieren:      { aux: "haben", part: "studiert" },
    fragen:         { aux: "haben", part: "gefragt" },
    antworten:      { aux: "haben", part: "geantwortet" },
    wiederholen:    { aux: "haben", part: "wiederholt" },
    übersetzen:     { aux: "haben", part: "übersetzt" },
    buchstabieren:  { aux: "haben", part: "buchstabiert" },
    "sich erinnern an": { aux: "haben", part: "erinnert" },
    hören:             { aux: "haben", part: "gehört" },
    brauchen:          { aux: "haben", part: "gebraucht" },
    verdienen:         { aux: "haben", part: "verdient" },
    zeigen:            { aux: "haben", part: "gezeigt" },
    enden:             { aux: "haben", part: "geendet" },
    regnen:     { aux: "haben", part: "geregnet" },
    schneien:   { aux: "haben", part: "geschneit" },
    scheinen:   { aux: "haben", part: "geschienen" },
    mieten:     { aux: "haben", part: "gemietet" },
    vermieten:  { aux: "haben", part: "vermietet" },
    umziehen:   { aux: "sein", part: "umgezogen" },
    saubermachen: { aux: "haben", part: "saubergemacht" },
    abfliegen:    { aux: "sein", part: "abgeflogen" },
    husten:       { aux: "haben", part: "gehustet" },
    beginnen: { aux: "haben", part: "begonnen" },
    "sich freuen auf":  { aux: "haben", part: "gefreut" },
    "sich freuen über": { aux: "haben", part: "gefreut" },
    "sich bedanken":    { aux: "haben", part: "bedankt" }
};



