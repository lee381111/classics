/* 🎭 박지원 한문단편선 · 허생과 양반, 시대를 꼬집다 — app logic (100% offline) */
(function () {
  'use strict';

  var PJW = window.PJW || {};
  var PARTS = PJW.PARTS || {};
  var CH = PJW.CHAPTERS || [];
  var CARDS = PJW.CARDS || [];
  var QUIZ = PJW.QUIZ || [];
  var BADGES = PJW.BADGES || [];
  var TOC = PJW.TOC || [];
  var TOC_SECS = PJW.TOC_SECS || [];
  var STRUCT = PJW.STRUCT || null;
  var STATS = PJW.STATS || { tong: '통찰', hae: '해학', ui: '의리', sil: '실용' };
  var STAT_KEYS = ['tong', 'hae', 'ui', 'sil'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"U01":"강원도 정선의 산골 마을 — 관가 창고 앞에 쌓인 곡식 섬들, 눈물짓는 몰락한 양반과 그의 아내, 그 뒤로 눈을 빛내며 다가서는 부자와 기와집, 가을 산과 이끼 낀 담장","U02":"정선 관아 동헌의 뜰 — 붓을 든 군수와 길게 펼쳐진 증서, 향소 오른쪽에 앉은 부자와 아전들 아래에 선 옛 양반, 구경하는 농민과 장인들, 인장을 찍는 붉은 기운, 해 질 녘 기와지붕","U03":"정나라 어느 고을의 밤 — 무너진 성문과 여우 구멍, 동쪽 끝 초가집 창에 비친 등불, 문틈으로 엿보는 다섯 소년의 그림자, 방 안에 앉아 시를 읊는 갓 쓴 선비와 옷고름 고쳐 매는 과부","U04":"들판의 똥구덩이에서 기어 나온 선비가 큰 호랑이 앞에 엎드려 절하는 밤 풍경 — 황금빛 눈을 번뜩이는 범, 뒷산의 달과 소나무, 멀리 아침 밭을 갈러 오는 농부와 소","U05":"한양 광통교 위 — 다리 난간에 기대어 이야기를 나누는 해진 갓의 세 걸인, 다리 아래로 흐르는 냇물과 시전의 천막과 포목, 아이들이 노는 저잣거리, 봄 햇볕","U06":"한양의 한 방 — 창을 활짝 열어 바람이 드는 저녁, 흰 눈썹이 긴 작은 노인이 팔뚝을 걷고 밥상을 받고, 앳된 젊은이가 웃으며 마주 앉아 있고, 촛불과 책과 악기들이 어둠 속에 놓여 있다","U07":"수표교 다리 아래와 서쪽 교외의 무덤 사이 — 거적에 싸인 시체를 조용히 짊어지고 가는 힘없는 거지의 뒷모습, 다리 위에서 이를 지켜보는 한 집 주인, 개 짖는 마을 초가와 어슴푸레한 새벽","U08":"종본탑 동쪽의 아침 — 흙벽과 볏짚 지붕의 낮은 집 앞, 흙 삼태기를 멘 노인이 동네 길을 걷고, 멀리 기름진 배추밭과 무밭, 기와지붕 너머로 솟은 탑과 맑은 하늘","U09":"일본 대판의 바닷가 누각 — 붓을 든 젊은 역관이 평상에 쌓인 수전과 화축에 시를 써 내려가고, 그를 둘러싼 승려와 귀족들, 멀리 바다를 건너는 사신의 배와 돛, 붉은 노을","U10":"금강산 선암의 가을 — 깎아지른 절벽 끝의 작은 암자, 철줄을 잡고 오르는 길, 빈 방 안의 작은 구리 부처와 신 두 짝, 단풍과 상록수, 만 이천 봉우리와 소나무 숲","U11":"경상도 안의 현아의 새벽 — 동헌 마루 앞에서 소곤거리는 아전들, 촛불 아래 깨어난 현감, 마당 너머로 보이는 함양 길, 뽕나무와 담장, 푸른 새벽 하늘과 닭 울음","U12":"남산 밑 묵적골의 초가 — 우물가 해묵은 은행나무 아래 사립문, 비바람을 가리지 못하는 지붕, 방석에 앉아 책을 읽는 젊은 선비와 바느질하는 아내, 멀리 한양 성곽과 종로 네거리","U13":"안성 장터의 창고 앞 — 과일 섬들과 대추·밤·감·귤이 쌓인 광주리, 값을 적은 패와 저울을 든 장사들, 멀리 제주 바다의 말과 갈대와 망건, 바람에 나부끼는 장삿배의 돛","U14":"바닷가 밤 — 횃불 아래 바닷물에 떠 있는 돈 실은 배와 붉은 깃발, 절하며 모여든 도적들, 멀리 변산의 검은 능선과 초승달, 잔잔한 물결과 모래사장","U15":"푸른 섬의 들판 — 황금빛으로 익은 곡식밭과 한 줄기에 아홉 이삭, 나무로 지은 집과 대 울타리, 배를 타고 떠나는 선비의 뒷모습, 바다 건너 은빛 물결과 흰 구름","U16":"남산 밑 오막살이의 겨울 저녁 — 우물가에서 빨래하는 노파, 책을 덮은 허생과 술잔, 문 밖에서 뒷들창으로 달아나는 장군의 그림자, 기와 담장 너머 보이는 남산과 눈 내린 소나무"};
  var AUDIO_TEXT = {"U01_1":"양반 양반 하더니 그 양반이란 것은 결국 한 푼 값어치도 못 하는 것이 아니겠어요.","U01_2":"소인은 이미 양반을 팔아 관곡을 갚았으니, 이제 그 마을 부자가 바로 양반이옵니다.","U02_1":"양반이 겨우 이것뿐입니까? 양반은 신선 같다고 들었는데, 정말 이렇다면 너무 손해가 아니옵니까?","U02_2":"그만두시오, 그만두시오. 맹랑하구려. 당신네들은 나를 도둑놈이 되라고 하는군요.","U03_1":"오랫동안 선생의 덕을 사모하였습니다. 오늘 밤은 선생님께서 글 읽으시는 목소리를 듣고 싶습니다.","U03_2":"여우가 천 년을 묵으면 사람을 닮는다니, 저것은 틀림없이 여우가 북곽 선생을 흉내 낸 것입니다.","U04_1":"유는 곧 아첨이라는 말이라더니 과연 그렇구나. 네가 평소 천하의 나쁜 이름을 모두 모아 내게 덧붙이더니 이제 아첨하는구나.","U04_2":"하늘이 비록 높다 하되 머리를 어찌 안 굽히며, 땅이 비록 두텁다 한들 발을 어찌 안 디디랴.","U05_1":"칭찬하려거든 먼저 꾸짖고, 기쁨을 보이려거든 먼저 노여움으로 밝히라 하였습니다.","U05_2":"내 한평생 벗이 하나도 없을지언정, 너희들 말 같은 군자의 사귐은 하지 않겠다.","U06_1":"주인은 즐겁게 놀자는데, 너는 어째서 성난 꼴을 하고 있느냐.","U06_2":"나 자신보다 더 두려운 것은 없소. 내 오른쪽 눈은 용이고 왼쪽 눈은 범이며, 혀 밑에는 도끼를 간직했소.","U07_1":"나는 나를 해치려는 자들을 피해 온 것이지, 감히 도적질을 하러 온 것이 아닙니다.","U07_2":"나는 소인일세. 장자의 마음에 상처를 주었으니, 앞으로 무슨 면목으로 그대를 보겠는가.","U08_1":"이익으로 사귀는 것은 계속되기 어렵고, 아첨으로 사귀는 것도 오래가지 않는 법이지.","U08_2":"목구멍에 내려가면 나물이나 고기나 마찬가지로 배부른데, 왜 맛있는 것만 가리겠소?","U09_1":"운아 선생이야말로 나라에 둘도 없는 선비입니다.","U09_2":"내가 어찌 이 세상에 오래 머물 수 있겠는가.","U10_1":"그는 평범한 사람이오. 다만 밥 먹는 것을 못 보았을 뿐이오.","U10_2":"벽곡하는 사람이 꼭 신선이라고 할 수는 없다. 그는 아마도 뜻을 얻지 못해 울적하게 산 사람일 것이다.","U11_1":"전날 바느질한 옷들은 누구의 몸에 맞게 한 것이며 누구의 옷이라 불렀던 것입니까? 저는 처음 지은 옷을 지키겠습니다.","U11_2":"열은 열이지만 어찌 지나치지 않은가. 성복하고도 죽지 못한 것은 장사할 일이 남았기 때문이었다.","U12_1":"아아, 애석하구나. 내 글 읽기는 십 년을 기약했는데 이제 겨우 칠 년만 지났구나.","U12_2":"남에게 무엇을 요구하는 자는 반드시 뜻을 과장하여 신의를 내세우고, 얼굴빛이 부끄럽고 말이 거듭되나니, 저 손님은 말이 간단하고 눈가짐이 오만하며 얼굴에 부끄러운 빛이 없었소.","U13_1":"겨우 만금으로 한 나라의 시장을 기울였으니, 이 나라의 얕고 깊음을 짐작할 수 있구나.","U13_2":"몇 해만 있으면 온 나라 사람들이 머리를 싸지 못할 것이다.","U14_1":"덕만 있으면 사람은 저절로 찾아드는 것이니, 나는 오히려 내 덕이 없음을 걱정할지언정 사람이 없음을 무슨 걱정으로 하겠소.","U14_2":"천 명이 돈 천 냥을 나누면 한 사람에 한 냥뿐이오. 그럼 너희에게 아내가 있소? 밭은 있소?","U15_1":"이제야 내가 조금 시험해 보았구나.","U15_2":"아이가 숟가락을 잡으면 오른손으로 쥐기를 가르치고, 하루 먼저 났어도 먼저 먹는 것을 사양하게 하라.","U16_1":"재물로써 얼굴빛을 좋게 꾸미는 것은 그대들이나 할 일이지. 만금이 아무리 중한들 어찌 도를 살찌게 한단 말요.","U16_2":"밤이 짧고 말이 길어 듣기에 늦었소. 그대는 지금 무슨 벼슬이오?"};

  var CAT_NAME = { P1: '양반과 허례를 꼬집다', P2: '사람의 값, 노동과 재주', P3: '허생과 시장의 지혜', I: '핵심 개념' };
  var PART_ICON = { P1: '🎭', P2: '🪶', P3: '💰' };
  var CHIP_BASE = { all: '전체', P1: '🎭 양반과 허례를 꼬집다', P2: '🪶 사람의 값, 노동과 재주', P3: '💰 허생과 시장의 지혜', I: '🧭 개념' };
  var DEFAULT_NAME = '시대를 꼬집어 읽는 이';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'pjw.progress', read: 'pjw.read', quiz: 'pjw.quiz', quizWrong: 'pjw.quizWrong',
    badges: 'pjw.badges', certName: 'pjw.certName', certDate: 'pjw.certDate', sound: 'pjw.sound'
  };

  /* ── storage (with in-memory fallback when localStorage is blocked) ── */
  var mem = {};
  function lsGet(k) {
    try { var v = localStorage.getItem(k); if (v != null) return v; } catch (e) {}
    return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null;
  }
  function lsSet(k, v) { mem[k] = String(v); try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsDel(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }
  function jget(k, def) {
    var v = lsGet(k); if (v == null) return def;
    try { var o = JSON.parse(v); return o == null ? def : o; } catch (e) { return def; }
  }
  function jset(k, v) { lsSet(k, JSON.stringify(v)); }

  function loadQuiz() {
    var ans = jget(K.quiz, {});
    if (!ans || typeof ans !== 'object' || Array.isArray(ans)) ans = {};
    var wrong = jget(K.quizWrong, []);
    if (!Array.isArray(wrong)) wrong = [];
    wrong = wrong.filter(function (id) { return !!QUIZ_BY[id]; });
    return { ans: ans, wrong: wrong };
  }
  function saveQuiz() { jset(K.quiz, S.quiz.ans); jset(K.quizWrong, S.quiz.wrong); }
  function getStr(k) { var v = jget(k, ''); return typeof v === 'string' ? v : ''; }

  var S = { prog: {}, read: {}, quiz: { ans: {}, wrong: [] }, badges: {}, certName: '', certDate: '', sound: true };
  function loadState() {
    var p = jget(K.prog, {}); S.prog = (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
    var r = jget(K.read, {}); S.read = (r && typeof r === 'object' && !Array.isArray(r)) ? r : {};
    S.quiz = loadQuiz();
    var b = jget(K.badges, {}); S.badges = (b && typeof b === 'object' && !Array.isArray(b)) ? b : {};
    S.certName = getStr(K.certName);
    S.certDate = getStr(K.certDate);
    S.sound = lsGet(K.sound) !== '0';
  }

  var ui = { tab: 'hub', part: 'P1', filter: 'all', chapMode: 'all' };
  var play = null;
  var quizRun = null;

  /* ── helpers ─────────────────────────────── */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function hide(el, h) { if (!el) return; if (h) el.hidden = true; else el.hidden = false; }
  /* ── 한자 → 한글 한자음 (모든 한자 밑에 표기 · 두음법칙 반영) ── */
  var HJR = (function () {
    var src = '一일三삼上상不불且차世세並병中중主주之지乎호乘승九구也야井정人인以이休휴伯백來래偃언免면入입六륙其기冥명冰빙出출刀도刃인分분則즉勝승化화北북匠장厚후去거口구古고可가同동名명君군吾오周주呴구和화哀애哉재唯유喜희喻유在재地지均균坐좌塗도墮타夏하外외夢몽大대天천夫부好호如여妻처子자孰숙安안官관室실害해容용寇구寢침實실寧녕封봉將장尾미山산巨거己기已이帝제庖포弔조形형往왕待대後후得득從종御어徹철心심必필志지忘망怒노恢회惠혜惼편意의應응我아或혹所소手수技기拘구文문方방於어日일明명昔석是시時시曳예有유朝조木목未미栩우梁량樂락歌가正정此차死사氣기水수江강沫말河하況황泉천洴병海해涸학湖호澼벽濕습濟제濠호濡유濮복火화為위無무然연煎전爲위物물猴후猶유獨독生생用용留류異이皆개盆분相상矣의知지神신秋추窮궁筌전箕기篤독精정糟조絖광縣현者자而이耳이聖성聰총聲성職직聽청肢지胡호能능膏고臣신自자至지與여舟주船선若약莊장莫막萬만藏장藥약處처虛허虧휴蛙와蝶접蟲충術술見견解해觸촉言언語어論론謂위讀독財재貴귀踞거身신辯변逍소通통進진遊유道도遙요適적鏡경鑑감間간陸륙集집雖수離리靜정非비順순養양餘여骨골體체魄백魚어鯈수鯤곤鳥조鵬붕鶴학黜출鼓고齊제齋재龍룡龜귀七칠丈장乃내亡망似사傷상儵숙充충全전務무南남友우善선嘗상央앙存존它타宗종尻고師사常상德덕忽홀思사息식情정惡악才재故고曰왈望망沌돈混혼渻성渾혼焉언王왕竅규符부紀기脊척衛위視시試시變변迎영達달鑿착長장雞계食식首수駘태鬥두鳴명騈변拇무馬마蹄제胠거篋협宥유運운刻각繕선性성田전庚경桑상楚초徐서鬼귀陽양寓우讓양盜도跖척說설劍검漁어父부列렬禦어下하內내篇편雜잡丘구久구亂란事사二이五오亦역仁인今금介개伏복何하余여作작使사侈치侯후俗속保보倪예偏편備비儃단兒아八팔公공共공兵병具구冠관冬동函함初초前전剔척加가動동勞로匡광匱궤十십博박卮치危위厭염及급反반取취受수右우吞탄告고味미呼호命명哭곡問문喪상喫끽嗄사嗌익嗚오嗥호嚴엄囊낭四사因인固고國국垂수埴식堊악士사壽수多다失실奪탈女녀始시威위媒매學학宇우守수宙주定정寒한察찰尊존尸시屎시履리左좌巾건市시平평年년幾기庶서弊폐強강影영彼피復복恐공恬념患환悲비惑혹惜석愈유慎신憂우憊비成성戰전扃경抱포指지捧봉掜예探탐揖읍握악揭게搖요擊격擔담攝섭收수效효敖오敗패敢감敬경數수斂렴料료斤근斬참斲착斷단施시旁방旦단旬순易이星성春춘書서曼만月월服복朱주東동枝지案안桔길械기棺관槔고槨곽機기欲욕歲세歸귀每매毛모氏씨民민求구汝여決결治치法법流류浮부淡담淫음深심清청溺닉滅멸滑활漫만灸구烏오燒소爨찬爭쟁狗구狶희獲획獸수玄현玉옥珠주璣기璧벽瓦와甓벽由유畫화疣우疾질病병瘦수發발白백百백皮피盈영盛성盡진監감目목直직眇묘真진瞚순矉빈矩구短단石석碭탕礴박稊제稗패種종穿천突돌竊절立립竭갈端단競경笑소粹수純순終종絕절絺치緘함編편縢등繡수繩승續속罔망罟고美미羞수義의翹교翼익耕경聞문肝간肺폐胸흉脛경臝라致치舉거舍사舛천般반色색芻추苦고草초葛갈葬장蒙몽蓬봉蔽폐蕩탕藉자蘇소蘧거虎호蝸와螻루蟻의蠅승蠻만行행衍연衣의襲습西서規규親친角각詬구誅주誠성諸제譴견譽예豈기象상負부貧빈質질贅췌走주趨추足족踐천車차載재辰신送송逐축連련過과遠원遭조遷천邪사郢영郤극郭곽醜추里리重중鉤구鐍굴門문閉폐開개附부除제陳진雒낙雪설雲운霜상響향領령頭두頸경顰빈風풍飲음駁박駒구高고鬚수鬢빈鬱울魏위鳧부鳶연鼻비齎재齕흘老로令령企기侮모信신倚의傾경先선光광兩량兮혜凶흉利리剛강力력功공勇용千천又우各각合합含함咎구器기圖도土토埏연執집堂당堅견塵진太태奇기奧오妄망妖요妙묘姓성孔공字자寂적富부寡과寥요寵총小소少소尚상尤우居거層층希희廢폐建건式식弓궁弱약張장徒도微미怨원悠유悶민愛애戶호拔발持지挫좌揣췌損손改개政정教교斯사新신既기晩만智지曲곡末말枉왕枯고柔유根근棄기極극槁고樸박次차歙흡止지武무殆태殺살母모毫호汎범沖충淳순淵연滿만烹팽牖유牝빈甚심畏외畜휵當당益익盲맹祥상禍화福복積적空공窪와紛분累루細세經경缺결脆취臺대芸운衆중觀관諾낙谷곡貨화費비賢현起기輕경輻복轂곡轍철辱욕迷미迹적退퇴遂수遺유金금銳예鎮진隅우雄웅雌자難난音음饑기驕교驚경鮮선云운交교享향亭정什십代대伐벌佐좌佳가修수倉창倍배僞위儉검儼엄兆조克극兌태兕시制제割할勢세勤근勿물卻각召소司사吹취嗇색垢구基기塞색壯장夷이夸과奈내奉봉契계奢사妨방嬰영孝효孩해孫손宜의客객宰재家가寄기寶보寸촌專전尺척屈굴屬속川천巧교帶대廣광彌미彰창徑경徙사忌기忠충恃시恍황惚홀惟유愚우慈자慧혜懷회懼구戎융抑억抗항拙졸拱공推추搏박攻공救구散산敦돈敵적旣기早조昏혼昧매普보曠광朘최本본果과柢저棘극楗건榮영橐탁歔허殃앙毒독比비沒몰泊박泣읍注주泰태活활涉섭淸청渙환滋자熙희熱열營영爽상牡모牢뢰犬견狂광狎압獵렵珞락琭록瑕하甘감甲갑畋전疏소登등眞진眾중矜긍示시社사祀사祭제禮례私사稅세稷직窈요窺규筋근策책籌주籥약糞분約약素소結결網망綵채綿면繟천置치羸리聾롱肖초育육脫탈腹복興흥荊형蒞리蓋개蕪무薄박號호被피補보褐갈覆복託탁訥눌詰힐諱휘謀모謫적識식譬비谿계豐풍豫예責책賊적賤천赤적跨과躁조軍군輜치輟철輿여辭사遇우還환邦방郊교鄕향鄰린配배釋석關관阿아陰음隨수隱은隳휴雨우靈령飄표飮음餌이馳치駟사騁빙驟취黑흑仇구仲중任임位위儲저兔토典전冀기凡범刑형刖월劫겁勁경匹필厲려參참喉후喩유堯요壞괴奸간姦간孤고宋송宣선導도府부度도廩름弒시弗불循순徵징恩은慕모慶경憤분憲헌戮륙扁편折절授수揚양撓요操조放방昭소期기林림柄병株주桀걸桂계桓환椒초櫃궤櫝독權권毅의湣민澤택濫남燭촉牆장獻헌玫매理리瑰괴璞박申신疑의盾순矛모矯교秦진竽우管관綴철罪죄罰벌罷파羽우翠취耒뢰腠주著저蔡채薰훈蘭란蚓인蚯구蛇사蠹두診진詭궤誑광請청貞정買매資자賞상賣매越월輯집逃도逆역途도避피鄭정醉취陷함隙극霧무霽제面면鞅앙韓한題제類류顯현飛비飭칙飾식騎기騰등髓수鬻육鱗린鵲작于우仞인伊이伍오佩패便편俱구倒도借차僻벽儀의儒유償상兄형兼겸削삭劒검助조勸권卒졸史사后후吏리吮연喑음嘿묵圍위垤질壅옹夜야夭요奚해娛오完완寐매審심尹윤屨구屯준州주席석干간幸행床상庸용弦현彀구彊강役역忍인忤오急급怯겁悍한慢만憎증憚탄懸현扞한拂불拍박掇철擇택據거擧거暈운曖애曾증最최朋붕材재柙압栗률業업槩개樹수欺기殘잔殷은毋무沉침洗세浴욕湯탕漏루炭탄照조燕연爪조爵작牙아狸리猛맹琢탁疵자痛통的적省성矢시禁금禄록禾화移이稱칭穗수筴책簡간絶절緩완繁번羅라羣군羿예習습耗모肉육背배脣순臨림舜순良량苟구茅모萌맹董동蓄축薦천虜로蚤조血혈衡형要요計계訟송設설誣무課과謁알讎수豹표貪탐貳이賁비赦사赴부踴용躓지輪륜轉전轡비近근逞령造조部부鄉향鄙비醫의量량鈞균銖수錙치闇암雀작雕조雷뢰霆정鞭편韋위顧고飢기餓아驗험黨당鼠서齒치俠협傲오商상工공懾섭戇당挾협磏렴詔조諂첨談담讒참陋루佾일冶야雍옹述술罕한顏안路로季계予여仕사佞녕倦권倩천優우允윤切절叔숙回회堪감夕석奴노寬관巷항廐구弘홍彫조彬빈念념恂순恕서恥치恭공愼신慍온慮려戒계敏민晝주朽후松송柏백溫온烈렬焚분瓢표盼반簞단絞교絢현繪회肆사舊구葸사衰최詩시誨회諒량諫간踰유辟벽迅신逝서速속野야降강丑추滕등婁루章장乏핍仰앙俯부原원孟맹就취幼유弟제怍작悅열惻측愧괴振진掌장掩엄柳류浩호源원溝구澮회煖난熊웅眸모禽금科과答답膚부英영逸일飽포傑걸傳전元원兎토刎문即즉厄액句구吳오尼니布포帳장帷유幄악序서廉렴抵저晏안會회朕짐柱주殖식淮회游유準준演연漢한狡교皇황破파碎쇄祖조稽계節절膽담臥와舌설蕭소薪신藺린表표訖흘記기趙조蹤종追추酷혹陣진險험霸패項항頗파願원騅추騷소鮑포鴻홍乍사別별半반只지困곤報보婦부嫌혐嬉희孺유射사帥수强강忙망忿분怵출恒항惕척惱뇌掘굴敎교斧부格격毁훼渴갈煩번猪저率솔睦목禱도窄착籝영粥죽糠강絲사綢주維유縷루繆무繼계耐내肥비艱간荒황虐학訓훈輔보遍편遵준醴례閑한飯반驢려髮발鬪투黃황晉진宴연曹조渡도壁벽淝비革혁房방馮풍洛낙杜두征정亮량悔회許허了료京경仍잉但단僕복冢총劉류募모匿닉却각卿경厥궐唐당唳려嘉가城성增증壹일奏주姑고局국屐극岩암崇숭巢소幽유庫고廷정引인徽휘悉실悖패惰타愁수愎퍅慄률懿의投투拓척拜배捕포接접撫무擁옹擅천擲척攸유敕칙整정斥척斫작旅려旋선晚만晦회暗암暮모暴폭更갱替체束속枕침棋기槍창樊번歷력毀훼沈침涕체淨정測측滯체潰궤瀛영特특犯범猝졸瘁취癯구督독祿록等등籍적糜미紹소縱종纂찬羆비群군考고肯긍胄주艦함苛가范범蒼창蔑멸虔건袁원覺각詐사詣예謖숙謝사豪호貶폄賦부跣선踵종蹙축躬궁較교輒첩農농遁둔違위邊변邑읍郃합都도銅동鋒봉鐵철阻조限한陛폐隋수雅아零령震진鞠국頓돈骸해齡령乾건亢항亨형係계健건再재凝응剝박匪비升승卦괘叢총吉길吝린否비咸함嗑합噬서坎감坤곤夬쾌奮분妹매妾첩姤구孚부寘치巽손幹간庭정彙휘彭팽恆항擬의无무曆력汔흘洊천漸점潛잠瀆독災재爻효牛우狐호盍합眚생睽규磐반祇기祐우穴혈童동筮서簪잠綸륜繫계纆묵艮간苞포茹여萃췌蠱고裒부謙겸趾지蹇건辨변遏알遯돈酒주錯착防방陂피隍황需수頤이顚전餗속麗려鼎정乂예他타供공依의俊준俾비倫륜假가側측兗연兜두兢긍冊책冏경冒모刊간勖욱勳훈卑비協협台태吁우呂려咨자哲철嚚은嚮향墊점墠선壇단奔분奭석媯규嬪빈孥노宅택寅인屆계底저康강彝이彥언律률愆건愿원慼척戡감招초播파擾요敘서敷부族족旱한昃측昊호昵닐晨신暇가曷갈朞기某모梓재條조楫즙構구欽흠步보殛극永영汭예津진洪홍洲주涯애滌척滔도濬준燎료爾이牧목猗의猷유獒오畢필疇주瘳추皋고皐고盤반眩현瞑명矧신礪려祗지禹우稼가穡색穫확竄찬範범籲유紊문納납索색綱강績적羲희耽탐肜융胤윤苗묘茲자菑치藝예虞우虺훼衷충襄양詢순誓서誥고謨모貌모貔비貢공賓빈距거迓아遑황遜손邇이酗후釐리錫석閏윤陟척陵릉陶도隩오雉치雊구霖림靑청驩환鯀곤黎려尙상丰풍候후偕해凱개匏포卬앙卷권嗟차嘻희噫희園원墓묘墳분奕혁宛완宮궁岵호崧숭廟묘弁변彤동扈호扶부摽표敝폐旄모旻민杕제板판枌분柯가桃도梅매棠당棣체棫역楊양槃반樛규樞추檀단毖비氓맹汜사池지汾분沔면沮저泂형泮반洧위洳여淇기渭위湛담溱진烝증爰원狼랑瓜과瓠호甫보畝무盧로瞻첨瞽고碩석祈기竹죽竿간笱구筵연綠록緇치緜면罝저罭역羊양羔고耜사聊요舝할芄환芑기芟삼芣부苓령苕초苢이茨자莪아菀울菁정華화菽숙萇장落락葉엽葦위葭가蒹겸蓷퇴蓼육蔓만薇미藟류藻조蘀택蘋빈蘩번蜉부蝀동蝃적蝣유螽종蟀솔蟋실衿금裘구裳상褰건襛농覃담訪방賚뢰跋발邁매那나酌작采채鍾종閔민閟비隰습雁안雎저雝옹露로靁뢰青청頍규駉경駜필騶추驅구驖철鳩구鳬부鳲시鴇보鴛원鴞효鴟치鴦앙鶉순鷖예鷺로鹿록麓록麕균麟린麻마黍서頌송魯노觥굉躋제翦전汙오饉근殄진犧희牲생珪규庾유億억秭자坰경垧경驪려騏기騧과駱락駓비騢하驒전蕘요荏임耔자餉향饁엽畯준禋인騂성觴상酬수醻수丁정刈예劬구呦유嚶앵寤오對대岸안廛전徂조恪각承승拊부斁역旨지李리沃옥洄회涘사淑숙湄미湑서溯소澣한濩확灼작玖구琚거琴금瑟슬瑤요瓊경疆강疊첩磋차磨마秉병穆목窕조笙생綌격綏수緝첩總총肅숙臧장艾애苹평萋처蒿호蓁진蕡분蚩치衎간觱필貿무輾전逑구鄂악酤고鑒감陔해霏비靡미鞉도韡위饗향駿준鬩혁議의略략藍람蛟교蹞규驥기躍약駑노駕가鍥글鏤루螾인埃애蟹해跪궤螯오鱔선嗛겸檃은栝괄礱롱鈍둔枏남臯고皓호緼온埶예舄석檝즙蹠척偋병僈만劇극勃발囂효垣원嬖폐帛백怪괴愀초感감態태懲징戟극捨사提제斟짐朴박枸구梟효淺천濁탁牟모界계窌요篡찬給급脅협臾유裕유詳상謹근賈가軻가隆륭隊대須수默묵荀순染염輸수衝충梯제堙인轒분轀온軒헌祠사幟치話화牒첩圉어僇륙墜추秏모讙환堵도逾유譖참慝특詆저訐힐綃초屢루蛾아旗기墨묵傅부傍방到도午오圃포圓원圜원埋매廚주戴대捶추景경暑서椁곽標표殉순澗간算산聚취葘치虖호衾금賴뢰逮체選선鎰일閒한隴롱亓기亟극佚일侔모俞유倅촐券권剡섬勉면堞첩塹참境경密밀尉위屋옥幣폐并병延연弩노扣구抒서挈설援원搢진擢탁敺구斗두昌창暖난曩낭杖장杙익柴시校교樓루樵초檥의歿몰毆구氾범沙사洞동渝유潔결潦로灰회烽봉煦후熏훈狀상狹협環환產산男남租조程정窯요竇두竈조米미粟속紂주級급絹견緒서縛박罌앵胝지胼변腕완舞무荅답菌균葆보蠲견誰수貍리賜사迫박錢전鑱참阜부隄제頡힐饜염駭해黔검黧려齰책丹단乙을乳유仆부仙선佛불傭용像상僧승判판刱창刹찰剃체剖부創창勒륵區구卯묘印인卵란卽즉叱질向향呪주咽인唱창啓계嗜기堀굴塔탑壤양壬임妃비委위娠신婆파婚혼嫁가孃낭孕잉宿숙寺사尋심岳악峯봉峴현嶷억巖암帖첩幅폭弼필彗혜彩채忉도悟오惘망懃근括괄採채摩마撮촬撰찬支지昇승昕흔昨작晴청曀예曉효村촌枚매梵범楓풍橋교歡환殊수殿전汀정波파泥니湘상湧용溟명溥부濱빈炷주熟숙燔번現현瑞서璋장瘞예療료着착硯연碍애礙애穀곡笛적第제筆필箇개築축籙록粱량粳갱紅홍紫자緣연織직羈기羨선耆기聆령腥성腦뇌膺응膻전舡강艷염花화蒜산蔭음蕷예薛설薯서融융螺라街가裹과詞사詠영誘유調조諮자講강謠요護호讚찬賽새赫혁趣취輩배逵규遣견遶요郎랑郞랑酉유醬장釜부鉢발錄록錦금鍊련鐘종閭려閼알闕궐闢벽陁타雙쌍電전頂정香향札찰軾식髑촉鱉별鳳봉鷄계黯암黲참仗장侍시刺자包포售수圭규娥아宸신岾점庵암彘체慰위挺정曜요朵다獄옥癸계祚조禳양秘비纔재翁옹荷하萎위蓮련覩도訣결豆두賄회軸축遘구遽거邀요鄒추銀은顙상鷲취乖괴付부俟사剽표劑제啜철址지姸연婢비宂용幷병快쾌怡이想상慾욕戲희打타換환敍서檢검櫛즐歆흠汚오汨골汩골泛범泳영涵함涼량燠욱珥이瘠척盥관稍초稟품粗조紜운絰질統통脈맥脚각膂려茫망蔗자裁재裏리褥욕覬기謗방譏기警경貫관貽이贏영遲지頃경餔포點점巳사丙병戊무戌술㨾양丸환亥해侃간倭왜卞변吟음嘆탄嘯소姪질島도崔최嶸영巍외帆범恨한慟통憾감戍수扼액拒거捷첩揮휘擗벽擺파歇헐殲섬泗사洋양浦포添첨溪계煮자璘린産산疋필痢리砲포笳가筒통箭전粧장糧량縮축羌강耿경肩견艘소芬분菶봉蔚울薈회裂렬訃부諧해諭유證증譟조讐수豚돈販판賫재踊용辛신逕경鉅거銃총鎭진閣각隻척饋궤馨형駐주鹽염乞걸伎기伽가侵침倜척偉위儕제儻탕凍동勅칙勵려叛반呑탄品품單단嘶시噪조囚수堤제場장墁만壓압壻서岡강崩붕嶺령巡순徭요戈과戱희析석柒칠欣흔歎탄殼각汪왕洽흡浪랑浿패淹엄湌찬漣련炳병爛란牽견狩수班반琉류璃리瓿부疎소疲피盟맹睟수瞬순矐확秀수究구竟경紙지紲설縑겸縫봉縲류纊광翩편耶야舂용舶박薔장薨훙薩살蘿라裨비褒포討토諡시豺시贈증踣복返반逼핍遼료郡군釗쇠釧천鏖오鑄주階계隘애隣인頹퇴飡찬魁괴鼈별幻환閨규蟾섬榜방鞋혜透투庄장狄적鸞란簫소萊래淚루潭담嬌교偸투叩고禪선扉비携휴巹근油유占점駙부巵치丞승峨아聘빙凰황髻계簾렴幌황屛병衫삼扇선釵차珮패鸚앵鵡무蟬선娟연嫦상崑곤崙륜崆공峒동嵩숭嶽악祝축菴암剗산嶂장壑학僝산俘포插삽冷랭爐로闍사梨리瑩형僅근卓탁髠곤袈가裟사筇공俄아娘낭座좌穩온灑쇄掃소紋문擎경叉차淘도妍연趁진嵬외濯탁纓영瀑폭誇과姊자崖애憩게綻탄霞하籠롱展전絃현挽만瞰감澄징洌렬澈철掛괘妝장耀요稀희眠면靄애劈벽晶정珍진菜채懇간眷권糊호眼안頰협潮조掬국捩열迪적麝사卉훼馥복倏숙消소爍삭樣양郁욱沿연僉첨暫잠蘆로顆과絳강萼악蚌방胎태拾습粲찬竦송佇저怊초悵창款관彈탄曛훈嫩눈豔염堆퇴魂혼盪탕兀올逢봉揆규袍포綬수腰요輝휘盂우瓶병焰염霎삽閤합睫첩趺부蒲포團단窗창愕악促촉煌황閱열酢작繾견綣권訴소剎찰藹애咋사撻달儆경戚척酆풍閻염娼창冕면涎연森삼押압寨채梭사慚참按안匍포匐복槪개蹈도拉랍盎앙籬리映영臭취悽처愴창呻신擠제蹶궐窒질啼제誕탄碗완駛사犀서煙연侶려超초穎영睹도潘반韜도廓곽窶구抄초膝슬碌록沛패黽민纏전辞사蹟적隔격芳방碧벽瀟소嫋요娜나梳소攀반躊주躇저蜀촉毿삼控공濃농眄면睇제値치鬈권髿사斜사朦몽朧롱癡치痕흔眉미鉛연嫣언描묘措조炊취箔박緊긴笄계妁작箋전媼온昂앙爺야娶취剮과店점榻탑覽람玩완閘갑丫아仔자低저住주倘당偶우催최價가冽렬凌릉努노匕비卜복历력吐토吠폐咫지咬교喳자域역塘당妓기姐저姬희姻인姿자媾구寫사幃위弄롱忝첨愷개憐련憑빙憶억戀련戾려把파拋포掖액揀간擒금杯배桌탁檻함欄란段단泄설泡포渠거牀상畔반番번盔회看간瞞만瞿구竺축粉분紈환絮서綦기綺기繞요翅시翰한聳송胭연脂지腸장苑원茂무菊국蔥총蕃번蝴후誦송貝패贊찬跌질轎교迤이遨오邯한郸단酺포鋪포鎖쇄霄소霓예韶소館관驛역鄲단吩분咐부菩보邂해逅후丐걸伺사倡창儂농匙시匣갑叶협咄돌員원唾타喟위坂판墦번宦환屑설崎기彎만徊회徘배恚에慙참拖타掉도掠약搆구攘양旌정旭욱杏행柑감柚유柿시棗조榴류榷각槖탁橘귤欷희歟여氈전氷빙沐목漂표燃연牌패瑣쇄甞상甿맹畬여畵화盖개睡수瞋진瞳동硫유穸석窀둔窖교窘군窠과竪수笠립篙고糓곡糴적糶조繯환纍누罵매臂비莖경菓과蓏라蔬소薙치袖수製제諛유譯역讌연貸대賑진醒성鏄철闒탑韻운髯염鬉종鬣렵鴆짐麋미奎규璚경駔장穢예';
    var o = {};
    for (var i = 0; i + 1 < src.length; i += 2) o[src.charAt(i)] = src.charAt(i + 1);
    return o;
  })();
  var HJR_CTX = {"不知":"부","令人":"영","說難":"세","說疑":"세","說乎":"열","樂乎":"락","樂之":"낙","惡之":"오","樂道":"락","說也":"열","說命":"열","樂論":"악","惡不":"오","金神":"김"};
  var HJR_PREV = {"小畜":"축","大畜":"축","作樂":"악","滿假":"하","以惡":"오","聲樂":"악","故樂":"악","禮樂":"악","不惡":"오","而惡":"오","相惡":"오","何惡":"오","不樂":"락","所樂":"락","非樂":"악","第六":"육","壁車":"거","十六":"육"};
  function twoEum(r) {
    /* 두음법칙: 한자 낱말의 첫 글자에만 적용 (력→역, 례→예, 녀→여, 렬→열 …) */
    if (!r || r.length !== 1) return r;
    var k = r;
    var L = { '라': '나', '락': '낙', '란': '난', '람': '남', '랑': '낭', '래': '내', '랭': '냉', '략': '약', '량': '양', '려': '여', '력': '역', '련': '연', '렬': '열', '렴': '염', '렵': '엽', '령': '영', '례': '예', '로': '노', '록': '녹', '론': '논', '롱': '농', '뢰': '뇌', '료': '요', '룡': '용', '루': '누', '류': '유', '륙': '육', '륜': '윤', '률': '율', '륭': '융', '륵': '늑', '름': '늠', '립': '입', '리': '이', '린': '인', '림': '임', '릉': '능', '륙': '육' };
    var N = { '니': '이', '녀': '여', '뇨': '요', '뉴': '유', '년': '연', '념': '염', '녕': '영' };
    if (L[k]) return L[k];
    if (N[k]) return N[k];
    return r;
  }
  var RE_HJ = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
  function hasHanja(s) { return RE_HJ.test(String(s == null ? '' : s)); }
  function hjUnit(ch, r) {
    return '<span class="hju"><span class="hjc">' + esc(ch) + '</span>' + (r ? '<span class="hjr">' + esc(r) + '</span>' : '') + '</span>';
  }
  /* text를 HTML 이스케이프하고, 모든 한자 밑에 한글 한자음을 단다 (한자 낱말 안에서는 줄바꿈 없음) */
  function hjHtml(s) {
    s = String(s == null ? '' : s);
    if (!RE_HJ.test(s)) return esc(s);
    var out = '', i = 0, n = s.length;
    while (i < n) {
      var ch = s.charAt(i);
      if (RE_HJ.test(ch)) {
        var w = '', first = true, prev = '';
        while (i < n && RE_HJ.test(s.charAt(i))) {
          var c = s.charAt(i), r = HJR[c] || '';
          var pair = c + (s.charAt(i + 1) || '');
          if (HJR_CTX[pair]) r = HJR_CTX[pair];
          else if (prev && HJR_PREV[prev + c]) r = HJR_PREV[prev + c];
          else if (first && r) r = twoEum(r);
          w += hjUnit(c, r);
          first = false; prev = c; i++;
        }
        out += '<span class="hjw">' + w + '</span>';
      } else {
        var j = i;
        while (j < n && !RE_HJ.test(s.charAt(j))) j++;
        out += esc(s.slice(i, j)); i = j;
      }
    }
    return out;
  }
  function todayStr() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function emblem(seal, cat) {
    var cls = cat === 'I' ? 'cI' : 'c' + cat;
    var sr = HJR[seal] || '';
    var stx = sr
      ? '<text class="ech" x="50" y="55" text-anchor="middle" font-size="33">' + esc(seal) + '</text>' +
        '<text class="ehj" x="50" y="81" text-anchor="middle" font-size="22">' + esc(sr) + '</text>'
      : '<text class="ech" x="50" y="64" text-anchor="middle" font-size="40">' + esc(seal) + '</text>';
    return '<svg class="emb ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="efill" cx="50" cy="50" r="40"/>' +
      '<circle class="ering" cx="50" cy="50" r="45"/>' +
      '<circle class="edot" cx="50" cy="50" r="38.5"/>' +
      stx + '</svg>';
  }
  function starsHTML(n) {
    var h = '<span class="stars" role="img" aria-label="별 ' + n + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= n ? 'on' : 'off') + '">★</span>';
    return h + '</span>';
  }
  function doneIds() { return CH.filter(function (s) { return S.prog[s.id] && S.prog[s.id].stars >= 1; }).map(function (s) { return s.id; }); }
  function totalStars() { return doneIds().reduce(function (a, id) { return a + (S.prog[id].stars || 0); }, 0); }
  function readCount() { return CARDS.filter(function (c) { return S.read[c.id]; }).length; }
  function quizStats() {
    var ans = S.quiz.ans || {}, solved = 0, correct = 0;
    for (var k in ans) { if (Object.prototype.hasOwnProperty.call(ans, k)) { solved++; if (ans[k]) correct++; } }
    return { solved: solved, correct: correct };
  }

  /* ── toast ───────────────────────────────── */
  var toastQ = [], toastTimer = null;
  function queueToast(msg) { toastQ.push(msg); if (!toastTimer) nextToast(); }
  function queueToastFront(msg) { toastQ.unshift(msg); if (!toastTimer) nextToast(); }
  function nextToast() {
    var el = $('toast');
    if (!el) { toastQ = []; toastTimer = null; return; }
    if (!toastQ.length) { toastTimer = null; el.hidden = true; el.classList.remove('show'); return; }
    el.textContent = toastQ.shift(); el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    toastTimer = setTimeout(function () { toastTimer = null; nextToast(); }, 2300);
  }

  /* ── audio (S01~S16: one clean MP3 per step quote, 32 files) ── */
  var AUDIO = (function () {
    var el = null, cur = null;
    function ensureMain() {
      if (!el) { try { el = new Audio(); el.preload = 'auto'; } catch (e) { el = null; } }
      return el;
    }
    function stop() {
      if (el) { try { el.onended = null; el.onerror = null; el.pause(); el.currentTime = 0; } catch (e) {} }
      cur = null;
      btnSync();
    }
    function isOn(sid, step) {
      return !!(cur && cur.sid === sid && cur.step === step && el && !el.paused && !el.ended);
    }
    function btnSync() {
      var bs = document.querySelectorAll('[data-audio-btn]');
      for (var i = 0; i < bs.length; i++) {
        var sid = bs[i].getAttribute('data-audio-btn');
        var step = parseInt(bs[i].getAttribute('data-audio-step') || '0', 10);
        var on = isOn(sid, step);
        bs[i].textContent = on ? '⏹ 정지' : '🔊 명대사 듣기';
        bs[i].classList.toggle('on', on);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }
    function play(sid, step, force) {
      var key = sid + '_' + (step + 1);
      if (typeof AUDIO_TEXT[key] !== 'string') return false;
      if (!force && !S.sound) return false;
      var a = ensureMain();
      if (!a) return false;
      stop();
      cur = { sid: sid, step: step };
      a.onended = function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      a.onerror = function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      try { a.src = 'audio/' + key + '.mp3'; } catch (e) { cur = null; btnSync(); return false; }
      try {
        var p = a.play();
        if (p && typeof p.then === 'function') p['catch'](function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } });
      } catch (e) { cur = null; btnSync(); return false; }
      btnSync();
      return true;
    }
    function toggle(sid, step) {
      if (isOn(sid, step)) { stop(); return false; }
      return play(sid, step, true);
    }
    return { play: play, stop: stop, toggle: toggle, sync: btnSync, isOn: isOn };
  })();

  /* ── Web Audio SFX (zero extra files · 청동 종·목탁 · 대나무 마디 · 낮은 북) ─────── */
  var SFX = (function () {
    var ctx = null, AC, live = [];
    function isSoundOn() { return !!S.sound; }
    function ensure() {
      if (!isSoundOn()) return null;
      try {
        if (AC === undefined) AC = window.AudioContext || window.webkitAudioContext || null;
        if (!AC) return null;
        if (ctx && ctx.state === 'closed') ctx = null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended' && ctx.resume) { try { var p = ctx.resume(); if (p && typeof p.then === 'function') p['catch'](function () {}); } catch (e) {} }
        return ctx;
      } catch (e) { ctx = null; AC = null; return null; }
    }
    function bus(c, cutoff) {
      try {
        var f = c.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(cutoff, c.currentTime);
        f.connect(c.destination);
        return f;
      } catch (e) { return c.destination; }
    }
    function note(c, out, t, freq, dur, vol, type, glide, attack) {
      try {
        var o = c.createOscillator(), g = c.createGain();
        o.type = type || 'triangle';
        o.frequency.setValueAtTime(freq, t);
        if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur * 0.72);
        var at = Math.min(attack || 0.012, dur * 0.5);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + at);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(out || c.destination);
        live.push(o);
        o.onended = function () { var i = live.indexOf(o); if (i >= 0) live.splice(i, 1); };
        o.start(t); o.stop(t + dur + 0.04);
      } catch (e) {}
    }
    /* 청동 방울: 단단한 기본음과 비정수배 배음이 또렷하게 울림 */
    function bell(c, out, t, freq, dur, vol) {
      note(c, out, t, freq, dur, vol, 'sine', 0, 0.004);
      note(c, out, t, freq * 2.76, dur * 0.72, vol * 0.50, 'sine', 0, 0.003);
      note(c, out, t, freq * 5.40, dur * 0.45, vol * 0.26, 'sine', 0, 0.002);
      note(c, out, t, freq * 8.93, dur * 0.28, vol * 0.12, 'sine', 0, 0.002);
    }
    /* ✨ 지혜로운 선택: 따뜻한 목탁 두 마디 + 방울(D5) + 단정한 오음 아르페지오 D4-E4-G4-A4-D5 */
    function best() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      note(c, out, t, 1180, 0.032, 0.13, 'square', 0, 0.001);
      note(c, out, t, 590, 0.050, 0.09, 'triangle', 0, 0.001);
      note(c, out, t + 0.12, 990, 0.030, 0.09, 'square', 0, 0.001);
      bell(c, out, t, 587.33, 1.4, 0.090);
      var ns = [293.66, 329.63, 392, 440, 587.33];
      for (var i = 0; i < ns.length; i++) {
        var s = t + 0.05 + i * 0.105, d = i === ns.length - 1 ? 0.46 : 0.28;
        note(c, out, s, ns[i], d, i === ns.length - 1 ? 0.16 : 0.12, 'triangle');
        note(c, out, s, ns[i] * 2, d * 0.7, 0.030, 'sine', 0, 0.02);
      }
    }
    /* 👌 괜찮은 선택: 대나무 마디를 두 번 두드리는 소리 */
    function okay() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 1900);
      note(c, out, t, 988, 0.055, 0.20, 'square', 0, 0.002);
      note(c, out, t, 494, 0.075, 0.14, 'triangle', 0, 0.002);
      note(c, out, t + 0.13, 880, 0.055, 0.17, 'square', 0, 0.002);
      note(c, out, t + 0.13, 440, 0.075, 0.12, 'triangle', 0, 0.002);
    }
    /* ⚠️ 아쉬운 선택: 낮은 북을 한 번 울림 (E2 → C2) */
    function bad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 340);
      note(c, out, t, 82.41, 0.46, 0.24, 'sine', 55.0, 0.006);
      note(c, out, t, 123.47, 0.30, 0.11, 'triangle', 82.41, 0.006);
    }
    /* 3★ 만점: 청동 방울 + 오음 아르페지오 + 단단한 화음 (grand: 수료증 반짝임) */
    function win3(grand) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      var ns = [293.66, 329.63, 392, 440, 587.33];
      for (var i = 0; i < 5; i++) {
        var s = t + i * 0.10;
        note(c, out, s, ns[i], 0.36, 0.14, 'triangle');
        note(c, out, s, ns[i] * 2, 0.22, 0.035, 'sine', 0, 0.02);
      }
      var ct = t + 0.48, ch = [146.83, 220, 293.66, 440, 587.33, 880];
      for (var j = 0; j < ch.length; j++) note(c, out, ct, ch[j], 0.85, j < 2 ? 0.065 : 0.070, 'triangle', 0, 0.05);
      bell(c, out, ct, 587.33, 1.5, 0.080);
      if (grand) {
        note(c, out, ct + 0.16, 1174.66, 0.50, 0.042, 'sine', 0, 0.02);
        note(c, out, ct + 0.27, 1479.98, 0.50, 0.036, 'sine', 0, 0.02);
      }
    }
    /* 2★: 청동 방울 + 세 음 마무리 D4 → G4 → A4 */
    function win() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 3000);
      bell(c, out, t, 440, 1.0, 0.065);
      note(c, out, t, 293.66, 0.30, 0.15, 'triangle');
      note(c, out, t + 0.13, 392, 0.34, 0.16, 'triangle');
      note(c, out, t + 0.26, 440, 0.42, 0.17, 'triangle');
      note(c, out, t + 0.26, 880, 0.28, 0.032, 'sine', 0, 0.02);
    }
    function quizOk() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      note(c, out, t, 587.33, 0.15, 0.15, 'triangle');
      note(c, out, t + 0.075, 880, 0.22, 0.17, 'triangle');
      note(c, out, t + 0.075, 1760, 0.16, 0.038, 'sine', 0, 0.015);
    }
    function quizBad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 700);
      note(c, out, t, 146.83, 0.15, 0.21, 'sine', 0, 0.008);
      note(c, out, t + 0.14, 110, 0.24, 0.21, 'sine', 0, 0.008);
    }
    function cert() { win3(true); }
    function result(stars) {
      if (!isSoundOn()) return;
      ensure();
      var big = stars >= 3;
      setTimeout(function () { if (!isSoundOn()) return; if (big) win3(false); else win(); }, 60);
    }
    function halt() { for (var i = 0; i < live.length; i++) { try { live[i].stop(0); } catch (e) {} } live = []; }
    return { best: best, okay: okay, bad: bad, win3: win3, win: win, quizOk: quizOk, quizBad: quizBad, result: result, cert: cert, halt: halt };
  })();

  function refreshSoundUI() {
    var on = !!S.sound;
    var b1 = $('btnSound'), b2 = $('pSound');
    if (b1) {
      var ic = b1.querySelector('.si'), lb = b1.querySelector('.sl');
      if (ic) ic.textContent = on ? '🔊' : '🔇';
      if (lb) lb.textContent = on ? '소리 켜짐' : '소리 꺼짐';
      b1.setAttribute('aria-pressed', on ? 'true' : 'false'); b1.classList.toggle('off', !on);
    }
    if (b2) {
      b2.textContent = on ? '🔊' : '🔇';
      b2.setAttribute('aria-pressed', on ? 'true' : 'false'); b2.classList.toggle('off', !on);
    }
  }
  function toggleSound() {
    S.sound = !S.sound;
    lsSet(K.sound, S.sound ? '1' : '0');
    if (!S.sound) { AUDIO.stop(); SFX.halt(); }
    refreshSoundUI();
    queueToast(S.sound ? '🔊 소리를 켰어요' : '🔇 소리를 껐어요');
  }

  /* ── badges ──────────────────────────────── */
  function conceptRead() {
    return CARDS.filter(function (c) { return c.kind === 'concept' && S.read[c.id]; }).length;
  }
  function conceptTotal() {
    return CARDS.filter(function (c) { return c.kind === 'concept'; }).length;
  }
  function evaluateBadges() {
    var ids = doneIds();
    var stars = totalStars();
    var p3 = ids.filter(function (id) { return S.prog[id].stars === 3; }).length;
    function partDone(p) { return CH.filter(function (c) { return c.part === p; }).every(function (c) { return ids.indexOf(c.id) >= 0; }); }
    var qs = quizStats();
    var conds = {
      b_first: ids.length >= 1,
      b_p1: partDone('P1'), b_p2: partDone('P2'), b_p3: partDone('P3'),
      b_all: ids.length >= CH.length,
      b_star8: p3 >= 8,
      b_star24: stars >= 24,
      b_perfect: stars >= MAXS,
      b_read1: readCount() >= 1, b_read10: readCount() >= 10, b_read28: readCount() >= CARD_N,
      b_quiz1: qs.solved >= 1, b_quiz14: qs.correct >= Math.ceil(QUIZ_N / 2), b_quiz28: qs.correct >= QUIZ_N,
      b_concept: conceptRead() >= conceptTotal() && conceptTotal() > 0
    };
    var fresh = [];
    BADGES.forEach(function (b) {
      if (conds[b.id] === true && !S.badges[b.id]) { S.badges[b.id] = 1; fresh.push(b); }
    });
    if (fresh.length) {
      jset(K.badges, S.badges);
      fresh.forEach(function (b) { queueToast('🏅 배지 획득: ' + b.name); });
      renderBadges();
    }
  }
  function unlock(id) {
    var b = BADGE_BY[id]; if (!b || S.badges[id]) return;
    S.badges[id] = 1; jset(K.badges, S.badges);
    queueToast('🏅 배지 획득: ' + b.name);
    renderBadges();
  }
  function renderBadges() {
    var grid = $('badgeGrid'); if (!grid) return;
    var n = 0, h = '';
    BADGES.forEach(function (b) {
      var on = !!S.badges[b.id]; if (on) n++;
      h += '<div class="badge' + (on ? ' on' : '') + '"><div class="ic" aria-hidden="true">' + b.ic + '</div><b>' + esc(b.name) + '</b><span>' + esc(b.desc) + '</span></div>';
    });
    grid.innerHTML = h;
    $('badgeProg').textContent = n + ' / ' + BADGES.length + ' 획득';
  }

  /* ── hub ─────────────────────────────────── */
  function hubMeta(s, st, done) {
    return '<span class="meta">' + (s.core ? '<span class="ttag voice">★ 음성·전용화</span>' : '') + (s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') +
      starsHTML(st) +
      (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') +
      '<span class="who">' + esc(s.hero) + '</span>' +
      '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span>';
  }
  function renderHub() {
    var ids = doneIds(), stars = totalStars(), allDone = ids.length >= CH.length;
    $('hubStats').innerHTML =
      '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' +
      '<div class="stat"><b>' + ids.length + '/' + CH.length + '</b><span>완료 편</span></div>' +
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>박지원 백과</span></div>' +
      '<div class="stat"><b>' + quizStats().correct + '/' + QUIZ_N + '</b><span>퀴즈 정답</span></div>';

    var certBtn = $('btnCert');
    certBtn.hidden = !allDone;
    certBtn.classList.toggle('glow', stars >= MAXS);
    certBtn.textContent = stars >= MAXS ? '🏆 ' + MAXS + '/' + MAXS + ' 만점 수료증' : '🏆 완주 수료증';

    var segBtns = $('partSeg').querySelectorAll('button');
    for (var i = 0; i < segBtns.length; i++) {
      var on = segBtns[i].getAttribute('data-part') === ui.part;
      segBtns[i].classList.toggle('on', on);
      segBtns[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var p = PARTS[ui.part];
    var list = CH.filter(function (s) { return s.part === ui.part; });
    var partStars = 0, partDoneN = 0;
    list.forEach(function (s) { var pr = S.prog[s.id]; if (pr && pr.stars >= 1) { partDoneN++; partStars += pr.stars; } });
    $('partTitle').textContent = PART_ICON[ui.part] + ' ' + p.name + ' — ' + p.theme;
    $('partProg').textContent = partDoneN + '/' + list.length + ' 완료 · ★ ' + partStars + '/' + (list.length * 3);
    $('partOne').textContent = p.one;

    var h = '';
    list.forEach(function (s) {
      var pr = S.prog[s.id];
      var st = (pr && pr.stars) || 0;
      var done = st >= 1;
      h += '<button class="mcard c' + s.part + '" type="button" data-open="' + s.id + '">' +
        '<span class="mthumb"><img src="img/' + (s.img || s.id) + '.jpg" alt="" width="480" height="270" loading="lazy" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
        '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
        '<p class="hj-s">' + hjHtml(s.sub) + '</p>' + hubMeta(s, st, done) + '</span></button>';
    });
    $('missionList').innerHTML = h;
  }

  /* ── encyclopedia ────────────────────────── */
  function cardInner(c) {
    var h = '<div class="sealrow">' + emblem(c.seal, c.cat) + '<div><b class="hj-h">' + hjHtml(c.hanja || c.title) + '</b><span class="hj-s">' + hjHtml(c.sub) + '</span></div></div>';
    (c.blocks || []).forEach(function (b) {
      h += '<div class="cblock"><h4>' + esc(b.h) + '</h4><p' + (hasHanja(b.p) ? ' class="hjp"' : '') + '>' + hjHtml(b.p) + '</p></div>';
    });
    if (c.quote) h += '<div class="cquote">“' + hjHtml(c.quote.t) + '”<span>— ' + hjHtml(c.quote.s) + '</span></div>';
    if (c.modern) h += '<div class="modern"><b>오늘에 비춰 보면</b>' + hjHtml(c.modern) + '</div>';
    var sid = c.sid || null;
    var acts = '';
    if (sid && CH_BY[sid]) {
      var sc = CH_BY[sid];
      acts += '<button class="minibtn camp c' + sc.part + '" type="button" data-opensc="' + sid + '">▶ ' + sc.id + ' ' + esc(sc.title) + ' 편에 도전하기</button>';
    }
    if (acts) h += '<div class="cardacts">' + acts + '</div>';
    return h;
  }

  function sciMatch(c, f) {
    if (f === 'all') return true;
    if (f === 'I') return c.kind === 'concept';
    return c.cat === f;
  }
  function renderSci() {
    $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length;
    var chips = $('sciChips').querySelectorAll('button');
    for (var i = 0; i < chips.length; i++) {
      var f = chips[i].getAttribute('data-filter');
      var on = f === ui.filter;
      chips[i].textContent = (CHIP_BASE[f] || '') + ' ' + CARDS.filter(function (c) { return sciMatch(c, f); }).length;
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var list = CARDS.filter(function (c) { return sciMatch(c, ui.filter); });
    var h = '';
    list.forEach(function (c) {
      var rd = !!S.read[c.id];
      h += '<article class="scard c' + c.cat + '" id="card-' + c.id + '" data-card="' + c.id + '">' +
        '<button class="head" type="button" data-card-toggle="' + c.id + '" aria-expanded="false">' +
        '<span class="cat">' + CAT_NAME[c.cat] + '</span>' +
        '<span class="htxt"><h3>' + hjHtml(c.title) + '<small class="hj-t">' + hjHtml(c.hanja || '') + '</small></h3><span class="sub hj-s">' + hjHtml(c.sub) + '</span></span>' +
        '<span class="rd"' + (rd ? '' : ' hidden') + '>읽음</span><span class="chev" aria-hidden="true">▾</span></button>' +
        '<div class="inner" hidden></div></article>';
    });
    $('sciList').innerHTML = h;
  }

  function toggleCard(id, forceOpen) {
    var art = document.getElementById('card-' + id); if (!art) return false;
    var inner = art.querySelector('.inner'), btn = art.querySelector('.head'), chev = art.querySelector('.chev');
    var open = forceOpen === true ? true : inner.hidden;
    if (forceOpen === false) open = false;
    inner.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    chev.textContent = open ? '▴' : '▾';
    if (open) {
      if (!inner.getAttribute('data-built')) { inner.innerHTML = cardInner(CARD_BY[id]); inner.setAttribute('data-built', '1'); }
      markRead(id);
    }
    return open;
  }
  function markRead(id) {
    if (!CARD_BY[id] || S.read[id]) return;
    S.read[id] = 1; jset(K.read, S.read);
    var art = document.getElementById('card-' + id);
    if (art) { var rd = art.querySelector('.rd'); if (rd) rd.hidden = false; }
    $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length;
    evaluateBadges();
    renderHub();
  }

  function goCard(id) {
    closePlay();
    setTab('sci');
    ui.filter = 'all';
    renderSci();
    var opened = toggleCard(id, true);
    if (opened) {
      (function () {
        var art = document.getElementById('card-' + id);
        if (!art) return;
        try { art.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { try { art.scrollIntoView(true); } catch (e2) {} }
      })();
      queueToast('📚 관련 편 카드를 열었어요');
    }
  }

  /* ── 《박지원 한문단편선》 전 16편 완판 구조 & 목차 (제1부 5편·제2부 6편·제3부 5편) ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  var TOC_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];
  /* 16편: 제1부 5편(제1~5편) · 제2부 6편(제6~11편) · 제3부 5편(제12~16편) — 16/16 전부 수록 */
  function structHtml() {
    if (!STRUCT || !STRUCT.items || !STRUCT.items.length) return '';
    var h = '<section class="tocfive tocbg" aria-labelledby="tfTitle">' +
      '<div class="tfHead"><h3 id="tfTitle">' + hjHtml(STRUCT.title) + '</h3><span class="tfTotal">' + esc(STRUCT.totalLabel) + '</span></div>' +
      '<p class="tfLead">' + hjHtml(STRUCT.lead) + '</p><ol class="tfList tfBagua">';
    STRUCT.items.forEach(function (it, idx) {
      h += '<li class="tfRow"><span class="tfN" aria-hidden="true">' + TOC_CIRC[it.n - 1] + '</span>' +
        '<b class="tfName"><span class="tfSym" aria-hidden="true">' + esc(it.symbol) + '</span>' + hjHtml(it.name) + '<small class="tfHj">' + hjHtml(it.hanja) + '</small></b>' +
        '<span class="tfGwon"><b>' + hjHtml(it.nature) + '</b></span>' +
        '<span class="tfDesc">' + esc(it.desc) + '</span></li>';
    });
    h += '</ol><p class="tfSum">' + esc(STRUCT.totalLabel) + ' · 전 16편 완판 <b>' + CH.length + '/' + TOC.length + '편 ✓ 수록</b> <span>(' + MAXS + '★ · 16편 작품명 그대로)</span></p></section>';
    return h;
  }
  /* 편명의 뜻과 번호로 꼽힌 가르침(삼가분진 세 기둥 · 신의를 보인 네 왕 · 정관의 세 거울 등)을 상자로 보여 준다.
     항목이 네 개를 넘으면(<details>) 접어 두고, 네 개 이하는 바로 펼쳐 보인다. */
  function tocSetHtml(t) {
    var sets = t.sets || [], h = '';
    for (var s = 0; s < sets.length; s++) {
      var set = sets[s], it = set.items || [];
      if (!it.length) continue;
      var its = '<div class="tocItX">', i;
      for (i = 0; i < it.length; i++) {
        its += '<span class="tocIt"><b aria-hidden="true">' + TOC_CIRC[i] + '</b>' + hjHtml(it[i]) + '</span>';
      }
      its += '</div>';
      if (it.length > 4) {
        h += '<details class="tocDet"><summary><span class="tocDetT">' + (set.h ? hjHtml(set.h) : '') + '</span>' +
          '<span class="tocDetC"><i class="tocO">' + it.length + '가지 · 펼쳐 보기</i><i class="tocS">접기</i></span>' +
          '<span class="tocAr" aria-hidden="true">▾</span></summary>' + its + '</details>';
      } else {
        h += '<div class="tocSet">' + (set.h ? '<p class="tocSetH">' + hjHtml(set.h) + '</p>' : '') + its + '</div>';
      }
    }
    return h;
  }
  function renderToc() {
    var box = $('tocList'); if (!box) return;
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'S1', name: '제1부 · 양반과 허례를 꼬집다', hanja: '風刺', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = structHtml();
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0, dnS = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length || t.ok) { dn++; } dnS += ss.length; storyN += ss.length; });
      stats[sec.key] = { done: dn, n: list.length };
      doneCh += dn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + ' (' + hjHtml(sec.hanja) + ') <small>— ' + list.length + '편</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.note ? '<p class="tocShNote">' + esc(sec.note) + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        h += '<li class="tocrow' + ((ss.length || t.ok) ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span>' + (t.pal ? '<span class="tocGwon tocPal" aria-hidden="true">' + esc(t.pal) + '</span>' : '') + '</h4></div>' +
          ((ss.length || t.ok) ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          (t.mean ? '<p class="tocMean"><span class="tocMeanK">뜻:</span> <span class="tocMeanT">' + hjHtml(t.mean) + '</span></p>' : '') +
          '<p class="tocDesc">' + esc(t.desc) + '</p>' +
          tocSetHtml(t);
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + sc.id + ' ' + esc(sc.title) + ' 편 바로 열기"><b>' + sc.id + '</b> ' + esc(sc.title) + ' ▶</button>';
          });
          h += '</div>';
        }
        h += '</li>';
      });
      h += '</ol></section>';
    }
    box.innerHTML = h;
    var sum = $('tocSummary');
    if (sum) {
      var parts = [];
      for (var k = 0; k < secs.length; k++) { var st = stats[secs[k].key] || { done: 0, n: 0 }; parts.push(secs[k].name.replace(' · ', ' ') + ' ' + st.done + '/' + st.n); }
      sum.textContent = '《박지원 한문단편선》 전 16편 완판 목차 · ' + MAXS + '★ · ' + storyN + '/' + TOC.length + ' ✓ 수록 · ' + CH.length + '편 바로가기';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  /* ── 📖 전체 한눈에 보기 (《박지원 한문단편선》 전 16편 · 3부 16편 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var FULL = PJW.FULLREAD || {};
  var FR_KEYS = ['P1', 'P2', 'P3'];
  var FR_ROWS = {};
  CH.forEach(function (c) { FR_ROWS[c.id] = []; });
  TOC.forEach(function (t) { (t.stories || []).forEach(function (id) { if (FR_ROWS[id]) FR_ROWS[id].push(t); }); });
  function frSecByKey(k) {
    for (var i = 0; i < TOC_SECS.length; i++) if (TOC_SECS[i].key === k) return TOC_SECS[i];
    return null;
  }
  function frSecShort(sec) { return String((sec && sec.name) || '').split(' · ')[0]; }
  function frRows(c) { return FR_ROWS[c.id] || []; }
  function frChapLabel(c) {
    var r = frRows(c);
    return r.length ? (r[0].pal || ('제' + r[0].n + '편')) : c.id;
  }
  function frMeanHtml(c) {
    var r = frRows(c), h = '';
    r.forEach(function (t) {
      var s = frSecShort(frSecByKey(t.sec));
      h += '<p class="frmean"><span>' + esc((s ? s + ' ' : '') + (t.pal || '뜻') + ' 뜻') + '</span> ' + hjHtml(t.mean || '') + '</p>';
    });
    return h;
  }
  function frFlowHtml() {
    var lead = FULL.flowLead || (STRUCT && STRUCT.lead) || '';
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 ' + TOC.length + '편 한눈에 흐름')) + '</b>' +
      (lead ? '<p class="frflow-lead">' + esc(lead) + '</p>' : '');
    TOC_SECS.forEach(function (sec, si) {
      var list = TOC.filter(function (t) { return t.sec === sec.key; });
      if (!list.length) return;
      h += '<div class="frfp cS' + (si + 1) + '">' +
        '<div class="frfp-h"><b>' + esc(sec.name) + '</b><small>' + hjHtml(sec.hanja || '') + '</small></div>' +
        (sec.note ? '<p class="frfp-one">' + esc(sec.note) + '</p>' : '') + '<ol>';
      list.forEach(function (t) {
        var ids = (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
        h += '<li><span class="frfp-n">' + esc(t.pal || ('제' + t.n + '편')) + '</span>' +
          '<span class="frfp-t"><b>' + esc(t.ko) + ' ' + hjHtml(t.hanja || '') + '</b> — ' + esc(t.mean || '') + '</span>' +
          (ids.length ? '<span class="frfp-ids">' + ids.map(function (id) { return '<i>' + esc(id) + '</i>'; }).join('') + '</span>' : '') + '</li>';
      });
      h += '</ol></div>';
    });
    h += '</section>';
    return h;
  }
  function frChapterHtml(c) {
    var p = PARTS[c.part] || {};
    var h = '<article class="frch c' + esc(c.part) + '" id="fr-ch-' + esc(c.id) + '" data-frch="' + esc(c.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(c.seal, c.part) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + (PART_ICON[c.part] || '') + ' ' + esc(p.name || '') + '</span>' +
      '<span class="frbadge ch">' + esc(c.era || frChapLabel(c)) + '</span><span class="frbadge id">' + esc(c.id) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p class="fren">' + hjHtml(c.hanja || '') + '</p></div></div>' +
      '<p class="frsub' + (hasHanja(c.sub) ? ' hjp' : '') + '">' + hjHtml(c.sub || '') + '</p>' + frMeanHtml(c);
    var qs = (c.steps || []).map(function (st) {
      return st.quote ? '<blockquote>“' + esc(st.quote) + '”<cite>— ' + esc(st.who || '') + '</cite></blockquote>' : '';
    }).join('');
    if (qs) h += '<div class="frq"><b>핵심 명대사</b>' + qs + '</div>';
    var ss = (c.steps || []).map(function (st, si) {
      return '<div class="frstep"><div class="frstep-t"><span>' + (si + 1) + '단계</span><b>' + esc(st.title || '') + '</b></div>' +
        '<p' + (hasHanja(st.scene) ? ' class="hjp"' : '') + '>' + hjHtml(st.scene || '') + '</p>' +
        (st.key ? '<p class="frkey">💡 ' + esc(st.key) + '</p>' : '') + '</div>';
    }).join('');
    if (ss) h += '<div class="frsum"><b>상황과 핵심 내용</b>' + ss + '</div>';
    if (c.actual) h += '<div class="fractual"><b>📜 박지원이 전하는 원문과 이야기</b><p' + (hasHanja(c.actual) ? ' class="hjp"' : '') + '>' + hjHtml(c.actual) + '</p></div>';
    if (c.lesson || c.apply) {
      h += '<div class="frlesson"><b>오늘의 교훈</b>' +
        (c.lesson ? '<p class="frl-main">' + hjHtml(c.lesson) + '</p>' : '') +
        (c.apply ? '<p class="frl-apply"><span>🌿 오늘의 실천</span>' + hjHtml(c.apply) + '</p>' : '') + '</div>';
    }
    h += '<div class="frch-foot"><button class="frgo" type="button" data-opensc="' + esc(c.id) + '">이 편 자세히 열기 →</button></div></article>';
    return h;
  }
  function frChapterRange(list) {
    var lo = 0, hi = 0;
    list.forEach(function (c) {
      frRows(c).forEach(function (t) {
        if (!lo || t.n < lo) lo = t.n;
        if (t.n > hi) hi = t.n;
      });
    });
    if (!lo) return '';
    return '제' + lo + (hi && hi !== lo ? '~' + hi : '') + '편';
  }
  function renderFullRead() {
    var box = $('frBody'); if (!box) return;
    var h = '<section class="frhero" aria-labelledby="frTitle">' +
      '<span class="frkick">' + esc(FULL.kicker || ('📖 전체 한눈에 보기 · ' + CH.length + '편')) + '</span>' +
      '<h2 id="frTitle">' + esc(FULL.title || '한눈에 읽기') + '</h2>' +
      (FULL.oneLine ? '<div class="frone"><b>한 줄 핵심</b><p' + (hasHanja(FULL.oneLine) ? ' class="hjp"' : '') + '>' + hjHtml(FULL.oneLine) + '</p></div>' : '') +
      (FULL.about ? '<div class="frabout"><b>저자와 배경</b><p' + (hasHanja(FULL.about) ? ' class="hjp"' : '') + '>' + hjHtml(FULL.about) + '</p></div>' : '') +
      '</section>';
    h += frFlowHtml();
    FR_KEYS.forEach(function (pk) {
      var p = PARTS[pk] || {};
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      var span = frChapterRange(list);
      h += '<section class="frpart c' + pk + '" id="fr-p-' + pk + '" aria-labelledby="fr-p-h-' + pk + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + (PART_ICON[pk] || '') + ' ' + esc(p.theme || '') + '</span>' +
        '<h2 id="fr-p-h-' + pk + '">' + esc(p.name || '') + ' <small>' + esc(span) + '</small></h2>' +
        '<p>' + esc(p.one || '') + '</p>' +
        '<p>' + esc('이야기 ' + list.length + '편 · ' + list[0].id + ' ~ ' + list[list.length - 1].id) + '</p></header>';
      list.forEach(function (c) { h += frChapterHtml(c); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var cur = FR_KEYS[0];
    FR_KEYS.forEach(function (k) {
      var el = document.getElementById('fr-p-' + k);
      if (el && el.getBoundingClientRect().top <= top) cur = k;
    });
    var bs = sc.querySelectorAll('[data-frjump]');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-frjump') === 'fr-p-' + cur;
      bs[i].classList.toggle('on', on);
      bs[i].setAttribute('aria-current', on ? 'true' : 'false');
    }
  }
  var frTick = false;
  function onFullScroll() {
    if (frTick) return; frTick = true;
    (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(function () { frTick = false; syncFrChips(); });
  }
  function frJump(id) {
    var sc = $('fullread'), el = document.getElementById(id); if (!sc || !el) return;
    var bar = sc.querySelector('.frbar');
    var off = (bar ? bar.offsetHeight : 0) + 8;
    var y = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - off;
    sc.scrollTop = y < 0 ? 0 : y;
    syncFrChips();
  }
  function openFullRead() {
    var el = $('fullread'); if (!el) return;
    if (!el.getAttribute('data-built')) { renderFullRead(); el.setAttribute('data-built', '1'); }
    el.hidden = false;
    el.scrollTop = 0;
    syncFrChips();
  }
  function closeFullRead() {
    var el = $('fullread'); if (el) el.hidden = true;
  }

  function renderQuiz() {
    var qs = quizStats();
    var wrongN = S.quiz.wrong.length;
    var sum;
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. 전 ' + CH.length + '편과 박지원 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
    else sum = '지금까지 ' + qs.solved + '문항 풀이 · 정답 ' + qs.correct + '문항' + (wrongN ? ' · 다시 풀 오답 ' + wrongN + '문항' : ' · 오답 없음!');
    $('quizSummary').textContent = sum;
    var bw = $('btnQuizWrong');
    bw.hidden = wrongN === 0;
    bw.textContent = '🔁 오답만 다시 풀기 (' + wrongN + '문항)';
    $('quizHome').hidden = !!quizRun;

    var box = $('quizPlay');
    if (!quizRun) { box.innerHTML = ''; return; }
    if (quizRun.done) { box.innerHTML = quizResultHTML(); return; }
    var q = QUIZ_BY[quizRun.list[quizRun.idx]];
    var total = quizRun.list.length;
    var picked = quizRun.picked;
    var ok = picked !== null && picked === q.a;
    var pct = Math.round((quizRun.idx / total) * 100);
    var h = '<div class="qcard">' +
      '<div class="qprog"><i style="width:' + pct + '%"></i></div>' +
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '박지원 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
      '<div class="qtext">' + hjHtml(q.q) + '</div><div class="opts">';
    for (var i = 0; i < q.o.length; i++) {
      var cls = 'opt', dis = '';
      if (picked !== null) {
        if (i === q.a) cls += ' right';
        else if (i === picked) cls += ' wrong';
        else cls += ' dim';
        dis = ' disabled';
      }
      h += '<button class="' + cls + '" type="button" data-ans="' + i + '"' + dis + '><span class="num">' + (i + 1) + '</span><span>' + hjHtml(q.o[i]) + '</span></button>';
    }
    h += '</div>';
    if (picked !== null) {
      var last = quizRun.idx >= total - 1;
      h += '<div class="exp"><b>' + (ok ? '⭕ 정답이에요!' : '❌ 아쉬워요 — 정답은 ' + (q.a + 1) + '번') + '</b>' + hjHtml(q.ex) + '</div>' +
        '<button class="bigbtn acc" type="button" data-qnext="1">' + (last ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }
    h += '</div>';
    box.innerHTML = h;
  }

  function quizResultHTML() {
    var total = quizRun.list.length, correct = quizRun.correct;
    var ratio = total ? correct / total : 0;
    var msg = ratio >= 0.9 ? '박지원의 글을 꿰뚫은 이야기꾼급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '편의 이야기를 다시 둘러보고 도전해 봐요.';
    var wrongItems = quizRun.list.filter(function (id) { return S.quiz.wrong.indexOf(id) >= 0; });
    var fixedAll = quizRun.mode === 'wrong' && wrongItems.length === 0;
    var h = '<div class="qcard qres">' +
      '<span class="tag" style="align-self:center;font-size:12.5px;font-weight:800;color:var(--red);background:var(--red-bg);border-radius:99px;padding:3px 11px">' + (quizRun.mode === 'wrong' ? '오답 다시 풀기 결과' : '퀴즈 결과') + '</span>' +
      '<div class="score">' + correct + '<small> / ' + total + '</small></div>' +
      '<p style="font-size:15.5px;font-weight:700;line-height:1.55">' + msg + '</p>';
    if (fixedAll) h += '<div class="qcelebrate">🎉 오답을 모두 바로잡았어요! 이제 오답이 없어요.</div>';
    if (wrongItems.length) {
      h += '<ul class="wronglist">' + wrongItems.map(function (id) { var q = QUIZ_BY[id]; return '<li><b>' + (q.a + 1) + '번</b>' + hjHtml(q.q) + '</li>'; }).join('') + '</ul>';
    } else if (!fixedAll) {
      h += '<p style="font-size:14px;color:var(--muted);font-weight:700">틀린 문제가 없어요. 완벽해요! 🎉</p>';
    }
    if (wrongItems.length) h += '<button class="bigbtn retry" type="button" data-qagain="wrong">🔁 오답만 다시 풀기 (' + wrongItems.length + '문항)</button>';
    h += '<button class="bigbtn ghost" type="button" data-qagain="all">전체 ' + QUIZ_N + '문항 다시 풀기</button>' +
      '<button class="bigbtn ghost" type="button" data-qhome="1">퀴즈 홈으로</button></div>';
    return h;
  }

  function startQuiz(mode) {
    var list = mode === 'wrong' ? S.quiz.wrong.slice() : QUIZ.map(function (q) { return q.id; });
    if (!list.length) return;
    quizRun = { mode: mode === 'wrong' ? 'wrong' : 'all', list: list, idx: 0, picked: null, correct: 0, done: false };
    renderQuiz();
    scrollTop();
  }
  function answerQuiz(i) {
    if (!quizRun || quizRun.picked !== null || quizRun.done) return;
    var qid = quizRun.list[quizRun.idx], q = QUIZ_BY[qid];
    if (!q || i < 0 || i >= q.o.length) return;
    quizRun.picked = i;
    var ok = i === q.a;
    if (ok) SFX.quizOk(); else SFX.quizBad();
    if (ok) {
      quizRun.correct++;
      S.quiz.ans[qid] = true;
      var wi = S.quiz.wrong.indexOf(qid);
      if (wi >= 0) {
        S.quiz.wrong.splice(wi, 1);
        if (quizRun.mode === 'wrong') {
          if (S.quiz.wrong.length === 0) queueToastFront('🎉 오답을 모두 바로잡았어요!');
          else queueToastFront('🎉 오답 하나를 바로잡았어요! 남은 오답 ' + S.quiz.wrong.length + '문항');
        }
      }
    } else {
      S.quiz.ans[qid] = false;
      if (S.quiz.wrong.indexOf(qid) < 0) S.quiz.wrong.push(qid);
    }
    saveQuiz();
    evaluateBadges();
    renderQuiz();
  }
  function quizNext() {
    if (!quizRun) return;
    if (quizRun.idx < quizRun.list.length - 1) {
      quizRun.idx++; quizRun.picked = null; renderQuiz(); scrollTop();
    } else {
      quizRun.done = true;
      if (quizRun.mode === 'wrong' && S.quiz.wrong.length === 0) unlock('b_retry');
      renderQuiz(); scrollTop();
    }
  }

  /* ── play (story) ──────────────────────── */
  function openPlay(sid) {
    var sc = CH_BY[sid]; if (!sc) return;
    AUDIO.stop();
    play = { sid: sid, step: 0, picks: [], fb: false, done: false, stars: 0, prevStars: (S.prog[sid] && S.prog[sid].stars) || 0, newBest: false, first: !S.prog[sid] };
    $('play').hidden = false;
    renderPlay();
    var pl = $('play'); pl.scrollTop = 0;
    if (S.sound) AUDIO.play(sid, 0, false);
  }
  function closePlay() {
    AUDIO.stop();
    play = null;
    $('play').hidden = true;
    $('pBody').innerHTML = '';
    renderHub();
  }
  function tierLabel(t) { return t === 2 ? '✨ 지혜로운 선택' : t === 1 ? '👌 괜찮은 선택' : '⚠️ 아쉬운 선택'; }

  function renderPlay() {
    if (!play) return;
    var sc = CH_BY[play.sid], part = PARTS[sc.part];
    $('pTitle').innerHTML = '<i>' + sc.id + '</i>' + esc(sc.title);
    if (play.done) { $('pBody').innerHTML = resultHTML(); AUDIO.sync(); return; }
    var st = sc.steps[play.step], last = play.step >= sc.steps.length - 1;
    var picked = play.fb ? play.picks[play.step] : null;
    var qkey = sc.id + '_' + (play.step + 1);
    var h = '<div class="stepdots"><div class="dot on"></div><div class="dot' + (play.step >= 1 ? ' on' : '') + '"></div><span>' + (play.step + 1) + ' / ' + sc.steps.length + '단계 · ' + sc.id + '</span></div>' +
      '<div class="scene">' +
      '<div class="sbanner"><img src="img/' + (sc.img || sc.id) + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async"></div>' +
      (AUDIO_TEXT[qkey] === st.quote ? '<div class="sbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="' + play.step + '" aria-pressed="false" title="' + esc(st.quote) + '">🔊 명대사 듣기</button></div>' : '') +
      '<div class="stop"><div class="embwrap">' + emblem(sc.seal, sc.part) + '</div>' +
      '<div style="min-width:0"><div class="stag">' + PART_ICON[sc.part] + ' ' + part.name + ' · ' + esc(sc.era) + (sc.tag && sc.tag !== sc.era ? ' · ' + esc(sc.tag) : '') + '</div><h2>' + esc(sc.title) + '</h2><div class="stitle">' + (play.step + 1) + '단계 · ' + esc(st.title) + '</div></div></div>' +
      '<p class="story">' + esc(st.scene) + '</p>' +
      '<div class="scquoteb"><p>“' + esc(st.quote) + '”</p><span>— ' + esc(st.who) + '</span></div>' +
      '<p class="scq">' + esc(st.q) + '</p></div>';
    h += '<div class="choices">';
    var mark = ['가', '나', '다'];
    for (var i = 0; i < st.opts.length; i++) {
      var o = st.opts[i];
      var cls = 'choice', extra = '';
      if (picked !== null) {
        if (i === picked) cls += ' picked';
        else { cls += ' dim'; extra = ' disabled'; }
      }
      h += '<button class="' + cls + '" type="button" data-choice="' + i + '" data-tier="' + o.tier + '"' + extra + (picked === i ? ' aria-pressed="true"' : '') + '><span class="cn">' + mark[i] + '</span><span>' + esc(o.t) + '</span></button>';
    }
    h += '</div>';
    if (picked !== null) {
      var po = st.opts[picked];
      h += '<div class="fbcard" data-tier="' + po.tier + '">' +
        '<span class="fbl">' + tierLabel(po.tier) + '</span>' +
        '<p>' + esc(po.r) + '</p>' +
        '<p class="keyline">💡 만점 포인트: ' + esc(st.key) + '</p>' +
        '<button class="bigbtn acc" type="button" data-playnext="1">' + (last ? '🏁 결과 보기 →' : '다음 장면 →') + '</button>' +
        '</div>';
    }
    $('pBody').innerHTML = h;
    AUDIO.sync();
  }

  function chooseOption(i) {
    if (!play || play.fb || play.done) return;
    var sc = CH_BY[play.sid], st = sc.steps[play.step];
    if (i < 0 || i >= st.opts.length) return;
    play.picks[play.step] = i;
    play.fb = true;
    var ptier = st.opts[i].tier;
    if (ptier === 2) SFX.best(); else if (ptier === 1) SFX.okay(); else SFX.bad();
    renderPlay();
    try {
      var fb = document.querySelector('#pBody .fbcard');
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch (e) {}
  }

  function playNext() {
    if (!play || !play.fb) return;
    var sc = CH_BY[play.sid];
    if (play.step < sc.steps.length - 1) {
      play.step++; play.fb = false; renderPlay();
      var pl = $('play'); pl.scrollTop = 0;
      if (S.sound) AUDIO.play(sc.id, play.step, false); else AUDIO.stop();
    } else {
      finishScenario();
    }
  }

  function finishScenario() {
    AUDIO.stop();
    var sc = CH_BY[play.sid];
    var tiers = sc.steps.map(function (st, i) { return st.opts[play.picks[i]].tier; });
    var sum = tiers.reduce(function (a, b) { return a + b; }, 0);
    var stars = sum >= 4 ? 3 : sum >= 2 ? 2 : 1;
    var prev = S.prog[sc.id] || { stars: 0 };
    var prevStars = prev.stars || 0;
    play.stars = stars; play.sum = sum; play.done = true;
    play.newBest = stars > prevStars;
    S.prog[sc.id] = { stars: Math.max(prevStars, stars), picks: play.picks.slice(), tiers: tiers, tries: (prev.tries || 0) + 1 };
    jset(K.prog, S.prog);

    var ids = doneIds();
    var allDone = ids.length >= CH.length;
    var starTotal = totalStars();
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 박지원 한문단편선 전 ' + CH.length + '편을 모두 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 시대를 꼬집어 읽는 이가 되셨어요');
    evaluateBadges();
    renderHub();
    renderPlay();
    SFX.result(stars);
    var pl = $('play'); pl.scrollTop = 0;
  }

  function resultHTML() {
    var sc = CH_BY[play.sid], part = PARTS[sc.part];
    var picks = play.picks, stars = play.stars;
    var sum = {}, maxd = {};
    STAT_KEYS.forEach(function (k) { sum[k] = 0; maxd[k] = 0; });
    sc.steps.forEach(function (st, i) {
      var o = st.opts[picks[i]];
      STAT_KEYS.forEach(function (k) {
        sum[k] += (o.d && o.d[k]) || 0;
        var m = 0; st.opts.forEach(function (x) { if (x.d && x.d[k] > m) m = x.d[k]; });
        maxd[k] += m;
      });
    });
    var h = '<div class="rcard">' +
      '<div class="rtop">' +
      '<span class="rtag">' + PART_ICON[sc.part] + ' ' + part.name + (sc.tag ? ' · ' + esc(sc.tag) : '') + ' · 편 완료</span>' +
      '<div class="rtitle"><div class="embwrap" style="flex:0 0 52px;width:52px;height:52px">' + emblem(sc.seal, sc.part) + '</div><h2>' + esc(sc.title) + '<small>' + hjHtml(sc.hanja) + ' · ' + hjHtml(sc.sub) + '</small></h2></div>' +
      '<div class="resstars pop" aria-label="별 ' + stars + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= stars ? 'on' : 'off') + '">★</span>';
    h += '</div>';
    var note;
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 박지원의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 박지원의 지혜를 그대로 골랐어요.');
    else if (!play.prevStars) note = '첫 도전 결과예요';
    else if (play.newBest) note = '최고 기록 갱신! ★' + stars + ' 달성';
    else note = '최고 기록 ★' + play.prevStars + (stars < play.prevStars ? ' · 이번엔 ★' + stars : '');
    h += '<div class="resnote">' + note + '</div>' +
      '<div class="resrow">';
    STAT_KEYS.forEach(function (k) {
      var v = sum[k], mx = Math.max(1, maxd[k]);
      var pct = Math.min(100, Math.round((v / mx) * 100));
      h += '<div class="resstat"><em>' + STATS[k] + '</em><b>' + v + '</b><i><u style="width:' + pct + '%"></u></i></div>';
    });
    h += '</div></div>';

    var akey = sc.id + '_1';
    if (AUDIO_TEXT[akey]) h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="0" aria-pressed="false" title="' + esc(AUDIO_TEXT[akey] || '') + '">🔊 명대사 듣기</button><p class="audcap">“' + esc(AUDIO_TEXT[akey]) + '”</p></div>';
    h += '<div class="rblock actual"><div class="rh">📜 박지원이 전하는 그 장면</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">🖋️ 연암이 남긴 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
    h += '<div class="rblock apply"><div class="rh">🌿 오늘의 삶에 적용</div><p>' + hjHtml(sc.apply) + '</p></div>';

    var misses = [];
    sc.steps.forEach(function (st, idx) {
      var o = st.opts[picks[idx]];
      if (o.tier !== 2) {
        var best = null;
        st.opts.forEach(function (x) { if (x.tier === 2) best = x; });
        misses.push({ idx: idx, st: st, picked: o, best: best });
      }
    });
    if (!misses.length) {
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 연암의 지혜를 삶의 길로 삼았습니다.</p></div>';
    } else {
      h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">';
      misses.forEach(function (m) {
        h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + hjHtml(m.picked.t) + '</em><br>만점 선택: <em>' + hjHtml(m.best.t) + '</em><br>💡 ' + hjHtml(m.st.key) + '</li>';
      });
      h += '</ul></div>';
    }

    h += '<div class="ract">';
    h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 편 백과 보기</button>';
    if (doneIds().length >= CH.length) h += '<button class="bigbtn acc" type="button" data-opencert="1">🏆 완주 수료증 보기</button>';
    h += '<button class="bigbtn ghost" type="button" data-replay="' + sc.id + '">↻ 이 편 다시 도전</button>' +
      '<button class="bigbtn ghost" type="button" data-back="1">← 편 목록으로</button></div></div>';
    return h;
  }

  /* ── certificate ─────────────────────────── */
  function renderCert() {
    var ids = doneIds(), stars = totalStars(), qs = quizStats();
    var name = S.certName || DEFAULT_NAME;
    $('certWho').textContent = name;
    var inp = $('certName');
    if (inp.value !== (S.certName || '')) inp.value = S.certName || '';
    inp.placeholder = DEFAULT_NAME;
    $('certDate').textContent = S.certDate || todayStr();
    $('certSentence').textContent = stars >= MAXS
      ? '《박지원 한문단편선》 전 ' + CH.length + '편을 모두 3★ 만점(' + MAXS + '★)으로 허생과 양반, 시대를 꼬집는 지혜를 새겼기에 이 수료증을 드립니다.'
      : '《박지원 한문단편선》 전 ' + CH.length + '편을 모두 완주하여 허생과 양반, 시대를 꼬집는 지혜를 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>편</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 시대를 꼬집어 읽는 이입니다!'
      : '별 ' + stars + ' / ' + MAXS + ' — 완료한 편을 “다시 도전”해 3★을 모으면 ' + MAXS + '★ 만점!';
  }
  function openCert() {
    if (doneIds().length < CH.length) return;
    if (!S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); }
    renderCert();
    showModal('certOv');
    if (totalStars() >= MAXS) { SFX.cert(); startConfetti(); }
  }
  function closeCert() {
    hideModal('certOv');
    stopConfetti();
  }

  var confettiOn = false;
  function stopConfetti() {
    var cv = $('certFx'); if (!cv) return;
    if (cv._raf) { cancelAnimationFrame(cv._raf); cv._raf = 0; }
    try { var c = cv.getContext('2d'); if (c) c.clearRect(0, 0, cv.width, cv.height); } catch (e) {}
    confettiOn = false;
  }
  function startConfetti() {
    var cv = $('certFx'); if (!cv) return;
    try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var ctx = null; try { ctx = cv.getContext('2d'); } catch (e) {}
    if (!ctx) return;
    if (cv._raf) cancelAnimationFrame(cv._raf);
    var w = cv.width = window.innerWidth || 360, h = cv.height = window.innerHeight || 640;
    var colors = ['#F0C24E', '#E7BE55', '#FFF0B8', '#D9A441', '#B8860B', '#FFE9A8'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      parts.push({
        x: Math.random() * w, y: -20 - Math.random() * h * 0.7,
        vx: (Math.random() - 0.5) * 1.8, vy: 1.5 + Math.random() * 2.8,
        r: 3 + Math.random() * 4.5, a: Math.random() * Math.PI, va: (Math.random() - 0.5) * 0.22,
        c: colors[i % colors.length], sq: Math.random() < 0.55
      });
    }
    var t0 = Date.now(), dur = 5200;
    confettiOn = true;
    function frame() {
      if (!confettiOn) return;
      var el = Date.now() - t0;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.a += p.va;
        if (p.y > h + 20 && el < dur) { p.y = -20; p.x = Math.random() * w; }
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.globalAlpha = el < dur ? Math.max(0, 1 - (el / dur) * 0.5) : Math.max(0, 1 - (el - dur) / 600);
        ctx.fillStyle = p.c;
        if (p.sq) ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        else { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.7, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      if (el < dur + 650) cv._raf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, w, h); cv._raf = 0; }
    }
    cv._raf = requestAnimationFrame(frame);
  }

  /* ── modals ──────────────────────────────── */
  function showModal(id) { var el = $(id); if (el) el.hidden = false; }
  function hideModal(id) { var el = $(id); if (el) el.hidden = true; }

  function resetResetModal() { hide($('resetStep2'), true); hide($('resetStep1'), false); }
  function openReset() { resetResetModal(); showModal('resetOv'); }
  function closeReset() { hideModal('resetOv'); resetResetModal(); }
  function doReset() {
    AUDIO.stop();
    [K.prog, K.read, K.quiz, K.quizWrong, K.badges, K.certName, K.certDate].forEach(lsDel);
    S.prog = {}; S.read = {}; S.quiz = { ans: {}, wrong: [] }; S.badges = {}; S.certName = ''; S.certDate = '';
    play = null; quizRun = null;
    $('play').hidden = true; $('quizPlay').innerHTML = '';
    closeReset();
    renderHub(); renderSci(); renderQuiz(); renderBadges();
    queueToast('모든 기록을 0으로 초기화했어요');
  }

  /* ── tabs ────────────────────────────────── */
  function scrollTop() { try { window.scrollTo(0, 0); } catch (e) {} }
  function setTab(tab) {
    ui.tab = tab;
    ['hub', 'sci', 'quiz'].forEach(function (t) { hide($('view-' + t), t !== tab); });
    var btns = document.querySelectorAll('.tabbar button');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-tab') === tab);
    if (tab === 'hub') renderHub();
    else if (tab === 'sci') renderSci();
    else renderQuiz();
    scrollTop();
  }

  /* ── events ──────────────────────────────── */
  function bind() {
    $('btnToc').addEventListener('click', openToc);
    $('tocClose').addEventListener('click', function () { hideModal('tocOv'); });
    $('tocOv').addEventListener('click', function (e) { if (e.target === $('tocOv')) hideModal('tocOv'); });

    $('btnHelp').addEventListener('click', function () { showModal('helpOv'); });
    $('helpClose').addEventListener('click', function () { hideModal('helpOv'); });
    $('helpOv').addEventListener('click', function (e) { if (e.target === $('helpOv')) hideModal('helpOv'); });

    $('btnCert').addEventListener('click', openCert);
    $('certClose').addEventListener('click', closeCert);
    $('certOv').addEventListener('click', function (e) { if (e.target === $('certOv')) closeCert(); });
    $('certName').addEventListener('input', function () {
      var v = $('certName').value.slice(0, 20);
      $('certWho').textContent = v || DEFAULT_NAME;
    });
    $('certName').addEventListener('change', function () {
      S.certName = $('certName').value.slice(0, 20);
      jset(K.certName, S.certName);
      $('certWho').textContent = S.certName || DEFAULT_NAME;
    });
    $('certName').addEventListener('blur', function () {
      S.certName = $('certName').value.slice(0, 20);
      jset(K.certName, S.certName);
    });

    $('btnReset').addEventListener('click', openReset);
    $('resetCancel').addEventListener('click', closeReset);
    $('resetNo').addEventListener('click', closeReset);
    $('resetNext').addEventListener('click', function () { hide($('resetStep1'), true); hide($('resetStep2'), false); });
    $('resetYes').addEventListener('click', doReset);
    $('resetOv').addEventListener('click', function (e) { if (e.target === $('resetOv')) closeReset(); });

    $('pBack').addEventListener('click', function () { closePlay(); });

    $('btnQuizStart').addEventListener('click', function () { startQuiz('all'); });
    $('btnQuizWrong').addEventListener('click', function () { startQuiz('wrong'); });

    var tabs = document.querySelectorAll('.tabbar button');
    for (var i = 0; i < tabs.length; i++) {
      (function (b) { b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); }); })(tabs[i]);
    }

    $('frClose').addEventListener('click', closeFullRead);
    $('frTop').addEventListener('click', function () { var sc = $('fullread'); if (sc) sc.scrollTop = 0; syncFrChips(); });
    $('fullread').addEventListener('scroll', onFullScroll, { passive: true });

    document.addEventListener('click', onDelegated);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('fullread').hidden) { closeFullRead(); return; }
      if (!$('certOv').hidden) { closeCert(); return; }
      if (!$('tocOv').hidden) { hideModal('tocOv'); return; }
      if (!$('helpOv').hidden) { hideModal('helpOv'); return; }
      if (!$('resetOv').hidden) { closeReset(); return; }
      if (play && !$('play').hidden) closePlay();
    });
  }

  function onDelegated(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-tab],[data-part],[data-chapmode],[data-open],[data-filter],[data-card-toggle],[data-opensc],[data-gocard],[data-replay],[data-back],[data-playnext],[data-choice],[data-ans],[data-qnext],[data-qagain],[data-qhome],[data-opencert],[data-sound-toggle],[data-audio-btn],[data-openfr],[data-frjump]') : null;
    if (!t) return;
    if (t.hasAttribute('data-openfr')) { hideModal('tocOv'); openFullRead(); return; }
    if (t.hasAttribute('data-frjump')) { frJump(t.getAttribute('data-frjump')); return; }
    if (t.hasAttribute('data-sound-toggle')) { toggleSound(); return; }
    if (t.hasAttribute('data-audio-btn')) {
      var asid = t.getAttribute('data-audio-btn');
      var astep = parseInt(t.getAttribute('data-audio-step') || '0', 10);
      AUDIO.toggle(asid, astep);
      return;
    }
    if (t.hasAttribute('data-part')) { ui.part = t.getAttribute('data-part'); renderHub(); return; }
    if (t.hasAttribute('data-chapmode')) { ui.chapMode = t.getAttribute('data-chapmode'); renderHub(); return; }
    if (t.hasAttribute('data-open')) { openPlay(t.getAttribute('data-open')); return; }
    if (t.hasAttribute('data-choice')) { chooseOption(parseInt(t.getAttribute('data-choice'), 10)); return; }
    if (t.hasAttribute('data-playnext')) { playNext(); return; }
    if (t.hasAttribute('data-gocard')) { goCard(t.getAttribute('data-gocard')); return; }
    if (t.hasAttribute('data-replay')) { openPlay(t.getAttribute('data-replay')); return; }
    if (t.hasAttribute('data-back')) { closePlay(); setTab('hub'); return; }
    if (t.hasAttribute('data-opencert')) { openCert(); return; }
    if (t.hasAttribute('data-filter')) { ui.filter = t.getAttribute('data-filter'); renderSci(); return; }
    if (t.hasAttribute('data-card-toggle')) { toggleCard(t.getAttribute('data-card-toggle')); return; }
    if (t.hasAttribute('data-opensc')) {
      var sid = t.getAttribute('data-opensc');
      if (!$('fullread').hidden) closeFullRead();
      hideModal('tocOv');
      setTab('hub');
      if (CH_BY[sid]) ui.part = CH_BY[sid].part;
      renderHub();
      openPlay(sid);
      return;
    }
    if (t.hasAttribute('data-ans')) { answerQuiz(parseInt(t.getAttribute('data-ans'), 10)); return; }
    if (t.hasAttribute('data-qnext')) { quizNext(); return; }
    if (t.hasAttribute('data-qagain')) { startQuiz(t.getAttribute('data-qagain')); return; }
    if (t.hasAttribute('data-qhome')) { quizRun = null; renderQuiz(); scrollTop(); return; }
  }

  /* ── init ────────────────────────────────── */
  function init() {
    loadState();
    bind();
    renderHub();
    renderSci();
    renderToc();
    renderQuiz();
    renderBadges();
    setTab('hub');
    refreshSoundUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
