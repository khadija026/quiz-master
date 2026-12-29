const LANGS = {
  en: {
    title: "Quiz Master",
    subtitle: "Test your knowledge and climb the ranks!",
    startBtn: "Start Game",
    settingsBtn: "Settings & Rules",
    leaderboard: "Leaderboard",
    rulesTitle: "Rules",
    languageLabel: "Language",
    back: "Back",
    profileTitle: "Your Profile",
    nameLabel: "Your name",
    namePlaceholder: "Enter your name...",
    avatarLabel: "Pick your avatar",
    continueBtn: "Continue",
    enterName: "Please enter your name first!",
    chooseCategory: "Choose a Category",
    categorySubtitle: "Pick your favorite topic!",
    scoreLbl: "Score",
    questionOf: "Question {n} of {t}",
    correct: "Correct!",
    wrong: "Wrong!",
    timeUp: "Time's up!",
    resultTitle: "Game Over!",
    finalScoreLbl: "Final Score",
    correctLbl: "Correct",
    yourRankLbl: "Your Rank",
    playAgain: "Play Again",
    changeCategory: "Change Category",
    viewLeaderboard: "View Leaderboard",
    home: "Home",
    rankCol: "#",
    playerCol: "Player",
    scoreCol: "Score",
    noScores: "No scores yet. Be the first!",
    rules: [
      "Pick a category that interests you.",
      "You have 15 seconds per question — answer fast for bonus points.",
      "Each round has 8 brand-new questions (no repeats across rounds).",
      "Faster correct answers = bigger score bonus.",
      "Check the leaderboard to see your rank against other players."
    ]
  },
  ar: {
    title: "سيّد الاختبار",
    subtitle: "اختبر معلوماتك وتسلّق المراتب!",
    startBtn: "ابدأ اللعبة",
    settingsBtn: "الإعدادات والقوانين",
    leaderboard: "لوحة المتصدرين",
    rulesTitle: "القوانين",
    languageLabel: "اللغة",
    back: "رجوع",
    profileTitle: "ملفك الشخصي",
    nameLabel: "اسمك",
    namePlaceholder: "أدخل اسمك...",
    avatarLabel: "اختر الصورة الرمزية",
    continueBtn: "متابعة",
    enterName: "المرجو إدخال اسمك أولاً!",
    chooseCategory: "اختر الفئة",
    categorySubtitle: "اختر الموضوع المفضّل لديك!",
    scoreLbl: "النقاط",
    questionOf: "السؤال {n} من {t}",
    correct: "صحيح!",
    wrong: "خطأ!",
    timeUp: "انتهى الوقت!",
    resultTitle: "انتهت اللعبة!",
    finalScoreLbl: "النتيجة النهائية",
    correctLbl: "الإجابات الصحيحة",
    yourRankLbl: "رتبتك",
    playAgain: "العب مرة أخرى",
    changeCategory: "تغيير الفئة",
    viewLeaderboard: "عرض لوحة المتصدرين",
    home: "الرئيسية",
    rankCol: "#",
    playerCol: "اللاعب",
    scoreCol: "النقاط",
    noScores: "لا توجد نتائج بعد. كن الأول!",
    rules: [
      "اختر الفئة التي تهمّك.",
      "لديك 15 ثانية لكل سؤال — أجب بسرعة لنقاط إضافية.",
      "كل جولة فيها 8 أسئلة جديدة (بلا تكرار بين الجولات).",
      "الإجابة الصحيحة بسرعة = مكافأة أكبر.",
      "تفقّد لوحة المتصدرين لترى رتبتك بين اللاعبين."
    ]
  },
  fr: {
    title: "Quiz Master",
    subtitle: "Testez vos connaissances et grimpez dans le classement !",
    startBtn: "Commencer",
    settingsBtn: "Paramètres & Règles",
    leaderboard: "Classement",
    rulesTitle: "Règles",
    languageLabel: "Langue",
    back: "Retour",
    profileTitle: "Votre Profil",
    nameLabel: "Votre nom",
    namePlaceholder: "Entrez votre nom...",
    avatarLabel: "Choisissez votre avatar",
    continueBtn: "Continuer",
    enterName: "Veuillez d'abord entrer votre nom !",
    chooseCategory: "Choisissez une catégorie",
    categorySubtitle: "Choisissez votre thème préféré !",
    scoreLbl: "Score",
    questionOf: "Question {n} sur {t}",
    correct: "Correct !",
    wrong: "Faux !",
    timeUp: "Temps écoulé !",
    resultTitle: "Partie terminée !",
    finalScoreLbl: "Score final",
    correctLbl: "Bonnes réponses",
    yourRankLbl: "Votre rang",
    playAgain: "Rejouer",
    changeCategory: "Changer de catégorie",
    viewLeaderboard: "Voir le classement",
    home: "Accueil",
    rankCol: "#",
    playerCol: "Joueur",
    scoreCol: "Score",
    noScores: "Aucun score. Soyez le premier !",
    rules: [
      "Choisissez une catégorie qui vous intéresse.",
      "Vous avez 15 secondes par question — répondez vite !",
      "Chaque manche contient 8 nouvelles questions (sans répétition).",
      "Réponse correcte plus rapide = bonus de points.",
      "Consultez le classement pour voir votre rang."
    ]
  }
};

/* ============================================================
   CATEGORIES
   ============================================================ */
const CATEGORIES = [
  { id: 'sport',     icon: '🏆', name: { en: 'Sport',     ar: 'رياضة',    fr: 'Sport' } },
  { id: 'history',   icon: '📜', name: { en: 'History',   ar: 'تاريخ',    fr: 'Histoire' } },
  { id: 'science',   icon: '🔬', name: { en: 'Science',   ar: 'علوم',     fr: 'Science' } },
  { id: 'geography', icon: '🌍', name: { en: 'Geography', ar: 'جغرافيا',  fr: 'Géographie' } },
  { id: 'general',   icon: '🎬', name: { en: 'General',   ar: 'عام',      fr: 'Général' } },
  { id: 'mixed',     icon: '🎲', name: { en: 'Mixed',     ar: 'مختلط',    fr: 'Mixte' } }
];

/* ============================================================
   QUESTIONS — 12 per category
   ============================================================ */
const QUESTIONS = {
  sport: [
    { id:'sp1', en:{q:'How many players are on a football team?', a:['9','10','11','12'], correct:'11'},
                ar:{q:'كم عدد اللاعبين في فريق كرة القدم؟', a:['9','10','11','12'], correct:'11'},
                fr:{q:'Combien de joueurs dans une équipe de football ?', a:['9','10','11','12'], correct:'11'} },
    { id:'sp2', en:{q:'Which sport is played at Wimbledon?', a:['Football','Tennis','Basketball','Golf'], correct:'Tennis'},
                ar:{q:'أي رياضة تُلعب في بطولة ويمبلدون؟', a:['كرة القدم','التنس','كرة السلة','الغولف'], correct:'التنس'},
                fr:{q:'Quel sport pratique-t-on à Wimbledon ?', a:['Football','Tennis','Basketball','Golf'], correct:'Tennis'} },
    { id:'sp3', en:{q:'How often are the Olympic Games held?', a:['Every year','Every 2 years','Every 4 years','Every 5 years'], correct:'Every 4 years'},
                ar:{q:'كل كم سنة تُقام الألعاب الأولمبية؟', a:['كل سنة','كل سنتين','كل 4 سنوات','كل 5 سنوات'], correct:'كل 4 سنوات'},
                fr:{q:'Tous les combien les Jeux Olympiques ont-ils lieu ?', a:['Chaque année','Tous les 2 ans','Tous les 4 ans','Tous les 5 ans'], correct:'Tous les 4 ans'} },
    { id:'sp4', en:{q:'In which sport do you use a shuttlecock?', a:['Tennis','Badminton','Squash','Cricket'], correct:'Badminton'},
                ar:{q:'في أي رياضة يُستخدم الريشة؟', a:['التنس','البادمينتون','الإسكواش','الكريكت'], correct:'البادمينتون'},
                fr:{q:'Dans quel sport utilise-t-on un volant ?', a:['Tennis','Badminton','Squash','Cricket'], correct:'Badminton'} },
    { id:'sp5', en:{q:'How many rings are on the Olympic flag?', a:['3','4','5','6'], correct:'5'},
                ar:{q:'كم حلقة في علم الألعاب الأولمبية؟', a:['3','4','5','6'], correct:'5'},
                fr:{q:'Combien d\'anneaux sur le drapeau olympique ?', a:['3','4','5','6'], correct:'5'} },
    { id:'sp6', en:{q:'Which country won the 2018 FIFA World Cup?', a:['Brazil','Germany','France','Spain'], correct:'France'},
                ar:{q:'أي دولة فازت بكأس العالم 2018؟', a:['البرازيل','ألمانيا','فرنسا','إسبانيا'], correct:'فرنسا'},
                fr:{q:'Quel pays a remporté la Coupe du Monde 2018 ?', a:['Brésil','Allemagne','France','Espagne'], correct:'France'} },
    { id:'sp7', en:{q:'How many players are on a basketball team?', a:['4','5','6','7'], correct:'5'},
                ar:{q:'كم عدد اللاعبين في فريق كرة السلة؟', a:['4','5','6','7'], correct:'5'},
                fr:{q:'Combien de joueurs dans une équipe de basketball ?', a:['4','5','6','7'], correct:'5'} },
    { id:'sp8', en:{q:'Usain Bolt is famous in which sport?', a:['Swimming','Sprinting','Cycling','Boxing'], correct:'Sprinting'},
                ar:{q:'يوسين بولت مشهور في أي رياضة؟', a:['السباحة','العَدو السريع','الدراجات','الملاكمة'], correct:'العَدو السريع'},
                fr:{q:'Usain Bolt est célèbre dans quel sport ?', a:['Natation','Sprint','Cyclisme','Boxe'], correct:'Sprint'} },
    { id:'sp9', en:{q:'Which sport uses a "slam dunk"?', a:['Volleyball','Basketball','Handball','Tennis'], correct:'Basketball'},
                ar:{q:'أي رياضة تستخدم "السلام دانك"؟', a:['الكرة الطائرة','كرة السلة','كرة اليد','التنس'], correct:'كرة السلة'},
                fr:{q:'Quel sport utilise le « slam dunk » ?', a:['Volleyball','Basketball','Handball','Tennis'], correct:'Basketball'} },
    { id:'sp10',en:{q:'What is the national sport of Japan?', a:['Judo','Karate','Sumo','Kendo'], correct:'Sumo'},
                ar:{q:'ما هي الرياضة الوطنية في اليابان؟', a:['الجودو','الكاراتيه','السومو','الكيندو'], correct:'السومو'},
                fr:{q:'Quel est le sport national du Japon ?', a:['Judo','Karaté','Sumo','Kendo'], correct:'Sumo'} },
    { id:'sp11',en:{q:'How long is a marathon?', a:['21 km','42.195 km','50 km','100 km'], correct:'42.195 km'},
                ar:{q:'كم يبلغ طول سباق الماراثون؟', a:['21 كم','42.195 كم','50 كم','100 كم'], correct:'42.195 كم'},
                fr:{q:'Quelle est la distance d\'un marathon ?', a:['21 km','42,195 km','50 km','100 km'], correct:'42,195 km'} },
    { id:'sp12',en:{q:'How many sets to win a men\'s Grand Slam tennis match?', a:['1','2','3','5'], correct:'3'},
                ar:{q:'كم مجموعة للفوز بمباراة تنس رجالية في الغراند سلام؟', a:['1','2','3','5'], correct:'3'},
                fr:{q:'Combien de sets pour gagner un match masculin en Grand Chelem ?', a:['1','2','3','5'], correct:'3'} }
  ],

  history: [
    { id:'hi1', en:{q:'Who was the first President of the USA?', a:['Abraham Lincoln','George Washington','Thomas Jefferson','John Adams'], correct:'George Washington'},
                ar:{q:'من كان أول رئيس للولايات المتحدة؟', a:['أبراهام لينكولن','جورج واشنطن','توماس جيفرسون','جون آدامز'], correct:'جورج واشنطن'},
                fr:{q:'Qui fut le premier président des États-Unis ?', a:['Abraham Lincoln','George Washington','Thomas Jefferson','John Adams'], correct:'George Washington'} },
    { id:'hi2', en:{q:'In which year did World War II end?', a:['1939','1943','1945','1950'], correct:'1945'},
                ar:{q:'في أي سنة انتهت الحرب العالمية الثانية؟', a:['1939','1943','1945','1950'], correct:'1945'},
                fr:{q:'En quelle année la Seconde Guerre mondiale a-t-elle pris fin ?', a:['1939','1943','1945','1950'], correct:'1945'} },
    { id:'hi3', en:{q:'Which civilization built the pyramids?', a:['Romans','Greeks','Ancient Egyptians','Persians'], correct:'Ancient Egyptians'},
                ar:{q:'أي حضارة بنت الأهرامات؟', a:['الرومان','الإغريق','المصريون القدماء','الفرس'], correct:'المصريون القدماء'},
                fr:{q:'Quelle civilisation a construit les pyramides ?', a:['Romains','Grecs','Égyptiens anciens','Perses'], correct:'Égyptiens anciens'} },
    { id:'hi4', en:{q:'Who was the first man on the moon?', a:['Buzz Aldrin','Yuri Gagarin','Neil Armstrong','Michael Collins'], correct:'Neil Armstrong'},
                ar:{q:'من كان أول إنسان على سطح القمر؟', a:['باز ألدرين','يوري غاغارين','نيل أرمسترونغ','مايكل كولينز'], correct:'نيل أرمسترونغ'},
                fr:{q:'Qui fut le premier homme sur la Lune ?', a:['Buzz Aldrin','Youri Gagarine','Neil Armstrong','Michael Collins'], correct:'Neil Armstrong'} },
    { id:'hi5', en:{q:'When did the French Revolution begin?', a:['1776','1789','1804','1815'], correct:'1789'},
                ar:{q:'متى بدأت الثورة الفرنسية؟', a:['1776','1789','1804','1815'], correct:'1789'},
                fr:{q:'Quand la Révolution française a-t-elle commencé ?', a:['1776','1789','1804','1815'], correct:'1789'} },
    { id:'hi6', en:{q:'Julius Caesar ruled which empire?', a:['Greek','Roman','Ottoman','Persian'], correct:'Roman'},
                ar:{q:'يوليوس قيصر حكم أي إمبراطورية؟', a:['اليونانية','الرومانية','العثمانية','الفارسية'], correct:'الرومانية'},
                fr:{q:'Jules César a gouverné quel empire ?', a:['Grec','Romain','Ottoman','Perse'], correct:'Romain'} },
    { id:'hi7', en:{q:'In which year did the Titanic sink?', a:['1905','1912','1918','1923'], correct:'1912'},
                ar:{q:'في أي سنة غرقت السفينة تايتانيك؟', a:['1905','1912','1918','1923'], correct:'1912'},
                fr:{q:'En quelle année le Titanic a-t-il coulé ?', a:['1905','1912','1918','1923'], correct:'1912'} },
    { id:'hi8', en:{q:'Who reached America in 1492?', a:['Marco Polo','Christopher Columbus','Magellan','Vasco da Gama'], correct:'Christopher Columbus'},
                ar:{q:'من وصل إلى أمريكا سنة 1492؟', a:['ماركو بولو','كريستوفر كولومبوس','ماجلان','فاسكو دا غاما'], correct:'كريستوفر كولومبوس'},
                fr:{q:'Qui a atteint l\'Amérique en 1492 ?', a:['Marco Polo','Christophe Colomb','Magellan','Vasco de Gama'], correct:'Christophe Colomb'} },
    { id:'hi9', en:{q:'Which wall fell in 1989?', a:['Great Wall','Berlin Wall','Hadrian\'s Wall','Wall of China'], correct:'Berlin Wall'},
                ar:{q:'أي جدار سقط سنة 1989؟', a:['سور الصين العظيم','جدار برلين','جدار هادريان','جدار الصين'], correct:'جدار برلين'},
                fr:{q:'Quel mur est tombé en 1989 ?', a:['Grande Muraille','Mur de Berlin','Mur d\'Hadrien','Mur de Chine'], correct:'Mur de Berlin'} },
    { id:'hi10',en:{q:'In which year did World War I start?', a:['1905','1914','1918','1925'], correct:'1914'},
                ar:{q:'في أي سنة بدأت الحرب العالمية الأولى؟', a:['1905','1914','1918','1925'], correct:'1914'},
                fr:{q:'En quelle année la Première Guerre mondiale a-t-elle commencé ?', a:['1905','1914','1918','1925'], correct:'1914'} },
    { id:'hi11',en:{q:'Who invented the printing press?', a:['Edison','Gutenberg','Newton','Einstein'], correct:'Gutenberg'},
                ar:{q:'من اخترع آلة الطباعة؟', a:['إديسون','غوتنبرغ','نيوتن','أينشتاين'], correct:'غوتنبرغ'},
                fr:{q:'Qui a inventé l\'imprimerie ?', a:['Edison','Gutenberg','Newton','Einstein'], correct:'Gutenberg'} },
    { id:'hi12',en:{q:'Which civilization created the Olympic Games?', a:['Ancient Egypt','Ancient Rome','Ancient Greece','Persia'], correct:'Ancient Greece'},
                ar:{q:'أي حضارة أنشأت الألعاب الأولمبية؟', a:['مصر القديمة','روما القديمة','اليونان القديمة','فارس'], correct:'اليونان القديمة'},
                fr:{q:'Quelle civilisation a créé les Jeux Olympiques ?', a:['Égypte antique','Rome antique','Grèce antique','Perse'], correct:'Grèce antique'} }
  ],

  science: [
    { id:'sc1', en:{q:'What is H₂O?', a:['Salt','Water','Oxygen','Sugar'], correct:'Water'},
                ar:{q:'ما هو H₂O؟', a:['ملح','ماء','أكسجين','سكر'], correct:'ماء'},
                fr:{q:'Qu\'est-ce que H₂O ?', a:['Sel','Eau','Oxygène','Sucre'], correct:'Eau'} },
    { id:'sc2', en:{q:'How many bones are in the human body?', a:['186','206','226','246'], correct:'206'},
                ar:{q:'كم عدد العظام في جسم الإنسان؟', a:['186','206','226','246'], correct:'206'},
                fr:{q:'Combien d\'os dans le corps humain ?', a:['186','206','226','246'], correct:'206'} },
    { id:'sc3', en:{q:'Which planet is closest to the Sun?', a:['Venus','Mercury','Earth','Mars'], correct:'Mercury'},
                ar:{q:'أي كوكب هو الأقرب إلى الشمس؟', a:['الزهرة','عطارد','الأرض','المريخ'], correct:'عطارد'},
                fr:{q:'Quelle planète est la plus proche du Soleil ?', a:['Vénus','Mercure','Terre','Mars'], correct:'Mercure'} },
    { id:'sc4', en:{q:'Which gas do plants absorb?', a:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'], correct:'Carbon dioxide'},
                ar:{q:'أي غاز تمتصّه النباتات؟', a:['الأكسجين','النيتروجين','ثاني أكسيد الكربون','الهيدروجين'], correct:'ثاني أكسيد الكربون'},
                fr:{q:'Quel gaz les plantes absorbent-elles ?', a:['Oxygène','Azote','Dioxyde de carbone','Hydrogène'], correct:'Dioxyde de carbone'} },
    { id:'sc5', en:{q:'What is the speed of light?', a:['3,000 km/s','30,000 km/s','300,000 km/s','3,000,000 km/s'], correct:'300,000 km/s'},
                ar:{q:'ما هي سرعة الضوء؟', a:['3,000 كم/ث','30,000 كم/ث','300,000 كم/ث','3,000,000 كم/ث'], correct:'300,000 كم/ث'},
                fr:{q:'Quelle est la vitesse de la lumière ?', a:['3 000 km/s','30 000 km/s','300 000 km/s','3 000 000 km/s'], correct:'300 000 km/s'} },
    { id:'sc6', en:{q:'What is the largest organ of the human body?', a:['Heart','Brain','Skin','Liver'], correct:'Skin'},
                ar:{q:'ما هو أكبر عضو في جسم الإنسان؟', a:['القلب','الدماغ','الجلد','الكبد'], correct:'الجلد'},
                fr:{q:'Quel est le plus grand organe du corps humain ?', a:['Cœur','Cerveau','Peau','Foie'], correct:'Peau'} },
    { id:'sc7', en:{q:'What is the chemical symbol for gold?', a:['Go','Gd','Au','Ag'], correct:'Au'},
                ar:{q:'ما هو الرمز الكيميائي للذهب؟', a:['Go','Gd','Au','Ag'], correct:'Au'},
                fr:{q:'Quel est le symbole chimique de l\'or ?', a:['Go','Gd','Au','Ag'], correct:'Au'} },
    { id:'sc8', en:{q:'How many chambers are in the human heart?', a:['2','3','4','5'], correct:'4'},
                ar:{q:'كم عدد حجرات القلب البشري؟', a:['2','3','4','5'], correct:'4'},
                fr:{q:'Combien de cavités a le cœur humain ?', a:['2','3','4','5'], correct:'4'} },
    { id:'sc9', en:{q:'What is the hardest natural substance?', a:['Iron','Gold','Diamond','Quartz'], correct:'Diamond'},
                ar:{q:'ما هي أصلب مادة طبيعية؟', a:['الحديد','الذهب','الألماس','الكوارتز'], correct:'الألماس'},
                fr:{q:'Quelle est la substance naturelle la plus dure ?', a:['Fer','Or','Diamant','Quartz'], correct:'Diamant'} },
    { id:'sc10',en:{q:'What is the powerhouse of the cell?', a:['Nucleus','Ribosome','Mitochondria','Vacuole'], correct:'Mitochondria'},
                ar:{q:'ما هو "مركز الطاقة" في الخلية؟', a:['النواة','الريبوسوم','الميتوكوندريا','الفجوة'], correct:'الميتوكوندريا'},
                fr:{q:'Quelle est la centrale énergétique de la cellule ?', a:['Noyau','Ribosome','Mitochondrie','Vacuole'], correct:'Mitochondrie'} },
    { id:'sc11',en:{q:'What is the boiling point of water?', a:['50°C','80°C','100°C','120°C'], correct:'100°C'},
                ar:{q:'ما هي درجة غليان الماء؟', a:['50°C','80°C','100°C','120°C'], correct:'100°C'},
                fr:{q:'Quel est le point d\'ébullition de l\'eau ?', a:['50°C','80°C','100°C','120°C'], correct:'100°C'} },
    { id:'sc12',en:{q:'What is the chemical symbol for oxygen?', a:['O','Ox','O2','Og'], correct:'O'},
                ar:{q:'ما هو الرمز الكيميائي للأكسجين؟', a:['O','Ox','O2','Og'], correct:'O'},
                fr:{q:'Quel est le symbole chimique de l\'oxygène ?', a:['O','Ox','O2','Og'], correct:'O'} }
  ],

  geography: [
    { id:'ge1', en:{q:'What is the largest ocean?', a:['Atlantic','Indian','Pacific','Arctic'], correct:'Pacific'},
                ar:{q:'ما هو أكبر محيط؟', a:['الأطلسي','الهندي','الهادئ','المتجمد الشمالي'], correct:'الهادئ'},
                fr:{q:'Quel est le plus grand océan ?', a:['Atlantique','Indien','Pacifique','Arctique'], correct:'Pacifique'} },
    { id:'ge2', en:{q:'What is the largest hot desert?', a:['Gobi','Sahara','Kalahari','Mojave'], correct:'Sahara'},
                ar:{q:'ما هي أكبر صحراء حارّة؟', a:['غوبي','الصحراء الكبرى','كالاهاري','موهافي'], correct:'الصحراء الكبرى'},
                fr:{q:'Quel est le plus grand désert chaud ?', a:['Gobi','Sahara','Kalahari','Mojave'], correct:'Sahara'} },
    { id:'ge3', en:{q:'What is the longest river in the world?', a:['Amazon','Nile','Yangtze','Mississippi'], correct:'Nile'},
                ar:{q:'ما هو أطول نهر في العالم؟', a:['الأمازون','النيل','اليانغتسي','الميسيسيبي'], correct:'النيل'},
                fr:{q:'Quel est le plus long fleuve du monde ?', a:['Amazone','Nil','Yangtsé','Mississippi'], correct:'Nil'} },
    { id:'ge4', en:{q:'What is the capital of Japan?', a:['Beijing','Seoul','Tokyo','Bangkok'], correct:'Tokyo'},
                ar:{q:'ما هي عاصمة اليابان؟', a:['بكين','سيول','طوكيو','بانكوك'], correct:'طوكيو'},
                fr:{q:'Quelle est la capitale du Japon ?', a:['Pékin','Séoul','Tokyo','Bangkok'], correct:'Tokyo'} },
    { id:'ge5', en:{q:'What is the largest country by area?', a:['Canada','China','Russia','USA'], correct:'Russia'},
                ar:{q:'ما هي أكبر دولة من حيث المساحة؟', a:['كندا','الصين','روسيا','الولايات المتحدة'], correct:'روسيا'},
                fr:{q:'Quel est le plus grand pays par superficie ?', a:['Canada','Chine','Russie','États-Unis'], correct:'Russie'} },
    { id:'ge6', en:{q:'How many continents are there?', a:['5','6','7','8'], correct:'7'},
                ar:{q:'كم عدد القارات؟', a:['5','6','7','8'], correct:'7'},
                fr:{q:'Combien y a-t-il de continents ?', a:['5','6','7','8'], correct:'7'} },
    { id:'ge7', en:{q:'What is the tallest mountain?', a:['K2','Kilimanjaro','Mount Everest','Mont Blanc'], correct:'Mount Everest'},
                ar:{q:'ما هو أعلى جبل في العالم؟', a:['K2','كليمنجارو','قمة إفرست','مون بلان'], correct:'قمة إفرست'},
                fr:{q:'Quelle est la plus haute montagne ?', a:['K2','Kilimandjaro','Mont Everest','Mont Blanc'], correct:'Mont Everest'} },
    { id:'ge8', en:{q:'What is the smallest country in the world?', a:['Monaco','Vatican City','San Marino','Liechtenstein'], correct:'Vatican City'},
                ar:{q:'ما هي أصغر دولة في العالم؟', a:['موناكو','الفاتيكان','سان مارينو','ليختنشتاين'], correct:'الفاتيكان'},
                fr:{q:'Quel est le plus petit pays du monde ?', a:['Monaco','Vatican','Saint-Marin','Liechtenstein'], correct:'Vatican'} },
    { id:'ge9', en:{q:'What is the capital of France?', a:['London','Paris','Berlin','Madrid'], correct:'Paris'},
                ar:{q:'ما هي عاصمة فرنسا؟', a:['لندن','باريس','برلين','مدريد'], correct:'باريس'},
                fr:{q:'Quelle est la capitale de la France ?', a:['Londres','Paris','Berlin','Madrid'], correct:'Paris'} },
    { id:'ge10',en:{q:'Which country is shaped like a boot?', a:['Spain','Italy','Greece','Portugal'], correct:'Italy'},
                ar:{q:'أي دولة تشبه شكل الحذاء؟', a:['إسبانيا','إيطاليا','اليونان','البرتغال'], correct:'إيطاليا'},
                fr:{q:'Quel pays a la forme d\'une botte ?', a:['Espagne','Italie','Grèce','Portugal'], correct:'Italie'} },
    { id:'ge11',en:{q:'What is the coldest continent?', a:['Europe','Asia','Antarctica','Africa'], correct:'Antarctica'},
                ar:{q:'ما هي أبرد قارة؟', a:['أوروبا','آسيا','القارة القطبية الجنوبية','أفريقيا'], correct:'القارة القطبية الجنوبية'},
                fr:{q:'Quel est le continent le plus froid ?', a:['Europe','Asie','Antarctique','Afrique'], correct:'Antarctique'} },
    { id:'ge12',en:{q:'Which country has the Great Wall?', a:['Japan','India','China','Korea'], correct:'China'},
                ar:{q:'أي دولة يوجد بها سور الصين العظيم؟', a:['اليابان','الهند','الصين','كوريا'], correct:'الصين'},
                fr:{q:'Quel pays possède la Grande Muraille ?', a:['Japon','Inde','Chine','Corée'], correct:'Chine'} }
  ],

  general: [
    { id:'gn1', en:{q:'Who directed "Titanic"?', a:['Spielberg','James Cameron','Nolan','Tarantino'], correct:'James Cameron'},
                ar:{q:'من أخرج فيلم "تايتانيك"؟', a:['سبيلبرغ','جيمس كاميرون','نولان','تارانتينو'], correct:'جيمس كاميرون'},
                fr:{q:'Qui a réalisé « Titanic » ?', a:['Spielberg','James Cameron','Nolan','Tarantino'], correct:'James Cameron'} },
    { id:'gn2', en:{q:'Who is the "King of Pop"?', a:['Elvis Presley','Michael Jackson','Prince','Freddie Mercury'], correct:'Michael Jackson'},
                ar:{q:'من هو "ملك البوب"؟', a:['إلفيس بريسلي','مايكل جاكسون','برينس','فريدي ميركوري'], correct:'مايكل جاكسون'},
                fr:{q:'Qui est le « Roi de la Pop » ?', a:['Elvis Presley','Michael Jackson','Prince','Freddie Mercury'], correct:'Michael Jackson'} },
    { id:'gn3', en:{q:'Which instrument has 88 keys?', a:['Guitar','Piano','Violin','Flute'], correct:'Piano'},
                ar:{q:'أي آلة موسيقية لها 88 مفتاحاً؟', a:['الغيتار','البيانو','الكمان','الناي'], correct:'البيانو'},
                fr:{q:'Quel instrument a 88 touches ?', a:['Guitare','Piano','Violon','Flûte'], correct:'Piano'} },
    { id:'gn4', en:{q:'Who wrote "Harry Potter"?', a:['Stephen King','J.K. Rowling','Tolkien','Agatha Christie'], correct:'J.K. Rowling'},
                ar:{q:'من كتب سلسلة "هاري بوتر"؟', a:['ستيفن كينغ','ج. ك. رولينغ','تولكين','أغاثا كريستي'], correct:'ج. ك. رولينغ'},
                fr:{q:'Qui a écrit « Harry Potter » ?', a:['Stephen King','J.K. Rowling','Tolkien','Agatha Christie'], correct:'J.K. Rowling'} },
    { id:'gn5', en:{q:'Who painted the Mona Lisa?', a:['Van Gogh','Picasso','Leonardo da Vinci','Michelangelo'], correct:'Leonardo da Vinci'},
                ar:{q:'من رسم لوحة الموناليزا؟', a:['فان غوغ','بيكاسو','ليوناردو دافنشي','مايكل أنجلو'], correct:'ليوناردو دافنشي'},
                fr:{q:'Qui a peint la Joconde ?', a:['Van Gogh','Picasso','Léonard de Vinci','Michel-Ange'], correct:'Léonard de Vinci'} },
    { id:'gn6', en:{q:'How many strings does a standard guitar have?', a:['4','5','6','7'], correct:'6'},
                ar:{q:'كم وتراً في الغيتار العادي؟', a:['4','5','6','7'], correct:'6'},
                fr:{q:'Combien de cordes a une guitare standard ?', a:['4','5','6','7'], correct:'6'} },
    { id:'gn7', en:{q:'Who is known as the "Queen of Pop"?', a:['Beyoncé','Madonna','Rihanna','Taylor Swift'], correct:'Madonna'},
                ar:{q:'من تُعرف بـ"ملكة البوب"؟', a:['بيونسي','مادونا','ريهانا','تايلور سويفت'], correct:'مادونا'},
                fr:{q:'Qui est surnommée la « Reine de la Pop » ?', a:['Beyoncé','Madonna','Rihanna','Taylor Swift'], correct:'Madonna'} },
    { id:'gn8', en:{q:'What year was the first iPhone released?', a:['2005','2007','2009','2010'], correct:'2007'},
                ar:{q:'في أي سنة صدر أول آيفون؟', a:['2005','2007','2009','2010'], correct:'2007'},
                fr:{q:'En quelle année le premier iPhone est-il sorti ?', a:['2005','2007','2009','2010'], correct:'2007'} },
    { id:'gn9', en:{q:'Which band sang "Bohemian Rhapsody"?', a:['The Beatles','Queen','Pink Floyd','Led Zeppelin'], correct:'Queen'},
                ar:{q:'أي فرقة غنّت "Bohemian Rhapsody"؟', a:['البيتلز','كوين','بينك فلويد','ليد زيبلين'], correct:'كوين'},
                fr:{q:'Quel groupe a chanté « Bohemian Rhapsody » ?', a:['Les Beatles','Queen','Pink Floyd','Led Zeppelin'], correct:'Queen'} },
    { id:'gn10',en:{q:'What is the most spoken language in the world?', a:['English','Spanish','Mandarin Chinese','Hindi'], correct:'Mandarin Chinese'},
                ar:{q:'ما هي أكثر لغة تحدثاً في العالم؟', a:['الإنجليزية','الإسبانية','الصينية الماندرين','الهندية'], correct:'الصينية الماندرين'},
                fr:{q:'Quelle est la langue la plus parlée au monde ?', a:['Anglais','Espagnol','Chinois mandarin','Hindi'], correct:'Chinois mandarin'} },
    { id:'gn11',en:{q:'Who wrote "Sherlock Holmes"?', a:['Agatha Christie','Arthur Conan Doyle','Charles Dickens','Mark Twain'], correct:'Arthur Conan Doyle'},
                ar:{q:'من كتب "شيرلوك هولمز"؟', a:['أغاثا كريستي','آرثر كونان دويل','تشارلز ديكنز','مارك توين'], correct:'آرثر كونان دويل'},
                fr:{q:'Qui a écrit « Sherlock Holmes » ?', a:['Agatha Christie','Arthur Conan Doyle','Charles Dickens','Mark Twain'], correct:'Arthur Conan Doyle'} },
    { id:'gn12',en:{q:'What does "WWW" stand for?', a:['World Web Wide','Wide World Web','World Wide Web','Web World Wide'], correct:'World Wide Web'},
                ar:{q:'ماذا يعني "WWW"؟', a:['World Web Wide','Wide World Web','World Wide Web','Web World Wide'], correct:'World Wide Web'},
                fr:{q:'Que signifie « WWW » ?', a:['World Web Wide','Wide World Web','World Wide Web','Web World Wide'], correct:'World Wide Web'} }
  ]
};

/* ============================================================
   AVATARS & SEED
   ============================================================ */
const AVATARS = ['😀','😎','🦊','🐱','🚀','🌟','🎯','🧠','🐼','🦁','👾','🤖'];

const SEED = [
  { name: 'Ace',  avatar: '😎', score: 850 },
  { name: 'Nova', avatar: '🚀', score: 720 },
  { name: 'Luna', avatar: '🌟', score: 680 },
  { name: 'Zed',  avatar: '🦊', score: 590 },
  { name: 'Kira', avatar: '🐱', score: 540 }
];

/* ============================================================
   STATE
   ============================================================ */
const state = {
  lang: 'en',
  playerName: '',
  avatar: AVATARS[0],
  category: null,
  questions: [],
  current: 0,
  score: 0,
  correctCount: 0,
  timeLeft: 15,
  timerId: null,
  answered: false
};

const TIME_PER_Q = 15;
const QUIZ_SIZE = 12;

/* ============================================================
   HELPERS
   ============================================================ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ============================================================
   CATEGORIES & QUESTION PICKING
   ============================================================ */
function getPool(category) {
  if (category === 'mixed') {
    return Object.values(QUESTIONS).flat();
  }
  return QUESTIONS[category] || [];
}

function pickQuestions(category, count) {
  const pool = getPool(category);
  const usedKey = 'qm_used_' + category;
  let used = [];
  try { used = JSON.parse(localStorage.getItem(usedKey) || '[]'); } catch(e) { used = []; }

  let available = pool.filter(q => !used.includes(q.id));

  // Reset when not enough unused (pool exhausted)
  if (available.length < count) {
    used = [];
    localStorage.setItem(usedKey, '[]');
    available = pool;
  }

  const picked = shuffle(available).slice(0, Math.min(count, available.length));
  const newUsed = [...used, ...picked.map(q => q.id)];
  localStorage.setItem(usedKey, JSON.stringify(newUsed));

  return picked.map(q => {
    const qd = q[state.lang];
    return { q: qd.q, a: shuffle(qd.a), correct: qd.correct };
  });
}

function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.dataset.cat = cat.id;
    btn.type = 'button';
    btn.innerHTML = `
      <span class="cat-icon">${cat.icon}</span>
      <span class="cat-name">${escapeHtml(cat.name[state.lang])}</span>
    `;
    btn.onclick = () => selectCategory(cat.id);
    grid.appendChild(btn);
  });
}

function goCategory() {
  renderCategories();
  showScreen('category');
}

function selectCategory(catId) {
  state.category = catId;
  startQuiz();
}

/* ============================================================
   LEADERBOARD
   ============================================================ */
function getLeaderboard() {
  const stored = localStorage.getItem('qm_leaderboard');
  if (stored) {
    try { return JSON.parse(stored); } catch(e) { /* fall through */ }
  }
  const seed = SEED.map(s => ({ ...s, date: Date.now() }));
  localStorage.setItem('qm_leaderboard', JSON.stringify(seed));
  return seed;
}

function addScoreAndGetRank(name, avatar, score) {
  const lb = getLeaderboard();
  const entry = { name, avatar, score, date: Date.now() };
  lb.push(entry);
  lb.sort((a, b) => b.score - a.score);
  const rank = lb.indexOf(entry) + 1;
  const trimmed = lb.slice(0, 50);
  localStorage.setItem('qm_leaderboard', JSON.stringify(trimmed));
  return rank;
}

function openLeaderboard() {
  renderLeaderboard();
  showScreen('leaderboard');
}

function renderLeaderboard() {
  const lb = getLeaderboard();
  const tbody = document.getElementById('lbBody');
  const empty = document.getElementById('lbEmpty');
  tbody.innerHTML = '';
  if (!lb.length) { empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  lb.slice(0, 20).forEach((entry, i) => {
    const tr = document.createElement('tr');
    if (entry.name === state.playerName) tr.classList.add('you');
    tr.innerHTML = `
      <td class="lb-rank">${i + 1}</td>
      <td class="lb-avatar">${escapeHtml(entry.avatar)}</td>
      <td>${escapeHtml(entry.name)}</td>
      <td class="lb-score">${entry.score}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* ============================================================
   LANGUAGE
   ============================================================ */
function applyLang() {
  const L = LANGS[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (L[key] !== undefined) el.textContent = L[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (L[key] !== undefined) el.placeholder = L[key];
  });

  const ul = document.getElementById('rulesList');
  ul.innerHTML = '';
  L.rules.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r;
    ul.appendChild(li);
  });

  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = state.lang;

  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });

  // re-render categories if visible
  if (document.getElementById('category').classList.contains('active')) {
    renderCategories();
  }
}

function setLang(lang) {
  state.lang = lang;
  applyLang();
  renderLeaderboard();
}

/* ============================================================
   PROFILE
   ============================================================ */
function goProfile() {
  renderAvatars();
  document.getElementById('nameInput').value = state.playerName || '';
  showScreen('profile');
}

function renderAvatars() {
  const grid = document.getElementById('avatarGrid');
  grid.innerHTML = '';
  AVATARS.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'avatar-btn' + (a === state.avatar ? ' selected' : '');
    btn.textContent = a;
    btn.type = 'button';
    btn.onclick = () => { state.avatar = a; renderAvatars(); };
    grid.appendChild(btn);
  });
}

function confirmProfile() {
  const name = document.getElementById('nameInput').value.trim();
  if (!name) { alert(LANGS[state.lang].enterName); return; }
  state.playerName = name;
  goCategory();
}

/* ============================================================
   QUIZ
   ============================================================ */
function startQuiz() {
  state.questions = pickQuestions(state.category, QUIZ_SIZE);
  state.current = 0;
  state.score = 0;
  state.correctCount = 0;
  state.answered = false;
  document.getElementById('scoreDisplay').textContent = '0';
  showScreen('quiz');
  showQuestion();
}

function showQuestion() {
  if (state.current >= state.questions.length) { endQuiz(); return; }
  state.answered = false;
  const q = state.questions[state.current];
  const L = LANGS[state.lang];

  document.getElementById('questionCounter').textContent =
    L.questionOf.replace('{n}', state.current + 1).replace('{t}', state.questions.length);
  document.getElementById('questionText').textContent = q.q;

  const answersEl = document.getElementById('answers');
  answersEl.innerHTML = '';
  q.a.forEach(ans => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = ans;
    btn.type = 'button';
    btn.onclick = () => selectAnswer(ans, btn);
    answersEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  state.timeLeft = TIME_PER_Q;
  const bar = document.getElementById('timerBar');
  const text = document.getElementById('timerText');

  bar.style.transition = 'none';
  bar.style.width = '100%';
  void bar.offsetHeight;
  bar.style.transition = `width ${TIME_PER_Q}s linear`;
  bar.style.width = '0%';

  text.textContent = TIME_PER_Q + 's';

  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    state.timeLeft--;
    text.textContent = Math.max(0, state.timeLeft) + 's';
    if (state.timeLeft <= 0) { clearInterval(state.timerId); timeUp(); }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
  const bar = document.getElementById('timerBar');
  const w = getComputedStyle(bar).width;
  bar.style.transition = 'none';
  bar.style.width = w;
}

function selectAnswer(answer, btn) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();

  const q = state.questions[state.current];
  const L = LANGS[state.lang];
  const isCorrect = answer === q.correct;

  document.querySelectorAll('.answer-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add('correct');
  });

  if (isCorrect) {
    btn.classList.add('correct');
    const bonus = Math.max(0, state.timeLeft) * 10;
    const gained = 100 + bonus;
    state.score += gained;
    state.correctCount++;
    document.getElementById('scoreDisplay').textContent = state.score;
    showFeedback('✓ ' + L.correct + '  +' + gained, true);
  } else {
    btn.classList.add('wrong');
    showFeedback('✗ ' + L.wrong, false);
  }

  setTimeout(finishQuestion, 1400);
}

function timeUp() {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.current];
  const L = LANGS[state.lang];

  document.querySelectorAll('.answer-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add('correct');
  });

  showFeedback('⏰ ' + L.timeUp, false);
  setTimeout(finishQuestion, 1400);
}

function finishQuestion() {
  state.current++;
  if (state.current >= state.questions.length) endQuiz();
  else showQuestion();
}

function endQuiz() {
  clearInterval(state.timerId);
  const rank = addScoreAndGetRank(state.playerName, state.avatar, state.score);
  document.getElementById('finalScore').textContent = state.score;
  document.getElementById('finalCorrect').textContent =
    state.correctCount + '/' + state.questions.length;
  document.getElementById('finalRank').textContent = '#' + rank;
  showScreen('result');
}

function playAgain() {
  startQuiz();  // uses same category
}

/* ============================================================
   FEEDBACK
   ============================================================ */
function showFeedback(text, correct) {
  const el = document.getElementById('feedback');
  el.textContent = text;
  el.className = 'feedback show ' + (correct ? 'correct' : 'wrong');
  setTimeout(() => { el.className = 'feedback'; }, 1200);
}

/* ============================================================
   INIT
   ============================================================ */
applyLang();