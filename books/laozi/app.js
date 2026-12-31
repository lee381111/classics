/* 🌊 노자 도덕경 · 비움과 물의 지혜 — app logic (100% offline) */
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
  var FULL = LZ.FULLREAD || {};
  var STATS = LZ.STATS || { bi: '비움', bu: '부드러움', jeol: '절제', pyeong: '평안' };
  var STAT_KEYS = ['bi', 'bu', 'jeol', 'pyeong'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"L1":"안개 낀 냇가에서 물결을 손끝으로 어루만지는 노자와 곁에서 지켜보는 제자 — 도가도 비상도","L2":"물을 반쯤 담은 큰 사발에 해와 달이 함께 비치고 대나무가 나란히 선 뜰 — 유무상생","L3":"이끼 낀 바위를 감아 돌며 꽃을 적시고 큰 강으로 흘러가는 맑은 산골 물 — 상선약수","L4":"바퀴통 가운데 구멍과 빈 그릇, 창과 문이 뚫린 빈 방을 가리키는 노자 — 그릇의 빈 공간","L5":"연못에 비친 달과 산을 고요히 바라보며 앉은 노자와 제자 — 치허극 수독정","L6":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 도법자연","L7":"잔치 자리에서 물그릇을 내려놓고 달빛 길로 조용히 돌아서는 노자 — 공수신퇴","L8":"소나기에 휘었다가 다시 일어선 버드나무와 부러진 고목을 바라보는 노자 — 곡즉전","L9":"등잔불 아래에서 제 가슴에 손을 얹고 고요히 자신을 돌아보는 노자 — 자승자강","L10":"아무도 돌보지 않았는데 꽃이 피고 물레방아가 도는 봄 들녘을 바라보는 노자 — 무위이무불위","L11":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 지족불욕","L12":"오래된 대나무 책을 하나 덮고 책상을 비우는 노자의 아침 서재 — 위도일손","L13":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 태상 부지유지","L14":"산길 굽이에서 울타리를 넘어 달아난 말을 가리키는 노자 — 화복상의","L15":"봄비 내리는 텃밭에서 어린 싹을 조심스레 솎아 내는 노자 — 도난어기이","L16":"안개 낀 먼 산길을 향해 한 걸음을 내딛는 나그네의 발과 지팡이 — 천리행 시어족하","L17":"큰 바위를 감싸 흐르며 돌을 매끄럽게 깎은 시냇물을 바라보는 노자 — 유약승강강","L18":"큰 나무 아래에서 광주리를 열어 마을 사람들에게 곡식을 나누는 노자 — 성인불적","D04":"바퀴통 가운데 구멍과 빈 그릇, 창과 문이 뚫린 빈 방을 가리키는 노자 — 제4장 도충이용지","D05":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제5장 천지불인","D06":"연못에 비친 달과 산을 고요히 바라보며 앉은 노자와 제자 — 제6장 곡신불사","D07":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제7장 천장지구","D10":"등잔불 아래에서 제 가슴에 손을 얹고 고요히 자신을 돌아보는 노자 — 제10장 생이불유","D14":"안개 낀 냇가에서 물결을 손끝으로 어루만지는 노자와 곁에서 지켜보는 제자 — 제14장 시지불견","D15":"잔치 자리에서 물그릇을 내려놓고 달빛 길로 조용히 돌아서는 노자 — 제15장 미묘현통","D20":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 제20장 절학무우","D21":"물을 반쯤 담은 큰 사발에 해와 달이 함께 비치고 대나무가 나란히 선 뜰 — 제21장 공덕지용","D23":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제23장 희언자연","D32":"아무도 돌보지 않았는데 꽃이 피고 물레방아가 도는 봄 들녘을 바라보는 노자 — 제32장 도상무명","D34":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제34장 대도범혜","D35":"이끼 낀 바위를 감아 돌며 꽃을 적시고 큰 강으로 흘러가는 맑은 산골 물 — 제35장 집대상","D39":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제39장 석지득일자","D40":"소나기에 휘었다가 다시 일어선 버드나무와 부러진 고목을 바라보는 노자 — 제40장 반자도지동","D41":"봄비 내리는 텃밭에서 어린 싹을 조심스레 솎아 내는 노자 — 제41장 상사문도","D42":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제42장 도생일","D43":"큰 바위를 감싸 흐르며 돌을 매끄럽게 깎은 시냇물을 바라보는 노자 — 제43장 천하지지유","D47":"연못에 비친 달과 산을 고요히 바라보며 앉은 노자와 제자 — 제47장 불출호지천하","D51":"큰 나무 아래에서 광주리를 열어 마을 사람들에게 곡식을 나누는 노자 — 제51장 도생지","D52":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제52장 천하유시","D12":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 제12장 오색영인목맹","D13":"등잔불 아래에서 제 가슴에 손을 얹고 고요히 자신을 돌아보는 노자 — 제13장 총욕약경","D18":"물을 반쯤 담은 큰 사발에 해와 달이 함께 비치고 대나무가 나란히 선 뜰 — 제18장 대도폐유인의","D19":"오래된 대나무 책을 하나 덮고 책상을 비우는 노자의 아침 서재 — 제19장 절성기지","D24":"소나기에 휘었다가 다시 일어선 버드나무와 부러진 고목을 바라보는 노자 — 제24장 기자불립","D26":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제26장 중위경근","D27":"봄비 내리는 텃밭에서 어린 싹을 조심스레 솎아 내는 노자 — 제27장 선행무철적","D28":"이끼 낀 바위를 감아 돌며 꽃을 적시고 큰 강으로 흘러가는 맑은 산골 물 — 제28장 지기웅수기자","D29":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 제29장 천하신기","D36":"안개 낀 냇가에서 물결을 손끝으로 어루만지는 노자와 곁에서 지켜보는 제자 — 제36장 장욕흡지","D38":"아무도 돌보지 않았는데 꽃이 피고 물레방아가 도는 봄 들녘을 바라보는 노자 — 제38장 상덕불덕","D45":"바퀴통 가운데 구멍과 빈 그릇, 창과 문이 뚫린 빈 방을 가리키는 노자 — 제45장 대성약결","D46":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 제46장 천하유도","D53":"안개 낀 먼 산길을 향해 한 걸음을 내딛는 나그네의 발과 지팡이 — 제53장 행어대도","D55":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제55장 함덕지후","D56":"연못에 비친 달과 산을 고요히 바라보며 앉은 노자와 제자 — 제56장 지자불언","D70":"오래된 대나무 책을 하나 덮고 책상을 비우는 노자의 아침 서재 — 제70장 오언심이지","D71":"등잔불 아래에서 제 가슴에 손을 얹고 고요히 자신을 돌아보는 노자 — 제71장 지부지상","D73":"잔치 자리에서 물그릇을 내려놓고 달빛 길로 조용히 돌아서는 노자 — 제73장 용어감즉살","D77":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제77장 기유장궁","D78":"큰 바위를 감싸 흐르며 돌을 매끄럽게 깎은 시냇물을 바라보는 노자 — 제78장 막유약어수","D03":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 제3장 불상현","D30":"굽이쳐 흐르는 강과 겹겹 산을 내려다보며 선 노자 — 제30장 불이병강","D31":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제31장 불상지기","D49":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 제49장 성인무상심","D50":"안개 낀 산골 물가 바위에 고요히 앉은 노자와 멀리 풀을 뜯는 소, 흐르는 시냇물 — 수묵담채 일러스트 — 제50장 출생입사","D54":"큰 나무 아래에서 광주리를 열어 마을 사람들에게 곡식을 나누는 노자 — 제54장 선건자불발","D57":"아무도 돌보지 않았는데 꽃이 피고 물레방아가 도는 봄 들녘을 바라보는 노자 — 제57장 이정치국","D59":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 제59장 치인사천","D60":"봄비 내리는 텃밭에서 어린 싹을 조심스레 솎아 내는 노자 — 제60장 약팽소선","D61":"이끼 낀 바위를 감아 돌며 꽃을 적시고 큰 강으로 흘러가는 맑은 산골 물 — 제61장 대국자하류","D62":"물을 반쯤 담은 큰 사발에 해와 달이 함께 비치고 대나무가 나란히 선 뜰 — 제62장 만물지오","D65":"오래된 대나무 책을 하나 덮고 책상을 비우는 노자의 아침 서재 — 제65장 고지선위도자","D66":"큰 바위를 감싸 흐르며 돌을 매끄럽게 깎은 시냇물을 바라보는 노자 — 제66장 이기선하지","D67":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 제67장 천하개위아도대","D68":"연못에 비친 달과 산을 고요히 바라보며 앉은 노자와 제자 — 제68장 선위사자불무","D69":"잔치 자리에서 물그릇을 내려놓고 달빛 길로 조용히 돌아서는 노자 — 제69장 용병유언","D72":"등잔불 아래에서 제 가슴에 손을 얹고 고요히 자신을 돌아보는 노자 — 제72장 민불외위","D74":"안개 낀 냇가에서 물결을 손끝으로 어루만지는 노자와 곁에서 지켜보는 제자 — 제74장 민불외사","D75":"작은 집 앞에서 소박한 밥 한 그릇에 만족하는 노자와 멀리 바쁜 장터 길 — 제75장 민지기","D79":"물을 반쯤 담은 큰 사발에 해와 달이 함께 비치고 대나무가 나란히 선 뜰 — 제79장 필유여원","D80":"논과 밭을 스스로 일구며 웃는 마을 사람들과 그 곁에 선 노자 — 제80장 소국과민"};
  var AUDIO_TEXT = {"L1_1":"말로 할 수 있는 도는 참된 도가 아니고, 이름 붙일 수 있는 이름은 참된 이름이 아니다.","L1_2":"이름 없음은 하늘과 땅의 시작이요, 이름 있음은 만물의 어머니이다. 이 둘은 한곳에서 나왔으나 이름만 다를 뿐이다.","L2_1":"천하가 아름다움을 아름답다고 여기게 되자 곧 추함이 생겼고, 선을 선이라고 여기게 되자 곧 선하지 않음이 생겼다.","L2_2":"있음과 없음은 서로를 낳고, 어려움과 쉬움은 서로를 이루며, 길고 짧음은 서로의 모양을 내고, 높고 낮음은 서로 기대어 있다.","L3_1":"가장 좋은 것은 물과 같다. 물은 만물을 이롭게 하면서도 다투지 않고, 뭇사람이 싫어하는 낮은 곳에 머문다.","L3_2":"물은 만물을 이롭게 하면서도 겨루지 않는다. 오직 다투지 않기 때문에 탓할 이가 없다.","L4_1":"서른 개의 바퀴살이 한 바퀴통에 모이나, 그 가운데가 비어 있기 때문에 수레의 쓰임이 있다.","L4_2":"벽을 뚫어 창과 문을 만드니, 그 빈 곳 덕분에 집의 쓰임이 있다. 있음은 이로움이 되고, 없음은 쓰임이 된다.","L5_1":"비움의 지극함에 이르고, 고요함을 독실하게 지키면, 만물이 일제히 일어나는 것을 내가 그 돌아오는 결을 본다.","L5_2":"만물이 무성하다가 저마다 제 뿌리로 돌아간다. 뿌리로 돌아감을 일러 고요함이라 하고, 고요함을 일러 다시 제 목숨을 받음이라 한다.","L6_1":"하늘과 땅보다 먼저 생긴 것이 있으니, 홀로 서서 변하지 않고 두루 돌면서도 그침이 없다. 나는 그 이름을 알지 못해 억지로 일러 도라 한다.","L6_2":"사람은 땅을 본받고, 땅은 하늘을 본받고, 하늘은 도를 본받고, 도는 스스로 그러함을 본받는다.","L7_1":"그릇을 잡아 끝까지 채우는 것은 그만두는 것만 못하다. 망치로 날을 끝까지 갈면 오래 지킬 수 없다.","L7_2":"금과 옥이 집에 가득해도 지킬 사람이 없고, 부귀하면서 교만하면 스스로 허물을 남긴다. 공을 이루고 몸을 물리면 하늘의 도이다.","L8_1":"굽히는 것은 온전해지는 길이요, 휘는 것은 곧아지는 길이요, 꺼진 곳은 채워지는 길이요, 낡은 것은 새로워지는 길이다.","L8_2":"모자라면 얻고, 넘치면 흐려진다. 그러므로 성인은 하나를 품고 천하의 본보기가 된다.","L9_1":"남을 아는 것은 지혜요, 스스로를 아는 것은 밝음이다. 남을 이기는 것은 힘이요, 스스로를 이기는 것은 강함이다.","L9_2":"만족할 줄 아는 사람이 부자요, 힘써 행하는 사람이 뜻이 있는 사람이다. 제 자리를 잃지 않는 사람이 오래가고, 죽어도 잊히지 않는 사람이 장수한다.","L10_1":"도는 늘 하는 이 없으나, 하지 못하는 일이 없다. 제후와 왕이 능히 이것을 지키면 만물이 스스로 변화한다.","L10_2":"만물이 스스로 변하다가 욕심이 일어나면, 이름 없는 소박함으로 그 마음을 가라앉힌다.","L11_1":"이름과 몸 중 어느 것이 더 가깝고, 몸과 재물 중 어느 것이 더 많으며, 얻음과 잃음 중 어느 것이 더 병이 되겠는가?","L11_2":"지나치게 아끼면 반드시 큰 낭비가 있고, 많이 쌓아 두면 반드시 크게 잃는다. 만족할 줄 알면 욕되지 않고, 그칠 줄 알면 위태롭지 않아 오래간다.","L12_1":"배움을 좇는 사람은 날마다 더하고, 도를 좇는 사람은 날마다 덜어낸다.","L12_2":"덜고 또 덜어 무위에 이르면, 하지 않으면서도 하지 못하는 일이 없다. 천하를 취하는 것은 늘 일을 하지 않음으로써 하는 것이다.","L13_1":"가장 훌륭한 윗사람은 백성이 그가 있는 줄만 알 뿐이다. 그 다음은 가까이하고 칭찬하며, 그 다음은 두려워하고, 그 다음은 업신여긴다.","L13_2":"말을 아끼고 귀하게 여기라. 공이 이루어지고 일이 끝나면 백성들은 모두 ‘우리가 저절로 그렇게 했다’고 말한다.","L14_1":"화라고 여기는 그곳에 복이 기대어 있고, 복이라고 여기는 그 속에 화가 숨어 있다.","L14_2":"복이 화가 숨는 곳이요, 화가 복이 기대는 곳이다. 누가 그 끝을 알겠는가. 바름은 다시 괴이함이 되고 선은 다시 요사함이 된다.","L15_1":"어려운 일은 그것이 쉬울 때 도모하고, 큰일은 그것이 작을 때 한다. 천하의 어려운 일은 반드시 쉬울 때 일어나고, 천하의 큰일은 반드시 작을 때 일어난다.","L15_2":"성인은 끝내 큰일을 하려 들지 않기에 능히 그 큰일을 이룬다. 쉬운 일이라고 가볍게 여기면 반드시 어려움이 많아진다.","L16_1":"한 아름 되는 나무는 터럭 끝에서 자라나고, 아홉 층 누대는 흙 한 삼태기에서 일어나며, 천 리 길은 발밑에서 시작된다.","L16_2":"억지로 하려는 이는 실패하고, 붙잡으려는 이는 잃는다. 그러므로 성인은 하지 않기에 실패하지 않고, 붙잡지 않기에 잃지 않는다.","L17_1":"사람이 살아 있을 때는 부드럽고 약하나, 죽으면 뻣뻣하고 굳다. 풀과 나무도 살아 있을 때는 부드럽고 연하나, 죽으면 마르고 굳는다.","L17_2":"굳고 강한 것은 죽음의 길에 속하고, 부드럽고 약한 것은 삶의 길에 속한다. 군대가 강하면 이기지 못하고, 나무가 강하면 꺾인다.","L18_1":"믿을 만한 말은 꾸미지 않고, 꾸민 말은 믿을 수 없다. 착한 사람은 말재주를 부리지 않고, 말재주를 부리는 사람은 착하지 않다.","L18_2":"성인은 쌓아 두지 않는다. 남을 위해 할수록 자기에게 더 넉넉해지고, 남에게 줄수록 자기에게 더 많아진다."};

  var CAT_NAME = { P1: '도를 읽다', P2: '힘을 빼다', P3: '삶을 품다', I: '핵심 개념' };
  var PART_ICON = { P1: '🟢', P2: '🔵', P3: '🟠' };
  var CHIP_BASE = { all: '전체', core: '★ 대표', D: '📜 도경', V: '📖 덕경', I: '💧 개념' };
  var DEFAULT_NAME = '물을 닮은 나그네';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'lz.progress', read: 'lz.read', quiz: 'lz.quiz', quizWrong: 'lz.quizWrong',
    badges: 'lz.badges', certName: 'lz.certName', certDate: 'lz.certDate', sound: 'lz.sound'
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
    var src = '一일三삼上상不불且차世세並병中중主주之지乎호乘승九구也야井정人인以이休휴伯백來래偃언免면入입六륙其기冥명冰빙出출刀도刃인分분則즉勝승化화北북匠장厚후去거口구古고可가同동名명君군吾오周주呴구和화哀애哉재唯유喜희喻유在재地지均균坐좌塗도墮타夏하外외夢몽大대天천夫부好호如여妻처子자孰숙安안官관室실害해容용寇구寢침實실寧녕封봉將장尾미山산巨거己기已이帝제庖포弔조形형往왕待대後후得득從종御어徹철心심必필志지忘망怒노恢회惠혜惼편意의應응我아或혹所소手수技기拘구文문方방於어日일明명昔석是시時시曳예有유朝조木목未미栩우梁량樂락歌가正정此차死사氣기水수江강沫말河하況황泉천洴병海해涸학湖호澼벽濕습濟제濠호濡유濮복火화為위無무然연煎전爲위物물猴후猶유獨독生생用용留류異이皆개盆분相상矣의知지神신秋추窮궁筌전箕기篤독精정糟조絖광縣현者자而이耳이聖성聰총聲성職직聽청肢지胡호能능膏고臣신自자至지與여舟주船선若약莊장莫막萬만藏장藥약處처虛허虧휴蛙와蝶접蟲충術술見견解해觸촉言언語어論론謂위讀독財재貴귀踞거身신辯변逍소通통進진遊유道도遙요適적鏡경鑑감間간陸륙集집雖수離리靜정非비順순養양餘여骨골體체魄백魚어鯈수鯤곤鳥조鵬붕鶴학黜출鼓고齊제齋재龍룡龜귀七칠丈장乃내亡망似사傷상儵숙充충全전務무南남友우善선嘗상央앙存존它타宗종尻고師사常상德덕忽홀思사息식情정惡악才재故고曰왈望망沌돈混혼渻성渾혼焉언王왕竅규符부紀기脊척衛위視시試시變변迎영達달鑿착長장雞계食식首수駘태鬥두鳴명騈변拇무馬마蹄제胠거篋협宥유運운刻각繕선性성田전庚경桑상楚초徐서鬼귀陽양寓우讓양盜도跖척說설劍검漁어父부列렬禦어下하內내篇편雜잡丘구久구亂란事사二이五오亦역仁인今금介개伏복何하余여作작使사侈치侯후俗속保보倪예偏편備비儃단兒아八팔公공共공兵병具구冠관冬동函함初초前전剔척加가動동勞로匡광匱궤十십博박卮치危위厭염及급反반取취受수右우吞탄告고味미呼호命명哭곡問문喪상喫끽嗄사嗌익嗚오嗥호嚴엄囊낭四사因인固고國국垂수埴식堊악士사壽수多다失실奪탈女녀始시威위媒매學학宇우守수宙주定정寒한察찰尊존尸시屎시履리左좌巾건市시平평年년幾기庶서弊폐強강影영彼피復복恐공恬념患환悲비惑혹惜석愈유慎신憂우憊비成성戰전扃경抱포指지捧봉掜예探탐揖읍握악揭게搖요擊격擔담攝섭收수效효敖오敗패敢감敬경數수斂렴料료斤근斬참斲착斷단施시旁방旦단旬순易이星성春춘書서曼만月월服복朱주東동枝지案안桔길械기棺관槔고槨곽機기欲욕歲세歸귀每매毛모氏씨民민求구汝여決결治치法법流류浮부淡담淫음深심清청溺닉滅멸滑활漫만灸구烏오燒소爨찬爭쟁狗구狶희獲획獸수玄현玉옥珠주璣기璧벽瓦와甓벽由유畫화疣우疾질病병瘦수發발白백百백皮피盈영盛성盡진監감目목直직眇묘真진瞚순矉빈矩구短단石석碭탕礴박稊제稗패種종穿천突돌竊절立립竭갈端단競경笑소粹수純순終종絕절絺치緘함編편縢등繡수繩승續속罔망罟고美미羞수義의翹교翼익耕경聞문肝간肺폐胸흉脛경臝라致치舉거舍사舛천般반色색芻추苦고草초葛갈葬장蒙몽蓬봉蔽폐蕩탕藉자蘇소蘧거虎호蝸와螻루蟻의蠅승蠻만行행衍연衣의襲습西서規규親친角각詬구誅주誠성諸제譴견譽예豈기象상負부貧빈質질贅췌走주趨추足족踐천車차載재辰진送송逐축連련過과遠원遭조遷천邪사郢영郤극郭곽醜추里리重중鉤구鐍굴門문閉폐開개附부除제陳진雒낙雪설雲운霜상響향領령頭두頸경顰빈風풍飲음駁박駒구高고鬚수鬢빈鬱울魏위鳧부鳶연鼻비齎재齕흘老로令령企기侮모信신倚의傾경先선光광兩량兮혜凶흉利리剛강力력功공勇용千천又우各각合합含함咎구器기圖도土토埏연執집堂당堅견塵진太태奇기奧오妄망妖요妙묘姓성孔공字자寂적富부寡과寥요寵총小소少소尚상尤우居거層층希희廢폐建건式식弓궁弱약張장徒도微미怨원悠유悶민愛애戶호拔발持지挫좌揣췌損손改개政정教교斯사新신既기晩만智지曲곡末말枉왕枯고柔유根근棄기極극槁고樸박次차歙흡止지武무殆태殺살母모毫호汎범沖충淳순淵연滿만烹팽牖유牝빈甚심畏외畜휵當당益익盲맹祥상禍화福복積적空공窪와紛분累루細세經경缺결脆취臺대芸운衆중觀관諾낙谷곡貨화費비賢현起기輕경輻복轂곡轍철辱욕迷미迹적退퇴遂수遺유金금銳예鎮진隅우雄웅雌자難난音음饑기驕교驚경鮮선云운交교享향亭정什십代대伐벌佐좌佳가修수倉창倍배僞위儉검儼엄兆조克극兌태兕시制제割할勢세勤근勿물卻각召소司사吹취嗇색垢구基기塞색壯장夷이夸과奈내奉봉契계奢사妨방嬰영孝효孩해孫손宜의客객宰재家가寄기寶보寸촌專전尺척屈굴屬속川천巧교帶대廣광彌미彰창徑경徙사忌기忠충恃시恍황惚홀惟유愚우慈자慧혜懷회懼구戎융抑억抗항拙졸拱공推추搏박攻공救구散산敦돈敵적旣기早조昏혼昧매普보曠광朘최本본果과柢저棘극楗건榮영橐탁歔허殃앙毒독比비沒몰泊박泣읍注주泰태活활涉섭淸청渙환滋자熙희熱열營영爽상牡모牢뢰犬견狂광狎압獵렵珞락琭록瑕하甘감甲갑畋전疏소登등眞진眾중矜긍示시社사祀사祭제禮례私사稅세稷직窈요窺규筋근策책籌주籥약糞분約약素소結결網망綵채綿면繟천置치羸리聾롱肖초育육脫탈腹복興흥荊형蒞리蓋개蕪무薄박號호被피補보褐갈覆복託탁訥눌詰힐諱휘謀모謫적識식譬비谿계豐풍豫예責책賊적賤천赤적跨과躁조軍군輜치輟철輿여辭사遇우還환邦방郊교鄕향鄰린配배釋석關관阿아陰음隨수隱은隳휴雨우靈령飄표飮음餌이馳치駟사騁빙驟취黑흑';
    var o = {};
    for (var i = 0; i + 1 < src.length; i += 2) o[src.charAt(i)] = src.charAt(i + 1);
    return o;
  })();
  var HJR_CTX = {"不知":"부","令人":"영"};
  function twoEum(r) {
    /* 두음법칙: 한자 낱말의 첫 글자에만 적용 (력→역, 례→예, 녀→여, 렬→열 …) */
    if (!r || r.length !== 1) return r;
    var k = r;
    var L = { '라': '나', '락': '낙', '란': '난', '람': '남', '랑': '낭', '래': '내', '랭': '냉', '략': '약', '량': '양', '려': '여', '력': '역', '련': '연', '렬': '열', '렴': '염', '렵': '엽', '령': '영', '례': '예', '로': '노', '록': '녹', '론': '논', '롱': '농', '뢰': '뇌', '료': '요', '룡': '용', '루': '누', '류': '유', '륙': '육', '륜': '윤', '률': '율', '륭': '융', '륵': '늑', '름': '늠', '립': '입', '리': '이', '린': '인', '림': '임', '릉': '능' };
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

  /* ── audio (L1~L18: one clean MP3 per step quote · audio/L#_1.mp3 · audio/L#_2.mp3) ── */
  var AUDIO = (function () {
    var el = null, cur = null;
    function ensure() {
      if (!el) { try { el = new Audio(); el.preload = 'auto'; } catch (e) { el = null; } }
      return el;
    }
    function stop() {
      if (el) { try { el.onended = null; el.onerror = null; el.pause(); el.currentTime = 0; } catch (e) {} }
      cur = null;
      btnSync();
    }
    function isOn(sid, step) {
      if (!cur || cur.sid !== sid || cur.step !== step) return false;
      return !!(el && !el.paused && !el.ended);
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
      var a = ensure();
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

  /* ── Web Audio SFX (zero extra files · 맑은 물방울 싱잉볼·대나무 차임·낮은 징) ─────── */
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
    /* 노래 그릇(싱잉볼): 기본음과 2·3배 배음이 천천히 어우러지는 부드러운 사인 */
    function bowl(c, out, t, freq, dur, vol) {
      note(c, out, t, freq, dur, vol, 'sine', 0, 0.05);
      note(c, out, t, freq * 2.01, dur * 0.85, vol * 0.42, 'sine', 0, 0.04);
      note(c, out, t, freq * 3.02, dur * 0.65, vol * 0.20, 'sine', 0, 0.03);
    }
    /* ✨ 지혜로운 선택: 잔잔한 싱잉볼 + 따뜻한 오음(궁상각치우) 아르페지오 G4-A4-C5-D5-E5 */
    function best() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 3000);
      bowl(c, out, t, 196, 1.9, 0.095);
      var ns = [392, 440, 523.25, 587.33, 659.25];
      for (var i = 0; i < ns.length; i++) {
        var s = t + 0.06 + i * 0.115, d = i === ns.length - 1 ? 0.50 : 0.32;
        note(c, out, s, ns[i], d, i === ns.length - 1 ? 0.19 : 0.15, 'triangle');
        note(c, out, s, ns[i] * 2, d * 0.8, 0.035, 'sine', 0, 0.02);
      }
    }
    /* 👌 괜찮은 선택: 부드러운 나무 차임 두 번 (G4 → A4) */
    function okay() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 2300);
      note(c, out, t, 392, 0.24, 0.16, 'triangle');
      note(c, out, t + 0.11, 440, 0.26, 0.15, 'triangle');
      note(c, out, t, 196, 0.18, 0.045, 'sine', 0, 0.015);
    }
    /* ⚠️ 아쉬운 선택: 낮고 둔탁한 울림 (A2 → E2) */
    function bad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 420);
      note(c, out, t, 110, 0.42, 0.20, 'triangle', 82.41, 0.02);
      note(c, out, t, 110, 0.34, 0.09, 'sine', 82.41, 0.025);
    }
    /* 3★ 만점: 오음 아르페지오 + 따뜻한 화음 + 싱잉볼 (grand: 수료증 반짝임) */
    function win3(grand) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 3000);
      var ns = [392, 440, 523.25, 587.33, 659.25];
      for (var i = 0; i < 5; i++) {
        var s = t + i * 0.10;
        note(c, out, s, ns[i], 0.36, 0.15, 'triangle');
        note(c, out, s, ns[i] * 2, 0.24, 0.04, 'sine', 0, 0.02);
      }
      var ct = t + 0.50, ch = [130.81, 196, 261.63, 392, 523.25, 659.25];
      for (var j = 0; j < ch.length; j++) note(c, out, ct, ch[j], 0.90, j < 2 ? 0.07 : 0.075, 'triangle', 0, 0.06);
      bowl(c, out, ct, 196, 1.7, 0.085);
      if (grand) {
        note(c, out, ct + 0.15, 1318.51, 0.50, 0.045, 'sine', 0, 0.02);
        note(c, out, ct + 0.26, 1567.98, 0.50, 0.038, 'sine', 0, 0.02);
      }
    }
    /* 2★: 싱잉볼 + 따뜻한 세 음 마무리 G4 → C5 → E5 */
    function win() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 2600);
      bowl(c, out, t, 220, 1.1, 0.07);
      note(c, out, t, 392, 0.30, 0.16, 'triangle');
      note(c, out, t + 0.13, 523.25, 0.34, 0.17, 'triangle');
      note(c, out, t + 0.26, 659.25, 0.42, 0.18, 'triangle');
      note(c, out, t + 0.26, 1318.51, 0.30, 0.035, 'sine', 0, 0.02);
    }
    function quizOk() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 3400);
      note(c, out, t, 659.25, 0.16, 0.16, 'triangle');
      note(c, out, t + 0.075, 880, 0.22, 0.18, 'triangle');
      note(c, out, t + 0.075, 1760, 0.18, 0.04, 'sine', 0, 0.015);
    }
    function quizBad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 900);
      note(c, out, t, 164.81, 0.14, 0.20, 'triangle', 0, 0.015);
      note(c, out, t + 0.13, 130.81, 0.22, 0.20, 'triangle', 0, 0.015);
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
  /* 도경 수록 11장(제1·2·8·9·11·16·17·22·25·33·37장)을 모두 완료했는가 */
  /* 덕경 수록 7장(제44·48·58·63·64·76·81장)을 모두 완료했는가 */
  function eraDone(prefix) {
    var ids = doneIds();
    var list = CH.filter(function (c) { return String(c.era || '').indexOf(prefix) === 0; });
    return list.length > 0 && list.every(function (c) { return ids.indexOf(c.id) >= 0; });
  }
  function dogyeongDone() { return eraDone('도경'); }
  function deokgyeongDone() { return eraDone('덕경'); }
  function core18Done() {
    var ids = doneIds();
    var list = CH.filter(function (c) { return c.core === 1; });
    return list.length > 0 && list.every(function (c) { return ids.indexOf(c.id) >= 0; });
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
      b_core18: core18Done(),
      b_all: ids.length >= CH.length,
      b_dogyeong: dogyeongDone(), b_deokgyeong: deokgyeongDone(),
      b_star30: stars >= 30,
      b_perfect: stars >= MAXS,
      b_read1: readCount() >= 1, b_read15: readCount() >= Math.ceil(CARD_N / 2), b_read30: readCount() >= CARD_N,
      b_quiz1: qs.solved >= 1, b_quiz15: qs.correct >= Math.ceil(QUIZ_N / 2), b_quiz30: qs.correct >= QUIZ_N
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
  function hubMeta(s, st, done, compact) {
    return '<span class="meta">' + (s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') +
      (s.core === 1 ? '<span class="ttag pic">전용 수묵화·음성</span>' : '<span class="ttag pic">대표 수묵화</span>') +
      starsHTML(st) +
      (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') +
      (compact ? '' : '<span class="who">' + esc(s.hero) + '</span>') +
      '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span>';
  }
  function renderHub() {
    var ids = doneIds(), stars = totalStars(), allDone = ids.length >= CH.length;
    $('hubStats').innerHTML =
      '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' +
      '<div class="stat"><b>' + ids.length + '/' + CH.length + '</b><span>완료 장</span></div>' +
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>도덕경 백과</span></div>' +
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
    var coreList = list.filter(function (s) { return s.core === 1; });
    var partStars = 0, partDoneN = 0;
    list.forEach(function (s) { var pr = S.prog[s.id]; if (pr && pr.stars >= 1) { partDoneN++; partStars += pr.stars; } });
    $('partTitle').textContent = PART_ICON[ui.part] + ' ' + p.name + ' — ' + p.theme;
    $('partProg').textContent = partDoneN + '/' + list.length + ' 완료 · ★ ' + partStars + '/' + (list.length * 3);
    $('partOne').textContent = p.one;

    var cv = $('chapView');
    if (cv) {
      var vb = cv.querySelectorAll('button');
      for (var vi = 0; vi < vb.length; vi++) {
        var mode = vb[vi].getAttribute('data-chapmode');
        var von = mode === ui.chapMode;
        vb[vi].classList.toggle('on', von);
        vb[vi].setAttribute('aria-selected', von ? 'true' : 'false');
        vb[vi].textContent = (mode === 'core' ? '대표 ' + coreList.length + '장' : '전체 ' + list.length + '장');
      }
    }
    var shown = ui.chapMode === 'core' ? coreList : list;
    var h = '';
    shown.forEach(function (s) {
      var pr = S.prog[s.id];
      var st = (pr && pr.stars) || 0;
      var done = st >= 1;
      if (s.core === 1) {
        h += '<button class="mcard c' + s.part + '" type="button" data-open="' + s.id + '">' +
          '<span class="mthumb"><img src="img/' + s.id + '.jpg" alt="" width="480" height="270" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
          '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
          '<p class="hj-s">' + hjHtml(s.sub) + '</p>' + hubMeta(s, st, done, false) + '</span></button>';
      } else {
        h += '<button class="mcard compact c' + s.part + '" type="button" data-open="' + s.id + '">' +
          '<span class="mthumb"><img src="img/' + (s.img || s.id) + '.jpg" alt="" width="480" height="270" loading="lazy" decoding="async"><span class="mcode"><b>' + s.num + '</b><span>' + esc(s.seal) + '</span></span></span>' +
          '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
          '<p class="hj-s">' + hjHtml(s.sub) + '</p>' + hubMeta(s, st, done, true) + '</span></button>';
      }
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
      acts += '<button class="minibtn camp c' + sc.part + '" type="button" data-opensc="' + sid + '">▶ ' + sc.id + ' ' + esc(sc.title) + ' 장면에 도전하기</button>';
    }
    if (acts) h += '<div class="cardacts">' + acts + '</div>';
    return h;
  }

  function sciMatch(c, f) {
    if (f === 'all') return true;
    if (f === 'I') return c.kind === 'concept';
    if (f === 'core') return c.kind === 'chapter' && c.core === 1;
    if (f === 'D') return c.kind === 'chapter' && c.num <= 37;
    if (f === 'V') return c.kind === 'chapter' && c.num >= 38;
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
      queueToast('📚 관련 장 카드를 열었어요');
    }
  }

  /* ── 《도덕경》 전 81장 목차 ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  function renderToc() {
    var box = $('tocList'); if (!box) return;
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'D', name: '도경', hanja: '道經', note: '' }, { key: 'V', name: '덕경', hanja: '德經', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = '';
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length) { dn++; storyN += ss.length; } });
      stats[sec.key] = { done: dn, n: list.length };
      doneCh += dn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + '(' + hjHtml(sec.hanja) + ') <small>— ' + list.length + '장</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.note ? '<p class="tocShNote">' + esc(sec.note) + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        var mh = '';
        if (t.mean) mh += '<p class="tocMean"><b>뜻:</b> ' + esc(t.mean) + '</p>';
        if (t.nums && t.nums.items && t.nums.items.length) {
          mh += '<div class="tocNums"><span class="tocNumsLb">' + hjHtml(t.nums.label) + '</span>' +
            t.nums.items.map(function (it, ii) { return '<span class="tocNumI"><b>' + '①②③④⑤'.charAt(ii) + '</b>' + hjHtml(it) + '</span>'; }).join('') + '</div>';
        }
        h += '<li class="tocrow' + (ss.length ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span></h4></div>' +
          (ss.length ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          mh +
          '<p class="tocDesc">' + esc(t.desc) + '</p>';
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="제' + t.n + '장 ' + esc(sc.title) + ' 장면 바로 열기"><b>제' + t.n + '장</b>' + (sc.core === 1 ? '<i class="tocVo">★ 음성·전용화</i>' : '') + ' ▶</button>';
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
      for (var k = 0; k < secs.length; k++) { var st = stats[secs[k].key] || { done: 0, n: 0 }; parts.push(secs[k].name + ' ' + st.done + '/' + st.n); }
      sum.textContent = parts.join(' · ') + ' · 전체 ' + doneCh + '/' + TOC.length + ' 수록 — 총 ' + storyN + '개 장';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── 📖 전체 한눈에 보기 (전 81장 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var PART_BOOK = { P1: '제1부', P2: '제2부', P3: '제3부' };
  var SEC_ICON = { D: '📜', V: '📖' };
  function frChapLabel(c) {
    var seg = String(c.era || '').split(' · ');
    return seg.length >= 2 ? seg[0] + ' · ' + seg[1] : (c.era || '');
  }
  function frFlowHtml() {
    var secs = TOC_SECS.length ? TOC_SECS : [];
    var lead = FULL.flowLead || '';
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 ' + CH.length + '장 한눈에 흐름')) + '</b>' +
      (lead ? '<p class="frflow-lead">' + esc(lead) + '</p>' : '');
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i], cls = 'cP' + (i + 1);
      var list = TOC.filter(function (t) { return t.sec === sec.key; });
      var n1 = list.length ? list[0].n : 0, n2 = list.length ? list[list.length - 1].n : 0;
      h += '<div class="frfp ' + cls + '">' +
        '<div class="frfp-h"><b>' + (SEC_ICON[sec.key] || '') + ' ' + esc(sec.name) + ' (' + hjHtml(sec.hanja || '') + ')</b>' +
        '<small>' + list.length + '장 · 제' + n1 + '장~제' + n2 + '장</small></div>' +
        (sec.note ? '<p class="frfp-one">' + esc(sec.note) + '</p>' : '') +
        '<ol>';
      list.forEach(function (t) {
        var ids = (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
        h += '<li><span class="frfp-n">제' + t.n + '장</span>' +
          '<span class="frfp-t"><b>' + esc(t.ko) + '</b> — ' + esc(t.mean || '') + '</span>' +
          (ids.length ? '<span class="frfp-ids">' + ids.map(function (id) { return '<i>' + esc(id) + '</i>'; }).join('') + '</span>' : '') + '</li>';
      });
      h += '</ol></div>';
    }
    h += '</section>';
    return h;
  }
  function frChapterHtml(c) {
    var p = PARTS[c.part] || {};
    var h = '<article class="frch c' + esc(c.part) + '" id="fr-ch-' + esc(c.id) + '" data-frch="' + esc(c.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(c.seal, c.part) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + PART_ICON[c.part] + ' ' + esc((PART_BOOK[c.part] || '') + ' · ' + (p.name || '')) + '</span>' +
      '<span class="frbadge ch">' + esc(frChapLabel(c)) + '</span><span class="frbadge id">' + esc(c.id) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p class="fren frhj">' + hjHtml(c.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + esc(c.sub || '') + '</p>';
    var qs = (c.steps || []).map(function (st) {
      return st.quote ? '<blockquote>“' + esc(st.quote) + '”<cite>— ' + esc(st.who || '') + '</cite></blockquote>' : '';
    }).join('');
    if (qs) h += '<div class="frq"><b>핵심 원문 인용</b>' + qs + '</div>';
    var ss = (c.steps || []).map(function (st, si) {
      return '<div class="frstep"><div class="frstep-t"><span>' + (si + 1) + '단계</span><b>' + esc(st.title || '') + '</b></div>' +
        '<p>' + esc(st.scene || '') + '</p>' + (st.key ? '<p class="frkey">💡 ' + esc(st.key) + '</p>' : '') + '</div>';
    }).join('');
    if (ss) h += '<div class="frsum"><b>상황과 핵심 내용</b>' + ss + '</div>';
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
    ['P1', 'P2', 'P3'].forEach(function (pk, pi) {
      var p = PARTS[pk]; if (!p) return;
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      h += '<section class="frpart c' + pk + '" id="fr-p-' + pk + '" aria-labelledby="fr-p-h-' + pk + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + PART_ICON[pk] + ' ' + (pi + 1) + '번째 부 · ' + esc(p.theme || '') + '</span>' +
        '<h2 id="fr-p-h-' + pk + '">' + esc((PART_BOOK[pk] || '') + ' · ' + p.name) + '</h2>' +
        '<p>전 ' + CH.length + '장 중 ' + list.length + '장 · 제' + list[0].num + '장 ~ 제' + list[list.length - 1].num + '장</p></header>';
      list.forEach(function (c) { h += frChapterHtml(c); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var cur = 'P1';
    ['P1', 'P2', 'P3'].forEach(function (pk) {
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

  /* ── quiz ────────────────────────────────── */
  function renderQuiz() {
    var qs = quizStats();
    var wrongN = S.quiz.wrong.length;
    var sum;
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. ' + CH.length + '장과 도덕경 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
    else sum = '지금까지 ' + qs.solved + '문항 풀이 · 정답 ' + qs.correct + '문항' + (wrongN ? ' · 다시 풀 오답 ' + wrongN + '문항' : ' · 오답 없음!');
    $('quizSummary').textContent = sum;
    var bs = $('btnQuizStart');
    if (bs) bs.textContent = '퀴즈 시작 (' + QUIZ_N + '문항)';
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
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '노자 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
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
    var msg = ratio >= 0.9 ? '마음이 맑은 현자급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '장을 다시 둘러보고 도전해 봐요.';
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

  /* ── play (chapter) ──────────────────────── */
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
      '<div class="sbanner"><img src="img/' + (sc.img || sc.id) + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async">' + (sc.core === 1 ? '' : '<span class="picmark">대표 수묵화</span>') + '</div>' +
      (AUDIO_TEXT[qkey] === st.quote ? '<div class="sbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="' + play.step + '" aria-pressed="false" title="' + esc(st.quote) + '">🔊 명대사 듣기</button></div>' : '') +
      '<div class="stop"><div class="embwrap">' + emblem(sc.seal, sc.part) + '</div>' +
      '<div style="min-width:0"><div class="stag">' + PART_ICON[sc.part] + ' ' + part.name + ' · ' + esc(sc.era) + (sc.tag ? ' · ' + esc(sc.tag) : '') + '</div><h2>' + esc(sc.title) + '</h2><div class="stitle">' + (play.step + 1) + '단계 · ' + esc(st.title) + '</div></div></div>' +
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
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 ' + CH.length + '장 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 마음이 물처럼 맑아졌어요');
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
      '<span class="rtag">' + PART_ICON[sc.part] + ' ' + part.name + (sc.tag ? ' · ' + esc(sc.tag) : '') + ' · 장 완료</span>' +
      '<div class="rtitle"><div class="embwrap" style="flex:0 0 52px;width:52px;height:52px">' + emblem(sc.seal, sc.part) + '</div><h2>' + esc(sc.title) + '<small>' + hjHtml(sc.hanja) + ' · ' + hjHtml(sc.sub) + '</small></h2></div>' +
      '<div class="resstars pop" aria-label="별 ' + stars + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= stars ? 'on' : 'off') + '">★</span>';
    h += '</div>';
    var note;
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 노자의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 노자의 지혜를 그대로 골랐어요.');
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
    if (typeof AUDIO_TEXT[akey] === 'string') {
      h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="0" aria-pressed="false" title="' + esc(AUDIO_TEXT[akey] || '') + '">🔊 명대사 듣기</button><p class="audcap">“' + esc(AUDIO_TEXT[akey]) + '”</p></div>';
    } else {
      h += '<div class="rbar"><span class="pictag">🖼 대표 수묵화와 함께 보는 장이에요</span></div>';
    }
    h += '<div class="rblock actual"><div class="rh">📜 노자의 실제 가르침</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">💧 마음이 맑아지는 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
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
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 노자의 가르침을 삶의 길로 삼았습니다.</p></div>';
    } else {
      h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">';
      misses.forEach(function (m) {
        h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + hjHtml(m.picked.t) + '</em><br>만점 선택: <em>' + hjHtml(m.best.t) + '</em><br>💡 ' + hjHtml(m.st.key) + '</li>';
      });
      h += '</ul></div>';
    }

    h += '<div class="ract">';
    h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 장 카드 보기</button>';
    if (doneIds().length >= CH.length) h += '<button class="bigbtn acc" type="button" data-opencert="1">🏆 완주 수료증 보기</button>';
    h += '<button class="bigbtn ghost" type="button" data-replay="' + sc.id + '">↻ 이 장 다시 도전</button>' +
      '<button class="bigbtn ghost" type="button" data-back="1">← 장 목록으로</button></div></div>';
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
      ? CH.length + '장 모두 3★ 만점(' + MAXS + '★)으로 노자의 가르침을 마음에 새겼기에 이 수료증을 드립니다.'
      : CH.length + '장을 모두 완주하여 노자의 도덕경과 비움의 지혜를 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>장</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 물을 닮은 나그네입니다!'
      : '별 ' + stars + ' / ' + MAXS + ' — 완료한 장을 “다시 도전”해 3★을 모으면 ' + MAXS + '★ 만점!';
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
    $('frClose').addEventListener('click', closeFullRead);
    $('frTop').addEventListener('click', function () { var sc = $('fullread'); if (sc) sc.scrollTop = 0; syncFrChips(); });
    $('fullread').addEventListener('scroll', onFullScroll, { passive: true });

    $('btnQuizStart').addEventListener('click', function () { startQuiz('all'); });
    $('btnQuizWrong').addEventListener('click', function () { startQuiz('wrong'); });

    var tabs = document.querySelectorAll('.tabbar button');
    for (var i = 0; i < tabs.length; i++) {
      (function (b) { b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); }); })(tabs[i]);
    }

    document.addEventListener('click', onDelegated);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('certOv').hidden) { closeCert(); return; }
      if (!$('tocOv').hidden) { hideModal('tocOv'); return; }
      if (!$('helpOv').hidden) { hideModal('helpOv'); return; }
      if (!$('fullread').hidden) { closeFullRead(); return; }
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
      hideModal('tocOv');
      closeFullRead();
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
