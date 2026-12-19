(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();const q=[{id:"neck",label:"거북목·일자목",shortLabel:"거북목",fullTitle:"거북목·일자목 스트레칭",subtitle:"앞으로 빠진 고개를 제자리로 되돌리고, 굳은 가슴·뒷목 긴장을 부드럽게 풀어 줍니다.",icon:"neck"},{id:"back",label:"허리·코어",shortLabel:"허리·코어",fullTitle:"허리 운동 & 코어 강화",subtitle:"척추를 받쳐 주는 속근육(코어)을 깨우고, 눌린 허리 디스크 공간을 편안하게 열어 줍니다.",icon:"back"},{id:"phone",label:"누워서 폰 자세",shortLabel:"폰 자세",fullTitle:"누워서 스마트폰 볼 때 최선 자세",subtitle:"누워서 보는 습관이 있다면 목과 허리 부담을 최소화하는 그나마 가장 안전한 방법(O/X)을 확인하세요.",icon:"phone"},{id:"bike",label:"실내자전거·태블릿",shortLabel:"자전거",fullTitle:"실내자전거 + 2층 침대 태블릿 자세",subtitle:"고개를 뒤로 젖히지 않고 오래 탈 수 있는 태블릿 높이, 상체 정렬, 안장 높이 기준(O/X)입니다.",icon:"bike"}],V=[{id:"chin-tuck",number:"01",title:"턱 당기기 (Chin Tuck)",english:"Cervical Retraction",targetTag:"깊은 목 굴곡근 강화 · 후두하근 이완",difficulty:"기초",defaultHold:10,defaultSets:5,defaultRest:5,breath:"들이마시고, 내쉬면서 턱을 뒤로 수평 이동",animationKey:"chin-tuck",keyPoints:[{type:"engage",label:"힘 주기",text:"턱을 살짝 당겨 이중턱을 만들듯 목 앞쪽 깊은 근육에 가볍게 힘을 줍니다."},{type:"relax",label:"이완하기",text:"어깨는 아래로 툭 떨어뜨리고, 뻣뻣한 뒷목 윗부분이 길어지는 느낌을 받으세요."},{type:"align",label:"정렬 기준",text:"귀·어깨·골반이 일직선에 가까워지도록 머리를 위가 아닌 수평 뒤로 밀어 줍니다."}],caution:"고개를 아래로 숙여 턱을 가슴에 붙이지 마세요. 경추 C커브가 오히려 무너집니다. 시선은 정면 수평을 유지합니다."},{id:"w-squeeze",number:"02",title:"W자 가슴 펴기 & 견갑골 모으기",english:"Scapular Retraction (W-Pose)",targetTag:"중·하부 승모근 강화 · 앞가슴 이완",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:8,breath:"내쉬면서 팔꿈치를 등 뒤 아래로 조이기",animationKey:"w-squeeze",keyPoints:[{type:"engage",label:"힘 주기",text:"양쪽 날개뼈(견갑골)를 등 가운데 아래쪽으로 부드럽게 모아 줍니다."},{type:"relax",label:"이완하기",text:"말린 어깨 앞쪽과 쇄골 아래 가슴 근육을 시원하게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"팔이 영문자 W 모양이 되도록 유지하고, 손등이 뒤쪽을 향하게 돌립니다."}],caution:"어깨를 귀 쪽으로 으쓱 올리거나 허리를 과하게 앞으로 꺾어 배를 내밀지 마세요. 갈비뼈는 살짝 닫아 둡니다."},{id:"doorway-chest",number:"03",title:"문틀/벽 가슴 근육 스트레칭",english:"Doorway Pectoral Stretch",targetTag:"대흉근·소흉근 이완 · 굽은 등 교정",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:8,breath:"깊게 호흡하며 가슴 앞쪽을 천천히 열기",animationKey:"doorway-chest",keyPoints:[{type:"relax",label:"이완하기",text:"팔꿈치를 어깨보다 살짝 낮게 벽·문틀에 대고, 몸통만 앞쪽으로 천천히 이동합니다."},{type:"engage",label:"힘 주기",text:"배에 살짝 힘을 주어 허리가 꺾이지 않게 상체 기둥을 단단히 잡습니다."},{type:"align",label:"정렬 기준",text:"한쪽씩 20초, 또는 양쪽 동시에 가슴 앞쪽이 기분 좋게 당길 정도만 늘려 줍니다."}],caution:"어깨 앞쪽에 찌르는 통증이 있거나 저림이 오면 즉시 멈추세요. 팔을 지나치게 높게 올리거나 허리만 젖히지 마세요."},{id:"neck-side",number:"04",title:"목 옆면 & 상부 승모근 늘리기",english:"Upper Trapezius Stretch",targetTag:"목 옆면·상부 승모근 이완",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:6,breath:"천천히 길게 내쉬며 반대쪽 어깨 내리기",animationKey:"neck-side",keyPoints:[{type:"relax",label:"이완하기",text:"반대쪽 어깨가 올라오지 않도록 의자 밑이나 바닥 쪽으로 편안하게 내려 둡니다."},{type:"relax",label:"부드럽게",text:"귀가 어깨에 살짝 가까워진다는 느낌으로 고개 무게만큼만 자연스럽게 기울입니다."},{type:"align",label:"정렬 기준",text:"시선은 정면을 바라보고, 좌우 번갈아 20초씩 호흡하며 긴장을 풀어 줍니다."}],caution:"손으로 머리를 억지로 꾹 누르거나 반동을 주지 마세요. 손은 올려놓기만 하거나 아예 내려놓고 수행하는 것이 안전합니다."},{id:"towel-thoracic",number:"05",title:"누워서 수건 말아 목 뒤에 대고 흉추 펴기",english:"Towel Roll Thoracic Extension",targetTag:"경추 C커브 회복 · 흉추(등) 신전",difficulty:"휴식형",defaultHold:30,defaultSets:3,defaultRest:10,breath:"복식 호흡으로 가슴과 갈비뼈가 넓어지게 숨쉬기",animationKey:"towel-thoracic",keyPoints:[{type:"align",label:"정렬 기준",text:"수건을 둥글게 말아 목 뒤(경추)의 오목한 C커브 위치에 부드럽게 받칩니다."},{type:"relax",label:"이완하기",text:"양팔은 손바닥이 하늘을 보도록 편안히 벌려 등 윗부분(흉추)과 가슴을 펴 줍니다."},{type:"engage",label:"힘 주기",text:"무릎을 세워 허리가 바닥에서 과하게 들뜨지 않도록 아랫배를 가볍게 유지합니다."}],caution:"수건을 너무 두껍고 딱딱하게 말아 목을 꺾지 마세요. 어지럼증이나 팔 저림이 생기면 바로 수건 높이를 낮추거나 중단하세요."}],J=[{id:"mckenzie",number:"01",title:"맥켄지 허리 신전 (팔꿈치 지지)",english:"McKenzie Extension on Elbows",targetTag:"요추 전만 회복 · 디스크 후방 압박 완화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"숨을 편하게 내쉬며 허리 근육 힘을 완전히 풀기",animationKey:"mckenzie",keyPoints:[{type:"align",label:"정렬 기준",text:"엎드린 상태에서 어깨 바로 아래 팔꿈치를 대고 상체만 부드럽게 들어 올립니다."},{type:"relax",label:"이완하기",text:"엉덩이와 허리 뒷부분에 힘을 빼고 골반이 매트에 묵직하게 닿아 있게 합니다."},{type:"engage",label:"힘 주기",text:"팔로 바닥을 가볍게 밀어 어깨가 귀 쪽으로 파묻히지 않게 목을 길게 유지합니다."}],caution:"허리가 찌릿하거나 엉덩이·다리로 저림이 내려가면 즉시 낮추고 중단하세요. 고개만 뒤로 젖히거나 무리하게 팔을 끝까지 펴지 마세요."},{id:"dead-bug",number:"02",title:"데드버그 (Dead Bug)",english:"Core Anti-Extension Drill",targetTag:"복횡근·코어 강화 · 허리 안정화",difficulty:"중급",defaultHold:20,defaultSets:3,defaultRest:12,breath:"팔다리를 뻗을 때 입으로 후- 길게 내쉬기",animationKey:"dead-bug",keyPoints:[{type:"engage",label:"힘 주기",text:"배꼽을 등 쪽으로 가볍게 당겨 허리 뒤 공간이 바닥에 딱 붙도록 유지합니다."},{type:"align",label:"정렬 기준",text:"반대쪽 팔과 다리를 천천히 동시에 뻗고, 허리가 들뜨지 않는 범위까지만 내려갑니다."},{type:"relax",label:"이완하기",text:"목과 어깨에는 힘을 빼고, 뒤통수가 바닥에 편안하게 놓이도록 턱을 살짝 당깁니다."}],caution:"다리를 내릴 때 허리가 바닥에서 아치형으로 들뜨면 절대 안 됩니다. 들뜨기 시작하면 다리를 더 높게 뻗으세요."},{id:"bird-dog",number:"03",title:"버드독 (Bird-Dog)",english:"Quadruped Spinal Stability",targetTag:"척추기립근·둔근·코어 협응 강화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"내쉬며 팔·다리를 앞뒤로 길게 뻗어 균형 잡기",animationKey:"bird-dog",keyPoints:[{type:"engage",label:"힘 주기",text:"배와 엉덩이에 고르게 힘을 주어 몸통이 좌우로 흔들리지 않게 단단히 고정합니다."},{type:"align",label:"정렬 기준",text:"머리부터 꼬리뼈까지 직선을 유지하며, 손끝과 발끝을 위가 아닌 앞뒤로 멀리 뻗습니다."},{type:"relax",label:"이완하기",text:"시선은 손 사이 매트를 바라보며 목 뒤가 꺾이지 않게 편안히 둡니다."}],caution:"다리를 높이 차올리려고 허리를 아래로 푹 꺾지 마세요. 골반이 옆으로 열리지 않게 두 엉덩이 높이를 나란히 맞춥니다."},{id:"cat-cow",number:"04",title:"고양이-소 자세 (Cat-Cow)",english:"Spinal Flexion & Extension Flow",targetTag:"척추 분절 가동성 · 등·허리 긴장 완화",difficulty:"기초",defaultHold:30,defaultSets:3,defaultRest:8,breath:"들이마시며 소 자세(가슴 열기) · 내쉬며 고양이 자세(등 말기)",animationKey:"cat-cow",keyPoints:[{type:"relax",label:"이완하기",text:"숨을 내쉴 때 손으로 바닥을 밀며 등 전체를 둥근 아치 모양으로 천천히 끌어올립니다."},{type:"engage",label:"힘 주기",text:"들이마실 때는 배꼽을 가볍게 내리면서 가슴을 앞으로 부드럽게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"어깨 아래 손목, 골반 아래 무릎이 오도록 네 발 기기 자세에서 부드럽게 반복합니다."}],caution:"허리 한 부분만 툭 꺾지 말고 등(흉추)과 골반을 함께 움직이세요. 허리 디스크 급성 통증이 있다면 굽히는 폭을 줄입니다."},{id:"rest-9090",number:"05",title:"90/90 허리 감압 휴식 자세",english:"90/90 Psoas Relief Position",targetTag:"요추 압박 해소 · 장요근 이완",difficulty:"휴식형",defaultHold:60,defaultSets:2,defaultRest:15,breath:"느리고 깊은 복식 호흡으로 허리 긴장을 바닥에 녹이기",animationKey:"rest-9090",keyPoints:[{type:"align",label:"정렬 기준",text:"의자·소파·쿠션 위에 종아리를 올려 엉덩이와 무릎 각도가 모두 90도가 되게 합니다."},{type:"relax",label:"이완하기",text:"허리 전체가 바닥에 빈틈없이 닿으며 체중과 중력의 부담이 자연스럽게 빠져나갑니다."},{type:"relax",label:"호흡 팁",text:"양손을 배 위에 얹고 숨이 배까지 깊게 들어왔다 나가는 것을 느끼며 쉬세요."}],caution:"다리 저림이 심해지면 의자 높이를 조절하거나 무릎 아래 쿠션을 더 받치세요. 일어날 때는 바로 꺾지 말고 옆으로 돌아서 일어납니다."}],N={badCases:[{id:"phone-bad-high-pillow",badge:"❌ 최악의 자세 1",title:"높은 베개에 목만 꺾고 아래 내려다보기",animationKey:"phone-bad-high",warnings:["목뼈가 심하게 앞으로 꺾여(과굴곡) 디스크 압력이 평소의 3~4배까지 증가합니다.","턱을 가슴 쪽으로 짓누르면 거북목·일자목이 빠르게 악화됩니다.","어깨와 팔꿈치가 허공에 떠서 손목과 상부 승모근이 쉽게 뭉칩니다."]},{id:"phone-bad-side",badge:"❌ 최악의 자세 2",title:"옆으로 누워 고개 꺾고 한쪽 어깨 눌리기",animationKey:"phone-bad-side",warnings:["아래쪽 어깨가 체중에 짓눌려 회전근개 통증과 팔 저림이 생깁니다.","목과 척추가 옆으로 휘어진(비대칭 측굴) 상태로 오래 굳어집니다.","양눈과 화면 거리가 달라 눈의 피로와 시력 불균형까지 유발합니다."]}],bestCase:{id:"phone-best",badge:"⭕ 그나마 최선의 자세",title:"목·팔꿈치·무릎 3점 지지 + 시선 수직 위 보기",animationKey:"phone-good",checklist:[{title:"낮은 베개로 목 C커브만 받치기",desc:"뒤통수보다 목 뒤 오목한 공간이 자연스럽게 채워지도록 낮은 베개나 말은 수건을 댑니다."},{title:"양 팔꿈치 밑 쿠션 받치기 + 수직 위",desc:"팔꿈치를 쿠션·베개로 받쳐 손목 꺾임 없이 스마트폰을 눈높이 바로 위 수직 위치에 듭니다."},{title:"무릎 아래 베개 1개 끼우기",desc:"무릎이 살짝 굽혀지면서 허리(요추)가 바닥에서 들뜨지 않고 편안하게 밀착됩니다."}],tip:"누워서 보는 자세는 아무리 잘 맞춰도 오래 하면 부담이 쌓입니다. 아래 20분 휴식 알람으로 꼭 중간에 목과 눈을 쉬어 주세요!"}},D={badCase:{id:"bike-bad",badge:"❌ 나쁜 자세",title:"2층 침대 높은 태블릿 + 고개 젖힘 & 굽은 등",animationKey:"bike-bad",warnings:["시선이 위를 향하면서 뒷목이 찌그러지는 경추 과신전 상태가 지속됩니다.","등이 구부정하게 말리고 골반이 뒤로 누워 허리 디스크 압박이 커집니다.","어깨가 올라가고 팔에 체중이 쏠려 목·어깨·손목이 동시에 뻐근해집니다."]},goodCase:{id:"bike-good",badge:"⭕ 바른 자세",title:"눈높이보다 10~15° 아래 태블릿 + 허리 중립",animationKey:"bike-good",checklist:[{title:"태블릿 위치: 눈높이보다 10~15° 아래",desc:"2층 침대 난간보다 내려오는 집게 거치대/암이나 별도 스탠드를 사용해 시선을 살짝 아래로 둡니다."},{title:"골반 세워 허리 중립 유지",desc:"엉덩이 뼈(좌골)가 안장에 고르게 닿도록 골반을 세우고, 등이 말리지 않게 척추를 곧게 펴세요."},{title:"어깨 힘 빼기 + 팔꿈치 살짝 굽힘",desc:"핸들을 꽉 쥐지 말고 가볍게 얹어 어깨와 목이 편안하게 내려가게 합니다."}]},saddleCheck:{id:"bike-saddle",badge:"📏 안장 높이 체크",title:"페달 최하단(6시)에서 무릎이 15~20° 살짝 구부러짐",animationKey:"bike-saddle",guides:[{status:"good",label:"적정 높이 (15~20°)",desc:"발뒤꿈치나 앞꿈치를 페달에 얹어 최하단에 왔을 때 무릎이 완전히 펴지지 않고 살짝 구부러집니다."},{status:"warn",label:"너무 낮음 (35° 이상)",desc:"무릎 앞쪽(슬개골) 압박이 커져 관절 통증이 생기고 페달 효율이 떨어집니다."},{status:"warn",label:"너무 높음 (0~5°)",desc:"페달을 밟을 때마다 골반이 좌우로 들썩이며 허리 통증을 유발합니다."}]}},u=(o,i,t)=>o+(i-o)*t;function dt(o){return o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2}function G(o,i=6.2,t="유지",r="동작 수행"){const a=(o%i+i)%i/i;return a<.22?{p:0,phase:"준비 · 호흡"}:a<.45?{p:dt((a-.22)/.23),phase:r}:a<.78?{p:1,phase:t}:{p:1-dt((a-.78)/.22),phase:"천천히 복귀"}}function P(o,i=5.2){const t=(o%i+i)%i/i;return{s:.5-.5*Math.cos(t*Math.PI*2),u:t}}function e(o){return Number(o).toFixed(1)}function S(o="g"){return`
    <defs>
      <linearGradient id="${o}-skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FCE2CC" />
        <stop offset="100%" stop-color="#E6B692" />
      </linearGradient>
      <linearGradient id="${o}-hair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3B4254" />
        <stop offset="100%" stop-color="#1E2430" />
      </linearGradient>
      <linearGradient id="${o}-top" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stop-color="#2DD4BF" />
        <stop offset="55%" stop-color="#0D9488" />
        <stop offset="100%" stop-color="#0F766E" />
      </linearGradient>
      <linearGradient id="${o}-top-soft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#5EEAD4" />
        <stop offset="100%" stop-color="#14B8A6" />
      </linearGradient>
      <linearGradient id="${o}-pants" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#1E293B" />
      </linearGradient>
      <linearGradient id="${o}-pants-back" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#334155" />
        <stop offset="100%" stop-color="#172030" />
      </linearGradient>
      <linearGradient id="${o}-mat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#0D9488" stop-opacity="0.35" />
      </linearGradient>
      <linearGradient id="${o}-pillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.9" />
      </linearGradient>
      <linearGradient id="${o}-pillow-mint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CCFBF1" />
        <stop offset="100%" stop-color="#5EEAD4" />
      </linearGradient>
      <linearGradient id="${o}-bed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2E8F0" />
        <stop offset="100%" stop-color="#94A3B8" />
      </linearGradient>
      <linearGradient id="${o}-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6B28D" />
        <stop offset="100%" stop-color="#9E7652" />
      </linearGradient>
      <linearGradient id="${o}-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8" />
        <stop offset="100%" stop-color="#818CF8" />
      </linearGradient>
      <radialGradient id="${o}-glow-engage" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.72" />
        <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${o}-glow-relax" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72" />
        <stop offset="65%" stop-color="#38BDF8" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${o}-glow-good" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.65" />
        <stop offset="65%" stop-color="#14B8A6" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#14B8A6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${o}-glow-danger" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.75" />
        <stop offset="65%" stop-color="#EF4444" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0" />
      </radialGradient>
      <filter id="${o}-shadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#0F172A" flood-opacity="0.14" />
      </filter>
    </defs>
  `}function c(o,i,t,r,a,l,n,s="rgba(15,23,42,0.16)"){const d=t-o,p=r-i,f=Math.hypot(d,p)||1,$=-p/f,v=d/f,k=o+$*a,x=i+v*a,L=t+$*l,I=r+v*l,F=t-$*l,lt=r-v*l,xt=o-$*a,wt=i-v*a;return`<path d="${[`M ${e(k)} ${e(x)}`,`L ${e(L)} ${e(I)}`,`A ${e(l)} ${e(l)} 0 0 1 ${e(F)} ${e(lt)}`,`L ${e(xt)} ${e(wt)}`,`A ${e(a)} ${e(a)} 0 0 1 ${e(k)} ${e(x)}`,"Z"].join(" ")}" fill="${n}" stroke="${s}" stroke-width="1.2" stroke-linejoin="round" />`}function M(o,i,t=0,r=1){return`
    <g transform="translate(${e(o)}, ${e(i)}) rotate(${e(t)}) scale(${r}, 1)">
      <path d="M -9 -4 C -9 -8, 4 -9, 13 -3 C 18 0, 19 5, 16 7 L -8 7 C -11 7, -11 1, -9 -4 Z" fill="#F8FAFC" stroke="#334155" stroke-width="1.4" />
      <path d="M -9 4 L 17 4 C 17 6.5, 15 7.5, 12 7.5 L -8 7.5 Z" fill="#0D9488" />
    </g>
  `}function w(o,i,t=6.2,r="g"){return`<circle cx="${e(o)}" cy="${e(i)}" r="${e(t)}" fill="url(#${r}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.1" />`}function C(o,i,t,r,a="relax",l=.85,n=0,s="g"){const d=n?` transform="rotate(${e(n)} ${e(o)} ${e(i)})"`:"";return`<ellipse cx="${e(o)}" cy="${e(i)}" rx="${e(t)}" ry="${e(r)}" fill="url(#${s}-glow-${a})" opacity="${e(l)}"${d} />`}function B(o,i,t=22,r=0,a=1,l=!1,n=82,s="var(--accent)",d="g"){const p=l?`<line x1="${e(t*.65)}" y1="${e(-2)}" x2="${e(t*.65+n)}" y2="${e(-2)}" stroke="${s}" stroke-width="2" stroke-dasharray="5 4" opacity="0.88" />`:"";return`
    <g transform="translate(${e(o)}, ${e(i)}) rotate(${e(r)}) scale(${a}, 1)">
      <!-- 뒤쪽 포니테일/머리 볼륨 -->
      <circle cx="${e(-t*.98)}" cy="${e(-t*.12)}" r="${e(t*.42)}" fill="url(#${d}-hair)" />
      <!-- 얼굴 윤곽 -->
      <path d="M ${e(-t*.72)} ${e(t*.52)}
               C ${e(-t*1.02)} ${e(t*.05)}, ${e(-t*.92)} ${e(-t*.95)}, ${e(0)} ${e(-t*.98)}
               C ${e(t*.68)} ${e(-t*.98)}, ${e(t*.96)} ${e(-t*.48)}, ${e(t*.94)} ${e(-t*.05)}
               L ${e(t*1.08)} ${e(t*.14)}
               Q ${e(t*.95)} ${e(t*.28)} ${e(t*.88)} ${e(t*.34)}
               C ${e(t*.86)} ${e(t*.72)}, ${e(t*.56)} ${e(t*.94)}, ${e(t*.12)} ${e(t*.92)}
               C ${e(-t*.28)} ${e(t*.92)}, ${e(-t*.56)} ${e(t*.76)}, ${e(-t*.72)} ${e(t*.52)} Z"
            fill="url(#${d}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.3" />
      <!-- 머리카락 (부드러운 앞머리 & 옆선) -->
      <path d="M ${e(-t*.82)} ${e(t*.36)}
               C ${e(-t*1.08)} ${e(-t*.2)}, ${e(-t*.92)} ${e(-t*1.06)}, ${e(t*.06)} ${e(-t*1.05)}
               C ${e(t*.68)} ${e(-t*1.04)}, ${e(t*.98)} ${e(-t*.68)}, ${e(t*.86)} ${e(-t*.36)}
               C ${e(t*.54)} ${e(-t*.48)}, ${e(t*.12)} ${e(-t*.45)}, ${e(-t*.16)} ${e(-t*.2)}
               C ${e(-t*.32)} ${e(-t*.04)}, ${e(-t*.36)} ${e(t*.24)}, ${e(-t*.52)} ${e(t*.42)}
               Z"
            fill="url(#${d}-hair)" />
      <!-- 헤어 하이라이트 -->
      <path d="M ${e(-t*.45)} ${e(-t*.72)} Q ${e(t*.05)} ${e(-t*.88)} ${e(t*.48)} ${e(-t*.68)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.2" stroke-linecap="round" />
      <!-- 눈 & 눈썹 & 볼터치 & 미소 -->
      <path d="M ${e(t*.44)} ${e(-t*.26)} Q ${e(t*.62)} ${e(-t*.34)} ${e(t*.76)} ${e(-t*.25)}" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="${e(t*.62)}" cy="${e(-t*.06)}" r="2.2" fill="#1E293B" />
      <ellipse cx="${e(t*.46)}" cy="${e(t*.22)}" rx="4.2" ry="2.6" fill="#F43F5E" opacity="0.22" />
      <path d="M ${e(t*.56)} ${e(t*.44)} Q ${e(t*.72)} ${e(t*.52)} ${e(t*.82)} ${e(t*.42)}" fill="none" stroke="#9A6B52" stroke-width="1.5" stroke-linecap="round" />
      <!-- 귀 -->
      <circle cx="${e(-t*.18)}" cy="${e(t*.12)}" r="4.2" fill="url(#${d}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.1" />
      ${p}
    </g>
  `}function R(o=34,i=244,t=412,r=11,a="g"){return`
    <ellipse cx="${e(o+t/2)}" cy="${e(i+r+4)}" rx="${e(t*.48)}" ry="6" fill="#0F172A" opacity="0.09" />
    <rect x="${e(o)}" y="${e(i)}" width="${e(t)}" height="${e(r)}" rx="5.5" fill="url(#${a}-mat)" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.3" />
  `}function X(o,i,t,r,a=!1,l="g"){const n=a?`url(#${l}-pillow-mint)`:`url(#${l}-pillow)`,s=a?"var(--accent)":"#94A3B8";return`
    <g filter="url(#${l}-shadow)">
      <rect x="${e(o)}" y="${e(i)}" width="${e(t)}" height="${e(r)}" rx="${e(Math.min(r*.48,16))}" fill="${n}" stroke="${s}" stroke-width="1.6" />
      <path d="M ${e(o+t*.2)} ${e(i+r*.35)} Q ${e(o+t*.5)} ${e(i+r*.2)} ${e(o+t*.8)} ${e(i+r*.35)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
    </g>
  `}function A(o,i="var(--good)",t=3.2,r="5 4"){return`
    <path d="${o}" fill="none" stroke="${i}" stroke-width="${t+3}" stroke-linecap="round" opacity="0.18" />
    <path d="${o}" fill="none" stroke="${i}" stroke-width="${t}" stroke-linecap="round" stroke-dasharray="${r}" opacity="0.95" />
  `}function y(o,i,t=4.2,r="var(--accent)"){return`
    <circle cx="${e(o)}" cy="${e(i)}" r="${e(t+3.4)}" fill="${r}" opacity="0.2" />
    <circle cx="${e(o)}" cy="${e(i)}" r="${e(t)}" fill="#FFFFFF" stroke="${r}" stroke-width="2.4" />
  `}function g(o,i,t,r="var(--text)",a="var(--bg-elevated)",l="var(--border)",n="g"){const s=Math.max(58,t.length*10.6+22);return`
    <g transform="translate(${e(o)}, ${e(i)})" filter="url(#${n}-shadow)">
      <rect x="${e(-s/2)}" y="-12" width="${e(s)}" height="24" rx="12" fill="${a}" stroke="${l}" stroke-width="1.4" />
      <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="${r}" font-family="inherit">${t}</text>
    </g>
  `}function E(o,i,t,r,a="var(--accent)",l=2.6){const n=t-o,s=r-i,d=Math.hypot(n,s)||1,p=n/d,f=s/d,$=8.5,v=t-p*$-f*($*.62),k=r-f*$+p*($*.62),x=t-p*$+f*($*.62),L=r-f*$-p*($*.62);return`
    <g opacity="0.96">
      <line x1="${e(o)}" y1="${e(i)}" x2="${e(t-p*3)}" y2="${e(r-f*3)}" stroke="${a}" stroke-width="${l}" stroke-linecap="round" />
      <polyline points="${e(v)},${e(k)} ${e(t)},${e(r)} ${e(x)},${e(L)}" fill="none" stroke="${a}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `}function z(o,i,t=16,r="주의",a="g"){return`
    <g class="svg-pulse">
      <circle cx="${e(o)}" cy="${e(i)}" r="${e(t)}" fill="url(#${a}-glow-danger)" />
      <circle cx="${e(o)}" cy="${e(i)}" r="${e(t*.58)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${r?g(o,i-t-13,r,"var(--danger)","var(--bg-elevated)","var(--danger)",a):""}
  `}function Ct(o){const{p:t,phase:r}=G(o,6.2,"턱 당겨 유지","수평으로 뒤로"),a=204,l=166,n=202,s=236,d=u(246,206,t),p=u(94,88,t),f=t>.6?"var(--good)":"var(--engage)",$=u(228,205,t);return{svg:`
    ${S("ct")}
    <!-- 모던 스튜디오 의자 -->
    <ellipse cx="210" cy="282" rx="92" ry="7" fill="#0F172A" opacity="0.08" />
    <path d="M 164 152 C 160 152, 158 158, 160 236 C 160 246, 166 248, 178 248 L 252 248 C 258 248, 260 242, 260 238"
      fill="none" stroke="#94A3B8" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" />
    <line x1="176" y1="250" x2="170" y2="280" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round" opacity="0.6" />
    <line x1="244" y1="250" x2="250" y2="280" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round" opacity="0.6" />

    <!-- 이상적 수직 정렬 가이드 -->
    <line x1="205" y1="42" x2="205" y2="276" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${e(u(.32,.92,t))}" />
    ${g(205,34,"귀 · 어깨 수직 정렬선","var(--accent-text)","var(--bg-elevated)","var(--good)","ct")}

    <!-- 앉은 다리 & 운동화 -->
    ${c(n+8,s-4,282,s-2,15,11,"url(#ct-pants)")}
    ${c(282,s-2,286,276,10.5,7.5,"url(#ct-pants)")}
    ${M(290,276,0,1)}

    <!-- 상체 (부드러운 운동복 실루엣) -->
    <path d="M ${n-18} ${s+4}
             C ${n-22} ${l+24}, ${a-20} ${l-8}, ${a} ${l-12}
             C ${a+20} ${l-10}, ${a+22} ${l+24}, ${n+18} ${s+4} Z"
          fill="url(#ct-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#ct-shadow)" />

    <!-- 목 -->
    ${c(a+2,l-10,d-4,p+18,9.5,8.2,"url(#ct-skin)")}

    <!-- 근육 하이라이트 (목 앞쪽 힘주기 / 뒷목 이완) -->
    ${C($+13,132,14,22,"engage",u(.18,.92,t),-6,"ct")}
    ${C($-12,126,15,24,"relax",u(.16,.85,t),-8,"ct")}

    <!-- 척추 곡선 -->
    ${A(`M ${n-11} ${s-4} Q ${a-14} ${l+22} ${a-7} ${l-2} Q ${$-10} 134 ${d-12} ${p+10}`,t>.6?"var(--good)":"var(--danger)",3.2)}

    <!-- 편안히 내린 팔 & 손 -->
    ${c(a+4,l+6,214,214,9.5,7.5,"url(#ct-top-soft)")}
    ${c(214,214,256,224,7.2,5.5,"url(#ct-skin)")}
    ${w(259,225,5.8,"ct")}

    <!-- 머리 -->
    ${B(d,p,24,u(8,0,t),1,!0,90,f,"ct")}
    ${y(d-4,p+3,3.8,t>.6?"var(--good)":"var(--engage)")}
    ${y(a,l,4.2,"var(--good)")}

    <!-- 가이드 화살표 & 라벨 -->
    ${E(284,92,242,92,"var(--accent)",2.8)}
    ${g(346,92,"수평으로 턱 당기기","var(--accent-text)","var(--bg-elevated)","var(--accent)","ct")}
    ${g(102,124,"뒷목 길어지게","var(--relax)","var(--bg-elevated)","var(--relax)","ct")}
    ${g(346,142,"목 앞쪽 살짝 힘","var(--engage)","var(--bg-elevated)","var(--engage)","ct")}
    ${g(368,206,"시선은 정면 수평!","var(--text-muted)","var(--bg-elevated)","var(--border)","ct")}
  `,phase:r}}function Mt(o){const{p:t,phase:r}=G(o,6.2,"날개뼈 조여 유지","W자로 모으기"),a=240,l=u(56,48,t),n=a-l,s=a+l,d=u(118,125,t),p=u(0,20,t),f=u(0,14,t),$=a-98+f,v=a+98-f,k=172+p,x=$-u(14,26,t),L=v+u(14,26,t),I=u(112,108,t),F=u(30,15,t);return{svg:`
    ${S("ws")}
    <!-- 뒷모습 하체(레깅스 윗부분) -->
    <path d="M ${a-38} 214 L ${a+38} 214 L ${a+42} 252 L ${a-42} 252 Z" fill="url(#ws-pants)" />

    <!-- 뒷모습 상체 (운동복 탱크/티셔츠) -->
    <path d="M ${e(n-6)} ${e(d+2)}
             Q ${a} ${e(d-14)} ${e(s+6)} ${e(d+2)}
             C ${e(s+4)} 158, ${a+36} 188, ${a+38} 218
             L ${a-38} 218
             C ${a-36} 188, ${e(n-4)} 158, ${e(n-6)} ${e(d+2)} Z"
          fill="url(#ws-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.3" filter="url(#ws-shadow)" />

    <!-- 목 & 뒷머리 (깔끔한 올림머리/단발) -->
    ${c(a,92,a,114,9,10.5,"url(#ws-skin)")}
    <circle cx="${a}" cy="70" r="24" fill="url(#ws-hair)" filter="url(#ws-shadow)" />
    <circle cx="${a}" cy="52" r="10.5" fill="url(#ws-hair)" />
    <path d="M ${a-12} 54 Q ${a} 48 ${a+12} 54" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" />

    <!-- 중앙 척추선 -->
    ${A(`M ${a} 102 L ${a} 226`,"var(--good)",2.8,"5 4")}

    <!-- 날개뼈(견갑골) 모임 하이라이트 -->
    ${C(a,d+34,u(44,28,t),28,"engage",u(.25,.9,t),0,"ws")}
    <path d="M ${e(a-F-18)} ${e(d+14)} Q ${e(a-F-6)} ${e(d+12)} ${e(a-F)} ${e(d+18)} L ${e(a-F-6)} ${e(d+56)} Z"
      fill="#F59E0B" opacity="${e(u(.32,.86,t))}" />
    <path d="M ${e(a+F+18)} ${e(d+14)} Q ${e(a+F+6)} ${e(d+12)} ${e(a+F)} ${e(d+18)} L ${e(a+F+6)} ${e(d+56)} Z"
      fill="#F59E0B" opacity="${e(u(.32,.86,t))}" />

    <!-- W자 가이드 점선 -->
    <polyline points="${e(x)},${e(I)} ${e($)},${e(k)} ${a},${e(d+38)} ${e(v)},${e(k)} ${e(L)},${e(I)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${e(u(.25,.82,t))}" />

    <!-- 양팔 (테이퍼드 해부학 팔 + 손) -->
    ${c(n,d+6,$,k,10.5,8.2,"url(#ws-skin)")}
    ${c($,k,x,I,8,6,"url(#ws-skin)")}
    ${w(x,I-2,6.5,"ws")}
    ${c(s,d+6,v,k,10.5,8.2,"url(#ws-skin)")}
    ${c(v,k,L,I,8,6,"url(#ws-skin)")}
    ${w(L,I-2,6.5,"ws")}

    <!-- 소매 캡 -->
    ${c(n,d+6,u(n,$,.36),u(d+6,k,.36),11.5,10,"url(#ws-top-soft)")}
    ${c(s,d+6,u(s,v,.36),u(d+6,k,.36),11.5,10,"url(#ws-top-soft)")}

    ${y($,k,4,"var(--accent)")}
    ${y(v,k,4,"var(--accent)")}

    <!-- 화살표 -->
    ${E(a-56,d+32,a-22,d+40,"var(--engage)",2.5)}
    ${E(a+56,d+32,a+22,d+40,"var(--engage)",2.5)}

    ${g(a,266,"등 가운데 아래쪽으로 날개뼈 모으기","var(--engage)","var(--bg-elevated)","var(--engage)","ws")}
    ${g(86,74,"어깨 으쓱 금지","var(--danger)","var(--bg-elevated)","var(--danger)","ws")}
    ${g(392,74,"손등은 뒤쪽","var(--accent-text)","var(--bg-elevated)","var(--good)","ws")}
  `,phase:r}}function Et(o){const{p:t,phase:r}=G(o,6.6,"가슴 열고 유지","몸통 앞으로"),a=u(0,30,t),l=172+a*.65,n=186+a,s=118,d=n+6,p=72,f=286,$=f-9,v=128,k=f-9,x=74;return{svg:`
    ${S("dc")}
    <!-- 바닥 그림자 & 우드 문틀 -->
    <ellipse cx="192" cy="274" rx="108" ry="6.5" fill="#0F172A" opacity="0.09" />
    <rect x="${f}" y="26" width="26" height="248" rx="6" fill="url(#dc-wood)" stroke="#785638" stroke-width="1.5" filter="url(#dc-shadow)" />
    <line x1="${f+7}" y1="34" x2="${f+7}" y2="266" stroke="rgba(255,255,255,0.22)" stroke-width="2" />

    <!-- 뒤쪽 다리 -->
    ${c(l-4,184,138,228,13,10,"url(#dc-pants-back)")}
    ${c(138,228,122,268,9.5,7,"url(#dc-pants-back)")}
    ${M(124,268,12,1)}

    <!-- 앞쪽 다리 (런지 자세) -->
    ${c(l+6,184,222,224,14,10.5,"url(#dc-pants)")}
    ${c(222,224,228,268,10,7.2,"url(#dc-pants)")}
    ${M(234,268,0,1)}

    <!-- 앞가슴 스트레칭 글로우 -->
    ${C(u(208,240,t),124,u(20,32,t),22,"relax",u(.3,.92,t),-12,"dc")}

    <!-- 상체 -->
    <path d="M ${e(l-15)} 188 C ${e(l-18)} 152, ${e(n-17)} ${s}, ${e(n)} ${s-8}
             C ${e(n+18)} ${s-6}, ${e(n+18)} 148, ${e(l+15)} 188 Z"
          fill="url(#dc-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#dc-shadow)" />
    ${A(`M ${e(l-8)} 182 L ${e(n-8)} ${s}`,"var(--good)",3,"5 4")}

    <!-- 목 & 머리 -->
    ${c(n,s-6,d-2,p+18,8.5,7.5,"url(#dc-skin)")}
    ${B(d,p,21,0,1,!1,0,"","dc")}

    <!-- 문틀에 댄 팔 -->
    ${c(n+6,s+4,$,v,9.2,7.4,"url(#dc-top-soft)")}
    ${c($,v,k,x,7.2,5.6,"url(#dc-skin)")}
    ${w(k,x-2,6,"dc")}
    ${y($,v,4,"var(--accent)")}
    ${y(n+6,s+4,4,"var(--relax)")}

    ${E(118,146,162,146,"var(--accent)",2.8)}
    ${g(92,118,"몸통만 천천히","var(--accent-text)","var(--bg-elevated)","var(--accent)","dc")}
    ${g(382,128,"앞가슴 시원하게 이완","var(--relax)","var(--bg-elevated)","var(--relax)","dc")}
    ${g(382,174,"허리 꺾임 주의!","var(--danger)","var(--bg-elevated)","var(--danger)","dc")}
    ${g(356,58,"문틀 / 벽","var(--text-muted)","var(--bg-elevated)","var(--border)","dc")}
  `,phase:r}}function St(o){const{s:t}=P(o,7.6),r=Math.sin(o/7.6*Math.PI*2),a=r*22,l=Math.abs(r)<.15?"정면 복귀":r>0?"오른쪽으로 부드럽게 기울이기":"왼쪽으로 부드럽게 기울이기",n=240,s=152,d=r<-.15,p=r>.15,f=a*Math.PI/180,$=n+Math.sin(f)*44,v=s-12-Math.cos(f)*44,k=p?9*Math.abs(r):0,x=d?9*Math.abs(r):0;return{svg:`
    ${S("ns")}
    <!-- 앞모습 상체 -->
    <path d="M ${n-52} ${e(s+8+k)}
             Q ${n} ${e(s-10)} ${n+52} ${e(s+8+x)}
             L ${n+42} 252 L ${n-42} 252 Z"
          fill="url(#ns-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#ns-shadow)" />
    <!-- 넥라인 디테일 -->
    <path d="M ${n-18} ${e(s+2)} Q ${n} ${e(s+18)} ${n+18} ${e(s+2)}" fill="url(#ns-skin)" />

    <!-- 편안히 내린 양팔 -->
    ${c(n-50,s+14+k,n-64,232+k,10.5,7.5,"url(#ns-skin)")}
    ${c(n+50,s+14+x,n+64,232+x,10.5,7.5,"url(#ns-skin)")}
    ${c(n-50,s+14+k,n-56,s+46+k,11.5,10,"url(#ns-top-soft)")}
    ${c(n+50,s+14+x,n+56,s+46+x,11.5,10,"url(#ns-top-soft)")}

    <!-- 늘어나는 승모근·목 옆면 소프트 글로우 -->
    ${p?C(n-28,s-4,28,18,"relax",.65+.3*t,-22,"ns"):""}
    ${d?C(n+28,s-4,28,18,"relax",.65+.3*t,22,"ns"):""}

    <!-- 목 -->
    ${c(n,s+4,$,v+16,10,8.8,"url(#ns-skin)")}

    <!-- 앞모습 머리 (부드러운 헤어 & 친근한 표정) -->
    <g transform="translate(${e($)}, ${e(v)}) rotate(${e(a)})" filter="url(#ns-shadow)">
      <!-- 귀 -->
      <circle cx="-25" cy="3" r="5" fill="url(#ns-skin)" />
      <circle cx="25" cy="3" r="5" fill="url(#ns-skin)" />
      <!-- 뒷머리 볼륨 -->
      <ellipse cx="0" cy="-2" rx="28" ry="27" fill="url(#ns-hair)" />
      <!-- 얼굴 -->
      <ellipse cx="0" cy="3" rx="23" ry="25" fill="url(#ns-skin)" />
      <!-- 부드러운 앞머리 -->
      <path d="M -24 -4 C -24 -22, 0 -27, 24 -4 C 14 -12, 2 -14, -6 -9 C -14 -14, -20 -10, -24 -4 Z" fill="url(#ns-hair)" />
      <!-- 눈·눈썹·볼·미소 -->
      <path d="M -13 -5 Q -9 -8 -5 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <path d="M 5 -5 Q 9 -8 13 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="-9" cy="1" r="2.2" fill="#1E293B" />
      <circle cx="9" cy="1" r="2.2" fill="#1E293B" />
      <ellipse cx="-14" cy="7" rx="4" ry="2.4" fill="#F43F5E" opacity="0.24" />
      <ellipse cx="14" cy="7" rx="4" ry="2.4" fill="#F43F5E" opacity="0.24" />
      <path d="M -5 12 Q 0 16 5 12" fill="none" stroke="#9A6B52" stroke-width="1.7" stroke-linecap="round" />
    </g>

    ${p?E(n-78,s+26,n-78,s+72,"var(--relax)",2.8):""}
    ${d?E(n+78,s+26,n+78,s+72,"var(--relax)",2.8):""}

    ${g(240,268,"손으로 머리 억지로 누르지 않기!","var(--danger)","var(--bg-elevated)","var(--danger)","ns")}
    ${g(92,126,"반대 어깨 내리기","var(--relax)","var(--bg-elevated)","var(--relax)","ns")}
    ${g(388,126,"고개 무게만 이용","var(--accent-text)","var(--bg-elevated)","var(--good)","ns")}
  `,phase:l}}function Tt(o){const{p:t,phase:r}=G(o,7,"편안히 호흡하며 유지","가슴·흉추 열기"),a=232,l=u(0,7,t);return{svg:`
    ${S("tt")}
    ${R(30,a,420,11,"tt")}

    <!-- 둥글게 만 민트 수건 롤 -->
    <g filter="url(#tt-shadow)">
      <ellipse cx="146" cy="${a-11}" rx="18" ry="12" fill="url(#tt-pillow-mint)" stroke="var(--accent)" stroke-width="1.8" />
      <path d="M 139 ${a-12} A 6 4.5 0 1 1 153 ${a-10}" fill="none" stroke="#0F766E" stroke-width="1.6" stroke-linecap="round" />
    </g>
    ${g(146,268,"둥글게 만 수건 (낮게)","var(--accent-text)","var(--bg-elevated)","var(--accent)","tt")}

    <!-- 세운 다리 & 운동화 -->
    ${c(272,a-14,336,a-64,15,11,"url(#tt-pants)")}
    ${c(336,a-64,372,a-6,10.5,7.5,"url(#tt-pants)")}
    ${M(376,a-7,0,1)}

    <!-- 누운 몸통 -->
    ${c(272,a-15,178,a-18-l,16,15,"url(#tt-top)")}
    ${C(200,a-28-l,38,16,"relax",u(.25,.85,t),-6,"tt")}

    <!-- 목 & C커브 -->
    ${c(176,a-20-l,130,a-20,8,7.5,"url(#tt-skin)")}
    ${A(`M 272 ${a-9} Q 224 ${a-14-l} 180 ${a-14-l} Q 150 ${a-26} 124 ${a-14}`,"var(--good)",3.2,"5 4")}

    <!-- 머리 -->
    ${B(106,a-23,22,-88,1,!1,0,"","tt")}

    <!-- 편안히 열어 둔 팔 -->
    ${c(186,a-16-l,212,a-34-l,8.5,6.2,"url(#tt-skin)")}
    ${w(215,a-36-l,5.5,"tt")}
    ${y(146,a-23,4,"var(--good)")}

    ${E(204,a-46-l,204,a-78-l,"var(--relax)",2.5)}
    ${g(208,116,"가슴 천천히 열리며 호흡","var(--relax)","var(--bg-elevated)","var(--relax)","tt")}
    ${g(362,126,"무릎 세워 허리 부담 ↓","var(--accent-text)","var(--bg-elevated)","var(--good)","tt")}
    ${g(92,164,"목 C커브 지지","var(--accent-text)","var(--bg-elevated)","var(--accent)","tt")}
  `,phase:r}}function Bt(o){const{p:t,phase:r}=G(o,6.8,"허리 힘 빼고 유지","팔꿈치로 상체 들기"),a=236,l=u(188,174,t),n=u(a-20,a-76,t),s=u(136,134,t),d=u(a-24,a-108,t),p=238,f=u(a-16,a-26,t);return{svg:`
    ${S("mk")}
    ${R(30,a,420,11,"mk")}

    <!-- 엎드린 다리 & 운동화 -->
    ${c(296,a-14,356,a-12,14,10.5,"url(#mk-pants)")}
    ${c(356,a-12,410,a-9,10,7,"url(#mk-pants)")}
    ${M(414,a-10,70,1)}

    <!-- 허리·상체 곡선 (운동복) -->
    <path d="M 298 ${a-4} Q ${p+10} ${e(f+12)} ${e(l+12)} ${e(n+12)}
             L ${e(l-12)} ${e(n-10)}
             Q ${p-6} ${e(f-14)} 296 ${a-28} Z"
          fill="url(#mk-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#mk-shadow)" />

    ${C(262,a-22,34,18,"relax",u(.2,.88,t),0,"mk")}
    ${A(`M 296 ${a-16} Q 252 ${a-14-t*4} ${p} ${e(f-6)} Q ${e(l+20)} ${e(n-8)} ${e(l)} ${e(n-10)}`,"var(--good)",3.2,"5 4")}

    <!-- 팔꿈치 지지 팔 -->
    ${c(l-4,n+6,172,a-10,9.5,7.5,"url(#mk-top-soft)")}
    ${c(172,a-10,122,a-8,7.2,5.5,"url(#mk-skin)")}
    ${w(118,a-8,5.5,"mk")}

    <!-- 목 & 머리 -->
    ${c(l-6,n-8,s+12,d+12,8.2,7.2,"url(#mk-skin)")}
    ${B(s,d,21,u(-12,0,t),-1,!0,64,"var(--good)","mk")}
    ${y(172,a-10,4,"var(--engage)")}
    ${y(l,n,4,"var(--good)")}

    ${E(204,a-96,204,a-134,"var(--accent)",2.6)}
    ${g(148,66,"시선은 정면 · 목 길게","var(--accent-text)","var(--bg-elevated)","var(--good)","mk")}
    ${g(292,168,"허리·엉덩이 힘 완전히 빼기","var(--relax)","var(--bg-elevated)","var(--relax)","mk")}
    ${g(358,268,"골반은 매트에 닿게 유지","var(--text-muted)","var(--bg-elevated)","var(--border)","mk")}
  `,phase:r}}function At(o){const{p:t,phase:r}=G(o,6.4,"허리 바닥 밀착 유지","반대 팔·다리 뻗기"),a=236,l=162,n=278,s=u(162,86,t),d=u(132,a-24,t),p=u(278,352,t),f=u(162,a-38,t),$=u(338,412,t),v=u(158,a-34,t);return{svg:`
    ${S("db")}
    ${R(30,a,420,11,"db")}

    <!-- 뒤쪽 고정 팔 & 고정 다리 -->
    ${c(l,a-18,l,128,7.5,5.5,"url(#db-skin)")}
    ${w(l,125,5,"db")}
    ${c(n,a-16,n+6,158,12.5,9.5,"url(#db-pants-back)")}
    ${c(n+6,158,n+62,158,9,6.5,"url(#db-pants-back)")}
    ${M(n+64,156,-75,1)}

    <!-- 허리-바닥 밀착 글로우 -->
    ${C(236,a-10,44,14,"engage",u(.35,.9,t),0,"db")}
    <line x1="194" y1="${a-1}" x2="274" y2="${a-1}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${c(n,a-15,l,a-17,16,15,"url(#db-top)")}
    ${A(`M ${n} ${a-10} L ${l} ${a-10}`,"var(--good)",3,"5 4")}

    <!-- 머리 -->
    ${B(122,a-24,21,-88,1,!1,0,"","db")}

    <!-- 앞쪽 움직이는 팔 & 다리 -->
    ${c(l,a-18,s,d,8.5,6,"url(#db-skin)")}
    ${w(s,d,5.4,"db")}
    ${c(n,a-16,p,f,13.5,10,"url(#db-pants)")}
    ${c(p,f,$,v,9.5,6.8,"url(#db-pants)")}
    ${M($+4,v-2,u(-75,-55,t),1)}

    ${y(l,a-18,4,"var(--accent)")}
    ${y(n,a-16,4,"var(--accent)")}

    ${E(140,134,94,178,"var(--accent)",2.5)}
    ${E(342,172,392,188,"var(--accent)",2.5)}

    ${g(236,268,"허리 뒤 빈틈 없이 바닥에 밀착!","var(--engage)","var(--bg-elevated)","var(--engage)","db")}
    ${g(102,82,"반대 팔 천천히 뻗기","var(--accent-text)","var(--bg-elevated)","var(--accent)","db")}
    ${g(368,92,"허리 들뜨면 높이 올리기","var(--danger)","var(--bg-elevated)","var(--danger)","db")}
  `,phase:r}}function Ft(o){const{p:t,phase:r}=G(o,6.4,"일직선 유지","팔·다리 수평 뻗기"),a=238,l=258,n=176,s=166,d=u(176,86,t),p=u(a-6,s-2,t),f=u(258,376,t),$=u(a-6,s-4,t),v=u(258,320,t),k=u(a-6,s-2,t);return{svg:`
    ${S("bd")}
    ${R(30,a,420,11,"bd")}
    <line x1="88" y1="${s-2}" x2="386" y2="${s-2}" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${e(u(.3,.88,t))}" />

    <!-- 지지 팔 & 지지 다리 -->
    ${c(n,s+6,n,a-6,8.2,6,"url(#bd-skin)")}
    ${w(n,a-5,5.5,"bd")}
    ${c(l,s+6,l,a-6,12.5,9,"url(#bd-pants-back)")}
    ${c(l,a-6,l+38,a-5,8.5,6,"url(#bd-pants-back)")}

    <!-- 몸통 -->
    ${c(l,s,n,s,15.5,15,"url(#bd-top)")}
    ${C(222,s+6,36,16,"engage",u(.25,.88,t),0,"bd")}
    ${A(`M ${l} ${s-8} L ${n} ${s-8}`,"var(--good)",3.2,"5 4")}

    <!-- 목 & 머리 -->
    ${c(n-6,s-4,142,s-12,8,7,"url(#bd-skin)")}
    ${B(132,s-16,19,42,-1,!1,0,"","bd")}

    <!-- 움직이는 앞팔 & 뒤다리 -->
    ${c(n-2,s+2,d,p,8.5,6,"url(#bd-skin)")}
    ${w(d,p,5.5,"bd")}
    ${c(l+4,s+2,v,k,13,9.5,"url(#bd-pants)")}
    ${c(v,k,f,$,9,6.5,"url(#bd-pants)")}
    ${M(f+4,$,-68,1)}

    ${y(n,s,4,"var(--good)")}
    ${y(l,s,4,"var(--good)")}

    ${E(128,s-36,78,s-36,"var(--accent)",2.5)}
    ${E(318,s-36,376,s-36,"var(--accent)",2.5)}

    ${g(230,108,"머리 ~ 꼬리뼈 수평 일직선","var(--accent-text)","var(--bg-elevated)","var(--good)","bd")}
    ${g(228,268,"배·엉덩이에 힘 (허리 꺾임 금지!)","var(--engage)","var(--bg-elevated)","var(--engage)","bd")}
  `,phase:r}}function Lt(o){const{s:t}=P(o,6.4),r=t>.5,a=r?"들이마시며 소 자세 (가슴 열기)":"내쉬며 고양이 자세 (등 말기)",l=238,n=178,s=286,d=166,p=u(-34,18,t),f=u(74,22,t),$=u(d+2,d-22,t),v=d+p,k=r?"var(--engage)":"var(--relax)";return{svg:`
    ${S("cc")}
    ${R(30,l,420,11,"cc")}

    <!-- 지지 팔 & 다리 -->
    ${c(n,d+6,n,l-6,8.8,6.2,"url(#cc-skin)")}
    ${w(n,l-5,5.5,"cc")}
    ${c(s,d+6,s,l-6,13.5,9.5,"url(#cc-pants)")}
    ${c(s,l-6,s+44,l-5,8.8,6.2,"url(#cc-pants)")}
    ${M(s+46,l-6,75,1)}

    <!-- 유연하게 휘는 등/허리 -->
    ${C((n+s)/2,v,48,22,r?"engage":"relax",.72,0,"cc")}
    <path d="M ${s} ${d} Q ${e((n+s)/2)} ${e(v)} ${n} ${d}"
      fill="none" stroke="url(#cc-top)" stroke-width="29" stroke-linecap="round" filter="url(#cc-shadow)" />
    ${A(`M ${s} ${d-4} Q ${e((n+s)/2)} ${e(v-6)} ${n} ${d-4}`,k,3.6,"6 4")}

    <!-- 목 & 머리 -->
    ${c(n-6,d-2,140,$+6,8,7,"url(#cc-skin)")}
    ${B(132,$,20,f,-1,!1,0,"","cc")}
    ${y(n,d,4,"var(--good)")}
    ${y(s,d,4,"var(--good)")}
    ${y((n+s)/2,v-6,4.5,k)}

    ${r?E(232,d+12,232,d+46,"var(--engage)",2.6):E(232,d-12,232,d-54,"var(--relax)",2.6)}

    ${g(232,70,r?"소 자세: 가슴 앞으로 열기":"고양이 자세: 등 천천히 말기",k,"var(--bg-elevated)",k,"cc")}
    ${g(240,268,"허리 한 곳만 꺾지 말고 등 전체를 부드럽게","var(--text-muted)","var(--bg-elevated)","var(--border)","cc")}
  `,phase:a}}function It(o){const{s:t}=P(o,5.8),r=t*6,a=238;return{svg:`
    ${S("r90")}
    ${R(26,a,428,11,"r90")}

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
    ${C(196,a-12,52,16,"relax",.45+t*.35,0,"r90")}
    <line x1="150" y1="${a-2}" x2="244" y2="${a-2}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 낮은 베개 & 머리 -->
    ${X(72,a-14,48,13,!1,"r90")}
    <!-- 몸통 -->
    ${c(250,a-15,138,a-16,15.5,15,"url(#r90-top)")}
    <ellipse cx="204" cy="${e(a-28-r*.6)}" rx="28" ry="${e(8+r*.6)}" fill="url(#r90-glow-relax)" opacity="${e(.4+t*.35)}" />
    ${B(98,a-25,21,-88,1,!1,0,"","r90")}

    <!-- 90/90 다리 & 운동화 -->
    ${c(252,a-16,266,146,14.5,11,"url(#r90-pants)")}
    ${c(266,146,386,146,10.5,7.2,"url(#r90-pants)")}
    ${M(390,144,-78,1)}
    ${y(252,a-16,4,"var(--good)")}
    ${y(266,146,4,"var(--good)")}

    <!-- 배 위에 얹은 팔 -->
    ${c(148,a-18,196,a-28-r*.5,8,5.8,"url(#r90-skin)")}
    ${w(200,a-29-r*.5,5.2,"r90")}

    ${E(204,a-46,204,a-72-r,"var(--relax)",2.4)}
    ${g(188,112,"깊은 복식 호흡 (허리 감압)","var(--relax)","var(--bg-elevated)","var(--relax)","r90")}
    ${g(196,268,"허리가 바닥에 빈틈없이 닿아 휴식","var(--accent-text)","var(--bg-elevated)","var(--good)","r90")}
  `,phase:t>.5?"코로 천천히 들이마시기":"입으로 길게 내쉬기"}}function ot(o=236,i="g"){return`
    <g filter="url(#${i}-shadow)">
      <rect x="24" y="${o}" width="432" height="30" rx="12" fill="url(#${i}-bed)" stroke="#94A3B8" stroke-width="1.5" />
      <rect x="32" y="${o+4}" width="416" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="36" y="${o+28}" width="12" height="10" rx="3" fill="#64748B" />
      <rect x="432" y="${o+28}" width="12" height="10" rx="3" fill="#64748B" />
    </g>
  `}function rt(o,i,t,r,a="g"){return`
    <g transform="translate(${e(o)}, ${e(i)}) rotate(${e(t)})" filter="url(#${a}-shadow)">
      <rect x="-7" y="-17" width="14" height="34" rx="4" fill="#0F172A" stroke="${r}" stroke-width="1.8" />
      <rect x="-4.5" y="-13.5" width="9" height="25" rx="1.5" fill="url(#${a}-screen)" opacity="0.88" />
    </g>
  `}function Xt(o){const{s:t}=P(o,4.5),r=234;return{svg:`
    ${S("pbh")}
    ${ot(r,"pbh")}

    <!-- 겹쳐 쌓은 높은 베개 2개 -->
    ${X(64,r-40,86,40,!1,"pbh")}
    ${X(72,r-64,72,32,!1,"pbh")}
    ${g(106,266,"높은 베개!","var(--danger)","var(--bg-elevated)","var(--danger)","pbh")}

    <!-- 누운 다리 & 상체 -->
    ${c(292,r-14,412,r-11,13.5,8.5,"url(#pbh-pants)")}
    ${M(416,r-12,72,1)}
    ${c(292,r-15,166,r-18,15.5,14.5,"url(#pbh-top)")}

    <!-- 심하게 꺾인 목 & 빨간 경고선 -->
    ${c(162,r-22,132,r-66,8.5,7.5,"url(#pbh-skin)")}
    ${C(150,r-44,22,26,"danger",.45+t*.42,-22,"pbh")}
    ${A(`M 290 ${r-9} L 172 ${r-11} Q 146 ${r-22} 128 ${r-66}`,"var(--danger)",4,"6 4")}

    <!-- 머리 (턱을 가슴으로 꺾어 아래 내려다봄) -->
    ${B(132,r-82,22,-26,1,!0,124,"var(--danger)","pbh")}

    <!-- 공중에 뜬 팔 & 스마트폰 -->
    ${c(172,r-22,212,r-44,8.5,6.8,"url(#pbh-top-soft)")}
    ${c(212,r-44,248,r-86,6.5,5,"url(#pbh-skin)")}
    ${w(248,r-86,5.2,"pbh")}
    ${rt(254,r-90,22,"var(--danger)","pbh")}

    ${z(154,r-46,19,"경추 과굴곡!","pbh")}
    ${g(338,118,"시선 아래로 쏠림 · 목 압박 3~4배","var(--danger)","var(--bg-elevated)","var(--danger)","pbh")}
  `,phase:"높은 베개 + 목 꺾임 (X)"}}function Yt(o){const{s:t}=P(o,4.5),r=234;return{svg:`
    ${S("pbs")}
    ${ot(r,"pbs")}

    <!-- 비대칭 휘어진 척추 경고선 -->
    ${A("M 122 146 Q 160 192 222 184 Q 282 176 346 198","var(--danger)",4,"6 4")}

    <!-- 불안정 베개 -->
    ${X(68,r-30,74,30,!1,"pbs")}
    <!-- 눌리는 아래쪽 어깨 글로우 -->
    ${C(178,r-18,34,18,"danger",.5+t*.4,0,"pbs")}

    <!-- 옆으로 누운 다리 & 상체 -->
    ${c(304,r-26,356,r-56,14,10.5,"url(#pbs-pants)")}
    ${c(356,r-56,404,r-20,10,7.2,"url(#pbs-pants)")}
    ${M(408,r-20,20,1)}
    ${c(176,r-26,304,r-26,16,15.5,"url(#pbs-top)")}

    <!-- 꺾인 목 & 머리 -->
    ${c(168,r-34,128,r-68,8.5,7.5,"url(#pbs-skin)")}
    ${B(120,r-82,22,-16,1,!0,120,"var(--danger)","pbs")}

    <!-- 팔 & 스마트폰 -->
    ${c(186,r-38,224,r-54,8.5,6.5,"url(#pbs-top-soft)")}
    ${c(224,r-54,242,r-96,6.2,5,"url(#pbs-skin)")}
    ${w(242,r-96,5.2,"pbs")}
    ${rt(246,r-102,4,"var(--danger)","pbs")}

    ${z(138,r-56,17,"목 옆으로 꺾임","pbs")}
    ${z(178,r-16,16,"","pbs")}
    ${g(182,266,"한쪽 어깨 눌림 · 팔 저림","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
    ${g(338,104,"척추 비대칭 휘어짐!","var(--danger)","var(--bg-elevated)","var(--danger)","pbs")}
  `,phase:"옆으로 누워 어깨 눌림 (X)"}}function Dt(o){const{s:t}=P(o,5.2),r=234;return{svg:`
    ${S("pg")}
    ${ot(r,"pg")}

    <!-- ① 낮은 목 C커브 베개 -->
    ${X(100,r-20,44,20,!0,"pg")}
    <!-- ② 양 팔꿈치 밑 쿠션 -->
    ${X(164,r-34,46,24,!0,"pg")}
    <!-- ③ 무릎 아래 베개 1개 -->
    ${X(304,r-36,58,36,!0,"pg")}

    <!-- 중립 허리 밀착선 -->
    ${C(236,r-10,46,12,"good",.35+t*.25,0,"pg")}
    <line x1="184" y1="${r-2}" x2="278" y2="${r-2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 편안히 굽힌 다리 & 운동화 -->
    ${c(278,r-16,334,r-46,14,10.5,"url(#pg-pants)")}
    ${c(334,r-46,408,r-12,10,7.2,"url(#pg-pants)")}
    ${M(412,r-12,20,1)}

    <!-- 상체 -->
    ${c(278,r-15,150,r-17,15.5,14.5,"url(#pg-top)")}
    <!-- 목 & 중립 척추 -->
    ${c(150,r-17,114,r-17,8,7.5,"url(#pg-skin)")}
    ${A(`M 278 ${r-9} L 154 ${r-11} Q 124 ${r-22} 102 ${r-12}`,"var(--good)",3.4,"5 4")}
    ${B(94,r-24,21,-88,1,!0,122,"var(--good)","pg")}

    <!-- 팔꿈치 쿠션 지지 + 시선 수직 위 스마트폰 -->
    ${c(156,r-20,184,r-36,8.5,6.8,"url(#pg-top-soft)")}
    ${c(184,r-36,114,96,6.5,5,"url(#pg-skin)")}
    ${w(114,94,5.4,"pg")}
    ${rt(96,86,90,"var(--good)","pg")}

    ${y(184,r-36,4,"var(--good)")}
    ${y(122,r-18,4,"var(--good)")}
    ${y(334,r-46,4,"var(--good)")}

    ${g(102,54,"시선 수직 위 스마트폰","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${g(96,266,"① 낮은 목 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${g(208,266,"② 팔꿈치 쿠션","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${g(338,266,"③ 무릎 아래 베개","var(--accent-text)","var(--bg-elevated)","var(--good)","pg")}
    ${g(298,114,"손목 꺾임 없이 편안히","var(--relax)","var(--bg-elevated)","var(--relax)","pg")}
  `,phase:"3점 지지 + 시선 수직 위 (O)"}}function it(o,i="g"){const l=o*Math.PI/180,n=248+Math.cos(l)*26,s=220+Math.sin(l)*26;return{frame:`
    <!-- 스튜디오 바닥 그림자 -->
    <ellipse cx="230" cy="266" rx="126" ry="7" fill="#0F172A" opacity="0.09" />
    <!-- 실내자전거 베이스 -->
    <rect x="130" y="256" width="194" height="9" rx="4.5" fill="#475569" />
    <!-- 플라이휠 (메탈릭 원반) -->
    <circle cx="298" cy="222" r="32" fill="#E2E8F0" stroke="#475569" stroke-width="5.5" />
    <circle cx="298" cy="222" r="19" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 5" />
    <circle cx="298" cy="222" r="7" fill="#0D9488" />
    <!-- 모던 프레임 -->
    <path d="M 196 256 L 216 184 M 214 192 L 248 220 L 298 222 M 298 222 L 282 146"
      fill="none" stroke="#334155" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 216 196 L 248 220 L 296 222" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
    <!-- 핸들바 -->
    <path d="M 282 146 Q 274 136 264 136" fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" />
    <!-- 인체공학 안장 -->
    <path d="M 190 176 Q 214 172 238 179 Q 236 186 194 185 Z" fill="#1E293B" />
    <!-- 크랭크 & 페달 -->
    <circle cx="248" cy="220" r="14" fill="#CBD5E1" stroke="#475569" stroke-width="3" />
    <line x1="248" y1="220" x2="${e(n)}" y2="${e(s)}" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${e(n-11)}" y="${e(s-3)}" width="22" height="6" rx="3" fill="#0F172A" />
  `,px:n,py:s}}function ut(o,i,t,r,a="g"){return`
    <g transform="translate(${e(o)}, ${e(i)}) rotate(${e(t)})" filter="url(#${a}-shadow)">
      <rect x="-6" y="-22" width="12" height="44" rx="3.5" fill="#0F172A" stroke="${r}" stroke-width="2" />
      <rect x="-3.8" y="-18" width="7.6" height="36" rx="1.5" fill="url(#${a}-screen)" opacity="0.92" />
    </g>
  `}function Gt(o){const t=o*150%360,{frame:r,px:a,py:l}=it(t,"bb"),{s:n}=P(o,4),s=212,d=172,p=(s+a)*.5+28,f=(d+l)*.5-12;return{svg:`
    ${S("bb")}
    <!-- 2층 침대 상단 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bb-wood)" stroke-width="5" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bb-wood)" stroke-width="6" />
    ${X(352,54,96,20,!1,"bb")}
    ${ut(358,48,-16,"var(--danger)","bb")}
    ${g(402,98,"2층 침대 위 (너무 높음)","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}

    ${r}
    <!-- 페달링 다리 & 운동화 -->
    ${c(s,d,p,f,13,9.5,"url(#bb-pants)")}
    ${c(p,f,a,l,9,6.2,"url(#bb-pants)")}
    ${M(a+2,l-2,0,1)}

    <!-- 구부정한 등 + 목 과신전 -->
    ${C(196,138,22,26,"danger",.35+n*.35,0,"bb")}
    ${C(244,88,18,18,"danger",.45+n*.38,0,"bb")}
    <path d="M ${s} ${d} Q 186 128 242 106" fill="none" stroke="url(#bb-top)" stroke-width="26" stroke-linecap="round" filter="url(#bb-shadow)" />
    ${A(`M ${s-6} ${d-4} Q 180 128 238 106 Q 246 92 238 78`,"var(--danger)",3.8,"6 4")}

    <!-- 팔 & 손 -->
    ${c(240,110,266,138,8,5.8,"url(#bb-skin)")}
    ${w(266,138,5,"bb")}

    <!-- 고개를 뒤로 젖힌 머리 -->
    ${B(244,72,20,-28,1,!0,118,"var(--danger)","bb")}

    ${z(244,92,15,"경추 과신전!","bb")}
    ${z(194,142,15,"","bb")}
    ${g(106,134,"등 구부정 + 허리 압박","var(--danger)","var(--bg-elevated)","var(--danger)","bb")}
  `,phase:"고개 젖힘 + 등 굽음 (X)"}}function Pt(o){const t=o*150%360,{frame:r,px:a,py:l}=it(t,"bg"),n=212,s=172,d=228,p=104,f=(n+a)*.5+28,$=(s+l)*.5-12;return{svg:`
    ${S("bg")}
    <!-- 2층 침대 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#bg-wood)" stroke-width="4.5" opacity="0.72" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#bg-wood)" stroke-width="5.5" opacity="0.8" />
    <!-- 난간에서 내려오는 암/거치대 -->
    <path d="M 342 74 L 342 118 L 354 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    ${ut(356,114,14,"var(--good)","bg")}

    <!-- 눈높이 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="68" x2="356" y2="68" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="68" x2="348" y2="106" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="5 3" />
    <path d="M 284 68 A 48 48 0 0 1 280 83" fill="none" stroke="var(--accent)" stroke-width="2.4" />
    ${g(398,156,"눈높이 -10~15°","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${g(404,54,"하향 거치대/암","var(--text-muted)","var(--bg-elevated)","var(--border)","bg")}

    ${r}
    <!-- 페달링 다리 & 운동화 -->
    ${c(n,s,f,$,13,9.5,"url(#bg-pants)")}
    ${c(f,$,a,l,9,6.2,"url(#bg-pants)")}
    ${M(a+2,l-2,0,1)}

    <!-- 골반 세워 중립 상체 -->
    ${c(n,s,d,p,14.5,13.5,"url(#bg-top)")}
    ${A(`M ${n-6} ${s-2} L ${d-8} ${p} L 228 76`,"var(--good)",3.4,"5 4")}

    <!-- 편안히 굽힌 팔 & 손 -->
    ${c(d+2,p+6,250,128,8.2,6.5,"url(#bg-top-soft)")}
    ${c(250,128,266,138,6.2,4.8,"url(#bg-skin)")}
    ${w(266,138,5,"bg")}

    <!-- 머리 (시선 살짝 아래) -->
    ${B(228,70,20,10,1,!1,0,"","bg")}
    ${y(n,s,4,"var(--good)")}
    ${y(d,p,4,"var(--good)")}

    ${g(108,120,"어깨 힘 빼기 · 등 중립","var(--accent-text)","var(--bg-elevated)","var(--good)","bg")}
    ${g(120,174,"골반 세워 앉기","var(--relax)","var(--bg-elevated)","var(--relax)","bg")}
  `,phase:"눈높이 -10~15° + 허리 중립 (O)"}}function Ht(o){const t=(o%5.6+5.6)%5.6/5.6,r=t<.55?90:90+(t-.55)/.45*360,a=t<.55?"최하단(6시) 무릎 15~20° 체크!":"페달링 회전 확인",{frame:l,px:n,py:s}=it(r,"bs"),d=212,p=166,f=t<.55?236:(d+n)*.5+26,$=t<.55?204:(p+s)*.5-10,v=t<.55;return{svg:`
    ${S("bs")}
    ${l}
    <!-- 다리 & 운동화 -->
    ${c(d,p,f,$,13.5,9.8,"url(#bs-pants)")}
    ${c(f,$,n,s,9.4,6.4,"url(#bs-pants)")}
    ${M(n+2,s-2,0,1)}

    <!-- 상체 & 팔 & 머리 -->
    ${c(d,p,224,102,14.5,13.5,"url(#bs-top)")}
    ${c(226,106,266,138,8,5.8,"url(#bs-skin)")}
    ${w(266,138,5,"bs")}
    ${B(226,70,20,6,1,!1,0,"","bs")}

    ${v?`
      <line x1="${d}" y1="${p}" x2="${f+18}" y2="${$+28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${f}" y1="${$}" x2="${e(n)}" y2="${e(s)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${f+10} ${$+18} A 22 22 0 0 0 ${f+5} ${$+24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${C(f,$,22,22,"good",.65,0,"bs")}
      ${g(340,192,"무릎 살짝 굽힘 15~20°!","var(--accent-text)","var(--bg-elevated)","var(--good)","bs")}
      ${E(290,206,252,206,"var(--good)",2.2)}
    `:""}
    ${y(d,p,4,"var(--good)")}
    ${y(f,$,4.6,"var(--accent)")}
    ${y(n,s,3.8,"var(--good)")}

    ${g(114,166,"안장 높이 기준점","var(--relax)","var(--bg-elevated)","var(--relax)","bs")}
    ${g(114,212,"6시 최하단 정지 체크","var(--text-muted)","var(--bg-elevated)","var(--border)","bs")}
  `,phase:a}}const Ot={"chin-tuck":Ct,"w-squeeze":Mt,"doorway-chest":Et,"neck-side":St,"towel-thoracic":Tt,mckenzie:Bt,"dead-bug":At,"bird-dog":Ft,"cat-cow":Lt,"rest-9090":It,"phone-bad-high":Xt,"phone-bad-side":Yt,"phone-good":Dt,"bike-bad":Gt,"bike-good":Pt,"bike-saddle":Ht};let et=null,Z=0;const K=new Map;function Qt(){K.clear()}function Kt(o,i,t,r){K.set(o,{id:o,animationKey:i,svgEl:t,phaseEl:r,elapsed:.4,playing:!0,speed:1}),$t(K.get(o)),zt()}function Rt(o){const i=K.get(o);return i?(i.playing=!i.playing,i.playing):!0}function jt(o){const i=K.get(o);return i?(i.speed=i.speed===1?.5:1,i.speed):1}function $t(o){const i=Ot[o.animationKey];if(!i||!o.svgEl)return;const{svg:t,phase:r}=i(o.elapsed);o.svgEl.innerHTML=t,o.phaseEl&&o.phaseEl.textContent!==r&&(o.phaseEl.textContent=r)}function pt(o){const i=Z?Math.min(.05,(o-Z)/1e3):.016;Z=o,K.forEach(t=>{t.playing&&(t.elapsed+=i*t.speed,$t(t))}),et=requestAnimationFrame(pt)}function zt(){et===null&&(Z=0,et=requestAnimationFrame(pt))}function m(o,i=18){return`<svg width="${i}" height="${i}" viewBox="0 0 24 24" aria-hidden="true">${{spine:'<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>',neck:'<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',back:'<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bike:'<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',soundOn:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',soundOff:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',play:'<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>',reset:'<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'}[o]||""}</svg>`}let H=null,U=!1;function qt(){if(!H&&typeof window<"u"){const o=window.AudioContext||window.webkitAudioContext;o&&(H=new o)}return H&&H.state==="suspended"&&H.resume().catch(()=>{}),H}function Nt(){return U}function gt(o){return U=!!o,U}function T(o,i=.14,t=.08,r=0,a="sine"){if(U)return;const l=qt();if(!l)return;const n=l.currentTime+r,s=l.createOscillator(),d=l.createGain();s.type=a,s.frequency.setValueAtTime(o,n),d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(t,n+.02),d.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(d),d.connect(l.destination),s.start(n),s.stop(n+i+.02)}function at(){T(523.25,.16,.08,0,"sine"),T(659.25,.2,.07,.12,"sine")}function Zt(){T(587.33,.09,.055,0,"triangle")}function _t(){T(523.25,.15,.07,0,"sine"),T(659.25,.15,.07,.12,"sine"),T(783.99,.28,.08,.24,"sine")}function Wt(){T(523.25,.16,.07,0,"sine"),T(659.25,.16,.07,.13,"sine"),T(783.99,.16,.07,.26,"sine"),T(1046.5,.42,.09,.4,"sine")}function Vt(){T(659.25,.35,.09,0,"sine"),T(523.25,.35,.08,.28,"sine"),T(659.25,.35,.09,.65,"sine"),T(783.99,.55,.1,.95,"sine")}const ft="posture-guide-theme",ht="posture-guide-font",vt="posture-guide-mute",kt="posture-guide-done";function bt(){const o=new Date;return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function Jt(){try{const o=JSON.parse(localStorage.getItem(kt)||"{}");if(o.date===bt()&&o.done)return o.done}catch{}return{}}function Ut(o){localStorage.setItem(kt,JSON.stringify({date:bt(),done:o}))}const h={tab:"neck",theme:localStorage.getItem(ft)||"light",fontSize:localStorage.getItem(ht)||"normal",muted:localStorage.getItem(vt)==="1",doneToday:Jt()};gt(h.muted);document.documentElement.setAttribute("data-theme",h.theme);document.documentElement.setAttribute("data-font",h.fontSize);const _=new Map,tt=1200;let b={remaining:tt,running:!1,intervalId:null,alertShown:!1};function yt(o){const i=Math.max(0,Math.ceil(o)),t=Math.floor(i/60),r=i%60;return`${String(t).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function te(){_.forEach(o=>{o.intervalId&&(clearInterval(o.intervalId),o.intervalId=null),o.running=!1})}function nt(o){return _.has(o.id)||_.set(o.id,{holdTotal:o.defaultHold,restTotal:o.defaultRest,setsTotal:o.defaultSets,mode:"idle",remaining:o.defaultHold,currentSet:1,running:!1,intervalId:null}),_.get(o.id)}function O(o){const i=document.querySelector(`[data-ex-id="${o.id}"]`);if(!i)return;const t=nt(o),r=i.querySelector(".timer-digits"),a=i.querySelector(".timer-meta"),l=i.querySelector(".timer-progress-fill"),n=i.querySelector(".timer-start-btn");if(t.mode==="done")r.textContent="완료!",r.className="timer-digits is-done",a.textContent=`${t.setsTotal}세트 모두 끝냈어요`,l.style.width="100%",l.className="timer-progress-fill",n.innerHTML=`${m("reset",16)} 다시 하기`;else if(t.mode==="rest"){r.textContent=`휴식 ${t.remaining}초`,r.className="timer-digits is-rest",a.textContent=`다음 ${t.currentSet} / ${t.setsTotal} 세트 준비`;const s=(t.restTotal-t.remaining)/t.restTotal*100;l.style.width=`${Math.max(0,Math.min(100,s))}%`,l.className="timer-progress-fill is-rest",n.innerHTML=t.running?`${m("pause",16)} 일시정지`:`${m("play",16)} 이어하기`}else{r.textContent=`${t.remaining}초`,r.className="timer-digits",a.textContent=`${t.currentSet} / ${t.setsTotal} 세트 · ${t.holdTotal}초 유지`;const s=t.mode==="idle"?0:(t.holdTotal-t.remaining)/t.holdTotal*100;l.style.width=`${Math.max(0,Math.min(100,s))}%`,l.className="timer-progress-fill",n.innerHTML=t.running?`${m("pause",16)} 일시정지`:`${m("play",16)} 시작`}if(h.doneToday[o.id]){i.classList.add("is-completed");const s=i.querySelector(".done-badge");s&&(s.hidden=!1)}}function ee(o){const i=nt(o);if(i.mode==="done"){mt(o);return}if(i.running){clearInterval(i.intervalId),i.intervalId=null,i.running=!1,O(o);return}i.mode==="idle"&&(i.mode="work",i.remaining=i.holdTotal),i.running=!0,at(),O(o),i.intervalId=setInterval(()=>{i.remaining-=1,i.remaining>0&&i.remaining<=3&&Zt(),i.remaining<=0&&(i.mode==="work"?i.currentSet>=i.setsTotal?(clearInterval(i.intervalId),i.intervalId=null,i.running=!1,i.mode="done",i.remaining=0,h.doneToday[o.id]=!0,Ut(h.doneToday),Wt(),ae()):(i.mode="rest",i.remaining=i.restTotal,i.currentSet+=1,_t()):i.mode==="rest"&&(i.mode="work",i.remaining=i.holdTotal,at())),O(o)},1e3)}function mt(o){const i=nt(o);i.intervalId&&(clearInterval(i.intervalId),i.intervalId=null),i.mode="idle",i.remaining=i.holdTotal,i.currentSet=1,i.running=!1,O(o)}function ae(){const o=document.querySelector(".progress-pill");if(!o)return;const i=h.tab==="neck"?V:h.tab==="back"?J:null;if(!i)return;const t=i.filter(r=>h.doneToday[r.id]).length;o.innerHTML=`${m("check",16)} 오늘 완료 <strong>${t} / ${i.length}</strong>`}function Q(o,i=""){return`
    <div class="anim-stage-wrap ${i}" data-stage-wrap="${o}">
      <div class="stage-top-badges">
        <span class="phase-chip" data-phase="${o}">준비 · 호흡</span>
      </div>
      <svg class="anim-svg" viewBox="0 0 480 300" data-svg="${o}" role="img" aria-label="자세 교정 움직이는 벡터 일러스트"></svg>
      <div class="stage-controls">
        <div class="stage-btn-group">
          <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${o}">
            ${m("pause",14)} 일시정지
          </button>
          <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${o}">
            1x 속도
          </button>
        </div>
        <span class="breath-hint">100% 자체 제작 벡터 모션</span>
      </div>
    </div>
  `}function oe(o){const i=!!h.doneToday[o.id];return`
    <article class="exercise-card ${i?"is-completed":""}" data-ex-id="${o.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${o.number}</span>
            <span class="diff-badge">${o.difficulty}</span>
            <span class="done-badge" ${i?"":"hidden"}>오늘 완료</span>
          </div>
          <h2 class="card-title">${o.title}</h2>
          <p class="card-sub">${o.targetTag}</p>
        </div>
      </div>

      ${Q(o.id)}

      <div class="card-body">
        <ul class="points-list">
          ${o.keyPoints.map(t=>`
            <li class="point-item">
              <span class="point-tag ${t.type}">${t.label}</span>
              <span>${t.text}</span>
            </li>`).join("")}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${o.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${o.defaultHold}초</span>
              <span class="timer-meta">1 / ${o.defaultSets} 세트 · ${o.defaultHold}초 유지</span>
            </div>
            <span class="diff-badge">${o.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${o.id}">
              ${m("play",16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${o.id}" aria-label="타이머 초기화">
              ${m("reset",16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function st(){return`
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `}function ct(o,i){const t=i.filter(r=>h.doneToday[r.id]).length;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${o.fullTitle}</h1>
        <p class="section-subtitle">${o.subtitle}</p>
      </div>
      <div class="progress-pill">${m("check",16)} 오늘 완료 <strong>${t} / ${i.length}</strong></div>
    </section>
    ${st()}
    <div class="cards-grid">
      ${i.map(oe).join("")}
    </div>
  `}function re(o){const{badCases:i,bestCase:t}=N;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${o.fullTitle}</h1>
        <p class="section-subtitle">${o.subtitle}</p>
      </div>
    </section>
    ${st()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${i.map(r=>`
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${r.badge}</span>
            <h2 class="card-title">${r.title}</h2>
          </div>
          ${Q(r.id,"is-danger")}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${r.warnings.map(a=>`<li>${a}</li>`).join("")}
            </ul>
          </div>
        </article>`).join("")}
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">그나마 최선의 자세 (O)</div>
    <article class="compare-card is-good single-wide">
      <div class="compare-card-head">
        <span class="ox-badge good">${t.badge}</span>
        <h2 class="card-title">${t.title}</h2>
      </div>
      <div class="compare-body-split">
        ${Q(t.id,"is-good")}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${t.checklist.map(r=>`<li><strong>${r.title}</strong>${r.desc}</li>`).join("")}
          </ul>
          <div class="best-tip-banner">💡 ${t.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${m("bell",18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${yt(b.remaining)}</div>
        <button type="button" class="btn-primary" style="flex:0 0 auto;" id="alarm-toggle-btn">
          ${b.running?`${m("pause",16)} 일시정지`:`${m("play",16)} 20분 시작`}
        </button>
        <button type="button" class="btn-secondary" id="alarm-reset-btn">
          ${m("reset",16)} 리셋
        </button>
      </div>
      <div class="alarm-status-msg ${b.alertShown?"is-visible":""}" id="alarm-status-msg">
        🔔 20분이 지났어요! 스마트폰을 내려놓고 턱 당기기(Chin Tuck)와 먼 곳 바라보기로 목과 눈을 쉬어 주세요.
      </div>
    </div>
  `}function ie(o){const{badCase:i,goodCase:t,saddleCheck:r}=D;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${o.fullTitle}</h1>
        <p class="section-subtitle">${o.subtitle}</p>
      </div>
    </section>
    ${st()}

    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${i.badge}</span>
          <h2 class="card-title">${i.title}</h2>
        </div>
        ${Q(i.id,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${i.warnings.map(a=>`<li>${a}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${t.badge}</span>
          <h2 class="card-title">${t.title}</h2>
        </div>
        ${Q(t.id,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${t.checklist.map(a=>`<li><strong>${a.title}</strong>${a.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <article class="compare-card is-good single-wide">
      <div class="compare-card-head">
        <span class="ox-badge good">${r.badge}</span>
        <h2 class="card-title">${r.title}</h2>
      </div>
      <div class="compare-body-split">
        ${Q(r.id,"is-good")}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${r.guides.map(a=>`
              <div class="saddle-chip is-${a.status}">
                <strong>${a.status==="good"?"⭕":"⚠️"} ${a.label}</strong>
                <span>${a.desc}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `}function j(){const o=document.getElementById("alarm-clock"),i=document.getElementById("alarm-toggle-btn"),t=document.getElementById("alarm-status-msg");o&&(o.textContent=yt(b.remaining)),i&&(i.innerHTML=b.running?`${m("pause",16)} 일시정지`:`${m("play",16)} ${b.remaining===tt?"20분 시작":"계속"}`),t&&t.classList.toggle("is-visible",b.alertShown)}function ne(){if(b.running){clearInterval(b.intervalId),b.intervalId=null,b.running=!1,j();return}b.remaining<=0&&(b.remaining=tt),b.alertShown=!1,b.running=!0,at(),j(),b.intervalId=setInterval(()=>{b.remaining-=1,b.remaining<=0&&(clearInterval(b.intervalId),b.intervalId=null,b.remaining=0,b.running=!1,b.alertShown=!0,Vt(),navigator.vibrate&&navigator.vibrate([200,120,200])),j()},1e3)}function se(){b.intervalId&&(clearInterval(b.intervalId),b.intervalId=null),b.running=!1,b.remaining=tt,b.alertShown=!1,j()}function Y(o,i){const t=document.querySelector(`[data-svg="${o}"]`),r=document.querySelector(`[data-phase="${o}"]`);t&&Kt(o,i,t,r)}function W(){te(),Qt();const o=q.find(r=>r.id===h.tab)||q[0];let i="";h.tab==="neck"?i=ct(o,V):h.tab==="back"?i=ct(o,J):h.tab==="phone"?i=re(o):h.tab==="bike"&&(i=ie(o));const t=document.getElementById("app");t.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-mark">${m("spine",22)}</div>
          <div>
            <p class="brand-title">내 목·허리 자세 교정 가이드</p>
            <p class="brand-sub">100% 자체 제작 관절 모션 일러스트 · 오프라인 지원</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn ${h.muted?"":"is-active"}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${m(h.muted?"soundOff":"soundOn",17)}
            <span>${h.muted?"음소거":"소리"}</span>
          </button>
          <button type="button" class="icon-btn ${h.fontSize==="large"?"is-active":""}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${h.fontSize==="large"?"A+":"A"}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${m(h.theme==="dark"?"sun":"moon",17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${q.map(r=>`
          <button type="button" class="tab-btn ${h.tab===r.id?"is-active":""}" data-tab="${r.id}">
            ${m(r.icon,18)}
            <span>${r.label}</span>
          </button>`).join("")}
      </nav>
    </div>

    <main class="main-content">${i}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${q.map(r=>`
        <button type="button" class="bottom-tab-btn ${h.tab===r.id?"is-active":""}" data-tab="${r.id}">
          ${m(r.icon,20)}
          <span>${r.shortLabel}</span>
        </button>`).join("")}
    </nav>
  `,h.tab==="neck"?V.forEach(r=>{Y(r.id,r.animationKey),O(r)}):h.tab==="back"?J.forEach(r=>{Y(r.id,r.animationKey),O(r)}):h.tab==="phone"?(N.badCases.forEach(r=>Y(r.id,r.animationKey)),Y(N.bestCase.id,N.bestCase.animationKey),j()):h.tab==="bike"&&(Y(D.badCase.id,D.badCase.animationKey),Y(D.goodCase.id,D.goodCase.animationKey),Y(D.saddleCheck.id,D.saddleCheck.animationKey)),le()}function le(){var i,t,r,a,l;document.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-tab");s&&s!==h.tab&&(h.tab=s,W(),window.scrollTo({top:0,behavior:"smooth"}))})}),(i=document.getElementById("btn-theme"))==null||i.addEventListener("click",()=>{h.theme=h.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",h.theme),localStorage.setItem(ft,h.theme),W()}),(t=document.getElementById("btn-font"))==null||t.addEventListener("click",()=>{h.fontSize=h.fontSize==="large"?"normal":"large",document.documentElement.setAttribute("data-font",h.fontSize),localStorage.setItem(ht,h.fontSize),W()}),(r=document.getElementById("btn-mute"))==null||r.addEventListener("click",()=>{h.muted=!Nt(),gt(h.muted),localStorage.setItem(vt,h.muted?"1":"0");const n=document.getElementById("btn-mute");n&&(n.classList.toggle("is-active",!h.muted),n.innerHTML=`${m(h.muted?"soundOff":"soundOn",17)}<span>${h.muted?"음소거":"소리"}</span>`)}),document.querySelectorAll('[data-action="toggle-play"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-stage"),d=Rt(s);n.classList.toggle("is-active",d),n.innerHTML=d?`${m("pause",14)} 일시정지`:`${m("play",14)} 재생`})}),document.querySelectorAll('[data-action="toggle-speed"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-stage"),d=jt(s);n.classList.toggle("is-active",d===.5),n.textContent=`${d}x 속도`})});const o=[...V,...J];document.querySelectorAll("[data-timer-start]").forEach(n=>{n.addEventListener("click",()=>{const s=o.find(d=>d.id===n.getAttribute("data-timer-start"));s&&ee(s)})}),document.querySelectorAll("[data-timer-reset]").forEach(n=>{n.addEventListener("click",()=>{const s=o.find(d=>d.id===n.getAttribute("data-timer-reset"));s&&mt(s)})}),(a=document.getElementById("alarm-toggle-btn"))==null||a.addEventListener("click",ne),(l=document.getElementById("alarm-reset-btn"))==null||l.addEventListener("click",se)}W();
