/* 🍃 열자 · 바람을 타고 노니는 지혜 — app logic (100% offline) */
(function () {
  'use strict';

  var LZ = window.LZ || {};
  var PARTS = LZ.PARTS || {};
  var CH = LZ.CHAPTERS || [];
  var CARDS = LZ.CARDS || [];
  var QUIZ = LZ.QUIZ || [];
  var BADGES = LZ.BADGES || [];
  var TOC = LZ.TOC || [];
  var TOC_SECS = LZ.TOC_SECS || [];
  var STRUCT = LZ.STRUCT || null;
  var STATS = LZ.STATS || { heo: '허심', byeon: '변화', un: '운명', ja: '자유' };
  var STAT_KEYS = ['heo', 'byeon', 'un', 'ja'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"Y01":"밤하늘 아래 잠 못 이루는 기나라 사람과 하늘을 가리키며 이야기하는 이웃 — 천서편 기우","Y02":"태산 아래 들판에서 사슴 가죽 옷에 노끈 띠를 두르고 거문고를 타며 노래하는 영계기 — 천서편 삼락","Y03":"구름과 바람을 타고 동서로 날아가는 열자와 하늘 높이 흩날리는 마른 잎 — 황제편 어풍이행","Y04":"아침 바닷가에서 갈매기 떼와 어울리는 사람과 멀리서 지켜보는 아버지 — 황제편 해옹과 갈매기","Y05":"구름 위에 솟은 금은 궁전과 중천의 대 위에서 하늘로 오르는 주목왕과 화인 — 주목왕편 화인의 나라","Y06":"낮에는 부자의 집에서 일하고 밤에는 궁궐의 임금이 되어 꿈꾸는 늙은 일꾼 — 주목왕편 윤씨의 꿈","Y07":"공자 앞에 앉아 네 제자의 이야기를 듣는 자하와 겹쳐 보이는 안회·자공·자로·자장 — 중니편 겨루지 않는 배움","Y08":"아흔 살 우공이 자손 셋과 흙을 바구니에 담아 산 사이를 오르고, 웃는 지수와 하늘의 신 — 탕문편 우공이산","Y09":"지는 해를 향해 달리다 목이 말라 황하에 엎드린 과보와, 그가 버린 지팡이에서 돋는 복숭아나무 숲 — 탕문편 과보축일","Y10":"거문고를 타는 백아와 곁에 앉아 소리를 듣는 종자기, 그 뒤로 태산과 흐르는 강 — 탕문편 고산유수","Y11":"수레 덮개만 한 아침 해와 쟁반만 한 낮 해를 가리키며 다투는 두 아이와 그 앞에 선 공자 — 탕문편 양소아 변일","Y12":"마주 앉아 서로 묻는 힘과 운명, 그 사이로 팽조와 안연, 궁궁한 공자의 그림자 — 역명편 힘과 운명","Y13":"관중과 포숙아가 나란히 앉아 장부를 펴고, 뒤로 제나라 궁궐과 수레 — 역명편 관포지교","Y14":"거문고와 술잔 곁에서 느긋이 앉은 양주와, 삼백 년 이름 대신 오늘의 밥 한 끼를 차리는 상 — 양주편 양주의 삶","Y15":"갈림길이 여러 갈래로 뻗은 언덕에서 양을 찾아 헤매는 이웃과, 종일 웃지 않는 양주 — 설부편 망양지탄","Y16":"이웃집 아들을 흘깃 보며 도끼를 찾는 사내와, 골짜기를 파헤치다 도끼를 드는 순간 — 설부편 의인투부"};
  var AUDIO_TEXT = {"Y01_1":"기나라에 어떤 사람이 하늘과 땅이 무너져 몸 둘 곳이 없을까 걱정하여 잠과 밥을 잃었다.","Y01_2":"하늘이 무너진다고 말하는 것도 그르고, 무너지지 않는다고 말하는 것도 그르다. 무너짐과 무너지지 않음은 내가 알 바가 아니다.","Y02_1":"하늘이 만물을 낳을 때 사람만큼 귀한 것은 없는데, 내가 그 사람이 되었으니 첫째 기쁨입니다.","Y02_2":"가난함은 선비의 보통 일이고, 죽음은 사람의 끝입니다. 보통을 따라 살다 끝을 맞으니 무엇을 근심하겠습니까?","Y03_1":"마음이 엉기고 몸이 풀려 뼈와 살이 모두 녹아내렸다. 이윽고 모르겠다 — 바람이 나를 타는 것인지, 내가 바람을 타는 것인지.","Y03_2":"겨우 몇 달 머물렀을 뿐인데 벌써 몇 번이나 화내고 원망하느냐. 바람을 타고 하늘을 날기를 어찌 기대하겠느냐?","Y04_1":"바다를 좋아하는 사람이 있어, 날마다 아침이면 바다로 나가 갈매기와 함께 놀았다. 날아드는 갈매기가 백 마리가 넘어도 그치지 않았다.","Y04_2":"이튿날 다시 바다에 나가니 갈매기들이 춤만 추고 내려오지 않았다. 지극한 말은 말을 버리고, 지극한 함은 함이 없다.","Y05_1":"화인의 궁은 금과 은으로 짜고 구슬과 옥으로 얽어 구름과 비 위에 솟았으니, 내려다보니 왕의 궁궐이 흙덩이 쌓은 듯하였다.","Y05_2":"화인이 말했다. “제가 왕과 함께 신으로 노닐었을 뿐, 형체가 어찌 움직였겠습니까?”","Y06_1":"낮에는 종으로 괴롭겠지만 밤에는 사람의 임금이 되어 그 즐거움이 비할 데 없으니, 무슨 원망이 있겠는가?","Y06_2":"깸과 꿈을 모두 차지하려 하니 어찌 될 수 있겠는가? 윤씨는 일꾼의 부역을 줄이고 자기 걱정을 덜어 병이 나았다.","Y07_1":"안회의 어짊은 나보다 낫고, 자공의 말재주는 나보다 낫고, 자로의 용맹은 나보다 낫고, 자장의 장중함은 나보다 낫다.","Y07_2":"안회는 어질 수는 있어도 되돌아올 줄 모르고, 자공은 말을 잘하면서도 입을 다물 줄 모른다.","Y08_1":"나와 너희가 다 같이 힘을 다해 험한 산을 평평하게 하여 남으로 통하게 하면 어떻겠느냐?","Y08_2":"자손은 끝이 없어도 산은 더 커지지 않는다. 무엇을 근심하여 평평하게 하지 못하겠는가?","Y09_1":"과보가 자기 힘을 헤아리지 않고 해의 그림자를 좇아 달렸다. 목이 말라 물을 마시다 길에서 죽었으나, 버린 지팡이가 복숭아 숲이 되었다.","Y09_2":"과보가 버린 지팡이에 그 몸에서 흐른 피와 살이 배어 복숭아 숲이 되었으니, 천 리가 넘게 이어졌다.","Y10_1":"백아가 뜻을 높은 산에 두면 종자기가 말했다. 우뚝하기가 태산 같습니다. 뜻을 흐르는 물에 두니 넘실거리기가 강과 바다 같습니다.","Y10_2":"종자기가 죽자 백아는 평생 다시 거문고를 타지 않았다. 소리를 알아듣는 이가 없으니 무엇을 위해 타겠는가?","Y11_1":"해가 처음 솟을 때는 수레 덮개만 하더니 낮이 되면 쟁반만 해지니, 가까우면 작고 멀면 큰 것이 아닙니까?","Y11_2":"공자가 결단하지 못하자 두 아이가 웃으며 말했다. 누가 선생님이 많이 안다고 했습니까?","Y12_1":"힘은 묻고 운명은 답했다. 팽조의 지혜는 요순보다 못하지 않았으나 팔백 살을 살았고, 안연은 열여덟에 죽었다.","Y12_2":"운명이 말했다. 이미 운명이라 불리는데 누가 제어할 것이 있겠는가? 곧은 것은 밀어 주고 굽은 것은 맡아 둘 뿐이다.","Y13_1":"나를 낳은 것은 부모요, 나를 아는 것은 포숙아입니다. 포숙아는 내가 작은 절개를 부끄러워하지 않고 이름이 천하에 드러나지 못함을 부끄러워함을 알았습니다.","Y13_2":"포숙아는 관중을 원수로 섬겼던 임금에게 그를 천거하며 말했다. 관중이 아니면 패업을 이룰 수 없습니다.","Y14_1":"사람이 태어나서 무엇을 하며 즐기겠는가? 아름다운 옷과 맛있는 음식, 귀와 눈의 즐거움이다. 그러나 그것을 누리는 동안에도 늘 만족할 수는 없다.","Y14_2":"사람이 쉬지 못하는 까닭은 오래 살고 싶음과 이름과 자리와 재물 때문이다. 이것을 좇으면 겉으로 살고, 누리지 않으면 제 안에서 명을 다스린다.","Y15_1":"양 한 마리를 잃었는데 어째서 이렇게 많은 사람을 동원하는가? 갈림길이 많기 때문입니다. 갈림길 속에 또 갈림길이 있어 어디로 갔는지 알 수 없었습니다.","Y15_2":"큰길은 갈림길이 많아 양을 잃고, 배우는 사람은 방도가 많아 삶을 잃는다. 오직 하나로 돌아가야 얻음과 잃음이 사라진다.","Y16_1":"도끼를 잃은 사람이 이웃집 아들을 보니, 걷는 모습도 얼굴빛도 말하는 모습도 모두 도끼를 훔친 듯하였다.","Y16_2":"골짜기를 파헤치다 도끼를 찾은 뒤 다시 이웃집 아들을 보니, 움직이는 모습 어느 것 하나 도끼를 훔친 듯하지 않았다."};

  var CAT_NAME = { P1: '하늘과 마음을 비우다', P2: '뜻을 세우고 산을 옮기다', P3: '운명과 자유를 껴안다', I: '핵심 개념' };
  var PART_ICON = { P1: '🟢', P2: '🔵', P3: '🟠' };
  var CHIP_BASE = { all: '전체', P1: '🟢 하늘과 마음을 비우다', P2: '🔵 뜻을 세우고 산을 옮기다', P3: '🟠 운명과 자유를 껴안다', I: '🧭 개념' };
  var DEFAULT_NAME = '바람을 타는 나그네';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'lz2.progress', read: 'lz2.read', quiz: 'lz2.quiz', quizWrong: 'lz2.quizWrong',
    badges: 'lz2.badges', certName: 'lz2.certName', certDate: 'lz2.certDate', sound: 'lz2.sound'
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
    var src = '一일三삼上상不불且차世세並병中중主주之지乎호乘승九구也야井정人인以이休휴伯백來래偃언免면入입六륙其기冥명冰빙出출刀도刃인分분則즉勝승化화北북匠장厚후去거口구古고可가同동名명君군吾오周주呴구和화哀애哉재唯유喜희喻유在재地지均균坐좌塗도墮타夏하外외夢몽大대天천夫부好호如여妻처子자孰숙安안官관室실害해容용寇구寢침實실寧녕封봉將장尾미山산巨거己기已이帝제庖포弔조形형往왕待대後후得득從종御어徹철心심必필志지忘망怒노恢회惠혜惼편意의應응我아或혹所소手수技기拘구文문方방於어日일明명昔석是시時시曳예有유朝조木목未미栩우梁량樂악歌가正정此차死사氣기水수江강沫말河하況황泉천洴병海해涸학湖호澼벽濕습濟제濠호濡유濮복火화為위無무然연煎전爲위物물猴후猶유獨독生생用용留류異이皆개盆분相상矣의知지神신秋추窮궁筌전箕기篤독精정糟조絖광縣현者자而이耳이聖성聰총聲성職직聽청肢지胡호能능膏고臣신自자至지與여舟주船선若약莊장莫막萬만藏장藥약處처虛허虧휴蛙와蝶접蟲충術술見견解해觸촉言언語어論론謂위讀독財재貴귀踞거身신辯변逍소通통進진遊유道도遙요適적鏡경鑑감間간陸륙集집雖수離리靜정非비順순養양餘여骨골體체魄백魚어鯈수鯤곤鳥조鵬붕鶴학黜출鼓고齊제齋재龍룡龜귀七칠丈장乃내亡망似사傷상儵숙充충全전務무南남友우善선嘗상央앙存존它타宗종尻고師사常상德덕忽홀思사息식情정惡악才재故고曰왈望망沌돈混혼渻성渾혼焉언王왕竅규符부紀기脊척衛위視시試시變변迎영達달鑿착長장雞계食식首수駘태鬥두鳴명騈변拇무馬마蹄제胠거篋협宥유運운刻각繕선性성田전庚경桑상楚초徐서鬼귀陽양寓우讓양盜도跖척說설劍검漁어父부列렬禦어下하內내篇편雜잡丘구久구亂란事사二이五오亦역仁인今금介개伏복何하余여作작使사侈치侯후俗속保보倪예偏편備비儃단兒아八팔公공共공兵병具구冠관冬동函함初초前전剔척加가動동勞로匡광匱궤十십博박卮치危위厭염及급反반取취受수右우吞탄告고味미呼호命명哭곡問문喪상喫끽嗄사嗌익嗚오嗥호嚴엄囊낭四사因인固고國국垂수埴식堊악士사壽수多다失실奪탈女녀始시威위媒매學학宇우守수宙주定정寒한察찰尊존尸시屎시履리左좌巾건市시平평年년幾기庶서弊폐強강影영彼피復복恐공恬념患환悲비惑혹惜석愈유慎신憂우憊비成성戰전扃경抱포指지捧봉掜예探탐揖읍握악揭게搖요擊격擔담攝섭收수效효敖오敗패敢감敬경數수斂렴料료斤근斬참斲착斷단施시旁방旦단旬순易이星성春춘書서曼만月월服복朱주東동枝지案안桔길械기棺관槔고槨곽機기欲욕歲세歸귀每매毛모氏씨民민求구汝여決결治치法법流류浮부淡담淫음深심清청溺익滅멸滑활漫만灸구烏오燒소爨찬爭쟁狗구狶희獲획獸수玄현玉옥珠주璣기璧벽瓦와甓벽由유畫화疣우疾질病병瘦수發발白백百백皮피盈영盛성盡진監감目목直직眇묘真진瞚순矉빈矩구短단石석碭탕礴박稊제稗패種종穿천突돌竊절立립竭갈端단競경笑소粹수純순終종絕절絺치緘함編편縢등繡수繩승續속罔망罟고美미羞수義의翹교翼익耕경聞문肝간肺폐胸흉脛경臝라致치舉거舍사舛천般반色색芻추苦고草초葛갈葬장蒙몽蓬봉蔽폐蕩탕藉자蘇소蘧거虎호蝸와螻루蟻의蠅승蠻만行행衍연衣의襲습西서規규親친角각詬구誅주誠성諸제譴견譽예豈기象상負부貧빈質질贅췌走주趨추足족踐천車차載재辰진送송逐축連련過과遠원遭조遷천邪야郢영郤극郭곽醜추里리重중鉤구鐍굴門문閉폐開개附부除제陳진雒낙雪설雲운霜상響향領령頭두頸경顰빈風풍飲음駁박駒구高고鬚수鬢빈鬱울魏위鳧부鳶연鼻비齎재齕흘老로令령企기侮모信신倚의傾경先선光광兩량兮혜凶흉利리剛강力력功공勇용千천又우各각合합含함咎구器기圖도土토埏연執집堂당堅견塵진太태奇기奧오妄망妖요妙묘姓성孔공字자寂적富부寡과寥요寵총小소少소尚상尤우居거層층希희廢폐建건式식弓궁弱약張장徒도微미怨원悠유悶민愛애戶호拔발持지挫좌揣췌損손改개政정教교斯사新신既기晩만智지曲곡末말枉왕枯고柔유根근棄기極극槁고樸박次차歙흡止지武무殆태殺살母모毫호汎범沖충淳순淵연滿만烹팽牖유牝빈甚심畏외畜휵當당益익盲맹祥상禍화福복積적空공窪와紛분累루細세經경缺결脆취臺대芸운衆중觀관諾낙谷곡貨화費비賢현起기輕경輻복轂곡轍철辱욕迷미迹적退퇴遂수遺유金금銳예鎮진隅우雄웅雌자難난音음饑기驕교驚경鮮선云운交교享향亭정什십代대伐벌佐좌佳가修수倉창倍배僞위儉검儼엄兆조克극兌태兕시制제割할勢세勤근勿물卻각召소司사吹취嗇색垢구基기塞색壯장夷이夸과奈내奉봉契계奢사妨방嬰영孝효孩해孫손宜의客객宰재家가寄기寶보寸촌專전尺척屈굴屬속川천巧교帶대廣광彌미彰창徑경徙사忌기忠충恃시恍황惚홀惟유愚우慈자慧혜懷회懼구戎융抑억抗항拙졸拱공推추搏박攻공救구散산敦돈敵적旣기早조昏혼昧매普보曠광朘최本본果과柢저棘극楗건榮영橐탁歔허殃앙毒독比비沒몰泊박泣읍注주泰태活활涉섭淸청渙환滋자熙희熱열營영爽상牡모牢뢰犬견狂광狎압獵렵珞락琭록瑕하甘감甲갑畋전疏소登등眞진眾중矜긍示시社사祀사祭제禮례私사稅세稷직窈요窺규筋근策책籌주籥약糞분約약素소結결網망綵채綿면繟천置치羸리聾롱肖초育육脫탈腹복興흥荊형蒞리蓋개蕪무薄박號호被피補보褐갈覆복託탁訥눌詰힐諱휘謀모謫적識식譬비谿계豐풍豫예責책賊적賤천赤적跨과躁조軍군輜치輟철輿여辭사遇우還환邦방郊교鄕향鄰린配배釋석關관阿아陰음隨수隱은隳휴雨우靈령飄표飮음餌이馳치駟사騁빙驟취黑흑仇구仲중任임位위儲저兔토典전冀기凡범刑형刖월劫겁勁경匹필厲려參참喉후喩유堯요壞괴奸간姦간孤고宋송宣선導도府부度도廩늠弒시弗불循순徵징恩은慕모慶경憤분憲헌戮륙扁편折절授수揚양撓요操조放방昭소期기林림柄병株주桀걸桂계桓환椒초櫃궤櫝독權권毅의湣민澤택濫남燭촉牆장獻헌玫매理리瑰괴璞박申신疑의盾순矛모矯교秦진竽우管관綴철罪죄罰벌罷파羽우翠취耒뢰腠주著저蔡채薰훈蘭란蚓인蚯구蛇사蠹두診진詭궤誑광請청貞정買매資자賞상賣매越월輯집逃도逆역途도避피鄭정醉취陷함隙극霧무霽제面면鞅앙韓한題제類류顯현飛비飭칙飾식騎기騰등髓수鬻육鱗린鵲작于우仞인伊이伍오佩패便편俱구倒도借차僻벽儀의儒유償상兄형兼겸削삭劒검助조勸권卒졸史사后후吏리吮연喑음嘿묵圍위垤질壅옹夜야夭요奚해娛오完완寐매審심尹윤屨구屯둔州주席석干간幸행床상庸용弦현彀구彊강役역忍인忤오急급怯겁悍한慢만憎증憚탄懸현扞한拂불拍박掇철擇택據거擧거暈훈曖애曾증最최朋붕材재柙압栗률業업槩개樹수欺기殘잔殷은毋무沉침洗세浴욕湯탕漏루炭탄照조燕연爪조爵작牙아狸리猛맹琢탁疵자痛통的적省성矢시禁금禄록禾화移이稱칭穗수筴책簡간絶절緩완繁번羅라羣군羿예習습耗모肉육背배脣순臨림舜순良량苟구茅모萌맹董동蓄축薦천虜로蚤조血혈衡형要요計계訟송設설誣무課과謁알讎수豹표貪탐貳이賁분赦사赴부踴용躓지輪륜轉전轡비近근逞령造조部부鄉향鄙비醫의量량鈞균銖수錙치闇암雀작雕조雷뇌霆정鞭편韋위顧고飢기餓아驗험黨당鼠서齒치俠협傲오商상工공懾섭戇당挾협磏렴詔조諂첨談담讒참陋루佾일冶야雍옹述술罕한顏안路로季계予여仕사佞녕倦권倩천優우允윤切절叔숙回회堪감夕석奴노寬관巷항廐구弘홍彫조彬빈念념恂순恕서恥치恭공愼신慍온慮려戒계敏민晝주朽후松송柏백溫온烈렬焚분瓢표盼반簞단絞교絢현繪회肆사舊구葸사衰쇠詩시誨회諒량諫간踰유辟벽迅신逝서速속野야降항丑추滕등婁루章장乏핍仰앙俯부原원孟맹就취幼유弟제怍작悅열惻측愧괴振진掌장掩엄柳류浩호源원溝구澮회煖난熊웅眸모禽금科과答답膚부英영逸일飽포傑걸傳전元원兎토刎문即즉厄액句구吳오尼니布포帳장帷유幄악序서廉렴抵저晏안會회朕짐柱주殖식淮회游유準준演연漢한狡교皇황破파碎쇄祖조稽계節절膽담臥와舌설蕭소薪신藺린表표訖흘記기趙조蹤종追추酷혹陣진險험霸패項항頗파願원騅추騷소鮑포鴻홍丞승了료亮량仡흘伎기俄아俊준值치假가側측傀괴傍방僕복僚료僮동儁준冕면凝응到도剡섬劇극勳훈勵려匈흉匿닉區구半반卵란卿경向향咸함品품唾타喚환嘆탄嘯소噬서園원坦탄城성壑학夙숙奏주奔분奕혁奮분委위姿자婦부媛원嫁가嫗구宅택宿숙尉위尋심對대局국屐극屑설屢루岐기岳악崔최崩붕嵇혜嶺령巖암巢소康강庾유廟묘引인彈탄彷방征정徨황忿분恒항悉실悔회悟오想상慚참慟통慨개憶억戚척戲희戴대打타招초捉착捷첩排배揮휘擁옹擲척攀반敕칙敘서旨지晉진晴청暢창暴폭更경李리校교核핵梅매條조棋기棲서槌추樵초橫횡檢검欽흠歆흠步보殊수汁즙汰태汲급泫현洛락消소淚루渴갈漉록潘반潤윤煮자片편牧목特특犯범狷견狼랑猷유珪규琅랑琴금畢필略략皎교看간眠면瞻첨矚촉碓대秀수竟경竹죽箴잠籍적紕비索색縈형罵매群군羨선羹갱考고肯긍膝슬苻부菜채華화菽숙萁기蒼창藝예藻조蛟교蜀촉融융袁원袖수裝장裴배覺각討토訪방許허詆저詠영詣예誕탄調조諜첩諧해謝사譎휼議의豆두豪호貸대賓빈超초跎타跡적踖척踧축蹉차軒헌輩배農농返반違위遣견遨오遽거邅전郎랑郗치都도酌작酒주酣감酸산釘정釜부鋤서鋸거錄록錢전鍛단鍾종鑽찬阮완限한陵릉陶도隸례雅아靳근韙위韶소頓돈頠위饒요黃황默묵鼎정他타住주侵침叟수叩고呻신啓계嘻희囚수困곤墜추增증墾간壤양孀상宮궁射사屋옥峩아幹간廬려异이彭팽感감態태抇골斧부昌창昲폐晨신暮모曉효曩낭杖장杞기柰내梏곡楊양構구歎탄歟여歧기殼각氂리洋양浸침涼량淺천減감渤발渭위滄창漚구潔결熟숙爾이狙저率률玩완瑞서產산男남畚분疲피盂우盤반程정穆목築축絡락總총纍류羊양肴효舞무芧서荒황荷하葉엽虱슬蛾아袪거裘구謬류豎수貫관賈가賜사趣취迺내遁둔郕성鄧등鈇부銀은際제隰습鬬투鹿록';
    var o = {};
    for (var i = 0; i + 1 < src.length; i += 2) o[src.charAt(i)] = src.charAt(i + 1);
    return o;
  })();
  var HJR_CTX = {"不知":"부","令人":"영","說難":"세","說疑":"세","說乎":"열","樂乎":"락","樂之":"낙"};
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
        var w = '', first = true;
        while (i < n && RE_HJ.test(s.charAt(i))) {
          var c = s.charAt(i), r = HJR[c] || '';
          var pair = c + (s.charAt(i + 1) || '');
          if (HJR_CTX[pair]) r = HJR_CTX[pair];
          else if (first && r) r = twoEum(r);
          w += hjUnit(c, r);
          first = false; i++;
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

  /* ── audio (Y01~Y16: one clean MP3 per step quote, 32 files) ── */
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
      b_star9: p3 >= 9,
      b_star27: stars >= 27,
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
    return '<span class="meta">' + (s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') +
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
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>열자 백과</span></div>' +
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

  /* ── 《열자》 전 8편 목차 (천서·황제·주목왕·중니·탕문·역명·양주·설부) ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  var TOC_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];
  /* 맨 위 한 줄 안내 상자: 도가 3대 경전 — 노자 · 장자 · 열자 */
  function structHtml() {
    if (!STRUCT || !STRUCT.title) return '';
    return '<section class="tocfive daoga" aria-labelledby="tfTitle">' +
      '<div class="tfHead"><h3 id="tfTitle">' + hjHtml(STRUCT.title) + '</h3><span class="tfTotal">' + esc(STRUCT.totalLabel || '') + '</span></div>' +
      (STRUCT.lead ? '<p class="tfLead">' + hjHtml(STRUCT.lead) + '</p>' : '') + '</section>';
  }
  /* 편 이름의 뜻과 주요 우화 목록(①~)을 상자로 보여 준다.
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
        h += '<details class="tocDet"><summary><span class="tocDetT">' + (set.h ? hjHtml(set.h) : '') + ' ' + it.length + '가지</span>' +
          '<span class="tocDetC"><i class="tocO">펼쳐 보기</i><i class="tocS">접기</i></span>' +
          '<span class="tocAr" aria-hidden="true">▾</span></summary>' + its + '</details>';
      } else {
        h += '<div class="tocSet">' + (set.h ? '<p class="tocSetH">' + hjHtml(set.h) + '</p>' : '') + its + '</div>';
      }
    }
    return h;
  }
  function renderToc() {
    var box = $('tocList'); if (!box) return;
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'P1', name: '제1부', hanja: '天瑞 黃帝 周穆王', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = structHtml();
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0, sn = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length) { dn++; sn += ss.length; } });
      stats[sec.key] = { done: dn, n: list.length, stories: sn };
      doneCh += dn; storyN += sn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + ' <small>— ' + list.length + '편 · ' + sn + '우화</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.hanja ? '<p class="tocShNote">' + hjHtml(sec.hanja) + (sec.note ? ' — ' + esc(sec.note) : '') + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        h += '<li class="tocrow tocS' + esc(t.sec) + (ss.length ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span></h4></div>' +
          (ss.length ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          (t.mean ? '<p class="tocMean"><span class="tocMeanK">뜻:</span> <span class="tocMeanT">' + hjHtml(t.mean) + '</span></p>' : '') +
          '<p class="tocDesc">' + esc(t.desc) + '</p>' +
          tocSetHtml(t);
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + sc.id + ' ' + esc(sc.title) + ' 우화 바로 열기"><b>' + sc.id + '</b> ' + esc(sc.title) + ' ▶</button>';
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
      sum.textContent = '《열자》 전 ' + TOC.length + '편 가운데 ' + doneCh + '편에 ' + storyN + '우화 수록 · ' + CH.length + '편 모두 도전 · ' + MAXS + '★';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  /* ── 📖 전체 한눈에 보기 (전 8편 16우화 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var FULL = LZ.FULLREAD || {};
  var FR_PK = ['P1', 'P2', 'P3'];
  var TOC_BY = {};
  TOC.forEach(function (t) { TOC_BY[t.hanja] = t; });
  function frChapLabel(c) {
    var hj = c.hanja || '';
    return (c.era || ('제' + c.num + '편')) + (hj ? ' · ' + hj : '');
  }
  function frFlowHtml() {
    var lead = FULL.flowLead || (STRUCT && STRUCT.lead) || '';
    var secs = TOC_SECS.length ? TOC_SECS : [];
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 3부 ' + TOC.length + '편 한눈에 흐름')) + '</b>' +
      (lead ? '<p class="frflow-lead">' + esc(lead) + '</p>' : '');
    secs.forEach(function (sec) {
      var list = TOC.filter(function (t) { return t.sec === sec.key; });
      if (!list.length) return;
      var cls = (sec.key === 'P2' || sec.key === 'P3') ? sec.key : 'P1';
      h += '<div class="frfp c' + cls + '">' +
        '<div class="frfp-h"><b>' + PART_ICON[cls] + ' ' + esc(sec.name) + '</b><small>' + hjHtml(sec.hanja || '') + ' · ' + list.length + '편</small></div>' +
        (sec.note ? '<p class="frfp-one">' + esc(sec.note) + '</p>' : '') +
        '<ol>';
      list.forEach(function (t) {
        var ids = (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
        h += '<li><span class="frfp-n">제' + t.n + '편</span>' +
          '<span class="frfp-t"><b>' + esc(t.ko) + ' ' + hjHtml(t.hanja || '') + '</b> — ' + esc(t.desc || t.mean || '') + '</span>' +
          (ids.length ? '<span class="frfp-ids">' + ids.map(function (id) { return '<i>' + esc(id) + '</i>'; }).join('') + '</span>' : '') + '</li>';
      });
      h += '</ol></div>';
    });
    h += '</section>';
    return h;
  }
  function frChapterHtml(c) {
    var p = PARTS[c.part] || {}, t = TOC_BY[c.hanja] || {};
    var h = '<article class="frch c' + esc(c.part) + '" id="fr-ch-' + esc(c.id) + '" data-frch="' + esc(c.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(c.seal, c.part) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + PART_ICON[c.part] + ' ' + esc(p.name || '') + '</span>' +
      '<span class="frbadge ch">' + hjHtml(frChapLabel(c)) + '</span><span class="frbadge id">' + esc(c.id) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p class="fren">' + hjHtml(c.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + hjHtml(c.sub || '') + '</p>' +
      (t.mean ? '<p class="frmean"><span>뜻</span> ' + hjHtml(t.mean) + '</p>' : '');
    var qs = (c.steps || []).map(function (st) {
      return st.quote ? '<blockquote>“' + esc(st.quote) + '”<cite>— ' + esc(st.who || '') + '</cite></blockquote>' : '';
    }).join('');
    if (qs) h += '<div class="frq"><b>핵심 명대사</b>' + qs + '</div>';
    var ss = (c.steps || []).map(function (st, si) {
      return '<div class="frstep"><div class="frstep-t"><span>' + (si + 1) + '단계</span><b>' + esc(st.title || '') + '</b></div>' +
        '<p>' + esc(st.scene || '') + '</p>' + (st.key ? '<p class="frkey">💡 ' + esc(st.key) + '</p>' : '') + '</div>';
    }).join('');
    if (ss) h += '<div class="frsum"><b>상황과 핵심 내용</b>' + ss + '</div>';
    if (c.actual) h += '<div class="fractual"><b>📜 열자가 전하는 실제 이야기</b><p' + (hasHanja(c.actual) ? ' class="hjp"' : '') + '>' + hjHtml(c.actual) + '</p></div>';
    if (c.lesson || c.apply) {
      h += '<div class="frlesson"><b>오늘의 교훈</b>' +
        (c.lesson ? '<p class="frl-main">' + hjHtml(c.lesson) + '</p>' : '') +
        (c.apply ? '<p class="frl-apply"><span>🌿 오늘의 실천</span>' + hjHtml(c.apply) + '</p>' : '') + '</div>';
    }
    h += '<div class="frch-foot"><button class="frgo" type="button" data-opensc="' + esc(c.id) + '">이 편 자세히 열기 →</button></div></article>';
    return h;
  }
  function renderFullRead() {
    var box = $('frBody'); if (!box) return;
    var h = '<section class="frhero" aria-labelledby="frTitle">' +
      '<span class="frkick">' + esc(FULL.kicker || ('📖 전체 한눈에 보기 · ' + CH.length + '편')) + '</span>' +
      '<h2 id="frTitle">' + esc(FULL.title || '한눈에 읽기') + '</h2>' +
      (FULL.oneLine ? '<div class="frone"><b>한 줄 핵심</b><p>' + esc(FULL.oneLine) + '</p></div>' : '') +
      (FULL.about ? '<div class="frabout"><b>저자와 배경</b><p>' + esc(FULL.about) + '</p></div>' : '') +
      '</section>';
    h += frFlowHtml();
    FR_PK.forEach(function (pk) {
      var p = PARTS[pk]; if (!p) return;
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      h += '<section class="frpart c' + pk + '" id="fr-p-' + pk + '" aria-labelledby="fr-p-h-' + pk + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + PART_ICON[pk] + ' ' + esc(p.theme || '') + '</span>' +
        '<h2 id="fr-p-h-' + pk + '">' + esc(p.name || '') + '</h2>' +
        '<p>이야기 ' + list.length + '편 · ' + esc(list[0].id) + ' ~ ' + esc(list[list.length - 1].id) + '</p></header>';
      list.forEach(function (c) { h += frChapterHtml(c); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var cur = FR_PK[0];
    FR_PK.forEach(function (pk) {
      var el = document.getElementById('fr-p-' + pk);
      if (el && el.getBoundingClientRect().top <= top) cur = pk;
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
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. 전 16편과 열자 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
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
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '열자 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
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
    var msg = ratio >= 0.9 ? '열자를 꿰뚫은 지혜인급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '편의 이야기를 다시 둘러보고 도전해 봐요.';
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
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 전 16편을 모두 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 바람을 타는 나그네가 되셨어요');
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
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 열자의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 열자의 지혜를 그대로 골랐어요.');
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
    h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="0" aria-pressed="false" title="' + esc(AUDIO_TEXT[akey] || '') + '">🔊 명대사 듣기</button><p class="audcap">“' + esc(AUDIO_TEXT[akey]) + '”</p></div>';
    h += '<div class="rblock actual"><div class="rh">📜 열자가 전하는 실제 이야기</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">🍃 바람이 남긴 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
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
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 열자의 지혜를 삶의 길로 삼았습니다.</p></div>';
    } else {
      h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">';
      misses.forEach(function (m) {
        h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + hjHtml(m.picked.t) + '</em><br>만점 선택: <em>' + hjHtml(m.best.t) + '</em><br>💡 ' + hjHtml(m.st.key) + '</li>';
      });
      h += '</ul></div>';
    }

    h += '<div class="ract">';
    h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 편 카드 보기</button>';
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
      ? '《열자》 16편을 모두 3★ 만점(' + MAXS + '★)으로 바람을 타고 노니는 지혜를 마음에 새겼기에 이 수료증을 드립니다.'
      : '《열자》 16편을 모두 완주하여 바람을 타고 노니는 지혜를 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>편</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 바람을 타는 나그네입니다!'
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
      if (!$('certOv').hidden) { closeCert(); return; }
      if (!$('tocOv').hidden) { hideModal('tocOv'); return; }
      if (!$('helpOv').hidden) { hideModal('helpOv'); return; }
      if (!$('resetOv').hidden) { closeReset(); return; }
      if (!$('fullread').hidden) { closeFullRead(); return; }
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
