/* MaxChess native i18n runtime.
   Inspired by Lichess's translation-key workflow; this is an independent
   JavaScript implementation for static GitHub Pages (no Google Translate). */
(() => {
  "use strict";
  if (window.MaxChessI18n) return;

  const LANGUAGES = [
    {
        "code": "en",
        "name": "English"
    },
    {
        "code": "es-MX",
        "name": "Español (México)"
    },
    {
        "code": "es",
        "name": "Español"
    },
    {
        "code": "fr",
        "name": "Français"
    },
    {
        "code": "de",
        "name": "Deutsch"
    },
    {
        "code": "it",
        "name": "Italiano"
    },
    {
        "code": "pt-BR",
        "name": "Português (Brasil)"
    },
    {
        "code": "pt",
        "name": "Português"
    },
    {
        "code": "nl",
        "name": "Nederlands"
    },
    {
        "code": "ru",
        "name": "Русский"
    },
    {
        "code": "uk",
        "name": "Українська"
    },
    {
        "code": "pl",
        "name": "Polski"
    },
    {
        "code": "tr",
        "name": "Türkçe"
    },
    {
        "code": "ar",
        "name": "العربية"
    },
    {
        "code": "he",
        "name": "עברית"
    },
    {
        "code": "hi",
        "name": "हिन्दी"
    },
    {
        "code": "bn",
        "name": "বাংলা"
    },
    {
        "code": "ja",
        "name": "日本語"
    },
    {
        "code": "ko",
        "name": "한국어"
    },
    {
        "code": "zh-CN",
        "name": "简体中文"
    },
    {
        "code": "zh-TW",
        "name": "繁體中文"
    },
    {
        "code": "vi",
        "name": "Tiếng Việt"
    },
    {
        "code": "th",
        "name": "ไทย"
    },
    {
        "code": "id",
        "name": "Bahasa Indonesia"
    },
    {
        "code": "ms",
        "name": "Bahasa Melayu"
    },
    {
        "code": "sv",
        "name": "Svenska"
    },
    {
        "code": "no",
        "name": "Norsk"
    },
    {
        "code": "da",
        "name": "Dansk"
    },
    {
        "code": "fi",
        "name": "Suomi"
    },
    {
        "code": "el",
        "name": "Ελληνικά"
    },
    {
        "code": "cs",
        "name": "Čeština"
    },
    {
        "code": "hu",
        "name": "Magyar"
    },
    {
        "code": "ro",
        "name": "Română"
    },
    {
        "code": "sw",
        "name": "Kiswahili"
    }
];

  // Exact phrase translations only: chess notation, moves, usernames, numbers,
  // game positions and unknown/dynamic text are left untouched.
  const MESSAGES = {
    "es-MX": {
      "MaxChess language":"Idioma de MaxChess","HOME":"INICIO","Home":"Inicio",
      "PLAY":"JUGAR","Play":"Jugar","LEARN":"APRENDER","Learn":"Aprender",
      "WATCH":"VER","Watch":"Ver","COMMUNITY":"COMUNIDAD","Community":"Comunidad",
      "MORE":"MÁS","More":"Más","Sign in":"Iniciar sesión","Log in":"Iniciar sesión",
      "Sign up":"Registrarse","Create account":"Crear cuenta","Register":"Registrarse",
      "Play now":"Jugar ahora","Play computer":"Jugar contra la computadora",
      "Play a friend":"Jugar con un amigo","Puzzles":"Problemas","Puzzle":"Problema",
      "Lessons":"Lecciones","Openings":"Aperturas","Analysis":"Análisis",
      "Training":"Entrenamiento","Tournaments":"Torneos","Tournament":"Torneo",
      "Leaderboard":"Clasificación","Players":"Jugadores","Profile":"Perfil",
      "Settings":"Configuración","Support MaxChess":"Apoyar a MaxChess",
      "News":"Noticias","About":"Acerca de","Help":"Ayuda","Back":"Volver",
      "Back to MaxChess":"Volver a MaxChess","Refresh":"Actualizar",
      "Refresh count":"Actualizar contador","Loading…":"Cargando…",
      "Loading player count…":"Cargando el número de jugadores…",
      "Updating…":"Actualizando…","Player count updated.":"Contador de jugadores actualizado.",
      "Player count is temporarily unavailable. Please try again.":"El contador de jugadores no está disponible temporalmente. Inténtalo de nuevo.",
      "Players registered on MaxChess":"Jugadores registrados en MaxChess",
      "This counts registered accounts, not people currently online. Updates automatically every 60 seconds.":"Esto cuenta las cuentas registradas, no las personas conectadas. Se actualiza automáticamente cada 60 segundos.",
      "Privacy Policy":"Política de privacidad","Terms of Service":"Términos del servicio",
      "That page moved off the board.":"Esa página salió del tablero.",
      "The link may be old or typed incorrectly. MaxChess is still here — head back to the home page and choose a section from the menu.":"Es posible que el enlace sea antiguo o esté mal escrito. MaxChess sigue aquí: vuelve al inicio y elige una sección del menú.",
      "Find the queen!":"¡Encuentra a la reina!","Play again":"Jugar de nuevo",
      "Tap a square to find the hidden queen.":"Toca una casilla para encontrar a la reina escondida.",
      "Not that square — try another!":"¡No es esa casilla! Prueba otra.",
      "Back to MaxChess":"Volver a MaxChess","Daily puzzle":"Problema diario",
      "Daily Puzzle":"Problema diario","Play a game":"Jugar una partida",
      "Start playing":"Comenzar a jugar","Computer":"Computadora","Friend":"Amigo",
      "Create":"Crear","Cancel":"Cancelar","Save":"Guardar","Close":"Cerrar",
      "Search":"Buscar","Submit":"Enviar","Continue":"Continuar","Next":"Siguiente",
      "Previous":"Anterior","Online":"En línea","Offline":"Desconectado",
      "Choose a language":"Elige un idioma","Language":"Idioma"
    },
    "fr": {
      "MaxChess language":"Langue de MaxChess","HOME":"ACCUEIL","Home":"Accueil",
      "PLAY":"JOUER","Play":"Jouer","LEARN":"APPRENDRE","Learn":"Apprendre",
      "WATCH":"REGARDER","Watch":"Regarder","COMMUNITY":"COMMUNAUTÉ","Community":"Communauté",
      "MORE":"PLUS","More":"Plus","Sign in":"Se connecter","Log in":"Se connecter",
      "Sign up":"S’inscrire","Create account":"Créer un compte","Register":"S’inscrire",
      "Play now":"Jouer maintenant","Play computer":"Jouer contre l’ordinateur",
      "Play a friend":"Jouer avec un ami","Puzzles":"Problèmes","Puzzle":"Problème",
      "Lessons":"Leçons","Openings":"Ouvertures","Analysis":"Analyse",
      "Training":"Entraînement","Tournaments":"Tournois","Tournament":"Tournoi",
      "Leaderboard":"Classement","Players":"Joueurs","Profile":"Profil",
      "Settings":"Paramètres","Support MaxChess":"Soutenir MaxChess",
      "News":"Actualités","About":"À propos","Help":"Aide","Back":"Retour",
      "Back to MaxChess":"Retour à MaxChess","Refresh":"Actualiser",
      "Refresh count":"Actualiser le compteur","Loading…":"Chargement…",
      "Loading player count…":"Chargement du nombre de joueurs…",
      "Updating…":"Mise à jour…","Player count updated.":"Nombre de joueurs mis à jour.",
      "Player count is temporarily unavailable. Please try again.":"Le nombre de joueurs est temporairement indisponible. Réessayez.",
      "Players registered on MaxChess":"Joueurs inscrits sur MaxChess",
      "This counts registered accounts, not people currently online. Updates automatically every 60 seconds.":"Ce nombre correspond aux comptes inscrits, et non aux personnes actuellement en ligne. Mise à jour automatique toutes les 60 secondes.",
      "Privacy Policy":"Politique de confidentialité","Terms of Service":"Conditions d’utilisation",
      "That page moved off the board.":"Cette page a quitté l’échiquier.",
      "The link may be old or typed incorrectly. MaxChess is still here — head back to the home page and choose a section from the menu.":"Le lien est peut-être ancien ou mal saisi. MaxChess est toujours là : retournez à l’accueil et choisissez une rubrique dans le menu.",
      "Find the queen!":"Trouvez la dame !","Play again":"Rejouer",
      "Tap a square to find the hidden queen.":"Touchez une case pour trouver la dame cachée.",
      "Not that square — try another!":"Ce n’est pas cette case. Essayez encore.",
      "Daily puzzle":"Problème du jour","Daily Puzzle":"Problème du jour",
      "Play a game":"Jouer une partie","Start playing":"Commencer à jouer",
      "Computer":"Ordinateur","Friend":"Ami","Create":"Créer","Cancel":"Annuler",
      "Save":"Enregistrer","Close":"Fermer","Search":"Rechercher","Submit":"Envoyer",
      "Continue":"Continuer","Next":"Suivant","Previous":"Précédent",
      "Online":"En ligne","Offline":"Hors ligne","Choose a language":"Choisir une langue",
      "Language":"Langue"
    }
  };
  // Additional language packs: navigation vocabulary first; remaining page
  // copy is translated progressively and safely falls back to English.
  const CORE_KEYS = ["Home","Play","Learn","Watch","Community","More","Sign in","Sign up","Create account","Puzzles","Lessons","Analysis","Training","Tournaments","Leaderboard","Players","Profile","Settings","Help","Back","Save","Cancel","Search","Continue","Next","Previous","Online","Offline","Language"];
  const CORE_TRANSLATIONS = {"de":["Startseite","Spielen","Lernen","Ansehen","Community","Mehr","Anmelden","Registrieren","Konto erstellen","Aufgaben","Lektionen","Analyse","Training","Turniere","Rangliste","Spieler","Profil","Einstellungen","Hilfe","Zurück","Speichern","Abbrechen","Suchen","Weiter","Weiter","Zurück","Online","Offline","Sprache"],"it":["Home","Gioca","Impara","Guarda","Comunità","Altro","Accedi","Registrati","Crea account","Problemi","Lezioni","Analisi","Allenamento","Tornei","Classifica","Giocatori","Profilo","Impostazioni","Aiuto","Indietro","Salva","Annulla","Cerca","Continua","Avanti","Precedente","Online","Offline","Lingua"],"pt-BR":["Início","Jogar","Aprender","Assistir","Comunidade","Mais","Entrar","Cadastrar-se","Criar conta","Problemas","Lições","Análise","Treinamento","Torneios","Classificação","Jogadores","Perfil","Configurações","Ajuda","Voltar","Salvar","Cancelar","Pesquisar","Continuar","Próximo","Anterior","Online","Offline","Idioma"],"pt":["Início","Jogar","Aprender","Ver","Comunidade","Mais","Iniciar sessão","Registar-se","Criar conta","Problemas","Lições","Análise","Treino","Torneios","Classificação","Jogadores","Perfil","Definições","Ajuda","Voltar","Guardar","Cancelar","Pesquisar","Continuar","Seguinte","Anterior","Online","Offline","Idioma"],"nl":["Home","Spelen","Leren","Kijken","Community","Meer","Inloggen","Aanmelden","Account maken","Puzzels","Lessen","Analyse","Training","Toernooien","Ranglijst","Spelers","Profiel","Instellingen","Help","Terug","Opslaan","Annuleren","Zoeken","Doorgaan","Volgende","Vorige","Online","Offline","Taal"],"ru":["Главная","Играть","Учиться","Смотреть","Сообщество","Ещё","Войти","Регистрация","Создать аккаунт","Задачи","Уроки","Анализ","Тренировка","Турниры","Таблица лидеров","Игроки","Профиль","Настройки","Помощь","Назад","Сохранить","Отмена","Поиск","Продолжить","Далее","Назад","В сети","Не в сети","Язык"],"uk":["Головна","Грати","Навчатися","Дивитися","Спільнота","Ще","Увійти","Зареєструватися","Створити акаунт","Задачі","Уроки","Аналіз","Тренування","Турніри","Таблиця лідерів","Гравці","Профіль","Налаштування","Допомога","Назад","Зберегти","Скасувати","Пошук","Продовжити","Далі","Назад","У мережі","Не в мережі","Мова"],"pl":["Strona główna","Graj","Ucz się","Oglądaj","Społeczność","Więcej","Zaloguj się","Zarejestruj się","Utwórz konto","Zadania","Lekcje","Analiza","Trening","Turnieje","Ranking","Gracze","Profil","Ustawienia","Pomoc","Wstecz","Zapisz","Anuluj","Szukaj","Kontynuuj","Dalej","Poprzedni","Online","Offline","Język"],"tr":["Ana Sayfa","Oyna","Öğren","İzle","Topluluk","Daha fazla","Giriş yap","Kaydol","Hesap oluştur","Bulmacalar","Dersler","Analiz","Antrenman","Turnuvalar","Liderlik tablosu","Oyuncular","Profil","Ayarlar","Yardım","Geri","Kaydet","İptal","Ara","Devam et","Sonraki","Önceki","Çevrimiçi","Çevrimdışı","Dil"],"ar":["الرئيسية","العب","تعلّم","شاهد","المجتمع","المزيد","تسجيل الدخول","إنشاء حساب","إنشاء حساب جديد","ألغاز","دروس","تحليل","تدريب","بطولات","لوحة المتصدرين","اللاعبون","الملف الشخصي","الإعدادات","مساعدة","رجوع","حفظ","إلغاء","بحث","متابعة","التالي","السابق","متصل","غير متصل","اللغة"],"hi":["होम","खेलें","सीखें","देखें","समुदाय","और","साइन इन","साइन अप","खाता बनाएँ","पहेलियाँ","पाठ","विश्लेषण","प्रशिक्षण","टूर्नामेंट","लीडरबोर्ड","खिलाड़ी","प्रोफ़ाइल","सेटिंग्स","मदद","वापस","सहेजें","रद्द करें","खोजें","जारी रखें","अगला","पिछला","ऑनलाइन","ऑफ़लाइन","भाषा"],"ja":["ホーム","プレイ","学ぶ","観戦","コミュニティ","もっと見る","ログイン","登録","アカウント作成","パズル","レッスン","分析","トレーニング","トーナメント","ランキング","プレイヤー","プロフィール","設定","ヘルプ","戻る","保存","キャンセル","検索","続ける","次へ","前へ","オンライン","オフライン","言語"],"ko":["홈","플레이","배우기","관전","커뮤니티","더 보기","로그인","가입","계정 만들기","퍼즐","레슨","분석","훈련","토너먼트","순위표","플레이어","프로필","설정","도움말","뒤로","저장","취소","검색","계속","다음","이전","온라인","오프라인","언어"],"zh-CN":["首页","对弈","学习","观战","社区","更多","登录","注册","创建账户","谜题","课程","分析","训练","锦标赛","排行榜","棋手","个人资料","设置","帮助","返回","保存","取消","搜索","继续","下一步","上一步","在线","离线","语言"],"zh-TW":["首頁","對弈","學習","觀戰","社群","更多","登入","註冊","建立帳戶","題目","課程","分析","訓練","錦標賽","排行榜","棋手","個人資料","設定","幫助","返回","儲存","取消","搜尋","繼續","下一步","上一步","線上","離線","語言"],"vi":["Trang chủ","Chơi","Học","Xem","Cộng đồng","Thêm","Đăng nhập","Đăng ký","Tạo tài khoản","Câu đố","Bài học","Phân tích","Luyện tập","Giải đấu","Bảng xếp hạng","Người chơi","Hồ sơ","Cài đặt","Trợ giúp","Quay lại","Lưu","Hủy","Tìm kiếm","Tiếp tục","Tiếp theo","Trước đó","Trực tuyến","Ngoại tuyến","Ngôn ngữ"],"id":["Beranda","Main","Belajar","Tonton","Komunitas","Lainnya","Masuk","Daftar","Buat akun","Teka-teki","Pelajaran","Analisis","Latihan","Turnamen","Papan peringkat","Pemain","Profil","Pengaturan","Bantuan","Kembali","Simpan","Batal","Cari","Lanjutkan","Berikutnya","Sebelumnya","Online","Offline","Bahasa"],"sv":["Hem","Spela","Lär dig","Titta","Gemenskap","Mer","Logga in","Registrera dig","Skapa konto","Pussel","Lektioner","Analys","Träning","Turneringar","Topplista","Spelare","Profil","Inställningar","Hjälp","Tillbaka","Spara","Avbryt","Sök","Fortsätt","Nästa","Föregående","Online","Offline","Språk"],"cs":["Domů","Hrát","Učit se","Sledovat","Komunita","Více","Přihlásit se","Registrovat se","Vytvořit účet","Úlohy","Lekce","Analýza","Trénink","Turnaje","Žebříček","Hráči","Profil","Nastavení","Nápověda","Zpět","Uložit","Zrušit","Hledat","Pokračovat","Další","Předchozí","Online","Offline","Jazyk"],"ro":["Acasă","Joacă","Învață","Urmărește","Comunitate","Mai mult","Autentificare","Înregistrare","Creează cont","Probleme","Lecții","Analiză","Antrenament","Turnee","Clasament","Jucători","Profil","Setări","Ajutor","Înapoi","Salvează","Anulează","Caută","Continuă","Următorul","Anterior","Online","Offline","Limbă"]};
  for (const [code, values] of Object.entries(CORE_TRANSLATIONS)) {
    MESSAGES[code] = Object.fromEntries(CORE_KEYS.map((key, index) => [key, values[index]]));
    MESSAGES[code]["MaxChess language"] = values[values.length - 1];
  }
  MESSAGES["es"] = { ...MESSAGES["es-MX"] };

  // Complete the baseline navigation pack for every remaining selectable locale.
  // All language choices now have translated navigation labels rather than English-only fallbacks.
  const EXTRA_CORE_TRANSLATIONS = {
    "he":["דף הבית","שחק","למד","צפה","קהילה","עוד","התחברות","הרשמה","יצירת חשבון","חידות","שיעורים","ניתוח","אימון","טורנירים","טבלת מובילים","שחקנים","פרופיל","הגדרות","עזרה","חזרה","שמירה","ביטול","חיפוש","המשך","הבא","הקודם","מחובר","לא מחובר","שפה"],
    "bn":["হোম","খেলুন","শিখুন","দেখুন","কমিউনিটি","আরও","সাইন ইন","নিবন্ধন","অ্যাকাউন্ট তৈরি","ধাঁধা","পাঠ","বিশ্লেষণ","অনুশীলন","টুর্নামেন্ট","লিডারবোর্ড","খেলোয়াড়","প্রোফাইল","সেটিংস","সাহায্য","ফিরে যান","সংরক্ষণ","বাতিল","খুঁজুন","চালিয়ে যান","পরবর্তী","আগের","অনলাইন","অফলাইন","ভাষা"],
    "th":["หน้าแรก","เล่น","เรียนรู้","รับชม","ชุมชน","เพิ่มเติม","เข้าสู่ระบบ","สมัครสมาชิก","สร้างบัญชี","ปริศนา","บทเรียน","วิเคราะห์","ฝึกซ้อม","ทัวร์นาเมนต์","ตารางอันดับ","ผู้เล่น","โปรไฟล์","การตั้งค่า","ช่วยเหลือ","กลับ","บันทึก","ยกเลิก","ค้นหา","ดำเนินการต่อ","ถัดไป","ก่อนหน้า","ออนไลน์","ออฟไลน์","ภาษา"],
    "ms":["Laman utama","Main","Belajar","Tonton","Komuniti","Lagi","Log masuk","Daftar","Cipta akaun","Teka-teki","Pelajaran","Analisis","Latihan","Kejohanan","Papan pendahulu","Pemain","Profil","Tetapan","Bantuan","Kembali","Simpan","Batal","Cari","Teruskan","Seterusnya","Sebelumnya","Dalam talian","Luar talian","Bahasa"],
    "no":["Hjem","Spill","Lær","Se","Fellesskap","Mer","Logg inn","Registrer deg","Opprett konto","Oppgaver","Leksjoner","Analyse","Trening","Turneringer","Resultatliste","Spillere","Profil","Innstillinger","Hjelp","Tilbake","Lagre","Avbryt","Søk","Fortsett","Neste","Forrige","Pålogget","Frakoblet","Språk"],
    "da":["Hjem","Spil","Lær","Se","Fællesskab","Mere","Log ind","Tilmeld dig","Opret konto","Opgaver","Lektioner","Analyse","Træning","Turneringer","Rangliste","Spillere","Profil","Indstillinger","Hjælp","Tilbage","Gem","Annuller","Søg","Fortsæt","Næste","Forrige","Online","Offline","Sprog"],
    "fi":["Etusivu","Pelaa","Opi","Katso","Yhteisö","Lisää","Kirjaudu sisään","Rekisteröidy","Luo tili","Tehtävät","Oppitunnit","Analyysi","Harjoittelu","Turnaukset","Tulostaulukko","Pelaajat","Profiili","Asetukset","Ohje","Takaisin","Tallenna","Peruuta","Hae","Jatka","Seuraava","Edellinen","Verkossa","Poissa verkosta","Kieli"],
    "el":["Αρχική","Παίξε","Μάθε","Παρακολούθησε","Κοινότητα","Περισσότερα","Σύνδεση","Εγγραφή","Δημιουργία λογαριασμού","Γρίφοι","Μαθήματα","Ανάλυση","Προπόνηση","Τουρνουά","Κατάταξη","Παίκτες","Προφίλ","Ρυθμίσεις","Βοήθεια","Πίσω","Αποθήκευση","Ακύρωση","Αναζήτηση","Συνέχεια","Επόμενο","Προηγούμενο","Σε σύνδεση","Εκτός σύνδεσης","Γλώσσα"],
    "hu":["Kezdőlap","Játék","Tanulás","Nézés","Közösség","Tovább","Bejelentkezés","Regisztráció","Fiók létrehozása","Feladványok","Leckék","Elemzés","Edzés","Versenyek","Ranglista","Játékosok","Profil","Beállítások","Súgó","Vissza","Mentés","Mégse","Keresés","Folytatás","Következő","Előző","Online","Offline","Nyelv"],
    "sw":["Nyumbani","Cheza","Jifunze","Tazama","Jumuiya","Zaidi","Ingia","Jisajili","Fungua akaunti","Mafumbo","Masomo","Uchambuzi","Mazoezi","Mashindano","Orodha ya viwango","Wachezaji","Wasifu","Mipangilio","Msaada","Rudi","Hifadhi","Ghairi","Tafuta","Endelea","Ifuatayo","Iliyotangulia","Mtandaoni","Nje ya mtandao","Lugha"]
  };
  for (const [code, values] of Object.entries(EXTRA_CORE_TRANSLATIONS)) {
    MESSAGES[code] = Object.fromEntries(CORE_KEYS.map((key, index) => [key, values[index]]));
    MESSAGES[code]["MaxChess language"] = values[values.length - 1];
  }


  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let currentLanguage = "en";
  let observer = null;
  let busy = false;

  function getOriginal(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    return originalText.get(node);
  }

  function translateTextNode(node) {
    if (!node || !node.parentElement) return;
    const parent = node.parentElement;
    if (parent.closest("#maxchess-global-language,script,style,noscript,code,pre,textarea,input,select,option,[contenteditable='true'],[data-no-translate]")) return;
    const source = getOriginal(node);
    const trimmed = source.trim();
    if (!trimmed || trimmed.length > 180) return;
    const dictionary = MESSAGES[currentLanguage] || {};
    const translated = currentLanguage === "en" ? source : source.replace(trimmed, dictionary[trimmed] || trimmed);
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }

  function translateAttributes(root) {
    const elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("[aria-label],[title],[placeholder]"));
    const dictionary = MESSAGES[currentLanguage] || {};
    for (const el of elements) {
      if (el.closest && el.closest("#maxchess-global-language")) continue;
      for (const attr of ["aria-label", "title", "placeholder"]) {
        if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
        let originals = originalAttrs.get(el);
        if (!originals) { originals = {}; originalAttrs.set(el, originals); }
        if (!(attr in originals)) originals[attr] = el.getAttribute(attr);
        const original = originals[attr];
        const key = original.trim();
        if (key && key.length <= 180) el.setAttribute(attr, currentLanguage === "en" ? original : dictionary[key] || original);
      }
    }
  }

  function translateKeyedElements(root) {
    const elements = [];
    if (root.nodeType === 1 && root.hasAttribute("data-mc-i18n")) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("[data-mc-i18n],[data-mc-i18n-placeholder],[data-mc-i18n-title],[data-mc-i18n-aria-label]"));
    const dictionary = MESSAGES[currentLanguage] || {};
    for (const el of elements) {
      if (el.closest && el.closest("#maxchess-global-language")) continue;
      if (el.hasAttribute("data-mc-i18n") && el.children.length === 0) {
        if (!originalText.has(el)) originalText.set(el, el.firstChild && el.firstChild.nodeType === 3 ? getOriginal(el.firstChild) : el.textContent);
        const key = el.getAttribute("data-mc-i18n") || originalText.get(el).trim();
        const fallback = originalText.get(el);
        el.textContent = currentLanguage === "en" ? fallback : dictionary[key] || fallback;
      }
      for (const attr of ["placeholder", "title", "aria-label"]) {
        const key = el.getAttribute("data-mc-i18n-" + attr);
        if (key && el.hasAttribute(attr)) {
          let originals = originalAttrs.get(el);
          if (!originals) { originals = {}; originalAttrs.set(el, originals); }
          if (!("keyed-" + attr in originals)) originals["keyed-" + attr] = el.getAttribute(attr);
          el.setAttribute(attr, currentLanguage === "en" ? originals["keyed-" + attr] : dictionary[key] || originals["keyed-" + attr]);
        }
      }
    }
  }

  function translateTree(root) {
    if (!root) return;
    const doc = root.ownerDocument || document;
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    translateAttributes(root);
    translateKeyedElements(root);
  }

  function applyLanguage(code) {
    currentLanguage = LANGUAGES.some(language => language.code === code) ? code : "en";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = (currentLanguage === "ar" || currentLanguage === "he") ? "rtl" : "ltr";
    translateTree(document.body);
    const selector = document.getElementById("mc-language-select");
    if (selector && selector.value !== currentLanguage) selector.value = currentLanguage;
    const pickerLabel = document.querySelector("#maxchess-global-language .mc-language-label");
    if (pickerLabel) pickerLabel.textContent = "🌐 " + (currentLanguage === "en" ? "MaxChess language" : (MESSAGES[currentLanguage] || {})["MaxChess language"] || "MaxChess language");
    if (selector) selector.setAttribute("aria-label", currentLanguage === "es-MX" ? "Elige un idioma" : currentLanguage === "fr" ? "Choisir une langue" : "Choose a language");
    try { localStorage.setItem("maxchess_site_language", currentLanguage); } catch (_) {}
    window.dispatchEvent(new CustomEvent("maxchess:languagechange", { detail: { language: currentLanguage } }));
  }

  function addPicker() {
    if (document.getElementById("maxchess-global-language")) return;
    const bar = document.createElement("div");
    bar.id = "maxchess-global-language";
    bar.setAttribute("data-no-translate", "");
    const label = document.createElement("label");
    label.className = "mc-language-label";
    label.htmlFor = "mc-language-select";
    label.textContent = "🌐 MaxChess language";
    const select = document.createElement("select");
    select.id = "mc-language-select";
    select.setAttribute("aria-label", "Choose a language");
    for (const language of LANGUAGES) {
      const option = document.createElement("option");
      option.value = language.code;
      option.textContent = language.name;
      select.appendChild(option);
    }
    select.addEventListener("change", () => applyLanguage(select.value));
    bar.append(label, select);
    const style = document.createElement("style");
    style.textContent = "#maxchess-global-language{box-sizing:border-box;position:relative;z-index:25;display:flex;justify-content:flex-end;align-items:center;gap:9px;flex-wrap:wrap;padding:7px max(12px,env(safe-area-inset-right)) 7px max(12px,env(safe-area-inset-left));background:#091321;color:#f5f7fb;border-bottom:1px solid #53647a;font:600 13px/1.35 system-ui,-apple-system,sans-serif}#maxchess-global-language .mc-language-label{letter-spacing:.02em}#maxchess-global-language select{max-width:min(65vw,260px);min-width:145px;padding:7px 10px;border:1px solid #b58a35;border-radius:8px;background:#172536;color:#fff;font:inherit}#maxchess-global-language select:focus-visible{outline:3px solid #75bfff;outline-offset:2px}#pageLanguage,label[for=pageLanguage]{display:none!important}";
    document.head.appendChild(style);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function startObserver() {
    if (observer || !document.body) return;
    observer = new MutationObserver(records => {
      if (busy) return;
      busy = true;
      for (const record of records) {
        if (record.type === "characterData") translateTextNode(record.target);
        for (const added of record.addedNodes || []) {
          if (added.nodeType === 3) translateTextNode(added);
          else if (added.nodeType === 1 && !added.closest("#maxchess-global-language")) translateTree(added);
        }
      }
      busy = false;
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  window.MaxChessI18n = {
    languages: LANGUAGES.map(({code,name}) => ({code,name})),
    getLanguage: () => currentLanguage,
    setLanguage: applyLanguage,
    // Pages can opt into stable translation keys with data-mc-i18n.
    translate: (key, fallback) => (MESSAGES[currentLanguage] || {})[key] || fallback || key
  };

  function init() {
    addPicker();
    let saved = "en";
    try { saved = localStorage.getItem("maxchess_site_language") || "en"; } catch (_) {}
    applyLanguage(saved);
    startObserver();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();