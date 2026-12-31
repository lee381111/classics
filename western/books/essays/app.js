/* 🪶 수상록 · 나는 무엇을 아는가 — app logic (100% offline) */
(function () {
  'use strict';

  var ES = window.ES || {};
  var PARTS = ES.PARTS || {};
  var CH = ES.CHAPTERS || [];
  var CARDS = ES.CARDS || [];
  var QUIZ = ES.QUIZ || [];
  var BADGES = ES.BADGES || [];
  var TOC = ES.TOC || [];
  var TOC_SECS = ES.TOC_SECS || [];
  var STRUCT = ES.STRUCT || null;
  var FULL = ES.FULLREAD || {};
  var STATS = ES.STATS || { seong: '성찰', gwan: '관용', gyeom: '겸허', yeo: '여유' };
  var STAT_KEYS = ['seong', 'gwan', 'gyeom', 'yeo'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"M01":"보르도 탑 서재의 아침, 책장과 펼쳐진 양피지 위로 볕이 들고, 창가에 앉아 깃펜을 든 몽테뉴, 창밖의 기름진 밭과 포도밭 언덕 — 한가로움과 잡초","M02":"촛불이 켜진 탑 서재, 책상 위 키케로의 책을 펼쳐 든 몽테뉴, 창밖 멀리 텃밭에서 양배추를 심는 농부의 모습 — 죽음을 배우는 철학","M03":"르네상스 서재, 두 손으로 그릇을 빚는 시늉을 하는 몽테뉴와 어린 제자, 책상 위의 책과 지구의, 창밖의 보르도 지붕 — 잘 만든 머리","M04":"비 갠 시골 길, 말에서 떨어져 누운 남자를 둘러싼 주민들, 멀리 작은 말과 보르도의 탑 — 죽음의 연습","M05":"탑 서재의 창가, 펜을 든 몽테뉴와 흔들리는 촛불, 양피지 위에 적힌 오늘의 문장, 창밖으로 흐르는 구름과 강물 — 흘러가는 나를 그린다","M06":"16세기 프랑스 시골 마을 길, 큰 황소를 품에 안고 걷는 아낙네와 웃는 마을 사람들, 돌담과 초가 지붕 — 관습이라는 폭군","M07":"강가의 항구에 정박한 16세기 돛배, 선원의 이야기를 양피지에 적는 몽테뉴, 선창의 깃털 장식과 화살을 든 낯선 사람들 — 야만인이라 부르기 전에","M08":"탑 서재의 창가, 노트 여백에 문장을 옮겨 적는 몽테뉴, 창밖의 비 오는 보르도 지붕과 거센 강물 — 생각이 정하는 맛","M09":"촛불 아래 이마를 짚고 앉은 몽테뉴, 벽에 비친 기이한 그림자와 약병과 향초, 창밖의 달빛 — 상상력의 힘","M10":"탑 서재, 저울을 든 몽테뉴와 천장에 새겨진 문장들, 책상 위의 은화와 양피지, 창밖의 별이 뜬 밤하늘 — 나는 무엇을 아는가","M11":"시골 마당의 닭장 앞, 목을 베지 못해 돌아선 몽테뉴, 개에게 쫓기는 토끼와 웃는 사람들, 석양빛 — 잔인함에 대하여","M12":"강물 위에 떠내려가는 나뭇조각과 배, 강가에 서서 그것을 바라보는 몽테뉴, 흔들리는 갈대와 바람 — 우리는 떠밀린다","M13":"보르도 의회의 회랑에서 처음 만나 이야기를 나누는 두 젊은이, 양피지 책과 포도주 잔, 창밖의 가론강 — 하나의 영혼, 두 몸","M14":"16세기 프랑스 식탁, 서로 손짓하며 이야기를 나누는 사람들, 그 사이에 앉아 귀를 기울이는 몽테뉴, 촛불과 포도주 — 대화의 기술","M15":"역병이 돈 보르도의 거리, 창가에 기대어 마을을 바라보는 몽테뉴, 문을 잠근 집들과 멀리 교회 탑, 흐린 하늘 — 얼굴빛과 역병","M16":"탑 서재의 저녁, 마지막 문장을 적고 펜을 놓은 몽테뉴, 창밖으로 보르도의 저녁 들판과 텃밭, 따뜻한 등불 — 경험과 삶","M17":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 같은 끝에 이르는 여러 가지 방법 — 굴복도 용맹도 마음을 움직인다 편","M18":"대표 그림 — 후회에 대하여 — 나는 변하는 나를 그린다(M05) 그림 재사용, 슬픔에 대하여 — 극한의 슬픔은 입을 닫는다 편","M19":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 우리의 애정은 우리를 넘어 멀리 간다 — 우리 마음은 우리보다 오래 산다 편","M20":"대표 그림 — 잔인함에 대하여 — 덕은 고통을 이겨 낸 자리에서 더 빛난다(M11) 그림 재사용, 영혼이 엉뚱한 대상에 분노를 쏟을 때 — 화는 제자리를 찾아 쏟아진다 편","M21":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 포위된 성의 지휘관은 나가서 협상해야 하는가 — 협상의 자리에도 지킬 예의가 있다 편","M22":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 협상의 시간은 위험하다 — 협상 중에도 문을 잠그라 편","M23":"대표 그림 — 후회에 대하여 — 나는 변하는 나를 그린다(M05) 그림 재사용, 의도가 우리의 행위를 심판한다 — 행동보다 마음이 먼저다 편","M24":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 거짓말쟁이에 대하여 — 기억이 약하면 거짓이 따라온다 편","M25":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 빠른 말과 느린 말 — 말의 속도는 사람마다 다르다 편","M26":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 예언에 대하여 — 미래를 아는 척하지 말라 편","M27":"대표 그림 — 연습 — 죽음만은 연습해 볼 수 없다(M04) 그림 재사용, 불굴에 대하여 — 용기도 때로는 물러설 줄 알아야 편","M28":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 왕들이 만나는 예식 — 예절도 나라를 가린다 편","M29":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 이유 없이 성을 고집한 벌 — 무모한 고집은 벌을 부른다 편","M30":"대표 그림 — 식인종 — 야만인이라 부르기 전에(M07) 그림 재사용, 비겁에 대한 벌 — 겁은 사람을 뒤집는다 편","M31":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 어떤 사절들의 일화 — 분수를 아는 것이 사신의 예절 편","M32":"대표 그림 — 연습 — 죽음만은 연습해 볼 수 없다(M04) 그림 재사용, 두려움에 대하여 — 두려움은 사람을 뒤집는다 편","M33":"대표 그림 — 경험 — 내 삶을 제 나름으로 누리는 지혜(M16) 그림 재사용, 행복은 죽은 뒤에야 판가름 난다 — 살아 있는 동안에는 아무도 행복을 말할 수 없다 편","M34":"대표 그림 — 좋고 나쁨의 맛은 생각이 정한다(M08) 그림 재사용, 한 사람의 이익은 다른 사람의 손해 — 이익은 나누면 줄어든다 편","M35":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 같은 뜻에서 나온 다른 결과 — 같은 길도 결과는 다르다 편","M36":"대표 그림 — 아이 교육 — 잘 채운 머리보다 잘 만든 머리(M03) 그림 재사용, 학자병에 대하여 — 배움이 사람을 만들지 못한다 편","M37":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 진위를 내 힘으로만 재는 것은 어리석다 — 내 이성만으로 진리를 잴 수 없다 편","M38":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 라 보에티의 소네트 스물아홉 수 — 벗의 시를 책에 남기다 편","M39":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 절제에 대하여 — 덕도 지나치면 모자람만 못하다 편","M40":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 하늘의 뜻을 함부로 재지 말라 — 하늘의 뜻은 사람이 잴 수 없다 편","M41":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 목숨을 걸고 쾌락을 피해야 하는가 — 쾌락에도 대가가 따른다 편","M42":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 운은 이성의 길에 자주 마주친다 — 운과 이성은 함께 걷는다 편","M43":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 우리 제도의 한 가지 흠 — 잃고 나서야 알게 된다 편","M44":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 옷 입는 풍습에 대하여 — 옷도 관습이 만든다 편","M45":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 젊은 카토에 대하여 — 덕은 어떤 목숨보다 무겁다 편","M46":"대표 그림 — 후회에 대하여 — 나는 변하는 나를 그린다(M05) 그림 재사용, 같은 일에 울기도 하고 웃기도 한다 — 웃음과 눈물은 한 뿌리다 편","M47":"대표 그림 — 한가로움 — 텅 빈 들판에 자라는 잡초(M01) 그림 재사용, 고독에 대하여 — 고독은 나와 사귀는 일이다 편","M48":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 키케로에 대한 고찰 — 세상은 지혜만으로 살아지지 않는다 편","M49":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 자기 영광을 나누지 않으려는 마음 — 공은 나누기 어렵다 편","M50":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 우리 사이의 불평등 — 사람 사이의 차이는 어디서 오는가 편","M51":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 사치 금지법에 대하여 — 법이 풍속을 고칠 수 없다 편","M52":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 잠에 대하여 — 마음이 편하면 어디서든 잠든다 편","M53":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 드뢰 전투에 대하여 — 장군은 제자리를 지킨다 편","M54":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 이름에 대하여 — 이름 하나가 사람을 바꾼다 편","M55":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 우리 판단의 불확실함 — 판단은 늘 흔들린다 편","M56":"대표 그림 — 연습 — 죽음만은 연습해 볼 수 없다(M04) 그림 재사용, 군마에 대하여 — 말과 함께 걷는 전쟁의 기술 편","M57":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 옛 풍습에 대하여 — 옛 풍습에 오늘을 비춰 본다 편","M58":"대표 그림 — 좋고 나쁨의 맛은 생각이 정한다(M08) 그림 재사용, 데모크리토스와 헤라클레이토스 — 웃는 눈과 우는 눈 편","M59":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 말의 허무함에 대하여 — 말은 자주 속인다 편","M60":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 옛사람들의 알뜰함 — 알뜰함도 덕이 된다 편","M61":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 카이사르의 한마디 — 욕망은 채워도 차지 않는다 편","M62":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 공허한 재치들 — 재치가 지혜는 아니다 편","M63":"대표 그림 — 상상력 — 마음이 몸을 병들게 하고 낫게 한다(M09) 그림 재사용, 냄새에 대하여 — 냄새도 마음을 움직인다 편","M64":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 기도에 대하여 — 기도는 말보다 마음이다 편","M65":"대표 그림 — 경험 — 내 삶을 제 나름으로 누리는 지혜(M16) 그림 재사용, 나이에 대하여 — 나이마다 다른 결실이 있다 편","M66":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 술 취함에 대하여 — 술은 약점을 드러낸다 편","M67":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 케아 섬의 풍습 — 스스로 목숨을 끊는 일 편","M68":"대표 그림 — 좋고 나쁨의 맛은 생각이 정한다(M08) 그림 재사용, 일은 내일로 — 오늘 일은 오늘 하라 편","M69":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 양심에 대하여 — 양심은 제 법정을 만든다 편","M70":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 명예의 상에 대하여 — 상은 사람을 어디로 이끄는가 편","M71":"대표 그림 — 아이 교육 — 잘 채운 머리보다 잘 만든 머리(M03) 그림 재사용, 자식에 대한 아버지의 애정 — 자식 사랑은 눈이 멀고 편","M72":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 파르티아 사람들의 무기 — 달아나며 싸우는 법도 있다 편","M73":"대표 그림 — 한가로움 — 텅 빈 들판에 자라는 잡초(M01) 그림 재사용, 책에 대하여 — 책은 조용한 벗이다 편","M74":"대표 그림 — 연습 — 죽음만은 연습해 볼 수 없다(M04) 그림 재사용, 남의 죽음을 보고 판단하기 — 남의 마지막을 함부로 재지 말라 편","M75":"대표 그림 — 상상력 — 마음이 몸을 병들게 하고 낫게 한다(M09) 그림 재사용, 우리 정신은 스스로 제 발을 묶는다 — 정신은 제 발을 묶는다 편","M76":"대표 그림 — 좋고 나쁨의 맛은 생각이 정한다(M08) 그림 재사용, 어려울수록 커지는 욕망 — 어려운 것이 더 탐난다 편","M77":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 명예에 대하여 — 명성은 남의 입에 있다 편","M78":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 자만에 대하여 — 스스로를 높이지 않는 법 편","M79":"대표 그림 — 나는 무엇을 아는가 — 라이몽 스봉 변호(M10) 그림 재사용, 거짓 부정에 대하여 — 거짓은 사람을 무너뜨린다 편","M80":"대표 그림 — 얼굴빛 — 역병 속에서도 마음의 자리를 지키기(M15) 그림 재사용, 양심의 자유에 대하여 — 양심은 억지로 다스릴 수 없다 편","M81":"대표 그림 — 좋고 나쁨의 맛은 생각이 정한다(M08) 그림 재사용, 우리는 순수한 것을 맛보지 못한다 — 좋고 나쁜 것이 늘 섞여 있다 편","M82":"대표 그림 — 한가로움 — 텅 빈 들판에 자라는 잡초(M01) 그림 재사용, 게으름에 반대하여 — 게으름에 삶을 맡기지 말라 편","M83":"대표 그림 — 식인종 — 야만인이라 부르기 전에(M07) 그림 재사용, 역마에 대하여 — 빠른 전달의 힘 편","M84":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 좋은 목적을 위한 나쁜 수단 — 목적이 수단을 정당화하는가 편","M85":"대표 그림 — 식인종 — 야만인이라 부르기 전에(M07) 그림 재사용, 로마의 위대함 — 위대함은 어디서 오는가 편","M86":"대표 그림 — 상상력 — 마음이 몸을 병들게 하고 낫게 한다(M09) 그림 재사용, 병 있는 체하지 말라 — 병 흉내는 병을 부른다 편","M87":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 엄지손가락에 대하여 — 작은 손가락 하나의 힘 편","M88":"대표 그림 — 잔인함에 대하여 — 덕은 고통을 이겨 낸 자리에서 더 빛난다(M11) 그림 재사용, 겁쟁이는 잔인의 어머니 — 겁은 잔인함을 낳는다 편","M89":"대표 그림 — 경험 — 내 삶을 제 나름으로 누리는 지혜(M16) 그림 재사용, 모든 것에는 제 계절이 있다 — 때가 되면 때에 맞게 편","M90":"대표 그림 — 잔인함에 대하여 — 덕은 고통을 이겨 낸 자리에서 더 빛난다(M11) 그림 재사용, 덕에 대하여 — 덕은 어디서 빛나는가 편","M91":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 기이한 아이에 대하여 — 이상함도 신의 뜻이다 편","M92":"대표 그림 — 잔인함에 대하여 — 덕은 고통을 이겨 낸 자리에서 더 빛난다(M11) 그림 재사용, 분노에 대하여 — 분노는 제 눈을 가린다 편","M93":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 세네카와 플루타르코스의 변호 — 현자는 가난하지도 부유하지도 않다 편","M94":"대표 그림 — 얼굴빛 — 역병 속에서도 마음의 자리를 지키기(M15) 그림 재사용, 스푸리나의 이야기 — 얼굴보다 마음을 지켜라 편","M95":"대표 그림 — 우리 행동의 변덕 — 우리는 걸어가지 않고 떠밀린다(M12) 그림 재사용, 카이사르의 전쟁술에 대한 관찰 — 카이사르는 이렇게 싸웠다 편","M96":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 세 명의 좋은 아내 — 좋은 아내는 어떻게 사는가 편","M97":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 가장 뛰어난 사람들 — 가장 위대한 사람은 누구인가 편","M98":"대표 그림 — 죽음을 배우는 철학 — 하루를 온전히 사는 법(M02) 그림 재사용, 아버지와 닮은 자식 — 의학은 믿을 만한가 편","M99":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 유용함과 정직함 — 유용함과 정직함 사이에서 편","M100":"대표 그림 — 한가로움 — 텅 빈 들판에 자라는 잡초(M01) 그림 재사용, 세 가지 교제 — 사람과 책을 벗 삼는 법 편","M101":"대표 그림 — 후회에 대하여 — 나는 변하는 나를 그린다(M05) 그림 재사용, 기분 전환에 대하여 — 마음을 다른 곳으로 돌리기 편","M102":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 베르길리우스의 시에 대하여 — 사랑은 사람을 솔직하게 한다 편","M103":"대표 그림 — 식인종 — 야만인이라 부르기 전에(M07) 그림 재사용, 마차에 대하여 — 화려함 뒤에 가려진 폭력 편","M104":"대표 그림 — 우정 — 그가 그였기 때문에, 내가 나였기 때문에(M13) 그림 재사용, 높은 자리의 불편함 — 높이 오르면 발이 보이지 않는다 편","M105":"대표 그림 — 관습 — 가장 폭군적인 스승(M06) 그림 재사용, 허영에 대하여 — 허영은 우리를 어디로 이끄는가 편","M106":"대표 그림 — 대화의 기술 — 거슬리는 말에서 가장 많이 배운다(M14) 그림 재사용, 의지를 아껴 쓰는 일 — 도움에도 한계가 있다 편","M107":"대표 그림 — 상상력 — 마음이 몸을 병들게 하고 낫게 한다(M09) 그림 재사용, 절름발이에 대하여 — 사람 마음은 기적을 좋아한다 편"};
  var AUDIO_TEXT = {"M01_1":"정해진 목표가 없는 영혼은 길을 잃는다. 모든 곳에 있는 것은 어디에도 있지 않은 것이다.","M01_2":"풀려난 말처럼 내달리는 정신이 낳은 망상을, 나는 그저 적어 내려가기로 했다.","M02_1":"철학한다는 것은 죽음을 배우는 일이다. 학문과 명상이 영혼을 몸에서 조금씩 떼어 놓기 때문이다.","M02_2":"죽음을 미리 생각하는 일이 곧 자유를 미리 생각하는 일이다. 죽음을 배운 사람은 남을 섬기는 일도 잊었다.","M03_1":"아이에게 가르침을 맡길 스승은 지식이 가득 찬 머리보다 잘 만들어진 머리를 가진 사람이어야 한다.","M03_2":"세상은 사람이 자기 자신을 바르게 알아 보는 거울이다.","M04_1":"죽는 일만은 우리가 미리 해 볼 수 없다. 우리는 모두 죽음 앞에서 첫날의 견습생이다.","M04_2":"나는 내 가장 큰 공부인 죽음조차 미리 맛볼 수 있게 된 셈이라고.","M05_1":"나는 있는 모습이 아니라, 시간 속에서 흘러가는 나를 그린다.","M05_2":"후회는 우리의 뜻을 스스로 뒤집는 일이다. 나는 다만 잘못을 보고 고치려 한다.","M06_1":"관습은 참으로 폭력적이고 교활한 학교 교사다. 조용히 들어와 왕좌에 앉더니, 이윽고 폭군의 얼굴을 드러낸다.","M06_2":"우리가 양심의 법칙이라 부르는 것도 사실은 관습에서 태어난다.","M07_1":"사람들은 저마다 자기 풍속이 아닌 것은 무엇이든 야만이라 부른다.","M07_2":"우리는 이성의 규칙으로 그들을 야만이라 부를 수 있다. 그러나 우리 자신을 보면 우리가 어느 면에서는 그들보다 더 야만적이다.","M08_1":"사람을 괴롭히는 것은 사물이 아니라 사물에 대해 품은 우리의 생각이다.","M08_2":"우리가 겪는 괴로움의 절반은 그것을 괴로움이라 이름 붙이는 데서 온다.","M09_1":"나는 상상의 힘을 크게 느끼는 사람이다. 사람마다 이 힘에 흔들리지만, 어떤 사람은 이 힘에 온통 뒤집힌다.","M09_2":"우리는 무엇이든 믿기 전에, 우리 마음이 먼저 꾸며 놓은 그림을 한 번 들여다봐야 한다.","M10_1":"나는 무엇을 아는가. 이 물음이 나의 저울이다.","M10_2":"인간의 가장 큰 병은 안다는 생각이다. 모른다는 것을 아는 것이 가장 높은 지혜다.","M11_1":"나는 잔인함을 다른 어떤 악보다도 싫어한다. 그것은 모든 악의 꼭대기다.","M11_2":"성격이 순해서 착한 것과, 분노를 이겨 낸 덕은 다르다. 덕은 값을 치러서 얻은 것이라 더 값지다.","M12_1":"사람의 행동을 잣대로 대려는 이들은 늘 곤란해진다. 같은 사람이 어제와 오늘 서로 모순되기 때문이다.","M12_2":"우리는 걷는 것이 아니라 떠밀린다. 물 위에 뜬 것처럼, 때로 부드럽게 때로 거칠게 밀려간다.","M13_1":"그가 그였기 때문에, 내가 나였기 때문에. 그 이상의 이유는 내 말로 설명할 수 없다.","M13_2":"우정은 하나의 영혼이 두 몸에 사는 것이다. 그래서 서로 빌려주고 갚는 일이 있을 수 없다.","M14_1":"정신의 가장 유익하고 자연스러운 훈련은, 내 생각을 나와 견주어 보는 대화다.","M14_2":"나는 남을 이기려고 말하지 않는다. 다만 조금 더 바르게 보려고 말한다.","M15_1":"집 안팎으로 역병이 휩쓸었을 때, 나는 삶을 새 처지에 맞추어 고쳐 보는 법을 배웠다.","M15_2":"얼굴은 약한 보증일 뿐이지만, 그래도 하나의 문이다.","M16_1":"나는 새로운 것을 가르치려는 것이 아니라, 내가 겪은 것을 그대로 늘어놓을 뿐이다.","M16_2":"내 처지를 충실히 누릴 줄 아는 것, 그것이 신과 같은 완성이다."};

  var CAT_NAME = { P1: '나를 돌아보는 글쓰기', P2: '편견을 내려놓는 눈', P3: '흔들리는 세상 속에서 살아가기', I: '핵심 개념' };
  var PART_ICON = { P1: '🪶', P2: '👁️', P3: '🕯️' };
  var CHIP_BASE = { all: '전체', P1: '🪶 나를 돌아보는 글쓰기', P2: '👁️ 편견을 내려놓는 눈', P3: '🕯️ 흔들리는 세상 속에서 살아가기', I: '🧭 개념' };
  var DEFAULT_NAME = '나는 무엇을 아는가를 묻는 사람';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'ess.progress', read: 'ess.read', quiz: 'ess.quiz', quizWrong: 'ess.quizWrong',
    badges: 'ess.badges', certName: 'ess.certName', certDate: 'ess.certDate', sound: 'ess.sound'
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
    var src = '';
    var o = {};
    for (var i = 0; i + 1 < src.length; i += 2) o[src.charAt(i)] = src.charAt(i + 1);
    return o;
  })();
  var HJR_CTX = {};
  var HJR_PREV = {};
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
    var s = String(seal || '');
    var fs = s.length >= 5 ? 19 : s.length === 4 ? 22 : s.length === 3 ? 27 : s.length === 2 ? 33 : 39;
    var yy = Math.round(50 + fs * 0.35);
    var stx = '<text class="ech" x="50" y="' + yy + '" text-anchor="middle" font-size="' + fs + '">' + esc(s) + '</text>';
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

  /* ── audio (P01~P16: one clean MP3 per step quote, 32 files) ── */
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
    var coreDone = ids.filter(function (id) { return CH_BY[id] && CH_BY[id].core === 1; }).length;
    function partDone(p) { return CH.filter(function (c) { return c.part === p; }).every(function (c) { return ids.indexOf(c.id) >= 0; }); }
    var qs = quizStats();
    var conds = {
      b_first: ids.length >= 1,
      b_p1: partDone('P1'), b_p2: partDone('P2'), b_p3: partDone('P3'),
      b_core16: coreDone >= 16,
      b_all: ids.length >= CH.length,
      b_star8: p3 >= 8,
      b_star24: stars >= 24,
      b_star75: stars >= 75,
      b_perfect: stars >= MAXS,
      b_read1: readCount() >= 1, b_read10: readCount() >= 10, b_read30: readCount() >= 30, b_read28: readCount() >= CARD_N,
      b_quiz1: qs.solved >= 1, b_quiz14: qs.correct >= Math.ceil(QUIZ_N / 2), b_quiz20: qs.correct >= 20, b_quiz28: qs.correct >= QUIZ_N,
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
  function hubMeta(s, st, done, compact) {
    return '<span class="meta">' +
      (s.core === 1 ? '<span class="ttag voice">★ 음성·전용화</span>' : '<span class="ttag pic">대표 그림</span>') +
      (!compact && s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') +
      starsHTML(st) +
      (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') +
      (compact ? '' : '<span class="who">' + esc(s.hero) + '</span>') +
      '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span>';
  }
  function renderHub() {
    var ids = doneIds(), stars = totalStars(), allDone = ids.length >= CH.length;
    $('hubStats').innerHTML =
      '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' +
      '<div class="stat"><b>' + ids.length + '/' + CH.length + '</b><span>완료 편</span></div>' +
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>수상록 백과</span></div>' +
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
        vb[vi].textContent = (mode === 'core' ? '★ 대표 ' + coreList.length + '편' : '전체 ' + list.length + '편');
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
          '<span class="mthumb"><img src="img/' + (s.img || s.id) + '.jpg" alt="" width="480" height="270" loading="lazy" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
          '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
          '<p class="hj-s">' + hjHtml(s.sub) + '</p>' + hubMeta(s, st, done, false) + '</span></button>';
      } else {
        h += '<button class="mcard compact c' + s.part + '" type="button" data-open="' + s.id + '">' +
          '<span class="mthumb"><img src="img/' + (s.img || s.id) + '.jpg" alt="" width="480" height="270" loading="lazy" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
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

  /* ── 《수상록》 전 3권 107장 구조 목차 (3부 · 16편 수록) ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  var TOC_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];
  /* 《수상록》 3권: 제1권 57장 · 제2권 37장 · 제3권 13장 = 107장 상자 (각 권의 수록 편 pill 포함) */
  function structHtml() {
    if (!STRUCT || !STRUCT.items || !STRUCT.items.length) return '';
    var h = '<section class="tocfive tocbg" aria-labelledby="tfTitle">' +
      '<div class="tfHead"><h3 id="tfTitle">' + hjHtml(STRUCT.title) + '</h3><span class="tfTotal">' + esc(STRUCT.totalLabel) + '</span></div>' +
      '<p class="tfLead">' + hjHtml(STRUCT.lead) + '</p><ol class="tfList tfBagua">';
    STRUCT.items.forEach(function (it, idx) {
      var itss = (it.stories || []).filter(function (id) { return !!CH_BY[id]; });
      var itsh = '';
      if (itss.length) {
        itsh = '<div class="tocPills tfPills">' + itss.map(function (sid) {
          var sc = CH_BY[sid];
          return '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + sc.id + ' ' + esc(sc.title) + ' 편 바로 열기"><b>' + sc.id + '</b> ' + esc(sc.title) + (sc.core === 1 ? '<i class="tocVo">★ 음성·전용화</i>' : '<i class="tocVo">대표 그림</i>') + ' ▶</button>';
        }).join('') + '</div>';
      }
      h += '<li class="tfRow"><span class="tfN" aria-hidden="true">' + TOC_CIRC[it.n - 1] + '</span>' +
        '<b class="tfName"><span class="tfSym" aria-hidden="true">' + esc(it.symbol) + '</span>' + hjHtml(it.name) + '<small class="tfHj">' + hjHtml(it.hanja) + '</small></b>' +
        '<span class="tfGwon"><b>' + hjHtml(it.nature) + '</b></span>' +
        '<span class="tfDesc">' + esc(it.desc) + '</span>' + itsh + '</li>';
    });
    var covRows = TOC.filter(function (t) { return tocStories(t).length; }).length;
    h += '</ol><p class="tfSum">' + esc(STRUCT.totalLabel) + ' · 완판 <b>' + CH.length + '편</b> <span>(' + MAXS + '★ · 《수상록》 ' + TOC.length + '장 가운데 ' + covRows + '항목 수록 · 전 3권 구조)</span></p></section>';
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
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'S1', name: '제1권 · 나를 돌아보는 글쓰기', hanja: 'Livre I', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = structHtml();
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length) { dn++; storyN += ss.length; } });
      stats[sec.key] = { done: dn, n: list.length };
      doneCh += dn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + ' (' + hjHtml(sec.hanja) + ') <small>— ' + list.length + '항목</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.note ? '<p class="tocShNote">' + esc(sec.note) + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        h += '<li class="tocrow' + (ss.length ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span>' + (t.pal ? '<span class="tocGwon tocPal" aria-hidden="true">' + esc(t.pal) + '</span>' : '') + '</h4></div>' +
          (ss.length ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          (t.mean ? '<p class="tocMean"><span class="tocMeanK">뜻:</span> <span class="tocMeanT">' + hjHtml(t.mean) + '</span></p>' : '') +
          '<p class="tocDesc">' + esc(t.desc) + '</p>' +
          tocSetHtml(t);
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + sc.id + ' ' + esc(sc.title) + ' 편 바로 열기"><b>' + sc.id + '</b> ' + esc(sc.title) + (sc.core === 1 ? '<i class="tocVo">★ 음성·전용화</i>' : '<i class="tocVo">대표 그림</i>') + ' ▶</button>';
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
      sum.textContent = '《수상록》 전 ' + TOC.length + '장 목차 · 3권 구조 · ' + CH.length + '편 수록 · ' + MAXS + '★';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  function renderQuiz() {
    var qs = quizStats();
    var wrongN = S.quiz.wrong.length;
    var sum;
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. 《수상록》 전 ' + CH.length + '편과 수상록 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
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
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '수상록 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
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
    var msg = ratio >= 0.9 ? '수상록을 꿰뚫은 현자급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '편의 이야기를 다시 둘러보고 도전해 봐요.';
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

  /* ── 📖 전체 한눈에 보기 (전 3권 107장 · 107편 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var FR_PK = ['P1', 'P2', 'P3'];
  var PART_BOOK = { P1: '제1부', P2: '제2부', P3: '제3부' };
  var FR_ROMAN = { I: '1', II: '2', III: '3' };
  var TOC_BY_ID = {};
  TOC.forEach(function (t) { (t.stories || []).forEach(function (sid) { TOC_BY_ID[sid] = t; }); });
  function frChapLabel(c) {
    var m = /^(I{1,3})\.(\d+)$/.exec(String(c.seal || ''));
    return m ? ('제' + FR_ROMAN[m[1]] + '권 제' + m[2] + '장') : String(c.seal || '');
  }
  function frFlowHtml() {
    var lead = FULL.flowLead || (STRUCT && STRUCT.lead) || '';
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 ' + CH.length + '편 한눈에 흐름')) + '</b>' +
      (lead ? '<p class="frflow-lead">' + esc(lead) + '</p>' : '');
    FR_PK.forEach(function (pk) {
      var p = PARTS[pk] || {};
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      h += '<div class="frfp c' + pk + '">' +
        '<div class="frfp-h"><b>' + PART_ICON[pk] + ' ' + esc((PART_BOOK[pk] || '') + ' · ' + (p.name || '')) + '</b><small>' + list.length + '편</small></div>' +
        (p.one ? '<p class="frfp-one">' + esc(p.one) + '</p>' : '') +
        '<ol>';
      list.forEach(function (c) {
        var t = TOC_BY_ID[c.id] || {};
        h += '<li><span class="frfp-n">' + esc(frChapLabel(c)) + '</span>' +
          '<span class="frfp-t"><b>' + esc(c.title) + '</b> — ' + esc(t.mean || c.sub || '') + '</span>' +
          '<span class="frfp-ids"><i>' + esc(c.id) + '</i></span></li>';
      });
      h += '</ol></div>';
    });
    h += '</section>';
    return h;
  }
  function frChapterHtml(c) {
    var p = PARTS[c.part] || {}, t = TOC_BY_ID[c.id] || {};
    var h = '<article class="frch c' + esc(c.part) + '" id="fr-ch-' + esc(c.id) + '" data-frch="' + esc(c.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(c.seal, c.part) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + PART_ICON[c.part] + ' ' + esc((PART_BOOK[c.part] || '') + ' · ' + (p.name || '')) + '</span>' +
      '<span class="frbadge ch">' + esc(frChapLabel(c)) + '</span><span class="frbadge id">' + esc(c.id) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p class="fren">' + esc(c.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + esc(c.sub || '') + '</p>' +
      (t.mean ? '<p class="frmean"><span>뜻</span> ' + esc(t.mean) + '</p>' : '');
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
        (c.lesson ? '<p class="frl-main">' + esc(c.lesson) + '</p>' : '') +
        (c.apply ? '<p class="frl-apply"><span>🌿 오늘의 실천</span>' + esc(c.apply) + '</p>' : '') + '</div>';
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
    FR_PK.forEach(function (pk, pi) {
      var p = PARTS[pk]; if (!p) return;
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      h += '<section class="frpart c' + pk + '" id="fr-p-' + pk + '" aria-labelledby="fr-p-h-' + pk + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + PART_ICON[pk] + ' ' + (pi + 1) + '번째 부 · ' + list.length + '편</span>' +
        '<h2 id="fr-p-h-' + pk + '">' + esc((PART_BOOK[pk] || '') + ' · ' + (p.name || '')) + '</h2>' +
        '<p>전체 ' + CH.length + '편 가운데 ' + list.length + '편 · 첫 편 ' + esc(list[0].id) + ' · 끝 편 ' + esc(list[list.length - 1].id) + '</p></header>';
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
      '<div class="sbanner"><img src="img/' + (sc.img || sc.id) + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async">' + (sc.core === 1 ? '' : '<span class="picmark">대표 그림</span>') + '</div>' +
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
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 《수상록》 전 ' + CH.length + '편을 모두 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 나는 무엇을 아는가를 묻는 사람이 되셨어요');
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
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 수상록의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 수상록의 지혜를 그대로 골랐어요.');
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
      h += '<div class="rbar"><span class="pictag">🖼 대표 그림과 함께 보는 이야기예요</span></div>';
    }
    h += '<div class="rblock actual"><div class="rh">📜 몽테뉴가 전하는 실제 이야기</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">🖋️ 수상록이 남긴 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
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
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 수상록의 지혜를 삶의 길로 삼았습니다.</p></div>';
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
      ? '《수상록》 전 ' + CH.length + '편을 모두 3★ 만점(' + MAXS + '★)으로 나를 돌아보고 편견을 내려놓는 지혜를 마음에 새겼기에 이 수료증을 드립니다.'
      : '《수상록》 전 ' + CH.length + '편을 모두 완주하여 나를 돌아보고 세상을 너그러이 보는 지혜를 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>편</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 나는 무엇을 아는가를 묻는 사람입니다!'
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
