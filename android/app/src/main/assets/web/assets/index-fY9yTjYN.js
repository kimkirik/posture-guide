(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function a(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(i){if(i.ep)return;i.ep=!0;const o=a(i);fetch(i.href,o)}})();const N=[{id:"neck",label:"거북목·일자목",shortLabel:"거북목",fullTitle:"거북목·일자목 스트레칭",subtitle:"앞으로 빠진 고개를 제자리로 되돌리고, 굳은 가슴·뒷목 긴장을 부드럽게 풀어 줍니다.",icon:"neck"},{id:"back",label:"허리·코어",shortLabel:"허리·코어",fullTitle:"허리 운동 & 코어 강화",subtitle:"척추를 받쳐 주는 속근육(코어)을 깨우고, 눌린 허리 디스크 공간을 편안하게 열어 줍니다.",icon:"back"},{id:"phone",label:"누워서 폰 자세",shortLabel:"폰 자세",fullTitle:"누워서 스마트폰 볼 때 최선 자세",subtitle:"누워서 보는 습관이 있다면 목과 허리 부담을 최소화하는 그나마 가장 안전한 방법(O/X)을 확인하세요.",icon:"phone"},{id:"bike",label:"실내자전거·태블릿",shortLabel:"자전거",fullTitle:"실내자전거 + 2층 침대 태블릿 자세",subtitle:"고개를 뒤로 젖히지 않고 오래 탈 수 있는 태블릿 높이, 상체 정렬, 안장 높이 기준(O/X)입니다.",icon:"bike"}],F=[{id:"chin-tuck",number:"01",title:"턱 당기기 (Chin Tuck)",english:"Cervical Retraction",targetTag:"깊은 목 굴곡근 강화 · 후두하근 이완",difficulty:"기초",defaultHold:10,defaultSets:5,defaultRest:5,breath:"들이마시고, 내쉬면서 턱을 뒤로 수평 이동",animationKey:"chin-tuck",keyPoints:[{type:"engage",label:"힘 주기",text:"턱을 살짝 당겨 이중턱을 만들듯 목 앞쪽 깊은 근육에 가볍게 힘을 줍니다."},{type:"relax",label:"이완하기",text:"어깨는 아래로 툭 떨어뜨리고, 뻣뻣한 뒷목 윗부분이 길어지는 느낌을 받으세요."},{type:"align",label:"정렬 기준",text:"귀·어깨·골반이 일직선에 가까워지도록 머리를 위가 아닌 수평 뒤로 밀어 줍니다."}],caution:"고개를 아래로 숙여 턱을 가슴에 붙이지 마세요. 경추 C커브가 오히려 무너집니다. 시선은 정면 수평을 유지합니다."},{id:"w-squeeze",number:"02",title:"W자 가슴 펴기 & 견갑골 모으기",english:"Scapular Retraction (W-Pose)",targetTag:"중·하부 승모근 강화 · 앞가슴 이완",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:8,breath:"내쉬면서 팔꿈치를 등 뒤 아래로 조이기",animationKey:"w-squeeze",keyPoints:[{type:"engage",label:"힘 주기",text:"양쪽 날개뼈(견갑골)를 등 가운데 아래쪽으로 부드럽게 모아 줍니다."},{type:"relax",label:"이완하기",text:"말린 어깨 앞쪽과 쇄골 아래 가슴 근육을 시원하게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"팔이 영문자 W 모양이 되도록 유지하고, 손등이 뒤쪽을 향하게 돌립니다."}],caution:"어깨를 귀 쪽으로 으쓱 올리거나 허리를 과하게 앞으로 꺾어 배를 내밀지 마세요. 갈비뼈는 살짝 닫아 둡니다."},{id:"doorway-chest",number:"03",title:"문틀/벽 가슴 근육 스트레칭",english:"Doorway Pectoral Stretch",targetTag:"대흉근·소흉근 이완 · 굽은 등 교정",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:8,breath:"깊게 호흡하며 가슴 앞쪽을 천천히 열기",animationKey:"doorway-chest",keyPoints:[{type:"relax",label:"이완하기",text:"팔꿈치를 어깨보다 살짝 낮게 벽·문틀에 대고, 몸통만 앞쪽으로 천천히 이동합니다."},{type:"engage",label:"힘 주기",text:"배에 살짝 힘을 주어 허리가 꺾이지 않게 상체 기둥을 단단히 잡습니다."},{type:"align",label:"정렬 기준",text:"한쪽씩 20초, 또는 양쪽 동시에 가슴 앞쪽이 기분 좋게 당길 정도만 늘려 줍니다."}],caution:"어깨 앞쪽에 찌르는 통증이 있거나 저림이 오면 즉시 멈추세요. 팔을 지나치게 높게 올리거나 허리만 젖히지 마세요."},{id:"neck-side",number:"04",title:"목 옆면 & 상부 승모근 늘리기",english:"Upper Trapezius Stretch",targetTag:"목 옆면·상부 승모근 이완",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:6,breath:"천천히 길게 내쉬며 반대쪽 어깨 내리기",animationKey:"neck-side",keyPoints:[{type:"relax",label:"이완하기",text:"반대쪽 어깨가 올라오지 않도록 의자 밑이나 바닥 쪽으로 편안하게 내려 둡니다."},{type:"relax",label:"부드럽게",text:"귀가 어깨에 살짝 가까워진다는 느낌으로 고개 무게만큼만 자연스럽게 기울입니다."},{type:"align",label:"정렬 기준",text:"시선은 정면을 바라보고, 좌우 번갈아 20초씩 호흡하며 긴장을 풀어 줍니다."}],caution:"손으로 머리를 억지로 꾹 누르거나 반동을 주지 마세요. 손은 올려놓기만 하거나 아예 내려놓고 수행하는 것이 안전합니다."},{id:"towel-thoracic",number:"05",title:"누워서 수건 말아 목 뒤에 대고 흉추 펴기",english:"Towel Roll Thoracic Extension",targetTag:"경추 C커브 회복 · 흉추(등) 신전",difficulty:"휴식형",defaultHold:30,defaultSets:3,defaultRest:10,breath:"복식 호흡으로 가슴과 갈비뼈가 넓어지게 숨쉬기",animationKey:"towel-thoracic",keyPoints:[{type:"align",label:"정렬 기준",text:"수건을 둥글게 말아 목 뒤(경추)의 오목한 C커브 위치에 부드럽게 받칩니다."},{type:"relax",label:"이완하기",text:"양팔은 손바닥이 하늘을 보도록 편안히 벌려 등 윗부분(흉추)과 가슴을 펴 줍니다."},{type:"engage",label:"힘 주기",text:"무릎을 세워 허리가 바닥에서 과하게 들뜨지 않도록 아랫배를 가볍게 유지합니다."}],caution:"수건을 너무 두껍고 딱딱하게 말아 목을 꺾지 마세요. 어지럼증이나 팔 저림이 생기면 바로 수건 높이를 낮추거나 중단하세요."}],W=[{id:"mckenzie",number:"01",title:"맥켄지 허리 신전 (팔꿈치 지지)",english:"McKenzie Extension on Elbows",targetTag:"요추 전만 회복 · 디스크 후방 압박 완화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"숨을 편하게 내쉬며 허리 근육 힘을 완전히 풀기",animationKey:"mckenzie",keyPoints:[{type:"align",label:"정렬 기준",text:"엎드린 상태에서 어깨 바로 아래 팔꿈치를 대고 상체만 부드럽게 들어 올립니다."},{type:"relax",label:"이완하기",text:"엉덩이와 허리 뒷부분에 힘을 빼고 골반이 매트에 묵직하게 닿아 있게 합니다."},{type:"engage",label:"힘 주기",text:"팔로 바닥을 가볍게 밀어 어깨가 귀 쪽으로 파묻히지 않게 목을 길게 유지합니다."}],caution:"허리가 찌릿하거나 엉덩이·다리로 저림이 내려가면 즉시 낮추고 중단하세요. 고개만 뒤로 젖히거나 무리하게 팔을 끝까지 펴지 마세요."},{id:"dead-bug",number:"02",title:"데드버그 (Dead Bug)",english:"Core Anti-Extension Drill",targetTag:"복횡근·코어 강화 · 허리 안정화",difficulty:"중급",defaultHold:20,defaultSets:3,defaultRest:12,breath:"팔다리를 뻗을 때 입으로 후- 길게 내쉬기",animationKey:"dead-bug",keyPoints:[{type:"engage",label:"힘 주기",text:"배꼽을 등 쪽으로 가볍게 당겨 허리 뒤 공간이 바닥에 딱 붙도록 유지합니다."},{type:"align",label:"정렬 기준",text:"반대쪽 팔과 다리를 천천히 동시에 뻗고, 허리가 들뜨지 않는 범위까지만 내려갑니다."},{type:"relax",label:"이완하기",text:"목과 어깨에는 힘을 빼고, 뒤통수가 바닥에 편안하게 놓이도록 턱을 살짝 당깁니다."}],caution:"다리를 내릴 때 허리가 바닥에서 아치형으로 들뜨면 절대 안 됩니다. 들뜨기 시작하면 다리를 더 높게 뻗으세요."},{id:"bird-dog",number:"03",title:"버드독 (Bird-Dog)",english:"Quadruped Spinal Stability",targetTag:"척추기립근·둔근·코어 협응 강화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"내쉬며 팔·다리를 앞뒤로 길게 뻗어 균형 잡기",animationKey:"bird-dog",keyPoints:[{type:"engage",label:"힘 주기",text:"배와 엉덩이에 고르게 힘을 주어 몸통이 좌우로 흔들리지 않게 단단히 고정합니다."},{type:"align",label:"정렬 기준",text:"머리부터 꼬리뼈까지 직선을 유지하며, 손끝과 발끝을 위가 아닌 앞뒤로 멀리 뻗습니다."},{type:"relax",label:"이완하기",text:"시선은 손 사이 매트를 바라보며 목 뒤가 꺾이지 않게 편안히 둡니다."}],caution:"다리를 높이 차올리려고 허리를 아래로 푹 꺾지 마세요. 골반이 옆으로 열리지 않게 두 엉덩이 높이를 나란히 맞춥니다."},{id:"cat-cow",number:"04",title:"고양이-소 자세 (Cat-Cow)",english:"Spinal Flexion & Extension Flow",targetTag:"척추 분절 가동성 · 등·허리 긴장 완화",difficulty:"기초",defaultHold:30,defaultSets:3,defaultRest:8,breath:"들이마시며 소 자세(가슴 열기) · 내쉬며 고양이 자세(등 말기)",animationKey:"cat-cow",keyPoints:[{type:"relax",label:"이완하기",text:"숨을 내쉴 때 손으로 바닥을 밀며 등 전체를 둥근 아치 모양으로 천천히 끌어올립니다."},{type:"engage",label:"힘 주기",text:"들이마실 때는 배꼽을 가볍게 내리면서 가슴을 앞으로 부드럽게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"어깨 아래 손목, 골반 아래 무릎이 오도록 네 발 기기 자세에서 부드럽게 반복합니다."}],caution:"허리 한 부분만 툭 꺾지 말고 등(흉추)과 골반을 함께 움직이세요. 허리 디스크 급성 통증이 있다면 굽히는 폭을 줄입니다."},{id:"rest-9090",number:"05",title:"90/90 허리 감압 휴식 자세",english:"90/90 Psoas Relief Position",targetTag:"요추 압박 해소 · 장요근 이완",difficulty:"휴식형",defaultHold:60,defaultSets:2,defaultRest:15,breath:"느리고 깊은 복식 호흡으로 허리 긴장을 바닥에 녹이기",animationKey:"rest-9090",keyPoints:[{type:"align",label:"정렬 기준",text:"의자·소파·쿠션 위에 종아리를 올려 엉덩이와 무릎 각도가 모두 90도가 되게 합니다."},{type:"relax",label:"이완하기",text:"허리 전체가 바닥에 빈틈없이 닿으며 체중과 중력의 부담이 자연스럽게 빠져나갑니다."},{type:"relax",label:"호흡 팁",text:"양손을 배 위에 얹고 숨이 배까지 깊게 들어왔다 나가는 것을 느끼며 쉬세요."}],caution:"다리 저림이 심해지면 의자 높이를 조절하거나 무릎 아래 쿠션을 더 받치세요. 일어날 때는 바로 꺾지 말고 옆으로 돌아서 일어납니다."}],j={badCases:[{id:"phone-bad-high-pillow",badge:"❌ 최악의 자세 1",title:"높은 베개에 목만 꺾고 아래 내려다보기",animationKey:"phone-bad-high",warnings:["목뼈가 심하게 앞으로 꺾여(과굴곡) 디스크 압력이 평소의 3~4배까지 증가합니다.","턱을 가슴 쪽으로 짓누르면 거북목·일자목이 빠르게 악화됩니다.","어깨와 팔꿈치가 허공에 떠서 손목과 상부 승모근이 쉽게 뭉칩니다."]},{id:"phone-bad-side",badge:"❌ 최악의 자세 2",title:"옆으로 누워 고개 꺾고 한쪽 어깨 눌리기",animationKey:"phone-bad-side",warnings:["아래쪽 어깨가 체중에 짓눌려 회전근개 통증과 팔 저림이 생깁니다.","목과 척추가 옆으로 휘어진(비대칭 측굴) 상태로 오래 굳어집니다.","양눈과 화면 거리가 달라 눈의 피로와 시력 불균형까지 유발합니다."]}],bestCase:{id:"phone-best",badge:"⭕ 그나마 최선의 자세",title:"목·팔꿈치·무릎 3점 지지 + 시선 수직 위 보기",animationKey:"phone-good",checklist:[{title:"낮은 베개로 목 C커브만 받치기",desc:"뒤통수보다 목 뒤 오목한 공간이 자연스럽게 채워지도록 낮은 베개나 말은 수건을 댑니다."},{title:"양 팔꿈치 밑 쿠션 받치기 + 수직 위",desc:"팔꿈치를 쿠션·베개로 받쳐 손목 꺾임 없이 스마트폰을 눈높이 바로 위 수직 위치에 듭니다."},{title:"무릎 아래 베개 1개 끼우기",desc:"무릎이 살짝 굽혀지면서 허리(요추)가 바닥에서 들뜨지 않고 편안하게 밀착됩니다."}],tip:"누워서 보는 자세는 아무리 잘 맞춰도 오래 하면 부담이 쌓입니다. 아래 20분 휴식 알람으로 꼭 중간에 목과 눈을 쉬어 주세요!"}},L={badCase:{id:"bike-bad",badge:"❌ 나쁜 자세",title:"2층 침대 높은 태블릿 + 고개 젖힘 & 굽은 등",animationKey:"bike-bad",warnings:["시선이 위를 향하면서 뒷목이 찌그러지는 경추 과신전 상태가 지속됩니다.","등이 구부정하게 말리고 골반이 뒤로 누워 허리 디스크 압박이 커집니다.","어깨가 올라가고 팔에 체중이 쏠려 목·어깨·손목이 동시에 뻐근해집니다."]},goodCase:{id:"bike-good",badge:"⭕ 바른 자세",title:"눈높이보다 10~15° 아래 태블릿 + 허리 중립",animationKey:"bike-good",checklist:[{title:"태블릿 위치: 눈높이보다 10~15° 아래",desc:"2층 침대 난간보다 내려오는 집게 거치대/암이나 별도 스탠드를 사용해 시선을 살짝 아래로 둡니다."},{title:"골반 세워 허리 중립 유지",desc:"엉덩이 뼈(좌골)가 안장에 고르게 닿도록 골반을 세우고, 등이 말리지 않게 척추를 곧게 펴세요."},{title:"어깨 힘 빼기 + 팔꿈치 살짝 굽힘",desc:"핸들을 꽉 쥐지 말고 가볍게 얹어 어깨와 목이 편안하게 내려가게 합니다."}]},saddleCheck:{id:"bike-saddle",badge:"📏 안장 높이 체크",title:"페달 최하단(6시)에서 무릎이 15~20° 살짝 구부러짐",animationKey:"bike-saddle",guides:[{status:"good",label:"적정 높이 (15~20°)",desc:"발뒤꿈치나 앞꿈치를 페달에 얹어 최하단에 왔을 때 무릎이 완전히 펴지지 않고 살짝 구부러집니다."},{status:"warn",label:"너무 낮음 (35° 이상)",desc:"무릎 앞쪽(슬개골) 압박이 커져 관절 통증이 생기고 페달 효율이 떨어집니다."},{status:"warn",label:"너무 높음 (0~5°)",desc:"페달을 밟을 때마다 골반이 좌우로 들썩이며 허리 통증을 유발합니다."}]}},g=(r,e,a)=>r+(e-r)*a;function ae(r){return r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2}function I(r,e=6,a="유지",t="동작 수행"){const i=(r%e+e)%e/e;return i<.22?{p:0,phase:"준비 · 호흡"}:i<.45?{p:ae((i-.22)/.23),phase:t}:i<.78?{p:1,phase:a}:{p:1-ae((i-.78)/.22),phase:"천천히 복귀"}}function A(r,e=5){const a=(r%e+e)%e/e;return{s:.5-.5*Math.cos(a*Math.PI*2),u:a}}function s(r){return Number(r).toFixed(1)}function y(r,e,a,t,i,o="var(--fig-body)",n=1){return`<line x1="${s(r)}" y1="${s(e)}" x2="${s(a)}" y2="${s(t)}" stroke="${o}" stroke-width="${i}" stroke-linecap="round" opacity="${n}" />`}function c(r,e,a,t,i,o="var(--fig-limb)"){return`<line x1="${s(r)}" y1="${s(e)}" x2="${s(a)}" y2="${s(t)}" stroke="var(--fig-outline)" stroke-width="${i+2.2}" stroke-linecap="round" opacity="0.25" /><line x1="${s(r)}" y1="${s(e)}" x2="${s(a)}" y2="${s(t)}" stroke="${o}" stroke-width="${i}" stroke-linecap="round" />`}function p(r,e,a=4.6,t="var(--accent)",i=!0){return`${i?`<circle cx="${s(r)}" cy="${s(e)}" r="${s(a+3.2)}" fill="${t}" opacity="0.22" />`:""}<circle cx="${s(r)}" cy="${s(e)}" r="${s(a)}" fill="var(--bg-elevated)" stroke="${t}" stroke-width="2.6" />`}function x(r,e,a,t,i,o=.35,n=0){const l=n?` transform="rotate(${s(n)} ${s(r)} ${s(e)})"`:"";return`<ellipse cx="${s(r)}" cy="${s(e)}" rx="${s(a)}" ry="${s(t)}" fill="${i}" opacity="${s(o)}"${l} />`}function M(r,e,a=22,t=0,i=1,o=!1,n=80,l="var(--accent)"){const d=a*1.06*i,$=a*.56*i,u=-a*.12*i,h=o?`<line x1="${s($)}" y1="${s(-3)}" x2="${s($+n*i)}" y2="${s(-3)}" stroke="${l}" stroke-width="2" stroke-dasharray="5 4" opacity="0.85" />`:"";return`
    <g transform="translate(${s(r)}, ${s(e)}) rotate(${s(t)})">
      <circle cx="0" cy="0" r="${a}" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.8" stroke-opacity="0.35" />
      <path d="M ${s(-a*.92*i)} ${s(-a*.15)} A ${a} ${a} 0 0 ${i>0?1:0} ${s(a*.72*i)} ${s(-a*.68)} Q ${s(a*.15*i)} ${s(-a*.55)} ${s(-a*.25*i)} ${s(-a*.25)} Q ${s(-a*.58*i)} ${s(0)} ${s(-a*.92*i)} ${s(-a*.15)} Z" fill="var(--fig-body)" opacity="0.88" />
      <path d="M ${s(a*.85*i)} ${s(-4)} L ${s(d)} ${s(4)} L ${s(a*.78*i)} ${s(8)}" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.2" stroke-opacity="0.35" stroke-linejoin="round" />
      <circle cx="${s($)}" cy="${s(-3)}" r="2.3" fill="var(--fig-outline)" />
      <circle cx="${s(u)}" cy="${s(2)}" r="3.2" fill="var(--bg-elevated)" stroke="var(--fig-outline)" stroke-width="1.3" opacity="0.8" />
      ${h}
    </g>
  `}function z(r=40,e=248,a=400,t=10){return`
    <line x1="${r-20}" y1="${e+t}" x2="${r+a+20}" y2="${e+t}" stroke="var(--border-strong)" stroke-width="2" />
    <rect x="${r}" y="${e}" width="${a}" height="${t}" rx="5" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.5" />
  `}function v(r,e,a,t="var(--text)",i="var(--bg-elevated)",o="var(--border)"){const n=Math.max(54,a.length*10.5+18);return`
    <g transform="translate(${s(r)}, ${s(e)})">
      <rect x="${s(-n/2)}" y="-11" width="${s(n)}" height="22" rx="11" fill="${i}" stroke="${o}" stroke-width="1.3" />
      <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="${t}" font-family="inherit">${a}</text>
    </g>
  `}function w(r,e,a,t,i="var(--accent)",o=2.6){const n=a-r,l=t-e,d=Math.hypot(n,l)||1,$=n/d,u=l/d,h=8,k=a-$*h-u*(h*.62),T=t-u*h+$*(h*.62),X=a-$*h+u*(h*.62),Y=t-u*h-$*(h*.62);return`
    <g opacity="0.95">
      <line x1="${s(r)}" y1="${s(e)}" x2="${s(a-$*3)}" y2="${s(t-u*3)}" stroke="${i}" stroke-width="${o}" stroke-linecap="round" />
      <polyline points="${s(k)},${s(T)} ${s(a)},${s(t)} ${s(X)},${s(Y)}" fill="none" stroke="${i}" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `}function K(r,e,a=16,t="주의"){return`
    <g class="svg-pulse">
      <circle cx="${s(r)}" cy="${s(e)}" r="${s(a)}" fill="var(--danger)" opacity="0.18" />
      <circle cx="${s(r)}" cy="${s(e)}" r="${s(a*.62)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${t?v(r,e-a-12,t,"var(--danger)","var(--bg-elevated)","var(--danger)"):""}
  `}function C(r,e="var(--fig-spine)",a=3.6,t="6 4"){return`<path d="${r}" fill="none" stroke="${e}" stroke-width="${a}" stroke-linecap="round" stroke-dasharray="${t}" opacity="0.9" />`}function ue(r){const{p:e,phase:a}=I(r,6.2,"턱 당겨 유지","수평으로 뒤로"),t=215,i=178,o=215,n=264,l=g(258,217,e),d=g(96,92,e),$=e>.6?"var(--good)":"var(--engage)",u=g(240,215,e);return{svg:`
    <!-- 의자/등받이 가이드 -->
    <rect x="166" y="160" width="12" height="106" rx="6" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.4" />
    <rect x="166" y="258" width="90" height="12" rx="6" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.4" />
    <!-- 이상적 수직 정렬선 -->
    <line x1="215" y1="42" x2="215" y2="275" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${s(g(.35,.9,e))}" />
    ${v(215,36,"귀 · 어깨 수직 정렬선","var(--accent-text)","var(--bg-elevated)","var(--good)")}

    <!-- 몸통 -->
    ${y(o,n,t,i,34,"var(--fig-body)")}
    <!-- 다리(앉은 자세) -->
    ${c(o+8,n-4,298,n-2,22,"var(--fig-limb)")}
    <!-- 목 -->
    ${y(t+2,i-6,l-4,d+18,17,"var(--fig-skin)")}
    <!-- 깊은 목 굴곡근(힘 주기) & 뒷목(이완) 하이라이트 -->
    ${x(u+12,136,9,18,"var(--engage)",g(.15,.65,e),-6)}
    ${x(u-10,128,10,22,"var(--relax)",g(.12,.55,e),-8)}
    <!-- 척추 곡선 -->
    ${C(`M ${o-12} ${n-4} Q ${t-14} ${i+26} ${t-8} ${i} Q ${u-11} 138 ${l-14} ${d+10}`,e>.6?"var(--good)":"var(--danger)")}
    <!-- 팔 -->
    ${c(t+2,i+6,228,228,16,"var(--fig-body-light)")}
    ${c(228,228,268,240,14,"var(--fig-body-light)")}
    <!-- 머리 -->
    ${M(l,d,24,g(8,0,e),1,!0,92,$)}
    ${p(l-3,d+2,4,e>.6?"var(--good)":"var(--engage)")}
    ${p(t,i,4.5,"var(--good)")}

    <!-- 수평 이동 화살표 -->
    ${w(290,96,248,96,"var(--accent)",2.8)}
    ${v(344,96,"수평으로 턱 당기기","var(--accent-text)","var(--bg-elevated)","var(--accent)")}
    ${v(120,126,"뒷목 길어지게","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(330,146,"목 앞쪽 살짝 힘","var(--engage)","var(--bg-elevated)","var(--engage)")}
    ${v(358,212,"시선은 정면 수평!","var(--text-muted)","var(--bg-elevated)","var(--border)")}
  `,phase:a}}function fe(r){const{p:e,phase:a}=I(r,6.2,"날개뼈 조여 유지","W자로 모으기"),t=240,i=g(66,56,e),o=t-i,n=t+i,l=g(118,126,e),d=g(0,22,e),$=g(0,12,e),u=t-102+$,h=t+102-$,k=178+d,T=u-g(12,26,e),X=h+g(12,26,e),Y=g(118,114,e),B=g(34,18,e);return{svg:`
    <!-- 등/몸통 (뒷모습) -->
    <rect x="${s(t-50)}" y="114" width="100" height="126" rx="28" fill="var(--fig-body)" />
    <!-- 머리 (뒷모습) -->
    <circle cx="${t}" cy="76" r="24" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.6" stroke-opacity="0.3" />
    <path d="M ${t-24} 78 A 24 24 0 1 1 ${t+24} 78 Q ${t} 68 ${t-24} 78 Z" fill="var(--fig-body)" opacity="0.9" />
    <!-- 중앙 척추선 -->
    ${C(`M ${t} 102 L ${t} 236`,"var(--good)",3,"5 4")}

    <!-- 날개뼈(견갑골) 모임 시각화 -->
    <path d="M ${s(t-B-18)} ${s(l+14)} L ${s(t-B)} ${s(l+14)} L ${s(t-B-6)} ${s(l+58)} Z"
      fill="var(--engage)" opacity="${s(g(.32,.85,e))}" />
    <path d="M ${s(t+B+18)} ${s(l+14)} L ${s(t+B)} ${s(l+14)} L ${s(t+B+6)} ${s(l+58)} Z"
      fill="var(--engage)" opacity="${s(g(.32,.85,e))}" />
    ${x(t,l+34,g(34,22,e),22,"var(--engage)",g(.1,.36,e))}

    <!-- W자 가이드 라인 -->
    <polyline points="${s(T)},${s(Y)} ${s(u)},${s(k)} ${t},${s(l+38)} ${s(h)},${s(k)} ${s(X)},${s(Y)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${s(g(.25,.78,e))}" />

    <!-- 양팔 (W 포즈) -->
    ${c(o,l+6,u,k,20,"var(--fig-limb)")}
    ${c(u,k,T,Y,17,"var(--fig-limb)")}
    ${c(n,l+6,h,k,20,"var(--fig-limb)")}
    ${c(h,k,X,Y,17,"var(--fig-limb)")}

    <!-- 관절 -->
    ${p(o,l+6,4.5,"var(--relax)")}
    ${p(n,l+6,4.5,"var(--relax)")}
    ${p(u,k,4.5,"var(--accent)")}
    ${p(h,k,4.5,"var(--accent)")}

    <!-- 화살표: 날개뼈 가운데 아래로 -->
    ${w(t-52,l+34,t-22,l+40,"var(--engage)",2.4)}
    ${w(t+52,l+34,t+22,l+40,"var(--engage)",2.4)}

    ${v(t,260,"등 가운데 아래쪽으로 날개뼈 모으기","var(--engage)","var(--bg-elevated)","var(--engage)")}
    ${v(92,82,"어깨 으쓱 금지","var(--danger)","var(--bg-elevated)","var(--danger)")}
    ${v(386,82,"손등은 뒤쪽","var(--accent-text)","var(--bg-elevated)","var(--good)")}
  `,phase:a}}function he(r){const{p:e,phase:a}=I(r,6.6,"가슴 열고 유지","몸통 앞으로"),t=g(0,32,e),i=175+t*.7,o=190+t,n=122,l=o+6,d=74,$=285,u=$-10,h=132,k=$-10;return{svg:`
    <!-- 문틀 / 벽 -->
    <rect x="${$}" y="28" width="24" height="244" rx="4" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <line x1="60" y1="272" x2="420" y2="272" stroke="var(--border-strong)" stroke-width="2" />

    <!-- 앞가슴(대흉근) 스트레칭 글로우 -->
    ${x(g(208,240,e),128,g(16,26,e),18,"var(--relax)",g(.18,.65,e),-12)}

    <!-- 다리 (런지 스탠스) -->
    ${c(i-4,186,130,266,20,"var(--fig-limb)")}
    ${c(i+8,186,232,266,20,"var(--fig-limb)")}
    <!-- 몸통 -->
    ${y(i,184,o,n,32,"var(--fig-body)")}
    ${C(`M ${i-8} 184 L ${o-8} ${n}`,"var(--good)",3.2,"5 4")}
    <!-- 목 & 머리 -->
    ${y(o,n-6,l-2,d+18,15,"var(--fig-skin)")}
    ${M(l,d,21,0,1,!1)}
    <!-- 벽에 댄 팔 -->
    ${c(o+6,n+4,u,h,17,"var(--fig-body-light)")}
    ${c(u,h,k,76,15,"var(--fig-body-light)")}
    ${p(u,h,4.5,"var(--accent)")}
    ${p(o+6,n+4,4.5,"var(--relax)")}

    <!-- 몸통 이동 화살표 -->
    ${w(132,148,176,148,"var(--accent)",2.8)}
    ${v(98,122,"몸통만 천천히","var(--accent-text)","var(--bg-elevated)","var(--accent)")}
    ${v(368,128,"앞가슴 시원하게 이완","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(368,172,"허리 꺾임 주의!","var(--danger)","var(--bg-elevated)","var(--danger)")}
    ${v(340,62,"문틀 / 벽","var(--text-muted)","var(--bg-elevated)","var(--border)")}
  `,phase:a}}function pe(r){const{s:e}=A(r,7.6),a=Math.sin(r/7.6*Math.PI*2),t=a*24,i=Math.abs(a)<.15?"정면 복귀":a>0?"오른쪽으로 부드럽게 기울이기":"왼쪽으로 부드럽게 기울이기",o=240,n=148,l=a<-.15,d=a>.15,$=t*Math.PI/180,u=o+Math.sin($)*44,h=n-12-Math.cos($)*44,k=d?8*Math.abs(a):0,T=l?8*Math.abs(a):0;return{svg:`
    <!-- 어깨·몸통 (앞모습) -->
    <rect x="${o-52}" y="${n}" width="104" height="118" rx="28" fill="var(--fig-body)" />
    <!-- 팔 자연스럽게 내림 -->
    ${c(o-56,n+12+k,o-72,232+k,18,"var(--fig-limb)")}
    ${c(o+56,n+12+T,o+72,232+T,18,"var(--fig-limb)")}

    <!-- 늘어나는 목 옆면/승모근 하이라이트 -->
    ${d?x(o-26,n-8,22,16,"var(--relax)",.55+.25*e,-22):""}
    ${l?x(o+26,n-8,22,16,"var(--relax)",.55+.25*e,22):""}

    <!-- 목 -->
    ${y(o,n-2,u,h+14,18,"var(--fig-skin)")}
    <!-- 머리 (앞모습) -->
    <g transform="translate(${s(u)}, ${s(h)}) rotate(${s(t)})">
      <circle cx="0" cy="0" r="26" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.6" stroke-opacity="0.35" />
      <path d="M -25 -6 A 26 26 0 0 1 25 -6 Q 0 -16 -25 -6 Z" fill="var(--fig-body)" opacity="0.9" />
      <circle cx="-9" cy="-1" r="2.2" fill="var(--fig-outline)" />
      <circle cx="9" cy="-1" r="2.2" fill="var(--fig-outline)" />
      <path d="M -6 10 Q 0 14 6 10" fill="none" stroke="var(--fig-outline)" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />
    </g>

    <!-- 반대 어깨 내리기 화살표 -->
    ${d?w(o-76,n+28,o-76,n+72,"var(--relax)",2.8):""}
    ${l?w(o+76,n+28,o+76,n+72,"var(--relax)",2.8):""}

    <!-- 손으로 억지로 누르지 않기 배지 -->
    ${v(240,260,"손으로 머리 억지로 누르지 않기!","var(--danger)","var(--bg-elevated)","var(--danger)")}
    ${v(98,128,"반대 어깨 내리기","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(386,128,"고개 무게만 이용","var(--accent-text)","var(--bg-elevated)","var(--good)")}
  `,phase:i}}function be(r){const{p:e,phase:a}=I(r,7,"편안히 호흡하며 유지","가슴·흉추 열기"),t=232,i=g(0,7,e);return{svg:`
    ${z(36,t,408,10)}
    <!-- 둥글게 만 수건 (목 뒤 C커브 위치) -->
    <ellipse cx="148" cy="${t-12}" rx="18" ry="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4" />
    <path d="M 140 ${t-14} A 6 5 0 1 1 154 ${t-11}" fill="none" stroke="var(--accent)" stroke-width="1.8" />
    ${v(148,266,"둥글게 만 수건 (낮게)","var(--accent-text)","var(--bg-elevated)","var(--accent)")}

    <!-- 허리/골반/다리 (무릎 세움) -->
    ${c(274,t-14,336,t-62,22,"var(--fig-limb)")}
    ${c(336,t-62,372,t-8,20,"var(--fig-limb)")}
    <!-- 몸통 (누운 상태 + 흉추 가볍게 신전) -->
    ${y(272,t-16,180,t-18-i,26,"var(--fig-body)")}
    <!-- 가슴/흉추 이완 글로우 -->
    ${x(196,t-28-i,32,13,"var(--relax)",g(.18,.58,e),-6)}
    <!-- 목 C커브 강조 -->
    ${y(178,t-20-i,132,t-20,14,"var(--fig-skin)")}
    ${C(`M 272 ${t-10} Q 225 ${t-14-i} 182 ${t-14-i} Q 152 ${t-26} 126 ${t-14}`,"var(--good)",3.2,"5 4")}

    <!-- 머리 (위를 바라봄) -->
    ${M(108,t-22,22,-88,1,!1)}
    <!-- 편안히 벌린 팔 -->
    ${c(186,t-16-i,208,t-36-i,13,"var(--fig-body-light)")}
    ${p(148,t-24,4.5,"var(--good)")}
    ${p(205,t-16-i,4.5,"var(--relax)")}

    <!-- 호흡 확장 화살표 -->
    ${w(204,t-46-i,204,t-78-i,"var(--relax)",2.4)}
    ${v(208,118,"가슴 천천히 열리며 호흡","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(358,128,"무릎 세워 허리 부담 ↓","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(98,168,"목 C커브 지지","var(--accent-text)","var(--bg-elevated)","var(--accent)")}
  `,phase:a}}function ke(r){const{p:e,phase:a}=I(r,6.8,"허리 힘 빼고 유지","팔꿈치로 상체 들기"),t=236,i=g(188,174,e),o=g(t-22,t-76,e),n=g(136,134,e),l=g(t-24,t-108,e),d=238,$=g(t-18,t-28,e);return{svg:`
    ${z(36,t,408,10)}
    <!-- 다리 (엎드려 뻗음) -->
    ${c(298,t-14,412,t-10,21,"var(--fig-limb)")}
    <!-- 엉덩이/허리 -->
    ${y(298,t-16,d,$,26,"var(--fig-body)")}
    <!-- 상체 -->
    ${y(d,$,i,o,26,"var(--fig-body)")}
    <!-- 요추 전만(허리 이완) 글로우 -->
    ${x(262,t-24,28,15,"var(--relax)",g(.14,.56,e))}
    <!-- 척추 곡선 -->
    ${C(`M 298 ${t-18} Q 252 ${t-14-e*4} ${d} ${$-6} Q ${i+20} ${o-8} ${i} ${o-10}`,"var(--good)",3.4,"5 4")}

    <!-- 팔꿈치 지지 팔 -->
    ${c(i-4,o+6,172,t-10,15,"var(--fig-body-light)")}
    ${c(172,t-10,122,t-8,13,"var(--fig-body-light)")}

    <!-- 목 & 머리 -->
    ${y(i-6,o-8,n+12,l+12,15,"var(--fig-skin)")}
    ${M(n,l,21,g(-12,0,e),-1,!0,64,"var(--good)")}
    ${p(172,t-10,4.5,"var(--engage)")}
    ${p(i,o,4.5,"var(--good)")}

    <!-- 상승 화살표 -->
    ${w(204,t-96,204,t-134,"var(--accent)",2.6)}
    ${v(148,70,"시선은 정면 · 목 길게","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(286,174,"허리·엉덩이 힘 완전히 빼기","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(368,266,"골반은 매트에 닿게 유지","var(--text-muted)","var(--bg-elevated)","var(--border)")}
  `,phase:a}}function me(r){const{p:e,phase:a}=I(r,6.4,"허리 바닥 밀착 유지","반대 팔·다리 뻗기"),t=236,i=162,o=278,n=g(162,86,e),l=g(132,t-22,e),d=g(278,354,e),$=g(162,t-38,e),u=g(338,412,e),h=g(158,t-34,e);return{svg:`
    ${z(36,t,408,10)}
    <!-- 고정된 팔(천장 수직) & 고정된 다리(90/90) -->
    ${c(i,t-18,i,128,13,"var(--fig-prop-dark)")}
    ${c(o,t-16,o+6,158,18,"var(--fig-prop-dark)")}
    ${c(o+6,158,o+62,158,16,"var(--fig-prop-dark)")}

    <!-- 허리-매트 밀착(코어 힘) 글로우 -->
    ${x(236,t-10,38,11,"var(--engage)",g(.28,.72,e))}
    <line x1="196" y1="${t-1}" x2="274" y2="${t-1}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${y(o,t-16,i,t-18,28,"var(--fig-body)")}
    ${C(`M ${o} ${t-10} L ${i} ${t-10}`,"var(--good)",3.2,"5 4")}
    <!-- 머리 -->
    ${M(122,t-24,21,-88,1,!1)}

    <!-- 움직이는 팔(뒤로 뻗기) -->
    ${c(i,t-18,n,l,14,"var(--fig-body-light)")}
    <!-- 움직이는 다리(앞으로 뻗기) -->
    ${c(o,t-16,d,$,20,"var(--fig-limb)")}
    ${c(d,$,u,h,17,"var(--fig-limb)")}

    ${p(i,t-18,4.5,"var(--accent)")}
    ${p(o,t-16,4.5,"var(--accent)")}
    ${p(d,$,4.2,"var(--engage)")}

    <!-- 화살표 -->
    ${w(140,134,94,178,"var(--accent)",2.4)}
    ${w(342,172,392,188,"var(--accent)",2.4)}

    ${v(236,266,"허리 뒤 빈틈 없이 바닥에 밀착!","var(--engage)","var(--bg-elevated)","var(--engage)")}
    ${v(102,86,"반대 팔 천천히 뻗기","var(--accent-text)","var(--bg-elevated)","var(--accent)")}
    ${v(368,96,"허리 들뜨면 높이 올리기","var(--danger)","var(--bg-elevated)","var(--danger)")}
  `,phase:a}}function ye(r){const{p:e,phase:a}=I(r,6.4,"일직선 유지","팔·다리 수평 뻗기"),t=238,i=258,o=176,n=166,l=g(176,86,e),d=g(t-6,n-2,e),$=g(258,376,e),u=g(t-6,n-4,e),h=g(258,320,e),k=g(t-6,n-2,e);return{svg:`
    ${z(36,t,408,10)}
    <!-- 머리~꼬리뼈 일직선 가이드 -->
    <line x1="88" y1="${n-2}" x2="384" y2="${n-2}" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${s(g(.3,.85,e))}" />

    <!-- 지지 팔 & 지지 다리 -->
    ${c(o,n+6,o,t-6,15,"var(--fig-prop-dark)")}
    ${c(i,n+6,i,t-6,19,"var(--fig-prop-dark)")}

    <!-- 몸통 -->
    ${y(i,n,o,n,28,"var(--fig-body)")}
    <!-- 코어/둔근 안정화 글로우 -->
    ${x(222,n+6,30,14,"var(--engage)",g(.2,.65,e))}
    ${C(`M ${i} ${n-8} L ${o} ${n-8}`,"var(--good)",3.2,"5 4")}

    <!-- 목 & 머리 -->
    ${y(o-6,n-4,142,n-12,14,"var(--fig-skin)")}
    ${M(132,n-16,19,42,-1,!1)}

    <!-- 움직이는 팔(앞으로 수평) -->
    ${c(o-2,n+2,l,d,15,"var(--fig-body-light)")}
    <!-- 움직이는 다리(뒤로 수평) -->
    ${c(i+4,n+2,h,k,19,"var(--fig-limb)")}
    ${c(h,k,$,u,16,"var(--fig-limb)")}

    ${p(o,n,4.5,"var(--good)")}
    ${p(i,n,4.5,"var(--good)")}

    ${w(128,n-36,78,n-36,"var(--accent)",2.4)}
    ${w(318,n-36,376,n-36,"var(--accent)",2.4)}

    ${v(230,110,"머리 ~ 꼬리뼈 수평 일직선","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(224,266,"배·엉덩이에 힘 (허리 꺾임 금지!)","var(--engage)","var(--bg-elevated)","var(--engage)")}
  `,phase:a}}function xe(r){const{s:e}=A(r,6.4),a=e>.5,t=a?"들이마시며 소 자세 (가슴 열기)":"내쉬며 고양이 자세 (등 말기)",i=238,o=178,n=286,l=166,d=g(-34,18,e),$=g(74,22,e),u=g(l+2,l-22,e),h=l+d,k=a?"var(--engage)":"var(--relax)";return{svg:`
    ${z(36,i,408,10)}
    <!-- 팔 & 다리 (네 발 기기) -->
    ${c(o,l+6,o,i-6,16,"var(--fig-body-light)")}
    ${c(n,l+6,n,i-6,20,"var(--fig-limb)")}

    <!-- 유연하게 휘는 등/허리 -->
    <path d="M ${n} ${l} Q ${s((o+n)/2)} ${s(h)} ${o} ${l}"
      fill="none" stroke="var(--fig-body)" stroke-width="30" stroke-linecap="round" />
    ${x((o+n)/2,h,42,16,k,.35)}
    ${C(`M ${n} ${l-4} Q ${s((o+n)/2)} ${s(h-6)} ${o} ${l-4}`,k,3.8,"6 4")}

    <!-- 목 & 머리 -->
    ${y(o-6,l-2,140,u+6,14,"var(--fig-skin)")}
    ${M(132,u,20,$,-1,!1)}
    ${p(o,l,4.5,"var(--good)")}
    ${p(n,l,4.5,"var(--good)")}
    ${p((o+n)/2,h-6,5,k)}

    <!-- 움직임 방향 화살표 -->
    ${a?w(232,l+12,232,l+46,"var(--engage)",2.6):w(232,l-12,232,l-54,"var(--relax)",2.6)}

    ${v(232,74,a?"소 자세: 가슴 앞으로 열기":"고양이 자세: 등 천천히 말기",k,"var(--bg-elevated)",k)}
    ${v(240,266,"허리 한 곳만 꺾지 말고 등 전체를 부드럽게","var(--text-muted)","var(--bg-elevated)","var(--border)")}
  `,phase:t}}function we(r){const{s:e}=A(r,5.8),a=e*6,t=238;return{svg:`
    ${z(30,t,420,10)}
    <!-- 의자/소파/쿠션 박스 -->
    <rect x="304" y="156" width="118" height="82" rx="12" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="2" />
    <text x="363" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)" font-family="inherit">의자 · 소파 · 쿠션</text>

    <!-- 90도 직각 가이드 -->
    <path d="M 244 198 L 244 176 L 266 176" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="226" y="176" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>
    <path d="M 278 144 L 300 144 L 300 166" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="300" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>

    <!-- 허리 감압 글로우 -->
    ${x(196,t-12,46,13,"var(--relax)",.35+e*.25)}
    <line x1="150" y1="${t-2}" x2="244" y2="${t-2}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 (완전 편안한 밀착) -->
    ${y(248,t-16,140,t-16,26,"var(--fig-body)")}
    <!-- 복식 호흡 표시 -->
    <ellipse cx="204" cy="${s(t-28-a*.6)}" rx="26" ry="${s(8+a*.6)}" fill="var(--relax)" opacity="${s(.18+e*.22)}" />
    <!-- 머리 (낮은 베개 optional) -->
    <rect x="76" y="${t-12}" width="42" height="10" rx="5" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.4" />
    ${M(98,t-24,21,-88,1,!1)}

    <!-- 다리 90/90 -->
    ${c(252,t-16,266,146,22,"var(--fig-limb)")}
    ${c(266,146,386,146,19,"var(--fig-limb)")}
    ${p(252,t-16,4.5,"var(--good)")}
    ${p(266,146,4.5,"var(--good)")}

    <!-- 배 위에 얹은 팔 -->
    ${c(148,t-18,196,t-28-a*.5,13,"var(--fig-body-light)")}

    ${w(204,t-46,204,t-72-a,"var(--relax)",2.4)}
    ${v(188,114,"깊은 복식 호흡 (허리 감압)","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(196,266,"허리가 바닥에 빈틈없이 닿아 휴식","var(--accent-text)","var(--bg-elevated)","var(--good)")}
  `,phase:e>.5?"코로 천천히 들이마시기":"입으로 길게 내쉬기"}}function Se(r){const{s:e}=A(r,4.5),a=236;return{svg:`
    <!-- 침대 매트리스 -->
    <rect x="28" y="${a}" width="424" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <!-- 높은 베개 2개 겹침 -->
    <rect x="66" y="${a-46}" width="84" height="46" rx="18" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.8" />
    <rect x="74" y="${a-64}" width="68" height="28" rx="14" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.8" />
    ${v(106,260,"높은 베개!","var(--danger)","var(--bg-elevated)","var(--danger)")}

    <!-- 몸통 (누워있는데 목만 심하게 꺾임) -->
    ${y(292,a-16,166,a-18,26,"var(--fig-body)")}
    <!-- 다리 -->
    ${c(294,a-14,412,a-12,20,"var(--fig-limb)")}
    <!-- 심하게 꺾인 목 & 과굴곡 빨간 경고선 -->
    ${y(162,a-22,132,a-66,15,"var(--fig-skin)")}
    ${x(152,a-44,18,22,"var(--danger)",.3+e*.28,-22)}
    ${C(`M 290 ${a-10} L 172 ${a-12} Q 146 ${a-22} 128 ${a-66}`,"var(--danger)",4.2,"6 4")}

    <!-- 머리 (턱을 가슴으로 꺾어 아래를 내려다봄) -->
    ${M(132,a-82,22,-26,1,!0,128,"var(--danger)")}

    <!-- 팔꿈치 들뜨고 폰이 배 위 아래에 있음 -->
    ${c(172,a-22,212,a-42,14,"var(--fig-body-light)")}
    ${c(212,a-42,248,a-86,12,"var(--fig-body-light)")}
    <!-- 스마트폰 -->
    <rect x="246" y="${a-104}" width="12" height="30" rx="3" transform="rotate(24 252 ${a-89})" fill="#1e293b" stroke="var(--danger)" stroke-width="1.8" />

    ${K(154,a-46,18,"경추 과굴곡!")}
    ${K(244,a-18,12,"")}
    ${v(330,122,"시선 아래로 쏠림 · 목 압박 3~4배","var(--danger)","var(--bg-elevated)","var(--danger)")}
  `,phase:"높은 베개 + 목 꺾임 (X)"}}function Me(r){const{s:e}=A(r,4.5),a=236;return{svg:`
    <!-- 침대 -->
    <rect x="28" y="${a}" width="424" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <!-- 비스듬히 휘어진 척추선(정면/윗모습 개념) -->
    ${C("M 122 146 Q 160 192 222 184 Q 282 176 346 198","var(--danger)",4.2,"6 4")}

    <!-- 낮은/불안정 베개 -->
    <rect x="70" y="${a-28}" width="72" height="28" rx="12" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.6" />
    <!-- 눌리는 아래쪽 어깨 -->
    ${x(178,a-18,28,14,"var(--danger)",.35+e*.28)}

    <!-- 옆으로 누운 몸통 -->
    ${y(178,a-28,304,a-28,30,"var(--fig-body)")}
    <!-- 구부린 다리 -->
    ${c(304,a-28,356,a-56,20,"var(--fig-limb)")}
    ${c(356,a-56,404,a-22,18,"var(--fig-limb)")}
    <!-- 꺾인 목과 머리 -->
    ${y(168,a-36,128,a-68,15,"var(--fig-skin)")}
    ${M(120,a-82,22,-16,1,!0,120,"var(--danger)")}

    <!-- 팔과 스마트폰 -->
    ${c(186,a-40,224,a-54,14,"var(--fig-body-light)")}
    ${c(224,a-54,242,a-96,12,"var(--fig-body-light)")}
    <rect x="238" y="${a-116}" width="11" height="32" rx="3" fill="#1e293b" stroke="var(--danger)" stroke-width="1.8" />

    ${K(138,a-56,16,"목 옆으로 꺾임")}
    ${K(178,a-16,16,"")}
    ${v(182,260,"한쪽 어깨 눌림 · 팔 저림","var(--danger)","var(--bg-elevated)","var(--danger)")}
    ${v(330,108,"척추 비대칭 휘어짐!","var(--danger)","var(--bg-elevated)","var(--danger)")}
  `,phase:"옆으로 누워 어깨 눌림 (X)"}}function Ce(r){const{s:e}=A(r,5.2),a=236;return{svg:`
    <!-- 침대 매트리스 -->
    <rect x="24" y="${a}" width="432" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />

    <!-- 1) 목 뒤 낮은 베개/수건 -->
    <ellipse cx="122" cy="${a-11}" rx="20" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />
    <!-- 2) 양 팔꿈치 밑 쿠션 -->
    <rect x="166" y="${a-34}" width="42" height="22" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" />
    <!-- 3) 무릎 아래 베개 1개 -->
    <rect x="306" y="${a-34}" width="54" height="34" rx="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />

    <!-- 중립 허리 밀착선 -->
    ${x(236,a-10,42,9,"var(--good)",.25+e*.18)}
    <line x1="184" y1="${a-2}" x2="278" y2="${a-2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${y(278,a-16,152,a-18,26,"var(--fig-body)")}
    <!-- 무릎 베개 덕분에 살짝 굽힌 편안한 다리 -->
    ${c(278,a-16,334,a-46,21,"var(--fig-limb)")}
    ${c(334,a-46,408,a-12,19,"var(--fig-limb)")}

    <!-- 목 C커브 & 머리 (위를 수직으로 바라봄) -->
    ${y(152,a-18,114,a-18,14,"var(--fig-skin)")}
    ${C(`M 278 ${a-10} L 154 ${a-12} Q 124 ${a-22} 102 ${a-12}`,"var(--good)",3.6,"5 4")}
    ${M(94,a-24,21,-88,1,!0,128,"var(--good)")}

    <!-- 팔꿈치를 쿠션 위에 얹고 손목을 꺾지 않은 채 폰을 시선 수직 위에 들기 -->
    ${c(156,a-20,184,a-36,14,"var(--fig-body-light)")}
    ${c(184,a-36,116,98,12,"var(--fig-body-light)")}
    <!-- 스마트폰 (시선 수직 위 수평 배치) -->
    <rect x="78" y="80" width="44" height="10" rx="3" fill="#0f172a" stroke="var(--good)" stroke-width="2" />
    ${p(184,a-36,4.5,"var(--good)")}
    ${p(122,a-18,4.5,"var(--good)")}
    ${p(334,a-46,4.5,"var(--good)")}

    <!-- 3점 지지 라벨 -->
    ${v(98,56,"시선 수직 위 스마트폰","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(102,264,"① 낮은 목 베개","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(208,264,"② 팔꿈치 쿠션","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(336,264,"③ 무릎 아래 베개","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(286,116,"손목 꺾임 없이 편안히","var(--relax)","var(--bg-elevated)","var(--relax)")}
  `,phase:"3점 지지 + 시선 수직 위 (O)"}}function U(r){const i=r*Math.PI/180,o=248+Math.cos(i)*26,n=220+Math.sin(i)*26;return{frame:`
    <!-- 바닥선 -->
    <line x1="60" y1="264" x2="390" y2="264" stroke="var(--border-strong)" stroke-width="2.2" />
    <!-- 실내자전거 본체 -->
    <rect x="130" y="256" width="190" height="8" rx="4" fill="var(--fig-prop-dark)" />
    <!-- 앞 휠 -->
    <circle cx="298" cy="222" r="32" fill="var(--bg-elevated)" stroke="var(--fig-prop-dark)" stroke-width="6" />
    <circle cx="298" cy="222" r="7" fill="var(--fig-prop-dark)" />
    <!-- 프레임 -->
    <line x1="196" y1="256" x2="216" y2="188" stroke="var(--fig-prop-dark)" stroke-width="8" stroke-linecap="round" />
    <line x1="216" y1="188" x2="248" y2="220" stroke="var(--fig-prop-dark)" stroke-width="7" stroke-linecap="round" />
    <line x1="248" y1="220" x2="298" y2="222" stroke="var(--fig-prop-dark)" stroke-width="7" stroke-linecap="round" />
    <line x1="298" y1="222" x2="282" y2="146" stroke="var(--fig-prop-dark)" stroke-width="8" stroke-linecap="round" />
    <!-- 핸들바 -->
    <line x1="282" y1="146" x2="266" y2="136" stroke="var(--fig-outline)" stroke-width="6" stroke-linecap="round" />
    <!-- 안장 -->
    <rect x="192" y="176" width="44" height="10" rx="5" fill="var(--fig-outline)" />
    <!-- 크랭크 & 페달 -->
    <circle cx="248" cy="220" r="14" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="3" />
    <line x1="248" y1="220" x2="${s(o)}" y2="${s(n)}" stroke="var(--fig-outline)" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${s(o-10)}" y="${s(n-3)}" width="20" height="6" rx="3" fill="var(--fig-outline)" />
  `,px:o,py:n}}function Te(r){const e=r*150%360,{frame:a,px:t,py:i}=U(e),{s:o}=A(r,4),n=212,l=172,d=(n+t)*.5+28,$=(l+i)*.5-12;return{svg:`
    <!-- 2층 침대 상단 프레임 (높은 태블릿 위치) -->
    <rect x="336" y="28" width="124" height="236" rx="4" fill="none" stroke="var(--fig-prop-dark)" stroke-width="4" />
    <line x1="336" y1="74" x2="460" y2="74" stroke="var(--fig-prop-dark)" stroke-width="5" />
    <rect x="348" y="60" width="98" height="14" rx="4" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.4" />
    <!-- 높은 곳에 놓인 태블릿 -->
    <rect x="352" y="34" width="12" height="34" rx="3" transform="rotate(-16 358 51)" fill="#0f172a" stroke="var(--danger)" stroke-width="2" />
    ${v(400,96,"2층 침대 위 (너무 높음)","var(--danger)","var(--bg-elevated)","var(--danger)")}

    ${a}
    <!-- 다리 페달링 -->
    ${c(n,l,d,$,17,"var(--fig-limb)")}
    ${c(d,$,t,i,14,"var(--fig-limb)")}

    <!-- 구부정한 등 + 뒤로 젖힌 목 -->
    <path d="M ${n} ${l} Q 186 128 242 106" fill="none" stroke="var(--fig-body)" stroke-width="26" stroke-linecap="round" />
    ${x(196,138,18,22,"var(--danger)",.25+o*.25)}
    ${x(244,88,14,16,"var(--danger)",.35+o*.28)}
    ${C(`M ${n-6} ${l-4} Q 180 128 238 106 Q 246 92 238 78`,"var(--danger)",4,"6 4")}

    <!-- 팔 -->
    ${c(240,110,266,138,13,"var(--fig-body-light)")}
    <!-- 머리 (고개를 뒤로 확 젖혀 올려다봄) -->
    ${M(244,72,20,-28,1,!0,128,"var(--danger)")}

    ${K(244,92,14,"경추 과신전!")}
    ${K(194,142,14,"")}
    ${v(112,136,"등 구부정 + 허리 압박","var(--danger)","var(--bg-elevated)","var(--danger)")}
  `,phase:"고개 젖힘 + 등 굽음 (X)"}}function Ee(r){const e=r*150%360,{frame:a,px:t,py:i}=U(e),o=212,n=172,l=228,d=104,$=(o+t)*.5+28,u=(n+i)*.5-12;return{svg:`
    <!-- 2층 침대 프레임 -->
    <rect x="338" y="28" width="122" height="236" rx="4" fill="none" stroke="var(--fig-prop-dark)" stroke-width="3.5" opacity="0.7" />
    <line x1="338" y1="74" x2="460" y2="74" stroke="var(--fig-prop-dark)" stroke-width="4.5" opacity="0.8" />
    <!-- 난간에서 내려오는 거치대/암 -->
    <path d="M 338 74 L 338 118 L 352 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    <!-- 눈높이보다 10~15도 아래 태블릿 -->
    <rect x="348" y="96" width="10" height="36" rx="3" transform="rotate(14 353 114)" fill="#0f172a" stroke="var(--good)" stroke-width="2" />

    <!-- 눈높이 수평 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="68" x2="354" y2="68" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="68" x2="348" y2="106" stroke="var(--good)" stroke-width="2.3" stroke-dasharray="5 3" />
    <path d="M 284 68 A 48 48 0 0 1 280 83" fill="none" stroke="var(--accent)" stroke-width="2.2" />
    ${v(396,152,"눈높이 -10~15°","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(402,56,"하향 거치대/암","var(--text-muted)","var(--bg-elevated)","var(--border)")}

    ${a}
    <!-- 다리 페달링 -->
    ${c(o,n,$,u,17,"var(--fig-limb)")}
    ${c($,u,t,i,14,"var(--fig-limb)")}

    <!-- 골반 세우고 중립 척추 -->
    ${y(o,n,l,d,26,"var(--fig-body)")}
    ${C(`M ${o-6} ${n-2} L ${l-8} ${d} L 228 76`,"var(--good)",3.6,"5 4")}
    <!-- 팔 (살짝 굽혀 편안하게) -->
    ${c(l+2,d+6,250,128,13,"var(--fig-body-light)")}
    ${c(250,128,268,138,12,"var(--fig-body-light)")}
    <!-- 머리 (시선 살짝 아래) -->
    ${M(228,70,20,10,1,!1)}
    ${p(o,n,4.5,"var(--good)")}
    ${p(l,d,4.5,"var(--good)")}

    ${v(114,122,"어깨 힘 빼기 · 등 중립","var(--accent-text)","var(--bg-elevated)","var(--good)")}
    ${v(126,176,"골반 세워 앉기","var(--relax)","var(--bg-elevated)","var(--relax)")}
  `,phase:"눈높이 -10~15° + 허리 중립 (O)"}}function Le(r){const e=(r%5.6+5.6)%5.6/5.6,a=e<.55?90:90+(e-.55)/.45*360,t=e<.55?"최하단(6시) 무릎 15~20° 체크!":"페달링 회전 확인",{frame:i,px:o,py:n}=U(a),l=212,d=166,$=e<.55?236:(l+o)*.5+26,u=e<.55?204:(d+n)*.5-10,h=e<.55;return{svg:`
    ${i}
    <!-- 다리 -->
    ${c(l,d,$,u,19,"var(--fig-limb)")}
    ${c($,u,o,n,16,"var(--fig-limb)")}
    <!-- 몸통 (중립) -->
    ${y(l,d,224,102,26,"var(--fig-body)")}
    ${c(226,106,266,138,13,"var(--fig-body-light)")}
    ${M(226,70,20,6,1,!1)}

    <!-- 무릎 각도 측정 호 (최하단 시 강조) -->
    ${h?`
      <line x1="${l}" y1="${d}" x2="${$+18}" y2="${u+28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${$}" y1="${u}" x2="${s(o)}" y2="${s(n)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${$+10} ${u+18} A 22 22 0 0 0 ${$+5} ${u+24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${x($,u,18,18,"var(--good)",.28)}
      ${v(330,192,"무릎 살짝 굽힘 15~20°!","var(--accent-text)","var(--bg-elevated)","var(--good)")}
      ${w(290,206,252,206,"var(--good)",2.2)}
    `:""}
    ${p(l,d,4.5,"var(--good)")}
    ${p($,u,5,"var(--accent)")}
    ${p(o,n,4,"var(--good)")}

    ${v(120,166,"안장 높이 기준점","var(--relax)","var(--bg-elevated)","var(--relax)")}
    ${v(120,212,"6시 최하단 정지 체크","var(--text-muted)","var(--bg-elevated)","var(--border)")}
  `,phase:t}}const Ie={"chin-tuck":ue,"w-squeeze":fe,"doorway-chest":he,"neck-side":pe,"towel-thoracic":be,mckenzie:ke,"dead-bug":me,"bird-dog":ye,"cat-cow":xe,"rest-9090":we,"phone-bad-high":Se,"phone-bad-side":Me,"phone-good":Ce,"bike-bad":Te,"bike-good":Ee,"bike-saddle":Le};let V=null,D=0;const R=new Map;function Ae(){R.clear()}function Xe(r,e,a,t){R.set(r,{id:r,animationKey:e,svgEl:a,phaseEl:t,elapsed:.4,playing:!0,speed:1}),ne(R.get(r)),Oe()}function Ye(r){const e=R.get(r);return e?(e.playing=!e.playing,e.playing):!0}function Be(r){const e=R.get(r);return e?(e.speed=e.speed===1?.5:1,e.speed):1}function ne(r){const e=Ie[r.animationKey];if(!e||!r.svgEl)return;const{svg:a,phase:t}=e(r.elapsed);r.svgEl.innerHTML=a,r.phaseEl&&r.phaseEl.textContent!==t&&(r.phaseEl.textContent=t)}function ie(r){const e=D?Math.min(.05,(r-D)/1e3):.016;D=r,R.forEach(a=>{a.playing&&(a.elapsed+=e*a.speed,ne(a))}),V=requestAnimationFrame(ie)}function Oe(){V===null&&(D=0,V=requestAnimationFrame(ie))}function m(r,e=18){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" aria-hidden="true">${{spine:'<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>',neck:'<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',back:'<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bike:'<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',soundOn:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',soundOff:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',play:'<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>',reset:'<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'}[r]||""}</svg>`}let O=null,_=!1;function He(){if(!O&&typeof window<"u"){const r=window.AudioContext||window.webkitAudioContext;r&&(O=new r)}return O&&O.state==="suspended"&&O.resume().catch(()=>{}),O}function Pe(){return _}function oe(r){return _=!!r,_}function S(r,e=.14,a=.08,t=0,i="sine"){if(_)return;const o=He();if(!o)return;const n=o.currentTime+t,l=o.createOscillator(),d=o.createGain();l.type=i,l.frequency.setValueAtTime(r,n),d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(a,n+.02),d.gain.exponentialRampToValueAtTime(1e-4,n+e),l.connect(d),d.connect(o.destination),l.start(n),l.stop(n+e+.02)}function J(){S(523.25,.16,.08,0,"sine"),S(659.25,.2,.07,.12,"sine")}function Ke(){S(587.33,.09,.055,0,"triangle")}function Re(){S(523.25,.15,.07,0,"sine"),S(659.25,.15,.07,.12,"sine"),S(783.99,.28,.08,.24,"sine")}function ze(){S(523.25,.16,.07,0,"sine"),S(659.25,.16,.07,.13,"sine"),S(783.99,.16,.07,.26,"sine"),S(1046.5,.42,.09,.4,"sine")}function qe(){S(659.25,.35,.09,0,"sine"),S(523.25,.35,.08,.28,"sine"),S(659.25,.35,.09,.65,"sine"),S(783.99,.55,.1,.95,"sine")}const se="posture-guide-theme",le="posture-guide-font",de="posture-guide-mute",ce="posture-guide-done";function ge(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Ne(){try{const r=JSON.parse(localStorage.getItem(ce)||"{}");if(r.date===ge()&&r.done)return r.done}catch{}return{}}function je(r){localStorage.setItem(ce,JSON.stringify({date:ge(),done:r}))}const f={tab:"neck",theme:localStorage.getItem(se)||"light",fontSize:localStorage.getItem(le)||"normal",muted:localStorage.getItem(de)==="1",doneToday:Ne()};oe(f.muted);document.documentElement.setAttribute("data-theme",f.theme);document.documentElement.setAttribute("data-font",f.fontSize);const Q=new Map,G=1200;let b={remaining:G,running:!1,intervalId:null,alertShown:!1};function ve(r){const e=Math.max(0,Math.ceil(r)),a=Math.floor(e/60),t=e%60;return`${String(a).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function De(){Q.forEach(r=>{r.intervalId&&(clearInterval(r.intervalId),r.intervalId=null),r.running=!1})}function ee(r){return Q.has(r.id)||Q.set(r.id,{holdTotal:r.defaultHold,restTotal:r.defaultRest,setsTotal:r.defaultSets,mode:"idle",remaining:r.defaultHold,currentSet:1,running:!1,intervalId:null}),Q.get(r.id)}function H(r){const e=document.querySelector(`[data-ex-id="${r.id}"]`);if(!e)return;const a=ee(r),t=e.querySelector(".timer-digits"),i=e.querySelector(".timer-meta"),o=e.querySelector(".timer-progress-fill"),n=e.querySelector(".timer-start-btn");if(a.mode==="done")t.textContent="완료!",t.className="timer-digits is-done",i.textContent=`${a.setsTotal}세트 모두 끝냈어요`,o.style.width="100%",o.className="timer-progress-fill",n.innerHTML=`${m("reset",16)} 다시 하기`;else if(a.mode==="rest"){t.textContent=`휴식 ${a.remaining}초`,t.className="timer-digits is-rest",i.textContent=`다음 ${a.currentSet} / ${a.setsTotal} 세트 준비`;const l=(a.restTotal-a.remaining)/a.restTotal*100;o.style.width=`${Math.max(0,Math.min(100,l))}%`,o.className="timer-progress-fill is-rest",n.innerHTML=a.running?`${m("pause",16)} 일시정지`:`${m("play",16)} 이어하기`}else{t.textContent=`${a.remaining}초`,t.className="timer-digits",i.textContent=`${a.currentSet} / ${a.setsTotal} 세트 · ${a.holdTotal}초 유지`;const l=a.mode==="idle"?0:(a.holdTotal-a.remaining)/a.holdTotal*100;o.style.width=`${Math.max(0,Math.min(100,l))}%`,o.className="timer-progress-fill",n.innerHTML=a.running?`${m("pause",16)} 일시정지`:`${m("play",16)} 시작`}if(f.doneToday[r.id]){e.classList.add("is-completed");const l=e.querySelector(".done-badge");l&&(l.hidden=!1)}}function Qe(r){const e=ee(r);if(e.mode==="done"){$e(r);return}if(e.running){clearInterval(e.intervalId),e.intervalId=null,e.running=!1,H(r);return}e.mode==="idle"&&(e.mode="work",e.remaining=e.holdTotal),e.running=!0,J(),H(r),e.intervalId=setInterval(()=>{e.remaining-=1,e.remaining>0&&e.remaining<=3&&Ke(),e.remaining<=0&&(e.mode==="work"?e.currentSet>=e.setsTotal?(clearInterval(e.intervalId),e.intervalId=null,e.running=!1,e.mode="done",e.remaining=0,f.doneToday[r.id]=!0,je(f.doneToday),ze(),Ze()):(e.mode="rest",e.remaining=e.restTotal,e.currentSet+=1,Re()):e.mode==="rest"&&(e.mode="work",e.remaining=e.holdTotal,J())),H(r)},1e3)}function $e(r){const e=ee(r);e.intervalId&&(clearInterval(e.intervalId),e.intervalId=null),e.mode="idle",e.remaining=e.holdTotal,e.currentSet=1,e.running=!1,H(r)}function Ze(){const r=document.querySelector(".progress-pill");if(!r)return;const e=f.tab==="neck"?F:f.tab==="back"?W:null;if(!e)return;const a=e.filter(t=>f.doneToday[t.id]).length;r.innerHTML=`${m("check",16)} 오늘 완료 <strong>${a} / ${e.length}</strong>`}function P(r,e=""){return`
    <div class="anim-stage-wrap ${e}" data-stage-wrap="${r}">
      <div class="stage-top-badges">
        <span class="phase-chip" data-phase="${r}">준비 · 호흡</span>
      </div>
      <svg class="anim-svg" viewBox="0 0 480 300" data-svg="${r}" role="img" aria-label="자세 교정 움직이는 벡터 일러스트"></svg>
      <div class="stage-controls">
        <div class="stage-btn-group">
          <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${r}">
            ${m("pause",14)} 일시정지
          </button>
          <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${r}">
            1x 속도
          </button>
        </div>
        <span class="breath-hint">100% 자체 제작 벡터 모션</span>
      </div>
    </div>
  `}function Fe(r){const e=!!f.doneToday[r.id];return`
    <article class="exercise-card ${e?"is-completed":""}" data-ex-id="${r.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${r.number}</span>
            <span class="diff-badge">${r.difficulty}</span>
            <span class="done-badge" ${e?"":"hidden"}>오늘 완료</span>
          </div>
          <h2 class="card-title">${r.title}</h2>
          <p class="card-sub">${r.targetTag}</p>
        </div>
      </div>

      ${P(r.id)}

      <div class="card-body">
        <ul class="points-list">
          ${r.keyPoints.map(a=>`
            <li class="point-item">
              <span class="point-tag ${a.type}">${a.label}</span>
              <span>${a.text}</span>
            </li>`).join("")}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${r.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${r.defaultHold}초</span>
              <span class="timer-meta">1 / ${r.defaultSets} 세트 · ${r.defaultHold}초 유지</span>
            </div>
            <span class="diff-badge">${r.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${r.id}">
              ${m("play",16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${r.id}" aria-label="타이머 초기화">
              ${m("reset",16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function te(){return`
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `}function re(r,e){const a=e.filter(t=>f.doneToday[t.id]).length;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${r.fullTitle}</h1>
        <p class="section-subtitle">${r.subtitle}</p>
      </div>
      <div class="progress-pill">${m("check",16)} 오늘 완료 <strong>${a} / ${e.length}</strong></div>
    </section>
    ${te()}
    <div class="cards-grid">
      ${e.map(Fe).join("")}
    </div>
  `}function We(r){const{badCases:e,bestCase:a}=j;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${r.fullTitle}</h1>
        <p class="section-subtitle">${r.subtitle}</p>
      </div>
    </section>
    ${te()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${e.map(t=>`
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${t.badge}</span>
            <h2 class="card-title">${t.title}</h2>
          </div>
          ${P(t.id,"is-danger")}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${t.warnings.map(i=>`<li>${i}</li>`).join("")}
            </ul>
          </div>
        </article>`).join("")}
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">그나마 최선의 자세 (O)</div>
    <article class="compare-card is-good single-wide">
      <div class="compare-card-head">
        <span class="ox-badge good">${a.badge}</span>
        <h2 class="card-title">${a.title}</h2>
      </div>
      <div class="compare-body-split">
        ${P(a.id,"is-good")}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${a.checklist.map(t=>`<li><strong>${t.title}</strong>${t.desc}</li>`).join("")}
          </ul>
          <div class="best-tip-banner">💡 ${a.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${m("bell",18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${ve(b.remaining)}</div>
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
  `}function _e(r){const{badCase:e,goodCase:a,saddleCheck:t}=L;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${r.fullTitle}</h1>
        <p class="section-subtitle">${r.subtitle}</p>
      </div>
    </section>
    ${te()}

    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${e.badge}</span>
          <h2 class="card-title">${e.title}</h2>
        </div>
        ${P(e.id,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${e.warnings.map(i=>`<li>${i}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${a.badge}</span>
          <h2 class="card-title">${a.title}</h2>
        </div>
        ${P(a.id,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${a.checklist.map(i=>`<li><strong>${i.title}</strong>${i.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <article class="compare-card is-good single-wide">
      <div class="compare-card-head">
        <span class="ox-badge good">${t.badge}</span>
        <h2 class="card-title">${t.title}</h2>
      </div>
      <div class="compare-body-split">
        ${P(t.id,"is-good")}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${t.guides.map(i=>`
              <div class="saddle-chip is-${i.status}">
                <strong>${i.status==="good"?"⭕":"⚠️"} ${i.label}</strong>
                <span>${i.desc}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `}function q(){const r=document.getElementById("alarm-clock"),e=document.getElementById("alarm-toggle-btn"),a=document.getElementById("alarm-status-msg");r&&(r.textContent=ve(b.remaining)),e&&(e.innerHTML=b.running?`${m("pause",16)} 일시정지`:`${m("play",16)} ${b.remaining===G?"20분 시작":"계속"}`),a&&a.classList.toggle("is-visible",b.alertShown)}function Ge(){if(b.running){clearInterval(b.intervalId),b.intervalId=null,b.running=!1,q();return}b.remaining<=0&&(b.remaining=G),b.alertShown=!1,b.running=!0,J(),q(),b.intervalId=setInterval(()=>{b.remaining-=1,b.remaining<=0&&(clearInterval(b.intervalId),b.intervalId=null,b.remaining=0,b.running=!1,b.alertShown=!0,qe(),navigator.vibrate&&navigator.vibrate([200,120,200])),q()},1e3)}function Ve(){b.intervalId&&(clearInterval(b.intervalId),b.intervalId=null),b.running=!1,b.remaining=G,b.alertShown=!1,q()}function E(r,e){const a=document.querySelector(`[data-svg="${r}"]`),t=document.querySelector(`[data-phase="${r}"]`);a&&Xe(r,e,a,t)}function Z(){De(),Ae();const r=N.find(t=>t.id===f.tab)||N[0];let e="";f.tab==="neck"?e=re(r,F):f.tab==="back"?e=re(r,W):f.tab==="phone"?e=We(r):f.tab==="bike"&&(e=_e(r));const a=document.getElementById("app");a.innerHTML=`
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
          <button type="button" class="icon-btn ${f.muted?"":"is-active"}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${m(f.muted?"soundOff":"soundOn",17)}
            <span>${f.muted?"음소거":"소리"}</span>
          </button>
          <button type="button" class="icon-btn ${f.fontSize==="large"?"is-active":""}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${f.fontSize==="large"?"A+":"A"}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${m(f.theme==="dark"?"sun":"moon",17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${N.map(t=>`
          <button type="button" class="tab-btn ${f.tab===t.id?"is-active":""}" data-tab="${t.id}">
            ${m(t.icon,18)}
            <span>${t.label}</span>
          </button>`).join("")}
      </nav>
    </div>

    <main class="main-content">${e}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${N.map(t=>`
        <button type="button" class="bottom-tab-btn ${f.tab===t.id?"is-active":""}" data-tab="${t.id}">
          ${m(t.icon,20)}
          <span>${t.shortLabel}</span>
        </button>`).join("")}
    </nav>
  `,f.tab==="neck"?F.forEach(t=>{E(t.id,t.animationKey),H(t)}):f.tab==="back"?W.forEach(t=>{E(t.id,t.animationKey),H(t)}):f.tab==="phone"?(j.badCases.forEach(t=>E(t.id,t.animationKey)),E(j.bestCase.id,j.bestCase.animationKey),q()):f.tab==="bike"&&(E(L.badCase.id,L.badCase.animationKey),E(L.goodCase.id,L.goodCase.animationKey),E(L.saddleCheck.id,L.saddleCheck.animationKey)),Je()}function Je(){var e,a,t,i,o;document.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{const l=n.getAttribute("data-tab");l&&l!==f.tab&&(f.tab=l,Z(),window.scrollTo({top:0,behavior:"smooth"}))})}),(e=document.getElementById("btn-theme"))==null||e.addEventListener("click",()=>{f.theme=f.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",f.theme),localStorage.setItem(se,f.theme),Z()}),(a=document.getElementById("btn-font"))==null||a.addEventListener("click",()=>{f.fontSize=f.fontSize==="large"?"normal":"large",document.documentElement.setAttribute("data-font",f.fontSize),localStorage.setItem(le,f.fontSize),Z()}),(t=document.getElementById("btn-mute"))==null||t.addEventListener("click",()=>{f.muted=!Pe(),oe(f.muted),localStorage.setItem(de,f.muted?"1":"0");const n=document.getElementById("btn-mute");n&&(n.classList.toggle("is-active",!f.muted),n.innerHTML=`${m(f.muted?"soundOff":"soundOn",17)}<span>${f.muted?"음소거":"소리"}</span>`)}),document.querySelectorAll('[data-action="toggle-play"]').forEach(n=>{n.addEventListener("click",()=>{const l=n.getAttribute("data-stage"),d=Ye(l);n.classList.toggle("is-active",d),n.innerHTML=d?`${m("pause",14)} 일시정지`:`${m("play",14)} 재생`})}),document.querySelectorAll('[data-action="toggle-speed"]').forEach(n=>{n.addEventListener("click",()=>{const l=n.getAttribute("data-stage"),d=Be(l);n.classList.toggle("is-active",d===.5),n.textContent=`${d}x 속도`})});const r=[...F,...W];document.querySelectorAll("[data-timer-start]").forEach(n=>{n.addEventListener("click",()=>{const l=r.find(d=>d.id===n.getAttribute("data-timer-start"));l&&Qe(l)})}),document.querySelectorAll("[data-timer-reset]").forEach(n=>{n.addEventListener("click",()=>{const l=r.find(d=>d.id===n.getAttribute("data-timer-reset"));l&&$e(l)})}),(i=document.getElementById("alarm-toggle-btn"))==null||i.addEventListener("click",Ge),(o=document.getElementById("alarm-reset-btn"))==null||o.addEventListener("click",Ve)}Z();
