(function (){'use strict';var TK = window.TK ||{};var CAMPS = TK.CAMPS ||{};var SCEN = TK.SCENARIOS ||[];var CARDS = TK.CARDS ||[];var QUIZ = TK.QUIZ ||[];var BADGES = TK.BADGES ||[];var STATS = TK.STATS ||{wis:'지혜',tru:'신뢰',dec:'결단',pat:'인내'};var STAT_KEYS =['wis','tru','dec','pat'];var SC_BY ={},CARD_BY ={},QUIZ_BY ={},BADGE_BY ={};SCEN.forEach(function (s){SC_BY[s.id]= s;});CARDS.forEach(function (c){CARD_BY[c.id]= c;});QUIZ.forEach(function (q){QUIZ_BY[q.id]= q;});BADGES.forEach(function (b){BADGE_BY[b.id]= b;});var IDIOM_SID ={'i-wangmei':'W1','i-shuiyu':'S2','i-samfen':'S2'};var CAT_NAME ={S:'촉한',W:'위나라',O:'오나라',I:'고사성어'};var CAMP_ICON ={S:'🟢',W:'🔵',O:'🟠'};var DEFAULT_NAME = '삼국지 현자';var MAXS = SCEN.length * 3; var CARD_N = CARDS.length; var QUIZ_N = QUIZ.length; function campTotal(c) { return SCEN.filter(function (s) { return s.camp === c; }).length; } var CHIP_BASE = { all: '전체', S: '🟢 촉한', W: '🔵 위나라', O: '🟠 오나라', I: '📜 고사성어' };var K ={prog:'tk.progress',read:'tk.read',quiz:'tk.quiz',badges:'tk.badges',certName:'tk.certName',certDate:'tk.certDate',sound:'tk.sound'};var mem ={};function lsGet(k){try{var v = localStorage.getItem(k);if (v != null) return v;}catch (e){}return Object.prototype.hasOwnProperty.call(mem,k) ? mem[k]:null;}function lsSet(k,v){mem[k]= String(v);try{localStorage.setItem(k,String(v));}catch (e){}}function lsDel(k){delete mem[k];try{localStorage.removeItem(k);}catch (e){}}function jget(k,def){var v = lsGet(k);if (v == null) return def;try{var o = JSON.parse(v);return o == null ? def:o;}catch (e){return def;}}function jset(k,v){lsSet(k,JSON.stringify(v));}function normQuiz(q){q = q && typeof q === 'object' ? q:{};var ans = (q.ans && typeof q.ans === 'object') ? q.ans:{};var wrong = Array.isArray(q.wrong) ? q.wrong.filter(function (id){return !!QUIZ_BY[id];}):[];return{ans:ans,wrong:wrong};}function getStr(k){var v = jget(k,'');return typeof v === 'string' ? v:'';}var S ={prog:{},read:{},quiz:{ans:{},wrong:[]},badges:{},certName:'',certDate:'',sound:true};function loadState(){var p = jget(K.prog,{});S.prog = (p && typeof p === 'object' && !Array.isArray(p)) ? p:{};var r = jget(K.read,{});S.read = (r && typeof r === 'object' && !Array.isArray(r)) ? r:{};S.quiz = normQuiz(jget(K.quiz,{}));var b = jget(K.badges,{});S.badges = (b && typeof b === 'object' && !Array.isArray(b)) ? b:{};S.certName = getStr(K.certName);S.certDate = getStr(K.certDate);S.sound = lsGet(K.sound) !== '0';}var ui ={tab:'hub',camp:'S',filter:'all'};var play = null;var quizRun = null;function $(id){return document.getElementById(id);}function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); } function hide(el, h) { if (!el) return; if (h) el.hidden = true; else el.hidden = false; } function todayStr() { var d = new Date(); var m = d.getMonth() + 1, day = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day); } function emblem(seal, camp) { var cls = camp === 'I' ? 'cI' : 'c' + camp; return '<svg class="emb ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' + '<circle class="efill" cx="50" cy="50" r="40"/>' + '<circle class="ering" cx="50" cy="50" r="45"/>' + '<circle class="edot" cx="50" cy="50" r="38.5"/>' + '<text class="ech" x="50" y="64" text-anchor="middle" font-size="40">' + esc(seal) + '</text></svg>'; } function starsHTML(n) { var h = '<span class="stars" role="img" aria-label="별 ' + n + '개">'; for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= n ? 'on' : 'off') + '">★</span>'; return h + '</span>'; } function doneIds() { return SCEN.filter(function (s) { return S.prog[s.id] && S.prog[s.id].stars >= 1; }).map(function (s) { return s.id; }); } function totalStars() { return doneIds().reduce(function (a, id) { return a + (S.prog[id].stars || 0); }, 0); } function readCount() { return CARDS.filter(function (c) { return S.read[c.id]; }).length; } function quizStats() { var ans = S.quiz.ans || {}, solved = 0, correct = 0; for (var k in ans) { if (Object.prototype.hasOwnProperty.call(ans, k)) { solved++; if (ans[k]) correct++; } } return { solved: solved, correct: correct }; } var toastQ = [], toastTimer = null; function queueToast(msg) { toastQ.push(msg); if (!toastTimer) nextToast(); } function nextToast() { var el = $('toast'); if (!el) { toastQ = []; toastTimer = null; return; } if (!toastQ.length) { toastTimer = null; el.hidden = true; el.classList.remove('show'); return; } el.textContent = toastQ.shift(); el.hidden = false; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); toastTimer = setTimeout(function () { toastTimer = null; nextToast(); }, 2300); } function evaluateBadges() { var ids = doneIds(); var stars = totalStars(); var p3 = ids.filter(function (id) { return S.prog[id].stars === 3; }).length; function campN(c) { return ids.filter(function (id) { return id.charAt(0) === c; }).length; } var qs = quizStats(); var conds = { b_first: ids.length >= 1, b_scene10: ids.length >= 10, b_chu: campN('S') >= campTotal('S'), b_wi: campN('W') >= campTotal('W'), b_oh: campN('O') >= campTotal('O'), b_all: ids.length >= SCEN.length, b_star5: p3 >= 5, b_perfect: stars >= MAXS, b_read1: readCount() >= 1, b_read15: readCount() >= 15, b_read30: readCount() >= CARD_N, b_quiz1: qs.solved >= 1, b_quiz15: qs.correct >= 15, b_quiz30: qs.correct >= QUIZ_N }; var fresh = []; BADGES.forEach(function (b) { if (conds[b.id] === true && !S.badges[b.id]) { S.badges[b.id] = 1; fresh.push(b); } }); if (fresh.length) { jset(K.badges, S.badges); fresh.forEach(function (b) { queueToast('🏅 배지 획득: ' + b.name); }); renderBadges(); } } function unlock(id) { var b = BADGE_BY[id]; if (!b || S.badges[id]) return; S.badges[id] = 1; jset(K.badges, S.badges); queueToast('🏅 배지 획득: ' + b.name); renderBadges(); } function renderBadges() { var grid = $('badgeGrid'); if (!grid) return; var n = 0, h = ''; BADGES.forEach(function (b) { var on = !!S.badges[b.id]; if (on) n++; h += '<div class="badge' + (on ? ' on' : '') + '"><div class="ic" aria-hidden="true">' + b.ic + '</div><b>' + esc(b.name) + '</b><span>' + esc(b.desc) + '</span></div>'; }); grid.innerHTML = h; $('badgeProg').textContent = n + ' / ' + BADGES.length + ' 획득'; } var SCENE_ALT = {S1:'복숭아꽃 아래에서 술잔을 기울이는 유비·관우·장비 — 도원결의',S2:'눈 내리는 초가집 문 앞에 선 유비와 두 장수 — 삼고초려',S3:'안개 낀 다리 위, 아기를 안고 창을 든 조운과 다리를 막아선 장비 — 장판파',S4:'진영 앞에서 눈물 어린 얼굴로 군율을 집행하는 제갈량 — 읍참마속',S5:'촛불 아래에서 글을 쓰는 제갈량 — 출사표',W1:'항복한 백성과 병사들을 강가 진영으로 맞아들이는 조조 — 청주병',W2:'밤 안개 속 불타는 군량 창고로 달려드는 기병대 — 관도대전',W3:'햇살 드는 뜰에서 인재들을 맞이하는 조조 — 구현령',W4:'등불 아래 닭갈비 한 그릇을 들여다보는 양수 — 계륵',W5:'비 오는 성벽 위에서 강 건너를 바라보는 사마의 — 사마의의 인내',O1:'붉은 돛을 올린 배의 뱃머리에 선 손책 — 손책의 창업',O2:'붉은 절벽 아래 불타는 전선들 — 적벽대전',O3:'등불 아래 죽간을 읽는 여몽 — 여몽의 괄목상대',O4:'황혼 무렵 언덕에서 강가 진영을 내려다보는 육손 — 육손의 화공',O5:'강 지도를 펼쳐 놓고 손가락으로 짚는 노숙 — 노숙의 큰그림',S6:'촛불 아래 임종 침상에서 옥새를 건네는 유비와 눈물로 무릎 꿇은 제갈량 — 백제성 탁고',S7:'안개 낀 남중 밀림 계곡에서 부족장을 놓아주는 제갈량 — 칠종칠금',S8:'보물을 남겨 두고 성문을 나서 말을 달리는 붉은 옷의 관우 — 천리주단기',S9:'초가집에서 죽간 지도를 펼쳐 손가락으로 짚는 제갈량과 귀 기울이는 유비 — 융중대',S10:'성문을 열고 성루에서 거문고를 타는 제갈량과 안개 속에서 망설이는 대군 — 공성계',S11:'험한 절벽 잔도에서 군량을 실어 오르는 나무 수레들 — 목우유마',S12:'강가 진영이 불길에 휩싸인 밤, 불타는 40여 진영 — 이릉대전',S13:'촛불 아래 군막에서 서로 등을 돌린 두 장수와 가운데 앉은 제갈량 — 위연의 불만과 갈등',W6:'안개 낀 새벽 들판에서 군사와 농민이 쟁기로 밭을 갈고 군영 깃발과 곡식 수레가 늘어선 풍경 — 둔전제',W7:'햇살 드는 뜰의 정자에서 짙은 남색 관복 관리가 죽간 인사 기록을 살피는 모습 — 구품관인법',W8:'안개 속 성문을 박차고 나와 먼 대군을 향해 돌격하는 푸른 갑옷 기병 선봉 — 합비대전',W9:'눈 덮인 절벽 잔도에서 담요를 두른 병사들이 험한 산길을 내려가는 모습 — 등애의 음평 험로 돌파',W10:'밤 안개 낀 장강에서 쇠사슬로 이은 함대가 불길에 휩싸인 모습 — 적벽대전 · 위나라의 과신',W11:'궁전 홀에서 슬픈 눈으로 손을 들어 시를 읊는 학사 왕자와 옥좌에 앉은 황제 — 칠보시',W12:'안개 낀 새벽 성문을 안에서 무거운 문을 닫는 갑옷 병사들과 멀리 사냥 행렬 — 고평릉 사변',O6:'안개 낀 강가 정자에서 옥색과 붉은 옷의 두 사신이 차탁을 사이에 두고 담판하는 모습 — 제갈근의 형주 담판',O7:'대전에서 어린 군주가 단상에 앉아 늙은 대신과 무장의 논쟁을 듣는 모습 — 장소의 항복론과 주유의 주전론',O8:'흰 깃털 관을 꽂은 기병들이 불빛 가득한 적의 밤 군영을 돌파하는 모습 — 감녕의 백기겁영',O9:'새벽 강가 언덕에서 요새를 잇는 방어선과 안개 낀 돌무더기를 살피는 육손 — 육손의 석병팔진·방어선 운영',O10:'비 오는 강가 망루 곁에서 두 동맹의 깃발이 강 위에서 갈라지는 모습 — 남군·형주 쟁탈의 후폭풍',O11:'폭풍이 몰려온 궁정 뜰에서 두 왕자 편 신하들이 맞서고 대신들이 수군거리는 모습 — 이궁의 변과 후계자 분열',O12:'먹구름 아래 주저앉은 남쪽 궁궐 깃발과 멀리 다가오는 전선 실루엣 — 손호의 폭정과 오나라 멸망'};
var AUDIO_TEXT = {S1:'내 뜻은 천하의 백성을 편안하게 하는 데 있다. 두 분이 함께해 주신다면 무엇을 두려워하겠는가.',S2:'큰 인재는 부르면 오는 사람이 아니라, 찾아가야 주는 사람이다.',S3:'큰일을 이루는 것은 사람을 근본으로 삼는다. 사람들이 내게 왔는데, 내 어찌 차마 버리겠는가.',S4:'군율은 한 사람의 총애로 무너지지 않는다. 눈물을 흘리며 마속을 베었다.',S5:'충성은 성공할 때보다 물러날 때 더 잘 보인다. 죽을 때까지 마음을 다 바치겠다.',W1:'항복한 무리 삼십여만, 남녀 백여만을 거두어 그 정예를 뽑아 청주병이라 불렀다.',W2:'싸우지 않고 적의 항복을 받아 내는 것이 가장 좋은 방법이다.',W3:'천하가 아직 정해지지 않았으니, 이때는 인재를 구하는 것이 가장 급한 일이다.',W4:'윗사람의 결정을 앞질러 나가는 눈치는, 재주가 아니라 위험이다.',W5:'작은 것을 참지 못하면 큰일을 그르친다. 이길 수 없을 때, 이기지 않는 것이 가장 큰 지혜다.',O1:'처음 시작할 때 손책의 병사는 천여 명, 말은 수십 필에 지나지 않았다.',O2:'정예 삼만이면 족하니, 신에게 맡겨 주시면 장군을 위해 조조를 깨뜨리겠습니다.',O3:'선비와 헤어진 지 사흘이면, 눈을 비비고 다시 봐야 합니다.',O4:'이 적은 오래 머물러 병사들이 지치고 의욕이 꺾였다. 적을 깨뜨릴 방법을 이제 알았다.',O5:'조조가 아직 강하니, 유비를 도와 우리 서쪽을 막게 해야 합니다.',S6:'내 아들이 부족해 보이면, 네가 직접 황제가 되어도 좋다.',S7:'공은 하늘의 위엄을 지녔으니, 남방 사람들은 다시는 배신하지 않겠습니다.',S8:'조공의 두터운 은혜는 알지만, 유 장군과 죽기를 함께하겠다고 맹세한 약속은 저버릴 수 없습니다.',S9:'조조는 하늘의 때를 얻었고, 손권은 땅의 이점을 얻었습니다. 장군은 형주와 익주를 차지해 때를 기다려야 합니다.',S10:'사마의는 내가 평소 모험을 하지 않는 것을 안다. 성문을 활짝 열어 두면, 반드시 복병이 있다고 의심할 것이다.',S11:'제갈량은 기교에 뛰어났다. 연노와 목우와 유마는 모두 그의 생각에서 나왔다.',S12:'나라의 도적은 조조이지 손권이 아닙니다. 사사로운 원한으로 나라의 큰 계획을 잃지 마십시오.',S13:'승상은 겁이 많아 내 계책을 끝내 듣지 않습니다. 내 재주를 다 쓰지 못하는 것이 한입니다.',W6:'나라를 안정시키는 방법은 군사를 강하게 하고 식량을 넉넉하게 하는 데 있다.',W7:'위나라 황제 조비가 구품관인의 법을 제정했으니, 이는 진군이 세운 것이다.',W8:'손권이 오면 장료와 이전은 나가 싸우고, 악진은 지키며 호군은 싸움에 끼어들지 말라.',W9:'산이 높고 골짜기가 깊어 지나가기 어려웠다. 등애는 몸을 담요에 감싸고 굴러서 내려갔다.',W10:'형주 사람들을 어루만져 편안히 살게 하면, 많은 군사를 쓰지 않고도 강동이 스스로 항복할 것입니다.',W11:'콩을 삶는데 콩깍지를 태우니, 콩이 솥 안에서 웁니다. 본래 같은 뿌리에서 났거늘, 어찌 이렇게 급히 서로를 졸이는가.',W12:'형제들이 한꺼번에 도성을 비우면, 성 안에 변고가 생겼을 때 어찌하시겠습니까.',O6:'형주를 두고 두 나라가 다투면, 끝내 웃는 쪽은 북쪽의 조조입니다.',O7:'정병 삼만을 얻어 하구로 나아가면, 장군을 위해 반드시 그를 격파하겠습니다.',O8:'내가 상장인데도 목숨을 아끼지 않는데, 그대들은 어찌 죽음을 아끼는가.',O9:'조비가 큰 군사를 모으는 것은 겉으로 오를 돕는다고 하나, 속으로는 간사한 마음이 있습니다. 계책을 정해 곧 돌아가야 합니다.',O10:'관우가 번성을 칠 때 수비병을 많이 남긴 것은, 내가 뒤를 칠까 두려워서입니다.',O11:'태자는 정통이니 반석 같은 견고함이 있어야 하고, 노왕은 번신이니 총애와 예우에 차등이 있어야 합니다.',O12:'서릉과 건평은 나라의 울타리입니다. 적이 배를 띄워 물결을 따라 내려오면, 다른 부대의 구원을 믿을 수 없습니다.'};
var ALT_TEXT = {S1:'한 번 의를 맺었으면, 자리가 바뀌어도 그 의는 그대로여야 합니다.',S2:'한 번의 인내가 사람의 마음을 연다.',S3:'조운은 나를 버리지 않는다.',S4:'법이 가까운 사람에게 어떻게 적용되느냐가 그 사람의 진심을 보여 준다.',S5:'떠나는 사람이 남기는 말은, 그 사람이 무엇을 믿었는지 보여 준다.',S6:'목숨을 바쳐 충성을 다하겠습니다. 감히 힘을 다하지 않겠습니까.',S7:'이제 남중을 다스리는 일은 그대에게 맡기겠다. 내가 군사를 거두어도 다시는 등을 돌리지 않기를 바란다.',S8:'은혜는 은혜대로 갚고, 약속은 약속대로 지킨다. 떠날 때의 태도가 그 사람의 원칙을 보여 준다.',S9:'큰일은 순서가 있는 법입니다. 지금 할 수 있는 첫 단추부터 꿰어야 합니다.',S10:'제갈량은 평생 모험을 하지 않았는데, 지금 어찌 이런 빈 성을 보일까? 반드시 복병이 있을 것이다.',S11:'첫 시도가 잘 안 되면, 무엇이 잘못되었는지 적어라. 고칠 수 있는 답은 거기에 있다.',S12:'적이 싸우지 않는다고 겁을 먹은 것이 아니다. 우리가 지칠 때를 기다리는 것이다.',S13:'명령이 엇갈릴 때일수록, 사람을 미워하지 말고 기록과 절차를 보아야 한다.',W1:'달래는 것과 휘두르는 것 사이에서, 규칙이 사람을 붙잡는다.',W2:'적의 허점은 적을 가장 잘 아는 사람의 입에서 먼저 나온다.',W3:'지난 허물을 묻기 시작하면, 쓸 수 있는 사람은 거의 남지 않는다.',W4:'아는 척은 가장 빨리 미움을 산다.',W5:'사마의는 본래 싸울 마음이 없었다. 싸움을 청한 것은 군사들에게 겁쟁이가 아님을 보이려 한 것일 뿐이다.',W6:'소의 수를 헤아려 곡식을 바치게 하면, 풍년이 들어도 거두는 곡식이 늘지 않습니다.',W7:'상품에는 가난한 집안이 없고, 하품에는 대대로 벼슬한 집안이 없다.',W8:'적이 흔들리는 순간은 오래 머물지 않는다. 쫓을 수 있을 때 쫓지 않으면, 적은 다시 온다.',W9:'여기까지 왔으면 물러설 곳은 없다. 멈추는 순간 그동안의 고생이 모두 헛일이 된다.',W10:'듣기 좋은 항복 제의일수록, 왜 지금 이 자리에서인지 따져 물어야 한다.',W11:'같은 뿌리에서 난 사이를 서로 졸이면, 이기는 사람도 결국 혼자 남는다.',W12:'권력을 내려놓는 순간, 그것을 지켜 줄 것은 오직 약속뿐이다. 그 약속을 누가 지킬 수 있는지 보라.',O1:'은혜를 물려받는 것은 쉽지만, 신뢰를 얻는 것은 새로 쌓아야 한다.',O2:'때가 오지 않았으면 기다리라. 때가 오면 한 번에 끝내라.',O3:'광무제는 군무 중에도 손에서 책을 놓지 않았고, 조조도 늙어서도 배움을 좋아했소. 그대들은 어찌 스스로 힘쓰지 않는가.',O4:'이 적은 처음 모였을 때는 생각이 치밀해 공격할 수 없었다. 지금은 오래 머물러 병사들이 지치고 의욕이 꺾였다.',O5:'천하는 아직 정해지지 않았다. 조조가 있는 한 동맹은 깨지 않는다.',O6:'폐하께서는 관우와의 친함이 선제와 비교해 어떻습니까? 형주와 천하 중 어느 것이 큽니까?',O7:'지친 병졸과 의심하는 무리를 데리고 오니, 수가 많아도 두렵지 않습니다.',O8:'조조에게 장료가 있다면, 나에게는 흥패가 있습니다.',O9:'지킬 자리가 굳으면 적이 스스로 들어오는 길을 열어 주고, 그 길 끝에서 기다리면 된다.',O10:'형주를 얻고 서쪽 동맹을 잃었으니, 이제 오나라는 북과 서 두 곳을 마주하게 되었다.',O11:'태자 손화를 폐하고 노왕 손패에게 자결을 명한 뒤, 막내 손량을 태자로 세웠다.',O12:'저들은 오로지 덕을 행하고 우리는 오로지 포악을 행하면, 이는 싸우지도 않고 스스로 굴복하는 것입니다.'};
var ALT_SPRITE = {S1:[0.000,5.430],S2:[5.930,9.140],S3:[9.640,12.260],S4:[12.760,18.500],S5:[19.000,24.200],S6:[24.700,29.610],S7:[30.110,37.740],S8:[38.240,45.600],S9:[46.100,52.000],S10:[52.500,60.130],S11:[60.630,66.930],S12:[67.430,73.350],S13:[73.850,80.100],W1:[80.600,85.340],W2:[85.840,90.440],W3:[90.940,95.650],W4:[96.150,99.210],W5:[99.710,107.250],W6:[107.750,114.020],W7:[114.520,120.370],W8:[120.870,127.350],W9:[127.850,134.090],W10:[134.590,140.050],W11:[140.550,146.280],W12:[146.780,154.580],O1:[155.080,160.330],O2:[160.830,165.460],O3:[165.960,174.710],O4:[175.210,184.120],O5:[184.620,190.180],O6:[190.680,197.700],O7:[198.200,203.900],O8:[204.400,208.430],O9:[208.930,215.530],O10:[216.030,222.710],O11:[223.210,230.050],O12:[230.550,238.250]};
var AUDIO = (function () {
  var el = null, alt = null, altTok = 0, altTimer = 0, cur = null;
  function ensureMain() {
    if (!el) { try { el = new Audio(); el.preload = 'auto'; } catch (e) { el = null; } }
    return el;
  }
  function ensureAlt() {
    ensureMain();
    if (!alt) {
      try {
        alt = new Audio();
        alt.preload = 'auto';
        alt.addEventListener('timeupdate', function () {
          if (!cur || cur.kind !== 'alt' || !alt) return;
          var r = ALT_SPRITE[cur.sid];
          if (!r) return;
          if (alt.ended || alt.currentTime >= r[1]) { stopAlt(); btnSync(); }
        });
        alt.addEventListener('ended', function () { if (cur && cur.kind === 'alt') { stopAlt(); btnSync(); } });
        alt.addEventListener('error', function () { if (cur && cur.kind === 'alt') { stopAlt(); btnSync(); } });
        alt.src = 'audio/stage_alt.mp3';
      } catch (e) { alt = null; }
    }
    return alt;
  }
  function clearAltTimer() { if (altTimer) { clearTimeout(altTimer); altTimer = 0; } }
  function stopAlt() {
    altTok++;
    clearAltTimer();
    if (alt) { try { alt.pause(); } catch (e) {} }
    if (cur && cur.kind === 'alt') cur = null;
  }
  function stop() {
    altTok++;
    clearAltTimer();
    if (alt) { try { alt.pause(); } catch (e) {} }
    if (el) { try { el.onended = null; el.onerror = null; el.pause(); el.currentTime = 0; } catch (e) {} }
    cur = null;
    btnSync();
  }
  function isOn(sid, kind) {
    if (!cur || cur.sid !== sid || cur.kind !== kind) return false;
    if (kind === 'alt') return !!(alt && !alt.paused && !alt.ended);
    return !!(el && !el.paused && !el.ended);
  }
  function btnSync() {
    var bs = document.querySelectorAll('[data-audio-btn]');
    for (var i = 0; i < bs.length; i++) {
      var sid = bs[i].getAttribute('data-audio-btn');
      var kind = bs[i].getAttribute('data-audio-kind') || 'main';
      var on = isOn(sid, kind);
      bs[i].textContent = on ? '⏹ 정지' : '🔊 명대사 듣기';
      bs[i].classList.toggle('on', on);
      bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function playMain(sid, force) {
    if (!SCENE_ALT[sid] || (!force && !S.sound)) return false;
    var m = ensureMain();
    if (!m) return false;
    stop();
    m.onended = function () { if (cur && cur.kind === 'main') { cur = null; btnSync(); } };
    m.onerror = function () { if (cur && cur.kind === 'main') { cur = null; btnSync(); } };
    try { m.src = 'audio/' + sid + '.mp3'; } catch (e) { cur = null; btnSync(); return false; }
    cur = { kind: 'main', sid: sid };
    try {
      var p = m.play();
      if (p && typeof p.then === 'function') p['catch'](function () { if (cur && cur.kind === 'main' && cur.sid === sid) { cur = null; btnSync(); } });
    } catch (e) { cur = null; btnSync(); return false; }
    btnSync();
    return true;
  }
  function playAlt(sid, force) {
    var r = ALT_SPRITE[sid];
    if (!r || (!force && !S.sound)) return false;
    var a = ensureAlt();
    if (!a) return false;
    stop();
    cur = { kind: 'alt', sid: sid };
    var tok = ++altTok;
    var start = r[0], end = r[1];
    function begin() {
      if (tok !== altTok) return;
      try { a.currentTime = start; } catch (e) {}
      var p;
      try { p = a.play(); } catch (e) { if (tok === altTok) { stopAlt(); btnSync(); } return; }
      if (p && typeof p.then === 'function') p['catch'](function () { if (tok === altTok) { stopAlt(); btnSync(); } });
      btnSync();
      clearAltTimer();
      altTimer = setTimeout(function () {
        if (tok !== altTok) return;
        stopAlt();
        btnSync();
      }, Math.max(300, Math.round((end - start) * 1000) + 200));
    }
    if (a.readyState >= 1) {
      begin();
    } else {
      try { a.src = 'audio/stage_alt.mp3'; a.load(); } catch (e) {}
      var fired = false;
      var onMeta = function () { if (fired) return; fired = true; a.removeEventListener('loadedmetadata', onMeta); a.removeEventListener('canplay', onMeta); begin(); };
      a.addEventListener('loadedmetadata', onMeta);
      a.addEventListener('canplay', onMeta);
    }
    btnSync();
    return true;
  }
  function playStep(sid, stepIdx) {
    var sc = SC_BY[sid]; if (!sc) return false;
    var q = sc.steps[stepIdx] && sc.steps[stepIdx].quote;
    if (q === AUDIO_TEXT[sid]) return playMain(sid, false);
    if (q === ALT_TEXT[sid]) return playAlt(sid, false);
    stop();
    return false;
  }
  function toggle(sid, kind) {
    if (isOn(sid, kind)) { stop(); return false; }
    return kind === 'alt' ? playAlt(sid, true) : playMain(sid, true);
  }
  function preloadAlt() { ensureAlt(); }
  return { playMain: playMain, playAlt: playAlt, playStep: playStep, stop: stop, toggle: toggle, sync: btnSync, preloadAlt: preloadAlt };
})();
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
  function best() {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + 0.01, out = bus(c, 3200), ns = [523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < 4; i++) {
      var s = t + i * 0.085, d = i === 3 ? 0.30 : 0.24;
      note(c, out, s, ns[i], d, i === 3 ? 0.21 : 0.18, 'triangle');
      note(c, out, s, ns[i] * 2, d, 0.045, 'sine', 0, 0.02);
    }
  }
  function okay() {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + 0.01, out = bus(c, 2600);
    note(c, out, t, 392, 0.26, 0.17, 'triangle');
    note(c, out, t + 0.12, 440, 0.24, 0.16, 'triangle');
    note(c, out, t + 0.12, 880, 0.20, 0.035, 'sine', 0, 0.02);
  }
  function bad() {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + 0.01, out = bus(c, 520);
    note(c, out, t, 130.81, 0.38, 0.22, 'triangle', 98, 0.018);
    note(c, out, t, 130.81, 0.30, 0.10, 'sine', 98, 0.02);
  }
  function win3(grand) {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + 0.01, out = bus(c, 2600), ns = [392, 523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < 5; i++) {
      var s = t + i * 0.085;
      note(c, out, s, ns[i], 0.32, 0.16, 'triangle');
      note(c, out, s, ns[i], 0.26, 0.05, 'sawtooth', 0, 0.02);
      note(c, out, s, ns[i] * 2, 0.22, 0.04, 'sine', 0, 0.02);
    }
    var ct = t + 0.44, ch = [261.63, 392, 523.25, 659.25, 783.99, 1046.5];
    for (var j = 0; j < ch.length; j++) note(c, out, ct, ch[j], 0.58, j === 0 ? 0.13 : (j === 5 ? 0.09 : 0.08), 'triangle', 0, 0.05);
    note(c, out, t, 196, 0.95, 0.07, 'sine', 0, 0.03);
    note(c, out, t, 130.81, 0.95, 0.06, 'sine', 0, 0.02);
    if (grand) {
      note(c, out, ct + 0.12, 1567.98, 0.42, 0.05, 'sine', 0, 0.02);
      note(c, out, ct + 0.20, 2093, 0.40, 0.04, 'sine', 0, 0.02);
    }
  }
  function win() {
    var c = ensure(); if (!c) return;
    var t = c.currentTime + 0.01, out = bus(c, 2800);
    note(c, out, t, 329.63, 0.28, 0.17, 'triangle');
    note(c, out, t + 0.11, 392, 0.28, 0.17, 'triangle');
    note(c, out, t + 0.22, 523.25, 0.34, 0.19, 'triangle');
    note(c, out, t + 0.22, 1046.5, 0.28, 0.04, 'sine', 0, 0.02);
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
  if (b1) { var ic = b1.querySelector('.si'), lb = b1.querySelector('.sl'); if (ic) ic.textContent = on ? '🔊' : '🔇'; if (lb) lb.textContent = on ? '소리 켜짐' : '소리 꺼짐'; b1.setAttribute('aria-pressed', on ? 'true' : 'false'); b1.classList.toggle('off', !on); }
  if (b2) { b2.textContent = on ? '🔊' : '🔇'; b2.setAttribute('aria-pressed', on ? 'true' : 'false'); b2.classList.toggle('off', !on); }
}
function toggleSound() {
  S.sound = !S.sound;
  lsSet(K.sound, S.sound ? '1' : '0');
  if (!S.sound) { AUDIO.stop(); SFX.halt(); }
  refreshSoundUI();
  queueToast(S.sound ? '🔊 소리를 켰어요' : '🔇 소리를 껐어요');
}
function renderHub() { var ids = doneIds(), stars = totalStars(), allDone = ids.length >= SCEN.length; $('hubStats').innerHTML = '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' + '<div class="stat"><b>' + ids.length + '/' + SCEN.length + '</b><span>완료 장면</span></div>' + '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>지혜 백과</span></div>' + '<div class="stat"><b>' + quizStats().correct + '/' + QUIZ_N + '</b><span>퀴즈 정답</span></div>'; var certBtn = $('btnCert'); certBtn.hidden = !allDone; certBtn.classList.toggle('glow', stars >= MAXS); certBtn.textContent = stars >= MAXS ? '🏆 ' + MAXS + '/' + MAXS + ' 만점 수료증' : '🏆 완주 수료증'; var segBtns = $('campSeg').querySelectorAll('button'); for (var i = 0; i < segBtns.length; i++) { var on = segBtns[i].getAttribute('data-camp') === ui.camp; segBtns[i].classList.toggle('on', on); segBtns[i].setAttribute('aria-selected', on ? 'true' : 'false'); } var c = CAMPS[ui.camp]; var list = SCEN.filter(function (s) { return s.camp === ui.camp; }); var campStars = 0, campDone = 0; list.forEach(function (s) { var p = S.prog[s.id]; if (p && p.stars >= 1) { campDone++; campStars += p.stars; } }); $('campTitle').textContent = CAMP_ICON[ui.camp] + ' ' + c.name + ' — ' + c.theme; $('campProg').textContent = campDone + '/' + list.length + ' 완료 · ★ ' + campStars + '/' + (list.length * 3); $('campOne').textContent = c.one; var h = ''; list.forEach(function (s) { var p = S.prog[s.id]; var st = (p && p.stars) || 0; var done = st >= 1; h += '<button class="mcard c' + s.camp + '" type="button" data-open="' + s.id + '">' + '<span class="mthumb"><img src="img/' + s.id + '.jpg" alt="" width="480" height="270" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' + '<span class="mbody"><h3>' + esc(s.title) + '<small>' + esc(s.hanja) + '</small></h3>' + '<p>' + esc(s.sub) + '</p>' + '<span class="meta">' + (s.theme ? '<span class="ttag' + (s.theme === '반면교사' ? ' warn' : '') + '">' + esc(s.theme) + '</span>' : '') + starsHTML(st) + (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') + '<span class="who">' + esc(s.hero) + '</span>' + '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span></span></button>'; }); $('missionList').innerHTML = h; } function cardInner(c) { var h = '<div class="sealrow">' + emblem(c.seal, c.cat) + '<div><b>' + esc(c.hanja || c.title) + '</b><span>' + esc(c.sub) + (c.life ? ' · ' + esc(c.life) : '') + '</span></div></div>'; (c.blocks || []).forEach(function (b) { h += '<div class="cblock"><h4>' + esc(b.h) + '</h4><p>' + esc(b.p) + '</p></div>'; }); if (c.quote) h += '<div class="cquote">“' + esc(c.quote.t) + '”<span>— ' + esc(c.quote.s) + '</span></div>'; if (c.modern) h += '<div class="modern"><b>오늘에 비춰 보면</b>' + esc(c.modern) + '</div>'; var sid = c.sid || IDIOM_SID[c.id] || (c.kind === 'hero' ? heroScenario(c.id) : null); var acts = ''; if (sid && SC_BY[sid]) { var sc = SC_BY[sid]; acts += '<button class="minibtn camp c' + sc.camp + '" type="button" data-opensc="' + sid + '">▶ ' + sc.id + ' ' + esc(sc.title) + ' 장면에 도전하기</button>'; } if (acts) h += '<div class="cardacts">' + acts + '</div>'; return h; } function heroScenario(cardId) { var map = { 'h-yubei': 'S1', 'h-guanu': 'S1', 'h-zhangfei': 'S3', 'h-zhugeliang': 'S2', 'h-zhaoyun': 'S3', 'h-caocao': 'W1', 'h-simayi': 'W5', 'h-sunquan': 'O2', 'h-zhouyu': 'O2', 'h-lvmeng': 'O3', 'h-luxun': 'O4', 'h-lusu': 'O5' }; return map[cardId] || null; } function renderSci() { $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length; var chips = $('sciChips').querySelectorAll('button'); for (var i = 0; i < chips.length; i++) { var f = chips[i].getAttribute('data-filter'); var on = f === ui.filter; chips[i].textContent = (CHIP_BASE[f] || '') + ' ' + (f === 'all' ? CARDS.length : CARDS.filter(function (c) { return c.cat === f; }).length); chips[i].classList.toggle('on', on); chips[i].setAttribute('aria-selected', on ? 'true' : 'false'); } var list = CARDS.filter(function (c) { return ui.filter === 'all' || c.cat === ui.filter; }); var h = ''; list.forEach(function (c) { var rd = !!S.read[c.id]; h += '<article class="scard c' + c.cat + '" id="card-' + c.id + '" data-card="' + c.id + '">' + '<button class="head" type="button" data-card-toggle="' + c.id + '" aria-expanded="false">' + '<span class="cat">' + CAT_NAME[c.cat] + '</span>' + '<span class="htxt"><h3>' + esc(c.title) + '<small>' + esc(c.hanja || '') + '</small></h3><span class="sub">' + esc(c.sub) + '</span></span>' + '<span class="rd"' + (rd ? '' : ' hidden') + '>읽음</span><span class="chev" aria-hidden="true">▾</span></button>' + '<div class="inner" hidden></div></article>'; }); $('sciList').innerHTML = h; } function toggleCard(id, forceOpen) { var art = document.getElementById('card-' + id); if (!art) return false; var inner = art.querySelector('.inner'), btn = art.querySelector('.head'), chev = art.querySelector('.chev'); var open = forceOpen === true ? true : inner.hidden; if (forceOpen === false) open = false; inner.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); chev.textContent = open ? '▴' : '▾'; if (open) { if (!inner.getAttribute('data-built')) { inner.innerHTML = cardInner(CARD_BY[id]); inner.setAttribute('data-built', '1'); } markRead(id); } return open; } function markRead(id) { if (!CARD_BY[id] || S.read[id]) return; S.read[id] = 1; jset(K.read, S.read); var art = document.getElementById('card-' + id); if (art) { var rd = art.querySelector('.rd'); if (rd) rd.hidden = false; } $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length; evaluateBadges(); renderHub(); } function goCard(id) { closePlay(); setTab('sci'); ui.filter = 'all'; renderSci(); var opened = toggleCard(id, true); if (opened) { (function () { var art = document.getElementById('card-' + id); if (!art) return; try { art.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { try { art.scrollIntoView(true); } catch (e2) {} } })(); queueToast('📚 관련 지혜 카드를 열었어요'); } } function renderQuiz() { var qs = quizStats(); var wrongN = S.quiz.wrong.length; var sum; if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. 장면과 백과에서 배운 내용을 ' + QUIZ.length + '문항으로 확인해 보세요.'; else sum = '지금까지 ' + qs.solved + '문항 풀이 · 정답 ' + qs.correct + '문항' + (wrongN ? ' · 다시 풀 오답 ' + wrongN + '문항' : ' · 오답 없음!'); $('quizSummary').textContent = sum; var bw = $('btnQuizWrong'); bw.hidden = wrongN === 0; bw.textContent = '🔁 오답만 다시 풀기 (' + wrongN + '문항)'; $('quizHome').hidden = !!quizRun; var box = $('quizPlay'); if (!quizRun) { box.innerHTML = ''; return; } if (quizRun.done) { box.innerHTML = quizResultHTML(); return; } var q = QUIZ_BY[quizRun.list[quizRun.idx]]; var total = quizRun.list.length; var picked = quizRun.picked; var ok = picked !== null && picked === q.a; var pct = Math.round((quizRun.idx / total) * 100); var h = '<div class="qcard">' + '<div class="qprog"><i style="width:' + pct + '%"></i></div>' + '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '삼국지 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' + '<div class="qtext">' + esc(q.q) + '</div><div class="opts">'; for (var i = 0; i < q.o.length; i++) { var cls = 'opt', dis = ''; if (picked !== null) { if (i === q.a) cls += ' right'; else if (i === picked) cls += ' wrong'; else cls += ' dim'; dis = ' disabled'; } h += '<button class="' + cls + '" type="button" data-ans="' + i + '"' + dis + '><span class="num">' + (i + 1) + '</span><span>' + esc(q.o[i]) + '</span></button>'; } h += '</div>'; if (picked !== null) { var last = quizRun.idx >= total - 1; h += '<div class="exp"><b>' + (ok ? '⭕ 정답이에요!' : '❌ 아쉬워요 — 정답은 ' + (q.a + 1) + '번') + '</b>' + esc(q.ex) + '</div>' + '<button class="bigbtn acc" type="button" data-qnext="1">' + (last ? '결과 보기 →' : '다음 문제 →') + '</button>'; } h += '</div>'; box.innerHTML = h; } function quizResultHTML() { var total = quizRun.list.length, correct = quizRun.correct; var ratio = total ? correct / total : 0; var msg = ratio >= 0.9 ? '삼국지 현자급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 장면을 다시 둘러보고 도전해 봐요.'; var wrongItems = quizRun.list.filter(function (id) { return S.quiz.wrong.indexOf(id) >= 0; }); var h = '<div class="qcard qres">' + '<span class="tag" style="align-self:center;font-size:12.5px;font-weight:800;color:var(--red);background:var(--red-bg);border-radius:99px;padding:3px 11px">' + (quizRun.mode === 'wrong' ? '오답 다시 풀기 결과' : '퀴즈 결과') + '</span>' + '<div class="score">' + correct + '<small> / ' + total + '</small></div>' + '<p style="font-size:15.5px;font-weight:700;line-height:1.55">' + msg + '</p>'; if (wrongItems.length) { h += '<ul class="wronglist">' + wrongItems.map(function (id) { var q = QUIZ_BY[id]; return '<li><b>' + (q.a + 1) + '번</b>' + esc(q.q) + '</li>'; }).join('') + '</ul>'; } else { h += '<p style="font-size:14px;color:var(--muted);font-weight:700">틀린 문제가 없어요. 완벽해요! 🎉</p>'; } if (wrongItems.length) h += '<button class="bigbtn retry" type="button" data-qagain="wrong">🔁 오답만 다시 풀기 (' + wrongItems.length + '문항)</button>'; h += '<button class="bigbtn ghost" type="button" data-qagain="all">전체 ' + QUIZ.length + '문항 다시 풀기</button>' + '<button class="bigbtn ghost" type="button" data-qhome="1">퀴즈 홈으로</button></div>'; return h; } function startQuiz(mode) { var list = mode === 'wrong' ? S.quiz.wrong.slice() : QUIZ.map(function (q) { return q.id; }); if (!list.length) return; quizRun = { mode: mode === 'wrong' ? 'wrong' : 'all', list: list, idx: 0, picked: null, correct: 0, done: false }; renderQuiz(); scrollTop(); } function answerQuiz(i) { if (!quizRun || quizRun.picked !== null || quizRun.done) return; var qid = quizRun.list[quizRun.idx], q = QUIZ_BY[qid]; if (!q || i < 0 || i >= q.o.length) return; quizRun.picked = i; var ok = i === q.a; if (ok) SFX.quizOk(); else SFX.quizBad(); if (ok) { quizRun.correct++; S.quiz.ans[qid] = true; var wi = S.quiz.wrong.indexOf(qid); if (wi >= 0) S.quiz.wrong.splice(wi, 1); } else { S.quiz.ans[qid] = false; if (S.quiz.wrong.indexOf(qid) < 0) S.quiz.wrong.push(qid); } jset(K.quiz, S.quiz); evaluateBadges(); renderQuiz(); } function quizNext() { if (!quizRun) return; if (quizRun.idx < quizRun.list.length - 1) { quizRun.idx++; quizRun.picked = null; renderQuiz(); scrollTop(); } else { quizRun.done = true; if (quizRun.mode === 'wrong' && S.quiz.wrong.length === 0) unlock('b_retry'); renderQuiz(); scrollTop(); } } function openPlay(sid) { var sc = SC_BY[sid]; if (!sc) return; AUDIO.stop(); play = { sid: sid, step: 0, picks: [], fb: false, done: false, stars: 0, prevStars: (S.prog[sid] && S.prog[sid].stars) || 0, newBest: false, first: !S.prog[sid] }; $('play').hidden = false; renderPlay(); var pl = $('play'); pl.scrollTop = 0; AUDIO.preloadAlt(); if (S.sound) AUDIO.playStep(sid, 0); } function closePlay() { AUDIO.stop(); play = null; $('play').hidden = true; $('pBody').innerHTML = ''; renderHub(); } function tierLabel(t) { return t === 2 ? '✨ 지혜로운 선택' : t === 1 ? '👌 괜찮은 선택' : '⚠️ 아쉬운 선택'; } function renderPlay() { if (!play) return; var sc = SC_BY[play.sid], camp = CAMPS[sc.camp]; $('pTitle').innerHTML = '<i>' + sc.id + '</i>' + esc(sc.title); if (play.done) { $('pBody').innerHTML = resultHTML(); AUDIO.sync(); return; } var st = sc.steps[play.step], last = play.step >= sc.steps.length - 1; var picked = play.fb ? play.picks[play.step] : null; var h = '<div class="stepdots"><div class="dot on"></div><div class="dot' + (play.step >= 1 ? ' on' : '') + '"></div><span>' + (play.step + 1) + ' / ' + sc.steps.length + '단계 · ' + sc.id + '</span></div>' + '<div class="scene">' + '<div class="sbanner"><img src="img/' + sc.id + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async"></div>' + ((AUDIO_TEXT[sc.id] === st.quote || ALT_TEXT[sc.id] === st.quote) ? '<div class="sbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-kind="' + (AUDIO_TEXT[sc.id] === st.quote ? 'main' : 'alt') + '" aria-pressed="false" title="' + esc(st.quote) + '">🔊 명대사 듣기</button></div>' : '') + '<div class="stop"><div class="embwrap">' + emblem(sc.seal, sc.camp) + '</div>' + '<div style="min-width:0"><div class="stag">' + CAMP_ICON[sc.camp] + ' ' + camp.name + ' · ' + esc(sc.era) + (sc.theme ? ' · ' + esc(sc.theme) : '') + '</div><h2>' + esc(sc.title) + '</h2><div class="stitle">' + (play.step + 1) + '단계 · ' + esc(st.title) + '</div></div></div>' + '<p class="story">' + esc(st.scene) + '</p>' + '<div class="scquoteb"><p>“' + esc(st.quote) + '”</p><span>— ' + esc(st.who) + '</span></div>' + '<p class="scq">' + esc(st.q) + '</p></div>'; h += '<div class="choices">'; var mark = ['가', '나', '다']; for (var i = 0; i < st.opts.length; i++) { var o = st.opts[i]; var cls = 'choice', extra = ''; if (picked !== null) { if (i === picked) cls += ' picked'; else { cls += ' dim'; extra = ' disabled'; } } h += '<button class="' + cls + '" type="button" data-choice="' + i + '" data-tier="' + o.tier + '"' + extra + (picked === i ? ' aria-pressed="true"' : '') + '><span class="cn">' + mark[i] + '</span><span>' + esc(o.t) + '</span></button>'; } h += '</div>'; if (picked !== null) { var po = st.opts[picked]; h += '<div class="fbcard" data-tier="' + po.tier + '">' + '<span class="fbl">' + tierLabel(po.tier) + '</span>' + '<p>' + esc(po.r) + '</p>' + '<p class="keyline">💡 만점 포인트: ' + esc(st.key) + '</p>' + '<button class="bigbtn acc" type="button" data-playnext="1">' + (last ? '🏁 결과 보기 →' : '다음 장면 →') + '</button>' + '</div>'; } $('pBody').innerHTML = h; AUDIO.sync(); } function chooseOption(i) { if (!play || play.fb || play.done) return; var sc = SC_BY[play.sid], st = sc.steps[play.step]; if (i < 0 || i >= st.opts.length) return; play.picks[play.step] = i; play.fb = true; var ptier = st.opts[i].tier; if (ptier === 2) SFX.best(); else if (ptier === 1) SFX.okay(); else SFX.bad(); renderPlay(); try { var fb = document.querySelector('#pBody .fbcard'); if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} } function playNext() { if (!play || !play.fb) return; var sc = SC_BY[play.sid]; if (play.step < sc.steps.length - 1) { play.step++; play.fb = false; renderPlay(); var pl = $('play'); pl.scrollTop = 0; if (S.sound) AUDIO.playStep(sc.id, play.step); else AUDIO.stop(); } else { finishScenario(); } } function finishScenario() { AUDIO.stop(); var sc = SC_BY[play.sid]; var tiers = sc.steps.map(function (st, i) { return st.opts[play.picks[i]].tier; }); var sum = tiers.reduce(function (a, b) { return a + b; }, 0); var stars = sum >= 4 ? 3 : sum >= 2 ? 2 : 1; var prev = S.prog[sc.id] || { stars: 0 }; var prevStars = prev.stars || 0; play.stars = stars; play.sum = sum; play.done = true; play.newBest = stars > prevStars; S.prog[sc.id] = { stars: Math.max(prevStars, stars), picks: play.picks.slice(), tiers: tiers, tries: (prev.tries || 0) + 1 }; jset(K.prog, S.prog); var ids = doneIds(); var allDone = ids.length >= SCEN.length; var starTotal = totalStars(); if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 ' + SCEN.length + '장면 완주! 수료증이 열렸어요'); } if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 삼국지 현자가 되셨어요'); evaluateBadges(); renderHub(); renderPlay(); SFX.result(stars); var pl = $('play'); pl.scrollTop = 0; } function resultHTML() { var sc = SC_BY[play.sid], camp = CAMPS[sc.camp]; var picks = play.picks, stars = play.stars; var sum = { wis: 0, tru: 0, dec: 0, pat: 0 }; var maxd = { wis: 0, tru: 0, dec: 0, pat: 0 }; sc.steps.forEach(function (st, i) { var o = st.opts[picks[i]]; STAT_KEYS.forEach(function (k) { sum[k] += (o.d && o.d[k]) || 0; var m = 0; st.opts.forEach(function (x) { if (x.d && x.d[k] > m) m = x.d[k]; }); maxd[k] += m; }); }); var h = '<div class="rcard">' + '<div class="rtop">' + '<span class="rtag">' + CAMP_ICON[sc.camp] + ' ' + camp.name + (sc.theme ? ' · ' + esc(sc.theme) : '') + ' · 장면 완료</span>' + '<div class="rtitle"><div class="embwrap" style="flex:0 0 52px;width:52px;height:52px">' + emblem(sc.seal, sc.camp) + '</div><h2>' + esc(sc.title) + '<small>' + esc(sc.hanja) + ' · ' + esc(sc.sub) + '</small></h2></div>' + '<div class="resstars pop" aria-label="별 ' + stars + '개">'; for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= stars ? 'on' : 'off') + '">★</span>'; h += '</div>'; var note; if (stars === 3) note = sc.warn ? (!play.prevStars ? '3★ 만점! 영웅이 놓친 지혜로운 길을 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 영웅이 놓친 지혜로운 길을 골랐어요.')) : (!play.prevStars ? '3★ 만점! 영웅과 같은 선택을 했어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 영웅과 같은 선택을 했어요.')); else if (!play.prevStars) note = '첫 도전 결과예요'; else if (play.newBest) note = '최고 기록 갱신! ★' + stars + ' 달성'; else note = '최고 기록 ★' + play.prevStars + (stars < play.prevStars ? ' · 이번엔 ★' + stars : ''); h += '<div class="resnote">' + note + '</div>' + '<div class="resrow">'; STAT_KEYS.forEach(function (k) { var v = sum[k], mx = Math.max(1, maxd[k]); var pct = Math.min(100, Math.round((v / mx) * 100)); h += '<div class="resstat"><em>' + STATS[k] + '</em><b>' + v + '</b><i><u style="width:' + pct + '%"></u></i></div>'; }); h += '</div></div>'; h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-kind="main" aria-pressed="false" title="' + esc(AUDIO_TEXT[sc.id] || '') + '">🔊 명대사 듣기</button>' + (AUDIO_TEXT[sc.id] ? '<p class="audcap">“' + esc(AUDIO_TEXT[sc.id]) + '”</p>' : '') + '</div>'; h += '<div class="rblock actual"><div class="rh">📜 영웅의 실제 선택과 결과</div><p class="rquote">' + esc(sc.actual) + '</p></div>'; h += '<div class="rblock lesson"><div class="rh">📜 인생 교훈 한 줄</div><p>“' + esc(sc.lesson) + '”</p></div>'; h += '<div class="rblock apply"><div class="rh">💼 오늘의 삶에 적용</div><p>' + esc(sc.apply) + '</p></div>'; var misses = []; sc.steps.forEach(function (st, idx) { var o = st.opts[picks[idx]]; if (o.tier !== 2) { var best = null; st.opts.forEach(function (x) { if (x.tier === 2) best = x; }); misses.push({ idx: idx, st: st, picked: o, best: best }); } }); if (!misses.length) { h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">' + (sc.warn ? '두 단계 모두 가장 지혜로운 선택을 했어요. 영웅의 실수에서 배운 길을 걸었습니다.' : '두 단계 모두 가장 지혜로운 선택을 했어요. 실제 영웅과 같은 길을 걸었습니다.') + '</p></div>'; } else { h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">'; misses.forEach(function (m) { h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + esc(m.picked.t) + '</em><br>만점 선택: <em>' + esc(m.best.t) + '</em><br>💡 ' + esc(m.st.key) + '</li>'; }); h += '</ul></div>'; } h += '<div class="ract">'; h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 지혜 카드 보기</button>'; if (doneIds().length >= SCEN.length) h += '<button class="bigbtn acc" type="button" data-opencert="1">🏆 완주 수료증 보기</button>'; h += '<button class="bigbtn ghost" type="button" data-replay="' + sc.id + '">↻ 이 장면 다시 도전</button>' + '<button class="bigbtn ghost" type="button" data-back="1">← 영웅 목록으로</button></div></div>'; return h; } function renderCert() { var ids = doneIds(), stars = totalStars(), qs = quizStats(); var name = S.certName || DEFAULT_NAME; $('certWho').textContent = name; var inp = $('certName'); if (inp.value !== (S.certName || '')) inp.value = S.certName || ''; inp.placeholder = DEFAULT_NAME; $('certDate').textContent = S.certDate || todayStr(); $('certSentence').textContent = stars >= MAXS ? SCEN.length + '장면 모두 3★ 만점(' + MAXS + '★)으로 삼국의 지혜를 통달하였기에 이 수료증을 드립니다.' : SCEN.length + '장면을 모두 완주하여 영웅들의 선택과 인생 교훈을 익혔기에 이 수료증을 드립니다.'; $('certStats').innerHTML = '<div><b>' + ids.length + '/' + SCEN.length + '</b><span>장면</span></div>' + '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' + '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' + '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>'; $('certNote').textContent = stars >= MAXS ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 완벽한 삼국지 현자입니다!' : '별 ' + stars + ' / ' + MAXS + ' — 완료한 장면을 “다시 도전”해 3★을 모으면 ' + MAXS + '★ 만점!'; } function openCert() { if (doneIds().length < SCEN.length) return; if (!S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); } renderCert(); showModal('certOv'); unlock('b_cert'); if (totalStars() >= MAXS) { SFX.cert(); startConfetti(); } } function closeCert() { hideModal('certOv'); stopConfetti(); } var confettiOn = false; function stopConfetti() { var cv = $('certFx'); if (!cv) return; if (cv._raf) { cancelAnimationFrame(cv._raf); cv._raf = 0; } try { var c = cv.getContext('2d'); if (c) c.clearRect(0, 0, cv.width, cv.height); } catch (e) {} confettiOn = false; } function startConfetti() { var cv = $('certFx'); if (!cv) return; try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return; } catch (e) {} var ctx = null; try { ctx = cv.getContext('2d'); } catch (e) {} if (!ctx) return; if (cv._raf) cancelAnimationFrame(cv._raf); var w = cv.width = window.innerWidth || 360, h = cv.height = window.innerHeight || 640; var colors = ['#F0C24E', '#E7BE55', '#FFF0B8', '#D9A441', '#B8860B', '#FFE9A8']; var parts = []; for (var i = 0; i < 110; i++) { parts.push({ x: Math.random() * w, y: -20 - Math.random() * h * 0.7, vx: (Math.random() - 0.5) * 1.8, vy: 1.5 + Math.random() * 2.8, r: 3 + Math.random() * 4.5, a: Math.random() * Math.PI, va: (Math.random() - 0.5) * 0.22, c: colors[i % colors.length], sq: Math.random() < 0.55 }); } var t0 = Date.now(), dur = 5200; confettiOn = true; function frame() { if (!confettiOn) return; var el = Date.now() - t0; ctx.clearRect(0, 0, w, h); for (var i = 0; i < parts.length; i++) { var p = parts[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.a += p.va; if (p.y > h + 20 && el < dur) { p.y = -20; p.x = Math.random() * w; } ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = el < dur ? Math.max(0, 1 - (el / dur) * 0.5) : Math.max(0, 1 - (el - dur) / 600); ctx.fillStyle = p.c; if (p.sq) ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6); else { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.7, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); } if (el < dur + 650) cv._raf = requestAnimationFrame(frame); else { ctx.clearRect(0, 0, w, h); cv._raf = 0; } } cv._raf = requestAnimationFrame(frame); } function showModal(id) { var el = $(id); if (el) el.hidden = false; } function hideModal(id) { var el = $(id); if (el) el.hidden = true; } function resetResetModal() { hide($('resetStep2'), true); hide($('resetStep1'), false); } function openReset() { resetResetModal(); showModal('resetOv'); } function closeReset() { hideModal('resetOv'); resetResetModal(); } function doReset() { AUDIO.stop(); [K.prog, K.read, K.quiz, K.badges, K.certName, K.certDate].forEach(lsDel); S.prog = {}; S.read = {}; S.quiz = { ans: {}, wrong: [] }; S.badges = {}; S.certName = ''; S.certDate = ''; play = null; quizRun = null; $('play').hidden = true; $('quizPlay').innerHTML = ''; closeReset(); renderHub(); renderSci(); renderQuiz(); renderBadges(); queueToast('모든 기록을 0으로 초기화했어요'); } function scrollTop() { try { window.scrollTo(0, 0); } catch (e) {} } function setTab(tab) { ui.tab = tab; ['hub', 'sci', 'quiz'].forEach(function (t) { hide($('view-' + t), t !== tab); }); var btns = document.querySelectorAll('.tabbar button'); for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-tab') === tab); if (tab === 'hub') renderHub(); else if (tab === 'sci') renderSci(); else renderQuiz(); scrollTop(); }   /* ── 📖 전체 한눈에 보기 (전 37장면 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var FULL = TK.FULLREAD || {};
  var FR_CAMPS = ['S', 'W', 'O'];
  function frCamp(k) { return CAMPS[k] || {}; }
  function frFlowHtml() {
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 ' + SCEN.length + '장면 한눈에 흐름')) + '</b>' +
      (FULL.flowLead ? '<p class="frflow-lead">' + esc(FULL.flowLead) + '</p>' : '');
    FR_CAMPS.forEach(function (k) {
      var c = frCamp(k);
      var list = SCEN.filter(function (s) { return s.camp === k; });
      if (!list.length) return;
      h += '<div class="frfp c' + k + '">' +
        '<div class="frfp-h"><b>' + CAMP_ICON[k] + ' ' + esc(c.name || '') + '</b><small>' + esc(c.theme || '') + ' · ' + list.length + '장면</small></div>' +
        (c.one ? '<p class="frfp-one">' + esc(c.one) + '</p>' : '') + '<ol>';
      list.forEach(function (s) {
        h += '<li><span class="frfp-n">' + esc(s.id) + '</span>' +
          '<span class="frfp-t"><b>' + esc(s.title) + ' · ' + esc(s.hanja) + '</b> — ' + esc(s.sub || '') + '</span>' +
          (s.theme ? '<span class="frfp-ids"><i>' + esc(s.theme) + '</i></span>' : '') + '</li>';
      });
      h += '</ol></div>';
    });
    h += '</section>';
    return h;
  }
  function frChapterHtml(s) {
    var c = frCamp(s.camp);
    var h = '<article class="frch c' + esc(s.camp) + '" id="fr-ch-' + esc(s.id) + '" data-frch="' + esc(s.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(s.seal, s.camp) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + CAMP_ICON[s.camp] + ' ' + esc(c.name || '') + ' · ' + esc(c.theme || '') + '</span>' +
      '<span class="frbadge ch">' + esc(s.era || '') + '</span><span class="frbadge id">' + esc(s.id) + '</span>' +
      (s.theme ? '<span class="frbadge th' + (s.theme === '반면교사' ? ' warn' : '') + '">' + esc(s.theme) + '</span>' : '') +
      '</div>' +
      '<h3>' + esc(s.title) + '</h3><p class="fren">' + esc(s.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + esc(s.sub || '') + '</p>' +
      (s.hero ? '<p class="frwho"><span>영웅</span>' + esc(s.hero) + '</p>' : '');
    var qs = (s.steps || []).map(function (st) {
      return st.quote ? '<blockquote>“' + esc(st.quote) + '”<cite>— ' + esc(st.who || '') + '</cite></blockquote>' : '';
    }).join('');
    if (qs) h += '<div class="frq"><b>핵심 명대사</b>' + qs + '</div>';
    var ss = (s.steps || []).map(function (st, si) {
      return '<div class="frstep"><div class="frstep-t"><span>' + (si + 1) + '단계</span><b>' + esc(st.title || '') + '</b></div>' +
        '<p>' + esc(st.scene || '') + '</p>' + (st.key ? '<p class="frkey">💡 ' + esc(st.key) + '</p>' : '') + '</div>';
    }).join('');
    if (ss) h += '<div class="frsum"><b>상황과 핵심 내용</b>' + ss + '</div>';
    if (s.actual) h += '<div class="fractual"><b>📜 영웅의 실제 선택과 결과</b><p>' + esc(s.actual) + '</p></div>';
    if (s.lesson || s.apply) {
      h += '<div class="frlesson"><b>오늘의 교훈</b>' +
        (s.lesson ? '<p class="frl-main">' + esc(s.lesson) + '</p>' : '') +
        (s.apply ? '<p class="frl-apply"><span>🌿 오늘의 삶에 적용</span>' + esc(s.apply) + '</p>' : '') + '</div>';
    }
    h += '<div class="frch-foot"><button class="frgo" type="button" data-opensc="' + esc(s.id) + '">이 편 자세히 열기 →</button></div></article>';
    return h;
  }
  function renderFullRead() {
    var box = $('frBody'); if (!box) return;
    var h = '<section class="frhero" aria-labelledby="frTitle">' +
      '<span class="frkick">' + esc(FULL.kicker || ('📖 전체 한눈에 보기 · ' + SCEN.length + '장면')) + '</span>' +
      '<h2 id="frTitle">' + esc(FULL.title || '한눈에 읽기') + '</h2>' +
      (FULL.oneLine ? '<div class="frone"><b>한 줄 핵심</b><p>' + esc(FULL.oneLine) + '</p></div>' : '') +
      (FULL.about ? '<div class="frabout"><b>저자와 배경</b><p>' + esc(FULL.about) + '</p></div>' : '') +
      '</section>';
    h += frFlowHtml();
    FR_CAMPS.forEach(function (k) {
      var c = CAMPS[k]; if (!c) return;
      var list = SCEN.filter(function (s) { return s.camp === k; });
      if (!list.length) return;
      var nStar = list.length * 3;
      h += '<section class="frpart c' + k + '" id="fr-p-' + k + '" aria-labelledby="fr-p-h-' + k + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + CAMP_ICON[k] + ' 제' + (FR_CAMPS.indexOf(k) + 1) + '진영 · ' + esc(c.theme || '') + '</span>' +
        '<h2 id="fr-p-h-' + k + '">' + esc(c.name + ' — ' + (c.one || c.theme || '')) + '</h2>' +
        '<p>' + list.length + '장면 · ' + esc(list[0].id) + ' ~ ' + esc(list[list.length - 1].id) + ' · ★ ' + nStar + '</p></header>';
      list.forEach(function (s) { h += frChapterHtml(s); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var cur = FR_CAMPS[0];
    FR_CAMPS.forEach(function (k) {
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

function bind() { $('btnHelp').addEventListener('click', function () { showModal('helpOv'); }); $('helpClose').addEventListener('click', function () { hideModal('helpOv'); }); $('helpOv').addEventListener('click', function (e) { if (e.target === $('helpOv')) hideModal('helpOv'); }); $('btnCert').addEventListener('click', openCert); $('certClose').addEventListener('click', closeCert); $('certOv').addEventListener('click', function (e) { if (e.target === $('certOv')) closeCert(); }); $('certName').addEventListener('input', function () { var v = $('certName').value.slice(0, 20); $('certWho').textContent = v || DEFAULT_NAME; }); $('certName').addEventListener('change', function () { S.certName = $('certName').value.slice(0, 20); jset(K.certName, S.certName); $('certWho').textContent = S.certName || DEFAULT_NAME; }); $('certName').addEventListener('blur', function () { S.certName = $('certName').value.slice(0, 20); jset(K.certName, S.certName); }); $('btnReset').addEventListener('click', openReset); $('resetCancel').addEventListener('click', closeReset); $('resetNo').addEventListener('click', closeReset); $('resetNext').addEventListener('click', function () { hide($('resetStep1'), true); hide($('resetStep2'), false); }); $('resetYes').addEventListener('click', doReset); $('resetOv').addEventListener('click', function (e) { if (e.target === $('resetOv')) closeReset(); }); $('pBack').addEventListener('click', function () { closePlay(); }); $('btnQuizStart').addEventListener('click', function () { startQuiz('all'); }); $('btnQuizWrong').addEventListener('click', function () { startQuiz('wrong'); }); var tabs = document.querySelectorAll('.tabbar button'); for (var i = 0; i < tabs.length; i++) { (function (b) { b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); }); })(tabs[i]); } $('frClose').addEventListener('click', closeFullRead); $('frTop').addEventListener('click', function () { var sc = $('fullread'); if (sc) sc.scrollTop = 0; syncFrChips(); }); $('fullread').addEventListener('scroll', onFullScroll, { passive: true }); document.addEventListener('click', onDelegated); document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (!$('fullread').hidden) { closeFullRead(); return; } if (!$('certOv').hidden) { closeCert(); return; } if (!$('helpOv').hidden) { hideModal('helpOv'); return; } if (!$('resetOv').hidden) { closeReset(); return; } if (play && !$('play').hidden) closePlay(); }); } function onDelegated(e) { var t = e.target && e.target.closest ? e.target.closest('[data-tab],[data-camp],[data-open],[data-filter],[data-card-toggle],[data-opensc],[data-gocard],[data-replay],[data-back],[data-playnext],[data-choice],[data-ans],[data-qnext],[data-qagain],[data-qhome],[data-opencert],[data-sound-toggle],[data-audio-btn],[data-openfr],[data-frjump]') : null; if (!t) return; if (t.hasAttribute('data-openfr')) { openFullRead(); return; } if (t.hasAttribute('data-frjump')) { frJump(t.getAttribute('data-frjump')); return; } if (t.hasAttribute('data-sound-toggle')) { toggleSound(); return; } if (t.hasAttribute('data-audio-btn')) { AUDIO.toggle(t.getAttribute('data-audio-btn'), t.getAttribute('data-audio-kind') || 'main'); return; } if (t.hasAttribute('data-camp')) { ui.camp = t.getAttribute('data-camp'); renderHub(); return; } if (t.hasAttribute('data-open')) { openPlay(t.getAttribute('data-open')); return; } if (t.hasAttribute('data-choice')) { chooseOption(parseInt(t.getAttribute('data-choice'), 10)); return; } if (t.hasAttribute('data-playnext')) { playNext(); return; } if (t.hasAttribute('data-gocard')) { goCard(t.getAttribute('data-gocard')); return; } if (t.hasAttribute('data-replay')) { openPlay(t.getAttribute('data-replay')); return; } if (t.hasAttribute('data-back')) { closePlay(); setTab('hub'); return; } if (t.hasAttribute('data-opencert')) { openCert(); return; } if (t.hasAttribute('data-filter')) { ui.filter = t.getAttribute('data-filter'); renderSci(); return; } if (t.hasAttribute('data-card-toggle')) { toggleCard(t.getAttribute('data-card-toggle')); return; } if (t.hasAttribute('data-opensc')) { var sid = t.getAttribute('data-opensc'); if (!$('fullread').hidden) closeFullRead(); setTab('hub'); ui.camp = sid.charAt(0); renderHub(); openPlay(sid); return; } if (t.hasAttribute('data-ans')) { answerQuiz(parseInt(t.getAttribute('data-ans'), 10)); return; } if (t.hasAttribute('data-qnext')) { quizNext(); return; } if (t.hasAttribute('data-qagain')) { startQuiz(t.getAttribute('data-qagain')); return; } if (t.hasAttribute('data-qhome')) { quizRun = null; renderQuiz(); scrollTop(); return; } } function init() { loadState(); bind(); renderHub(); renderSci(); renderQuiz(); renderBadges(); setTab('hub'); refreshSoundUI(); AUDIO.preloadAlt(); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);else init();})();