(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function e(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=e(s);fetch(s.href,l)}})();const V=[{id:"neck",label:"거북목·일자목",shortLabel:"거북목",fullTitle:"거북목·일자목 스트레칭",subtitle:"앞으로 빠진 고개를 제자리로 되돌리고, 굳은 가슴·뒷목 긴장을 부드럽게 풀어 줍니다.",icon:"neck"},{id:"back",label:"허리·코어",shortLabel:"허리·코어",fullTitle:"허리 운동 & 코어 강화",subtitle:"척추를 받쳐 주는 속근육(코어)을 깨우고, 눌린 허리 디스크 공간을 편안하게 열어 줍니다.",icon:"back"},{id:"phone",label:"누워서 폰 자세",shortLabel:"폰 자세",fullTitle:"누워서 스마트폰 볼 때 최선 자세",subtitle:"누워서 보는 습관이 있다면 목과 허리 부담을 최소화하는 그나마 가장 안전한 방법(O/X)을 확인하세요.",icon:"phone"},{id:"bike",label:"실내자전거·태블릿",shortLabel:"자전거",fullTitle:"실내자전거 + 2층 침대 태블릿 자세",subtitle:"고개를 뒤로 젖히지 않고 오래 탈 수 있는 태블릿 높이, 상체 정렬, 안장 높이 기준(O/X)입니다.",icon:"bike"}],oe=[{id:"chin-tuck",number:"01",title:"턱 당기기 (Chin Tuck)",english:"Cervical Retraction",targetTag:"깊은 목 굴곡근 강화 · 후두하근 이완",difficulty:"기초",defaultHold:10,defaultSets:5,defaultRest:5,breath:"들이마시고, 내쉬면서 턱을 뒤로 수평 이동",animationKey:"chin-tuck",keyPoints:[{type:"engage",label:"힘 주기",text:"턱을 살짝 당겨 이중턱을 만들듯 목 앞쪽 깊은 근육에 가볍게 힘을 줍니다."},{type:"relax",label:"이완하기",text:"어깨는 아래로 툭 떨어뜨리고, 뻣뻣한 뒷목 윗부분이 길어지는 느낌을 받으세요."},{type:"align",label:"정렬 기준",text:"귀·어깨·골반이 일직선에 가까워지도록 머리를 위가 아닌 수평 뒤로 밀어 줍니다."}],caution:"고개를 아래로 숙여 턱을 가슴에 붙이지 마세요. 경추 C커브가 오히려 무너집니다. 시선은 정면 수평을 유지합니다."},{id:"w-squeeze",number:"02",title:"W자 가슴 펴기 & 견갑골 모으기",english:"Scapular Retraction (W-Pose)",targetTag:"중·하부 승모근 강화 · 앞가슴 이완",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:8,breath:"내쉬면서 팔꿈치를 등 뒤 아래로 조이기",animationKey:"w-squeeze",keyPoints:[{type:"engage",label:"힘 주기",text:"양쪽 날개뼈(견갑골)를 등 가운데 아래쪽으로 부드럽게 모아 줍니다."},{type:"relax",label:"이완하기",text:"말린 어깨 앞쪽과 쇄골 아래 가슴 근육을 시원하게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"팔이 영문자 W 모양이 되도록 유지하고, 손등이 뒤쪽을 향하게 돌립니다."}],caution:"어깨를 귀 쪽으로 으쓱 올리거나 허리를 과하게 앞으로 꺾어 배를 내밀지 마세요. 갈비뼈는 살짝 닫아 둡니다."},{id:"doorway-chest",number:"03",title:"문틀/벽 가슴 근육 스트레칭",english:"Doorway Pectoral Stretch",targetTag:"대흉근·소흉근 이완 · 굽은 등 교정",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:8,breath:"깊게 호흡하며 가슴 앞쪽을 천천히 열기",animationKey:"doorway-chest",keyPoints:[{type:"relax",label:"이완하기",text:"팔꿈치를 어깨보다 살짝 낮게 벽·문틀에 대고, 몸통만 앞쪽으로 천천히 이동합니다."},{type:"engage",label:"힘 주기",text:"배에 살짝 힘을 주어 허리가 꺾이지 않게 상체 기둥을 단단히 잡습니다."},{type:"align",label:"정렬 기준",text:"한쪽씩 20초, 또는 양쪽 동시에 가슴 앞쪽이 기분 좋게 당길 정도만 늘려 줍니다."}],caution:"어깨 앞쪽에 찌르는 통증이 있거나 저림이 오면 즉시 멈추세요. 팔을 지나치게 높게 올리거나 허리만 젖히지 마세요."},{id:"neck-side",number:"04",title:"목 옆면 & 상부 승모근 늘리기",english:"Upper Trapezius Stretch",targetTag:"목 옆면·상부 승모근 이완",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:6,breath:"천천히 길게 내쉬며 반대쪽 어깨 내리기",animationKey:"neck-side",keyPoints:[{type:"relax",label:"이완하기",text:"반대쪽 어깨가 올라오지 않도록 의자 밑이나 바닥 쪽으로 편안하게 내려 둡니다."},{type:"relax",label:"부드럽게",text:"귀가 어깨에 살짝 가까워진다는 느낌으로 고개 무게만큼만 자연스럽게 기울입니다."},{type:"align",label:"정렬 기준",text:"시선은 정면을 바라보고, 좌우 번갈아 20초씩 호흡하며 긴장을 풀어 줍니다."}],caution:"손으로 머리를 억지로 꾹 누르거나 반동을 주지 마세요. 손은 올려놓기만 하거나 아예 내려놓고 수행하는 것이 안전합니다."},{id:"towel-thoracic",number:"05",title:"누워서 수건 말아 목 뒤에 대고 흉추 펴기",english:"Towel Roll Thoracic Extension",targetTag:"경추 C커브 회복 · 흉추(등) 신전",difficulty:"휴식형",defaultHold:30,defaultSets:3,defaultRest:10,breath:"복식 호흡으로 가슴과 갈비뼈가 넓어지게 숨쉬기",animationKey:"towel-thoracic",keyPoints:[{type:"align",label:"정렬 기준",text:"수건을 둥글게 말아 목 뒤(경추)의 오목한 C커브 위치에 부드럽게 받칩니다."},{type:"relax",label:"이완하기",text:"양팔은 손바닥이 하늘을 보도록 편안히 벌려 등 윗부분(흉추)과 가슴을 펴 줍니다."},{type:"engage",label:"힘 주기",text:"무릎을 세워 허리가 바닥에서 과하게 들뜨지 않도록 아랫배를 가볍게 유지합니다."}],caution:"수건을 너무 두껍고 딱딱하게 말아 목을 꺾지 마세요. 어지럼증이나 팔 저림이 생기면 바로 수건 높이를 낮추거나 중단하세요."}],ae=[{id:"mckenzie",number:"01",title:"맥켄지 허리 신전 (팔꿈치 지지)",english:"McKenzie Extension on Elbows",targetTag:"요추 전만 회복 · 디스크 후방 압박 완화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"숨을 편하게 내쉬며 허리 근육 힘을 완전히 풀기",animationKey:"mckenzie",keyPoints:[{type:"align",label:"정렬 기준",text:"엎드린 상태에서 어깨 바로 아래 팔꿈치를 대고 상체만 부드럽게 들어 올립니다."},{type:"relax",label:"이완하기",text:"엉덩이와 허리 뒷부분에 힘을 빼고 골반이 매트에 묵직하게 닿아 있게 합니다."},{type:"engage",label:"힘 주기",text:"팔로 바닥을 가볍게 밀어 어깨가 귀 쪽으로 파묻히지 않게 목을 길게 유지합니다."}],caution:"허리가 찌릿하거나 엉덩이·다리로 저림이 내려가면 즉시 낮추고 중단하세요. 고개만 뒤로 젖히거나 무리하게 팔을 끝까지 펴지 마세요."},{id:"dead-bug",number:"02",title:"데드버그 (Dead Bug)",english:"Core Anti-Extension Drill",targetTag:"복횡근·코어 강화 · 허리 안정화",difficulty:"중급",defaultHold:20,defaultSets:3,defaultRest:12,breath:"팔다리를 뻗을 때 입으로 후- 길게 내쉬기",animationKey:"dead-bug",keyPoints:[{type:"engage",label:"힘 주기",text:"배꼽을 등 쪽으로 가볍게 당겨 허리 뒤 공간이 바닥에 딱 붙도록 유지합니다."},{type:"align",label:"정렬 기준",text:"반대쪽 팔과 다리를 천천히 동시에 뻗고, 허리가 들뜨지 않는 범위까지만 내려갑니다."},{type:"relax",label:"이완하기",text:"목과 어깨에는 힘을 빼고, 뒤통수가 바닥에 편안하게 놓이도록 턱을 살짝 당깁니다."}],caution:"다리를 내릴 때 허리가 바닥에서 아치형으로 들뜨면 절대 안 됩니다. 들뜨기 시작하면 다리를 더 높게 뻗으세요."},{id:"bird-dog",number:"03",title:"버드독 (Bird-Dog)",english:"Quadruped Spinal Stability",targetTag:"척추기립근·둔근·코어 협응 강화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"내쉬며 팔·다리를 앞뒤로 길게 뻗어 균형 잡기",animationKey:"bird-dog",keyPoints:[{type:"engage",label:"힘 주기",text:"배와 엉덩이에 고르게 힘을 주어 몸통이 좌우로 흔들리지 않게 단단히 고정합니다."},{type:"align",label:"정렬 기준",text:"머리부터 꼬리뼈까지 직선을 유지하며, 손끝과 발끝을 위가 아닌 앞뒤로 멀리 뻗습니다."},{type:"relax",label:"이완하기",text:"시선은 손 사이 매트를 바라보며 목 뒤가 꺾이지 않게 편안히 둡니다."}],caution:"다리를 높이 차올리려고 허리를 아래로 푹 꺾지 마세요. 골반이 옆으로 열리지 않게 두 엉덩이 높이를 나란히 맞춥니다."},{id:"cat-cow",number:"04",title:"고양이-소 자세 (Cat-Cow)",english:"Spinal Flexion & Extension Flow",targetTag:"척추 분절 가동성 · 등·허리 긴장 완화",difficulty:"기초",defaultHold:30,defaultSets:3,defaultRest:8,breath:"들이마시며 소 자세(가슴 열기) · 내쉬며 고양이 자세(등 말기)",animationKey:"cat-cow",keyPoints:[{type:"relax",label:"이완하기",text:"숨을 내쉴 때 손으로 바닥을 밀며 등 전체를 둥근 아치 모양으로 천천히 끌어올립니다."},{type:"engage",label:"힘 주기",text:"들이마실 때는 배꼽을 가볍게 내리면서 가슴을 앞으로 부드럽게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"어깨 아래 손목, 골반 아래 무릎이 오도록 네 발 기기 자세에서 부드럽게 반복합니다."}],caution:"허리 한 부분만 툭 꺾지 말고 등(흉추)과 골반을 함께 움직이세요. 허리 디스크 급성 통증이 있다면 굽히는 폭을 줄입니다."},{id:"rest-9090",number:"05",title:"90/90 허리 감압 휴식 자세",english:"90/90 Psoas Relief Position",targetTag:"요추 압박 해소 · 장요근 이완",difficulty:"휴식형",defaultHold:60,defaultSets:2,defaultRest:15,breath:"느리고 깊은 복식 호흡으로 허리 긴장을 바닥에 녹이기",animationKey:"rest-9090",keyPoints:[{type:"align",label:"정렬 기준",text:"의자·소파·쿠션 위에 종아리를 올려 엉덩이와 무릎 각도가 모두 90도가 되게 합니다."},{type:"relax",label:"이완하기",text:"허리 전체가 바닥에 빈틈없이 닿으며 체중과 중력의 부담이 자연스럽게 빠져나갑니다."},{type:"relax",label:"호흡 팁",text:"양손을 배 위에 얹고 숨이 배까지 깊게 들어왔다 나가는 것을 느끼며 쉬세요."}],caution:"다리 저림이 심해지면 의자 높이를 조절하거나 무릎 아래 쿠션을 더 받치세요. 일어날 때는 바로 꺾지 말고 옆으로 돌아서 일어납니다."}],J={badCases:[{id:"phone-bad-high-pillow",badge:"❌ 최악의 자세 1",title:"높은 베개에 목만 꺾고 아래 내려다보기",animationKey:"phone-bad-high",warnings:["목뼈가 심하게 앞으로 꺾여(과굴곡) 디스크 압력이 평소의 3~4배까지 증가합니다.","턱을 가슴 쪽으로 짓누르면 거북목·일자목이 빠르게 악화됩니다.","어깨와 팔꿈치가 허공에 떠서 손목과 상부 승모근이 쉽게 뭉칩니다."]},{id:"phone-bad-side",badge:"❌ 최악의 자세 2",title:"옆으로 누워 고개 꺾고 한쪽 어깨 눌리기",animationKey:"phone-bad-side",warnings:["아래쪽 어깨가 체중에 짓눌려 회전근개 통증과 팔 저림이 생깁니다.","목과 척추가 옆으로 휘어진(비대칭 측굴) 상태로 오래 굳어집니다.","양눈과 화면 거리가 달라 눈의 피로와 시력 불균형까지 유발합니다."]}],bestCase:{id:"phone-best",badge:"⭕ 그나마 최선의 자세",title:"목·팔꿈치·무릎 3점 지지 + 시선 수직 위 보기",animationKey:"phone-good",checklist:[{title:"낮은 베개로 목 C커브만 받치기",desc:"뒤통수보다 목 뒤 오목한 공간이 자연스럽게 채워지도록 낮은 베개나 말은 수건을 댑니다."},{title:"양 팔꿈치 밑 쿠션 받치기 + 수직 위",desc:"팔꿈치를 쿠션·베개로 받쳐 손목 꺾임 없이 스마트폰을 눈높이 바로 위 수직 위치에 듭니다."},{title:"무릎 아래 베개 1개 끼우기",desc:"무릎이 살짝 굽혀지면서 허리(요추)가 바닥에서 들뜨지 않고 편안하게 밀착됩니다."}],tip:"누워서 보는 자세는 아무리 잘 맞춰도 오래 하면 부담이 쌓입니다. 아래 20분 휴식 알람으로 꼭 중간에 목과 눈을 쉬어 주세요!"}},M={badCase:{id:"bike-bad",badge:"❌ 나쁜 자세",title:"2층 침대 높은 태블릿 + 고개 젖힘 & 굽은 등",animationKey:"bike-bad",warnings:["시선이 위를 향하면서 뒷목이 찌그러지는 경추 과신전 상태가 지속됩니다.","등이 구부정하게 말리고 골반이 뒤로 누워 허리 디스크 압박이 커집니다.","어깨가 올라가고 팔에 체중이 쏠려 목·어깨·손목이 동시에 뻐근해집니다."]},goodCase:{id:"bike-good",badge:"⭕ 바른 자세",title:"눈높이보다 10~15° 아래 태블릿 + 허리 중립",animationKey:"bike-good",checklist:[{title:"태블릿 위치: 눈높이보다 10~15° 아래",desc:"2층 침대 난간보다 내려오는 집게 거치대/암이나 별도 스탠드를 사용해 시선을 살짝 아래로 둡니다."},{title:"골반 세워 허리 중립 유지",desc:"엉덩이 뼈(좌골)가 안장에 고르게 닿도록 골반을 세우고, 등이 말리지 않게 척추를 곧게 펴세요."},{title:"어깨 힘 빼기 + 팔꿈치 살짝 굽힘",desc:"핸들을 꽉 쥐지 말고 가볍게 얹어 어깨와 목이 편안하게 내려가게 합니다."}]},consoleBadCase:{id:"bike-console-bad",badge:"⚠️ 계기판 거치 · 나쁜 자세 (X)",title:"낮은 계기판 보려고 고개 푹 숙임 + 말린 어깨·굽은 등",animationKey:"bike-console-bad",warnings:["낮은 계기판을 따라 고개를 푹 숙이면 뒷목·승모근에 머리 무게의 수 배에 달하는 하중이 쏠립니다.","어깨가 앞으로 말리고 등이 구부정하게 굽어 허리 디스크 압박이 커집니다.","핸들에 상체 체중을 실어 기대면 손목과 어깨 관절까지 쉽게 뻐근해집니다."]},consoleGoodCase:{id:"bike-console-good",badge:"⭕ 계기판 거치 · 그나마 잘 타는 요령 (O)",title:"상체 꼿꼿이 + 턱 살짝 당기고 눈동자(시선)만 아래로",animationKey:"bike-console-good",checklist:[{title:"안장·상체 꼿꼿이 세우기",desc:"골반을 세워 허리·등을 곧게 펴고 어깨가 앞으로 말리지 않게 가슴을 열어 줍니다."},{title:"고개 꺾지 말고 시선(눈동자)만 아래로",desc:"고개를 숙이는 대신 턱만 살짝 당긴 채 눈동자만 아래 화면으로 내리고, 틈틈이 정면 먼 곳을 봐 줍니다."},{title:"거치 각도 최대한 세우기 & 핸들 체중 금지",desc:"태블릿 각도를 최대한 세워 시선 낙차를 줄이고, 핸들에는 체중을 싣지 말고 손만 가볍게 얹습니다."}]},saddleCheck:{id:"bike-saddle",badge:"📏 안장 높이 체크",title:"페달 최하단(6시)에서 무릎이 15~20° 살짝 구부러짐",animationKey:"bike-saddle",guides:[{status:"good",label:"적정 높이 (15~20°)",desc:"발뒤꿈치나 앞꿈치를 페달에 얹어 최하단에 왔을 때 무릎이 완전히 펴지지 않고 살짝 구부러집니다."},{status:"warn",label:"너무 낮음 (35° 이상)",desc:"무릎 앞쪽(슬개골) 압박이 커져 관절 통증이 생기고 페달 효율이 떨어집니다."},{status:"warn",label:"너무 높음 (0~5°)",desc:"페달을 밟을 때마다 골반이 좌우로 들썩이며 허리 통증을 유발합니다."}]}},x=(t,a,e)=>t+(a-t)*e;function se(t,a=5.2){const e=(t%a+a)%a/a;return{s:.5-.5*Math.cos(e*Math.PI*2),u:e}}function o(t){return Number(t).toFixed(1)}const c={skin:"#F5C6A5",skinBack:"#E3AF8C",hair:"#2B3344",top:"#14B8A6",topSleeve:"#2DD4BF",pants:"#334155",shoe:"#F8FAFC",shoeAccent:"#14B8A6"};function F(t="g"){return`
    <defs>
      <linearGradient id="${t}-mat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.72" />
        <stop offset="100%" stop-color="#0D9488" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id="${t}-pillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96" />
        <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.92" />
      </linearGradient>
      <linearGradient id="${t}-pillow-mint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CCFBF1" />
        <stop offset="100%" stop-color="#5EEAD4" />
      </linearGradient>
      <linearGradient id="${t}-bed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2E8F0" />
        <stop offset="100%" stop-color="#94A3B8" />
      </linearGradient>
      <linearGradient id="${t}-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6B28D" />
        <stop offset="100%" stop-color="#9E7652" />
      </linearGradient>
      <linearGradient id="${t}-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8" />
        <stop offset="100%" stop-color="#818CF8" />
      </linearGradient>
      <radialGradient id="${t}-glow-engage" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${t}-glow-relax" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#38BDF8" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${t}-glow-good" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.62" />
        <stop offset="65%" stop-color="#14B8A6" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#14B8A6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${t}-glow-danger" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.7" />
        <stop offset="65%" stop-color="#EF4444" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0" />
      </radialGradient>
      <filter id="${t}-shadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.13" />
      </filter>
    </defs>
  `}function ge(t,a,e,n,s,l){const i=e-t,r=n-a,d=Math.hypot(i,r)||1,u=-r/d,p=i/d,g=t+u*s,h=a+p*s,f=e+u*l,b=n+p*l,y=e-u*l,E=n-p*l,C=t-u*s,O=a-p*s;return[`M ${o(g)} ${o(h)}`,`L ${o(f)} ${o(b)}`,`A ${o(l)} ${o(l)} 0 0 1 ${o(y)} ${o(E)}`,`L ${o(C)} ${o(O)}`,`A ${o(s)} ${o(s)} 0 0 1 ${o(g)} ${o(h)}`,"Z"].join(" ")}function B(t,a,e,n,s,l,i=c.skin){return`<path d="${ge(t,a,e,n,s,l)}" fill="${i}" stroke="none" />`}function S(t,a,e,n,s,l,i,r,d,u=c.skin){return`<g fill="${u}" stroke="none">
    <path d="${ge(t,a,e,n,i,r)}" />
    <path d="${ge(e,n,s,l,r,d)}" />
    <circle cx="${o(e)}" cy="${o(n)}" r="${o(r)}" />
  </g>`}function I(t,a,e,n,s=11,l=8.8,i=c.skin){const r=e-t,d=n-a,u=Math.hypot(r,d)||1,p=r/u,g=d/u,h=-g,f=p,b=t-p*5,y=a-g*5,E=e+p*6,C=n+g*6,O=b+h*s,Z=y+f*s,re=E+h*l,de=C+f*l,ce=E-h*l,ue=C-f*l,pe=b-h*s,$e=y-f*s,_=(b+E)*.5,W=(y+C)*.5,G=(s+l)*.46;return`<path d="${[`M ${o(O)} ${o(Z)}`,`Q ${o(_+h*G)} ${o(W+f*G)} ${o(re)} ${o(de)}`,`L ${o(ce)} ${o(ue)}`,`Q ${o(_-h*G)} ${o(W-f*G)} ${o(pe)} ${o($e)}`,"Z"].join(" ")}" fill="${i}" stroke="none" />`}function R(t,a,e,n,s=15,l=16,i=c.top,r=1){const d=e-t,u=n-a,p=Math.hypot(d,u)||1,g=d/p,h=u/p,f=-h*r,b=g*r,y=x(t,e,.46),E=x(a,n,.46),C=Math.min(s,l)*.88,O=t+f*s,Z=a+b*s,re=y+f*C,de=E+b*C,ce=e+f*(l*1.04),ue=n+b*(l*1.04),pe=e-f*(l*.96),$e=n-b*(l*.96),_=y-f*(C*.96),W=E-b*(C*.96),G=t-f*s,ve=a-b*s,Xe=e+g*7,Ke=n+h*7,Oe=t-g*6,Ge=a-h*6;return`<path d="${[`M ${o(O)} ${o(Z)}`,`Q ${o(re)} ${o(de)} ${o(ce)} ${o(ue)}`,`Q ${o(Xe)} ${o(Ke)} ${o(pe)} ${o($e)}`,`Q ${o(_)} ${o(W)} ${o(G)} ${o(ve)}`,`Q ${o(Oe)} ${o(Ge)} ${o(O)} ${o(Z)}`,"Z"].join(" ")}" fill="${i}" stroke="none" />`}function P(t,a,e=0,n=1){return`
    <g transform="translate(${o(t)}, ${o(a)}) rotate(${o(e)}) scale(${n}, 1)">
      <path d="M -8 -4 C -8 -8, 4 -9, 13 -3 C 17 0, 18 5, 15 7 L -7 7 C -10 7, -10 1, -8 -4 Z" fill="${c.shoe}" stroke="#334155" stroke-width="1.2" />
      <path d="M -8 4 L 16 4 C 16 6.2, 14 7.2, 11 7.2 L -7 7.2 Z" fill="${c.shoeAccent}" />
    </g>
  `}function X(t,a,e=5.6,n=c.skin){return`<circle cx="${o(t)}" cy="${o(a)}" r="${o(e)}" fill="${n}" stroke="none" />`}function L(t,a,e,n,s="relax",l=.85,i=0,r="g"){const d=i?` transform="rotate(${o(i)} ${o(t)} ${o(a)})"`:"";return`<ellipse cx="${o(t)}" cy="${o(a)}" rx="${o(e)}" ry="${o(n)}" fill="url(#${r}-glow-${s})" opacity="${o(l)}"${d} />`}function K(t,a,e=21,n=0,s=1,l={}){const{showGaze:i=!1,gazeLen:r=84,gazeAngleDeg:d=0,gazeColor:u="var(--accent)",hairBun:p=!0}=l,g=e*.62,h=-e*.06+(d>15?1.8:d<-15?-1.5:0),f=d*Math.PI/180,b=g+Math.cos(f)*r,y=h+Math.sin(f)*r,E=i?`<line x1="${o(g)}" y1="${o(h)}" x2="${o(b)}" y2="${o(y)}" stroke="${u}" stroke-width="2" stroke-dasharray="5 4" opacity="0.9" />`:"",C=p?`<circle cx="${o(-e*.96)}" cy="${o(-e*.14)}" r="${o(e*.4)}" fill="${c.hair}" />`:"";return`
    <g transform="translate(${o(t)}, ${o(a)}) rotate(${o(n)}) scale(${s}, 1)">
      ${C}
      <!-- 얼굴 윤곽 (외곽선 없이 부드러운 턱선) -->
      <path d="M ${o(-e*.72)} ${o(e*.54)}
               C ${o(-e*1.02)} ${o(e*.05)}, ${o(-e*.92)} ${o(-e*.95)}, ${o(0)} ${o(-e*.98)}
               C ${o(e*.68)} ${o(-e*.98)}, ${o(e*.96)} ${o(-e*.48)}, ${o(e*.93)} ${o(-e*.05)}
               L ${o(e*1.07)} ${o(e*.14)}
               Q ${o(e*.94)} ${o(e*.28)} ${o(e*.87)} ${o(e*.34)}
               C ${o(e*.84)} ${o(e*.72)}, ${o(e*.54)} ${o(e*.94)}, ${o(e*.12)} ${o(e*.92)}
               C ${o(-e*.28)} ${o(e*.92)}, ${o(-e*.56)} ${o(e*.76)}, ${o(-e*.72)} ${o(e*.54)} Z"
            fill="${c.skin}" stroke="none" />
      <!-- 은은한 턱 음영 -->
      <path d="M ${o(e*.12)} ${o(e*.88)} Q ${o(e*.52)} ${o(e*.88)} ${o(e*.74)} ${o(e*.66)}"
            fill="none" stroke="rgba(160,100,70,0.22)" stroke-width="1.5" stroke-linecap="round" />
      <!-- 머리카락 -->
      <path d="M ${o(-e*.82)} ${o(e*.36)}
               C ${o(-e*1.08)} ${o(-e*.2)}, ${o(-e*.92)} ${o(-e*1.06)}, ${o(e*.06)} ${o(-e*1.05)}
               C ${o(e*.68)} ${o(-e*1.04)}, ${o(e*.98)} ${o(-e*.68)}, ${o(e*.86)} ${o(-e*.36)}
               C ${o(e*.54)} ${o(-e*.48)}, ${o(e*.12)} ${o(-e*.45)}, ${o(-e*.16)} ${o(-e*.2)}
               C ${o(-e*.32)} ${o(-e*.04)}, ${o(-e*.36)} ${o(e*.24)}, ${o(-e*.52)} ${o(e*.42)}
               Z"
            fill="${c.hair}" />
      <!-- 헤어 하이라이트 -->
      <path d="M ${o(-e*.42)} ${o(-e*.72)} Q ${o(e*.06)} ${o(-e*.86)} ${o(e*.46)} ${o(-e*.68)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
      <!-- 눈썹·눈·볼·미소 -->
      <path d="M ${o(e*.44)} ${o(-e*.26)} Q ${o(e*.62)} ${o(-e*.34)} ${o(e*.76)} ${o(-e*.25)}" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="${o(g)}" cy="${o(h)}" r="2.2" fill="#1E293B" />
      <ellipse cx="${o(e*.46)}" cy="${o(e*.22)}" rx="4" ry="2.4" fill="#F43F5E" opacity="0.22" />
      <path d="M ${o(e*.56)} ${o(e*.44)} Q ${o(e*.72)} ${o(e*.52)} ${o(e*.82)} ${o(e*.42)}" fill="none" stroke="#9A6B52" stroke-width="1.5" stroke-linecap="round" />
      <!-- 귀 -->
      <circle cx="${o(-e*.18)}" cy="${o(e*.12)}" r="3.8" fill="${c.skinBack}" />
      ${E}
    </g>
  `}function Q(t,a,e,n,s=!1,l="g"){const i=s?`url(#${l}-pillow-mint)`:`url(#${l}-pillow)`,r=s?"var(--accent)":"#94A3B8";return`
    <g filter="url(#${l}-shadow)">
      <rect x="${o(t)}" y="${o(a)}" width="${o(e)}" height="${o(n)}" rx="${o(Math.min(n*.48,16))}" fill="${i}" stroke="${r}" stroke-width="1.6" />
      <path d="M ${o(t+e*.2)} ${o(a+n*.35)} Q ${o(t+e*.5)} ${o(a+n*.2)} ${o(t+e*.8)} ${o(a+n*.35)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
    </g>
  `}function D(t,a="var(--good)",e=3.2,n="5 4"){return`
    <path d="${t}" fill="none" stroke="${a}" stroke-width="${e+3}" stroke-linecap="round" opacity="0.16" />
    <path d="${t}" fill="none" stroke="${a}" stroke-width="${e}" stroke-linecap="round" stroke-dasharray="${n}" opacity="0.92" />
  `}function k(t,a,e,n="var(--text)",s="var(--bg-elevated)",l="var(--border)",i="g"){const r=Math.max(58,e.length*10.6+22);return`
    <g transform="translate(${o(t)}, ${o(a)})" filter="url(#${i}-shadow)">
      <rect x="${o(-r/2)}" y="-12" width="${o(r)}" height="24" rx="12" fill="${s}" stroke="${l}" stroke-width="1.4" />
      <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="${n}" font-family="inherit">${e}</text>
    </g>
  `}function H(t,a,e=16,n="주의",s="g"){return`
    <g class="svg-pulse">
      <circle cx="${o(t)}" cy="${o(a)}" r="${o(e)}" fill="url(#${s}-glow-danger)" />
      <circle cx="${o(t)}" cy="${o(a)}" r="${o(e*.58)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${n?k(t,a-e-13,n,"var(--danger)","var(--bg-elevated)","var(--danger)",s):""}
  `}function ye(t=234,a="g"){return`
    <g filter="url(#${a}-shadow)">
      <rect x="24" y="${t}" width="432" height="30" rx="12" fill="url(#${a}-bed)" stroke="#94A3B8" stroke-width="1.5" />
      <rect x="32" y="${t+4}" width="416" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="36" y="${t+28}" width="12" height="10" rx="3" fill="#64748B" />
      <rect x="432" y="${t+28}" width="12" height="10" rx="3" fill="#64748B" />
    </g>
  `}function xe(t,a,e,n,s="g"){return`
    <g transform="translate(${o(t)}, ${o(a)}) rotate(${o(e)})" filter="url(#${s}-shadow)">
      <rect x="-7" y="-17" width="14" height="34" rx="4" fill="#0F172A" stroke="${n}" stroke-width="1.8" />
      <rect x="-4.5" y="-13.5" width="9" height="25" rx="1.5" fill="url(#${s}-screen)" opacity="0.9" />
    </g>
  `}function ze(t){const{s:e}=se(t,4.5),n=234,s=296,l=176,i=n-26,r=144,d=n-48;return{svg:`
    ${F("pbs")}
    ${ye(n,"pbs")}

    <!-- 불안정 베개 -->
    ${Q(88,n-28,72,28,!1,"pbs")}
    <!-- 눌리는 아래쪽 어깨 글로우 -->
    ${L(178,n-18,32,16,"danger",.5+e*.38,0,"pbs")}

    <!-- 옆으로 누운 다리 -->
    ${S(s,n-26,354,n-56,404,n-20,14,10.5,7,c.pants)}
    ${P(408,n-20,20,1)}

    <!-- 옆으로 꺾인 짧은 목 -->
    ${I(l-4,i-4,r+6,d+10,9.2,8,c.skin)}

    <!-- 상체 -->
    ${R(s,n-26,l,i,15,16,c.top,1)}

    <!-- 비대칭 휘어진 척추 경고선 -->
    ${D(`M ${r+2} ${d+10} Q 168 ${n-22} 226 ${n-28} Q 266 ${n-30} ${s} ${n-24}`,"var(--danger)",3.6,"6 4")}

    <!-- 머리 -->
    ${K(r,d,20,-14,1,{showGaze:!0,gazeLen:108,gazeColor:"var(--danger)"})}

    <!-- 팔 & 스마트폰 -->
    ${S(l+8,i-4,218,n-46,238,n-88,8.2,6.5,5,c.skin)}
    ${B(l+8,i-4,x(l+8,218,.42),x(i-4,n-46,.42),9.4,8.2,c.topSleeve)}
    ${X(238,n-88,5.2,c.skin)}
    ${xe(242,n-94,4,"var(--danger)","pbs")}

    ${H(154,n-40,16,"목 옆으로 꺾임","pbs")}
    ${H(178,n-16,15,"","pbs")}
    ${k(182,266,"한쪽 어깨 눌림 · 팔 저림","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
    ${k(338,104,"척추 비대칭 휘어짐!","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
  `,phase:"옆으로 누워 어깨 눌림 (X)"}}function Ye(t){const{s:e}=se(t,5.2),n=234,s=106,l=n-24,i=146,r=n-18,d=268,u=n-16,p=198,g=n-38,h=146,f=122;return{svg:`
    ${F("pg")}
    ${ye(n,"pg")}

    <!-- ① 낮은 목 C커브 베개 -->
    ${Q(118,n-17,36,17,!0,"pg")}
    <!-- ③ 무릎 아래 베개 1개 -->
    ${Q(302,n-36,58,36,!0,"pg")}

    <!-- 중립 허리 밀착선 -->
    ${L(226,n-10,44,12,"good",.35+e*.25,0,"pg")}
    <line x1="176" y1="${n-2}" x2="268" y2="${n-2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 편안히 굽힌 다리 & 운동화 -->
    ${S(d,u,332,n-40,406,n-12,13.5,10,6.8,c.pants)}
    ${P(410,n-12,20,1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${I(i,r,s+8,l+2,8.5,7.5,c.skin)}

    <!-- 상체 -->
    ${R(d,u,i,r,14.5,15.5,c.top,1)}
    ${D(`M ${d} ${n-9} L ${i+6} ${n-11} Q 130 ${n-22} ${s+4} ${l+8}`,"var(--good)",3.2,"5 4")}

    <!-- 머리 (시선 수직 위 스마트폰) -->
    ${K(s,l,20,-88,1,{showGaze:!0,gazeLen:88,gazeColor:"var(--good)"})}

    <!-- ② 양 팔꿈치 밑 푹신한 쿠션/베개 (실제 쿠션 위에 팔꿈치가 얹힘) -->
    ${Q(168,n-38,62,38,!0,"pg")}

    <!-- 팔꿈치 90~110도 굽혀 손으로 스마트폰을 눈높이 위쪽에 든 자세 -->
    ${S(i+6,r-2,p,g,h,f,8.5,6.8,5,c.skin)}
    ${B(i+6,r-2,x(i+6,p,.48),x(r-2,g,.48),9.6,8.4,c.topSleeve)}
    ${X(h,f,5.4,c.skin)}
    ${xe(134,110,76,"var(--good)","pg")}

    <!-- 팔꿈치 90~110° 굽힘 보조 아크 -->
    <path d="M ${p-18} ${g-10} A 20 20 0 0 1 ${p-10} ${g-22}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2" />

    ${k(126,56,"시선 수직 위 스마트폰","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${k(266,146,"팔꿈치 90~110° 쿠션 지지","var(--relax)","var(--bg-elevated)","var(--relax)","pg")}
    ${k(102,266,"① 낮은 목 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${k(202,266,"② 팔꿈치 쿠션","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${k(334,266,"③ 무릎 아래 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
  `,phase:"3점 지지 + 팔꿈치 95° 쿠션 (O)"}}function j(t,a="g",e=!1){const i=t*Math.PI/180,r=248+Math.cos(i)*26,d=220+Math.sin(i)*26;return{frame:`
    <ellipse cx="230" cy="266" rx="126" ry="7" fill="#0F172A" opacity="0.09" />
    <rect x="130" y="256" width="194" height="9" rx="4.5" fill="#475569" />
    <!-- 플라이휠 -->
    <circle cx="298" cy="222" r="32" fill="#E2E8F0" stroke="#475569" stroke-width="5.5" />
    <circle cx="298" cy="222" r="19" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 5" />
    <circle cx="298" cy="222" r="7" fill="#0D9488" />
    <!-- 프레임 -->
    <path d="M 196 256 L 216 184 M 214 192 L 248 220 L 298 222 M 298 222 L 282 146"
      fill="none" stroke="#334155" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 216 196 L 248 220 L 296 222" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
    <!-- 핸들바 -->
    <path d="M 282 146 Q 274 136 264 136" fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" />
    ${e?`
      <!-- 자전거 자체 디스플레이/계기판 거치대 -->
      <path d="M 282 146 L 288 134" fill="none" stroke="#334155" stroke-width="5.5" stroke-linecap="round" />
      <rect x="278" y="126" width="22" height="10" rx="3" transform="rotate(-18 289 131)" fill="#475569" />
    `:""}
    <!-- 안장 -->
    <path d="M 190 176 Q 214 172 238 179 Q 236 186 194 185 Z" fill="#1E293B" />
    <!-- 크랭크 & 페달 -->
    <circle cx="248" cy="220" r="14" fill="#CBD5E1" stroke="#475569" stroke-width="3" />
    <line x1="248" y1="220" x2="${o(r)}" y2="${o(d)}" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${o(r-11)}" y="${o(d-3)}" width="22" height="6" rx="3" fill="#0F172A" />
  `,px:r,py:d}}function ie(t,a,e,n,s="g"){return`
    <g transform="translate(${o(t)}, ${o(a)}) rotate(${o(e)})" filter="url(#${s}-shadow)">
      <rect x="-5.5" y="-20" width="11" height="40" rx="3.2" fill="#0F172A" stroke="${n}" stroke-width="2" />
      <rect x="-3.5" y="-16.5" width="7" height="33" rx="1.5" fill="url(#${s}-screen)" opacity="0.92" />
    </g>
  `}function He(t){const e=t*150%360,{frame:n,px:s,py:l}=j(e,"bb",!1),{s:i}=se(t,4),r=212,d=172,u=240,p=108,g=244,h=80,f=(r+s)*.5+28,b=(d+l)*.5-12;return{svg:`
    ${F("bb")}
    <!-- 2층 침대 상단 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bb-wood)" stroke-width="5" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bb-wood)" stroke-width="6" />
    ${Q(352,54,96,20,!1,"bb")}
    ${ie(358,48,-16,"var(--danger)","bb")}
    ${k(402,98,"2층 침대 위 (너무 높음)","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}

    ${n}
    <!-- 페달링 다리 & 운동화 -->
    ${S(r,d,f,b,s,l,13,9.5,6.2,c.pants)}
    ${P(s+2,l-2,0,1)}

    <!-- 짧은 목 (뒤로 꺾여 과신전) -->
    ${I(u-2,p-4,g-2,h+10,8.5,7.5,c.skin)}
    ${L(198,138,22,24,"danger",.35+i*.35,0,"bb")}
    ${L(242,94,16,16,"danger",.45+i*.35,0,"bb")}

    <!-- 구부정한 등 -->
    <path d="M ${r} ${d} Q 186 128 ${u} ${p}" fill="none" stroke="${c.top}" stroke-width="25" stroke-linecap="round" />
    ${D(`M ${r-6} ${d-4} Q 180 128 ${u-4} ${p} Q 244 92 ${g-4} ${h+10}`,"var(--danger)",3.6,"6 4")}

    <!-- 팔 & 손 -->
    ${B(u+2,p+4,266,138,7.8,5.6,c.skin)}
    ${B(u+2,p+4,x(u+2,266,.42),x(p+4,138,.42),9,8,c.topSleeve)}
    ${X(266,138,5,c.skin)}

    <!-- 머리 (고개를 뒤로 젖힘) -->
    ${K(g,h,19,-28,1,{showGaze:!0,gazeLen:112,gazeColor:"var(--danger)"})}

    ${H(242,96,14,"경추 과신전!","bb")}
    ${H(194,142,14,"","bb")}
    ${k(106,134,"등 구부정 + 허리 압박","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}
  `,phase:"고개 젖힘 + 등 굽음 (X)"}}function De(t){const e=t*150%360,{frame:n,px:s,py:l}=j(e,"bg",!1),i=212,r=172,d=228,u=108,p=228,g=78,h=(i+s)*.5+28,f=(r+l)*.5-12;return{svg:`
    ${F("bg")}
    <!-- 2층 침대 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bg-wood)" stroke-width="4.5" opacity="0.72" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bg-wood)" stroke-width="5.5" opacity="0.8" />
    <path d="M 342 74 L 342 118 L 354 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    ${ie(356,114,14,"var(--good)","bg")}

    <!-- 눈높이 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="76" x2="356" y2="76" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="76" x2="348" y2="110" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="5 3" />
    <path d="M 284 76 A 48 48 0 0 1 280 90" fill="none" stroke="var(--accent)" stroke-width="2.4" />
    ${k(398,156,"눈높이 -10~15°","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${k(404,54,"하향 거치대/암","var(--text-muted)","var(--bg-elevated)","var(--border)","bg")}

    ${n}
    ${S(i,r,h,f,s,l,13,9.5,6.2,c.pants)}
    ${P(s+2,l-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${I(d,u-4,p,g+10,8.5,7.5,c.skin)}

    <!-- 골반 세워 중립 상체 -->
    ${R(i,r,d,u,13.5,14.5,c.top,1)}
    ${D(`M ${i-6} ${r-2} L ${d-6} ${u} L ${p-3} ${g+8}`,"var(--good)",3.2,"5 4")}

    <!-- 편안히 굽힌 팔 & 손 -->
    ${S(d+2,u+6,248,128,266,138,8,6.2,4.8,c.skin)}
    ${B(d+2,u+6,x(d+2,248,.55),x(u+6,128,.55),9,8,c.topSleeve)}
    ${X(266,138,5,c.skin)}

    <!-- 머리 (시선 살짝 아래) -->
    ${K(p,g,19,10,1)}

    ${k(108,120,"어깨 힘 빼기 · 등 중립","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${k(120,174,"골반 세워 앉기","var(--relax)","var(--bg-elevated)","var(--relax)","bg")}
  `,phase:"눈높이 -10~15° + 허리 중립 (O)"}}function Qe(t){const e=t*150%360,{frame:n,px:s,py:l}=j(e,"bcb",!0),{s:i}=se(t,4.2),r=210,d=172,u=242,p=114,g=256,h=90,f=(r+s)*.5+28,b=(d+l)*.5-12;return{svg:`
    ${F("bcb")}
    ${n}
    <!-- 계기판 위에 낮고 눕혀 둔 태블릿 -->
    ${ie(290,120,-48,"var(--danger)","bcb")}
    ${k(368,118,"낮은 계기판 거치대","var(--danger)","var(--bg-elevated)","var(--danger)","bcb")}

    <!-- 페달링 다리 -->
    ${S(r,d,f,b,s,l,13,9.5,6.2,c.pants)}
    ${P(s+2,l-2,0,1)}

    <!-- 꺾인 짧은 목 & 굽은 등 글로우 -->
    ${I(u,p-4,g-4,h+10,8.5,7.5,c.skin)}
    ${L(204,138,22,24,"danger",.35+i*.35,0,"bcb")}
    ${L(248,100,16,16,"danger",.45+i*.35,0,"bcb")}

    <!-- 구부정하게 앞으로 숙여진 등 + 말린 어깨 -->
    <path d="M ${r} ${d} Q 192 126 ${u} ${p}" fill="none" stroke="${c.top}" stroke-width="25" stroke-linecap="round" />
    ${D(`M ${r-6} ${d-4} Q 186 124 ${u-4} ${p} Q 248 98 ${g-2} ${h+8}`,"var(--danger)",3.6,"6 4")}

    <!-- 핸들에 체중을 실어 뻗은 팔 -->
    ${B(u+2,p+4,266,138,8,5.6,c.skin)}
    ${B(u+2,p+4,x(u+2,266,.42),x(p+4,138,.42),9,8,c.topSleeve)}
    ${X(266,138,5,c.skin)}

    <!-- 고개를 앞으로 푹 숙인 머리 -->
    ${K(g,h,19,38,1,{showGaze:!0,gazeLen:46,gazeColor:"var(--danger)"})}

    ${H(252,98,14,"고개 푹 숙임!","bcb")}
    ${H(200,142,14,"","bcb")}
    ${k(106,134,"어깨 말림 · 등 구부정","var(--danger)","var(--bg-elevated)","var(--danger)","bcb")}
  `,phase:"고개 푹 숙임 + 어깨 말림 (X)"}}function qe(t){const e=t*150%360,{frame:n,px:s,py:l}=j(e,"bcg",!0),i=212,r=172,d=224,u=108,p=224,g=78,h=(i+s)*.5+28,f=(r+l)*.5-12;return{svg:`
    ${F("bcg")}
    ${n}
    <!-- 계기판 거치대 각도를 최대한 세운 태블릿 -->
    ${ie(289,114,12,"var(--good)","bcg")}
    ${k(368,112,"태블릿 각도 최대 세우기","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}

    <!-- 페달링 다리 -->
    ${S(i,r,h,f,s,l,13,9.5,6.2,c.pants)}
    ${P(s+2,l-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${I(d,u-4,p,g+10,8.5,7.5,c.skin)}

    <!-- 꼿꼿이 세운 상체 -->
    ${R(i,r,d,u,13.5,14.5,c.top,1)}
    ${D(`M ${i-6} ${r-2} L ${d-6} ${u} L ${p-3} ${g+8}`,"var(--good)",3.2,"5 4")}

    <!-- 핸들에 체중 싣지 않고 살짝 얹은 팔 -->
    ${S(d+2,u+6,246,128,266,138,8,6.2,4.8,c.skin)}
    ${B(d+2,u+6,x(d+2,246,.55),x(u+6,128,.55),9,8,c.topSleeve)}
    ${X(266,138,5,c.skin)}

    <!-- 고개는 세우고 턱만 살짝 당긴 채, 눈동자(시선)만 아래로! -->
    ${K(p,g,19,6,1,{showGaze:!0,gazeLen:66,gazeAngleDeg:28,gazeColor:"var(--good)"})}

    ${k(344,72,"고개 대신 눈동자(시선)만 아래로!","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}
    ${k(114,118,"상체 꼿꼿이 · 턱 살짝 당김","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}
    ${k(118,174,"핸들에 체중 싣지 않기","var(--relax)","var(--bg-elevated)","var(--relax)","bcg")}
  `,phase:"상체 꼿꼿이 + 시선만 아래 (O)"}}function Re(t){const e=(t%5.6+5.6)%5.6/5.6,n=e<.55?90:90+(e-.55)/.45*360,s=e<.55?"최하단(6시) 무릎 15~20° 체크!":"페달링 회전 확인",{frame:l,px:i,py:r}=j(n,"bs",!1),d=212,u=168,p=224,g=104,h=224,f=74,b=e<.55?236:(d+i)*.5+26,y=e<.55?204:(u+r)*.5-10,E=e<.55;return{svg:`
    ${F("bs")}
    ${l}
    <!-- 다리 & 운동화 -->
    ${S(d,u,b,y,i,r,13.5,9.8,6.4,c.pants)}
    ${P(i+2,r-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${I(p,g-4,h,f+10,8.5,7.5,c.skin)}

    <!-- 상체 & 팔 & 머리 -->
    ${R(d,u,p,g,13.5,14.5,c.top,1)}
    ${S(p+2,g+6,246,126,266,138,7.8,6,4.8,c.skin)}
    ${B(p+2,g+6,x(p+2,246,.55),x(g+6,126,.55),8.8,7.8,c.topSleeve)}
    ${X(266,138,5,c.skin)}
    ${K(h,f,19,6,1)}

    ${E?`
      <line x1="${d}" y1="${u}" x2="${b+18}" y2="${y+28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${b}" y1="${y}" x2="${o(i)}" y2="${o(r)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${b+10} ${y+18} A 22 22 0 0 0 ${b+5} ${y+24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${L(b,y,20,20,"good",.62,0,"bs")}
      ${k(344,192,"무릎 살짝 굽힘 15~20°!","var(--accent-text)","var(--bg-elevated)","var(--good)","bs")}
    `:""}

    ${k(114,166,"안장 높이 기준점","var(--relax)","var(--bg-elevated)","var(--relax)","bs")}
    ${k(114,212,"6시 최하단 정지 체크","var(--text-muted)","var(--bg-elevated)","var(--border)","bs")}
  `,phase:s}}const we={"chin-tuck":{kind:"hold",period:6.2,phases:["준비 · 시선 정면","턱 수평 뒤로 당기기","귀·어깨 정렬 유지","천천히 힘 빼기"]},"w-squeeze":{kind:"hold",period:6.2,phases:["준비 · 가슴 열기","W자로 팔 당기기","날개뼈 모아 유지","부드럽게 복귀"]},"doorway-chest":{kind:"hold",period:6.6,phases:["문틀에 팔 대기","몸통 앞으로 이동","앞가슴 이완 유지","천천히 돌아오기"]},"neck-side":{kind:"flow",period:7.4,phases:["정면 · 어깨 내림","고개 무게로 기울임","목 옆면 호흡 이완","반대쪽 부드럽게"]},"towel-thoracic":{kind:"hold",period:7,phases:["목 C커브 수건 지지","양팔 열어 가슴 펴기","깊은 복식 호흡 유지","편안히 이완"]},mckenzie:{kind:"hold",period:6.8,phases:["엎드려 팔꿈치 지지","상체 부드럽게 들기","허리 힘 빼고 유지","호흡하며 편안히"]},"dead-bug":{kind:"hold",period:6.4,phases:["허리 바닥 밀착","반대 팔·다리 뻗기","코어 힘주어 유지","천천히 제자리"]},"bird-dog":{kind:"hold",period:6.4,phases:["네 발 기기 정렬","팔·다리 수평 뻗기","머리~발끝 일직선 유지","균형 잡으며 복귀"]},"cat-cow":{kind:"flow",period:6.4,phases:["들이마시며 가슴 열기","척추 부드럽게 펴기","내쉬며 등 둥글게 말기","고양이 자세 이완"]},"rest-9090":{kind:"flow",period:5.8,phases:["90°/90° 다리 올림","코로 깊게 들이마시기","허리 바닥 밀착 감압","입으로 길게 내쉬기"]},"phone-bad-high":{kind:"bad",period:5,phases:["높은 베개 + 목 꺾임 (X)","경추 과굴곡 주의!"]}},je=new Set(Object.keys(we)),Ne={"phone-bad-side":ze,"phone-good":Ye,"bike-bad":He,"bike-good":De,"bike-console-bad":Qe,"bike-console-good":qe,"bike-saddle":Re};let he=null,U=0;const N=new Map;function Ze(){N.clear()}function Ce(t){return je.has(t)}function _e(t){return`./photos/${t}.jpg`}function We(t,a,e){const n=Ce(a),s=we[a]||{kind:"flow",period:5.6,phases:[]},l={id:t,animationKey:a,isPhoto:n,meta:s,photoEl:e.photoEl||null,svgEl:e.svgEl||null,barEl:e.barEl||null,phaseEl:e.phaseEl||null,elapsed:.25,playing:!0,speed:1};N.set(t,l),Ee(l),Ue()}function Ve(t){const a=N.get(t);return a?(a.playing=!a.playing,a.playing):!0}function Je(t){const a=N.get(t);return a?(a.speed=a.speed===1?.5:1,a.speed):1}function Ee(t){const{period:a,phases:e,kind:n}=t.meta,s=(t.elapsed%a+a)%a/a;if(t.isPhoto){const l=.5-.5*Math.cos(s*Math.PI*2),i=n==="bad"?1+l*.022:1+l*.042;if(t.photoEl&&(t.photoEl.style.transform=`scale(${i.toFixed(4)})`),t.phaseEl&&e.length>0){let r=0;e.length===4?s<.2?r=0:s<.45?r=1:s<.78?r=2:r=3:e.length===2&&(r=s<.58?0:1);const d=e[r];t.phaseEl.textContent!==d&&(t.phaseEl.textContent=d)}}else{const l=Ne[t.animationKey];if(l&&t.svgEl){const{svg:i,phase:r}=l(t.elapsed);t.svgEl.innerHTML=i,t.phaseEl&&t.phaseEl.textContent!==r&&(t.phaseEl.textContent=r)}}t.barEl&&(t.barEl.style.width=`${(s*100).toFixed(1)}%`)}function Se(t){const a=U?Math.min(.05,(t-U)/1e3):.016;U=t,N.forEach(e=>{e.playing&&(e.elapsed+=a*e.speed,Ee(e))}),he=requestAnimationFrame(Se)}function Ue(){he===null&&(U=0,he=requestAnimationFrame(Se))}function v(t,a=18){return`<svg width="${a}" height="${a}" viewBox="0 0 24 24" aria-hidden="true">${{spine:'<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>',neck:'<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',back:'<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bike:'<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',soundOn:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',soundOff:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',play:'<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>',reset:'<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'}[t]||""}</svg>`}let z=null,ne=!1;function et(){if(!z&&typeof window<"u"){const t=window.AudioContext||window.webkitAudioContext;t&&(z=new t)}return z&&z.state==="suspended"&&z.resume().catch(()=>{}),z}function tt(){return ne}function Me(t){return ne=!!t,ne}function w(t,a=.14,e=.08,n=0,s="sine"){if(ne)return;const l=et();if(!l)return;const i=l.currentTime+n,r=l.createOscillator(),d=l.createGain();r.type=s,r.frequency.setValueAtTime(t,i),d.gain.setValueAtTime(1e-4,i),d.gain.exponentialRampToValueAtTime(e,i+.02),d.gain.exponentialRampToValueAtTime(1e-4,i+a),r.connect(d),d.connect(l.destination),r.start(i),r.stop(i+a+.02)}function fe(){w(523.25,.16,.08,0,"sine"),w(659.25,.2,.07,.12,"sine")}function ot(){w(587.33,.09,.055,0,"triangle")}function at(){w(523.25,.15,.07,0,"sine"),w(659.25,.15,.07,.12,"sine"),w(783.99,.28,.08,.24,"sine")}function nt(){w(523.25,.16,.07,0,"sine"),w(659.25,.16,.07,.13,"sine"),w(783.99,.16,.07,.26,"sine"),w(1046.5,.42,.09,.4,"sine")}function st(){w(659.25,.35,.09,0,"sine"),w(523.25,.35,.08,.28,"sine"),w(659.25,.35,.09,.65,"sine"),w(783.99,.55,.1,.95,"sine")}const Te="posture-guide-theme",Be="posture-guide-font",Ae="posture-guide-mute",Le="posture-guide-done";function Fe(){const t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function it(){try{const t=JSON.parse(localStorage.getItem(Le)||"{}");if(t.date===Fe()&&t.done)return t.done}catch{}return{}}function lt(t){localStorage.setItem(Le,JSON.stringify({date:Fe(),done:t}))}const $={tab:"neck",theme:localStorage.getItem(Te)||"light",fontSize:localStorage.getItem(Be)||"normal",muted:localStorage.getItem(Ae)==="1",doneToday:it()};Me($.muted);document.documentElement.setAttribute("data-theme",$.theme);document.documentElement.setAttribute("data-font",$.fontSize);const ee=new Map,le=1200;let m={remaining:le,running:!1,intervalId:null,alertShown:!1};function Ie(t){const a=Math.max(0,Math.ceil(t)),e=Math.floor(a/60),n=a%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function rt(){ee.forEach(t=>{t.intervalId&&(clearInterval(t.intervalId),t.intervalId=null),t.running=!1})}function me(t){return ee.has(t.id)||ee.set(t.id,{holdTotal:t.defaultHold,restTotal:t.defaultRest,setsTotal:t.defaultSets,mode:"idle",remaining:t.defaultHold,currentSet:1,running:!1,intervalId:null}),ee.get(t.id)}function Y(t){const a=document.querySelector(`[data-ex-id="${t.id}"]`);if(!a)return;const e=me(t),n=a.querySelector(".timer-digits"),s=a.querySelector(".timer-meta"),l=a.querySelector(".timer-progress-fill"),i=a.querySelector(".timer-start-btn");if(e.mode==="done")n.textContent="완료!",n.className="timer-digits is-done",s.textContent=`${e.setsTotal}세트 모두 끝냈어요`,l.style.width="100%",l.className="timer-progress-fill",i.innerHTML=`${v("reset",16)} 다시 하기`;else if(e.mode==="rest"){n.textContent=`휴식 ${e.remaining}초`,n.className="timer-digits is-rest",s.textContent=`다음 ${e.currentSet} / ${e.setsTotal} 세트 준비`;const r=(e.restTotal-e.remaining)/e.restTotal*100;l.style.width=`${Math.max(0,Math.min(100,r))}%`,l.className="timer-progress-fill is-rest",i.innerHTML=e.running?`${v("pause",16)} 일시정지`:`${v("play",16)} 이어하기`}else{n.textContent=`${e.remaining}초`,n.className="timer-digits",s.textContent=`${e.currentSet} / ${e.setsTotal} 세트 · ${e.holdTotal}초 유지`;const r=e.mode==="idle"?0:(e.holdTotal-e.remaining)/e.holdTotal*100;l.style.width=`${Math.max(0,Math.min(100,r))}%`,l.className="timer-progress-fill",i.innerHTML=e.running?`${v("pause",16)} 일시정지`:`${v("play",16)} 시작`}if($.doneToday[t.id]){a.classList.add("is-completed");const r=a.querySelector(".done-badge");r&&(r.hidden=!1)}}function dt(t){const a=me(t);if(a.mode==="done"){Pe(t);return}if(a.running){clearInterval(a.intervalId),a.intervalId=null,a.running=!1,Y(t);return}a.mode==="idle"&&(a.mode="work",a.remaining=a.holdTotal),a.running=!0,fe(),Y(t),a.intervalId=setInterval(()=>{a.remaining-=1,a.remaining>0&&a.remaining<=3&&ot(),a.remaining<=0&&(a.mode==="work"?a.currentSet>=a.setsTotal?(clearInterval(a.intervalId),a.intervalId=null,a.running=!1,a.mode="done",a.remaining=0,$.doneToday[t.id]=!0,lt($.doneToday),nt(),ct()):(a.mode="rest",a.remaining=a.restTotal,a.currentSet+=1,at()):a.mode==="rest"&&(a.mode="work",a.remaining=a.holdTotal,fe())),Y(t)},1e3)}function Pe(t){const a=me(t);a.intervalId&&(clearInterval(a.intervalId),a.intervalId=null),a.mode="idle",a.remaining=a.holdTotal,a.currentSet=1,a.running=!1,Y(t)}function ct(){const t=document.querySelector(".progress-pill");if(!t)return;const a=$.tab==="neck"?oe:$.tab==="back"?ae:null;if(!a)return;const e=a.filter(n=>$.doneToday[n.id]).length;t.innerHTML=`${v("check",16)} 오늘 완료 <strong>${e} / ${a.length}</strong>`}function A(t,a,e,n=""){const l=Ce(a)?`<div class="photo-viewport">
        <img
          class="stage-photo"
          src="${_e(a)}"
          alt="${e} 자세 시연 스튜디오 사진"
          data-photo="${t}"
          loading="eager"
          decoding="async"
        />
      </div>`:`<svg class="anim-svg" viewBox="0 0 480 300" data-svg="${t}" role="img" aria-label="${e} 자세 비교 도해"></svg>`;return`
    <div class="anim-stage-wrap ${n}" data-stage-wrap="${t}">
      ${l}
      <div class="stage-progress-track">
        <div class="stage-progress-bar" data-bar="${t}"></div>
      </div>
      <div class="stage-controls">
        <div class="stage-btn-group">
          <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${t}">
            ${v("pause",14)} 일시정지
          </button>
          <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${t}">
            1x 속도
          </button>
        </div>
        <span class="phase-chip" data-phase="${t}">준비 · 호흡</span>
      </div>
    </div>
  `}function ut(t){const a=!!$.doneToday[t.id];return`
    <article class="exercise-card ${a?"is-completed":""}" data-ex-id="${t.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${t.number}</span>
            <span class="diff-badge">${t.difficulty}</span>
            <span class="done-badge" ${a?"":"hidden"}>오늘 완료</span>
          </div>
          <h2 class="card-title">${t.title}</h2>
          <p class="card-sub">${t.targetTag}</p>
        </div>
      </div>

      ${A(t.id,t.animationKey,t.title)}

      <div class="card-body">
        <ul class="points-list">
          ${t.keyPoints.map(e=>`
            <li class="point-item">
              <span class="point-tag ${e.type}">${e.label}</span>
              <span>${e.text}</span>
            </li>`).join("")}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${t.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${t.defaultHold}초</span>
              <span class="timer-meta">1 / ${t.defaultSets} 세트 · ${t.defaultHold}초 유지</span>
            </div>
            <span class="breath-note">${t.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${t.id}">
              ${v("play",16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${t.id}" aria-label="타이머 초기화">
              ${v("reset",16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function be(){return`
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `}function ke(t,a){const e=a.filter(n=>$.doneToday[n.id]).length;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${t.fullTitle}</h1>
        <p class="section-subtitle">${t.subtitle}</p>
      </div>
      <div class="progress-pill">${v("check",16)} 오늘 완료 <strong>${e} / ${a.length}</strong></div>
    </section>
    ${be()}
    <div class="cards-grid">
      ${a.map(ut).join("")}
    </div>
  `}function pt(t){const{badCases:a,bestCase:e}=J;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${t.fullTitle}</h1>
        <p class="section-subtitle">${t.subtitle}</p>
      </div>
    </section>
    ${be()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${a.map(n=>`
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${n.badge}</span>
            <h2 class="card-title">${n.title}</h2>
          </div>
          ${A(n.id,n.animationKey,n.title,"is-danger")}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${n.warnings.map(s=>`<li>${s}</li>`).join("")}
            </ul>
          </div>
        </article>`).join("")}
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">그나마 최선의 자세 (O)</div>
    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${e.badge}</span>
        <h2 class="card-title">${e.title}</h2>
      </div>
      <div class="compare-body-split">
        ${A(e.id,e.animationKey,e.title,"is-good")}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${e.checklist.map(n=>`<li><strong>${n.title}</strong>${n.desc}</li>`).join("")}
          </ul>
          <div class="best-tip-banner">💡 ${e.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${v("bell",18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${Ie(m.remaining)}</div>
        <button type="button" class="btn-primary" style="flex:0 0 auto;" id="alarm-toggle-btn">
          ${m.running?`${v("pause",16)} 일시정지`:`${v("play",16)} 20분 시작`}
        </button>
        <button type="button" class="btn-secondary" id="alarm-reset-btn">
          ${v("reset",16)} 리셋
        </button>
      </div>
      <div class="alarm-status-msg ${m.alertShown?"is-visible":""}" id="alarm-status-msg">
        🔔 20분이 지났어요! 스마트폰을 내려놓고 턱 당기기(Chin Tuck)와 먼 곳 바라보기로 목과 눈을 쉬어 주세요.
      </div>
    </div>
  `}function $t(t){const{badCase:a,goodCase:e,consoleBadCase:n,consoleGoodCase:s,saddleCheck:l}=M;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${t.fullTitle}</h1>
        <p class="section-subtitle">${t.subtitle}</p>
      </div>
    </section>
    ${be()}

    <div class="ox-section-label good">① 2층 침대 · 외부 거치대 높이 비교 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${a.badge}</span>
          <h2 class="card-title">${a.title}</h2>
        </div>
        ${A(a.id,a.animationKey,a.title,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${a.warnings.map(i=>`<li>${i}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${e.badge}</span>
          <h2 class="card-title">${e.title}</h2>
        </div>
        ${A(e.id,e.animationKey,e.title,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${e.checklist.map(i=>`<li><strong>${i.title}</strong>${i.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">② 실내자전거 자체 계기판(디스플레이) 위에 올려둘 때 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${n.badge}</span>
          <h2 class="card-title">${n.title}</h2>
        </div>
        ${A(n.id,n.animationKey,n.title,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${n.warnings.map(i=>`<li>${i}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${s.badge}</span>
          <h2 class="card-title">${s.title}</h2>
        </div>
        ${A(s.id,s.animationKey,s.title,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${s.checklist.map(i=>`<li><strong>${i.title}</strong>${i.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${l.badge}</span>
        <h2 class="card-title">${l.title}</h2>
      </div>
      <div class="compare-body-split">
        ${A(l.id,l.animationKey,l.title,"is-good")}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${l.guides.map(i=>`
              <div class="saddle-chip is-${i.status}">
                <strong>${i.status==="good"?"⭕":"⚠️"} ${i.label}</strong>
                <span>${i.desc}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `}function q(){const t=document.getElementById("alarm-clock"),a=document.getElementById("alarm-toggle-btn"),e=document.getElementById("alarm-status-msg");t&&(t.textContent=Ie(m.remaining)),a&&(a.innerHTML=m.running?`${v("pause",16)} 일시정지`:`${v("play",16)} ${m.remaining===le?"20분 시작":"계속"}`),e&&e.classList.toggle("is-visible",m.alertShown)}function gt(){if(m.running){clearInterval(m.intervalId),m.intervalId=null,m.running=!1,q();return}m.remaining<=0&&(m.remaining=le),m.alertShown=!1,m.running=!0,fe(),q(),m.intervalId=setInterval(()=>{m.remaining-=1,m.remaining<=0&&(clearInterval(m.intervalId),m.intervalId=null,m.remaining=0,m.running=!1,m.alertShown=!0,st(),navigator.vibrate&&navigator.vibrate([200,120,200])),q()},1e3)}function ht(){m.intervalId&&(clearInterval(m.intervalId),m.intervalId=null),m.running=!1,m.remaining=le,m.alertShown=!1,q()}function T(t,a){const e=document.querySelector(`[data-photo="${t}"]`),n=document.querySelector(`[data-svg="${t}"]`),s=document.querySelector(`[data-bar="${t}"]`),l=document.querySelector(`[data-phase="${t}"]`);(e||n)&&We(t,a,{photoEl:e,svgEl:n,barEl:s,phaseEl:l})}function te(){rt(),Ze();const t=V.find(n=>n.id===$.tab)||V[0];let a="";$.tab==="neck"?a=ke(t,oe):$.tab==="back"?a=ke(t,ae):$.tab==="phone"?a=pt(t):$.tab==="bike"&&(a=$t(t));const e=document.getElementById("app");e.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-mark">${v("spine",22)}</div>
          <div class="brand-text">
            <p class="brand-title">내 목·허리 자세 교정 가이드</p>
            <p class="brand-sub">스튜디오 실사 자세 가이드 · 타이머 · 오프라인 지원</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn ${$.muted?"":"is-active"}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${v($.muted?"soundOff":"soundOn",17)}
            <span class="btn-label">${$.muted?"음소거":"소리"}</span>
          </button>
          <button type="button" class="icon-btn ${$.fontSize==="large"?"is-active":""}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${$.fontSize==="large"?"A+":"A"}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${v($.theme==="dark"?"sun":"moon",17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${V.map(n=>`
          <button type="button" class="tab-btn ${$.tab===n.id?"is-active":""}" data-tab="${n.id}">
            ${v(n.icon,18)}
            <span>${n.label}</span>
          </button>`).join("")}
      </nav>
    </div>

    <main class="main-content">${a}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${V.map(n=>`
        <button type="button" class="bottom-tab-btn ${$.tab===n.id?"is-active":""}" data-tab="${n.id}">
          ${v(n.icon,20)}
          <span>${n.shortLabel}</span>
        </button>`).join("")}
    </nav>
  `,$.tab==="neck"?oe.forEach(n=>{T(n.id,n.animationKey),Y(n)}):$.tab==="back"?ae.forEach(n=>{T(n.id,n.animationKey),Y(n)}):$.tab==="phone"?(J.badCases.forEach(n=>T(n.id,n.animationKey)),T(J.bestCase.id,J.bestCase.animationKey),q()):$.tab==="bike"&&(T(M.badCase.id,M.badCase.animationKey),T(M.goodCase.id,M.goodCase.animationKey),T(M.consoleBadCase.id,M.consoleBadCase.animationKey),T(M.consoleGoodCase.id,M.consoleGoodCase.animationKey),T(M.saddleCheck.id,M.saddleCheck.animationKey)),ft()}function ft(){var a,e,n,s,l;document.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-tab");r&&r!==$.tab&&($.tab=r,te(),window.scrollTo({top:0,behavior:"smooth"}))})}),(a=document.getElementById("btn-theme"))==null||a.addEventListener("click",()=>{$.theme=$.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",$.theme),localStorage.setItem(Te,$.theme),te()}),(e=document.getElementById("btn-font"))==null||e.addEventListener("click",()=>{$.fontSize=$.fontSize==="large"?"normal":"large",document.documentElement.setAttribute("data-font",$.fontSize),localStorage.setItem(Be,$.fontSize),te()}),(n=document.getElementById("btn-mute"))==null||n.addEventListener("click",()=>{$.muted=!tt(),Me($.muted),localStorage.setItem(Ae,$.muted?"1":"0");const i=document.getElementById("btn-mute");i&&(i.classList.toggle("is-active",!$.muted),i.innerHTML=`${v($.muted?"soundOff":"soundOn",17)}<span class="btn-label">${$.muted?"음소거":"소리"}</span>`)}),document.querySelectorAll('[data-action="toggle-play"]').forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-stage"),d=Ve(r);i.classList.toggle("is-active",d),i.innerHTML=d?`${v("pause",14)} 일시정지`:`${v("play",14)} 재생`})}),document.querySelectorAll('[data-action="toggle-speed"]').forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-stage"),d=Je(r);i.classList.toggle("is-active",d===.5),i.textContent=`${d}x 속도`})});const t=[...oe,...ae];document.querySelectorAll("[data-timer-start]").forEach(i=>{i.addEventListener("click",()=>{const r=t.find(d=>d.id===i.getAttribute("data-timer-start"));r&&dt(r)})}),document.querySelectorAll("[data-timer-reset]").forEach(i=>{i.addEventListener("click",()=>{const r=t.find(d=>d.id===i.getAttribute("data-timer-reset"));r&&Pe(r)})}),(s=document.getElementById("alarm-toggle-btn"))==null||s.addEventListener("click",gt),(l=document.getElementById("alarm-reset-btn"))==null||l.addEventListener("click",ht)}te();
