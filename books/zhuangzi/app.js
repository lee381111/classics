/* 🦋 장자 · 마음을 비우는 지혜 — app logic (100% offline) */
(function () {
  'use strict';

  var ZZ = window.ZZ || {};
  var PARTS = ZZ.PARTS || {};
  var CH = ZZ.CHAPTERS || [];
  var CARDS = ZZ.CARDS || [];
  var QUIZ = ZZ.QUIZ || [];
  var BADGES = ZZ.BADGES || [];
  var TOC = ZZ.TOC || [];
  var TOC_SECS = ZZ.TOC_SECS || [];
  var FULL = ZZ.FULLREAD || {};
  var STATS = ZZ.STATS || { bi: '비움', yeo: '여유', tong: '통찰', ja: '자유' };
  var STAT_KEYS = ['bi', 'yeo', 'tong', 'ja'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"Z1":"안개 낀 먼 바다 위를 날아오르는 거대한 붕새와 잔잔한 물결 — 곤과 붕새","Z2":"꿈속에서 나비가 되어 꽃밭을 나는 장자와 고요한 달빛 — 호접지몽","Z3":"도토리를 나누어 주는 노인과 나무 그늘에 모인 원숭이 떼 — 조삼모사","Z4":"우물가에 앉아 큰 바다를 바라보는 거북과 개구리 — 우물 안 개구리","Z5":"뼈마디 사이를 따라 부드럽게 칼을 놀리는 포정과 소 — 포정해우","Z6":"마을 어귀 큰 참나무 그늘 아래 쉬어 가는 나그네들 — 무용지용","Z7":"안개 낀 강 위에 홀로 떠 있는 빈 배 한 척과 잔물결 — 허주","Z8":"마당 아래에서 수레바퀴를 깎는 노인 윤편과 당 위의 책 — 윤편의 수레바퀴","Z9":"다리를 뻗고 앉아 동이를 두드리는 장자와 봄날의 나무 — 고분이가","Z10":"복숭아 물가에서 낚싯대를 드리우고 있는 장자와 진흙 속 거북이 — 진흙 속 거북이","Z11":"호수 위 다리에서 물고기를 내려다보며 이야기하는 장자와 혜자 — 호량지락","Z12":"물고기를 잡고 통발을 내려놓은 어부와 고요한 냇가 — 득어망전","Z13":"남해와 북해의 임금이 둥근 얼굴의 혼돈을 정답게 대접하는 수묵담채 — 혼돈의 일곱 구멍","Z14":"큰 나무 아래 앉아 고요한 덕의 빛을 내는 애태타와 그를 둘러싼 마을 사람들 — 겉모습을 넘어선 덕","Z15":"하늘과 구름을 그대로 비추는 거울 같은 호수와 고요히 앉은 현인 — 거울 같은 마음","Z16":"마당 돌 위에 미동도 없이 앉은 나무 닭과 고개를 돌리는 다른 닭들 — 나무 닭의 평정심","Z17":"나무 아래 앉아 몸과 생각을 비운 안회와 놀라 바라보는 스승 공자 — 안회의 좌망","Z18":"큰 나무 아래서 마음 놓고 웃는 네 벗과 멀리 지나가는 상여 행렬 — 네 벗의 웃음","Z19":"발가락이 붙은 사람과 손가락이 하나 더 있는 사람이 오리와 학을 바라보는 수묵담채 — 변무","Z20":"풀밭을 달리는 야생마 떼와 재갈을 들고 다가오는 백락 — 마제","Z21":"단단히 잠근 큰 상자를 둘러메고 가는 도둑과 굳은 자물쇠 — 거협","Z22":"깊은 산 계곡에 고요히 앉아 눈과 귀를 닫은 광성자와 황제 — 재유","Z23":"우물가에서 두레박으로 물을 긷는 한음장인과 기계를 권하는 자공 — 천지","Z24":"봄여름가을겨울의 강가를 흐르는 물과 짚으로 만든 인형 추구 — 천운","Z25":"맑은 시냇물이 바위를 감돌아 흐르고 그 곁에 고요히 앉은 성인 — 각의","Z26":"화려한 옷과 장식 뒤에 흐려진 본성을 거울에 비춰 보는 선비 — 선성","Z27":"옷을 벗어헤치고 다리를 뻗고 앉아 그림을 그리는 옷 풀린 화가와 원군 — 전자방","Z28":"피와 조, 기와와 개미 사이를 두루 바라보며 걷는 여행자와 문틈을 스치는 흰 망아지 — 지북유","Z29":"깊은 못에 숨은 커다란 물고기와 높은 가지에 앉은 새 — 경상초","Z30":"코끝의 흙을 도끼로 바람처럼 깎아 내는 장석과 미동도 않는 영인 — 서무귀","Z31":"달팽이 두 뿔 위에 세워진 작은 두 나라와 그를 내려다보는 임금 — 칙양","Z32":"술잔이 기울며 넘치는 물처럼 흐르는 말과 그 곁의 그림자 — 우언","Z33":"해 뜨면 밭갈고 해 지면 쉬는 선권의 조용한 들판과 해진 옷의 장자 — 양왕","Z34":"두 발을 뻗고 칼을 어루만지는 도척과 눈앞에서 굳어 버린 공자 — 도척","Z35":"세 가지 칼을 펼쳐 보이는 장자와 어두워진 조나라 문왕 — 설검","Z36":"갈대 사이 배를 저어 가는 늙은 어부와 물가에 고개 숙인 공자 — 어부","Z37":"천지를 관 삼아 누운 듯 평화로운 마지막 자리와 하늘로 오르는 나비 — 열어구","Z38":"온 세상의 여러 학자와 만물을 두루 아우르는 큰 강과 산하 — 천하"};
  var AUDIO_TEXT = {"Z1_1":"북쪽 바다에 물고기가 있으니 이름을 곤이라 한다. 곤의 크기가 몇 천 리나 되는지 알지 못하며, 변하여 새가 되니 이름을 붕이라 한다.","Z1_2":"작은 지혜는 큰 지혜를 미치지 못하고, 짧은 목숨은 긴 목숨을 미치지 못한다.","Z2_1":"옛날 장주가 꿈에 나비가 되어 훨훨 날아다니는 나비가 되었다. 스스로 뜻을 얻어 즐거워하며 자기가 장주인 줄을 알지 못했다.","Z2_2":"장주와 나비 사이에는 반드시 나뉨이 있으니, 이것을 물화라 한다.","Z3_1":"원숭이를 기르는 이가 도토리를 나누어 주며 말했다. 아침에 세 개, 저녁에 네 개를 주겠다고 하니 원숭이들이 모두 화를 냈다.","Z3_2":"아침에 네 개, 저녁에 세 개를 주겠다고 하니 원숭이들이 모두 기뻐했다. 이름과 실은 바뀌지 않았는데도 기뻐하고 성냈으니, 이를 조삼이라 한다.","Z4_1":"우물 안 개구리에게는 바다를 말할 수 없으니, 굴러앉은 자리에 얽매여 있기 때문이다.","Z4_2":"여름 벌레에게는 얼음을 말할 수 없고, 좁은 곳에 익은 선비에게는 도를 말할 수 없다. 이제 너는 구렁을 나와 큰 바다를 보았으니, 자신을 작게 여길 줄 알겠구나.","Z13_1":"남해의 임금은 숙이고 북해의 임금은 홀이었다. 숙과 홀이 때때로 혼돈의 땅에서 만났는데, 혼돈이 그들을 매우 잘 대접했다.","Z13_2":"사람은 모두 일곱 구멍이 있어 보고 듣고 먹고 숨 쉰다. 이 사람에게만 없으니, 한번 뚫어 보자. 하루에 하나씩 뚫었더니 이레 만에 혼돈이 죽었다.","Z14_1":"위나라에 추한 사람이 있었으니 이름이 애태타라. 남자로서 그와 함께 있는 이는 그리워하며 떠나지 못했고, 여인들은 부모에게 청하여 그의 아내가 되게 해 달라고 했다.","Z14_2":"덕에 자란 바가 있으면 형체는 잊히는 법이다. 사람들은 잊어야 할 것은 잊지 못하고 잊지 말아야 할 것은 잊으니, 이를 참된 잊음이라 하겠는가.","Z20_1":"말의 발굽은 서리와 눈을 밟을 수 있고 털은 바람과 추위를 막을 수 있으니, 이것이 말의 참된 성정이다.","Z20_2":"나무와 흙의 본성이 어찌 동그라미와 곧은 줄에 맞기를 바랐겠는가.","Z21_1":"상자를 묶고 자물쇠를 굳게 잠그는 것이 세상의 지혜이나, 큰 도둑은 상자째 지고 가며 자물쇠가 굳지 않을까 걱정한다.","Z21_2":"고리를 훔친 자는 죽이고 나라를 훔친 자는 제후가 되니, 제후의 문에 인의가 존재한다.","Z31_1":"달팽이 왼쪽 뿔에 나라를 세운 촉씨와 오른쪽 뿔의 만씨가 땅을 다투어 싸우니, 엎드러진 시신이 수만이나 되었다.","Z31_2":"거백옥은 예순이 되도록 예순 번 변했다. 지금 옳다 하는 것이 예순아홉에 그르다고 하지 않을 줄 어찌 알겠는가.","Z32_1":"우언은 열에 아홉이니, 바깥을 빌려 논하는 것이다. 아버지는 제 아들의 중매를 서지 않는다.","Z32_2":"술잔 같은 말이 날마다 나와 하늘의 가지런함으로 화하니, 한 해를 마칠 수 있다.","Z34_1":"사람의 정은 눈은 색을 보려 하고 귀는 소리를 들으려 하고 입은 맛을 살피며 뜻과 기운은 가득 채우려 한다.","Z34_2":"나는 병 없이 스스로 뜸을 뜬 격이었다. 호랑이 머리를 쓰다듬다가 호랑이 아가리에서 벗어나지 못할 뻔했다.","Z35_1":"천자의 칼은 위로는 뜬구름을 끊고 아래로는 땅의 줄기를 끊으니, 한 번 쓰면 천하가 복종한다.","Z35_2":"보통 사람의 칼은 수탉 싸움과 다를 바 없어 하루아침에 목숨이 끊기니, 나랏일에 쓸 데가 없다.","Z5_1":"뼈마디에는 틈이 있고 칼날은 두께가 없으니, 두께 없는 것으로 틈 있는 곳에 들어가면 칼날이 노니는 데 넉넉한 여유가 있다.","Z5_2":"내가 좋아하는 것은 도이고, 기술은 그 다음입니다. 칼을 처음 잡았을 때는 눈에 소가 보였으나, 삼 년이 지나자 소를 통째로 보지 않게 되었습니다.","Z6_1":"저것은 쓸모없는 나무다. 쓸 수 있는 곳이 없으므로 이처럼 오래 살 수 있었던 것이다.","Z6_2":"사람들은 모두 유용함의 쓸모는 알지만, 쓸모없음의 쓸모는 아는 이가 없다.","Z7_1":"빈 배가 와서 내 배에 부딪치면, 아무리 성 잘 내는 사람도 화를 내지 않는다.","Z7_2":"사람이 능히 자신을 비워 세상에 노닐면, 누가 능히 그를 해치겠는가.","Z8_1":"수레바퀴를 깎을 때 느리면 헐겁고 빠르면 끼지 않으니, 느리지도 빠르지도 않게 손에서 얻어 마음에 응하는 것은 입으로 말할 수 없습니다.","Z8_2":"대왕께서 읽고 계신 것은 옛사람의 찌꺼기일 뿐입니다.","Z15_1":"호자가 말했다. 내가 그에게 아직 나의 근원에서 나오지 않은 모습을 보여 주었더니, 그가 놀라 달아나 버렸다. 나는 그저 텅 비어 흐름에 맡겼을 뿐이다.","Z15_2":"지극한 사람이 마음을 쓰는 것은 거울과 같으니, 가는 것을 붙잡지 않고 오는 것을 앞질러 맞이하지 않는다. 비추기만 하고 담아 두지 않으니, 만물을 감당하면서도 상하지 않는다.","Z16_1":"기성자가 왕을 위해 싸움닭을 기르는데 열흘이 지나자 왕이 물었다. 닭이 싸울 만한가. 기성자가 대답했다. 아직입니다. 헛되이 교만하고 제 기만 믿고 있습니다.","Z16_2":"거의 되었습니다. 다른 닭이 울어도 이제는 미동도 하지 않습니다. 멀리서 보면 나무로 만든 닭 같으니 그 덕이 온전해졌습니다. 다른 닭들이 감히 맞서지 못하고 돌아가 버립니다.","Z19_1":"덧난 발가락과 갈라진 손가락은 본성에서 나온 것이지만, 덕에서는 남는 것이다.","Z19_2":"오리의 다리는 비록 짧아도 이어 주면 근심이요, 학의 다리는 비록 길어도 자르면 슬프다.","Z22_1":"세상은 다스리려 하지 말고 거기에 두어야 한다. 있게 둔다는 것은 천하가 그 본성을 넘치지 않을까 두려워함이다.","Z22_2":"네 안을 삼가고 네 밖을 닫으라. 앎이 많으면 오히려 해가 된다.","Z23_1":"기계가 있으면 반드시 기계 일이 있고, 기계 일이 있으면 반드시 기계 일을 하는 마음이 생긴다.","Z23_2":"형상도 없고 마음도 없는 상망이 현주를 얻었으니, 기이하구나.","Z25_1":"물의 성은 섞이지 않으면 맑고 움직이지 않으면 평평하나, 막혀 흐르지 않으면 또한 맑을 수 없다.","Z25_2":"순수하고 섞임 없으며, 담백하여 함이 없고 움직일 때 하늘을 따라 움직이니 이것이 신을 기르는 도이다.","Z26_1":"속된 학문으로 본성을 닦으려 하고 속된 생각으로 욕망을 이루려 하니, 이를 가리어 어두운 백성이라 한다.","Z26_2":"문채가 바탕을 없애고 넓은 앎이 마음을 빠뜨리니, 그 뒤에 백성이 비로소 미혹되고 어지러워졌다.","Z27_1":"옷을 풀어헤치고 다리를 뻗고 앉았으니, 이 사람이야말로 참된 화가이다.","Z27_2":"그런 사람은 눈으로 마주치는 것만으로 도가 거기에 있음을 알 수 있으니, 굳이 소리로 말할 필요가 없다.","Z30_1":"도끼를 바람처럼 휘둘러 소리로 듣고 깎아 내니, 흙은 다 없어지고 코는 상하지 않았으며 선 사람도 눈 하나 깜짝 않았다.","Z30_2":"선생이 죽은 뒤로 나는 짝이 없어 함께 말할 상대가 없다.","Z9_1":"장자의 아내가 죽었을 때 혜자가 조문갔더니, 장자가 다리를 뻗고 앉아 동이를 두드리며 노래하고 있었다.","Z9_2":"이는 사계절이 돌아가는 것과 같다. 사람이 큰 집에서 편히 잠들었는데 따라가며 우는 것은 운명을 알지 못하는 것이다.","Z10_1":"그 거북이는 죽어서 뼈를 남겨 귀하게 대접받기를 원했겠소, 아니면 살아서 진흙 속을 꼬리 끌며 지내기를 원했겠소?","Z10_2":"가시오. 나는 살아서 진흙 속을 꼬리 끌며 지내겠소.","Z11_1":"빠른 물고기가 유유히 헤엄쳐 나오니, 이것이 물고기의 즐거움이다.","Z11_2":"그대가 어찌 물고기의 즐거움을 아느냐고 물은 것은, 이미 내가 그것을 안다는 것을 전제로 한 것이다. 나는 이 다리 위에서 그 즐거움을 느꼈다.","Z12_1":"통발은 물고기를 잡기 위한 것이니, 물고기를 잡고 나면 통발을 잊는다.","Z12_2":"말은 뜻을 위한 것이니, 뜻을 얻고 나면 말을 잊는다. 내가 어디서 말을 잊은 사람을 얻어 함께 이야기하리오.","Z17_1":"안회가 공자에게 말했다. 저는 나아진 것이 있습니다. 인의를 잊었습니다. 공자가 말했다. 좋구나. 그러나 아직 충분하지는 않다.","Z17_2":"안회가 말했다. 팔다리와 몸을 떨쳐 버리고, 귀와 눈의 총명을 물리치고, 형체를 떠나 지혜를 버리고 큰 도와 하나가 되었습니다. 이것을 앉아서 잊는다고 합니다.","Z18_1":"누가 능히 없음을 머리로 삼고, 삶을 등뼈로 삼고, 죽음을 꼬리로 삼아, 죽음과 삶이 한 몸인 줄 알겠는가. 우리는 그런 이와 벗이 되리라. 네 사람은 서로 바라보며 웃고 마침내 벗이 되었다.","Z18_2":"큰 땅은 나에게 형체를 실어 주고, 삶으로 나를 수고롭게 하고, 늙음으로 나를 편하게 하고, 죽음으로 나를 쉬게 한다. 그러므로 내 삶을 잘한 것이 바로 내 죽음을 잘하는 것이다.","Z24_1":"짚으로 만든 인형은 진열되기 전에는 비단으로 덮어 귀히 여기지만, 쓰고 나면 지나가는 사람이 밟고 지나간다.","Z24_2":"그는 찡그림이 아름다운 줄은 알았으나, 찡그림이 어째서 아름다운지는 알지 못했다.","Z28_1":"도는 어디에나 있다. 개미에게 있고, 피와 조에게 있고, 기와와 벽돌에도 있고, 똥과 오줌에도 있다.","Z28_2":"사람이 천지 사이에 사는 것은 흰 망아지가 문틈을 지나가는 것과 같아 홀연할 뿐이다.","Z29_1":"수레를 삼킬 큰 물고기도 물을 잃으면 개미가 괴롭힌다. 새는 높은 곳을, 짐승은 깊은 곳을 싫어하지 않는다.","Z29_2":"어린아이는 종일 울어도 목이 쉬지 않으니, 이는 조화가 지극하기 때문이다.","Z33_1":"해가 뜨면 일하고 해가 지면 쉬어 천지 사이를 소요하니 마음이 스스로 얻는다. 내 천하로 무엇을 하겠는가.","Z33_2":"옷이 해지고 신이 뚫린 것은 가난이요, 도를 지녔으나 행하지 못하는 것이 궁함이다.","Z36_1":"참된 것은 정성의 지극함이니, 정성스럽지 않고 참되지 않으면 사람을 감동시키지 못한다.","Z36_2":"도는 만물이 말미암는 바다. 도가 있는 곳에서 성인은 그것을 존경한다.","Z37_1":"위에서는 까마귀와 솔개가 먹고 아래에서는 개미가 먹으니, 저쪽에서 빼앗아 이쪽에 주는 것이 어찌 그리 치우친가.","Z37_2":"사람들이 너를 보호하게 할 수는 있으나, 보호하지 않게 할 수는 없구나.","Z38_1":"천하에 방술을 다스리는 이는 많으나, 모두 자기가 가진 것으로 더할 수 없다고 여긴다.","Z38_2":"소리를 쫓아 소리를 지르고, 형체와 그림자가 다투어 달리는 격이로다. 슬프구나."};
  var EXTRA_SPRITE = {"Z19_1":[0.000,6.420],"Z19_2":[6.920,15.340],"Z20_1":[15.840,23.970],"Z20_2":[24.470,31.290],"Z21_1":[31.790,41.970],"Z21_2":[42.470,49.900],"Z22_1":[50.400,59.280],"Z22_2":[59.780,65.970],"Z23_1":[66.470,73.470],"Z23_2":[73.970,78.830],"Z24_1":[79.330,87.030],"Z24_2":[87.530,94.460],"Z25_1":[94.960,103.400],"Z25_2":[103.900,113.710],"Z26_1":[114.210,123.200],"Z26_2":[123.700,132.770],"Z27_1":[133.270,139.150],"Z27_2":[139.650,147.700],"Z28_1":[148.200,158.170],"Z28_2":[158.670,166.770],"Z29_1":[167.270,176.460],"Z29_2":[176.960,183.700],"Z30_1":[184.200,195.030],"Z30_2":[195.530,199.900],"Z31_1":[200.400,209.130],"Z31_2":[209.630,219.280],"Z32_1":[219.780,228.170],"Z32_2":[228.670,235.620],"Z33_1":[236.120,245.790],"Z33_2":[246.290,254.690],"Z34_1":[255.190,264.780],"Z34_2":[265.280,274.110],"Z35_1":[274.610,282.700],"Z35_2":[283.200,291.230],"Z36_1":[291.730,299.210],"Z36_2":[299.710,307.970],"Z37_1":[308.470,317.680],"Z37_2":[318.180,323.791],"Z38_1":[324.291,330.571],"Z38_2":[331.071,339.161]};

  var CAT_NAME = { P1: '틀을 깨다', P2: '힘을 빼다', P3: '삶을 껴안다', I: '핵심 개념' };
  var PART_ICON = { P1: '🟢', P2: '🔵', P3: '🟠' };
  var CHIP_BASE = { all: '전체', P1: '🟢 틀을 깨다', P2: '🔵 힘을 빼다', P3: '🟠 삶을 껴안다', I: '📜 핵심 개념' };
  var DEFAULT_NAME = '자유로운 나그네';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'zz.progress', read: 'zz.read', quiz: 'zz.quiz', quizWrong: 'zz.quizWrong',
    badges: 'zz.badges', certName: 'zz.certName', certDate: 'zz.certDate', sound: 'zz.sound'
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

  var ui = { tab: 'hub', part: 'P1', filter: 'all' };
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
    var src = '一일三삼上상不불且차世세並병中중主주之지乎호乘승九구也야井정人인以이休휴伯백來래偃언免면入입六륙其기冥명冰빙出출刀도刃인分분則즉勝승化화北북匠장厚후去거口구古고可가同동名명君군吾오周주呴구和화哀애哉재唯유喜희喻유在재地지均균坐좌塗도墮타夏하外외夢몽大대天천夫부好호如여妻처子자孰숙安안官관室실害해容용寇구寢침實실寧녕封봉將장尾미山산巨거己기已이帝제庖포弔조形형往왕待대後후得득從종御어徹철心심必필志지忘망怒노恢회惠혜惼편意의應응我아或혹所소手수技기拘구文문方방於어日일明명昔석是시時시曳예有유朝조木목未미栩우梁량樂락歌가正정此차死사氣기水수江강沫말河하況황泉천洴병海해涸학湖호澼벽濕습濟제濠호濡유濮복火화為위無무然연煎전爲위物물猴후猶유獨독生생用용留류異이皆개盆분相상矣의知지神신秋추窮궁筌전箕기篤독精정糟조絖광縣현者자而이耳이聖성聰총聲성職직聽청肢지胡호能능膏고臣신自자至지與여舟주船선若약莊장莫막萬만藏장藥약處처虛허虧휴蛙와蝶접蟲충術술見견解해觸촉言언語어論론謂위讀독財재貴귀踞거身신辯변逍소通통進진遊유道도遙요適적鏡경鑑감間간陸륙集집雖수離리靜정非비順순養양餘여骨골體체魄백魚어鯈수鯤곤鳥조鵬붕鶴학黜출鼓고齊제齋재龍룡龜귀七칠丈장乃내亡망似사傷상儵숙充충全전務무南남友우善선嘗상央앙存존它타宗종尻고師사常상德덕忽홀思사息식情정惡악才재故고曰왈望망沌돈混혼渻성渾혼焉언王왕竅규符부紀기脊척衛위視시試시變변迎영達달鑿착長장雞계食식首수駘태鬥두鳴명騈변拇무馬마蹄제胠거篋협宥유運운刻각繕선性성田전庚경桑상楚초徐서鬼귀陽양寓우讓양盜도跖척說설劍검漁어父부列렬禦어下하內내篇편雜잡丘구久구亂란事사二이五오亦역仁인今금介개伏복何하余여作작使사侈치侯후俗속保보倪예偏편備비儃단兒아八팔公공共공兵병具구冠관冬동函함初초前전剔척加가動동勞로匡광匱궤十십博박卮치危위厭염及급反반取취受수右우吞탄告고味미呼호命명哭곡問문喪상喫끽嗄사嗌익嗚오嗥호嚴엄囊낭四사因인固고國국垂수埴식堊악士사壽수多다失실奪탈女녀始시威위媒매學학宇우守수宙주定정寒한察찰尊존尸시屎시履리左좌巾건市시平평年년幾기庶서弊폐強강影영彼피復복恐공恬념患환悲비惑혹惜석愈유慎신憂우憊비成성戰전扃경抱포指지捧봉掜예探탐揖읍握악揭게搖요擊격擔담攝섭收수效효敖오敗패敢감敬경數수斂렴料료斤근斬참斲착斷단施시旁방旦단旬순易역星성春춘書서曼만月월服복朱주東동枝지案안桔길械기棺관槔고槨곽機기欲욕歲세歸귀每매毛모氏씨民민求구汝여決결治치法법流류浮부淡담淫음深심清청溺닉滅멸滑활漫만灸구烏오燒소爨찬爭쟁狗구狶희獲획獸수玄현玉옥珠주璣기璧벽瓦와甓벽由유畫화疣우疾질病병瘦수發발白백百백皮피盈영盛성盡진監감目목直직眇묘真진瞚순矉빈矩구短단石석碭탕礴박稊제稗패種종穿천突돌竊절立립竭갈端단競경笑소粹수純순終종絕절絺치緘함編편縢등繡수繩승續속罔망罟고美미羞수義의翹교翼익耕경聞문肝간肺폐胸흉脛경臝라致치舉거舍사舛천般반色색芻추苦고草초葛갈葬장蒙몽蓬봉蔽폐蕩탕藉자蘇소蘧거虎호蝸와螻루蟻의蠅승蠻만行행衍연衣의襲습西서規규親친角각詬구誅주誠성諸제譴견譽예豈기象상負부貧빈質질贅췌走주趨추足족踐천車차載재辰진送송逐축連련過과遠원遭조遷천邪사郢영郤극郭곽醜추里리重중鉤구鐍굴門문閉폐開개附부除제陳진雒낙雪설雲운霜상響향領령頭두頸경顰빈風풍飲음駁박駒구高고鬚수鬢빈鬱울魏위鳧부鳶연鼻비齎재齕흘';
    var o = {};
    for (var i = 0; i + 1 < src.length; i += 2) o[src.charAt(i)] = src.charAt(i + 1);
    return o;
  })();
  var HJR_CTX = {"龜手":"균","則陽":"칙"};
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

  /* ── audio (Z1~Z18: one clean MP3 per step quote · Z19~Z38: one audio sprite file, exact [startSec, endSec]) ── */
  var AUDIO = (function () {
    var el = null, sp = null, spTok = 0, spTimer = 0, cur = null;
    function ensureMain() {
      if (!el) { try { el = new Audio(); el.preload = 'auto'; } catch (e) { el = null; } }
      return el;
    }
    function getR(key) { return Object.prototype.hasOwnProperty.call(EXTRA_SPRITE, key) ? EXTRA_SPRITE[key] : null; }
    function ensureSprite() {
      ensureMain();
      if (!sp) {
        try {
          sp = new Audio();
          sp.preload = 'auto';
          sp.addEventListener('timeupdate', function () {
            if (!cur || cur.kind !== 'sprite' || !sp) return;
            var r = cur.r;
            if (!r) return;
            if (sp.ended || sp.currentTime >= r[1]) { stopSprite(); btnSync(); }
          });
          sp.addEventListener('ended', function () { if (cur && cur.kind === 'sprite') { stopSprite(); btnSync(); } });
          sp.addEventListener('error', function () { if (cur && cur.kind === 'sprite') { stopSprite(); btnSync(); } });
          sp.src = 'audio/extra_sprite.mp3';
        } catch (e) { sp = null; }
      }
      return sp;
    }
    function clearSpTimer() { if (spTimer) { clearTimeout(spTimer); spTimer = 0; } }
    function stopSprite() {
      spTok++;
      clearSpTimer();
      if (sp) { try { sp.pause(); } catch (e) {} }
      if (cur && cur.kind === 'sprite') cur = null;
    }
    function stop() {
      spTok++;
      clearSpTimer();
      if (sp) { try { sp.pause(); } catch (e) {} }
      if (el) { try { el.onended = null; el.onerror = null; el.pause(); el.currentTime = 0; } catch (e) {} }
      cur = null;
      btnSync();
    }
    function isOn(sid, step) {
      if (!cur || cur.sid !== sid || cur.step !== step) return false;
      if (cur.kind === 'sprite') return !!(sp && !sp.paused && !sp.ended);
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
    function playSprite(key, r, force) {
      if (!force && !S.sound) return false;
      var a = ensureSprite();
      if (!a) return false;
      stop();
      var parts = key.split('_');
      cur = { kind: 'sprite', sid: parts[0], step: parseInt(parts[1], 10) - 1, key: key, r: r };
      var tok = ++spTok;
      var start = r[0], end = r[1];
      function begin() {
        if (tok !== spTok) return;
        try { a.currentTime = start; } catch (e) {}
        var p;
        try { p = a.play(); } catch (e) { if (tok === spTok) { stopSprite(); btnSync(); } return; }
        if (p && typeof p.then === 'function') p['catch'](function () { if (tok === spTok) { stopSprite(); btnSync(); } });
        btnSync();
        clearSpTimer();
        spTimer = setTimeout(function () {
          if (tok !== spTok) return;
          stopSprite();
          btnSync();
        }, Math.max(300, Math.round((end - start) * 1000) + 220));
      }
      if (a.readyState >= 1) {
        begin();
      } else {
        try { a.src = 'audio/extra_sprite.mp3'; a.load(); } catch (e) {}
        var fired = false;
        var onMeta = function () { if (fired) return; fired = true; a.removeEventListener('loadedmetadata', onMeta); a.removeEventListener('canplay', onMeta); begin(); };
        a.addEventListener('loadedmetadata', onMeta);
        a.addEventListener('canplay', onMeta);
      }
      btnSync();
      return true;
    }
    function play(sid, step, force) {
      var key = sid + '_' + (step + 1);
      if (typeof AUDIO_TEXT[key] !== 'string') return false;
      if (!force && !S.sound) return false;
      var r = getR(key);
      if (r) return playSprite(key, r, force);
      var a = ensureMain();
      if (!a) return false;
      stop();
      cur = { kind: 'file', sid: sid, step: step };
      a.onended = function () { if (cur && cur.kind === 'file' && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      a.onerror = function () { if (cur && cur.kind === 'file' && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      try { a.src = 'audio/' + key + '.mp3'; } catch (e) { cur = null; btnSync(); return false; }
      try {
        var p = a.play();
        if (p && typeof p.then === 'function') p['catch'](function () { if (cur && cur.kind === 'file' && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } });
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

  /* ── Web Audio SFX (zero extra files · 잔잔한 싱잉볼·나무 차임·낮은 울림) ─────── */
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
  /* 내편 전 7편(소요유·제물론·양생주·인간세·덕충부·대종사·응제왕)을 각각 한 편 이상 완료했는가 */
  var INNER_7 = ['逍遙遊', '齊物論', '養生主', '人間世', '德充符', '大宗師', '應帝王'];
  function innerSevenDone() {
    var ids = doneIds();
    return INNER_7.every(function (h) {
      return CH.some(function (c) { return c.hanja === h && ids.indexOf(c.id) >= 0; });
    });
  }
  function eraDone(prefix) {
    var ids = doneIds();
    var list = CH.filter(function (c) { return String(c.era || '').indexOf(prefix) === 0; });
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
      b_all: ids.length >= CH.length,
      b_inner7: innerSevenDone(),
      b_oepyeon: eraDone('외편'), b_jappyeon: eraDone('잡편'),
      b_star5: p3 >= 5,
      b_star30: stars >= 30,
      b_perfect: stars >= MAXS,
      b_read1: readCount() >= 1, b_read12: readCount() >= 12, b_read24: readCount() >= CARD_N,
      b_quiz1: qs.solved >= 1, b_quiz12: qs.correct >= Math.ceil(QUIZ_N / 2), b_quiz24: qs.correct >= QUIZ_N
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
  function renderHub() {
    var ids = doneIds(), stars = totalStars(), allDone = ids.length >= CH.length;
    $('hubStats').innerHTML =
      '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' +
      '<div class="stat"><b>' + ids.length + '/' + CH.length + '</b><span>완료 우화</span></div>' +
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>우화 백과</span></div>' +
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
        '<span class="mthumb"><img src="img/' + s.id + '.jpg" alt="" width="480" height="270" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
        '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
        '<p class="hj-s">' + hjHtml(s.sub) + '</p>' +
        '<span class="meta">' + (s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') + starsHTML(st) +
        (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') +
        '<span class="who">' + esc(s.hero) + '</span>' +
        '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span></span></button>';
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

  function renderSci() {
    $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length;
    var chips = $('sciChips').querySelectorAll('button');
    for (var i = 0; i < chips.length; i++) {
      var f = chips[i].getAttribute('data-filter');
      var on = f === ui.filter;
      chips[i].textContent = (CHIP_BASE[f] || '') + ' ' + (f === 'all' ? CARDS.length : CARDS.filter(function (c) { return c.cat === f; }).length);
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var list = CARDS.filter(function (c) { return ui.filter === 'all' || c.cat === ui.filter; });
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
      queueToast('📚 관련 우화 카드를 열었어요');
    }
  }

  /* ── 《장자》 전 33편 목차 ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  var TOC_CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
  /* 편마다 꼽히는 이야기 꼭지(붕새·매미·송영자, 추수 일곱 문답, 천하 사상가들 등).
     항목이 2~4개면 바로 보이고, 5개 이상이면 눌러서 펼치는 details로 접어 둔다. */
  function tocItemsHtml(t) {
    var it = t.items || [];
    if (!it.length) return '';
    var lis = '', i;
    for (i = 0; i < it.length; i++) {
      lis += '<li class="tocIt"><span class="tocItN" aria-hidden="true">' + TOC_CIRCLED[i] + '</span><span class="tocItT">' + esc(it[i]) + '</span></li>';
    }
    var ol = '<ol class="tocItList">' + lis + '</ol>';
    if (it.length <= 4) return '<div class="tocItems">' + ol + '</div>';
    var rng = TOC_CIRCLED[0] + '~' + TOC_CIRCLED[it.length - 1];
    return '<details class="tocMore"><summary><span class="tocMoreT">주요 이야기 ' + it.length + '가지</span>' +
      '<span class="tocMoreC"><i class="tocMoreO">펼쳐 보기 (' + rng + ')</i><i class="tocMoreS">접기</i></span>' +
      '<span class="tocMoreAr" aria-hidden="true">▾</span></summary>' + ol + '</details>';
  }
  function renderToc() {
    var box = $('tocList'); if (!box) return;
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'N', name: '내편', hanja: '內篇', note: '' }, { key: 'W', name: '외편', hanja: '外篇', note: '' }, { key: 'J', name: '잡편', hanja: '雜篇', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = '';
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length) { dn++; storyN += ss.length; } });
      stats[sec.key] = { done: dn, n: list.length };
      doneCh += dn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + '(' + hjHtml(sec.hanja) + ') <small>— ' + list.length + '편</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.note ? '<p class="tocShNote">' + esc(sec.note) + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        h += '<li class="tocrow' + (ss.length ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span></h4></div>' +
          (ss.length ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          (t.mean ? '<p class="tocMean"><span class="tocMeanK">뜻:</span> <span class="tocMeanT">' + esc(t.mean) + '</span></p>' : '') +
          '<p class="tocDesc">' + esc(t.desc) + '</p>' +
          tocItemsHtml(t);
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + esc(sid + ' ' + sc.title) + ' 이야기 바로 열기"><b>' + esc(sid) + '</b> ' + esc(sc.title) + ' ▶</button>';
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
      sum.textContent = parts.join(' · ') + ' · 전체 ' + doneCh + '/' + TOC.length + ' 수록 — 총 ' + storyN + '개 이야기';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── 📖 전체 한눈에 보기 (전 33편 38이야기 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var SEC_ICON = { N: '📜', W: '🌿', J: '🧩' };
  function frSecIdx(key) {
    for (var i = 0; i < TOC_SECS.length; i++) { if (TOC_SECS[i].key === key) return i; }
    return key === 'W' ? 1 : (key === 'J' ? 2 : 0);
  }
  function frSecCls(key) { return 'cP' + (frSecIdx(key) + 1); }
  function frSecOf(key) {
    for (var i = 0; i < TOC_SECS.length; i++) { if (TOC_SECS[i].key === key) return TOC_SECS[i]; }
    return { key: key, name: key === 'W' ? '외편' : (key === 'J' ? '잡편' : '내편'), hanja: '', note: '' };
  }
  function frSecKeys() {
    var ks = [];
    for (var i = 0; i < TOC_SECS.length; i++) ks.push(TOC_SECS[i].key);
    return ks.length ? ks : ['N', 'W', 'J'];
  }
  function frTocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  function frFlowHtml() {
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 ' + TOC.length + '편 한눈에 흐름')) + '</b>' +
      (FULL.flowLead ? '<p class="frflow-lead">' + esc(FULL.flowLead) + '</p>' : '');
    TOC_SECS.forEach(function (sec) {
      var cls = frSecCls(sec.key);
      var list = TOC.filter(function (t) { return t.sec === sec.key; });
      if (!list.length) return;
      h += '<div class="frfp ' + cls + '">' +
        '<div class="frfp-h"><b>' + (SEC_ICON[sec.key] || '') + ' ' + esc(sec.name) + ' (' + hjHtml(sec.hanja || '') + ')</b>' +
        '<small>' + list.length + '편 · 제' + list[0].n + '편~제' + list[list.length - 1].n + '편</small></div>' +
        (sec.note ? '<p class="frfp-one">' + esc(sec.note) + '</p>' : '') +
        '<ol>';
      list.forEach(function (t) {
        var ids = frTocStories(t);
        h += '<li><span class="frfp-n">제' + t.n + '편</span>' +
          '<span class="frfp-t"><b>' + esc(t.ko) + '</b> — ' + esc(t.mean || '') + '</span>' +
          (ids.length ? '<span class="frfp-ids">' + ids.map(function (id) { return '<i>' + esc(id) + '</i>'; }).join('') + '</span>' : '') + '</li>';
      });
      h += '</ol></div>';
    });
    h += '</section>';
    return h;
  }
  function frStoryHtml(c) {
    var part = PARTS[c.part] || {};
    var h = '<section class="frstory" id="fr-st-' + esc(c.id) + '" data-frstory="' + esc(c.id) + '">' +
      '<div class="frstory-h"><span class="frstory-id">' + esc(c.id) + '</span><h4>' + esc(c.title) + '</h4>' +
      '<span class="frstory-p">' + PART_ICON[c.part] + ' ' + esc(part.name || '') + '</span></div>' +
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
        (c.lesson ? '<p class="frl-main">' + esc(c.lesson) + '</p>' : '') +
        (c.apply ? '<p class="frl-apply"><span>🌿 오늘의 실천</span>' + esc(c.apply) + '</p>' : '') + '</div>';
    }
    h += '<div class="frch-foot"><button class="frgo" type="button" data-opensc="' + esc(c.id) + '">이 편 자세히 열기 →</button></div></section>';
    return h;
  }
  function frTocHtml(t) {
    var sec = frSecOf(t.sec), cls = frSecCls(t.sec);
    var ids = frTocStories(t);
    var h = '<article class="frch frtoc ' + cls + '" id="fr-toc-' + t.n + '" data-frtoc="' + t.n + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(t.hanja.charAt(0), cls.slice(1)) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + (SEC_ICON[t.sec] || '') + ' ' + esc(sec.name) + '</span>' +
      '<span class="frbadge ch">제' + t.n + '편 · ' + esc(t.hanja || '') + '</span>' +
      (ids.length ? '<span class="frbadge id">' + esc(ids.join(' · ')) + '</span>' : '') + '</div>' +
      '<h3>' + esc(t.ko) + '</h3><p class="fren frhj">' + hjHtml(t.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + esc(t.desc || '') + '</p>' +
      (t.mean ? '<p class="frmean"><span>뜻</span> ' + esc(t.mean) + '</p>' : '');
    var its = t.items || [];
    if (its.length) {
      h += '<details class="frtopics"><summary>이 편의 주요 꼭지 ' + its.length + '가지</summary><ol class="tocItList">' +
        its.map(function (it, i) { return '<li class="tocIt"><span class="tocItN" aria-hidden="true">' + TOC_CIRCLED[i] + '</span><span class="tocItT">' + esc(it) + '</span></li>'; }).join('') +
        '</ol></details>';
    }
    ids.forEach(function (id) { h += frStoryHtml(CH_BY[id]); });
    h += '</article>';
    return h;
  }
  function renderFullRead() {
    var box = $('frBody'); if (!box) return;
    var h = '<section class="frhero" aria-labelledby="frTitle">' +
      '<span class="frkick">' + esc(FULL.kicker || ('📖 전체 한눈에 보기 · 전 ' + TOC.length + '편 ' + CH.length + '이야기')) + '</span>' +
      '<h2 id="frTitle">' + esc(FULL.title || '한눈에 읽기') + '</h2>' +
      (FULL.oneLine ? '<div class="frone"><b>한 줄 핵심</b><p>' + esc(FULL.oneLine) + '</p></div>' : '') +
      (FULL.about ? '<div class="frabout"><b>저자와 배경</b><p>' + esc(FULL.about) + '</p></div>' : '') +
      '</section>';
    h += frFlowHtml();
    TOC_SECS.forEach(function (sec) {
      var cls = frSecCls(sec.key);
      var list = TOC.filter(function (t) { return t.sec === sec.key; });
      if (!list.length) return;
      var storyN = 0;
      list.forEach(function (t) { storyN += frTocStories(t).length; });
      h += '<section class="frpart ' + cls + '" id="fr-p-' + esc(sec.key) + '" aria-labelledby="fr-p-h-' + esc(sec.key) + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + (SEC_ICON[sec.key] || '') + ' ' + esc(sec.name) + ' (' + hjHtml(sec.hanja || '') + ')</span>' +
        '<h2 id="fr-p-h-' + esc(sec.key) + '">' + esc(sec.name) + ' · 전 ' + list.length + '편</h2>' +
        '<p>' + esc(sec.note || '') + ' · 이야기 ' + storyN + '편</p></header>';
      list.forEach(function (t) { h += frTocHtml(t); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var keys = frSecKeys(), cur = keys[0];
    for (var k = 0; k < keys.length; k++) {
      var el = document.getElementById('fr-p-' + keys[k]);
      if (el && el.getBoundingClientRect().top <= top) cur = keys[k];
    }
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
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. ' + CH.length + '편과 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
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
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '장자 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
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
    var msg = ratio >= 0.9 ? '마음이 맑은 현자급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '편을 다시 둘러보고 도전해 봐요.';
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
      '<div class="sbanner"><img src="img/' + sc.id + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async"></div>' +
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
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 ' + CH.length + '편 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 마음이 자유로워졌어요');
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
      '<span class="rtag">' + PART_ICON[sc.part] + ' ' + part.name + (sc.tag ? ' · ' + esc(sc.tag) : '') + ' · 우화 완료</span>' +
      '<div class="rtitle"><div class="embwrap" style="flex:0 0 52px;width:52px;height:52px">' + emblem(sc.seal, sc.part) + '</div><h2>' + esc(sc.title) + '<small>' + hjHtml(sc.hanja) + ' · ' + hjHtml(sc.sub) + '</small></h2></div>' +
      '<div class="resstars pop" aria-label="별 ' + stars + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= stars ? 'on' : 'off') + '">★</span>';
    h += '</div>';
    var note;
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 장자의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 장자의 지혜를 그대로 골랐어요.');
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

    h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="0" aria-pressed="false" title="' + esc(AUDIO_TEXT[sc.id + '_1'] || '') + '">🔊 명대사 듣기</button>' + (AUDIO_TEXT[sc.id + '_1'] ? '<p class="audcap">“' + esc(AUDIO_TEXT[sc.id + '_1']) + '”</p>' : '') + '</div>';
    h += '<div class="rblock actual"><div class="rh">📜 장자의 실제 가르침</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">🪶 마음이 가벼워지는 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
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
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 장자의 가르침을 삶의 길로 삼았습니다.</p></div>';
    } else {
      h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">';
      misses.forEach(function (m) {
        h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + hjHtml(m.picked.t) + '</em><br>만점 선택: <em>' + hjHtml(m.best.t) + '</em><br>💡 ' + hjHtml(m.st.key) + '</li>';
      });
      h += '</ul></div>';
    }

    h += '<div class="ract">';
    h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 우화 카드 보기</button>';
    if (doneIds().length >= CH.length) h += '<button class="bigbtn acc" type="button" data-opencert="1">🏆 완주 수료증 보기</button>';
    h += '<button class="bigbtn ghost" type="button" data-replay="' + sc.id + '">↻ 이 우화 다시 도전</button>' +
      '<button class="bigbtn ghost" type="button" data-back="1">← 우화 목록으로</button></div></div>';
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
      ? CH.length + '편 모두 3★ 만점(' + MAXS + '★)으로 장자의 지혜를 마음에 새겼기에 이 수료증을 드립니다.'
      : CH.length + '편을 모두 완주하여 장자의 우화와 마음 비우는 지혜를 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>편</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 마음이 자유로운 나그네입니다!'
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
      if (!$('fullread').hidden) { closeFullRead(); return; }
      if (!$('certOv').hidden) { closeCert(); return; }
      if (!$('tocOv').hidden) { hideModal('tocOv'); return; }
      if (!$('helpOv').hidden) { hideModal('helpOv'); return; }
      if (!$('resetOv').hidden) { closeReset(); return; }
      if (play && !$('play').hidden) closePlay();
    });
  }

  function onDelegated(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-tab],[data-part],[data-open],[data-filter],[data-card-toggle],[data-opensc],[data-gocard],[data-replay],[data-back],[data-playnext],[data-choice],[data-ans],[data-qnext],[data-qagain],[data-qhome],[data-opencert],[data-sound-toggle],[data-audio-btn],[data-openfr],[data-frjump]') : null;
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
