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
    },
    { "code": "af", "name": "Afrikaans" },
    { "code": "ca", "name": "Català" },
    { "code": "hr", "name": "Hrvatski" },
    { "code": "sr", "name": "Српски" },
    { "code": "sk", "name": "Slovenčina" },
    { "code": "bg", "name": "Български" },
    { "code": "fil", "name": "Filipino" },
    { "code": "fa", "name": "فارسی" },
    { "code": "ur", "name": "اردو" },
    { "code": "ta", "name": "தமிழ்" },
    { "code": "te", "name": "తెలుగు" },
    { "code": "mr", "name": "मराठी" },
    { "code": "ga", "name": "Gaeilge" },
    { "code": "cy", "name": "Cymraeg" },
    { "code": "is", "name": "Íslenska" },
    { "code": "et", "name": "Eesti" },
    { "code": "lv", "name": "Latviešu" },
    { "code": "lt", "name": "Lietuvių" },
    { "code": "sl", "name": "Slovenščina" },
    { "code": "sq", "name": "Shqip" },
    { "code": "az", "name": "Azərbaycanca" },
    { "code": "kk", "name": "Қазақша" }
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

  // Translate the existing global background controls as part of the language picker.
  const PREFERENCE_PHRASE_KEYS = ["Boardroom vibe","Paste a background image link","Paste a direct background image URL","Use image link","Choose a MaxChess background"];
  const PREFERENCE_PHRASES = {
    "es-MX":["Estilo de fondo","Pega un enlace a una imagen de fondo","Pega la URL directa de una imagen de fondo","Usar enlace de imagen","Elige un fondo de MaxChess"],
    "fr":["Style d’arrière-plan","Collez un lien vers une image d’arrière-plan","Collez l’URL directe d’une image d’arrière-plan","Utiliser le lien de l’image","Choisir un arrière-plan MaxChess"],
    "de":["Hintergrundstil","Link zu einem Hintergrundbild einfügen","Direkte URL eines Hintergrundbilds einfügen","Bildlink verwenden","MaxChess-Hintergrund auswählen"],
    "it":["Stile dello sfondo","Incolla un link a un'immagine di sfondo","Incolla l'URL diretto di un'immagine di sfondo","Usa link immagine","Scegli uno sfondo MaxChess"],
    "pt-BR":["Estilo do plano de fundo","Cole um link de imagem de fundo","Cole o URL direto de uma imagem de fundo","Usar link da imagem","Escolha um plano de fundo do MaxChess"],
    "pt":["Estilo do fundo","Cole um link de imagem de fundo","Cole o URL direto de uma imagem de fundo","Usar ligação da imagem","Escolha um fundo do MaxChess"],
    "nl":["Achtergrondstijl","Plak een link naar een achtergrondafbeelding","Plak de directe URL van een achtergrondafbeelding","Afbeeldingslink gebruiken","Kies een MaxChess-achtergrond"],
    "ru":["Стиль фона","Вставьте ссылку на фоновое изображение","Вставьте прямой URL фонового изображения","Использовать ссылку на изображение","Выбрать фон MaxChess"],
    "uk":["Стиль тла","Вставте посилання на фонове зображення","Вставте пряму URL-адресу фонового зображення","Використати посилання на зображення","Вибрати тло MaxChess"],
    "pl":["Styl tła","Wklej link do obrazu tła","Wklej bezpośredni adres URL obrazu tła","Użyj linku do obrazu","Wybierz tło MaxChess"],
    "tr":["Arka plan stili","Bir arka plan resmi bağlantısı yapıştırın","Arka plan resminin doğrudan URL'sini yapıştırın","Resim bağlantısını kullan","MaxChess arka planı seçin"],
    "ar":["نمط الخلفية","الصق رابط صورة للخلفية","الصق الرابط المباشر لصورة الخلفية","استخدام رابط الصورة","اختر خلفية MaxChess"],
    "hi":["पृष्ठभूमि शैली","पृष्ठभूमि छवि का लिंक चिपकाएँ","पृष्ठभूमि छवि का सीधा URL चिपकाएँ","छवि लिंक इस्तेमाल करें","MaxChess पृष्ठभूमि चुनें"],
    "ja":["背景スタイル","背景画像のリンクを貼り付け","背景画像の直接URLを貼り付け","画像リンクを使用","MaxChessの背景を選択"],
    "ko":["배경 스타일","배경 이미지 링크 붙여넣기","배경 이미지의 직접 URL 붙여넣기","이미지 링크 사용","MaxChess 배경 선택"],
    "zh-CN":["背景风格","粘贴背景图片链接","粘贴背景图片的直接网址","使用图片链接","选择 MaxChess 背景"],
    "zh-TW":["背景風格","貼上背景圖片連結","貼上背景圖片的直接網址","使用圖片連結","選擇 MaxChess 背景"],
    "vi":["Kiểu nền","Dán liên kết hình nền","Dán URL trực tiếp của hình nền","Dùng liên kết hình ảnh","Chọn hình nền MaxChess"],
    "id":["Gaya latar belakang","Tempel tautan gambar latar belakang","Tempel URL langsung gambar latar belakang","Gunakan tautan gambar","Pilih latar belakang MaxChess"],
    "sv":["Bakgrundsstil","Klistra in en länk till en bakgrundsbild","Klistra in den direkta webbadressen till en bakgrundsbild","Använd bildlänk","Välj MaxChess-bakgrund"],
    "cs":["Styl pozadí","Vložte odkaz na obrázek pozadí","Vložte přímou adresu URL obrázku pozadí","Použít odkaz na obrázek","Vybrat pozadí MaxChess"],
    "ro":["Stil de fundal","Lipește un link către o imagine de fundal","Lipește adresa URL directă a unei imagini de fundal","Folosește linkul imaginii","Alege un fundal MaxChess"]
  };
  for (const [code, values] of Object.entries(PREFERENCE_PHRASES)) {
    MESSAGES[code] = { ...(MESSAGES[code] || {}), ...Object.fromEntries(PREFERENCE_PHRASE_KEYS.map((key, index) => [key, values[index]])) };
  }
  // Keep the standard Spanish locale in sync with the Mexican Spanish background controls.
  MESSAGES["es"] = { ...(MESSAGES["es"] || {}), ...Object.fromEntries(PREFERENCE_PHRASE_KEYS.map((key, index) => [key, PREFERENCE_PHRASES["es-MX"][index]])) };

  // Complete the baseline navigation pack for every remaining selectable locale.
  // All language choices now have translated navigation labels rather than English-only fallbacks.
  const EXTRA_CORE_TRANSLATIONS = {
    "ga":["Baile","Imir","Foghlaim","Féach","Pobal","Tuilleadh","Logáil isteach","Cláraigh","Cruthaigh cuntas","Puzail","Ceachtanna","Anailís","Traenáil","Comórtais","Clár ceannairí","Imreoirí","Próifíl","Socruithe","Cabhair","Ar ais","Sábháil","Cealaigh","Cuardaigh","Lean ar aghaidh","Ar aghaidh","Roimhe seo","Ar líne","As líne","Teanga"],
    "cy":["Cartref","Chwarae","Dysgu","Gwylio","Cymuned","Mwy","Mewngofnodi","Cofrestru","Creu cyfrif","Posau","Gwersi","Dadansoddi","Hyfforddi","Twrnameintiau","Safle","Chwaraewyr","Proffil","Gosodiadau","Help","Nôl","Cadw","Canslo","Chwilio","Parhau","Nesaf","Blaenorol","Ar-lein","All-lein","Iaith"],
    "is":["Heim","Spila","Læra","Horfa","Samfélag","Meira","Skrá inn","Nýskrá","Búa til reikning","Þrautir","Kennslustundir","Greining","Æfingar","Mót","Stigatafla","Keppendur","Prófíll","Stillingar","Hjálp","Til baka","Vista","Hætta við","Leita","Halda áfram","Næsta","Fyrri","Á netinu","Ónettengdur","Tungumál"],
    "et":["Avaleht","Mängi","Õpi","Vaata","Kogukond","Veel","Logi sisse","Registreeru","Loo konto","Mõistatused","Õppetunnid","Analüüs","Treening","Turniirid","Edetabel","Mängijad","Profiil","Seaded","Abi","Tagasi","Salvesta","Tühista","Otsi","Jätka","Järgmine","Eelmine","Võrgus","Võrgust väljas","Keel"],
    "lv":["Sākums","Spēlēt","Mācīties","Skatīties","Kopiena","Vairāk","Pieteikties","Reģistrēties","Izveidot kontu","Uzdevumi","Nodarbības","Analīze","Treniņš","Turnīri","Rangs","Spēlētāji","Profils","Iestatījumi","Palīdzība","Atpakaļ","Saglabāt","Atcelt","Meklēt","Turpināt","Nākamais","Iepriekšējais","Tiešsaistē","Bezsaistē","Valoda"],
    "lt":["Pradžia","Žaisti","Mokytis","Žiūrėti","Bendruomenė","Daugiau","Prisijungti","Registruotis","Sukurti paskyrą","Užduotys","Pamokos","Analizė","Treniruotė","Turnyrai","Reitingai","Žaidėjai","Profilis","Nustatymai","Pagalba","Atgal","Išsaugoti","Atšaukti","Ieškoti","Tęsti","Kitas","Ankstesnis","Prisijungęs","Atsijungęs","Kalba"],
    "sl":["Domov","Igraj","Uči se","Glej","Skupnost","Več","Prijava","Registracija","Ustvari račun","Uganke","Lekcije","Analiza","Trening","Turnirji","Lestvica","Igralci","Profil","Nastavitve","Pomoč","Nazaj","Shrani","Prekliči","Išči","Nadaljuj","Naprej","Prejšnji","Na spletu","Brez povezave","Jezik"],
    "sq":["Kryefaqja","Luaj","Mëso","Shiko","Komuniteti","Më shumë","Hyr","Regjistrohu","Krijo llogari","Gjëegjëza","Mësime","Analizë","Stërvitje","Turne","Renditja","Lojtarët","Profili","Cilësimet","Ndihmë","Prapa","Ruaj","Anulo","Kërko","Vazhdo","Tjetër","I mëparshëm","Në linjë","Jashtë linje","Gjuha"],
    "az":["Ana səhifə","Oyna","Öyrən","İzlə","İcma","Daha çox","Daxil ol","Qeydiyyatdan keç","Hesab yarat","Tapmacalar","Dərslər","Təhlil","Məşq","Turnirlər","Reytinq cədvəli","Oyunçular","Profil","Parametrlər","Kömək","Geri","Yadda saxla","Ləğv et","Axtar","Davam et","Növbəti","Əvvəlki","Onlayn","Oflayn","Dil"],
    "kk":["Басты бет","Ойнау","Үйрену","Көру","Қауымдастық","Тағы","Кіру","Тіркелу","Тіркелгі ашу","Есептер","Сабақтар","Талдау","Жаттығу","Турнирлер","Көшбасшылар","Ойыншылар","Профиль","Баптаулар","Көмек","Артқа","Сақтау","Болдырмау","Іздеу","Жалғастыру","Келесі","Алдыңғы","Желіде","Желіде емес","Тіл"],
    "he":["דף הבית","שחק","למד","צפה","קהילה","עוד","התחברות","הרשמה","יצירת חשבון","חידות","שיעורים","ניתוח","אימון","טורנירים","טבלת מובילים","שחקנים","פרופיל","הגדרות","עזרה","חזרה","שמירה","ביטול","חיפוש","המשך","הבא","הקודם","מחובר","לא מחובר","שפה"],
    "bn":["হোম","খেলুন","শিখুন","দেখুন","কমিউনিটি","আরও","সাইন ইন","নিবন্ধন","অ্যাকাউন্ট তৈরি","ধাঁধা","পাঠ","বিশ্লেষণ","অনুশীলন","টুর্নামেন্ট","লিডারবোর্ড","খেলোয়াড়","প্রোফাইল","সেটিংস","সাহায্য","ফিরে যান","সংরক্ষণ","বাতিল","খুঁজুন","চালিয়ে যান","পরবর্তী","আগের","অনলাইন","অফলাইন","ভাষা"],
    "th":["หน้าแรก","เล่น","เรียนรู้","รับชม","ชุมชน","เพิ่มเติม","เข้าสู่ระบบ","สมัครสมาชิก","สร้างบัญชี","ปริศนา","บทเรียน","วิเคราะห์","ฝึกซ้อม","ทัวร์นาเมนต์","ตารางอันดับ","ผู้เล่น","โปรไฟล์","การตั้งค่า","ช่วยเหลือ","กลับ","บันทึก","ยกเลิก","ค้นหา","ดำเนินการต่อ","ถัดไป","ก่อนหน้า","ออนไลน์","ออฟไลน์","ภาษา"],
    "ms":["Laman utama","Main","Belajar","Tonton","Komuniti","Lagi","Log masuk","Daftar","Cipta akaun","Teka-teki","Pelajaran","Analisis","Latihan","Kejohanan","Papan pendahulu","Pemain","Profil","Tetapan","Bantuan","Kembali","Simpan","Batal","Cari","Teruskan","Seterusnya","Sebelumnya","Dalam talian","Luar talian","Bahasa"],
    "no":["Hjem","Spill","Lær","Se","Fellesskap","Mer","Logg inn","Registrer deg","Opprett konto","Oppgaver","Leksjoner","Analyse","Trening","Turneringer","Resultatliste","Spillere","Profil","Innstillinger","Hjelp","Tilbake","Lagre","Avbryt","Søk","Fortsett","Neste","Forrige","Pålogget","Frakoblet","Språk"],
    "da":["Hjem","Spil","Lær","Se","Fællesskab","Mere","Log ind","Tilmeld dig","Opret konto","Opgaver","Lektioner","Analyse","Træning","Turneringer","Rangliste","Spillere","Profil","Indstillinger","Hjælp","Tilbage","Gem","Annuller","Søg","Fortsæt","Næste","Forrige","Online","Offline","Sprog"],
    "fi":["Etusivu","Pelaa","Opi","Katso","Yhteisö","Lisää","Kirjaudu sisään","Rekisteröidy","Luo tili","Tehtävät","Oppitunnit","Analyysi","Harjoittelu","Turnaukset","Tulostaulukko","Pelaajat","Profiili","Asetukset","Ohje","Takaisin","Tallenna","Peruuta","Hae","Jatka","Seuraava","Edellinen","Verkossa","Poissa verkosta","Kieli"],
    "el":["Αρχική","Παίξε","Μάθε","Παρακολούθησε","Κοινότητα","Περισσότερα","Σύνδεση","Εγγραφή","Δημιουργία λογαριασμού","Γρίφοι","Μαθήματα","Ανάλυση","Προπόνηση","Τουρνουά","Κατάταξη","Παίκτες","Προφίλ","Ρυθμίσεις","Βοήθεια","Πίσω","Αποθήκευση","Ακύρωση","Αναζήτηση","Συνέχεια","Επόμενο","Προηγούμενο","Σε σύνδεση","Εκτός σύνδεσης","Γλώσσα"],
    "hu":["Kezdőlap","Játék","Tanulás","Nézés","Közösség","Tovább","Bejelentkezés","Regisztráció","Fiók létrehozása","Feladványok","Leckék","Elemzés","Edzés","Versenyek","Ranglista","Játékosok","Profil","Beállítások","Súgó","Vissza","Mentés","Mégse","Keresés","Folytatás","Következő","Előző","Online","Offline","Nyelv"],
    "sw":["Nyumbani","Cheza","Jifunze","Tazama","Jumuiya","Zaidi","Ingia","Jisajili","Fungua akaunti","Mafumbo","Masomo","Uchambuzi","Mazoezi","Mashindano","Orodha ya viwango","Wachezaji","Wasifu","Mipangilio","Msaada","Rudi","Hifadhi","Ghairi","Tafuta","Endelea","Ifuatayo","Iliyotangulia","Mtandaoni","Nje ya mtandao","Lugha"],
    "af":["Tuisblad","Speel","Leer","Kyk","Gemeenskap","Meer","Teken in","Registreer","Skep rekening","Raaisels","Lesse","Ontleding","Oefening","Toernooie","Ranglys","Spelers","Profiel","Instellings","Hulp","Terug","Stoor","Kanselleer","Soek","Gaan voort","Volgende","Vorige","Aanlyn","Vanlyn","Taal"],
    "ca":["Inici","Juga","Aprèn","Mira","Comunitat","Més","Inicia sessió","Registra't","Crea un compte","Problemes","Lliçons","Anàlisi","Entrenament","Torneigs","Classificació","Jugadors","Perfil","Configuració","Ajuda","Enrere","Desa","Cancel·la","Cerca","Continua","Següent","Anterior","En línia","Fora de línia","Idioma"],
    "hr":["Početna","Igraj","Uči","Gledaj","Zajednica","Više","Prijava","Registracija","Izradi račun","Zadaci","Lekcije","Analiza","Trening","Turniri","Poredak","Igrači","Profil","Postavke","Pomoć","Natrag","Spremi","Odustani","Pretraži","Nastavi","Sljedeće","Prethodno","Na mreži","Izvan mreže","Jezik"],
    "sr":["Почетна","Играј","Учи","Гледај","Заједница","Још","Пријава","Регистрација","Направи налог","Задаци","Лекције","Анализа","Тренинг","Турнири","Ранг-листа","Играчи","Профил","Подешавања","Помоћ","Назад","Сачувај","Откажи","Претрага","Настави","Следеће","Претходно","На мрежи","Ван мреже","Језик"],
    "sk":["Domov","Hraj","Uč sa","Sleduj","Komunita","Viac","Prihlásiť sa","Registrovať sa","Vytvoriť účet","Úlohy","Lekcie","Analýza","Tréning","Turnaje","Rebríček","Hráči","Profil","Nastavenia","Pomoc","Späť","Uložiť","Zrušiť","Hľadať","Pokračovať","Ďalej","Predchádzajúce","Online","Offline","Jazyk"],
    "bg":["Начало","Играй","Учи","Гледай","Общност","Още","Вход","Регистрация","Създай акаунт","Задачи","Уроци","Анализ","Тренировка","Турнири","Класиране","Играчи","Профил","Настройки","Помощ","Назад","Запази","Отказ","Търси","Продължи","Следващо","Предишно","На линия","Извън линия","Език"],
    "fil":["Home","Maglaro","Matuto","Manood","Komunidad","Higit pa","Mag-sign in","Mag-sign up","Gumawa ng account","Mga puzzle","Mga aralin","Pagsusuri","Pagsasanay","Mga torneo","Leaderboard","Mga manlalaro","Profile","Mga setting","Tulong","Bumalik","I-save","Kanselahin","Maghanap","Magpatuloy","Susunod","Nakaraan","Online","Offline","Wika"],
    "fa":["خانه","بازی","یادگیری","تماشا","انجمن","بیشتر","ورود","ثبت‌نام","ساخت حساب","معماها","درس‌ها","تحلیل","تمرین","مسابقات","جدول رتبه‌بندی","بازیکنان","نمایه","تنظیمات","راهنما","بازگشت","ذخیره","لغو","جستجو","ادامه","بعدی","قبلی","آنلاین","آفلاین","زبان"],
    "ur":["صفحہ اول","کھیلیں","سیکھیں","دیکھیں","کمیونٹی","مزید","لاگ ان","سائن اپ","اکاؤنٹ بنائیں","پہیلیاں","اسباق","تجزیہ","مشق","ٹورنامنٹس","درجہ بندی","کھلاڑی","پروفائل","ترتیبات","مدد","واپس","محفوظ کریں","منسوخ","تلاش","جاری رکھیں","اگلا","پچھلا","آن لائن","آف لائن","زبان"],
    "ta":["முகப்பு","விளையாடு","கற்றுக்கொள்","பார்","சமூகம்","மேலும்","உள்நுழை","பதிவு செய்","கணக்கை உருவாக்கு","புதிர்கள்","பாடங்கள்","பகுப்பாய்வு","பயிற்சி","போட்டிகள்","தரவரிசை","வீரர்கள்","சுயவிவரம்","அமைப்புகள்","உதவி","பின்செல்","சேமி","ரத்து செய்","தேடு","தொடர்க","அடுத்து","முந்தையது","இணைப்பு","இணைப்பில்லை","மொழி"],
    "te":["హోమ్","ఆడు","నేర్చుకో","చూడు","సంఘం","మరిన్ని","సైన్ ఇన్","సైన్ అప్","ఖాతా సృష్టించు","పజిల్స్","పాఠాలు","విశ్లేషణ","శిక్షణ","టోర్నమెంట్లు","ర్యాంకింగ్","ఆటగాళ్లు","ప్రొఫైల్","సెట్టింగ్‌లు","సహాయం","వెనుకకు","భద్రపరచు","రద్దు","వెతుకు","కొనసాగించు","తర్వాత","మునుపటి","ఆన్‌లైన్","ఆఫ్‌లైన్","భాష"],
    "mr":["मुख्यपृष्ठ","खेळा","शिका","पाहा","समुदाय","अधिक","साइन इन","नोंदणी","खाते तयार करा","कोडी","धडे","विश्लेषण","सराव","स्पर्धा","क्रमवारी","खेळाडू","प्रोफाइल","सेटिंग्ज","मदत","मागे","जतन करा","रद्द करा","शोधा","पुढे चला","पुढील","मागील","ऑनलाइन","ऑफलाइन","भाषा"]
  };
  for (const [code, values] of Object.entries(EXTRA_CORE_TRANSLATIONS)) {
    MESSAGES[code] = Object.fromEntries(CORE_KEYS.map((key, index) => [key, values[index]]));
    MESSAGES[code]["MaxChess language"] = values[values.length - 1];
  }


  // Shared chess/UI vocabulary. Exact page phrases take priority; this glossary
  // fills common single-word gaps in longer page copy without changing code or notation.
  const WORD_KEYS = ["play","game","clock","start","pause","reset","white","black","player","move","board","puzzle","lesson","daily","training","online","offline","account","profile","settings","help","save","cancel","close","submit","next","previous","loading","search","language","tournament","analysis","friend","computer","message","send","name","choose","select","time","minutes","seconds","rating","review","challenge","learn","watch","community","event","result","back","home"];
  const WORDS = {
    "es-MX":["jugar","partida","reloj","iniciar","pausar","reiniciar","blancas","negras","jugador","movimiento","tablero","problema","lección","diario","entrenamiento","en línea","sin conexión","cuenta","perfil","configuración","ayuda","guardar","cancelar","cerrar","enviar","siguiente","anterior","cargando","buscar","idioma","torneo","análisis","amigo","computadora","mensaje","enviar","nombre","elegir","seleccionar","tiempo","minutos","segundos","clasificación","revisión","desafío","aprender","ver","comunidad","evento","resultado","volver","inicio"],
    "es":["jugar","partida","reloj","iniciar","pausar","reiniciar","blancas","negras","jugador","movimiento","tablero","problema","lección","diario","entrenamiento","en línea","sin conexión","cuenta","perfil","configuración","ayuda","guardar","cancelar","cerrar","enviar","siguiente","anterior","cargando","buscar","idioma","torneo","análisis","amigo","ordenador","mensaje","enviar","nombre","elegir","seleccionar","tiempo","minutos","segundos","clasificación","revisión","reto","aprender","ver","comunidad","evento","resultado","volver","inicio"],
    "fr":["jouer","partie","pendule","démarrer","pause","réinitialiser","blancs","noirs","joueur","coup","échiquier","problème","leçon","quotidien","entraînement","en ligne","hors ligne","compte","profil","paramètres","aide","enregistrer","annuler","fermer","envoyer","suivant","précédent","chargement","rechercher","langue","tournoi","analyse","ami","ordinateur","message","envoyer","nom","choisir","sélectionner","temps","minutes","secondes","classement","revoir","défi","apprendre","regarder","communauté","événement","résultat","retour","accueil"],
    "de":["spielen","Partie","Uhr","Start","Pause","Zurücksetzen","Weiß","Schwarz","Spieler","Zug","Brett","Aufgabe","Lektion","täglich","Training","online","offline","Konto","Profil","Einstellungen","Hilfe","Speichern","Abbrechen","Schließen","Senden","Weiter","Zurück","Laden","Suchen","Sprache","Turnier","Analyse","Freund","Computer","Nachricht","Senden","Name","Wählen","Auswählen","Zeit","Minuten","Sekunden","Wertung","Überprüfung","Herausforderung","Lernen","Ansehen","Community","Ereignis","Ergebnis","Zurück","Startseite"],
    "it":["gioca","partita","orologio","inizia","pausa","azzera","Bianco","Nero","giocatore","mossa","scacchiera","problema","lezione","giornaliero","allenamento","online","offline","account","profilo","impostazioni","aiuto","salva","annulla","chiudi","invia","successivo","precedente","caricamento","cerca","lingua","torneo","analisi","amico","computer","messaggio","invia","nome","scegli","seleziona","tempo","minuti","secondi","punteggio","revisione","sfida","impara","guarda","comunità","evento","risultato","indietro","home"],
    "pt-BR":["jogar","partida","relógio","iniciar","pausar","reiniciar","brancas","pretas","jogador","lance","tabuleiro","problema","lição","diário","treinamento","online","offline","conta","perfil","configurações","ajuda","salvar","cancelar","fechar","enviar","próximo","anterior","carregando","pesquisar","idioma","torneio","análise","amigo","computador","mensagem","enviar","nome","escolher","selecionar","tempo","minutos","segundos","classificação","revisão","desafio","aprender","assistir","comunidade","evento","resultado","voltar","início"],
    "pt":["jogar","partida","relógio","iniciar","pausar","reiniciar","brancas","pretas","jogador","jogada","tabuleiro","problema","lição","diário","treino","online","offline","conta","perfil","definições","ajuda","guardar","cancelar","fechar","enviar","seguinte","anterior","a carregar","pesquisar","idioma","torneio","análise","amigo","computador","mensagem","enviar","nome","escolher","selecionar","tempo","minutos","segundos","classificação","revisão","desafio","aprender","ver","comunidade","evento","resultado","voltar","início"],
    "nl":["spelen","partij","klok","starten","pauzeren","resetten","wit","zwart","speler","zet","bord","puzzel","les","dagelijks","training","online","offline","account","profiel","instellingen","help","opslaan","annuleren","sluiten","verzenden","volgende","vorige","laden","zoeken","taal","toernooi","analyse","vriend","computer","bericht","verzenden","naam","kiezen","selecteren","tijd","minuten","seconden","waardering","review","uitdaging","leren","kijken","community","evenement","resultaat","terug","home"],
    "ru":["играть","партия","часы","начать","пауза","сбросить","белые","чёрные","игрок","ход","доска","задача","урок","ежедневно","тренировка","в сети","не в сети","аккаунт","профиль","настройки","помощь","сохранить","отмена","закрыть","отправить","далее","назад","загрузка","поиск","язык","турнир","анализ","друг","компьютер","сообщение","отправить","имя","выбрать","выбрать","время","минуты","секунды","рейтинг","обзор","вызов","учиться","смотреть","сообщество","событие","результат","назад","главная"],
    "uk":["грати","партія","годинник","почати","пауза","скинути","білі","чорні","гравець","хід","дошка","задача","урок","щодня","тренування","у мережі","поза мережею","акаунт","профіль","налаштування","допомога","зберегти","скасувати","закрити","надіслати","далі","назад","завантаження","пошук","мова","турнір","аналіз","друг","комп’ютер","повідомлення","надіслати","ім’я","обрати","вибрати","час","хвилини","секунди","рейтинг","огляд","виклик","навчатися","дивитися","спільнота","подія","результат","назад","головна"],
    "pl":["graj","partia","zegar","start","pauza","resetuj","białe","czarne","gracz","ruch","szachownica","zadanie","lekcja","codziennie","trening","online","offline","konto","profil","ustawienia","pomoc","zapisz","anuluj","zamknij","wyślij","następny","poprzedni","ładowanie","szukaj","język","turniej","analiza","przyjaciel","komputer","wiadomość","wyślij","nazwa","wybierz","wybierz","czas","minuty","sekundy","ranking","analiza","wyzwanie","ucz się","oglądaj","społeczność","wydarzenie","wynik","wstecz","strona główna"],
    "tr":["oyna","oyun","saat","başlat","duraklat","sıfırla","Beyaz","Siyah","oyuncu","hamle","tahta","bulmaca","ders","günlük","antrenman","çevrimiçi","çevrimdışı","hesap","profil","ayarlar","yardım","kaydet","iptal","kapat","gönder","sonraki","önceki","yükleniyor","ara","dil","turnuva","analiz","arkadaş","bilgisayar","mesaj","gönder","ad","seç","seç","zaman","dakika","saniye","puan","inceleme","meydan okuma","öğren","izle","topluluk","etkinlik","sonuç","geri","ana sayfa"],
    "ar":["العب","مباراة","ساعة","ابدأ","إيقاف مؤقت","إعادة ضبط","الأبيض","الأسود","لاعب","نقلة","رقعة","لغز","درس","يومي","تدريب","متصل","غير متصل","حساب","ملف شخصي","إعدادات","مساعدة","حفظ","إلغاء","إغلاق","إرسال","التالي","السابق","جارٍ التحميل","بحث","اللغة","بطولة","تحليل","صديق","كمبيوتر","رسالة","إرسال","الاسم","اختر","حدد","الوقت","دقائق","ثوانٍ","تصنيف","مراجعة","تحدي","تعلّم","شاهد","المجتمع","حدث","نتيجة","رجوع","الرئيسية"],
    "he":["שחק","משחק","שעון","התחל","השהה","אפס","לבן","שחור","שחקן","מהלך","לוח","חידה","שיעור","יומי","אימון","מחובר","לא מחובר","חשבון","פרופיל","הגדרות","עזרה","שמור","ביטול","סגור","שלח","הבא","הקודם","טוען","חיפוש","שפה","טורניר","ניתוח","חבר","מחשב","הודעה","שלח","שם","בחר","בחר","זמן","דקות","שניות","דירוג","סקירה","אתגר","למד","צפה","קהילה","אירוע","תוצאה","חזרה","דף הבית"],
    "hi":["खेलें","खेल","घड़ी","शुरू करें","रोकें","रीसेट करें","सफेद","काला","खिलाड़ी","चाल","बोर्ड","पहेली","पाठ","दैनिक","प्रशिक्षण","ऑनलाइन","ऑफ़लाइन","खाता","प्रोफ़ाइल","सेटिंग्स","मदद","सहेजें","रद्द करें","बंद करें","जमा करें","अगला","पिछला","लोड हो रहा है","खोजें","भाषा","टूर्नामेंट","विश्लेषण","मित्र","कंप्यूटर","संदेश","भेजें","नाम","चुनें","चुनें","समय","मिनट","सेकंड","रेटिंग","समीक्षा","चुनौती","सीखें","देखें","समुदाय","कार्यक्रम","परिणाम","वापस","होम"],
    "bn":["খেলুন","খেলা","ঘড়ি","শুরু","বিরতি","রিসেট","সাদা","কালো","খেলোয়াড়","চাল","বোর্ড","ধাঁধা","পাঠ","দৈনিক","অনুশীলন","অনলাইন","অফলাইন","অ্যাকাউন্ট","প্রোফাইল","সেটিংস","সাহায্য","সংরক্ষণ","বাতিল","বন্ধ","জমা দিন","পরবর্তী","আগের","লোড হচ্ছে","খুঁজুন","ভাষা","টুর্নামেন্ট","বিশ্লেষণ","বন্ধু","কম্পিউটার","বার্তা","পাঠান","নাম","বেছে নিন","নির্বাচন করুন","সময়","মিনিট","সেকেন্ড","রেটিং","পর্যালোচনা","চ্যালেঞ্জ","শিখুন","দেখুন","কমিউনিটি","ইভেন্ট","ফলাফল","ফিরে যান","হোম"],
    "ja":["プレイ","対局","時計","開始","一時停止","リセット","白","黒","プレイヤー","手","盤","パズル","レッスン","毎日","トレーニング","オンライン","オフライン","アカウント","プロフィール","設定","ヘルプ","保存","キャンセル","閉じる","送信","次へ","前へ","読み込み中","検索","言語","トーナメント","分析","友達","コンピューター","メッセージ","送信","名前","選ぶ","選択","時間","分","秒","レーティング","レビュー","チャレンジ","学ぶ","観戦","コミュニティ","イベント","結果","戻る","ホーム"],
    "ko":["플레이","대국","시계","시작","일시정지","초기화","백","흑","플레이어","수","보드","퍼즐","레슨","매일","훈련","온라인","오프라인","계정","프로필","설정","도움말","저장","취소","닫기","제출","다음","이전","불러오는 중","검색","언어","토너먼트","분석","친구","컴퓨터","메시지","보내기","이름","고르기","선택","시간","분","초","레이팅","복기","도전","배우기","관전","커뮤니티","이벤트","결과","뒤로","홈"],
    "zh-CN":["对弈","棋局","棋钟","开始","暂停","重置","白方","黑方","棋手","走棋","棋盘","谜题","课程","每日","训练","在线","离线","账户","个人资料","设置","帮助","保存","取消","关闭","提交","下一步","上一步","加载中","搜索","语言","锦标赛","分析","朋友","电脑","消息","发送","名称","选择","选择","时间","分钟","秒","等级分","复盘","挑战","学习","观战","社区","赛事","结果","返回","首页"],
    "zh-TW":["對弈","棋局","棋鐘","開始","暫停","重設","白方","黑方","棋手","走棋","棋盤","題目","課程","每日","訓練","線上","離線","帳戶","個人資料","設定","幫助","儲存","取消","關閉","提交","下一步","上一步","載入中","搜尋","語言","錦標賽","分析","朋友","電腦","訊息","傳送","名稱","選擇","選取","時間","分鐘","秒","等級分","覆盤","挑戰","學習","觀戰","社群","賽事","結果","返回","首頁"],
    "vi":["chơi","ván đấu","đồng hồ","bắt đầu","tạm dừng","đặt lại","Trắng","Đen","người chơi","nước đi","bàn cờ","câu đố","bài học","hằng ngày","luyện tập","trực tuyến","ngoại tuyến","tài khoản","hồ sơ","cài đặt","trợ giúp","lưu","hủy","đóng","gửi","tiếp theo","trước đó","đang tải","tìm kiếm","ngôn ngữ","giải đấu","phân tích","bạn bè","máy tính","tin nhắn","gửi","tên","chọn","lựa chọn","thời gian","phút","giây","xếp hạng","đánh giá","thử thách","học","xem","cộng đồng","sự kiện","kết quả","quay lại","trang chủ"],
    "th":["เล่น","เกม","นาฬิกา","เริ่ม","หยุดชั่วคราว","รีเซ็ต","ฝ่ายขาว","ฝ่ายดำ","ผู้เล่น","ตาเดิน","กระดาน","ปริศนา","บทเรียน","รายวัน","ฝึกซ้อม","ออนไลน์","ออฟไลน์","บัญชี","โปรไฟล์","การตั้งค่า","ช่วยเหลือ","บันทึก","ยกเลิก","ปิด","ส่ง","ถัดไป","ก่อนหน้า","กำลังโหลด","ค้นหา","ภาษา","ทัวร์นาเมนต์","วิเคราะห์","เพื่อน","คอมพิวเตอร์","ข้อความ","ส่ง","ชื่อ","เลือก","เลือก","เวลา","นาที","วินาที","อันดับ","ทบทวน","ความท้าทาย","เรียนรู้","รับชม","ชุมชน","กิจกรรม","ผลลัพธ์","กลับ","หน้าแรก"],
    "id":["main","permainan","jam","mulai","jeda","atur ulang","Putih","Hitam","pemain","langkah","papan","teka-teki","pelajaran","harian","latihan","online","offline","akun","profil","pengaturan","bantuan","simpan","batal","tutup","kirim","berikutnya","sebelumnya","memuat","cari","bahasa","turnamen","analisis","teman","komputer","pesan","kirim","nama","pilih","pilih","waktu","menit","detik","peringkat","tinjauan","tantangan","belajar","tonton","komunitas","acara","hasil","kembali","beranda"],
    "ms":["main","permainan","jam","mula","jeda","tetapkan semula","Putih","Hitam","pemain","langkah","papan","teka-teki","pelajaran","harian","latihan","dalam talian","luar talian","akaun","profil","tetapan","bantuan","simpan","batal","tutup","hantar","seterusnya","sebelumnya","memuatkan","cari","bahasa","kejohanan","analisis","rakan","komputer","mesej","hantar","nama","pilih","pilih","masa","minit","saat","penarafan","semakan","cabaran","belajar","tonton","komuniti","acara","hasil","kembali","laman utama"],
    "sv":["spela","parti","klocka","starta","pausa","återställ","vit","svart","spelare","drag","bräde","pussel","lektion","daglig","träning","online","offline","konto","profil","inställningar","hjälp","spara","avbryt","stäng","skicka","nästa","föregående","läser in","sök","språk","turnering","analys","vän","dator","meddelande","skicka","namn","välj","välj","tid","minuter","sekunder","ranking","granskning","utmaning","lär","titta","gemenskap","evenemang","resultat","tillbaka","hem"],
    "no":["spill","parti","klokke","start","pause","tilbakestill","hvit","svart","spiller","trekk","brett","oppgave","leksjon","daglig","trening","pålogget","frakoblet","konto","profil","innstillinger","hjelp","lagre","avbryt","lukk","send","neste","forrige","laster","søk","språk","turnering","analyse","venn","datamaskin","melding","send","navn","velg","velg","tid","minutter","sekunder","rating","gjennomgang","utfordring","lær","se","fellesskap","arrangement","resultat","tilbake","hjem"],
    "da":["spil","parti","ur","start","pause","nulstil","hvid","sort","spiller","træk","bræt","opgave","lektion","daglig","træning","online","offline","konto","profil","indstillinger","hjælp","gem","annuller","luk","send","næste","forrige","indlæser","søg","sprog","turnering","analyse","ven","computer","besked","send","navn","vælg","vælg","tid","minutter","sekunder","rating","gennemgang","udfordring","lær","se","fællesskab","begivenhed","resultat","tilbage","hjem"],
    "fi":["pelaa","peli","kello","aloita","tauko","nollaa","valkea","musta","pelaaja","siirto","lauta","tehtävä","oppitunti","päivittäinen","harjoittelu","verkossa","offline","tili","profiili","asetukset","ohje","tallenna","peruuta","sulje","lähetä","seuraava","edellinen","ladataan","haku","kieli","turnaus","analyysi","ystävä","tietokone","viesti","lähetä","nimi","valitse","valitse","aika","minuutit","sekunnit","luokitus","arvio","haaste","opi","katso","yhteisö","tapahtuma","tulos","takaisin","etusivu"],
    "el":["παίξε","παρτίδα","ρολόι","έναρξη","παύση","επαναφορά","λευκά","μαύρα","παίκτης","κίνηση","σκακιέρα","γρίφος","μάθημα","καθημερινά","προπόνηση","σε σύνδεση","εκτός σύνδεσης","λογαριασμός","προφίλ","ρυθμίσεις","βοήθεια","αποθήκευση","ακύρωση","κλείσιμο","υποβολή","επόμενο","προηγούμενο","φόρτωση","αναζήτηση","γλώσσα","τουρνουά","ανάλυση","φίλος","υπολογιστής","μήνυμα","αποστολή","όνομα","διάλεξε","επίλεξε","χρόνος","λεπτά","δευτερόλεπτα","κατάταξη","ανασκόπηση","πρόκληση","μάθε","παρακολούθησε","κοινότητα","εκδήλωση","αποτέλεσμα","πίσω","αρχική"],
    "cs":["hraj","partie","hodiny","spustit","pozastavit","resetovat","bílý","černý","hráč","tah","šachovnice","úloha","lekce","denní","trénink","online","offline","účet","profil","nastavení","nápověda","uložit","zrušit","zavřít","odeslat","další","předchozí","načítání","hledat","jazyk","turnaj","analýza","přítel","počítač","zpráva","odeslat","jméno","vybrat","zvolit","čas","minuty","sekundy","hodnocení","revize","výzva","učit se","sledovat","komunita","událost","výsledek","zpět","domů"],
    "hu":["játssz","játszma","óra","indítás","szünet","visszaállítás","világos","sötét","játékos","lépés","tábla","feladvány","lecke","napi","edzés","online","offline","fiók","profil","beállítások","súgó","mentés","mégse","bezárás","beküldés","következő","előző","betöltés","keresés","nyelv","verseny","elemzés","barát","számítógép","üzenet","küldés","név","válassz","kiválasztás","idő","perc","másodperc","értékelés","áttekintés","kihívás","tanulás","nézés","közösség","esemény","eredmény","vissza","kezdőlap"],
    "ro":["joacă","partidă","ceas","pornește","pauză","resetează","albele","negrele","jucător","mutare","tablă","problemă","lecție","zilnic","antrenament","online","offline","cont","profil","setări","ajutor","salvează","anulează","închide","trimite","următorul","anterior","se încarcă","caută","limbă","turneu","analiză","prieten","computer","mesaj","trimite","nume","alege","selectează","timp","minute","secunde","rating","revizuire","provocare","învață","urmărește","comunitate","eveniment","rezultat","înapoi","acasă"],
    "sw":["cheza","mchezo","saa","anza","sitisha","weka upya","nyeupe","nyeusi","mchezaji","hatua","ubao","fumbo","somo","kila siku","mazoezi","mtandaoni","nje ya mtandao","akaunti","wasifu","mipangilio","msaada","hifadhi","ghairi","funga","wasilisha","inayofuata","iliyotangulia","inapakia","tafuta","lugha","mashindano","uchambuzi","rafiki","kompyuta","ujumbe","tuma","jina","chagua","teua","muda","dakika","sekunde","ukadiriaji","hakiki","changamoto","jifunze","tazama","jumuiya","tukio","matokeo","rudi","nyumbani"]
  };
  const WORD_DICTIONARIES = {};
  for (const [code, values] of Object.entries(WORDS)) {
    WORD_DICTIONARIES[code] = Object.fromEntries(WORD_KEYS.map((key, index) => [key, values[index]]));
  }
  // Common multi-word controls used across the training, clock, tournament and community pages.
  // Every selectable non-English locale receives phrase-level translations for these labels.
  const COMMON_PHRASE_KEYS = ["Start game","Time control","Custom time control","Choose a time control","Try again","No results found","Next question","Restart test","Check answer","New puzzle"];
  const COMMON_PHRASES = {
    "es-MX":["Iniciar partida","Control de tiempo","Control de tiempo personalizado","Elige un control de tiempo","Inténtalo de nuevo","No se encontraron resultados","Siguiente pregunta","Reiniciar prueba","Comprobar respuesta","Nuevo problema"],
    "es":["Iniciar partida","Control de tiempo","Control de tiempo personalizado","Elige un control de tiempo","Inténtalo de nuevo","No se encontraron resultados","Siguiente pregunta","Reiniciar prueba","Comprobar respuesta","Nuevo problema"],
    "fr":["Commencer la partie","Cadence de jeu","Cadence personnalisée","Choisir une cadence","Réessayer","Aucun résultat trouvé","Question suivante","Recommencer le test","Vérifier la réponse","Nouveau problème"],
    "de":["Spiel starten","Bedenkzeit","Eigene Bedenkzeit","Bedenkzeit auswählen","Erneut versuchen","Keine Ergebnisse gefunden","Nächste Frage","Test neu starten","Antwort überprüfen","Neues Schachproblem"],
    "it":["Inizia la partita","Controllo del tempo","Controllo del tempo personalizzato","Scegli un controllo del tempo","Riprova","Nessun risultato trovato","Domanda successiva","Ricomincia il test","Verifica la risposta","Nuovo problema"],
    "pt-BR":["Iniciar partida","Controle de tempo","Controle de tempo personalizado","Escolha um controle de tempo","Tente novamente","Nenhum resultado encontrado","Próxima pergunta","Reiniciar teste","Conferir resposta","Novo problema"],
    "pt":["Iniciar partida","Controlo de tempo","Controlo de tempo personalizado","Escolha um controlo de tempo","Tentar novamente","Não foram encontrados resultados","Pergunta seguinte","Reiniciar teste","Verificar resposta","Novo problema"],
    "nl":["Partij starten","Tijdcontrole","Aangepaste tijdcontrole","Kies een tijdcontrole","Probeer opnieuw","Geen resultaten gevonden","Volgende vraag","Test opnieuw starten","Antwoord controleren","Nieuwe puzzel"],
    "ru":["Начать партию","Контроль времени","Настраиваемый контроль времени","Выберите контроль времени","Попробуйте ещё раз","Ничего не найдено","Следующий вопрос","Начать тест заново","Проверить ответ","Новая задача"],
    "uk":["Почати партію","Контроль часу","Власний контроль часу","Оберіть контроль часу","Спробуйте ще раз","Нічого не знайдено","Наступне запитання","Почати тест знову","Перевірити відповідь","Нова задача"],
    "pl":["Rozpocznij partię","Tempo gry","Własne tempo gry","Wybierz tempo gry","Spróbuj ponownie","Nie znaleziono wyników","Następne pytanie","Uruchom test ponownie","Sprawdź odpowiedź","Nowa łamigłówka"],
    "tr":["Oyunu başlat","Zaman kontrolü","Özel zaman kontrolü","Bir zaman kontrolü seç","Tekrar dene","Sonuç bulunamadı","Sonraki soru","Testi yeniden başlat","Yanıtı kontrol et","Yeni bulmaca"],
    "ar":["ابدأ المباراة","التحكم بالوقت","تحكم مخصص بالوقت","اختر تحكم الوقت","حاول مرة أخرى","لم يتم العثور على نتائج","السؤال التالي","إعادة الاختبار","تحقق من الإجابة","لغز جديد"],
    "he":["התחל משחק","בקרת זמן","בקרת זמן מותאמת","בחר בקרת זמן","נסה שוב","לא נמצאו תוצאות","השאלה הבאה","הפעל את המבחן מחדש","בדוק תשובה","חידה חדשה"],
    "hi":["खेल शुरू करें","समय नियंत्रण","कस्टम समय नियंत्रण","समय नियंत्रण चुनें","फिर कोशिश करें","कोई परिणाम नहीं मिला","अगला प्रश्न","परीक्षा फिर शुरू करें","उत्तर जाँचें","नई पहेली"],
    "bn":["খেলা শুরু করুন","সময় নিয়ন্ত্রণ","কাস্টম সময় নিয়ন্ত্রণ","সময় নিয়ন্ত্রণ বেছে নিন","আবার চেষ্টা করুন","কোনো ফলাফল পাওয়া যায়নি","পরবর্তী প্রশ্ন","পরীক্ষা আবার শুরু করুন","উত্তর যাচাই করুন","নতুন ধাঁধা"],
    "ja":["対局を開始","持ち時間設定","カスタム持ち時間","持ち時間を選択","もう一度試す","結果が見つかりません","次の質問","テストを再開","答えを確認","新しいパズル"],
    "ko":["대국 시작","시간 설정","사용자 지정 시간 설정","시간 설정 선택","다시 시도","검색 결과 없음","다음 질문","테스트 다시 시작","정답 확인","새 퍼즐"],
    "zh-CN":["开始对局","棋钟设置","自定义棋钟设置","选择棋钟设置","重试","未找到结果","下一题","重新开始测试","检查答案","新谜题"],
    "zh-TW":["開始對局","棋鐘設定","自訂棋鐘設定","選擇棋鐘設定","再試一次","找不到結果","下一題","重新開始測驗","檢查答案","新題目"],
    "vi":["Bắt đầu ván đấu","Kiểm soát thời gian","Kiểm soát thời gian tùy chỉnh","Chọn kiểm soát thời gian","Thử lại","Không tìm thấy kết quả","Câu hỏi tiếp theo","Làm lại bài kiểm tra","Kiểm tra câu trả lời","Câu đố mới"],
    "th":["เริ่มเกม","การควบคุมเวลา","กำหนดเวลาเอง","เลือกการควบคุมเวลา","ลองอีกครั้ง","ไม่พบผลลัพธ์","คำถามถัดไป","เริ่มแบบทดสอบใหม่","ตรวจคำตอบ","ปริศนาใหม่"],
    "id":["Mulai permainan","Kontrol waktu","Kontrol waktu khusus","Pilih kontrol waktu","Coba lagi","Hasil tidak ditemukan","Pertanyaan berikutnya","Ulangi tes","Periksa jawaban","Teka-teki baru"],
    "ms":["Mula permainan","Kawalan masa","Kawalan masa tersuai","Pilih kawalan masa","Cuba lagi","Tiada hasil ditemui","Soalan seterusnya","Mulakan semula ujian","Semak jawapan","Teka-teki baharu"],
    "sv":["Starta partiet","Tidskontroll","Anpassad tidskontroll","Välj tidskontroll","Försök igen","Inga resultat hittades","Nästa fråga","Starta om testet","Kontrollera svaret","Nytt pussel"],
    "no":["Start partiet","Tidskontroll","Egendefinert tidskontroll","Velg tidskontroll","Prøv igjen","Ingen resultater funnet","Neste spørsmål","Start testen på nytt","Sjekk svaret","Nytt problem"],
    "da":["Start partiet","Tidskontrol","Brugerdefineret tidskontrol","Vælg tidskontrol","Prøv igen","Ingen resultater fundet","Næste spørgsmål","Genstart testen","Kontrollér svaret","Nyt skakproblem"],
    "fi":["Aloita peli","Aikakontrolli","Mukautettu aikakontrolli","Valitse aikakontrolli","Yritä uudelleen","Tuloksia ei löytynyt","Seuraava kysymys","Aloita testi uudelleen","Tarkista vastaus","Uusi tehtävä"],
    "el":["Έναρξη παρτίδας","Έλεγχος χρόνου","Προσαρμοσμένος χρόνος","Επιλέξτε έλεγχο χρόνου","Δοκιμάστε ξανά","Δεν βρέθηκαν αποτελέσματα","Επόμενη ερώτηση","Επανεκκίνηση τεστ","Έλεγχος απάντησης","Νέος γρίφος"],
    "cs":["Zahájit partii","Časová kontrola","Vlastní časová kontrola","Vyberte časovou kontrolu","Zkusit znovu","Nebyly nalezeny žádné výsledky","Další otázka","Restartovat test","Zkontrolovat odpověď","Nová úloha"],
    "hu":["Játszma indítása","Időkontroll","Egyéni időkontroll","Válassz időkontrollt","Próbáld újra","Nincs találat","Következő kérdés","Teszt újraindítása","Válasz ellenőrzése","Új feladvány"],
    "ro":["Începe partida","Controlul timpului","Control personalizat al timpului","Alege controlul timpului","Încearcă din nou","Nu s-au găsit rezultate","Următoarea întrebare","Repornește testul","Verifică răspunsul","Problemă nouă"],
    "sw":["Anza mchezo","Udhibiti wa muda","Udhibiti maalum wa muda","Chagua udhibiti wa muda","Jaribu tena","Hakuna matokeo yaliyopatikana","Swali linalofuata","Anzisha jaribio upya","Angalia jibu","Fumbo jipya"]
  };
  for (const [code, values] of Object.entries(COMMON_PHRASES)) {
    MESSAGES[code] = { ...(MESSAGES[code] || {}), ...Object.fromEntries(COMMON_PHRASE_KEYS.map((key, index) => [key, values[index]])) };
  }

  // Complete the shared practice-control phrases for the remaining selectable locales.
  // These are exact UI phrases, so chess notation and player-entered text remain untouched.
  const ADDITIONAL_COMMON_PHRASES = {
    "af":["Begin die wedstryd","Tydbeheer","Pasgemaakte tydbeheer","Kies 'n tydbeheer","Probeer weer","Geen resultate gevind nie","Volgende vraag","Herbegin die toets","Kontroleer die antwoord","Nuwe skaakprobleem"],
    "ca":["Comença la partida","Control del temps","Control del temps personalitzat","Tria un control de temps","Torna-ho a provar","No s'han trobat resultats","Pregunta següent","Reinicia la prova","Comprova la resposta","Nou trencaclosques"],
    "hr":["Započni partiju","Vremenska kontrola","Prilagođena vremenska kontrola","Odaberi vremensku kontrolu","Pokušaj ponovno","Nema rezultata","Sljedeće pitanje","Ponovno pokreni test","Provjeri odgovor","Novi zadatak"],
    "sr":["Почни партију","Контрола времена","Прилагођена контрола времена","Изабери контролу времена","Покушај поново","Нема резултата","Следеће питање","Поново покрени тест","Провери одговор","Нови задатак"],
    "sk":["Začať partiu","Časová kontrola","Vlastná časová kontrola","Vyberte časovú kontrolu","Skúsiť znova","Nenašli sa žiadne výsledky","Ďalšia otázka","Reštartovať test","Skontrolovať odpoveď","Nová úloha"],
    "bg":["Започни партията","Контрол на времето","Персонален контрол на времето","Избери контрол на времето","Опитай отново","Няма намерени резултати","Следващ въпрос","Рестартирай теста","Провери отговора","Нова задача"],
    "fil":["Simulan ang laro","Kontrol sa oras","Pasadyang kontrol sa oras","Pumili ng kontrol sa oras","Subukang muli","Walang nahanap na resulta","Susunod na tanong","I-restart ang pagsusulit","Suriin ang sagot","Bagong palaisipan"],
    "fa":["شروع بازی","کنترل زمان","کنترل زمان سفارشی","یک کنترل زمان انتخاب کنید","دوباره تلاش کنید","نتیجه‌ای پیدا نشد","پرسش بعدی","آزمون را از نو شروع کنید","پاسخ را بررسی کنید","معمای جدید"],
    "ur":["کھیل شروع کریں","وقت کا کنٹرول","حسبِ ضرورت وقت کا کنٹرول","وقت کا کنٹرول منتخب کریں","دوبارہ کوشش کریں","کوئی نتیجہ نہیں ملا","اگلا سوال","ٹیسٹ دوبارہ شروع کریں","جواب چیک کریں","نئی پہیلی"],
    "ta":["ஆட்டத்தைத் தொடங்கு","நேரக் கட்டுப்பாடு","தனிப்பயன் நேரக் கட்டுப்பாடு","நேரக் கட்டுப்பாட்டைத் தேர்ந்தெடு","மீண்டும் முயற்சி செய்","முடிவுகள் எதுவும் இல்லை","அடுத்த கேள்வி","சோதனையை மீண்டும் தொடங்கு","பதிலைச் சரிபார்","புதிய புதிர்"],
    "te":["ఆట ప్రారంభించండి","సమయ నియంత్రణ","అనుకూల సమయ నియంత్రణ","సమయ నియంత్రణను ఎంచుకోండి","మళ్లీ ప్రయత్నించండి","ఫలితాలు కనబడలేదు","తదుపరి ప్రశ్న","పరీక్షను మళ్లీ ప్రారంభించండి","సమాధానాన్ని తనిఖీ చేయండి","కొత్త పజిల్"],
    "mr":["खेळ सुरू करा","वेळ नियंत्रण","सानुकूल वेळ नियंत्रण","वेळ नियंत्रण निवडा","पुन्हा प्रयत्न करा","कोणतेही परिणाम आढळले नाहीत","पुढील प्रश्न","चाचणी पुन्हा सुरू करा","उत्तर तपासा","नवीन कोडे"],
    "ga":["Tosaigh an cluiche","Rialú ama","Rialú ama saincheaptha","Roghnaigh rialú ama","Bain triail eile as","Níor aimsíodh torthaí","An chéad cheist eile","Atosaigh an triail","Seiceáil an freagra","Puzal nua"],
    "cy":["Dechrau'r gêm","Rheoli amser","Rheoli amser personol","Dewiswch reolaeth amser","Rhowch gynnig arall arni","Heb ganfod canlyniadau","Cwestiwn nesaf","Ailddechrau'r prawf","Gwirio'r ateb","Pos newydd"],
    "is":["Hefja skák","Tímastýring","Sérsniðin tímastýring","Veldu tímastýringu","Reyndu aftur","Engar niðurstöður fundust","Næsta spurning","Endurræsa próf","Athuga svar","Ný þraut"],
    "et":["Alusta partiid","Ajakontroll","Kohandatud ajakontroll","Vali ajakontroll","Proovi uuesti","Tulemusi ei leitud","Järgmine küsimus","Taaskäivita test","Kontrolli vastust","Uus ülesanne"],
    "lv":["Sākt partiju","Laika kontrole","Pielāgota laika kontrole","Izvēlies laika kontroli","Mēģini vēlreiz","Rezultāti nav atrasti","Nākamais jautājums","Sākt testu no jauna","Pārbaudīt atbildi","Jauns uzdevums"],
    "lt":["Pradėti partiją","Laiko kontrolė","Pasirinktinė laiko kontrolė","Pasirinkite laiko kontrolę","Bandykite dar kartą","Rezultatų nerasta","Kitas klausimas","Paleisti testą iš naujo","Patikrinti atsakymą","Nauja užduotis"],
    "sl":["Začni partijo","Časovna kontrola","Prilagojena časovna kontrola","Izberi časovno kontrolo","Poskusi znova","Ni rezultatov","Naslednje vprašanje","Znova zaženi preizkus","Preveri odgovor","Nova uganka"],
    "sq":["Fillo lojën","Kontrolli i kohës","Kontroll i personalizuar i kohës","Zgjidh kontrollin e kohës","Provo përsëri","Nuk u gjetën rezultate","Pyetja tjetër","Rinis testin","Kontrollo përgjigjen","Problemë e re"],
    "az":["Oyuna başla","Vaxt nəzarəti","Fərdi vaxt nəzarəti","Vaxt nəzarətini seç","Yenidən cəhd et","Nəticə tapılmadı","Növbəti sual","Testi yenidən başlat","Cavabı yoxla","Yeni tapmaca"],
    "kk":["Партияны бастау","Уақыт бақылауы","Реттелетін уақыт бақылауы","Уақыт бақылауын таңдаңыз","Қайталап көріңіз","Нәтиже табылмады","Келесі сұрақ","Тестті қайта бастау","Жауапты тексеру","Жаңа есеп"]
  };
  for (const [code, values] of Object.entries(ADDITIONAL_COMMON_PHRASES)) {
    MESSAGES[code] = { ...(MESSAGES[code] || {}), ...Object.fromEntries(COMMON_PHRASE_KEYS.map((key, index) => [key, values[index]])) };
  }
  const COMMUNITY_PHRASE_KEYS = ["Submit for review","Find players","Friend requests","Your friends","Send game invitation","Create a class","Join a class","Save reflection","Check move","Restart line"];
  const COMMUNITY_PHRASES = {
    "es-MX":["Enviar para revisión","Buscar jugadores","Solicitudes de amistad","Tus amigos","Enviar invitación de partida","Crear una clase","Unirse a una clase","Guardar reflexión","Comprobar jugada","Reiniciar la secuencia"],
    "es":["Enviar para revisión","Buscar jugadores","Solicitudes de amistad","Tus amigos","Enviar invitación de partida","Crear una clase","Unirse a una clase","Guardar reflexión","Comprobar jugada","Reiniciar la secuencia"],
    "fr":["Envoyer pour examen","Trouver des joueurs","Demandes d’amitié","Vos amis","Envoyer une invitation de partie","Créer une classe","Rejoindre une classe","Enregistrer la réflexion","Vérifier le coup","Recommencer la ligne"],
    "de":["Zur Prüfung einreichen","Spieler finden","Freundschaftsanfragen","Deine Freunde","Spieleinladung senden","Klasse erstellen","Klasse beitreten","Reflexion speichern","Zug überprüfen","Variante neu starten"],
    "it":["Invia per la revisione","Trova giocatori","Richieste di amicizia","I tuoi amici","Invia invito alla partita","Crea una classe","Unisciti a una classe","Salva riflessione","Verifica la mossa","Ricomincia la sequenza"],
    "pt-BR":["Enviar para análise","Encontrar jogadores","Solicitações de amizade","Seus amigos","Enviar convite de partida","Criar uma turma","Entrar em uma turma","Salvar reflexão","Verificar lance","Reiniciar a sequência"],
    "pt":["Enviar para revisão","Encontrar jogadores","Pedidos de amizade","Os teus amigos","Enviar convite para partida","Criar uma turma","Aderir a uma turma","Guardar reflexão","Verificar a jogada","Reiniciar a sequência"],
    "nl":["Ter beoordeling indienen","Spelers zoeken","Vriendschapsverzoeken","Je vrienden","Speluitnodiging sturen","Een klas maken","Deelnemen aan een klas","Reflectie opslaan","Zet controleren","Lijn opnieuw starten"],
    "ru":["Отправить на проверку","Найти игроков","Запросы в друзья","Ваши друзья","Отправить приглашение в игру","Создать класс","Вступить в класс","Сохранить заметку","Проверить ход","Начать вариант заново"],
    "uk":["Надіслати на перевірку","Знайти гравців","Запити в друзі","Ваші друзі","Надіслати запрошення до гри","Створити клас","Приєднатися до класу","Зберегти нотатку","Перевірити хід","Почати лінію знову"],
    "pl":["Prześlij do sprawdzenia","Znajdź graczy","Zaproszenia do znajomych","Twoi znajomi","Wyślij zaproszenie do gry","Utwórz klasę","Dołącz do klasy","Zapisz refleksję","Sprawdź ruch","Uruchom linię ponownie"],
    "tr":["İncelemeye gönder","Oyuncu bul","Arkadaşlık istekleri","Arkadaşların","Oyun daveti gönder","Sınıf oluştur","Sınıfa katıl","Değerlendirmeyi kaydet","Hamleyi kontrol et","Varyantı yeniden başlat"],
    "ar":["إرسال للمراجعة","العثور على لاعبين","طلبات الصداقة","أصدقاؤك","إرسال دعوة للعب","إنشاء فصل","الانضمام إلى فصل","حفظ التأمل","تحقق من النقلة","إعادة بدء التسلسل"],
    "he":["שלח לבדיקה","מצא שחקנים","בקשות חברות","החברים שלך","שלח הזמנה למשחק","צור כיתה","הצטרף לכיתה","שמור את הסיכום","בדוק מהלך","התחל את הרצף מחדש"],
    "hi":["समीक्षा के लिए भेजें","खिलाड़ी खोजें","मित्र अनुरोध","आपके मित्र","खेल का निमंत्रण भेजें","कक्षा बनाएँ","कक्षा में शामिल हों","चिंतन सहेजें","चाल जाँचें","चालों की श्रृंखला फिर शुरू करें"],
    "bn":["পর্যালোচনার জন্য জমা দিন","খেলোয়াড় খুঁজুন","বন্ধুত্বের অনুরোধ","আপনার বন্ধুরা","খেলার আমন্ত্রণ পাঠান","ক্লাস তৈরি করুন","ক্লাসে যোগ দিন","ভাবনা সংরক্ষণ করুন","চাল যাচাই করুন","লাইন আবার শুরু করুন"],
    "ja":["レビューに送信","プレイヤーを探す","フレンド申請","あなたのフレンド","対局への招待を送る","クラスを作成","クラスに参加","振り返りを保存","指し手を確認","手順をやり直す"],
    "ko":["검토 요청 보내기","플레이어 찾기","친구 요청","내 친구","대국 초대 보내기","학급 만들기","학급 참여하기","복기 기록 저장","수 확인","진행 순서 다시 시작"],
    "zh-CN":["提交审核","查找棋手","好友请求","你的好友","发送对局邀请","创建班级","加入班级","保存复盘心得","检查走棋","重新开始变化"],
    "zh-TW":["提交審核","尋找棋手","好友邀請","你的好友","傳送對局邀請","建立班級","加入班級","儲存心得","檢查走棋","重新開始變化"],
    "vi":["Gửi để xét duyệt","Tìm người chơi","Lời mời kết bạn","Bạn bè của bạn","Gửi lời mời chơi cờ","Tạo lớp học","Tham gia lớp học","Lưu phần tự đánh giá","Kiểm tra nước đi","Khởi động lại biến"],
    "th":["ส่งเพื่อตรวจสอบ","ค้นหาผู้เล่น","คำขอเป็นเพื่อน","เพื่อนของคุณ","ส่งคำเชิญเล่นเกม","สร้างชั้นเรียน","เข้าร่วมชั้นเรียน","บันทึกการทบทวน","ตรวจสอบตาเดิน","เริ่มลำดับใหม่"],
    "id":["Kirim untuk ditinjau","Cari pemain","Permintaan pertemanan","Teman Anda","Kirim undangan permainan","Buat kelas","Gabung ke kelas","Simpan refleksi","Periksa langkah","Mulai ulang variasi"],
    "ms":["Hantar untuk semakan","Cari pemain","Permintaan rakan","Rakan anda","Hantar jemputan permainan","Cipta kelas","Sertai kelas","Simpan refleksi","Semak langkah","Mulakan semula variasi"],
    "sv":["Skicka för granskning","Hitta spelare","Vänförfrågningar","Dina vänner","Skicka spelinbjudan","Skapa en klass","Gå med i en klass","Spara reflektion","Kontrollera draget","Starta om varianten"],
    "no":["Send til gjennomgang","Finn spillere","Venneforespørsler","Vennene dine","Send spillinvitasjon","Opprett en klasse","Bli med i en klasse","Lagre refleksjon","Sjekk trekket","Start linjen på nytt"],
    "da":["Send til gennemgang","Find spillere","Venneanmodninger","Dine venner","Send spilinvitation","Opret en klasse","Deltag i en klasse","Gem refleksion","Kontrollér trækket","Genstart varianten"],
    "fi":["Lähetä tarkistettavaksi","Etsi pelaajia","Ystäväpyynnöt","Ystäväsi","Lähetä pelikutsu","Luo luokka","Liity luokkaan","Tallenna pohdinta","Tarkista siirto","Aloita muunnelma uudelleen"],
    "el":["Υποβολή για έλεγχο","Εύρεση παικτών","Αιτήματα φιλίας","Οι φίλοι σου","Αποστολή πρόσκλησης παιχνιδιού","Δημιουργία τάξης","Συμμετοχή σε τάξη","Αποθήκευση σκέψεων","Έλεγχος κίνησης","Επανεκκίνηση γραμμής"],
    "cs":["Odeslat ke kontrole","Najít hráče","Žádosti o přátelství","Tvoji přátelé","Poslat pozvánku ke hře","Vytvořit třídu","Připojit se ke třídě","Uložit reflexi","Zkontrolovat tah","Restartovat variantu"],
    "hu":["Ellenőrzésre küldés","Játékosok keresése","Barátkérelmek","A barátaid","Játékmeghívó küldése","Osztály létrehozása","Csatlakozás egy osztályhoz","Reflexió mentése","Lépés ellenőrzése","Változat újraindítása"],
    "ro":["Trimite pentru revizuire","Găsește jucători","Cereri de prietenie","Prietenii tăi","Trimite invitație la joc","Creează o clasă","Alătură-te unei clase","Salvează reflecția","Verifică mutarea","Repornește varianta"],
    "sw":["Wasilisha kwa ukaguzi","Tafuta wachezaji","Maombi ya urafiki","Marafiki zako","Tuma mwaliko wa mchezo","Unda darasa","Jiunge na darasa","Hifadhi tafakari","Kagua hatua","Anzisha mstari upya"]
  };
  for (const [code, values] of Object.entries(COMMUNITY_PHRASES)) {
    MESSAGES[code] = { ...(MESSAGES[code] || {}), ...Object.fromEntries(COMMUNITY_PHRASE_KEYS.map((key, index) => [key, values[index]])) };
  }


  // Community controls for the remaining selectable locales.
  // Keep these exact UI strings translated consistently across the language picker.
  const ADDITIONAL_COMMUNITY_PHRASES = {
    "af":["Dien in vir hersiening","Vind spelers","Vriendversoeke","Jou vriende","Stuur wedstryduitnodiging","Skep 'n klas","Sluit by 'n klas aan","Stoor terugblik","Kontroleer skuif","Begin variasie weer"],
    "ca":["Envia per revisar","Cerca jugadors","Sol·licituds d'amistat","Els teus amics","Envia una invitació a la partida","Crea una classe","Uneix-te a una classe","Desa la reflexió","Comprova la jugada","Reinicia la variant"],
    "hr":["Pošalji na pregled","Pronađi igrače","Zahtjevi za prijateljstvo","Tvoji prijatelji","Pošalji poziv za partiju","Izradi razred","Pridruži se razredu","Spremi osvrt","Provjeri potez","Ponovno pokreni varijantu"],
    "sr":["Пошаљи на преглед","Пронађи играче","Захтеви за пријатељство","Твоји пријатељи","Пошаљи позив за партију","Направи одељење","Придружи се одељењу","Сачувај осврт","Провери потез","Поново покрени варијанту"],
    "sk":["Odoslať na kontrolu","Nájsť hráčov","Žiadosti o priateľstvo","Tvoji priatelia","Poslať pozvánku na partiu","Vytvoriť triedu","Pripojiť sa k triede","Uložiť reflexiu","Skontrolovať ťah","Znova spustiť variant"],
    "bg":["Изпрати за преглед","Намери играчи","Заявки за приятелство","Твоите приятели","Изпрати покана за игра","Създай клас","Присъедини се към клас","Запази размисъла","Провери хода","Рестартирай варианта"],
    "fil":["Isumite para sa pagsusuri","Maghanap ng mga manlalaro","Mga kahilingan sa kaibigan","Iyong mga kaibigan","Magpadala ng imbitasyon sa laro","Gumawa ng klase","Sumali sa klase","I-save ang pagninilay","Suriin ang galaw","I-restart ang linya"],
    "fa":["ارسال برای بررسی","پیدا کردن بازیکنان","درخواست‌های دوستی","دوستان شما","ارسال دعوت‌نامه بازی","ایجاد کلاس","پیوستن به کلاس","ذخیره بازبینی","بررسی حرکت","شروع دوبارهٔ ادامه"],
    "ur":["جائزے کے لیے بھیجیں","کھلاڑی تلاش کریں","دوستی کی درخواستیں","آپ کے دوست","کھیل کی دعوت بھیجیں","کلاس بنائیں","کلاس میں شامل ہوں","غور و فکر محفوظ کریں","چال چیک کریں","لائن دوبارہ شروع کریں"],
    "ta":["மதிப்பாய்வுக்கு அனுப்பு","வீரர்களைக் கண்டறி","நட்பு கோரிக்கைகள்","உங்கள் நண்பர்கள்","ஆட்ட அழைப்பை அனுப்பு","வகுப்பை உருவாக்கு","வகுப்பில் சேர்","சிந்தனையைச் சேமி","நகர்வைச் சரிபார்","வரிசையை மீண்டும் தொடங்கு"],
    "te":["సమీక్ష కోసం పంపండి","ఆటగాళ్లను కనుగొనండి","స్నేహ అభ్యర్థనలు","మీ స్నేహితులు","ఆట ఆహ్వానాన్ని పంపండి","తరగతిని సృష్టించండి","తరగతిలో చేరండి","ఆలోచనను సేవ్ చేయండి","ఎత్తును తనిఖీ చేయండి","లైన్‌ను మళ్లీ ప్రారంభించండి"],
    "mr":["पुनरावलोकनासाठी पाठवा","खेळाडू शोधा","मैत्रीच्या विनंत्या","तुमचे मित्र","खेळाचे आमंत्रण पाठवा","वर्ग तयार करा","वर्गात सामील व्हा","चिंतन जतन करा","चाल तपासा","चालींची मालिका पुन्हा सुरू करा"],
    "ga":["Cuir isteach le haghaidh athbhreithnithe","Aimsigh imreoirí","Iarratais chairdis","Do chairde","Seol cuireadh cluiche","Cruthaigh rang","Glac páirt i rang","Sábháil machnamh","Seiceáil an t-aistriú","Atosaigh an líne"],
    "cy":["Cyflwyno i'w adolygu","Dod o hyd i chwaraewyr","Ceisiadau ffrind","Dy ffrindiau","Anfon gwahoddiad gêm","Creu dosbarth","Ymuno â dosbarth","Cadw myfyrdod","Gwirio'r symudiad","Ailgychwyn y llinell"],
    "is":["Senda til yfirferðar","Finna skákmenn","Vinabeiðnir","Vinir þínir","Senda skákboð","Búa til bekk","Ganga í bekk","Vista ígrundun","Athuga leik","Endurræsa afbrigði"],
    "et":["Saada ülevaatamiseks","Leia mängijaid","Sõbrakutsed","Sinu sõbrad","Saada mängukutse","Loo klass","Liitu klassiga","Salvesta mõtisklus","Kontrolli käiku","Alusta varianti uuesti"],
    "lv":["Iesniegt pārskatīšanai","Atrast spēlētājus","Draudzības pieprasījumi","Tavi draugi","Nosūtīt spēles uzaicinājumu","Izveidot klasi","Pievienoties klasei","Saglabāt pārdomas","Pārbaudīt gājienu","Sākt variantu no jauna"],
    "lt":["Pateikti peržiūrai","Rasti žaidėjų","Draugystės prašymai","Tavo draugai","Siųsti kvietimą žaisti","Sukurti klasę","Prisijungti prie klasės","Išsaugoti apmąstymą","Patikrinti ėjimą","Paleisti variantą iš naujo"],
    "sl":["Pošlji v pregled","Poišči igralce","Prošnje za prijateljstvo","Tvoji prijatelji","Pošlji povabilo k igri","Ustvari razred","Pridruži se razredu","Shrani razmislek","Preveri potezo","Znova zaženi različico"],
    "sq":["Dërgo për shqyrtim","Gjej lojtarë","Kërkesa për miqësi","Miqtë e tu","Dërgo ftesë për lojë","Krijo një klasë","Bashkohu me një klasë","Ruaj reflektimin","Kontrollo lëvizjen","Rinis variantin"],
    "az":["Yoxlama üçün göndər","Oyunçuları tap","Dostluq sorğuları","Dostların","Oyun dəvəti göndər","Sinif yarat","Sinifə qoşul","Düşüncəni saxla","Gedişi yoxla","Variantı yenidən başlat"],
    "kk":["Тексеруге жіберу","Ойыншыларды табу","Достық сұраулары","Достарың","Ойынға шақыру жіберу","Сынып құру","Сыныпқа қосылу","Талдауды сақтау","Жүрісті тексеру","Нұсқаны қайта бастау"]
  };
  for (const [code, values] of Object.entries(ADDITIONAL_COMMUNITY_PHRASES)) {
    MESSAGES[code] = { ...(MESSAGES[code] || {}), ...Object.fromEntries(COMMUNITY_PHRASE_KEYS.map((key, index) => [key, values[index]])) };
  }

  // Spanish UI coverage for existing non-homepage tools and community pages.
  const SPANISH_PAGE_PHRASES = {
  "MaxChess Achievements": "Logros de MaxChess",
  "Home & Play": "Inicio y juego",
  "Player Universe": "Universo de jugadores",
  "Play Together": "Jugar juntos",
  "YOUR CHESS JOURNEY": "TU CAMINO EN EL AJEDREZ",
  "Connecting to MaxChess…": "Conectando con MaxChess…",
  "Completed games": "Partidas completadas",
  "Victories": "Victorias",
  "Your collection": "Tu colección",
  "Refresh progress": "Actualizar progreso",
  "Sign in to load your achievements.": "Inicia sesión para cargar tus logros.",
  "MaxChess · Every milestone is earned by playing and participating. MaxChess remains free.": "MaxChess · Cada logro se consigue jugando y participando. MaxChess sigue siendo gratis.",
  "MaxChess Tournament Chess Clock": "Reloj de ajedrez de torneo de MaxChess",
  "Tournament Chess Clock": "Reloj de ajedrez de torneo",
  "TOURNAMENT TIMER": "RELOJ DE TORNEO",
  "2 PLAYER": "2 JUGADORES",
  "Time control": "Control de tiempo",
  "Custom time control": "Control de tiempo personalizado",
  "Minutes": "Minutos",
  "Increment seconds": "Segundos de incremento",
  "Player 1": "Jugador 1",
  "Player 2": "Jugador 2",
  "WHITE · PRESS AFTER MOVE": "BLANCAS · PULSA DESPUÉS DE MOVER",
  "BLACK · PRESS AFTER MOVE": "NEGRAS · PULSA DESPUÉS DE MOVER",
  "Choose a time control and press Start. White moves first.": "Elige un control de tiempo y pulsa Iniciar. Las blancas mueven primero.",
  "← Workbench": "← Herramientas",
  "♛ Open MaxChess Live Broadcast": "♛ Abrir la retransmisión en directo de MaxChess",
  "MAXCHESS HARDWARE CONNECTIVITY": "CONECTIVIDAD DE EQUIPOS MAXCHESS",
  "Connection status:": "Estado de conexión:",
  "Find your equipment": "Encuentra tu equipo",
  "DGT board": "Tablero DGT",
  "DGT clock": "Reloj DGT",
  "Show my connection plan": "Mostrar mi plan de conexión",
  "Copy connection plan": "Copiar plan de conexión",
  "Choose your board and clock, then tap “Show my connection plan.”": "Elige tu tablero y reloj y pulsa «Mostrar mi plan de conexión».",
  "Electronic board compatibility": "Compatibilidad de tableros electrónicos",
  "Desktop bridge required": "Se necesita un puente de conexión para computadora",
  "Tournament board strings": "Conexiones de tableros de torneo",
  "Standalone clock": "Reloj independiente",
  "Important:": "Importante:",
  "What MaxChess is building toward": "Lo que MaxChess está desarrollando",
  "Official equipment information": "Información oficial del equipo",
  "Explore MaxChess features": "Explora las funciones de MaxChess",
  "Monthly themed rivals, a final boss and free participation badges.": "Rivales temáticos mensuales, un jefe final y distintivos de participación gratuitos.",
  "Find players, send challenges, rematch and join school groups.": "Encuentra jugadores, envía desafíos, pide revancha y únete a grupos escolares.",
  "Online players, community puzzles, spectator chat, events and awards.": "Jugadores en línea, problemas de la comunidad, chat de espectadores, eventos y premios.",
  "Create events, manage rounds and follow live standings.": "Crea eventos, administra rondas y sigue la clasificación en directo.",
  "Watch tournament games and follow the boards.": "Mira partidas de torneos y sigue los tableros.",
  "Daily puzzles, lessons, opening explorer and study board.": "Problemas diarios, lecciones, explorador de aperturas y tablero de estudio.",
  "Stockfish review, move practice and Mistake Museum.": "Análisis con Stockfish, práctica de jugadas y Museo de errores.",
  "Ten questions about chess rules, tactics and strategy. This is a learning score, not a chess rating.": "Diez preguntas sobre reglas, táctica y estrategia del ajedrez. Es una puntuación de aprendizaje, no una clasificación de ajedrez.",
  "Question 1 of 10": "Pregunta 1 de 10",
  "Best result on this device: not yet recorded.": "Mejor resultado en este dispositivo: todavía no hay ninguno registrado.",
  "Practice the first moves of the Italian Game. Enter the next move in algebraic notation, such as": "Practica las primeras jugadas de la Apertura Italiana. Escribe la siguiente jugada en notación algebraica, por ejemplo",
  "Starting position · White to move": "Posición inicial · Juegan las blancas",
  "Your next move": "Tu siguiente jugada",
  "Check move": "Comprobar jugada",
  "Restart line": "Reiniciar variante",
  "Press Start to study the board.": "Pulsa Iniciar para estudiar el tablero.",
  "Start 8-second study": "Iniciar estudio de 8 segundos",
  "Which square?": "¿Qué casilla?",
  "Find the checkmating move.": "Encuentra la jugada de mate.",
  "New position": "Nueva posición",
  "Best streak: 0": "Mejor racha: 0",
  "Checkmating move": "Jugada de mate",
  "Submit move": "Enviar jugada",
  "A private reflection after a game. Your answers stay in this browser and are not published.": "Una reflexión privada después de una partida. Tus respuestas permanecen en este navegador y no se publican.",
  "What was your plan during the game?": "¿Cuál era tu plan durante la partida?",
  "Which moment changed the game?": "¿Qué momento cambió la partida?",
  "What will you try differently next time?": "¿Qué intentarás hacer de otra manera la próxima vez?",
  "No reflections saved yet.": "Todavía no hay reflexiones guardadas.",
  "Main website": "Sitio web principal",
  "Play chess": "Jugar al ajedrez",
  "PLAY · CREATE · COMPETE · CELEBRATE": "JUGAR · CREAR · COMPETIR · CELEBRAR",
  "🔐 MaxChess owner verification": "🔐 Verificación del propietario de MaxChess",
  "Verify with Lichess": "Verificar con Lichess",
  "Sign in to the registered MaxChess owner account first.": "Primero inicia sesión en la cuenta de propietario registrada de MaxChess.",
  "Email verification": "Verificación por correo electrónico",
  "Six-digit email code": "Código de seis dígitos enviado por correo",
  "Verify email code": "Verificar código de correo",
  "🟢 Who’s online": "🟢 Quién está en línea",
  "Guest nickname": "Apodo de invitado",
  "Set nickname": "Establecer apodo",
  "Connecting to live presence…": "Conectando con la presencia en directo…",
  "Loading online visitors…": "Cargando visitantes en línea…",
  "🧩 Community puzzle library": "🧩 Biblioteca de problemas de la comunidad",
  "Browse puzzles approved by the MaxChess team. New submissions are checked before appearing publicly.": "Explora los problemas aprobados por el equipo de MaxChess. Las nuevas propuestas se revisan antes de publicarse.",
  "Loading approved puzzles…": "Cargando problemas aprobados…",
  "Submit a puzzle for review": "Enviar un problema para revisión",
  "Puzzle title": "Título del problema",
  "Starting position (FEN)": "Posición inicial (FEN)",
  "Solution (moves)": "Solución (jugadas)",
  "Explain the idea": "Explica la idea",
  "Submit for review": "Enviar para revisión",
  "Sign in to submit a puzzle. Submissions are not published automatically.": "Inicia sesión para enviar un problema. Las propuestas no se publican automáticamente.",
  "👀 Spectator chat": "👀 Chat de espectadores",
  "Choose a public game": "Elige una partida pública",
  "Loading public games…": "Cargando partidas públicas…",
  "Choose a public game to see its spectator chat.": "Elige una partida pública para ver el chat de espectadores.",
  "Message (300 characters maximum)": "Mensaje (máximo 300 caracteres)",
  "Send spectator message": "Enviar mensaje al chat",
  "You must be signed in and watching someone else's public game to send a message.": "Debes iniciar sesión y estar viendo la partida pública de otra persona para enviar un mensaje.",
  "📰 MaxChess News Desk": "📰 Redacción de noticias de MaxChess",
  "Loading the latest MaxChess issue…": "Cargando la última edición de MaxChess…",
  "Newsletter booklet maker": "Creador del boletín",
  "Official awards are added only after results have been checked by the MaxChess owner.": "Los premios oficiales se añaden solo después de que el propietario de MaxChess verifique los resultados.",
  "Invite friends to games, request rematches and manage school chess groups. MaxChess remains free.": "Invita a tus amigos a jugar, solicita revanchas y administra grupos escolares de ajedrez. MaxChess sigue siendo gratis.",
  "👥 Find players & add friends": "👥 Encontrar jugadores y añadir amigos",
  "Search by MaxChess username. Only send requests to people you know.": "Busca por nombre de usuario de MaxChess. Envía solicitudes solo a personas que conozcas.",
  "Player username": "Nombre de usuario del jugador",
  "Search for a player to begin.": "Busca un jugador para comenzar.",
  "✉️ Friend requests": "✉️ Solicitudes de amistad",
  "Review requests sent to you and see requests you have sent.": "Revisa las solicitudes que te han enviado y consulta las que tú has enviado.",
  "Loading friend requests…": "Cargando solicitudes de amistad…",
  "Your friends": "Tus amigos",
  "Loading friends…": "Cargando amigos…",
  "♟ Challenge a friend": "♟ Desafiar a un amigo",
  "Only accepted friends can receive a game invitation.": "Solo los amigos que hayan aceptado pueden recibir una invitación a jugar.",
  "Send game invitation": "Enviar invitación de partida",
  "Game invitations": "Invitaciones de partida",
  "Loading invitations…": "Cargando invitaciones…",
  "🔁 Rematches": "🔁 Revancha",
  "Send a rematch request from one of your completed games, or answer an invitation.": "Envía una solicitud de revancha desde una de tus partidas terminadas o responde a una invitación.",
  "Loading completed games…": "Cargando partidas terminadas…",
  "Incoming rematch requests": "Solicitudes de revancha recibidas",
  "Loading rematches…": "Cargando revanchas…",
  "🏫 School chess groups": "🏫 Grupos escolares de ajedrez",
  "Create a class": "Crear una clase",
  "Class or school group name": "Nombre de la clase o del grupo escolar",
  "Create class": "Crear clase",
  "Join a class": "Unirse a una clase",
  "Teacher's join code": "Código de acceso del profesor",
  "Join class": "Unirse a la clase",
  "Your classes": "Tus clases",
  "Loading your classes…": "Cargando tus clases…",
  "Manage the site entrance password and create separate password-protected pages.": "Administra la contraseña de acceso al sitio y crea páginas independientes protegidas con contraseña.",
  "Sign in to MaxChess": "Iniciar sesión en MaxChess",
  "Sign in with MaxChess": "Iniciar sesión con MaxChess",
  "Already signed in on MaxChess? Return here and your account session will be detected automatically.": "¿Ya has iniciado sesión en MaxChess? Vuelve aquí y detectaremos automáticamente tu sesión.",
  "Whole-site entrance password (owner only)": "Contraseña de acceso a todo el sitio (solo el propietario)",
  "Enable the site-wide entrance screen": "Activar la pantalla de acceso para todo el sitio",
  "New site password (leave blank to keep the current one)": "Nueva contraseña del sitio (déjala en blanco para conservar la actual)",
  "Save site entrance": "Guardar acceso al sitio",
  "Create a private area": "Crear un área privada",
  "Area title": "Título del área",
  "Short link name": "Nombre corto del enlace",
  "Private text": "Texto privado",
  "Area password": "Contraseña del área",
  "Save private area": "Guardar área privada",
  "Clear form": "Borrar formulario",
  "Your private areas": "Tus áreas privadas",
  "Sign out": "Cerrar sesión",
  "Selected ideas": "Ideas seleccionadas",
  "Focus areas": "Áreas de enfoque",
  "Marked complete on this device": "Marcadas como completadas en este dispositivo",
  "All categories": "Todas las categorías",
  "Tournament essentials": "Elementos esenciales para torneos",
  "Play and matchmaking": "Juego y emparejamientos",
  "Chess learning": "Aprendizaje del ajedrez",
  "Player progress": "Progreso del jugador",
  "Clubs and schools": "Clubes y escuelas",
  "Mobile and accessibility": "Móviles y accesibilidad",
  "Chess clocks and notation": "Relojes de ajedrez y notación",
  "Community and safety": "Comunidad y seguridad",
  "Organizer and admin tools": "Herramientas de organización y administración",
  "Polish and reliability": "Acabado y fiabilidad",
  "Print roadmap": "Imprimir hoja de ruta",
  "Clear my checkmarks": "Borrar mis marcas",
  "Check ideas as they are completed. Checkmarks are saved only in this browser.": "Marca las ideas cuando las completes. Las marcas se guardan solo en este navegador.",
  "Working browser tools you can use now. Your checklist and PGN draft stay on this device.": "Herramientas que puedes usar ahora en el navegador. Tu lista y borrador PGN permanecen en este dispositivo.",
  "Ready for a focused chess session.": "Listo para una sesión de ajedrez concentrada.",
  "Solve 5 puzzles": "Resuelve 5 problemas",
  "Review one game": "Analiza una partida",
  "Practice one endgame": "Practica un final",
  "Review an opening": "Repasa una apertura",
  "0 of 4 goals complete": "0 de 4 objetivos completados",
  "Save draft on this device": "Guardar borrador en este dispositivo",
  "Download PGN": "Descargar PGN",
  "Which color is the square e4?": "¿De qué color es la casilla e4?",
  "Light": "Clara",
  "Dark": "Oscura",
  "New square": "Nueva casilla",
  "Hint: a1 is dark.": "Pista: a1 es una casilla oscura.",
  "Approximate values: pawn 1, knight 3, bishop 3, rook 5, queen 9.": "Valores aproximados: peón 1, caballo 3, alfil 3, torre 5 y dama 9.",
  "Total: 39": "Total: 39",
  "Material is equal.": "El material está igualado.",
  "Develop your knights and bishops toward useful squares.": "Desarrolla tus caballos y alfiles hacia casillas útiles.",
  "Show another tip": "Mostrar otro consejo",
  "General principles, not rules that override tactics.": "Son principios generales, no reglas que estén por encima de la táctica.",
  "Add your country voluntarily to the community roll-call. No address or exact location is collected.": "Añade tu país voluntariamente a la lista de la comunidad. No se recopilan direcciones ni ubicaciones exactas.",
  "Your country": "Tu país",
  "Add my country": "Añadir mi país",
  "🏆 Champions & records": "🏆 Campeones y récords",
  "Record tournament winners and special MaxChess records.": "Registra a los ganadores de torneos y los récords especiales de MaxChess.",
  "Champion name": "Nombre del campeón",
  "Tournament / achievement": "Torneo / logro",
  "Add champion": "Añadir campeón",
  "Paste a PGN game to check its headers, move text and result marker before saving it to your records.": "Pega una partida en PGN para comprobar sus encabezados, las jugadas y el resultado antes de guardarla en tus registros.",
  "Paste PGN": "Pegar PGN",
  "Check PGN": "Comprobar PGN",
  "No game checked yet.": "Todavía no se ha comprobado ninguna partida.",
  "Try today's quick checkmate-in-one question. Your streak and score are saved on this device.": "Prueba la pregunta rápida de hoy: mate en una. Tu racha y puntuación se guardan en este dispositivo.",
  "Which move is checkmate?": "¿Qué jugada da jaque mate?",
  "Your move (example: Qg7#)": "Tu jugada (ejemplo: Qg7#)",
  "Open MaxChess TV": "Abrir MaxChess TV",
  "A real live game appears only when a tournament feed is connected and publishing moves.": "Una partida en directo aparece solo cuando hay una transmisión de torneo conectada y publicando jugadas.",
  "Keep a personal record of your games, wins, draws and losses.": "Lleva un registro personal de tus partidas, victorias, tablas y derrotas.",
  "Opponent (optional)": "Rival (opcional)",
  "Record game": "Registrar partida",
  "Club name": "Nombre del club",
  "Club description": "Descripción del club",
  "Add member name": "Añadir nombre del miembro",
  "MaxChess · Free chess for everyone · Support is optional.": "MaxChess · Ajedrez gratis para todos · El apoyo es opcional.",
  "If you enjoy MaxChess, you can choose to support the project. Every contribution is voluntary.": "Si disfrutas de MaxChess, puedes apoyar el proyecto si lo deseas. Todas las contribuciones son voluntarias.",
  "No subscriptions, paywalls or required donations.": "Sin suscripciones, pagos obligatorios ni donaciones requeridas.",
  "Donations do not unlock paid features, rating boosts or competitive advantages.": "Las donaciones no desbloquean funciones de pago, aumentos de puntuación ni ventajas competitivas.",
  "A Gold Supporter Trophy is a digital thank-you, awarded manually after a contribution is confirmed.": "El Trofeo de Colaborador Dorado es un agradecimiento digital que se concede manualmente después de confirmar una contribución.",
  "You can keep playing, learning and joining tournaments without donating.": "Puedes seguir jugando, aprendiendo y participando en torneos sin donar.",
  "Shopping note:": "Nota sobre compras:",
  "A practical first set for home practice or a club.": "Un primer juego práctico para practicar en casa o en un club.",
  "A standard tournament-size board": "Un tablero de tamaño estándar para torneos",
  "Useful for learning time management and playing club games.": "Útil para aprender a administrar el tiempo y jugar partidas de club.",
  "Choose books with diagrams, explanations and exercises.": "Elige libros con diagramas, explicaciones y ejercicios.",
  "For teachers and chess clubs": "Para profesores y clubes de ajedrez",
  "MaxChess stays free to play.": "MaxChess seguirá siendo gratis.",
  "Organize class teams, schedule fixtures and keep standings for a friendly MaxChess school league.": "Organiza equipos de clase, programa encuentros y lleva la clasificación de una liga escolar amistosa de MaxChess.",
  "🏆 Create a school league": "🏆 Crear una liga escolar",
  "Start a league and share its join code with other class teachers.": "Crea una liga y comparte el código de acceso con otros profesores.",
  "League name": "Nombre de la liga",
  "Season": "Temporada",
  "Create league": "Crear liga",
  "🔗 Join a league with your class": "🔗 Unirse a una liga con tu clase",
  "League join code": "Código de acceso a la liga",
  "Class you teach": "Clase que impartes",
  "Register class": "Registrar clase",
  "📋 Your school leagues": "📋 Tus ligas escolares",
  "Leagues created by you or joined by one of your classes.": "Ligas que has creado o a las que se ha unido una de tus clases.",
  "Loading leagues…": "Cargando ligas…",
  "LEAGUE DETAILS": "DETALLES DE LA LIGA",
  "League standings": "Clasificación de la liga",
  "Loading standings…": "Cargando clasificación…",
  "Match points: win = 3, draw = 1, loss = 0. Board points break ties.": "Puntos por partida: victoria = 3, tablas = 1, derrota = 0. Los puntos de tablero desempatan.",
  "Schedule a fixture": "Programar un encuentro",
  "Home class": "Clase local",
  "Away class": "Clase visitante",
  "Date and time": "Fecha y hora",
  "Add fixture": "Añadir encuentro",
  "Fixtures and results": "Encuentros y resultados",
  "Weekly update": "Actualización semanal",
  "Monthly edition": "Edición mensual",
  "Tournament edition": "Edición de torneo",
  "Learn & play": "Aprender y jugar",
  "Choose a starter, then edit any field. These are editable drafts, not automatically verified news.": "Elige una plantilla y edita cualquier campo. Son borradores editables, no noticias verificadas automáticamente.",
  "Optional newsletter picture URL": "URL opcional de imagen para el boletín",
  "Picture description": "Descripción de la imagen",
  "Main headline": "Titular principal",
  "Introduction": "Introducción",
  "Feature title": "Título de la función",
  "Feature details": "Detalles de la función",
  "Chess tip title": "Título del consejo de ajedrez",
  "Chess tip": "Consejo de ajedrez",
  "Tournament or community title": "Título del torneo o de la comunidad",
  "Tournament or community details": "Detalles del torneo o de la comunidad",
  "Website link text": "Texto del enlace al sitio web",
  "Website link URL": "URL del enlace al sitio web",
  "Update preview": "Actualizar vista previa",
  "Save to Newsletter History": "Guardar en el historial del boletín",
  "Copy newsletter HTML": "Copiar HTML del boletín",
  "Download HTML": "Descargar HTML",
  "Publish to Public Newsletter": "Publicar en el boletín público",
  "Download Publish File": "Descargar archivo para publicar",
  "Draft is not published or sent.": "El borrador no se ha publicado ni enviado.",
  "Live preview": "Vista previa en directo",
  "Check every detail before copying it into your newsletter email provider.": "Revisa todos los detalles antes de copiarlo en tu proveedor de correo del boletín.",
  "The MaxChess newsletter": "El boletín de MaxChess",
  "Make your next move.": "Haz tu siguiente jugada.",
  "What you'll find inside": "Lo que encontrarás",
  "See what's new across MaxChess.": "Descubre las novedades de MaxChess.",
  "Discover new clock looks and updates.": "Descubre nuevos diseños y actualizaciones de relojes.",
  "Hear about challenges and tournaments.": "Entérate de desafíos y torneos.",
  "Get ideas to improve your next game.": "Obtén ideas para mejorar tu próxima partida.",
  "Read the latest MaxChess newsletter": "Leer el último boletín de MaxChess",
  "Read the latest edition right here on the MaxChess website.": "Lee la última edición aquí mismo, en el sitio web de MaxChess.",
  "Latest newsletter edition": "Última edición del boletín",
  "Checking for the latest published edition…": "Buscando la última edición publicada…",
  "Team opportunities": "Oportunidades para el equipo",
  "Create original tactics puzzles, verify solutions, and write helpful explanations.": "Crea problemas tácticos originales, verifica las soluciones y escribe explicaciones útiles.",
  "Build clear chess studies, diagrams, move sequences, and practice questions.": "Prepara estudios de ajedrez claros, diagramas, secuencias de jugadas y preguntas de práctica.",
  "Suggest beginner-friendly topics and encouraging ways to explain chess ideas.": "Propón temas para principiantes y formas alentadoras de explicar ideas de ajedrez.",
  "Write short quizzes about tactics, openings, rules, and endgames.": "Escribe cuestionarios breves sobre táctica, aperturas, reglas y finales.",
  "Research opening ideas and check move orders and example positions.": "Investiga ideas de aperturas y comprueba el orden de las jugadas y las posiciones de ejemplo.",
  "Prepare accurate endgame examples and explain winning or drawing plans.": "Prepara ejemplos precisos de finales y explica planes para ganar o hacer tablas.",
  "Suggest friendly formats, pairing ideas, schedules, and fair-play reminders.": "Propón formatos amistosos, ideas de emparejamiento, horarios y recordatorios de juego limpio.",
  "Help plan chess events and write welcoming instructions.": "Ayuda a planificar eventos de ajedrez y a redactar instrucciones acogedoras.",
  "Prepare commentary for public games and explain key moments.": "Prepara comentarios para partidas públicas y explica los momentos clave.",
  "Plan short chess videos, demonstrations, and broadcast segments.": "Planifica vídeos breves de ajedrez, demostraciones y segmentos de retransmisión.",
  "Create original chess articles, announcements, and community content.": "Crea artículos originales de ajedrez, anuncios y contenido para la comunidad.",
  "Suggest friendly community activities and help keep discussions welcoming.": "Propón actividades amistosas para la comunidad y ayuda a mantener conversaciones acogedoras.",
  "Help document fair-play concerns for owner review. No independent punishments.": "Ayuda a documentar problemas de juego limpio para que los revise el propietario. No impongas sanciones por tu cuenta.",
  "Suggest accessible layouts, graphics, icons, and visual improvements.": "Propón diseños accesibles, gráficos, iconos y mejoras visuales.",
  "Test pages on phones, tablets, and computers and write clear test steps.": "Prueba páginas en teléfonos, tabletas y computadoras, y redacta pasos de prueba claros.",
  "Reproduce problems and report what happened versus what should happen.": "Reproduce los problemas e informa de lo que ocurrió y de lo que debería ocurrir.",
  "Help make MaxChess instructions and learning content available in more languages.": "Ayuda a ofrecer las instrucciones y el contenido educativo de MaxChess en más idiomas.",
  "Review keyboard, screen-reader, contrast, and touch accessibility.": "Revisa la accesibilidad del teclado, los lectores de pantalla, el contraste y los controles táctiles.",
  "Write clear help pages, how-to guides, and feature explanations.": "Redacta páginas de ayuda, guías prácticas y explicaciones de funciones claras.",
  "Broadcasting physical DGT boards?": "¿Vas a retransmitir partidas con tableros DGT físicos?",
  "🎄 MaxChess Christmas Special": "🎄 Especial de Navidad de MaxChess",
  "🎁 Use Christmas Blitz preset": "🎁 Usar configuración de Blitz navideño",
  "1. Event setup": "1. Configuración del evento",
  "Tournament name": "Nombre del torneo",
  "Planned rounds": "Rondas previstas",
  "Save event settings": "Guardar configuración del evento",
  "♟ Tournament Game Clock": "♟ Reloj del torneo",
  "White moved": "Jugada de blancas",
  "Black moved": "Jugada de negras",
  "Start · White to move": "Iniciar · Juegan las blancas",
  "Ready · Clock is paused": "Listo · El reloj está en pausa",
  "2. Player check-in": "2. Registro de jugadores",
  "Player name": "Nombre del jugador",
  "Optional rating / seed": "Clasificación / cabeza de serie (opcional)",
  "＋ Add player": "＋ Añadir jugador",
  "Players": "Jugadores",
  "Rounds made": "Rondas creadas",
  "Event status": "Estado del evento",
  "3. Round control": "3. Control de rondas",
  "Make next round pairings": "Crear emparejamientos de la siguiente ronda",
  "Print pairings / standings": "Imprimir emparejamientos / clasificación",
  "Export tournament backup": "Exportar copia de seguridad del torneo",
  "Restore backup": "Restaurar copia de seguridad",
  "Reset event": "Reiniciar evento",
  "Add at least two players to make your first round.": "Añade al menos dos jugadores para crear la primera ronda.",
  "4. Live standings": "4. Clasificación en directo",
  "Pts": "Pts",
  "Buchholz": "Buchholz",
  "Seed": "Cabeza de serie",
  "Standings appear after players are added.": "La clasificación aparecerá cuando se añadan jugadores.",
  "FREE DAILY CHESS PRACTICE": "PRÁCTICA DIARIA DE AJEDREZ GRATIS",
  "Day streak 🔥": "Racha de días 🔥",
  "Today's missions": "Misiones de hoy",
  "Minutes trained today": "Minutos de entrenamiento de hoy",
  "Look for checks, captures, and threats before moving.": "Busca jaques, capturas y amenazas antes de mover.",
  "Study a lesson or opening principle.": "Estudia una lección o un principio de apertura.",
  "Find one good move and one move to improve.": "Encuentra una buena jugada y otra que puedas mejorar.",
  "Try king and pawn basics or checkmate patterns.": "Practica los fundamentos de rey y peones o patrones de jaque mate.",
  "Finish today's plan": "Completar el plan de hoy",
  "Reset today's checklist": "Reiniciar la lista de hoy",
  "⏱ Training session timer": "⏱ Temporizador de entrenamiento",
  "Choose how long you want to focus. The timer runs while this page stays open.": "Elige cuánto tiempo quieres concentrarte. El temporizador funciona mientras esta página permanezca abierta.",
  "Session length": "Duración de la sesión",
  "Reset timer": "Reiniciar temporizador",
  "📘 Quick chess lessons": "📘 Lecciones rápidas de ajedrez",
  "Short lessons with examples and questions to try. Read each pattern first, then choose your answer.": "Lecciones breves con ejemplos y preguntas para practicar. Lee primero cada patrón y después elige tu respuesta.",
  "LESSON 1 · OPENING": "LECCIÓN 1 · APERTURA",
  "Develop your pieces": "Desarrolla tus piezas",
  "Try it:": "Pruébalo:",
  "After 1. e4 e5, which move develops a knight and attacks e5?": "Después de 1. e4 e5, ¿qué jugada desarrolla un caballo y ataca e5?",
  "LESSON 2 · TACTICS": "LECCIÓN 2 · TÁCTICA",
  "Spot a knight fork": "Reconoce una horquilla de caballo",
  "A knight checks the king while attacking a rook. What tactic is this?": "Un caballo da jaque al rey mientras ataca una torre. ¿Qué táctica es?",
  "A fork": "Una horquilla",
  "A pin": "Una clavada",
  "Stalemate": "Ahogado",
  "LESSON 3 · CHECKMATE": "LECCIÓN 3 · JAQUE MATE",
  "Understand back-rank mate": "Comprende el mate en la última fila",
  "In this example, why can't the black king escape to the seventh rank?": "En este ejemplo, ¿por qué el rey negro no puede escapar a la séptima fila?",
  "The rook is too far away": "La torre está demasiado lejos",
  "Its own pawns block those squares": "Sus propios peones bloquean esas casillas",
  "The king is not in check": "El rey no está en jaque",
  "LESSON 4 · KING SAFETY": "LECCIÓN 4 · SEGURIDAD DEL REY",
  "Castle to protect your king": "Enrócate para proteger a tu rey",
  "Short-castle example:": "Ejemplo de enroque corto:",
  "Before:": "Antes:",
  "After O-O:": "Después de O-O:"
};
  MESSAGES["es-MX"] = { ...(MESSAGES["es-MX"] || {}), ...SPANISH_PAGE_PHRASES };
  MESSAGES["es"] = { ...(MESSAGES["es"] || {}), ...SPANISH_PAGE_PHRASES };

  // Additional Spanish phrases for cards, private tools, owner workspace, and notation pages.
  const SPANISH_WORKSPACE_PHRASES = {
  "MaxChess Business Card Shelf": "Galería de tarjetas de presentación de MaxChess",
  "Business card designs and print-ready sheets.": "Diseños de tarjetas de presentación y hojas listas para imprimir.",
  "Double-sided — 10 on A4": "A doble cara — 10 en A4",
  "Ten cards per side. Fancy QR code on the front and a standard black-and-white QR code on the back.": "Diez tarjetas por cara. Código QR decorativo delante y código QR estándar en blanco y negro detrás.",
  "Open the A4 print sheet": "Abrir la hoja A4 para imprimir",
  "Card front": "Anverso de la tarjeta",
  "View front artwork": "Ver diseño del anverso",
  "Card back — normal QR": "Reverso de la tarjeta — QR normal",
  "View back artwork": "Ver diseño del reverso",
  "MaxChess business cards — 10 on A4": "Tarjetas de presentación de MaxChess — 10 en A4",
  "Print double-sided at 100% scale. Choose flip on the long edge.": "Imprime a doble cara al 100 %. Elige voltear por el borde largo.",
  "Print A4 sheets": "Imprimir hojas A4",
  "PAGE 1 — FRONT (10 cards)": "PÁGINA 1 — ANVERSO (10 tarjetas)",
  "PAGE 2 — BACK (10 cards)": "PÁGINA 2 — REVERSO (10 tarjetas)",
  "Checking your MaxChess sign-in…": "Comprobando tu inicio de sesión de MaxChess…",
  "Check again": "Comprobar de nuevo",
  "FREE · MONTHLY · THEMED CHESS": "GRATIS · MENSUAL · AJEDREZ TEMÁTICO",
  "♛ Monthly Boss Battles": "♛ Desafíos mensuales contra jefes",
  "Open MaxChess and choose “Monthly bot challenge” →": "Abre MaxChess y elige «Desafío mensual contra bots» →",
  "How the monthly challenge works": "Cómo funciona el desafío mensual",
  "Four themed rivals": "Cuatro rivales temáticos",
  "Final Boss": "Jefe final",
  "Try all four monthly rivals to unlock the existing 1600-level Mystery Boss challenge.": "Vence a los cuatro rivales mensuales para desbloquear el desafío existente contra el jefe misterioso de nivel 1600.",
  "Free participation badges": "Insignias de participación gratuitas",
  "Themed pieces": "Piezas temáticas",
  "Each rival uses the matching theme's piece symbols while the special game is active.": "Cada rival usa los símbolos de piezas de su tema mientras la partida especial está activa.",
  "More ways to compete and improve": "Más formas de competir y mejorar",
  "Community puzzles, public-game spectator chat, events and official awards.": "Problemas de la comunidad, chat de espectadores de partidas públicas, eventos y premios oficiales.",
  "OPEN COMMUNITY →": "ABRIR COMUNIDAD →",
  "OPEN TOURNAMENTS →": "ABRIR TORNEOS →",
  "VIEW COLLECTION →": "VER COLECCIÓN →",
  "OPEN MAXCHESS →": "ABRIR MAXCHESS →",
  "Chess IQ Test, opening practice, endgame challenges and more learning activities.": "Prueba de inteligencia ajedrecística, práctica de aperturas, desafíos de finales y más actividades de aprendizaje.",
  "PRACTICE →": "PRACTICAR →",
  "Follow tournament boards and watch games through MaxChess broadcast tools.": "Sigue los tableros de los torneos y mira partidas con las herramientas de retransmisión de MaxChess.",
  "WATCH GAMES →": "VER PARTIDAS →",
  "🔒 Private area": "🔒 Área privada",
  "This page is password protected. Enter the password provided by the area owner.": "Esta página está protegida con contraseña. Introduce la contraseña que te proporcionó el propietario del área.",
  "Area password": "Contraseña del área",
  "Unlock private area": "Desbloquear área privada",
  "🏆 Private tournaments": "🏆 Torneos privados",
  "Sign in with your normal MaxChess account to register or create a tournament.": "Inicia sesión con tu cuenta habitual de MaxChess para inscribirte o crear un torneo.",
  "Create a tournament": "Crear un torneo",
  "Only the owner of this private area can create tournaments.": "Solo el propietario de esta área privada puede crear torneos.",
  "Description (optional)": "Descripción (opcional)",
  "Start date and time": "Fecha y hora de inicio",
  "Player limit": "Límite de jugadores",
  "Create private tournament": "Crear torneo privado",
  "Upcoming and past tournaments": "Próximos torneos y torneos anteriores",
  "Unlock this private area to view tournaments.": "Desbloquea esta área privada para ver los torneos.",
  "ONE HOME FOR EVERY KIND OF CHESS": "UN SOLO LUGAR PARA TODAS LAS FORMAS DE AJEDREZ",
  "Explore Player Hub →": "Explorar el centro de jugadores →",
  "Play & compete": "Jugar y competir",
  "Online chess & matchmaking": "Ajedrez en línea y emparejamientos",
  "Practice against computer opponents and use the move-help choice when starting a game.": "Practica contra rivales de computadora y usa la opción de ayuda de jugadas al iniciar una partida.",
  "Find tournament features, pairings and event information from the main site.": "Encuentra funciones de torneos, emparejamientos e información de eventos en el sitio principal.",
  "Follow live tournament boards, moves and notation.": "Sigue tableros de torneos en directo, jugadas y notación.",
  "Use the tournament clock and event desk tools.": "Usa el reloj de torneo y las herramientas de organización de eventos.",
  "Configure and run chess clocks for practice and events.": "Configura y utiliza relojes de ajedrez para practicar y organizar eventos.",
  "Learn & improve": "Aprender y mejorar",
  "Open puzzles, tactical themes and daily chess challenges.": "Abre problemas, temas tácticos y desafíos diarios de ajedrez.",
  "Plan a training session and track your practice routine.": "Planifica una sesión de entrenamiento y lleva un seguimiento de tu rutina de práctica.",
  "Explore lessons, study positions and opening practice on the main site.": "Explora lecciones, estudia posiciones y practica aperturas en el sitio principal.",
  "More analysis planned": "Más herramientas de análisis previstas",
  "Prepare and use printable chess notation sheets.": "Prepara y utiliza hojas imprimibles de notación de ajedrez.",
  "Players & community": "Jugadores y comunidad",
  "See the registered-player count and player information.": "Consulta el número de jugadores registrados y su información.",
  "Visit the MaxChess player rankings.": "Consulta la clasificación de jugadores de MaxChess.",
  "Explore the player hub, career ideas, champions, daily challenge and clubs workspace.": "Explora el centro de jugadores, ideas para tu trayectoria, campeones, desafíos diarios y espacio de clubes.",
  "Find players, send friend and game invitations, request rematches and manage school chess groups.": "Encuentra jugadores, envía invitaciones de amistad y de partidas, solicita revanchas y administra grupos escolares de ajedrez.",
  "Collect milestones from games, victories, friends, tournaments, school teams and community puzzles.": "Consigue logros por partidas, victorias, amistades, torneos, equipos escolares y problemas de la comunidad.",
  "Organize class teams, fixtures and league standings with teacher-managed access.": "Organiza equipos de clase, encuentros y clasificaciones de liga con acceso administrado por profesores.",
  "Find friend and private-message features in the main site.": "Encuentra las funciones de amistad y mensajes privados en el sitio principal.",
  "You're Offline · MaxChess": "Estás sin conexión · MaxChess",
  "is offline": "está sin conexión",
  "What needs internet?": "¿Qué necesita internet?",
  "Open saved homepage": "Abrir página de inicio guardada",
  "Private owner workspace": "Espacio privado del propietario",
  "OWNER-ONLY WORKSPACE": "ESPACIO EXCLUSIVO DEL PROPIETARIO",
  "Checking owner access…": "Comprobando el acceso del propietario…",
  "Verifying your signed-in MaxChess account.": "Verificando tu cuenta de MaxChess con sesión iniciada.",
  "Sign in to MaxChess with the owner account in this browser, then reopen this page.": "Inicia sesión en MaxChess con la cuenta del propietario en este navegador y vuelve a abrir esta página.",
  "🎨 Homepage Design Studio": "🎨 Estudio de diseño de la página de inicio",
  "Preview 12 homepage styles. The original public homepage stays unchanged.": "Previsualiza 12 estilos de página de inicio. La página de inicio pública original permanece sin cambios.",
  "Preview homepage designs": "Previsualizar diseños de la página de inicio",
  "🧰 All-Work Workspace": "🧰 Espacio de trabajo general",
  "Manage tasks, priorities, and completed work in one 3D workbench.": "Administra tareas, prioridades y trabajo completado en un solo espacio de trabajo 3D.",
  "Open Workbench": "Abrir espacio de trabajo",
  "♛ Team Manager": "♛ Administrador del equipo",
  "Review applications, approve members, assign jobs, and manage the private team workspace.": "Revisa solicitudes, aprueba miembros, asigna tareas y administra el espacio privado del equipo.",
  "Open Team Manager": "Abrir administrador del equipo",
  "Use the single newsletter studio with starter templates, preview, local drafts and HTML export.": "Usa el estudio de boletines con plantillas iniciales, vista previa, borradores locales y exportación HTML.",
  "Open Newsletter Studio": "Abrir estudio de boletines",
  "🗂 Newsletter History": "🗂 Historial del boletín",
  "Review editions saved to this browser and reopen the newsletter studio to make another.": "Revisa las ediciones guardadas en este navegador y vuelve a abrir el estudio para crear otra.",
  "View newsletter history": "Ver historial del boletín",
  "🩺 Website Health": "🩺 Estado del sitio web",
  "Check key public MaxChess pages for reachable HTTP responses from this browser.": "Comprueba desde este navegador si las páginas públicas principales de MaxChess responden por HTTP.",
  "Run health checks": "Ejecutar comprobaciones de estado",
  "♟ Chess Content Maker": "♟ Creador de contenido de ajedrez",
  "Draft a beginner-friendly lesson or puzzle, then copy or download it for review.": "Prepara una lección o un problema para principiantes y después cópialo o descárgalo para su revisión.",
  "Create chess content": "Crear contenido de ajedrez",
  "📣 Announcement Maker": "📣 Creador de anuncios",
  "Prepare a site announcement card and export its HTML. It is not published automatically.": "Prepara una tarjeta de anuncio para el sitio y exporta su HTML. No se publica automáticamente.",
  "Make announcement": "Crear anuncio",
  "🐛 Bug Reporter": "🐛 Informar de un error",
  "Build a clear report with steps, expected result, actual result and browser details.": "Prepara un informe claro con los pasos, el resultado esperado, el resultado real y los detalles del navegador.",
  "Create bug report": "Crear informe de error",
  "💾 Backup Center": "💾 Centro de copias de seguridad",
  "Open backup center": "Abrir centro de copias de seguridad",
  "🧰 Feature Manager": "🧰 Administrador de funciones",
  "Keep a local list of feature ideas and priorities. This does not toggle live website features.": "Mantén una lista local de ideas y prioridades. Esto no activa ni desactiva funciones del sitio web.",
  "Plan a feature": "Planificar una función",
  "📋 Activity Monitor": "📋 Monitor de actividad",
  "Applications, assigned jobs, deadlines, progress, and lesson drafts — all in one place.": "Solicitudes, tareas asignadas, fechas límite, progreso y borradores de lecciones, todo en un solo lugar.",
  "Checking team access…": "Comprobando el acceso al equipo…",
  "Sign in to MaxChess with your account, then return here.": "Inicia sesión en MaxChess con tu cuenta y vuelve aquí.",
  "Go to MaxChess sign in": "Ir al inicio de sesión de MaxChess",
  "Team dashboard": "Panel del equipo",
  "Open tasks": "Tareas abiertas",
  "Needs review": "Necesita revisión",
  "Completed": "Completado",
  "Owner only": "Solo el propietario",
  "📨 Application review": "📨 Revisión de solicitudes",
  "Refresh applications": "Actualizar solicitudes",
  "📥 Team work submissions": "📥 Entregas de trabajo del equipo",
  "Review role-specific drafts submitted by approved team members.": "Revisa los borradores específicos de cada función enviados por miembros aprobados del equipo.",
  "Refresh submissions": "Actualizar entregas",
  "➕ Create and assign a job": "➕ Crear y asignar una tarea",
  "Task title": "Título de la tarea",
  "What needs to be done?": "¿Qué hay que hacer?",
  "Work area": "Área de trabajo",
  "Website testing": "Pruebas del sitio web",
  "Puzzles": "Problemas",
  "Lessons": "Lecciones",
  "Design": "Diseño",
  "Tournaments": "Torneos",
  "Community": "Comunidad",
  "Newsletter": "Boletín",
  "Documentation": "Documentación",
  "Development": "Desarrollo",
  "Other": "Otro",
  "Priority": "Prioridad",
  "Unassigned": "Sin asignar",
  "Due date (optional)": "Fecha límite (opcional)",
  "Create team job": "Crear tarea del equipo",
  "Shared work board": "Tablero de trabajo compartido",
  "📋 Team jobs": "📋 Tareas del equipo",
  "Loading tasks…": "Cargando tareas…",
  "Your role-specific workbench": "Tu espacio de trabajo según tu función",
  "🧰 Your workbench": "🧰 Tu espacio de trabajo",
  "Project / work item title": "Título del proyecto o tarea",
  "Save work draft": "Guardar borrador de trabajo",
  "Download draft": "Descargar borrador",
  "Your saved work drafts": "Tus borradores de trabajo guardados",
  "No drafts saved yet.": "Todavía no hay borradores guardados.",
  "Lesson writer / coach role": "Función de redactor de lecciones / entrenador",
  "PRIVATE MAXCHESS WORKSPACE": "ESPACIO PRIVADO DE MAXCHESS",
  "Write and preview editions.": "Escribe y previsualiza ediciones.",
  "Run a two-sided digital timer.": "Usa un temporizador digital para dos jugadores.",
  "DGT compatibility, board connections, and clock setup.": "Compatibilidad DGT, conexiones de tableros y configuración del reloj.",
  "Health checks, content, backups, and bugs.": "Comprobaciones de estado, contenido, copias de seguridad y errores.",
  "Read the public MaxChess editions.": "Lee las ediciones públicas de MaxChess.",
  "Task board": "Tablero de tareas",
  "Add any MaxChess job or project. Tasks save in this browser and can be marked complete or reopened.": "Añade cualquier tarea o proyecto de MaxChess. Las tareas se guardan en este navegador y se pueden marcar como completadas o reabrir.",
  "Task name": "Nombre de la tarea",
  "Work category": "Categoría de trabajo",
  "Website improvement": "Mejora del sitio web",
  "Chess clock": "Reloj de ajedrez",
  "Chess lesson or puzzle": "Lección o problema de ajedrez",
  "Bug fix": "Corrección de error",
  "Promotion": "Promoción",
  "Notes and finish criteria": "Notas y criterios de finalización",
  "Add task": "Añadir tarea",
  "No tasks yet.": "Todavía no hay tareas.",
  "Your puzzle-maker workbench · plan, build, review and organize": "Tu espacio de creación de problemas · planifica, crea, revisa y organiza",
  "Overview": "Resumen",
  "My task stash": "Mis tareas guardadas",
  "Puzzle maker": "Creador de problemas",
  "My puzzle drafts": "Mis borradores de problemas",
  "Maker guide": "Guía del creador",
  "Welcome to your workspace": "Te damos la bienvenida a tu espacio de trabajo",
  "Tasks to do": "Tareas pendientes",
  "Tasks completed": "Tareas completadas",
  "Puzzle drafts": "Borradores de problemas",
  "Open my task stash": "Abrir mis tareas guardadas",
  "Make a puzzle": "Crear un problema",
  "Today's maker checklist": "Lista de tareas del creador para hoy",
  "Choose one puzzle idea": "Elige una idea para un problema",
  "Pick a clear tactical theme.": "Elige un tema táctico claro.",
  "Write the solution": "Escribe la solución",
  "Include the opponent's best reply.": "Incluye la mejor respuesta del rival.",
  "Check every move": "Comprueba cada jugada",
  "Ask a reviewer to verify legality.": "Pide a un revisor que compruebe que todas las jugadas sean legales.",
  "How the maker job works": "Cómo funciona el trabajo de creador",
  "Build an original puzzle and explain the idea.": "Crea un problema original y explica la idea.",
  "Check the position, side to move, and full line.": "Comprueba la posición, quién mueve y toda la variante.",
  "Export your draft for a MaxChess editor to review.": "Exporta tu borrador para que lo revise un editor de MaxChess.",
  "Choose a small task and mark it complete when you finish.": "Elige una tarea pequeña y márcala como completada cuando termines.",
  "Add a task": "Añadir una tarea",
  "What needs doing?": "¿Qué hay que hacer?",
  "Add to my stash": "Añadir a mis tareas",
  "Puzzle maker studio": "Estudio de creación de problemas",
  "Create a draft for review. You can enter a FEN and the intended move line.": "Crea un borrador para revisión. Puedes introducir un FEN y la variante de jugadas prevista.",
  "Puzzle theme": "Tema del problema",
  "Mate in 1": "Mate en 1",
  "Mate in 2": "Mate en 2",
  "Mate in 3+": "Mate en 3 o más",
  "Fork": "Horquilla",
  "Pin": "Clavada",
  "Skewer": "Enfilada",
  "Discovered attack": "Ataque descubierto",
  "Zwischenzug (in-between move)": "Zwischenzug (jugada intermedia)",
  "Deflection": "Desviación",
  "Decoy": "Señuelo",
  "Endgame": "Final",
  "Defensive move": "Jugada defensiva",
  "Difficulty": "Dificultad",
  "Beginner": "Principiante",
  "Easy": "Fácil",
  "Choose your notation sheet": "Elige tu hoja de notación",
  "Sheet style": "Estilo de hoja",
  "Classic Game Scoresheet": "Hoja clásica de anotación de partidas",
  "Rapid & Blitz Scoresheet": "Hoja de anotación para rápidas y blitz",
  "Lesson & Game Analysis": "Análisis de lecciones y partidas",
  "Puzzle Solver Worksheet": "Hoja de resolución de problemas",
  "Tournament Round Record": "Registro de rondas del torneo",
  "Opening Explorer": "Explorador de aperturas",
  "Session name": "Nombre de la sesión",
  "Print this sheet": "Imprimir esta hoja",
  "Export session (.txt)": "Exportar sesión (.txt)",
  "Save on this device": "Guardar en este dispositivo",
  "Clear this sheet": "Borrar esta hoja",
  "Your work stays in this browser unless you export it.": "Tu trabajo permanece en este navegador a menos que lo exportes.",
  "Record a complete game move by move.": "Registra una partida completa, jugada por jugada.",
  "Date": "Fecha",
  "Event / location": "Evento / lugar",
  "Result": "Resultado",
  "Choose result": "Elegir resultado",
  "1-0 White wins": "1-0 Ganan las blancas",
  "0-1 Black wins": "0-1 Ganan las negras",
  "½-½ Draw": "½-½ Tablas",
  "Unfinished": "Sin terminar",
  "Notes / key moments": "Notas / momentos clave",
  "Next practice goal": "Próximo objetivo de práctica",
  "MaxChess notation reminder: write moves in algebraic notation (SAN). Example: 1. e4 e5 2. Nf3 Nc6.": "Recordatorio de notación de MaxChess: escribe las jugadas en notación algebraica (SAN). Ejemplo: 1. e4 e5 2. Nf3 Nc6.",
  "MaxChess notation key": "Guía de notación de MaxChess",
  "Piece letters": "Letras de las piezas",
  "King": "Rey",
  "Queen": "Dama",
  "Rook": "Torre",
  "Bishop": "Alfil",
  "Knight": "Caballo",
  "Pawns have no letter.": "Los peones no tienen letra.",
  "Moves & outcomes": "Jugadas y resultados",
  "capture": "captura",
  "check": "jaque",
  "checkmate": "jaque mate",
  "promotion to queen.": "promoción a dama.",
  "Special moves": "Jugadas especiales",
  "kingside castle": "enroque corto",
  "queenside castle": "enroque largo",
  "en passant.": "al paso.",
  "Move annotations": "Anotaciones de jugadas",
  "good": "buena",
  "brilliant": "brillante",
  "mistake": "error",
  "Continue with Lichess": "Continuar con Lichess",
  "Ready to connect.": "Listo para conectar.",
  "Your Lichess password is entered only on lichess.org. InformationBank never receives it.": "Tu contraseña de Lichess se introduce únicamente en lichess.org. InformationBank nunca la recibe."
};
  MESSAGES["es-MX"] = { ...(MESSAGES["es-MX"] || {}), ...SPANISH_WORKSPACE_PHRASES };
  MESSAGES["es"] = { ...(MESSAGES["es"] || {}), ...SPANISH_WORKSPACE_PHRASES };

  // Spanish versions of the published privacy policy and terms paragraphs.
  const SPANISH_LEGAL_PHRASES = {
  "Last updated: November 14, 2026": "Última actualización: 14 de noviembre de 2026",
  "For young players:": "Para los jugadores jóvenes:",
  "1. Information the site may handle": "1. Información que el sitio puede tratar",
  "Account information:": "Información de la cuenta:",
  "Profile and chess information:": "Información del perfil y de ajedrez:",
  "School features:": "Funciones escolares:",
  "Connected Lichess information:": "Información de la conexión con Lichess:",
  "Technical information:": "Información técnica:",
  "2. Why information is used": "2. Por qué se utiliza la información",
  "3. Service providers and third parties": "3. Proveedores de servicios y terceros",
  "4. Public and shared information": "4. Información pública y compartida",
  "5. Account closure and deletion": "5. Cierre y eliminación de cuentas",
  "6. Security and retention": "6. Seguridad y conservación de datos",
  "7. Children's privacy": "7. Privacidad de los menores",
  "8. Changes to this policy": "8. Cambios en esta política",
  "9. Questions": "9. Preguntas",
  "1. What MaxChess provides": "1. Qué ofrece MaxChess",
  "2. Accounts and safety": "2. Cuentas y seguridad",
  "Ask a parent or guardian for help with account setup, privacy choices, and connected services.": "Pide ayuda a tu madre, padre o tutor para configurar la cuenta, elegir las opciones de privacidad y conectar servicios.",
  "3. Fair play and respectful conduct": "3. Juego limpio y conducta respetuosa",
  "4. User content": "4. Contenido de los usuarios",
  "5. Third-party services": "5. Servicios de terceros",
  "6. Free service": "6. Servicio gratuito",
  "7. Availability, changes, and account restrictions": "7. Disponibilidad, cambios y restricciones de cuenta",
  "8. Disclaimers and limits": "8. Exenciones y límites de responsabilidad",
  "9. Changes to these terms": "9. Cambios en estas condiciones",
  "10. Questions": "10. Preguntas",
  "This policy explains how MaxChess handles information when you use the MaxChess website at themaxchessss.github.io . MaxChess is intended to provide free online chess features. This page describes the practices visible in the site's published code; not every feature may be available to every visitor.": "Esta política explica cómo MaxChess trata la información cuando utilizas el sitio web de MaxChess en themaxchessss.github.io. MaxChess tiene como objetivo ofrecer funciones gratuitas de ajedrez en línea. Esta página describe las prácticas que se pueden observar en el código publicado del sitio; es posible que no todas las funciones estén disponibles para todos los visitantes.",
  "Information may be used to sign players in, operate chess games, save game state and progress, show profiles and ratings, support tournaments and school features, connect optional third-party services, protect the site, and diagnose problems.": "La información puede utilizarse para iniciar sesión, gestionar partidas de ajedrez, guardar el estado y el progreso de las partidas, mostrar perfiles y puntuaciones, ofrecer funciones de torneos y escuelas, conectar servicios opcionales de terceros, proteger el sitio y diagnosticar problemas.",
  "The website is published through GitHub Pages. The site uses Supabase for database and authentication functions, including storing player account and MaxChess game information as described above. Some optional account-closure email code can use Resend if the site owner has configured it. These providers process information under their own terms and privacy practices. MaxChess does not control their independent services.": "El sitio web se publica mediante GitHub Pages. Utiliza Supabase para las funciones de base de datos y autenticación, incluido el almacenamiento de cuentas de jugadores e información de partidas de MaxChess, como se describe anteriormente. Algunas funciones opcionales de cierre de cuenta pueden utilizar Resend para enviar códigos por correo electrónico si el propietario del sitio lo ha configurado. Estos proveedores tratan la información conforme a sus propias condiciones y prácticas de privacidad. MaxChess no controla sus servicios independientes.",
  "If you choose to connect Lichess, information is also handled by Lichess under its own policies. Do not connect an account unless you and your parent or guardian understand the permissions requested.": "Si decides conectar Lichess, Lichess también tratará información conforme a sus propias políticas. No conectes una cuenta a menos que tú y tu madre, padre o tutor comprendan los permisos solicitados.",
  "Information displayed in public profiles, leaderboards, tournaments, or other public-facing features may be visible to other visitors. School features may show selected player information to the teacher who owns a class. Avoid entering information you would not want other people to see.": "La información que aparece en perfiles públicos, clasificaciones, torneos u otras funciones públicas puede ser visible para otros visitantes. Las funciones escolares pueden mostrar determinada información de los jugadores al profesor responsable de una clase. Evita introducir información que no quieras que otras personas vean.",
  "The currently published account-closure function does not perform a complete permanent deletion of every record. It attempts to remove certain profile, matchmaking, friendship, and tournament-participant records, ends active games, and disables sign-in by placing a long-duration ban on the authentication account. Game records and some other records may remain. A connected Lichess token may also remain because the authentication account is disabled rather than fully deleted.": "La función de cierre de cuenta publicada actualmente no elimina de forma completa y permanente todos los registros. Intenta eliminar determinados registros de perfil, emparejamientos, amistades y participantes de torneos, finaliza las partidas activas e impide iniciar sesión aplicando una suspensión de larga duración a la cuenta de autenticación. Los registros de partidas y algunos otros datos pueden permanecer. También puede permanecer un token de Lichess conectado, ya que la cuenta de autenticación se desactiva en lugar de eliminarse por completo.",
  "For that reason, do not interpret the site's account-closure feature as a guarantee that all personal information is erased. A parent or guardian should contact the site owner to ask about a specific data request. Do not post private account details in a public issue or report.": "Por ese motivo, no interpretes la función de cierre de cuenta del sitio como una garantía de que se haya borrado toda la información personal. Tu madre, padre o tutor debe ponerse en contacto con el propietario del sitio para consultar una solicitud de datos concreta. No publiques datos privados de la cuenta en un informe o incidencia pública.",
  "MaxChess uses access controls in its database and server-side functions for some sensitive operations. No website or internet transmission can be guaranteed completely secure. Information may be kept for as long as needed to operate the service, maintain records, resolve disputes, or meet legal and security needs. Exact retention periods have not been published.": "MaxChess utiliza controles de acceso en su base de datos y funciones del servidor para algunas operaciones sensibles. Ningún sitio web ni transmisión por internet puede garantizar una seguridad absoluta. La información puede conservarse durante el tiempo necesario para prestar el servicio, mantener registros, resolver disputas o atender necesidades legales y de seguridad. No se han publicado plazos exactos de conservación.",
  "MaxChess may be used by young chess players. A parent or guardian should supervise account creation and use, review connected-service permissions, and help with privacy or deletion requests. The site should not be used to submit sensitive personal information. This policy is not a statement that MaxChess has completed any particular child-privacy legal compliance review.": "MaxChess puede ser utilizado por jóvenes ajedrecistas. Una madre, padre o tutor debe supervisar la creación y el uso de las cuentas, revisar los permisos de los servicios conectados y ayudar con las solicitudes de privacidad o eliminación. No se debe utilizar el sitio para enviar información personal sensible. Esta política no afirma que MaxChess haya completado una revisión legal específica sobre el cumplimiento de las normas de privacidad infantil.",
  "This policy may be updated as MaxChess changes. The date at the top indicates the latest revision. Please review it periodically with a parent or guardian.": "Esta política puede actualizarse a medida que MaxChess evolucione. La fecha que aparece al principio indica la última revisión. Revísala periódicamente con tu madre, padre o tutor.",
  "For privacy questions or requests, ask a parent or guardian to contact the MaxChess site owner through a contact method they have independently verified. Do not send passwords, access tokens, or other secrets.": "Para consultas o solicitudes sobre privacidad, pide a tu madre, padre o tutor que se ponga en contacto con el propietario del sitio MaxChess mediante un método de contacto que haya verificado de forma independiente. No envíes contraseñas, tokens de acceso ni otros datos secretos.",
  "These terms apply to your use of the MaxChess website at themaxchessss.github.io . By using MaxChess, you agree to follow these terms. If you do not agree, do not use the site.": "Estas condiciones se aplican al uso del sitio web de MaxChess en themaxchessss.github.io. Al utilizar MaxChess, aceptas cumplir estas condiciones. Si no estás de acuerdo, no utilices el sitio.",
  "MaxChess is a free online chess website. Features may include chess games, player profiles, ratings, tournaments, puzzles, school tools, and optional connections to third-party chess services. Features may change, be unavailable, or be discontinued. MaxChess does not promise uninterrupted access or that every feature will always work on every device.": "MaxChess es un sitio web gratuito de ajedrez en línea. Sus funciones pueden incluir partidas de ajedrez, perfiles de jugadores, puntuaciones, torneos, problemas, herramientas escolares y conexiones opcionales con servicios de ajedrez de terceros. Las funciones pueden cambiar, no estar disponibles o dejar de ofrecerse. MaxChess no garantiza un acceso ininterrumpido ni que todas las funciones funcionen siempre en todos los dispositivos.",
  "Do not cheat, use unauthorized assistance in games where it is prohibited, manipulate ratings or tournament results, harass other players, threaten people, post unlawful or harmful content, or disrupt other people's use of MaxChess. Follow the rules of any tournament, class, or event you join.": "No hagas trampas, no utilices ayuda no autorizada en partidas donde esté prohibida, no manipules puntuaciones ni resultados de torneos, no acoses a otros jugadores, no amenaces a nadie, no publiques contenido ilegal o dañino ni interfieras en el uso de MaxChess por parte de otras personas. Sigue las reglas de los torneos, clases o eventos en los que participes.",
  "You are responsible for content you submit, such as a username, profile information, or messages where those features are available. Do not submit another person's private information or content you do not have permission to use. You allow MaxChess to store and display submitted content as needed to operate the feature in which you submitted it. This does not transfer ownership of your original content to MaxChess.": "Eres responsable del contenido que envíes, como tu nombre de usuario, la información de tu perfil o los mensajes, cuando esas funciones estén disponibles. No envíes información privada de otra persona ni contenido que no tengas permiso para utilizar. Autorizas a MaxChess a almacenar y mostrar el contenido enviado en la medida necesaria para ofrecer la función en la que lo compartiste. Esto no transfiere a MaxChess la propiedad de tu contenido original.",
  "Some features may rely on services such as GitHub Pages, Supabase, or an optional Lichess connection. Third-party services have their own terms, privacy policies, availability, and security practices. MaxChess is not responsible for services it does not operate. Connecting a third-party account is optional; review the permissions and third-party terms first.": "Algunas funciones pueden depender de servicios como GitHub Pages, Supabase o una conexión opcional con Lichess. Los servicios de terceros tienen sus propias condiciones, políticas de privacidad, disponibilidad y prácticas de seguridad. MaxChess no es responsable de los servicios que no opera. Conectar una cuenta de terceros es opcional; revisa primero los permisos y las condiciones del tercero.",
  "MaxChess is intended to provide its core chess experience free of charge. The site may change its features or operating arrangements, but these terms do not require you to buy a subscription to use the free features described here.": "MaxChess tiene como objetivo ofrecer su experiencia principal de ajedrez sin costo. El sitio puede cambiar sus funciones o su forma de operar, pero estas condiciones no te exigen comprar una suscripción para utilizar las funciones gratuitas descritas aquí.",
  "MaxChess is provided on an “as available” basis. The site may be updated, paused, or discontinued. Access may be limited or suspended when reasonably necessary to protect players, enforce these terms, or secure the service. Where practical, the site owner may provide notice, but uninterrupted service or advance notice is not guaranteed.": "MaxChess se ofrece según su disponibilidad. El sitio puede actualizarse, ponerse en pausa o dejar de funcionar. El acceso puede limitarse o suspenderse cuando sea razonablemente necesario para proteger a los jugadores, aplicar estas condiciones o mantener la seguridad del servicio. Cuando sea posible, el propietario del sitio podrá avisar con antelación, pero no se garantiza un servicio ininterrumpido ni un aviso previo.",
  "To the extent permitted by applicable law, MaxChess is provided without guarantees that it will be error-free, continuously available, or suitable for every purpose. Nothing in these terms removes rights or protections that cannot legally be excluded or limited. Parents and guardians should supervise children's use of online services.": "En la medida permitida por la legislación aplicable, MaxChess se ofrece sin garantías de que esté libre de errores, disponible continuamente o sea adecuado para todos los fines. Nada de estas condiciones elimina derechos o protecciones que legalmente no puedan excluirse ni limitarse. Las madres, los padres y los tutores deben supervisar el uso que los menores hacen de los servicios en línea.",
  "These terms may be updated as MaxChess changes. The date at the top indicates the latest revision. Continued use after an update means you accept the revised terms to the extent permitted by law. Review changes with a parent or guardian.": "Estas condiciones pueden actualizarse a medida que MaxChess evolucione. La fecha que aparece al principio indica la última revisión. Seguir utilizando el sitio después de una actualización significa que aceptas las condiciones revisadas, en la medida permitida por la ley. Revisa los cambios con tu madre, padre o tutor.",
  "For questions about these terms, ask a parent or guardian to contact the MaxChess site owner through a contact method they have independently verified. Do not send passwords or access tokens.": "Para consultar estas condiciones, pide a tu madre, padre o tutor que se ponga en contacto con el propietario del sitio MaxChess mediante un método de contacto que haya verificado de forma independiente. No envíes contraseñas ni tokens de acceso."
};
  MESSAGES["es-MX"] = { ...(MESSAGES["es-MX"] || {}), ...SPANISH_LEGAL_PHRASES };
  MESSAGES["es"] = { ...(MESSAGES["es"] || {}), ...SPANISH_LEGAL_PHRASES };

  MESSAGES["es"] = { ...MESSAGES["es-MX"], ...(MESSAGES["es"] || {}) };

  function translateString(value) {
    if (currentLanguage === "en") return value;
    const dictionary = MESSAGES[currentLanguage] || {};
    const trimmed = value.trim();
    const exact = dictionary[trimmed] || Object.entries(dictionary).find(([key]) => key.toLocaleLowerCase() === trimmed.toLocaleLowerCase())?.[1];
    if (exact) {
      let translated = exact;
      if (trimmed === trimmed.toLocaleUpperCase()) translated = exact.toLocaleUpperCase();
      else if (trimmed[0] === trimmed[0].toLocaleUpperCase()) translated = exact.charAt(0).toLocaleUpperCase() + exact.slice(1);
      return value.replace(trimmed, translated);
    }
    const words = WORD_DICTIONARIES[currentLanguage] || {};
    let phraseTranslated = value;
    const phraseKeys = Object.keys(dictionary).filter(key => key.includes(" ")).sort((a, b) => b.length - a.length);
    for (const phrase of phraseKeys) {
      const pattern = new RegExp(phrase.replace(/ /g, "\\s+"), "gi");
      phraseTranslated = phraseTranslated.replace(pattern, match => {
        const replacement = dictionary[phrase];
        if (match === match.toLocaleUpperCase()) return replacement.toLocaleUpperCase();
        if (match[0] === match[0].toLocaleUpperCase()) return replacement.charAt(0).toLocaleUpperCase() + replacement.slice(1);
        return replacement;
      });
    }
    return phraseTranslated.replace(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu, token => {
      const translated = words[token.toLocaleLowerCase()];
      if (!translated) return token;
      if (token === token.toUpperCase()) return translated.toLocaleUpperCase();
      if (token[0] === token[0].toLocaleUpperCase()) return translated.charAt(0).toLocaleUpperCase() + translated.slice(1);
      return translated;
    });
  }

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  const lastTranslatedText = new WeakMap();
  const lastTranslatedAttrs = new WeakMap();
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
    if (parent.closest("#maxchess-global-language,script,style,noscript,code,pre,textarea,input,[contenteditable='true'],[data-no-translate]")) return;
    const liveText = node.nodeValue;
    const lastRendered = lastTranslatedText.get(node);
    // Page scripts often reuse a text node for changing status messages.
    // If its live value no longer matches our previous translation, it is new source text.
    if (lastRendered !== undefined && liveText !== lastRendered) originalText.set(node, liveText);
    const source = getOriginal(node);
    const trimmed = source.trim();
    if (!trimmed) return;
    const translated = translateString(source);
    if (node.nodeValue !== translated) node.nodeValue = translated;
    lastTranslatedText.set(node, translated);
  }

  function translateAttributes(root) {
    const elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("[aria-label],[title],[placeholder]"));
    const dictionary = MESSAGES[currentLanguage] || {};
    for (const el of elements) {
      if (el.closest && el.closest("#maxchess-global-language")) continue;
      const attrs = ["aria-label", "title", "placeholder"];
      if (el.matches && el.matches('input[type="submit"],input[type="button"],input[type="reset"],button')) attrs.push("value");
      for (const attr of attrs) {
        if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
        let originals = originalAttrs.get(el);
        if (!originals) { originals = {}; originalAttrs.set(el, originals); }
        const liveValue = el.getAttribute(attr);
        let rendered = lastTranslatedAttrs.get(el);
        if (!rendered) { rendered = {}; lastTranslatedAttrs.set(el, rendered); }
        if (!(attr in originals)) originals[attr] = liveValue;
        else if (rendered[attr] !== undefined && liveValue !== rendered[attr]) originals[attr] = liveValue;
        const original = originals[attr];
        const key = original.trim();
        if (key) {
          const translated = translateString(original);
          if (liveValue !== translated) el.setAttribute(attr, translated);
          rendered[attr] = translated;
        }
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
        el.textContent = currentLanguage === "en" ? fallback : dictionary[key] || translateString(fallback);
      }
      for (const attr of ["placeholder", "title", "aria-label"]) {
        const key = el.getAttribute("data-mc-i18n-" + attr);
        if (key && el.hasAttribute(attr)) {
          let originals = originalAttrs.get(el);
          if (!originals) { originals = {}; originalAttrs.set(el, originals); }
          if (!("keyed-" + attr in originals)) originals["keyed-" + attr] = el.getAttribute(attr);
          el.setAttribute(attr, currentLanguage === "en" ? originals["keyed-" + attr] : dictionary[key] || translateString(originals["keyed-" + attr]));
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
    if (selector) selector.setAttribute("aria-label", (MESSAGES[currentLanguage] || {})["Choose a language"] || "Choose a language");
    const dictionary = MESSAGES[currentLanguage] || {};
    const backgroundLabel = document.querySelector("#maxchess-global-language label[for='mc-background-select']");
    const backgroundSelect = document.getElementById("mc-background-select");
    const backgroundUrlInput = document.getElementById("mc-background-url");
    const backgroundUrlButton = document.querySelector("#maxchess-global-language button");
    if (backgroundLabel) backgroundLabel.textContent = "🎨 " + (dictionary["Boardroom vibe"] || "Boardroom vibe");
    if (backgroundSelect) backgroundSelect.setAttribute("aria-label", dictionary["Choose a MaxChess background"] || "Choose a MaxChess background");
    if (backgroundUrlInput) {
      backgroundUrlInput.placeholder = dictionary["Paste a background image link"] || "Paste a background image link";
      backgroundUrlInput.setAttribute("aria-label", dictionary["Paste a direct background image URL"] || "Paste a direct background image URL");
    }
    if (backgroundUrlButton) backgroundUrlButton.textContent = dictionary["Use image link"] || "Use image link";
    try { localStorage.setItem("maxchess_site_language", currentLanguage); } catch (_) {}
    window.dispatchEvent(new CustomEvent("maxchess:languagechange", { detail: { language: currentLanguage } }));
  }

  const BACKGROUND_STYLES = {
    classic: { color: "#0b1220", image: "linear-gradient(145deg,#0b1220,#172536)" },
    midnight: { color: "#081b35", image: "linear-gradient(145deg,#081b35,#142d50,#263c70)" },
    forest: { color: "#10251d", image: "linear-gradient(145deg,#10251d,#214936,#426b45)" },
    royal: { color: "#211438", image: "linear-gradient(145deg,#211438,#40245f,#704080)" },
    light: { color: "#f1eadc", image: "linear-gradient(145deg,#f1eadc,#d9e3eb)" },
    sunset: { color: "#391b3d", image: "radial-gradient(circle at 80% 10%,#ffb45e 0,transparent 34%),linear-gradient(135deg,#391b3d,#9d3f65,#ed8754)" },
    aurora: { color: "#092b35", image: "radial-gradient(ellipse at 15% 15%,#39d6a0 0,transparent 35%),radial-gradient(ellipse at 85% 20%,#6385ff 0,transparent 38%),linear-gradient(145deg,#092b35,#17254c)" },
    ocean: { color: "#073b55", image: "radial-gradient(circle at 75% 15%,#7ee7e8 0,transparent 30%),linear-gradient(145deg,#073b55,#087e9b,#164b78)" },
    candy: { color: "#49214d", image: "radial-gradient(circle at 15% 20%,#ff9acb 0,transparent 30%),radial-gradient(circle at 85% 80%,#8ddcff 0,transparent 35%),linear-gradient(135deg,#49214d,#743e91)" },
    galaxy: { color: "#11112f", image: "radial-gradient(circle at 20% 20%,#a78bfa 0,transparent 24%),radial-gradient(circle at 80% 30%,#60a5fa 0,transparent 28%),linear-gradient(145deg,#11112f,#25134a,#102b50)" },
    emerald: { color: "#073c36", image: "linear-gradient(135deg,#073c36,#087f5b,#70a87f)" },
    graphite: { color: "#202733", image: "linear-gradient(145deg,#202733,#465366,#18212d)" },
    rose: { color: "#47243b", image: "linear-gradient(145deg,#47243b,#a64f78,#f0a6bd)" },
    crimson: { color: "#350d20", image: "linear-gradient(145deg,#350d20,#8b1835,#d44b55)" },
    cobalt: { color: "#071d50", image: "linear-gradient(145deg,#071d50,#174ea6,#4a90e2)" },
    lavender: { color: "#30234e", image: "linear-gradient(145deg,#30234e,#7561a8,#c3b5e8)" },
    copper: { color: "#422313", image: "linear-gradient(145deg,#422313,#a65d2e,#e6a15d)" },
    ice: { color: "#17354a", image: "linear-gradient(145deg,#17354a,#80c8df,#e4f7fb)" },
    lime: { color: "#20320b", image: "linear-gradient(145deg,#20320b,#70a91b,#d0e95a)" },
    cherry: { color: "#4b1027", image: "radial-gradient(circle at 80% 20%,#ff9bb5 0,transparent 32%),linear-gradient(145deg,#4b1027,#a51d4a,#ed6682)" },
    monochrome: { color: "#171717", image: "linear-gradient(145deg,#171717,#555,#b8b8b8)" },
    rainbow: { color: "#35204e", image: "linear-gradient(120deg,#e85d75,#f6bd60,#70c1b3,#5b8def,#9b72cf)" },
    volcano: { color: "#30120d", image: "radial-gradient(circle at 70% 15%,#ffb347 0,transparent 28%),linear-gradient(145deg,#30120d,#8c2f16,#d45a25)" },
    sky: { color: "#17466b", image: "linear-gradient(145deg,#17466b,#72b9e8,#d8f0ff)" }
  };

  function applyBackground(name) {
    const choice = BACKGROUND_STYLES[name] || BACKGROUND_STYLES.classic;
    document.body.style.backgroundColor = choice.color;
    document.body.style.backgroundImage = choice.image;
    document.body.style.backgroundAttachment = "fixed";
    const selector = document.getElementById("mc-background-select");
    if (selector && selector.value !== name) selector.value = name;
    try {
      localStorage.setItem("maxchess_site_background", name);
      localStorage.removeItem("maxchess_site_background_url");
    } catch (_) {}
  }

  function applyBackgroundUrl(rawUrl) {
    let parsed;
    try { parsed = new URL(String(rawUrl || "").trim()); } catch (_) {
      alert("Enter a valid direct image URL beginning with https://");
      return;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      alert("Background links must use http:// or https://");
      return;
    }
    const safeUrl = parsed.href;
    document.body.style.backgroundColor = "#101827";
    document.body.style.backgroundImage = "url(" + JSON.stringify(safeUrl) + ")";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
    try {
      localStorage.setItem("maxchess_site_background_url", safeUrl);
      localStorage.setItem("maxchess_site_background", "custom");
    } catch (_) {}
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

    // Show background choices on every page, including the homepage.
    const backgroundLabel = document.createElement("label");
    backgroundLabel.htmlFor = "mc-background-select";
    backgroundLabel.textContent = "🎨 Boardroom vibe";
    const backgroundSelect = document.createElement("select");
    backgroundSelect.id = "mc-background-select";
    backgroundSelect.setAttribute("aria-label", "Choose a MaxChess background");
    const backgrounds = [
      ["classic", "♟️ Classic arena"],
      ["midnight", "🌌 Midnight blue"],
      ["forest", "🌲 Forest green"],
      ["royal", "👑 Royal purple"],
      ["light", "☀️ Warm light"],
      ["sunset", "🌅 Sunset glow"],
      ["aurora", "✨ Aurora lights"],
      ["ocean", "🌊 Ocean wave"],
      ["candy", "🍬 Candy pop"],
      ["galaxy", "🚀 Galaxy quest"],
      ["emerald", "💎 Emerald hall"],
      ["graphite", "⚡ Graphite tech"],
      ["rose", "🌸 Rose garden"],
      ["crimson", "❤️ Crimson night"],
      ["cobalt", "🔷 Cobalt blue"],
      ["lavender", "🪻 Lavender mist"],
      ["copper", "🟠 Copper glow"],
      ["ice", "🧊 Arctic ice"],
      ["lime", "🍋 Electric lime"],
      ["cherry", "🍒 Cherry pop"],
      ["monochrome", "⚫ Monochrome"],
      ["rainbow", "🌈 Rainbow gradient"],
      ["volcano", "🌋 Volcano"],
      ["sky", "☁️ Clear sky"]
    ];
    for (const [value, name] of backgrounds) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = name;
      backgroundSelect.appendChild(option);
    }
    backgroundSelect.addEventListener("change", () => applyBackground(backgroundSelect.value));
    const backgroundUrlInput = document.createElement("input");
    backgroundUrlInput.id = "mc-background-url";
    backgroundUrlInput.type = "url";
    backgroundUrlInput.placeholder = "Paste a background image link";
    backgroundUrlInput.setAttribute("aria-label", "Paste a direct background image URL");
    const backgroundUrlButton = document.createElement("button");
    backgroundUrlButton.type = "button";
    backgroundUrlButton.textContent = "Use image link";
    backgroundUrlButton.addEventListener("click", () => applyBackgroundUrl(backgroundUrlInput.value));
    backgroundUrlInput.addEventListener("keydown", event => {
      if (event.key === "Enter") applyBackgroundUrl(backgroundUrlInput.value);
    });
    bar.append(backgroundLabel, backgroundSelect, backgroundUrlInput, backgroundUrlButton);
    const style = document.createElement("style");
    style.textContent = "#maxchess-global-language{box-sizing:border-box;position:relative;z-index:25;display:flex;justify-content:flex-end;align-items:center;gap:9px;flex-wrap:wrap;padding:7px max(12px,env(safe-area-inset-right)) 7px max(12px,env(safe-area-inset-left));background:#091321;color:#f5f7fb;border-bottom:1px solid #53647a;font:600 13px/1.35 system-ui,-apple-system,sans-serif}#maxchess-global-language .mc-language-label{letter-spacing:.02em}#maxchess-global-language select{max-width:min(65vw,260px);min-width:145px;padding:7px 10px;border:1px solid #b58a35;border-radius:8px;background:#172536;color:#fff;font:inherit}#maxchess-global-language select:focus-visible,#maxchess-global-language input:focus-visible,#maxchess-global-language button:focus-visible{outline:3px solid #75bfff;outline-offset:2px}#maxchess-global-language input{box-sizing:border-box;width:min(260px,65vw);min-width:145px;padding:7px 10px;border:1px solid #75bfff;border-radius:8px;background:#172536;color:#fff;font:inherit}#maxchess-global-language button{padding:7px 10px;border:1px solid #b58a35;border-radius:8px;background:#b58a35;color:#101827;font:700 13px/1.35 system-ui,-apple-system,sans-serif;cursor:pointer}#pageLanguage,label[for=pageLanguage]{display:none!important}";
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
        if (record.type === "attributes" && record.target && record.target.nodeType === 1) translateAttributes(record.target);
        for (const added of record.addedNodes || []) {
          if (added.nodeType === 3) translateTextNode(added);
          else if (added.nodeType === 1 && !added.closest("#maxchess-global-language")) translateTree(added);
        }
      }
      busy = false;
    });
    observer.observe(document.body, { childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "title", "placeholder", "value"], subtree: true });
  }

  window.MaxChessI18n = {
    languages: LANGUAGES.map(({code,name}) => ({code,name})),
    getLanguage: () => currentLanguage,
    setLanguage: applyLanguage,
    // Pages can opt into stable translation keys with data-mc-i18n.
    translate: (key, fallback) => (MESSAGES[currentLanguage] || {})[key] || translateString(fallback || key)
  };

  function init() {
    addPicker();
    let saved = "en";
    try { saved = localStorage.getItem("maxchess_site_language") || "en"; } catch (_) {}
    applyLanguage(saved);
    let background = "classic";
    let backgroundUrl = "";
    try {
      background = localStorage.getItem("maxchess_site_background") || "classic";
      backgroundUrl = localStorage.getItem("maxchess_site_background_url") || "";
    } catch (_) {}
    if (backgroundUrl) {
      const urlInput = document.getElementById("mc-background-url");
      if (urlInput) urlInput.value = backgroundUrl;
      applyBackgroundUrl(backgroundUrl);
    } else {
      applyBackground(background);
    }
    startObserver();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();