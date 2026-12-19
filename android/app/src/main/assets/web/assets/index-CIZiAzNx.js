(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const s of l.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function e(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(a){if(a.ep)return;a.ep=!0;const l=e(a);fetch(a.href,l)}})();const te=[{id:"neck",label:"거북목·일자목",shortLabel:"거북목",fullTitle:"거북목·일자목 스트레칭",subtitle:"앞으로 빠진 고개를 제자리로 되돌리고, 굳은 가슴·뒷목 긴장을 부드럽게 풀어 줍니다.",icon:"neck"},{id:"back",label:"허리·코어",shortLabel:"허리·코어",fullTitle:"허리 운동 & 코어 강화",subtitle:"척추를 받쳐 주는 속근육(코어)을 깨우고, 눌린 허리 디스크 공간을 편안하게 열어 줍니다.",icon:"back"},{id:"phone",label:"누워서 폰 자세",shortLabel:"폰 자세",fullTitle:"누워서 스마트폰 볼 때 최선 자세",subtitle:"누워서 보는 습관이 있다면 목과 허리 부담을 최소화하는 그나마 가장 안전한 방법(O/X)을 확인하세요.",icon:"phone"},{id:"bike",label:"실내자전거·태블릿",shortLabel:"자전거",fullTitle:"실내자전거 + 2층 침대 태블릿 자세",subtitle:"고개를 뒤로 젖히지 않고 오래 탈 수 있는 태블릿 높이, 상체 정렬, 안장 높이 기준(O/X)입니다.",icon:"bike"}],ie=[{id:"chin-tuck",number:"01",title:"턱 당기기 (Chin Tuck)",english:"Cervical Retraction",targetTag:"깊은 목 굴곡근 강화 · 후두하근 이완",difficulty:"기초",defaultHold:10,defaultSets:5,defaultRest:5,breath:"들이마시고, 내쉬면서 턱을 뒤로 수평 이동",animationKey:"chin-tuck",keyPoints:[{type:"engage",label:"힘 주기",text:"턱을 살짝 당겨 이중턱을 만들듯 목 앞쪽 깊은 근육에 가볍게 힘을 줍니다."},{type:"relax",label:"이완하기",text:"어깨는 아래로 툭 떨어뜨리고, 뻣뻣한 뒷목 윗부분이 길어지는 느낌을 받으세요."},{type:"align",label:"정렬 기준",text:"귀·어깨·골반이 일직선에 가까워지도록 머리를 위가 아닌 수평 뒤로 밀어 줍니다."}],caution:"고개를 아래로 숙여 턱을 가슴에 붙이지 마세요. 경추 C커브가 오히려 무너집니다. 시선은 정면 수평을 유지합니다."},{id:"w-squeeze",number:"02",title:"W자 가슴 펴기 & 견갑골 모으기",english:"Scapular Retraction (W-Pose)",targetTag:"중·하부 승모근 강화 · 앞가슴 이완",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:8,breath:"내쉬면서 팔꿈치를 등 뒤 아래로 조이기",animationKey:"w-squeeze",keyPoints:[{type:"engage",label:"힘 주기",text:"양쪽 날개뼈(견갑골)를 등 가운데 아래쪽으로 부드럽게 모아 줍니다."},{type:"relax",label:"이완하기",text:"말린 어깨 앞쪽과 쇄골 아래 가슴 근육을 시원하게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"팔이 영문자 W 모양이 되도록 유지하고, 손등이 뒤쪽을 향하게 돌립니다."}],caution:"어깨를 귀 쪽으로 으쓱 올리거나 허리를 과하게 앞으로 꺾어 배를 내밀지 마세요. 갈비뼈는 살짝 닫아 둡니다."},{id:"doorway-chest",number:"03",title:"문틀/벽 가슴 근육 스트레칭",english:"Doorway Pectoral Stretch",targetTag:"대흉근·소흉근 이완 · 굽은 등 교정",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:8,breath:"깊게 호흡하며 가슴 앞쪽을 천천히 열기",animationKey:"doorway-chest",keyPoints:[{type:"relax",label:"이완하기",text:"팔꿈치를 어깨보다 살짝 낮게 벽·문틀에 대고, 몸통만 앞쪽으로 천천히 이동합니다."},{type:"engage",label:"힘 주기",text:"배에 살짝 힘을 주어 허리가 꺾이지 않게 상체 기둥을 단단히 잡습니다."},{type:"align",label:"정렬 기준",text:"한쪽씩 20초, 또는 양쪽 동시에 가슴 앞쪽이 기분 좋게 당길 정도만 늘려 줍니다."}],caution:"어깨 앞쪽에 찌르는 통증이 있거나 저림이 오면 즉시 멈추세요. 팔을 지나치게 높게 올리거나 허리만 젖히지 마세요."},{id:"neck-side",number:"04",title:"목 옆면 & 상부 승모근 늘리기",english:"Upper Trapezius Stretch",targetTag:"목 옆면·상부 승모근 이완",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:6,breath:"천천히 길게 내쉬며 반대쪽 어깨 내리기",animationKey:"neck-side",keyPoints:[{type:"relax",label:"이완하기",text:"반대쪽 어깨가 올라오지 않도록 의자 밑이나 바닥 쪽으로 편안하게 내려 둡니다."},{type:"relax",label:"부드럽게",text:"귀가 어깨에 살짝 가까워진다는 느낌으로 고개 무게만큼만 자연스럽게 기울입니다."},{type:"align",label:"정렬 기준",text:"시선은 정면을 바라보고, 좌우 번갈아 20초씩 호흡하며 긴장을 풀어 줍니다."}],caution:"손으로 머리를 억지로 꾹 누르거나 반동을 주지 마세요. 손은 올려놓기만 하거나 아예 내려놓고 수행하는 것이 안전합니다."},{id:"towel-thoracic",number:"05",title:"누워서 수건 말아 목 뒤에 대고 흉추 펴기",english:"Towel Roll Thoracic Extension",targetTag:"경추 C커브 회복 · 흉추(등) 신전",difficulty:"휴식형",defaultHold:30,defaultSets:3,defaultRest:10,breath:"복식 호흡으로 가슴과 갈비뼈가 넓어지게 숨쉬기",animationKey:"towel-thoracic",keyPoints:[{type:"align",label:"정렬 기준",text:"수건을 둥글게 말아 목 뒤(경추)의 오목한 C커브 위치에 부드럽게 받칩니다."},{type:"relax",label:"이완하기",text:"양팔은 손바닥이 하늘을 보도록 편안히 벌려 등 윗부분(흉추)과 가슴을 펴 줍니다."},{type:"engage",label:"힘 주기",text:"무릎을 세워 허리가 바닥에서 과하게 들뜨지 않도록 아랫배를 가볍게 유지합니다."}],caution:"수건을 너무 두껍고 딱딱하게 말아 목을 꺾지 마세요. 어지럼증이나 팔 저림이 생기면 바로 수건 높이를 낮추거나 중단하세요."}],re=[{id:"mckenzie",number:"01",title:"맥켄지 허리 신전 (팔꿈치 지지)",english:"McKenzie Extension on Elbows",targetTag:"요추 전만 회복 · 디스크 후방 압박 완화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"숨을 편하게 내쉬며 허리 근육 힘을 완전히 풀기",animationKey:"mckenzie",keyPoints:[{type:"align",label:"정렬 기준",text:"엎드린 상태에서 어깨 바로 아래 팔꿈치를 대고 상체만 부드럽게 들어 올립니다."},{type:"relax",label:"이완하기",text:"엉덩이와 허리 뒷부분에 힘을 빼고 골반이 매트에 묵직하게 닿아 있게 합니다."},{type:"engage",label:"힘 주기",text:"팔로 바닥을 가볍게 밀어 어깨가 귀 쪽으로 파묻히지 않게 목을 길게 유지합니다."}],caution:"허리가 찌릿하거나 엉덩이·다리로 저림이 내려가면 즉시 낮추고 중단하세요. 고개만 뒤로 젖히거나 무리하게 팔을 끝까지 펴지 마세요."},{id:"dead-bug",number:"02",title:"데드버그 (Dead Bug)",english:"Core Anti-Extension Drill",targetTag:"복횡근·코어 강화 · 허리 안정화",difficulty:"중급",defaultHold:20,defaultSets:3,defaultRest:12,breath:"팔다리를 뻗을 때 입으로 후- 길게 내쉬기",animationKey:"dead-bug",keyPoints:[{type:"engage",label:"힘 주기",text:"배꼽을 등 쪽으로 가볍게 당겨 허리 뒤 공간이 바닥에 딱 붙도록 유지합니다."},{type:"align",label:"정렬 기준",text:"반대쪽 팔과 다리를 천천히 동시에 뻗고, 허리가 들뜨지 않는 범위까지만 내려갑니다."},{type:"relax",label:"이완하기",text:"목과 어깨에는 힘을 빼고, 뒤통수가 바닥에 편안하게 놓이도록 턱을 살짝 당깁니다."}],caution:"다리를 내릴 때 허리가 바닥에서 아치형으로 들뜨면 절대 안 됩니다. 들뜨기 시작하면 다리를 더 높게 뻗으세요."},{id:"bird-dog",number:"03",title:"버드독 (Bird-Dog)",english:"Quadruped Spinal Stability",targetTag:"척추기립근·둔근·코어 협응 강화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"내쉬며 팔·다리를 앞뒤로 길게 뻗어 균형 잡기",animationKey:"bird-dog",keyPoints:[{type:"engage",label:"힘 주기",text:"배와 엉덩이에 고르게 힘을 주어 몸통이 좌우로 흔들리지 않게 단단히 고정합니다."},{type:"align",label:"정렬 기준",text:"머리부터 꼬리뼈까지 직선을 유지하며, 손끝과 발끝을 위가 아닌 앞뒤로 멀리 뻗습니다."},{type:"relax",label:"이완하기",text:"시선은 손 사이 매트를 바라보며 목 뒤가 꺾이지 않게 편안히 둡니다."}],caution:"다리를 높이 차올리려고 허리를 아래로 푹 꺾지 마세요. 골반이 옆으로 열리지 않게 두 엉덩이 높이를 나란히 맞춥니다."},{id:"cat-cow",number:"04",title:"고양이-소 자세 (Cat-Cow)",english:"Spinal Flexion & Extension Flow",targetTag:"척추 분절 가동성 · 등·허리 긴장 완화",difficulty:"기초",defaultHold:30,defaultSets:3,defaultRest:8,breath:"들이마시며 소 자세(가슴 열기) · 내쉬며 고양이 자세(등 말기)",animationKey:"cat-cow",keyPoints:[{type:"relax",label:"이완하기",text:"숨을 내쉴 때 손으로 바닥을 밀며 등 전체를 둥근 아치 모양으로 천천히 끌어올립니다."},{type:"engage",label:"힘 주기",text:"들이마실 때는 배꼽을 가볍게 내리면서 가슴을 앞으로 부드럽게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"어깨 아래 손목, 골반 아래 무릎이 오도록 네 발 기기 자세에서 부드럽게 반복합니다."}],caution:"허리 한 부분만 툭 꺾지 말고 등(흉추)과 골반을 함께 움직이세요. 허리 디스크 급성 통증이 있다면 굽히는 폭을 줄입니다."},{id:"rest-9090",number:"05",title:"90/90 허리 감압 휴식 자세",english:"90/90 Psoas Relief Position",targetTag:"요추 압박 해소 · 장요근 이완",difficulty:"휴식형",defaultHold:60,defaultSets:2,defaultRest:15,breath:"느리고 깊은 복식 호흡으로 허리 긴장을 바닥에 녹이기",animationKey:"rest-9090",keyPoints:[{type:"align",label:"정렬 기준",text:"의자·소파·쿠션 위에 종아리를 올려 엉덩이와 무릎 각도가 모두 90도가 되게 합니다."},{type:"relax",label:"이완하기",text:"허리 전체가 바닥에 빈틈없이 닿으며 체중과 중력의 부담이 자연스럽게 빠져나갑니다."},{type:"relax",label:"호흡 팁",text:"양손을 배 위에 얹고 숨이 배까지 깊게 들어왔다 나가는 것을 느끼며 쉬세요."}],caution:"다리 저림이 심해지면 의자 높이를 조절하거나 무릎 아래 쿠션을 더 받치세요. 일어날 때는 바로 꺾지 말고 옆으로 돌아서 일어납니다."}],ae={badCases:[{id:"phone-bad-high-pillow",badge:"❌ 최악의 자세 1",title:"높은 베개에 목만 꺾고 아래 내려다보기",animationKey:"phone-bad-high",warnings:["목뼈가 심하게 앞으로 꺾여(과굴곡) 디스크 압력이 평소의 3~4배까지 증가합니다.","턱을 가슴 쪽으로 짓누르면 거북목·일자목이 빠르게 악화됩니다.","어깨와 팔꿈치가 허공에 떠서 손목과 상부 승모근이 쉽게 뭉칩니다."]},{id:"phone-bad-side",badge:"❌ 최악의 자세 2",title:"옆으로 누워 고개 꺾고 한쪽 어깨 눌리기",animationKey:"phone-bad-side",warnings:["아래쪽 어깨가 체중에 짓눌려 회전근개 통증과 팔 저림이 생깁니다.","목과 척추가 옆으로 휘어진(비대칭 측굴) 상태로 오래 굳어집니다.","양눈과 화면 거리가 달라 눈의 피로와 시력 불균형까지 유발합니다."]}],bestCase:{id:"phone-best",badge:"⭕ 그나마 최선의 자세",title:"목·팔꿈치·무릎 3점 지지 + 시선 수직 위 보기",animationKey:"phone-good",checklist:[{title:"낮은 베개로 목 C커브만 받치기",desc:"뒤통수보다 목 뒤 오목한 공간이 자연스럽게 채워지도록 낮은 베개나 말은 수건을 댑니다."},{title:"양 팔꿈치 밑 쿠션 받치기 + 수직 위",desc:"팔꿈치를 쿠션·베개로 받쳐 손목 꺾임 없이 스마트폰을 눈높이 바로 위 수직 위치에 듭니다."},{title:"무릎 아래 베개 1개 끼우기",desc:"무릎이 살짝 굽혀지면서 허리(요추)가 바닥에서 들뜨지 않고 편안하게 밀착됩니다."}],tip:"누워서 보는 자세는 아무리 잘 맞춰도 오래 하면 부담이 쌓입니다. 아래 20분 휴식 알람으로 꼭 중간에 목과 눈을 쉬어 주세요!"}},P={badCase:{id:"bike-bad",badge:"❌ 나쁜 자세",title:"2층 침대 높은 태블릿 + 고개 젖힘 & 굽은 등",animationKey:"bike-bad",warnings:["시선이 위를 향하면서 뒷목이 찌그러지는 경추 과신전 상태가 지속됩니다.","등이 구부정하게 말리고 골반이 뒤로 누워 허리 디스크 압박이 커집니다.","어깨가 올라가고 팔에 체중이 쏠려 목·어깨·손목이 동시에 뻐근해집니다."]},goodCase:{id:"bike-good",badge:"⭕ 바른 자세",title:"눈높이보다 10~15° 아래 태블릿 + 허리 중립",animationKey:"bike-good",checklist:[{title:"태블릿 위치: 눈높이보다 10~15° 아래",desc:"2층 침대 난간보다 내려오는 집게 거치대/암이나 별도 스탠드를 사용해 시선을 살짝 아래로 둡니다."},{title:"골반 세워 허리 중립 유지",desc:"엉덩이 뼈(좌골)가 안장에 고르게 닿도록 골반을 세우고, 등이 말리지 않게 척추를 곧게 펴세요."},{title:"어깨 힘 빼기 + 팔꿈치 살짝 굽힘",desc:"핸들을 꽉 쥐지 말고 가볍게 얹어 어깨와 목이 편안하게 내려가게 합니다."}]},consoleBadCase:{id:"bike-console-bad",badge:"⚠️ 계기판 거치 · 나쁜 자세 (X)",title:"낮은 계기판 보려고 고개 푹 숙임 + 말린 어깨·굽은 등",animationKey:"bike-console-bad",warnings:["낮은 계기판을 따라 고개를 푹 숙이면 뒷목·승모근에 머리 무게의 수 배에 달하는 하중이 쏠립니다.","어깨가 앞으로 말리고 등이 구부정하게 굽어 허리 디스크 압박이 커집니다.","핸들에 상체 체중을 실어 기대면 손목과 어깨 관절까지 쉽게 뻐근해집니다."]},consoleGoodCase:{id:"bike-console-good",badge:"⭕ 계기판 거치 · 그나마 잘 타는 요령 (O)",title:"상체 꼿꼿이 + 턱 살짝 당기고 눈동자(시선)만 아래로",animationKey:"bike-console-good",checklist:[{title:"안장·상체 꼿꼿이 세우기",desc:"골반을 세워 허리·등을 곧게 펴고 어깨가 앞으로 말리지 않게 가슴을 열어 줍니다."},{title:"고개 꺾지 말고 시선(눈동자)만 아래로",desc:"고개를 숙이는 대신 턱만 살짝 당긴 채 눈동자만 아래 화면으로 내리고, 틈틈이 정면 먼 곳을 봐 줍니다."},{title:"거치 각도 최대한 세우기 & 핸들 체중 금지",desc:"태블릿 각도를 최대한 세워 시선 낙차를 줄이고, 핸들에는 체중을 싣지 말고 손만 가볍게 얹습니다."}]},saddleCheck:{id:"bike-saddle",badge:"📏 안장 높이 체크",title:"페달 최하단(6시)에서 무릎이 15~20° 살짝 구부러짐",animationKey:"bike-saddle",guides:[{status:"good",label:"적정 높이 (15~20°)",desc:"발뒤꿈치나 앞꿈치를 페달에 얹어 최하단에 왔을 때 무릎이 완전히 펴지지 않고 살짝 구부러집니다."},{status:"warn",label:"너무 낮음 (35° 이상)",desc:"무릎 앞쪽(슬개골) 압박이 커져 관절 통증이 생기고 페달 효율이 떨어집니다."},{status:"warn",label:"너무 높음 (0~5°)",desc:"페달을 밟을 때마다 골반이 좌우로 들썩이며 허리 통증을 유발합니다."}]}},g=(n,i,e)=>n+(i-n)*e;function Me(n){return n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2}function R(n,i=6.2,e="유지",o="동작 수행"){const a=(n%i+i)%i/i;return a<.22?{p:0,phase:"준비 · 호흡"}:a<.45?{p:Me((a-.22)/.23),phase:o}:a<.78?{p:1,phase:e}:{p:1-Me((a-.78)/.22),phase:"천천히 복귀"}}function K(n,i=5.2){const e=(n%i+i)%i/i;return{s:.5-.5*Math.cos(e*Math.PI*2),u:e}}function t(n){return Number(n).toFixed(1)}const c={skin:"#F5C6A5",skinBack:"#E3AF8C",hair:"#2B3344",top:"#14B8A6",topSleeve:"#2DD4BF",pants:"#334155",pantsBack:"#1E293B",shoe:"#F8FAFC",shoeAccent:"#14B8A6"};function T(n="g"){return`
    <defs>
      <linearGradient id="${n}-mat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.72" />
        <stop offset="100%" stop-color="#0D9488" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id="${n}-pillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96" />
        <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.92" />
      </linearGradient>
      <linearGradient id="${n}-pillow-mint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CCFBF1" />
        <stop offset="100%" stop-color="#5EEAD4" />
      </linearGradient>
      <linearGradient id="${n}-bed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2E8F0" />
        <stop offset="100%" stop-color="#94A3B8" />
      </linearGradient>
      <linearGradient id="${n}-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6B28D" />
        <stop offset="100%" stop-color="#9E7652" />
      </linearGradient>
      <linearGradient id="${n}-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8" />
        <stop offset="100%" stop-color="#818CF8" />
      </linearGradient>
      <radialGradient id="${n}-glow-engage" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${n}-glow-relax" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#38BDF8" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${n}-glow-good" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.62" />
        <stop offset="65%" stop-color="#14B8A6" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#14B8A6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${n}-glow-danger" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.7" />
        <stop offset="65%" stop-color="#EF4444" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0" />
      </radialGradient>
      <filter id="${n}-shadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.13" />
      </filter>
    </defs>
  `}function fe(n,i,e,o,a,l){const s=e-n,r=o-i,d=Math.hypot(s,r)||1,$=-r/d,u=s/d,p=n+$*a,v=i+u*a,h=e+$*l,k=o+u*l,y=e-$*l,S=o-u*l,M=n-$*a,z=i-u*a;return[`M ${t(p)} ${t(v)}`,`L ${t(h)} ${t(k)}`,`A ${t(l)} ${t(l)} 0 0 1 ${t(y)} ${t(S)}`,`L ${t(M)} ${t(z)}`,`A ${t(a)} ${t(a)} 0 0 1 ${t(p)} ${t(v)}`,"Z"].join(" ")}function w(n,i,e,o,a,l,s=c.skin){return`<path d="${fe(n,i,e,o,a,l)}" fill="${s}" stroke="none" />`}function x(n,i,e,o,a,l,s,r,d,$=c.skin){return`<g fill="${$}" stroke="none">
    <path d="${fe(n,i,e,o,s,r)}" />
    <path d="${fe(e,o,a,l,r,d)}" />
    <circle cx="${t(e)}" cy="${t(o)}" r="${t(r)}" />
  </g>`}function X(n,i,e,o,a=11,l=8.8,s=c.skin){const r=e-n,d=o-i,$=Math.hypot(r,d)||1,u=r/$,p=d/$,v=-p,h=u,k=n-u*5,y=i-p*5,S=e+u*6,M=o+p*6,z=k+v*a,_=y+h*a,$e=S+v*l,ue=M+h*l,ge=S-v*l,pe=M-h*l,he=k-v*a,ve=y-h*a,U=(k+S)*.5,ee=(y+M)*.5,N=(a+l)*.46;return`<path d="${[`M ${t(z)} ${t(_)}`,`Q ${t(U+v*N)} ${t(ee+h*N)} ${t($e)} ${t(ue)}`,`L ${t(ge)} ${t(pe)}`,`Q ${t(U-v*N)} ${t(ee-h*N)} ${t(he)} ${t(ve)}`,"Z"].join(" ")}" fill="${s}" stroke="none" />`}function Q(n,i,e,o,a=15,l=16,s=c.top,r=1){const d=e-n,$=o-i,u=Math.hypot(d,$)||1,p=d/u,v=$/u,h=-v*r,k=p*r,y=g(n,e,.46),S=g(i,o,.46),M=Math.min(a,l)*.88,z=n+h*a,_=i+k*a,$e=y+h*M,ue=S+k*M,ge=e+h*(l*1.04),pe=o+k*(l*1.04),he=e-h*(l*.96),ve=o-k*(l*.96),U=y-h*(M*.96),ee=S-k*(M*.96),N=n-h*a,Ce=i-k*a,Qe=e+p*7,Pe=o+v*7,Ge=n-p*6,De=i-v*6;return`<path d="${[`M ${t(z)} ${t(_)}`,`Q ${t($e)} ${t(ue)} ${t(ge)} ${t(pe)}`,`Q ${t(Qe)} ${t(Pe)} ${t(he)} ${t(ve)}`,`Q ${t(U)} ${t(ee)} ${t(N)} ${t(Ce)}`,`Q ${t(Ge)} ${t(De)} ${t(z)} ${t(_)}`,"Z"].join(" ")}" fill="${s}" stroke="none" />`}function L(n,i,e=0,o=1){return`
    <g transform="translate(${t(n)}, ${t(i)}) rotate(${t(e)}) scale(${o}, 1)">
      <path d="M -8 -4 C -8 -8, 4 -9, 13 -3 C 17 0, 18 5, 15 7 L -7 7 C -10 7, -10 1, -8 -4 Z" fill="${c.shoe}" stroke="#334155" stroke-width="1.2" />
      <path d="M -8 4 L 16 4 C 16 6.2, 14 7.2, 11 7.2 L -7 7.2 Z" fill="${c.shoeAccent}" />
    </g>
  `}function E(n,i,e=5.6,o=c.skin){return`<circle cx="${t(n)}" cy="${t(i)}" r="${t(e)}" fill="${o}" stroke="none" />`}function B(n,i,e,o,a="relax",l=.85,s=0,r="g"){const d=s?` transform="rotate(${t(s)} ${t(n)} ${t(i)})"`:"";return`<ellipse cx="${t(n)}" cy="${t(i)}" rx="${t(e)}" ry="${t(o)}" fill="url(#${r}-glow-${a})" opacity="${t(l)}"${d} />`}function A(n,i,e=21,o=0,a=1,l={}){const{showGaze:s=!1,gazeLen:r=84,gazeAngleDeg:d=0,gazeColor:$="var(--accent)",hairBun:u=!0}=l,p=e*.62,v=-e*.06+(d>15?1.8:d<-15?-1.5:0),h=d*Math.PI/180,k=p+Math.cos(h)*r,y=v+Math.sin(h)*r,S=s?`<line x1="${t(p)}" y1="${t(v)}" x2="${t(k)}" y2="${t(y)}" stroke="${$}" stroke-width="2" stroke-dasharray="5 4" opacity="0.9" />`:"",M=u?`<circle cx="${t(-e*.96)}" cy="${t(-e*.14)}" r="${t(e*.4)}" fill="${c.hair}" />`:"";return`
    <g transform="translate(${t(n)}, ${t(i)}) rotate(${t(o)}) scale(${a}, 1)">
      ${M}
      <!-- 얼굴 윤곽 (외곽선 없이 부드러운 턱선) -->
      <path d="M ${t(-e*.72)} ${t(e*.54)}
               C ${t(-e*1.02)} ${t(e*.05)}, ${t(-e*.92)} ${t(-e*.95)}, ${t(0)} ${t(-e*.98)}
               C ${t(e*.68)} ${t(-e*.98)}, ${t(e*.96)} ${t(-e*.48)}, ${t(e*.93)} ${t(-e*.05)}
               L ${t(e*1.07)} ${t(e*.14)}
               Q ${t(e*.94)} ${t(e*.28)} ${t(e*.87)} ${t(e*.34)}
               C ${t(e*.84)} ${t(e*.72)}, ${t(e*.54)} ${t(e*.94)}, ${t(e*.12)} ${t(e*.92)}
               C ${t(-e*.28)} ${t(e*.92)}, ${t(-e*.56)} ${t(e*.76)}, ${t(-e*.72)} ${t(e*.54)} Z"
            fill="${c.skin}" stroke="none" />
      <!-- 은은한 턱 음영 -->
      <path d="M ${t(e*.12)} ${t(e*.88)} Q ${t(e*.52)} ${t(e*.88)} ${t(e*.74)} ${t(e*.66)}"
            fill="none" stroke="rgba(160,100,70,0.22)" stroke-width="1.5" stroke-linecap="round" />
      <!-- 머리카락 -->
      <path d="M ${t(-e*.82)} ${t(e*.36)}
               C ${t(-e*1.08)} ${t(-e*.2)}, ${t(-e*.92)} ${t(-e*1.06)}, ${t(e*.06)} ${t(-e*1.05)}
               C ${t(e*.68)} ${t(-e*1.04)}, ${t(e*.98)} ${t(-e*.68)}, ${t(e*.86)} ${t(-e*.36)}
               C ${t(e*.54)} ${t(-e*.48)}, ${t(e*.12)} ${t(-e*.45)}, ${t(-e*.16)} ${t(-e*.2)}
               C ${t(-e*.32)} ${t(-e*.04)}, ${t(-e*.36)} ${t(e*.24)}, ${t(-e*.52)} ${t(e*.42)}
               Z"
            fill="${c.hair}" />
      <!-- 헤어 하이라이트 -->
      <path d="M ${t(-e*.42)} ${t(-e*.72)} Q ${t(e*.06)} ${t(-e*.86)} ${t(e*.46)} ${t(-e*.68)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
      <!-- 눈썹·눈·볼·미소 -->
      <path d="M ${t(e*.44)} ${t(-e*.26)} Q ${t(e*.62)} ${t(-e*.34)} ${t(e*.76)} ${t(-e*.25)}" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="${t(p)}" cy="${t(v)}" r="2.2" fill="#1E293B" />
      <ellipse cx="${t(e*.46)}" cy="${t(e*.22)}" rx="4" ry="2.4" fill="#F43F5E" opacity="0.22" />
      <path d="M ${t(e*.56)} ${t(e*.44)} Q ${t(e*.72)} ${t(e*.52)} ${t(e*.82)} ${t(e*.42)}" fill="none" stroke="#9A6B52" stroke-width="1.5" stroke-linecap="round" />
      <!-- 귀 -->
      <circle cx="${t(-e*.18)}" cy="${t(e*.12)}" r="3.8" fill="${c.skinBack}" />
      ${S}
    </g>
  `}function W(n=34,i=244,e=412,o=11,a="g"){return`
    <ellipse cx="${t(n+e/2)}" cy="${t(i+o+4)}" rx="${t(e*.48)}" ry="6" fill="#0F172A" opacity="0.09" />
    <rect x="${t(n)}" y="${t(i)}" width="${t(e)}" height="${t(o)}" rx="5.5" fill="url(#${a}-mat)" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.3" />
  `}function O(n,i,e,o,a=!1,l="g"){const s=a?`url(#${l}-pillow-mint)`:`url(#${l}-pillow)`,r=a?"var(--accent)":"#94A3B8";return`
    <g filter="url(#${l}-shadow)">
      <rect x="${t(n)}" y="${t(i)}" width="${t(e)}" height="${t(o)}" rx="${t(Math.min(o*.48,16))}" fill="${s}" stroke="${r}" stroke-width="1.6" />
      <path d="M ${t(n+e*.2)} ${t(i+o*.35)} Q ${t(n+e*.5)} ${t(i+o*.2)} ${t(n+e*.8)} ${t(i+o*.35)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
    </g>
  `}function F(n,i="var(--good)",e=3.2,o="5 4"){return`
    <path d="${n}" fill="none" stroke="${i}" stroke-width="${e+3}" stroke-linecap="round" opacity="0.16" />
    <path d="${n}" fill="none" stroke="${i}" stroke-width="${e}" stroke-linecap="round" stroke-dasharray="${o}" opacity="0.92" />
  `}function f(n,i,e,o="var(--text)",a="var(--bg-elevated)",l="var(--border)",s="g"){const r=Math.max(58,e.length*10.6+22);return`
    <g transform="translate(${t(n)}, ${t(i)})" filter="url(#${s}-shadow)">
      <rect x="${t(-r/2)}" y="-12" width="${t(r)}" height="24" rx="12" fill="${a}" stroke="${l}" stroke-width="1.4" />
      <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="${o}" font-family="inherit">${e}</text>
    </g>
  `}function Y(n,i,e,o,a="var(--accent)",l=2.6){const s=e-n,r=o-i,d=Math.hypot(s,r)||1,$=s/d,u=r/d,p=8.5,v=e-$*p-u*(p*.62),h=o-u*p+$*(p*.62),k=e-$*p+u*(p*.62),y=o-u*p-$*(p*.62);return`
    <g opacity="0.96">
      <line x1="${t(n)}" y1="${t(i)}" x2="${t(e-$*3)}" y2="${t(o-u*3)}" stroke="${a}" stroke-width="${l}" stroke-linecap="round" />
      <polyline points="${t(v)},${t(h)} ${t(e)},${t(o)} ${t(k)},${t(y)}" fill="none" stroke="${a}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `}function H(n,i,e=16,o="주의",a="g"){return`
    <g class="svg-pulse">
      <circle cx="${t(n)}" cy="${t(i)}" r="${t(e)}" fill="url(#${a}-glow-danger)" />
      <circle cx="${t(n)}" cy="${t(i)}" r="${t(e*.58)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${o?f(n,i-e-13,o,"var(--danger)","var(--bg-elevated)","var(--danger)",a):""}
  `}function Oe(n){const{p:e,phase:o}=R(n,6.2,"턱 당겨 유지","수평으로 뒤로"),a=204,l=158,s=204,r=236,d=g(230,205,e),$=g(124,120,e),u=e>.6?"var(--good)":"var(--engage)",p=g(218,205,e);return{svg:`
    ${T("ct")}
    <!-- 스튜디오 의자 -->
    <ellipse cx="210" cy="282" rx="92" ry="7" fill="#0F172A" opacity="0.08" />
    <path d="M 164 152 C 160 152, 158 158, 160 236 C 160 246, 166 248, 178 248 L 252 248 C 258 248, 260 242, 260 238"
      fill="none" stroke="#94A3B8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.52" />
    <line x1="176" y1="250" x2="170" y2="280" stroke="#94A3B8" stroke-width="5" stroke-linecap="round" opacity="0.58" />
    <line x1="244" y1="250" x2="250" y2="280" stroke="#94A3B8" stroke-width="5" stroke-linecap="round" opacity="0.58" />

    <!-- 이상적 수직 정렬 가이드 -->
    <line x1="205" y1="46" x2="205" y2="276" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${t(g(.35,.92,e))}" />
    ${f(205,34,"귀 · 어깨 수직 정렬선","var(--accent-text)","var(--bg-elevated)","var(--good)","ct")}

    <!-- 앉은 다리 & 운동화 (끊김 없는 일체형) -->
    ${x(s+8,r-4,282,r-2,286,276,14.5,10.5,7.2,c.pants)}
    ${L(290,276,0,1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${X(a+2,l-6,d-2,$+10,10.5,9,c.skin)}

    <!-- 목 앞쪽 힘주기 / 뒷목 이완 소프트 글로우 -->
    ${B(p+12,140,13,15,"engage",g(.18,.88,e),-6,"ct")}
    ${B(p-11,138,14,17,"relax",g(.18,.82,e),-8,"ct")}

    <!-- 상체 -->
    ${Q(s,r,a,l,15.5,16,c.top,1)}

    <!-- 척추 정렬선 -->
    ${F(`M ${s-10} ${r-4} Q ${a-12} ${l+24} ${a-6} ${l} Q ${p-9} 140 ${d-10} ${$+10}`,e>.6?"var(--good)":"var(--danger)",3)}

    <!-- 편안히 내린 팔 & 손 -->
    ${x(a+4,l+6,214,212,256,222,8.8,7,5.4,c.skin)}
    ${w(a+4,l+6,210,186,10.2,9.2,c.topSleeve)}
    ${E(258,223,5.6,c.skin)}

    <!-- 머리 -->
    ${A(d,$,21,g(7,0,e),1,{showGaze:!0,gazeLen:88,gazeColor:u})}

    <!-- 가이드 화살표 & 라벨 -->
    ${Y(280,120,238,120,"var(--accent)",2.8)}
    ${f(344,120,"수평으로 턱 당기기","var(--accent-text)","var(--bg-elevated)","var(--accent)","ct")}
    ${f(102,136,"뒷목 길어지게","var(--relax)","var(--bg-elevated)","var(--relax)","ct")}
    ${f(344,162,"목 앞쪽 살짝 힘","var(--engage)","var(--bg-elevated)","var(--engage)","ct")}
    ${f(368,208,"시선은 정면 수평!","var(--text-muted)","var(--bg-elevated)","var(--border)","ct")}
  `,phase:o}}function Ke(n){const{p:e,phase:o}=R(n,6.2,"날개뼈 조여 유지","W자로 모으기"),a=240,l=g(52,46,e),s=a-l,r=a+l,d=g(120,125,e),$=g(0,18,e),u=g(0,14,e),p=a-94+u,v=a+94-u,h=170+$,k=p-g(14,24,e),y=v+g(14,24,e),S=g(112,108,e),M=g(28,14,e),z=88;return{svg:`
    ${T("ws")}
    <!-- 뒷모습 하체(레깅스) -->
    <path d="M ${a-34} 214 L ${a+34} 214 L ${a+38} 252 L ${a-38} 252 Z" fill="${c.pants}" />

    <!-- 양팔 (어깨->팔꿈치->손 끊김 없이 연결) -->
    ${x(s,d+6,p,h,k,S,9.5,7.6,5.8,c.skin)}
    ${E(k,S-2,6,c.skin)}
    ${x(r,d+6,v,h,y,S,9.5,7.6,5.8,c.skin)}
    ${E(y,S-2,6,c.skin)}

    <!-- 짧은 자연 목 -->
    ${X(a,d,a,z+12,11,9.5,c.skin)}

    <!-- 뒷모습 상체 (필라테스 탑) -->
    <path d="M ${t(s-6)} ${t(d+2)}
             Q ${a} ${t(d-11)} ${t(r+6)} ${t(d+2)}
             C ${t(r+4)} 158, ${a+32} 188, ${a+34} 218
             L ${a-34} 218
             C ${a-32} 188, ${t(s-4)} 158, ${t(s-6)} ${t(d+2)} Z"
          fill="${c.top}" />
    <!-- 반팔 소매 -->
    ${w(s,d+6,g(s,p,.34),g(d+6,h,.34),10.8,9.6,c.topSleeve)}
    ${w(r,d+6,g(r,v,.34),g(d+6,h,.34),10.8,9.6,c.topSleeve)}

    <!-- 뒷머리 (깔끔한 올림머리) -->
    <circle cx="${a}" cy="${z}" r="22" fill="${c.hair}" />
    <circle cx="${a}" cy="${z-18}" r="9.5" fill="${c.hair}" />
    <path d="M ${a-10} ${z-15} Q ${a} ${z-21} ${a+10} ${z-15}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" />

    <!-- 중앙 척추선 & 날개뼈 모임 글로우 -->
    ${F(`M ${a} 112 L ${a} 226`,"var(--good)",2.8,"5 4")}
    ${B(a,d+34,g(42,26,e),26,"engage",g(.25,.88,e),0,"ws")}
    <path d="M ${t(a-M-16)} ${t(d+14)} Q ${t(a-M-5)} ${t(d+12)} ${t(a-M)} ${t(d+18)} L ${t(a-M-5)} ${t(d+54)} Z"
      fill="#F59E0B" opacity="${t(g(.32,.82,e))}" />
    <path d="M ${t(a+M+16)} ${t(d+14)} Q ${t(a+M+5)} ${t(d+12)} ${t(a+M)} ${t(d+18)} L ${t(a+M+5)} ${t(d+54)} Z"
      fill="#F59E0B" opacity="${t(g(.32,.82,e))}" />

    <!-- W자 가이드 점선 -->
    <polyline points="${t(k)},${t(S)} ${t(p)},${t(h)} ${a},${t(d+38)} ${t(v)},${t(h)} ${t(y)},${t(S)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${t(g(.25,.82,e))}" />

    <!-- 화살표 -->
    ${Y(a-56,d+32,a-22,d+40,"var(--engage)",2.5)}
    ${Y(a+56,d+32,a+22,d+40,"var(--engage)",2.5)}

    ${f(a,268,"등 가운데 아래쪽으로 날개뼈 모으기","var(--engage)","var(--bg-elevated)","var(--engage)","ws")}
    ${f(86,78,"어깨 으쓱 금지","var(--danger)","var(--bg-elevated)","var(--danger)","ws")}
    ${f(392,78,"손등은 뒤쪽","var(--accent-text)","var(--bg-elevated)","var(--good)","ws")}
  `,phase:o}}function He(n){const{p:e,phase:o}=R(n,6.6,"가슴 열고 유지","몸통 앞으로"),a=g(0,30,e),l=176+a*.65,s=186+a,r=126,d=s+4,$=96,u=286,p=u-9,v=132,h=u-9,k=82;return{svg:`
    ${T("dc")}
    <ellipse cx="192" cy="274" rx="108" ry="6.5" fill="#0F172A" opacity="0.09" />
    <rect x="${u}" y="26" width="26" height="248" rx="6" fill="url(#dc-wood)" stroke="#785638" stroke-width="1.5" filter="url(#dc-shadow)" />
    <line x1="${u+7}" y1="34" x2="${u+7}" y2="266" stroke="rgba(255,255,255,0.22)" stroke-width="2" />

    <!-- 뒤쪽 다리 -->
    ${x(l-4,188,138,228,122,268,12.5,9.5,6.8,c.pantsBack)}
    ${L(124,268,12,1)}

    <!-- 앞쪽 다리 (런지) -->
    ${x(l+6,188,222,226,228,268,13.5,10,7,c.pants)}
    ${L(234,268,0,1)}

    <!-- 짧은 자연 목 -->
    ${X(s,r-4,d-2,$+10,10,8.5,c.skin)}

    <!-- 상체 -->
    ${Q(l,188,s,r,14.5,15.5,c.top,1)}
    ${B(g(202,232,e),132,g(18,28,e),20,"relax",g(.28,.88,e),-12,"dc")}
    ${F(`M ${t(l-8)} 184 L ${t(s-8)} ${r}`,"var(--good)",3,"5 4")}

    <!-- 문틀에 댄 팔 -->
    ${x(s+6,r+4,p,v,h,k,8.8,7,5.4,c.skin)}
    ${w(s+6,r+4,g(s+6,p,.36),g(r+4,v,.36),9.8,8.8,c.topSleeve)}
    ${E(h,k-2,5.8,c.skin)}

    <!-- 머리 -->
    ${A(d,$,20,0,1)}

    ${Y(116,148,160,148,"var(--accent)",2.8)}
    ${f(92,120,"몸통만 천천히","var(--accent-text)","var(--bg-elevated)","var(--accent)","dc")}
    ${f(382,132,"앞가슴 시원하게 이완","var(--relax)","var(--bg-elevated)","var(--relax)","dc")}
    ${f(382,178,"허리 꺾임 주의!","var(--danger)","var(--bg-elevated)","var(--danger)","dc")}
    ${f(356,58,"문틀 / 벽","var(--text-muted)","var(--bg-elevated)","var(--border)","dc")}
  `,phase:o}}function Re(n){const{s:e}=K(n,7.6),o=Math.sin(n/7.6*Math.PI*2),a=o*21,l=Math.abs(o)<.15?"정면 복귀":o>0?"오른쪽으로 부드럽게 기울이기":"왼쪽으로 부드럽게 기울이기",s=240,r=152,d=o<-.15,$=o>.15,u=a*Math.PI/180,p=s+Math.sin(u)*31,v=r-Math.cos(u)*31,h=$?8*Math.abs(o):0,k=d?8*Math.abs(o):0;return{svg:`
    ${T("ns")}
    <!-- 편안히 내린 양팔 -->
    ${w(s-48,r+14+h,s-60,234+h,9.5,7,c.skin)}
    ${w(s+48,r+14+k,s+60,234+k,9.5,7,c.skin)}

    <!-- 짧은 자연 목 (어깨~턱 빈틈 없이 부드러운 곡선) -->
    ${X(s,r+6,p,v+10,12.5,9.5,c.skin)}

    <!-- 앞모습 상체 -->
    <path d="M ${s-50} ${t(r+8+h)}
             Q ${s} ${t(r-4)} ${s+50} ${t(r+8+k)}
             L ${s+40} 252 L ${s-40} 252 Z"
          fill="${c.top}" />
    <!-- 반팔 소매 -->
    ${w(s-48,r+12+h,s-54,r+42+h,10.8,9.6,c.topSleeve)}
    ${w(s+48,r+12+k,s+54,r+42+k,10.8,9.6,c.topSleeve)}
    <!-- 부드러운 라운드 넥라인 -->
    <path d="M ${s-16} ${t(r+4)} Q ${s} ${t(r+17)} ${s+16} ${t(r+4)}" fill="${c.skin}" />

    <!-- 늘어나는 목 옆면·승모근 은은한 글로우 -->
    ${$?B(s-24,r-1,24,15,"relax",.65+.28*e,-20,"ns"):""}
    ${d?B(s+24,r-1,24,15,"relax",.65+.28*e,20,"ns"):""}

    <!-- 앞모습 머리 -->
    <g transform="translate(${t(p)}, ${t(v)}) rotate(${t(a)})">
      <circle cx="-23" cy="3" r="4.5" fill="${c.skinBack}" />
      <circle cx="23" cy="3" r="4.5" fill="${c.skinBack}" />
      <ellipse cx="0" cy="-2" rx="26" ry="25" fill="${c.hair}" />
      <ellipse cx="0" cy="3" rx="21.5" ry="23" fill="${c.skin}" />
      <path d="M -22 -4 C -22 -21, 0 -25, 22 -4 C 13 -11, 2 -13, -6 -8 C -13 -13, -18 -9, -22 -4 Z" fill="${c.hair}" />
      <path d="M -12 -5 Q -8 -8 -4 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <path d="M 4 -5 Q 8 -8 12 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="-8" cy="1" r="2.1" fill="#1E293B" />
      <circle cx="8" cy="1" r="2.1" fill="#1E293B" />
      <ellipse cx="-13" cy="7" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.22" />
      <ellipse cx="13" cy="7" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.22" />
      <path d="M -5 11.5 Q 0 15.5 5 11.5" fill="none" stroke="#9A6B52" stroke-width="1.6" stroke-linecap="round" />
    </g>

    ${$?Y(s-76,r+26,s-76,r+72,"var(--relax)",2.8):""}
    ${d?Y(s+76,r+26,s+76,r+72,"var(--relax)",2.8):""}

    ${f(240,268,"손으로 머리 억지로 누르지 않기!","var(--danger)","var(--bg-elevated)","var(--danger)","ns")}
    ${f(92,126,"반대 어깨 내리기","var(--relax)","var(--bg-elevated)","var(--relax)","ns")}
    ${f(388,126,"고개 무게만 이용","var(--accent-text)","var(--bg-elevated)","var(--good)","ns")}
  `,phase:l}}function Ne(n){const{p:e,phase:o}=R(n,7,"편안히 호흡하며 유지","가슴·흉추 열기"),a=232,l=g(0,6,e),s=176,r=a-17-l,d=142,$=a-22;return{svg:`
    ${T("tt")}
    ${W(30,a,420,11,"tt")}

    <!-- 둥글게 만 민트 수건 롤 (목 C커브 바로 아래) -->
    <g filter="url(#tt-shadow)">
      <ellipse cx="160" cy="${a-10}" rx="15" ry="10.5" fill="url(#tt-pillow-mint)" stroke="var(--accent)" stroke-width="1.7" />
      <path d="M 154 ${a-11} A 5 4 0 1 1 166 ${a-9}" fill="none" stroke="#0F766E" stroke-width="1.5" stroke-linecap="round" />
    </g>
    ${f(158,268,"둥글게 만 수건 (낮게)","var(--accent-text)","var(--bg-elevated)","var(--accent)","tt")}

    <!-- 세운 다리 & 운동화 -->
    ${x(274,a-15,336,a-64,372,a-6,14,10.5,7.2,c.pants)}
    ${L(376,a-7,0,1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${X(s,r,d+8,$+2,8.5,7.5,c.skin)}

    <!-- 누운 몸통 -->
    ${Q(274,a-15,s,r,14.5,15.5,c.top,1)}
    ${B(200,a-26-l,34,15,"relax",g(.24,.82,e),-6,"tt")}

    <!-- 척추 C커브 가이드 -->
    ${F(`M 272 ${a-9} Q 224 ${a-14-l} ${s+2} ${r+2} Q 160 ${a-24} ${d+4} ${$+8}`,"var(--good)",3,"5 4")}

    <!-- 머리 -->
    ${A(d,$,20,-88,1)}

    <!-- 편안히 열어 둔 팔 -->
    ${w(s+6,r,s+34,r-18,8.2,6,c.skin)}
    ${E(s+37,r-20,5.2,c.skin)}

    ${Y(204,a-46-l,204,a-78-l,"var(--relax)",2.5)}
    ${f(208,116,"가슴 천천히 열리며 호흡","var(--relax)","var(--bg-elevated)","var(--relax)","tt")}
    ${f(362,126,"무릎 세워 허리 부담 ↓","var(--accent-text)","var(--bg-elevated)","var(--good)","tt")}
    ${f(92,162,"목 C커브 지지","var(--accent-text)","var(--bg-elevated)","var(--accent)","tt")}
  `,phase:o}}function je(n){const{p:e,phase:o}=R(n,6.8,"허리 힘 빼고 유지","팔꿈치로 상체 들기"),a=236,l=g(188,178,e),s=g(a-20,a-70,e),r=g(154,154,e),d=g(a-24,a-96,e),$=238,u=g(a-16,a-25,e);return{svg:`
    ${T("mk")}
    ${W(30,a,420,11,"mk")}

    <!-- 엎드린 다리 & 운동화 -->
    ${x(296,a-14,356,a-12,410,a-9,13.5,10,6.8,c.pants)}
    ${L(414,a-10,70,1)}

    <!-- 짧은 자연 목 -->
    ${X(l-4,s-6,r+8,d+8,8.5,7.5,c.skin)}

    <!-- 허리·상체 곡선 -->
    <path d="M 298 ${a-4} Q ${$+10} ${t(u+12)} ${t(l+12)} ${t(s+12)}
             L ${t(l-12)} ${t(s-10)}
             Q ${$-6} ${t(u-14)} 296 ${a-28} Z"
          fill="${c.top}" />

    ${B(262,a-22,34,18,"relax",g(.2,.85,e),0,"mk")}
    ${F(`M 296 ${a-16} Q 252 ${a-14-e*4} ${$} ${t(u-6)} Q ${t(l+18)} ${t(s-8)} ${t(l)} ${t(s-10)}`,"var(--good)",3,"5 4")}

    <!-- 팔꿈치 지지 팔 (끊김 없는 일체형) -->
    ${x(l-2,s+6,174,a-10,124,a-8,9,7,5.4,c.skin)}
    ${w(l-2,s+6,g(l-2,174,.42),g(s+6,a-10,.42),10,8.8,c.topSleeve)}
    ${E(120,a-8,5.4,c.skin)}

    <!-- 머리 -->
    ${A(r,d,20,g(-10,0,e),-1,{showGaze:!0,gazeLen:64,gazeColor:"var(--good)"})}

    ${Y(206,a-90,206,a-128,"var(--accent)",2.6)}
    ${f(154,68,"시선은 정면 · 목 길게","var(--accent-text)","var(--bg-elevated)","var(--good)","mk")}
    ${f(294,168,"허리·엉덩이 힘 완전히 빼기","var(--relax)","var(--bg-elevated)","var(--relax)","mk")}
    ${f(358,268,"골반은 매트에 닿게 유지","var(--text-muted)","var(--bg-elevated)","var(--border)","mk")}
  `,phase:o}}function qe(n){const{p:e,phase:o}=R(n,6.4,"허리 바닥 밀착 유지","반대 팔·다리 뻗기"),a=236,l=172,s=276,r=138,d=a-23,$=g(172,92,e),u=g(132,a-24,e),p=g(276,352,e),v=g(162,a-38,e),h=g(338,412,e),k=g(158,a-34,e);return{svg:`
    ${T("db")}
    ${W(30,a,420,11,"db")}

    <!-- 뒤쪽 고정 팔 & 다리 -->
    ${w(l,a-18,l,128,7.2,5.4,c.skinBack)}
    ${E(l,125,5,c.skinBack)}
    ${x(s,a-16,s+6,158,s+62,158,12.5,9.5,6.5,c.pantsBack)}
    ${L(s+64,156,-75,1)}

    <!-- 허리-바닥 밀착 글로우 -->
    ${B(234,a-10,44,14,"engage",g(.35,.88,e),0,"db")}
    <line x1="194" y1="${a-1}" x2="274" y2="${a-1}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 짧은 자연 목 (흰색 틈 없이 완벽 연결) -->
    ${X(l,a-17,r+8,d+2,8.5,7.5,c.skin)}

    <!-- 몸통 -->
    ${Q(s,a-16,l,a-17,14.5,15.5,c.top,1)}
    ${F(`M ${s} ${a-10} L ${l} ${a-10}`,"var(--good)",3,"5 4")}

    <!-- 머리 -->
    ${A(r,d,20,-88,1)}

    <!-- 앞쪽 움직이는 팔 & 다리 -->
    ${w(l,a-18,$,u,8.2,5.8,c.skin)}
    ${E($,u,5.4,c.skin)}
    ${x(s,a-16,p,v,h,k,13.5,10,6.8,c.pants)}
    ${L(h+4,k-2,g(-75,-55,e),1)}

    ${Y(146,134,98,178,"var(--accent)",2.5)}
    ${Y(342,172,392,188,"var(--accent)",2.5)}

    ${f(236,268,"허리 뒤 빈틈 없이 바닥에 밀착!","var(--engage)","var(--bg-elevated)","var(--engage)","db")}
    ${f(102,82,"반대 팔 천천히 뻗기","var(--accent-text)","var(--bg-elevated)","var(--accent)","db")}
    ${f(368,92,"허리 들뜨면 높이 올리기","var(--danger)","var(--bg-elevated)","var(--danger)","db")}
  `,phase:o}}function Ze(n){const{p:e,phase:o}=R(n,6.4,"일직선 유지","팔·다리 수평 뻗기"),a=238,l=260,s=180,r=166,d=148,$=r-10,u=g(180,90,e),p=g(a-6,r-2,e),v=g(260,376,e),h=g(a-6,r-4,e),k=g(260,320,e),y=g(a-6,r-2,e);return{svg:`
    ${T("bd")}
    ${W(30,a,420,11,"bd")}
    <line x1="88" y1="${r-2}" x2="386" y2="${r-2}" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${t(g(.3,.88,e))}" />

    <!-- 지지 팔 & 지지 다리 -->
    ${w(s,r+6,s,a-6,8,5.8,c.skinBack)}
    ${E(s,a-5,5.2,c.skinBack)}
    ${x(l,r+6,l,a-6,l+38,a-5,12.5,9,6,c.pantsBack)}

    <!-- 짧은 자연 목 -->
    ${X(s-4,r-2,d+8,$+4,8.2,7.2,c.skin)}

    <!-- 몸통 -->
    ${Q(l,r,s,r,14.5,15.5,c.top,1)}
    ${B(222,r+6,36,16,"engage",g(.25,.86,e),0,"bd")}
    ${F(`M ${l} ${r-8} L ${s} ${r-8}`,"var(--good)",3,"5 4")}

    <!-- 머리 -->
    ${A(d,$,19,42,-1)}

    <!-- 움직이는 앞팔 & 뒤다리 -->
    ${w(s-2,r+2,u,p,8.2,5.8,c.skin)}
    ${E(u,p,5.4,c.skin)}
    ${x(l+4,r+2,k,y,v,h,13,9.5,6.4,c.pants)}
    ${L(v+4,h,-68,1)}

    ${Y(132,r-36,82,r-36,"var(--accent)",2.5)}
    ${Y(318,r-36,376,r-36,"var(--accent)",2.5)}

    ${f(230,108,"머리 ~ 꼬리뼈 수평 일직선","var(--accent-text)","var(--bg-elevated)","var(--good)","bd")}
    ${f(228,268,"배·엉덩이에 힘 (허리 꺾임 금지!)","var(--engage)","var(--bg-elevated)","var(--engage)","bd")}
  `,phase:o}}function We(n){const{s:e}=K(n,6.4),o=e>.5,a=o?"들이마시며 소 자세 (가슴 열기)":"내쉬며 고양이 자세 (등 말기)",l=238,s=182,r=284,d=166,$=g(-34,18,e),u=g(70,20,e),p=150,v=g(d+4,d-16,e),h=d+$,k=o?"var(--engage)":"var(--relax)";return{svg:`
    ${T("cc")}
    ${W(30,l,420,11,"cc")}

    <!-- 지지 팔 & 다리 -->
    ${w(s,d+6,s,l-6,8.5,6,c.skin)}
    ${E(s,l-5,5.4,c.skin)}
    ${x(r,d+6,r,l-6,r+44,l-5,13,9.5,6.2,c.pants)}
    ${L(r+46,l-6,75,1)}

    <!-- 짧은 자연 목 -->
    ${X(s-4,d-1,p+8,v+4,8.5,7.2,c.skin)}

    <!-- 유연하게 휘는 등/허리 -->
    ${B((s+r)/2,h,46,20,o?"engage":"relax",.72,0,"cc")}
    <path d="M ${r} ${d} Q ${t((s+r)/2)} ${t(h)} ${s} ${d}"
      fill="none" stroke="${c.top}" stroke-width="28" stroke-linecap="round" />
    ${F(`M ${r} ${d-4} Q ${t((s+r)/2)} ${t(h-6)} ${s} ${d-4}`,k,3.4,"6 4")}

    <!-- 머리 -->
    ${A(p,v,19,u,-1)}

    ${o?Y(232,d+12,232,d+46,"var(--engage)",2.6):Y(232,d-12,232,d-54,"var(--relax)",2.6)}

    ${f(232,70,o?"소 자세: 가슴 앞으로 열기":"고양이 자세: 등 천천히 말기",k,"var(--bg-elevated)",k,"cc")}
    ${f(240,268,"허리 한 곳만 꺾지 말고 등 전체를 부드럽게","var(--text-muted)","var(--bg-elevated)","var(--border)","cc")}
  `,phase:a}}function _e(n){const{s:e}=K(n,5.8),o=e*6,a=238,l=154,s=120,r=a-23;return{svg:`
    ${T("r90")}
    ${W(26,a,428,11,"r90")}

    <!-- 모던 스툴/소파 쿠션 -->
    <g filter="url(#r90-shadow)">
      <rect x="304" y="154" width="120" height="84" rx="16" fill="url(#r90-pillow)" stroke="#94A3B8" stroke-width="1.6" />
      <rect x="312" y="162" width="104" height="16" rx="8" fill="#FFFFFF" opacity="0.55" />
    </g>
    <text x="364" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#475569" font-family="inherit">의자 · 소파 · 쿠션</text>

    <!-- 90도 직각 가이드 -->
    <path d="M 244 198 L 244 176 L 266 176" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="224" y="176" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>
    <path d="M 278 142 L 300 142 L 300 164" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="300" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>

    <!-- 허리 감압 글로우 -->
    ${B(200,a-12,50,16,"relax",.45+e*.35,0,"r90")}
    <line x1="158" y1="${a-2}" x2="246" y2="${a-2}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 낮은 베개 -->
    ${O(94,a-14,48,13,!1,"r90")}

    <!-- 짧은 자연 목 (흰색 틈 없이 완벽 연결) -->
    ${X(l,a-17,s+8,r+2,8.5,7.5,c.skin)}

    <!-- 몸통 -->
    ${Q(252,a-16,l,a-17,14.5,15.5,c.top,1)}
    <ellipse cx="206" cy="${t(a-28-o*.6)}" rx="28" ry="${t(8+o*.6)}" fill="url(#r90-glow-relax)" opacity="${t(.4+e*.35)}" />

    <!-- 머리 -->
    ${A(s,r,20,-88,1)}

    <!-- 90/90 다리 & 운동화 -->
    ${x(254,a-16,266,146,386,146,14,10.5,7,c.pants)}
    ${L(390,144,-78,1)}

    <!-- 배 위에 얹은 팔 -->
    ${w(l+6,a-18,202,a-28-o*.5,7.8,5.6,c.skin)}
    ${E(206,a-29-o*.5,5.2,c.skin)}

    ${Y(206,a-46,206,a-72-o,"var(--relax)",2.4)}
    ${f(192,112,"깊은 복식 호흡 (허리 감압)","var(--relax)","var(--bg-elevated)","var(--relax)","r90")}
    ${f(198,268,"허리가 바닥에 빈틈없이 닿아 휴식","var(--accent-text)","var(--bg-elevated)","var(--good)","r90")}
  `,phase:e>.5?"코로 천천히 들이마시기":"입으로 길게 내쉬기"}}function ye(n=234,i="g"){return`
    <g filter="url(#${i}-shadow)">
      <rect x="24" y="${n}" width="432" height="30" rx="12" fill="url(#${i}-bed)" stroke="#94A3B8" stroke-width="1.5" />
      <rect x="32" y="${n+4}" width="416" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="36" y="${n+28}" width="12" height="10" rx="3" fill="#64748B" />
      <rect x="432" y="${n+28}" width="12" height="10" rx="3" fill="#64748B" />
    </g>
  `}function me(n,i,e,o,a="g"){return`
    <g transform="translate(${t(n)}, ${t(i)}) rotate(${t(e)})" filter="url(#${a}-shadow)">
      <rect x="-7" y="-17" width="14" height="34" rx="4" fill="#0F172A" stroke="${o}" stroke-width="1.8" />
      <rect x="-4.5" y="-13.5" width="9" height="25" rx="1.5" fill="url(#${a}-screen)" opacity="0.9" />
    </g>
  `}function Ve(n){const{s:e}=K(n,4.5),o=234,a=286,l=166,s=o-26,r=138,d=o-56;return{svg:`
    ${T("pbh")}
    ${ye(o,"pbh")}

    <!-- 겹쳐 쌓은 높은 베개 2개 -->
    ${O(72,o-40,86,38,!1,"pbh")}
    ${O(80,o-62,72,30,!1,"pbh")}
    ${f(114,266,"높은 베개!","var(--danger)","var(--bg-elevated)","var(--danger)","pbh")}

    <!-- 누운 다리 -->
    ${w(a,o-15,412,o-12,13.5,8.2,c.pants)}
    ${L(416,o-12,72,1)}

    <!-- 꺾인 짧은 목 -->
    ${X(l-2,s-2,r+4,d+12,9.5,8,c.skin)}
    ${B(152,o-42,20,22,"danger",.45+e*.4,-22,"pbh")}

    <!-- 상체 -->
    ${Q(a,o-15,l,s,14.5,15.5,c.top,1)}
    ${F(`M ${a} ${o-9} L ${l+6} ${o-12} Q 152 ${o-26} ${r+2} ${d+10}`,"var(--danger)",3.8,"6 4")}

    <!-- 머리 (턱을 가슴 쪽으로 과굴곡) -->
    ${A(r,d,20,-28,1,{showGaze:!0,gazeLen:112,gazeColor:"var(--danger)"})}

    <!-- 공중에 뜬 팔 & 스마트폰 -->
    ${x(l+6,s+2,208,o-44,244,o-82,8.5,6.8,5,c.skin)}
    ${w(l+6,s+2,g(l+6,208,.42),g(s+2,o-44,.42),9.5,8.5,c.topSleeve)}
    ${E(244,o-82,5.2,c.skin)}
    ${me(250,o-86,22,"var(--danger)","pbh")}

    ${H(154,o-44,18,"경추 과굴곡!","pbh")}
    ${f(338,114,"시선 아래로 쏠림 · 목 압박 3~4배","var(--danger)","var(--bg-elevated)","var(--danger)","pbh")}
  `,phase:"높은 베개 + 목 꺾임 (X)"}}function Je(n){const{s:e}=K(n,4.5),o=234,a=296,l=176,s=o-26,r=144,d=o-48;return{svg:`
    ${T("pbs")}
    ${ye(o,"pbs")}

    <!-- 불안정 베개 -->
    ${O(88,o-28,72,28,!1,"pbs")}
    <!-- 눌리는 아래쪽 어깨 글로우 -->
    ${B(178,o-18,32,16,"danger",.5+e*.38,0,"pbs")}

    <!-- 옆으로 누운 다리 -->
    ${x(a,o-26,354,o-56,404,o-20,14,10.5,7,c.pants)}
    ${L(408,o-20,20,1)}

    <!-- 옆으로 꺾인 짧은 목 -->
    ${X(l-4,s-4,r+6,d+10,9.2,8,c.skin)}

    <!-- 상체 -->
    ${Q(a,o-26,l,s,15,16,c.top,1)}

    <!-- 비대칭 휘어진 척추 경고선 -->
    ${F(`M ${r+2} ${d+10} Q 168 ${o-22} 226 ${o-28} Q 266 ${o-30} ${a} ${o-24}`,"var(--danger)",3.6,"6 4")}

    <!-- 머리 -->
    ${A(r,d,20,-14,1,{showGaze:!0,gazeLen:108,gazeColor:"var(--danger)"})}

    <!-- 팔 & 스마트폰 -->
    ${x(l+8,s-4,218,o-46,238,o-88,8.2,6.5,5,c.skin)}
    ${w(l+8,s-4,g(l+8,218,.42),g(s-4,o-46,.42),9.4,8.2,c.topSleeve)}
    ${E(238,o-88,5.2,c.skin)}
    ${me(242,o-94,4,"var(--danger)","pbs")}

    ${H(154,o-40,16,"목 옆으로 꺾임","pbs")}
    ${H(178,o-16,15,"","pbs")}
    ${f(182,266,"한쪽 어깨 눌림 · 팔 저림","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
    ${f(338,104,"척추 비대칭 휘어짐!","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
  `,phase:"옆으로 누워 어깨 눌림 (X)"}}function Ue(n){const{s:e}=K(n,5.2),o=234,a=106,l=o-24,s=146,r=o-18,d=268,$=o-16,u=198,p=o-38,v=146,h=122;return{svg:`
    ${T("pg")}
    ${ye(o,"pg")}

    <!-- ① 낮은 목 C커브 베개 -->
    ${O(118,o-17,36,17,!0,"pg")}
    <!-- ③ 무릎 아래 베개 1개 -->
    ${O(302,o-36,58,36,!0,"pg")}

    <!-- 중립 허리 밀착선 -->
    ${B(226,o-10,44,12,"good",.35+e*.25,0,"pg")}
    <line x1="176" y1="${o-2}" x2="268" y2="${o-2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 편안히 굽힌 다리 & 운동화 -->
    ${x(d,$,332,o-40,406,o-12,13.5,10,6.8,c.pants)}
    ${L(410,o-12,20,1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${X(s,r,a+8,l+2,8.5,7.5,c.skin)}

    <!-- 상체 -->
    ${Q(d,$,s,r,14.5,15.5,c.top,1)}
    ${F(`M ${d} ${o-9} L ${s+6} ${o-11} Q 130 ${o-22} ${a+4} ${l+8}`,"var(--good)",3.2,"5 4")}

    <!-- 머리 (시선 수직 위 스마트폰) -->
    ${A(a,l,20,-88,1,{showGaze:!0,gazeLen:88,gazeColor:"var(--good)"})}

    <!-- ② 양 팔꿈치 밑 푹신한 쿠션/베개 (실제 쿠션 위에 팔꿈치가 얹힘) -->
    ${O(168,o-38,62,38,!0,"pg")}

    <!-- 팔꿈치 90~110도 굽혀 손으로 스마트폰을 눈높이 위쪽에 든 자세 -->
    ${x(s+6,r-2,u,p,v,h,8.5,6.8,5,c.skin)}
    ${w(s+6,r-2,g(s+6,u,.48),g(r-2,p,.48),9.6,8.4,c.topSleeve)}
    ${E(v,h,5.4,c.skin)}
    ${me(134,110,76,"var(--good)","pg")}

    <!-- 팔꿈치 90~110° 굽힘 보조 아크 -->
    <path d="M ${u-18} ${p-10} A 20 20 0 0 1 ${u-10} ${p-22}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2" />

    ${f(126,56,"시선 수직 위 스마트폰","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${f(266,146,"팔꿈치 90~110° 쿠션 지지","var(--relax)","var(--bg-elevated)","var(--relax)","pg")}
    ${f(102,266,"① 낮은 목 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${f(202,266,"② 팔꿈치 쿠션","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${f(334,266,"③ 무릎 아래 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
  `,phase:"3점 지지 + 팔꿈치 95° 쿠션 (O)"}}function J(n,i="g",e=!1){const s=n*Math.PI/180,r=248+Math.cos(s)*26,d=220+Math.sin(s)*26;return{frame:`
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
    <line x1="248" y1="220" x2="${t(r)}" y2="${t(d)}" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${t(r-11)}" y="${t(d-3)}" width="22" height="6" rx="3" fill="#0F172A" />
  `,px:r,py:d}}function de(n,i,e,o,a="g"){return`
    <g transform="translate(${t(n)}, ${t(i)}) rotate(${t(e)})" filter="url(#${a}-shadow)">
      <rect x="-5.5" y="-20" width="11" height="40" rx="3.2" fill="#0F172A" stroke="${o}" stroke-width="2" />
      <rect x="-3.5" y="-16.5" width="7" height="33" rx="1.5" fill="url(#${a}-screen)" opacity="0.92" />
    </g>
  `}function et(n){const e=n*150%360,{frame:o,px:a,py:l}=J(e,"bb",!1),{s}=K(n,4),r=212,d=172,$=240,u=108,p=244,v=80,h=(r+a)*.5+28,k=(d+l)*.5-12;return{svg:`
    ${T("bb")}
    <!-- 2층 침대 상단 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bb-wood)" stroke-width="5" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bb-wood)" stroke-width="6" />
    ${O(352,54,96,20,!1,"bb")}
    ${de(358,48,-16,"var(--danger)","bb")}
    ${f(402,98,"2층 침대 위 (너무 높음)","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}

    ${o}
    <!-- 페달링 다리 & 운동화 -->
    ${x(r,d,h,k,a,l,13,9.5,6.2,c.pants)}
    ${L(a+2,l-2,0,1)}

    <!-- 짧은 목 (뒤로 꺾여 과신전) -->
    ${X($-2,u-4,p-2,v+10,8.5,7.5,c.skin)}
    ${B(198,138,22,24,"danger",.35+s*.35,0,"bb")}
    ${B(242,94,16,16,"danger",.45+s*.35,0,"bb")}

    <!-- 구부정한 등 -->
    <path d="M ${r} ${d} Q 186 128 ${$} ${u}" fill="none" stroke="${c.top}" stroke-width="25" stroke-linecap="round" />
    ${F(`M ${r-6} ${d-4} Q 180 128 ${$-4} ${u} Q 244 92 ${p-4} ${v+10}`,"var(--danger)",3.6,"6 4")}

    <!-- 팔 & 손 -->
    ${w($+2,u+4,266,138,7.8,5.6,c.skin)}
    ${w($+2,u+4,g($+2,266,.42),g(u+4,138,.42),9,8,c.topSleeve)}
    ${E(266,138,5,c.skin)}

    <!-- 머리 (고개를 뒤로 젖힘) -->
    ${A(p,v,19,-28,1,{showGaze:!0,gazeLen:112,gazeColor:"var(--danger)"})}

    ${H(242,96,14,"경추 과신전!","bb")}
    ${H(194,142,14,"","bb")}
    ${f(106,134,"등 구부정 + 허리 압박","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}
  `,phase:"고개 젖힘 + 등 굽음 (X)"}}function tt(n){const e=n*150%360,{frame:o,px:a,py:l}=J(e,"bg",!1),s=212,r=172,d=228,$=108,u=228,p=78,v=(s+a)*.5+28,h=(r+l)*.5-12;return{svg:`
    ${T("bg")}
    <!-- 2층 침대 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bg-wood)" stroke-width="4.5" opacity="0.72" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bg-wood)" stroke-width="5.5" opacity="0.8" />
    <path d="M 342 74 L 342 118 L 354 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    ${de(356,114,14,"var(--good)","bg")}

    <!-- 눈높이 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="76" x2="356" y2="76" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="76" x2="348" y2="110" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="5 3" />
    <path d="M 284 76 A 48 48 0 0 1 280 90" fill="none" stroke="var(--accent)" stroke-width="2.4" />
    ${f(398,156,"눈높이 -10~15°","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${f(404,54,"하향 거치대/암","var(--text-muted)","var(--bg-elevated)","var(--border)","bg")}

    ${o}
    ${x(s,r,v,h,a,l,13,9.5,6.2,c.pants)}
    ${L(a+2,l-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${X(d,$-4,u,p+10,8.5,7.5,c.skin)}

    <!-- 골반 세워 중립 상체 -->
    ${Q(s,r,d,$,13.5,14.5,c.top,1)}
    ${F(`M ${s-6} ${r-2} L ${d-6} ${$} L ${u-3} ${p+8}`,"var(--good)",3.2,"5 4")}

    <!-- 편안히 굽힌 팔 & 손 -->
    ${x(d+2,$+6,248,128,266,138,8,6.2,4.8,c.skin)}
    ${w(d+2,$+6,g(d+2,248,.55),g($+6,128,.55),9,8,c.topSleeve)}
    ${E(266,138,5,c.skin)}

    <!-- 머리 (시선 살짝 아래) -->
    ${A(u,p,19,10,1)}

    ${f(108,120,"어깨 힘 빼기 · 등 중립","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${f(120,174,"골반 세워 앉기","var(--relax)","var(--bg-elevated)","var(--relax)","bg")}
  `,phase:"눈높이 -10~15° + 허리 중립 (O)"}}function at(n){const e=n*150%360,{frame:o,px:a,py:l}=J(e,"bcb",!0),{s}=K(n,4.2),r=210,d=172,$=242,u=114,p=256,v=90,h=(r+a)*.5+28,k=(d+l)*.5-12;return{svg:`
    ${T("bcb")}
    ${o}
    <!-- 계기판 위에 낮고 눕혀 둔 태블릿 -->
    ${de(290,120,-48,"var(--danger)","bcb")}
    ${f(368,118,"낮은 계기판 거치대","var(--danger)","var(--bg-elevated)","var(--danger)","bcb")}

    <!-- 페달링 다리 -->
    ${x(r,d,h,k,a,l,13,9.5,6.2,c.pants)}
    ${L(a+2,l-2,0,1)}

    <!-- 꺾인 짧은 목 & 굽은 등 글로우 -->
    ${X($,u-4,p-4,v+10,8.5,7.5,c.skin)}
    ${B(204,138,22,24,"danger",.35+s*.35,0,"bcb")}
    ${B(248,100,16,16,"danger",.45+s*.35,0,"bcb")}

    <!-- 구부정하게 앞으로 숙여진 등 + 말린 어깨 -->
    <path d="M ${r} ${d} Q 192 126 ${$} ${u}" fill="none" stroke="${c.top}" stroke-width="25" stroke-linecap="round" />
    ${F(`M ${r-6} ${d-4} Q 186 124 ${$-4} ${u} Q 248 98 ${p-2} ${v+8}`,"var(--danger)",3.6,"6 4")}

    <!-- 핸들에 체중을 실어 뻗은 팔 -->
    ${w($+2,u+4,266,138,8,5.6,c.skin)}
    ${w($+2,u+4,g($+2,266,.42),g(u+4,138,.42),9,8,c.topSleeve)}
    ${E(266,138,5,c.skin)}

    <!-- 고개를 앞으로 푹 숙인 머리 -->
    ${A(p,v,19,38,1,{showGaze:!0,gazeLen:46,gazeColor:"var(--danger)"})}

    ${H(252,98,14,"고개 푹 숙임!","bcb")}
    ${H(200,142,14,"","bcb")}
    ${f(106,134,"어깨 말림 · 등 구부정","var(--danger)","var(--bg-elevated)","var(--danger)","bcb")}
  `,phase:"고개 푹 숙임 + 어깨 말림 (X)"}}function nt(n){const e=n*150%360,{frame:o,px:a,py:l}=J(e,"bcg",!0),s=212,r=172,d=224,$=108,u=224,p=78,v=(s+a)*.5+28,h=(r+l)*.5-12;return{svg:`
    ${T("bcg")}
    ${o}
    <!-- 계기판 거치대 각도를 최대한 세운 태블릿 -->
    ${de(289,114,12,"var(--good)","bcg")}
    ${f(368,112,"태블릿 각도 최대 세우기","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}

    <!-- 페달링 다리 -->
    ${x(s,r,v,h,a,l,13,9.5,6.2,c.pants)}
    ${L(a+2,l-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${X(d,$-4,u,p+10,8.5,7.5,c.skin)}

    <!-- 꼿꼿이 세운 상체 -->
    ${Q(s,r,d,$,13.5,14.5,c.top,1)}
    ${F(`M ${s-6} ${r-2} L ${d-6} ${$} L ${u-3} ${p+8}`,"var(--good)",3.2,"5 4")}

    <!-- 핸들에 체중 싣지 않고 살짝 얹은 팔 -->
    ${x(d+2,$+6,246,128,266,138,8,6.2,4.8,c.skin)}
    ${w(d+2,$+6,g(d+2,246,.55),g($+6,128,.55),9,8,c.topSleeve)}
    ${E(266,138,5,c.skin)}

    <!-- 고개는 세우고 턱만 살짝 당긴 채, 눈동자(시선)만 아래로! -->
    ${A(u,p,19,6,1,{showGaze:!0,gazeLen:66,gazeAngleDeg:28,gazeColor:"var(--good)"})}

    ${f(344,72,"고개 대신 눈동자(시선)만 아래로!","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}
    ${f(114,118,"상체 꼿꼿이 · 턱 살짝 당김","var(--accent-text)","var(--bg-elevated)","var(--good)","bcg")}
    ${f(118,174,"핸들에 체중 싣지 않기","var(--relax)","var(--bg-elevated)","var(--relax)","bcg")}
  `,phase:"상체 꼿꼿이 + 시선만 아래 (O)"}}function ot(n){const e=(n%5.6+5.6)%5.6/5.6,o=e<.55?90:90+(e-.55)/.45*360,a=e<.55?"최하단(6시) 무릎 15~20° 체크!":"페달링 회전 확인",{frame:l,px:s,py:r}=J(o,"bs",!1),d=212,$=168,u=224,p=104,v=224,h=74,k=e<.55?236:(d+s)*.5+26,y=e<.55?204:($+r)*.5-10,S=e<.55;return{svg:`
    ${T("bs")}
    ${l}
    <!-- 다리 & 운동화 -->
    ${x(d,$,k,y,s,r,13.5,9.8,6.4,c.pants)}
    ${L(s+2,r-2,0,1)}

    <!-- 짧은 자연 목 -->
    ${X(u,p-4,v,h+10,8.5,7.5,c.skin)}

    <!-- 상체 & 팔 & 머리 -->
    ${Q(d,$,u,p,13.5,14.5,c.top,1)}
    ${x(u+2,p+6,246,126,266,138,7.8,6,4.8,c.skin)}
    ${w(u+2,p+6,g(u+2,246,.55),g(p+6,126,.55),8.8,7.8,c.topSleeve)}
    ${E(266,138,5,c.skin)}
    ${A(v,h,19,6,1)}

    ${S?`
      <line x1="${d}" y1="${$}" x2="${k+18}" y2="${y+28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${k}" y1="${y}" x2="${t(s)}" y2="${t(r)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${k+10} ${y+18} A 22 22 0 0 0 ${k+5} ${y+24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${B(k,y,20,20,"good",.62,0,"bs")}
      ${f(344,192,"무릎 살짝 굽힘 15~20°!","var(--accent-text)","var(--bg-elevated)","var(--good)","bs")}
    `:""}

    ${f(114,166,"안장 높이 기준점","var(--relax)","var(--bg-elevated)","var(--relax)","bs")}
    ${f(114,212,"6시 최하단 정지 체크","var(--text-muted)","var(--bg-elevated)","var(--border)","bs")}
  `,phase:a}}const st={"chin-tuck":Oe,"w-squeeze":Ke,"doorway-chest":He,"neck-side":Re,"towel-thoracic":Ne,mckenzie:je,"dead-bug":qe,"bird-dog":Ze,"cat-cow":We,"rest-9090":_e,"phone-bad-high":Ve,"phone-bad-side":Je,"phone-good":Ue,"bike-bad":et,"bike-good":tt,"bike-console-bad":at,"bike-console-good":nt,"bike-saddle":ot};let ke=null,ne=0;const Z=new Map;function it(){Z.clear()}function rt(n,i,e,o){Z.set(n,{id:n,animationKey:i,svgEl:e,phaseEl:o,elapsed:.4,playing:!0,speed:1}),Ee(Z.get(n)),ct()}function lt(n){const i=Z.get(n);return i?(i.playing=!i.playing,i.playing):!0}function dt(n){const i=Z.get(n);return i?(i.speed=i.speed===1?.5:1,i.speed):1}function Ee(n){const i=st[n.animationKey];if(!i||!n.svgEl)return;const{svg:e,phase:o}=i(n.elapsed);n.svgEl.innerHTML=e,n.phaseEl&&n.phaseEl.textContent!==o&&(n.phaseEl.textContent=o)}function Be(n){const i=ne?Math.min(.05,(n-ne)/1e3):.016;ne=n,Z.forEach(e=>{e.playing&&(e.elapsed+=i*e.speed,Ee(e))}),ke=requestAnimationFrame(Be)}function ct(){ke===null&&(ne=0,ke=requestAnimationFrame(Be))}function C(n,i=18){return`<svg width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">${{spine:'<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>',neck:'<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',back:'<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bike:'<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',soundOn:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',soundOff:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',play:'<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>',reset:'<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'}[n]||""}</svg>`}let j=null,le=!1;function $t(){if(!j&&typeof window<"u"){const n=window.AudioContext||window.webkitAudioContext;n&&(j=new n)}return j&&j.state==="suspended"&&j.resume().catch(()=>{}),j}function ut(){return le}function Le(n){return le=!!n,le}function I(n,i=.14,e=.08,o=0,a="sine"){if(le)return;const l=$t();if(!l)return;const s=l.currentTime+o,r=l.createOscillator(),d=l.createGain();r.type=a,r.frequency.setValueAtTime(n,s),d.gain.setValueAtTime(1e-4,s),d.gain.exponentialRampToValueAtTime(e,s+.02),d.gain.exponentialRampToValueAtTime(1e-4,s+i),r.connect(d),d.connect(l.destination),r.start(s),r.stop(s+i+.02)}function be(){I(523.25,.16,.08,0,"sine"),I(659.25,.2,.07,.12,"sine")}function gt(){I(587.33,.09,.055,0,"triangle")}function pt(){I(523.25,.15,.07,0,"sine"),I(659.25,.15,.07,.12,"sine"),I(783.99,.28,.08,.24,"sine")}function ht(){I(523.25,.16,.07,0,"sine"),I(659.25,.16,.07,.13,"sine"),I(783.99,.16,.07,.26,"sine"),I(1046.5,.42,.09,.4,"sine")}function vt(){I(659.25,.35,.09,0,"sine"),I(523.25,.35,.08,.28,"sine"),I(659.25,.35,.09,.65,"sine"),I(783.99,.55,.1,.95,"sine")}const Te="posture-guide-theme",Xe="posture-guide-font",Ae="posture-guide-mute",Ye="posture-guide-done";function Fe(){const n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function ft(){try{const n=JSON.parse(localStorage.getItem(Ye)||"{}");if(n.date===Fe()&&n.done)return n.done}catch{}return{}}function kt(n){localStorage.setItem(Ye,JSON.stringify({date:Fe(),done:n}))}const b={tab:"neck",theme:localStorage.getItem(Te)||"light",fontSize:localStorage.getItem(Xe)||"normal",muted:localStorage.getItem(Ae)==="1",doneToday:ft()};Le(b.muted);document.documentElement.setAttribute("data-theme",b.theme);document.documentElement.setAttribute("data-font",b.fontSize);const oe=new Map,ce=1200;let m={remaining:ce,running:!1,intervalId:null,alertShown:!1};function Ie(n){const i=Math.max(0,Math.ceil(n)),e=Math.floor(i/60),o=i%60;return`${String(e).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function bt(){oe.forEach(n=>{n.intervalId&&(clearInterval(n.intervalId),n.intervalId=null),n.running=!1})}function xe(n){return oe.has(n.id)||oe.set(n.id,{holdTotal:n.defaultHold,restTotal:n.defaultRest,setsTotal:n.defaultSets,mode:"idle",remaining:n.defaultHold,currentSet:1,running:!1,intervalId:null}),oe.get(n.id)}function q(n){const i=document.querySelector(`[data-ex-id="${n.id}"]`);if(!i)return;const e=xe(n),o=i.querySelector(".timer-digits"),a=i.querySelector(".timer-meta"),l=i.querySelector(".timer-progress-fill"),s=i.querySelector(".timer-start-btn");if(e.mode==="done")o.textContent="완료!",o.className="timer-digits is-done",a.textContent=`${e.setsTotal}세트 모두 끝냈어요`,l.style.width="100%",l.className="timer-progress-fill",s.innerHTML=`${C("reset",16)} 다시 하기`;else if(e.mode==="rest"){o.textContent=`휴식 ${e.remaining}초`,o.className="timer-digits is-rest",a.textContent=`다음 ${e.currentSet} / ${e.setsTotal} 세트 준비`;const r=(e.restTotal-e.remaining)/e.restTotal*100;l.style.width=`${Math.max(0,Math.min(100,r))}%`,l.className="timer-progress-fill is-rest",s.innerHTML=e.running?`${C("pause",16)} 일시정지`:`${C("play",16)} 이어하기`}else{o.textContent=`${e.remaining}초`,o.className="timer-digits",a.textContent=`${e.currentSet} / ${e.setsTotal} 세트 · ${e.holdTotal}초 유지`;const r=e.mode==="idle"?0:(e.holdTotal-e.remaining)/e.holdTotal*100;l.style.width=`${Math.max(0,Math.min(100,r))}%`,l.className="timer-progress-fill",s.innerHTML=e.running?`${C("pause",16)} 일시정지`:`${C("play",16)} 시작`}if(b.doneToday[n.id]){i.classList.add("is-completed");const r=i.querySelector(".done-badge");r&&(r.hidden=!1)}}function yt(n){const i=xe(n);if(i.mode==="done"){ze(n);return}if(i.running){clearInterval(i.intervalId),i.intervalId=null,i.running=!1,q(n);return}i.mode==="idle"&&(i.mode="work",i.remaining=i.holdTotal),i.running=!0,be(),q(n),i.intervalId=setInterval(()=>{i.remaining-=1,i.remaining>0&&i.remaining<=3&&gt(),i.remaining<=0&&(i.mode==="work"?i.currentSet>=i.setsTotal?(clearInterval(i.intervalId),i.intervalId=null,i.running=!1,i.mode="done",i.remaining=0,b.doneToday[n.id]=!0,kt(b.doneToday),ht(),mt()):(i.mode="rest",i.remaining=i.restTotal,i.currentSet+=1,pt()):i.mode==="rest"&&(i.mode="work",i.remaining=i.holdTotal,be())),q(n)},1e3)}function ze(n){const i=xe(n);i.intervalId&&(clearInterval(i.intervalId),i.intervalId=null),i.mode="idle",i.remaining=i.holdTotal,i.currentSet=1,i.running=!1,q(n)}function mt(){const n=document.querySelector(".progress-pill");if(!n)return;const i=b.tab==="neck"?ie:b.tab==="back"?re:null;if(!i)return;const e=i.filter(o=>b.doneToday[o.id]).length;n.innerHTML=`${C("check",16)} 오늘 완료 <strong>${e} / ${i.length}</strong>`}function D(n,i=""){return`
    <div class="anim-stage-wrap ${i}" data-stage-wrap="${n}">
      <div class="stage-top-badges">
        <span class="phase-chip" data-phase="${n}">준비 · 호흡</span>
      </div>
      <svg class="anim-svg" viewBox="0 0 480 300" data-svg="${n}" role="img" aria-label="자세 교정 움직이는 벡터 일러스트"></svg>
      <div class="stage-controls">
        <div class="stage-btn-group">
          <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${n}">
            ${C("pause",14)} 일시정지
          </button>
          <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${n}">
            1x 속도
          </button>
        </div>
        <span class="breath-hint">100% 자체 제작 벡터 모션</span>
      </div>
    </div>
  `}function xt(n){const i=!!b.doneToday[n.id];return`
    <article class="exercise-card ${i?"is-completed":""}" data-ex-id="${n.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${n.number}</span>
            <span class="diff-badge">${n.difficulty}</span>
            <span class="done-badge" ${i?"":"hidden"}>오늘 완료</span>
          </div>
          <h2 class="card-title">${n.title}</h2>
          <p class="card-sub">${n.targetTag}</p>
        </div>
      </div>

      ${D(n.id)}

      <div class="card-body">
        <ul class="points-list">
          ${n.keyPoints.map(e=>`
            <li class="point-item">
              <span class="point-tag ${e.type}">${e.label}</span>
              <span>${e.text}</span>
            </li>`).join("")}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${n.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${n.defaultHold}초</span>
              <span class="timer-meta">1 / ${n.defaultSets} 세트 · ${n.defaultHold}초 유지</span>
            </div>
            <span class="diff-badge">${n.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${n.id}">
              ${C("play",16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${n.id}" aria-label="타이머 초기화">
              ${C("reset",16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function we(){return`
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `}function Se(n,i){const e=i.filter(o=>b.doneToday[o.id]).length;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${n.fullTitle}</h1>
        <p class="section-subtitle">${n.subtitle}</p>
      </div>
      <div class="progress-pill">${C("check",16)} 오늘 완료 <strong>${e} / ${i.length}</strong></div>
    </section>
    ${we()}
    <div class="cards-grid">
      ${i.map(xt).join("")}
    </div>
  `}function wt(n){const{badCases:i,bestCase:e}=ae;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${n.fullTitle}</h1>
        <p class="section-subtitle">${n.subtitle}</p>
      </div>
    </section>
    ${we()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${i.map(o=>`
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${o.badge}</span>
            <h2 class="card-title">${o.title}</h2>
          </div>
          ${D(o.id,"is-danger")}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${o.warnings.map(a=>`<li>${a}</li>`).join("")}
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
        ${D(e.id,"is-good")}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${e.checklist.map(o=>`<li><strong>${o.title}</strong>${o.desc}</li>`).join("")}
          </ul>
          <div class="best-tip-banner">💡 ${e.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${C("bell",18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${Ie(m.remaining)}</div>
        <button type="button" class="btn-primary" style="flex:0 0 auto;" id="alarm-toggle-btn">
          ${m.running?`${C("pause",16)} 일시정지`:`${C("play",16)} 20분 시작`}
        </button>
        <button type="button" class="btn-secondary" id="alarm-reset-btn">
          ${C("reset",16)} 리셋
        </button>
      </div>
      <div class="alarm-status-msg ${m.alertShown?"is-visible":""}" id="alarm-status-msg">
        🔔 20분이 지났어요! 스마트폰을 내려놓고 턱 당기기(Chin Tuck)와 먼 곳 바라보기로 목과 눈을 쉬어 주세요.
      </div>
    </div>
  `}function Ct(n){const{badCase:i,goodCase:e,consoleBadCase:o,consoleGoodCase:a,saddleCheck:l}=P;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${n.fullTitle}</h1>
        <p class="section-subtitle">${n.subtitle}</p>
      </div>
    </section>
    ${we()}

    <div class="ox-section-label good">① 2층 침대 · 외부 거치대 높이 비교 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${i.badge}</span>
          <h2 class="card-title">${i.title}</h2>
        </div>
        ${D(i.id,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${i.warnings.map(s=>`<li>${s}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${e.badge}</span>
          <h2 class="card-title">${e.title}</h2>
        </div>
        ${D(e.id,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${e.checklist.map(s=>`<li><strong>${s.title}</strong>${s.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">② 실내자전거 자체 계기판(디스플레이) 위에 올려둘 때 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${o.badge}</span>
          <h2 class="card-title">${o.title}</h2>
        </div>
        ${D(o.id,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${o.warnings.map(s=>`<li>${s}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${a.badge}</span>
          <h2 class="card-title">${a.title}</h2>
        </div>
        ${D(a.id,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${a.checklist.map(s=>`<li><strong>${s.title}</strong>${s.desc}</li>`).join("")}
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
        ${D(l.id,"is-good")}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${l.guides.map(s=>`
              <div class="saddle-chip is-${s.status}">
                <strong>${s.status==="good"?"⭕":"⚠️"} ${s.label}</strong>
                <span>${s.desc}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `}function V(){const n=document.getElementById("alarm-clock"),i=document.getElementById("alarm-toggle-btn"),e=document.getElementById("alarm-status-msg");n&&(n.textContent=Ie(m.remaining)),i&&(i.innerHTML=m.running?`${C("pause",16)} 일시정지`:`${C("play",16)} ${m.remaining===ce?"20분 시작":"계속"}`),e&&e.classList.toggle("is-visible",m.alertShown)}function Mt(){if(m.running){clearInterval(m.intervalId),m.intervalId=null,m.running=!1,V();return}m.remaining<=0&&(m.remaining=ce),m.alertShown=!1,m.running=!0,be(),V(),m.intervalId=setInterval(()=>{m.remaining-=1,m.remaining<=0&&(clearInterval(m.intervalId),m.intervalId=null,m.remaining=0,m.running=!1,m.alertShown=!0,vt(),navigator.vibrate&&navigator.vibrate([200,120,200])),V()},1e3)}function St(){m.intervalId&&(clearInterval(m.intervalId),m.intervalId=null),m.running=!1,m.remaining=ce,m.alertShown=!1,V()}function G(n,i){const e=document.querySelector(`[data-svg="${n}"]`),o=document.querySelector(`[data-phase="${n}"]`);e&&rt(n,i,e,o)}function se(){bt(),it();const n=te.find(o=>o.id===b.tab)||te[0];let i="";b.tab==="neck"?i=Se(n,ie):b.tab==="back"?i=Se(n,re):b.tab==="phone"?i=wt(n):b.tab==="bike"&&(i=Ct(n));const e=document.getElementById("app");e.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-mark">${C("spine",22)}</div>
          <div>
            <p class="brand-title">내 목·허리 자세 교정 가이드</p>
            <p class="brand-sub">100% 자체 제작 관절 모션 일러스트 · 오프라인 지원</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn ${b.muted?"":"is-active"}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${C(b.muted?"soundOff":"soundOn",17)}
            <span>${b.muted?"음소거":"소리"}</span>
          </button>
          <button type="button" class="icon-btn ${b.fontSize==="large"?"is-active":""}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${b.fontSize==="large"?"A+":"A"}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${C(b.theme==="dark"?"sun":"moon",17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${te.map(o=>`
          <button type="button" class="tab-btn ${b.tab===o.id?"is-active":""}" data-tab="${o.id}">
            ${C(o.icon,18)}
            <span>${o.label}</span>
          </button>`).join("")}
      </nav>
    </div>

    <main class="main-content">${i}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${te.map(o=>`
        <button type="button" class="bottom-tab-btn ${b.tab===o.id?"is-active":""}" data-tab="${o.id}">
          ${C(o.icon,20)}
          <span>${o.shortLabel}</span>
        </button>`).join("")}
    </nav>
  `,b.tab==="neck"?ie.forEach(o=>{G(o.id,o.animationKey),q(o)}):b.tab==="back"?re.forEach(o=>{G(o.id,o.animationKey),q(o)}):b.tab==="phone"?(ae.badCases.forEach(o=>G(o.id,o.animationKey)),G(ae.bestCase.id,ae.bestCase.animationKey),V()):b.tab==="bike"&&(G(P.badCase.id,P.badCase.animationKey),G(P.goodCase.id,P.goodCase.animationKey),G(P.consoleBadCase.id,P.consoleBadCase.animationKey),G(P.consoleGoodCase.id,P.consoleGoodCase.animationKey),G(P.saddleCheck.id,P.saddleCheck.animationKey)),Et()}function Et(){var i,e,o,a,l;document.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-tab");r&&r!==b.tab&&(b.tab=r,se(),window.scrollTo({top:0,behavior:"smooth"}))})}),(i=document.getElementById("btn-theme"))==null||i.addEventListener("click",()=>{b.theme=b.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",b.theme),localStorage.setItem(Te,b.theme),se()}),(e=document.getElementById("btn-font"))==null||e.addEventListener("click",()=>{b.fontSize=b.fontSize==="large"?"normal":"large",document.documentElement.setAttribute("data-font",b.fontSize),localStorage.setItem(Xe,b.fontSize),se()}),(o=document.getElementById("btn-mute"))==null||o.addEventListener("click",()=>{b.muted=!ut(),Le(b.muted),localStorage.setItem(Ae,b.muted?"1":"0");const s=document.getElementById("btn-mute");s&&(s.classList.toggle("is-active",!b.muted),s.innerHTML=`${C(b.muted?"soundOff":"soundOn",17)}<span>${b.muted?"음소거":"소리"}</span>`)}),document.querySelectorAll('[data-action="toggle-play"]').forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-stage"),d=lt(r);s.classList.toggle("is-active",d),s.innerHTML=d?`${C("pause",14)} 일시정지`:`${C("play",14)} 재생`})}),document.querySelectorAll('[data-action="toggle-speed"]').forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-stage"),d=dt(r);s.classList.toggle("is-active",d===.5),s.textContent=`${d}x 속도`})});const n=[...ie,...re];document.querySelectorAll("[data-timer-start]").forEach(s=>{s.addEventListener("click",()=>{const r=n.find(d=>d.id===s.getAttribute("data-timer-start"));r&&yt(r)})}),document.querySelectorAll("[data-timer-reset]").forEach(s=>{s.addEventListener("click",()=>{const r=n.find(d=>d.id===s.getAttribute("data-timer-reset"));r&&ze(r)})}),(a=document.getElementById("alarm-toggle-btn"))==null||a.addEventListener("click",Mt),(l=document.getElementById("alarm-reset-btn"))==null||l.addEventListener("click",St)}se();
