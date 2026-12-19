(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function i(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(l){if(l.ep)return;l.ep=!0;const o=i(l);fetch(l.href,o)}})();const k=[{id:"neck",label:"거북목·일자목",shortLabel:"거북목",fullTitle:"거북목·일자목 스트레칭",subtitle:"앞으로 빠진 고개를 제자리로 되돌리고, 굳은 가슴·뒷목 긴장을 부드럽게 풀어 줍니다.",icon:"neck"},{id:"back",label:"허리·코어",shortLabel:"허리·코어",fullTitle:"허리 운동 & 코어 강화",subtitle:"척추를 받쳐 주는 속근육(코어)을 깨우고, 눌린 허리 디스크 공간을 편안하게 열어 줍니다.",icon:"back"},{id:"phone",label:"누워서 폰 자세",shortLabel:"폰 자세",fullTitle:"누워서 스마트폰 볼 때 최선 자세",subtitle:"누워서 보는 습관이 있다면 목과 허리 부담을 최소화하는 그나마 가장 안전한 방법(O/X)을 확인하세요.",icon:"phone"},{id:"bike",label:"실내자전거·태블릿",shortLabel:"자전거",fullTitle:"실내자전거 + 2층 침대 태블릿 자세",subtitle:"고개를 뒤로 젖히지 않고 오래 탈 수 있는 태블릿 높이, 상체 정렬, 안장 높이 기준(O/X)입니다.",icon:"bike"}],E=[{id:"chin-tuck",number:"01",title:"턱 당기기 (Chin Tuck)",english:"Cervical Retraction",targetTag:"깊은 목 굴곡근 강화 · 후두하근 이완",difficulty:"기초",defaultHold:10,defaultSets:5,defaultRest:5,breath:"들이마시고, 내쉬면서 턱을 뒤로 수평 이동",animationKey:"chin-tuck",keyPoints:[{type:"engage",label:"힘 주기",text:"턱을 살짝 당겨 이중턱을 만들듯 목 앞쪽 깊은 근육에 가볍게 힘을 줍니다."},{type:"relax",label:"이완하기",text:"어깨는 아래로 툭 떨어뜨리고, 뻣뻣한 뒷목 윗부분이 길어지는 느낌을 받으세요."},{type:"align",label:"정렬 기준",text:"귀·어깨·골반이 일직선에 가까워지도록 머리를 위가 아닌 수평 뒤로 밀어 줍니다."}],caution:"고개를 아래로 숙여 턱을 가슴에 붙이지 마세요. 경추 C커브가 오히려 무너집니다. 시선은 정면 수평을 유지합니다."},{id:"w-squeeze",number:"02",title:"W자 가슴 펴기 & 견갑골 모으기",english:"Scapular Retraction (W-Pose)",targetTag:"중·하부 승모근 강화 · 앞가슴 이완",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:8,breath:"내쉬면서 팔꿈치를 등 뒤 아래로 조이기",animationKey:"w-squeeze",keyPoints:[{type:"engage",label:"힘 주기",text:"양쪽 날개뼈(견갑골)를 등 가운데 아래쪽으로 부드럽게 모아 줍니다."},{type:"relax",label:"이완하기",text:"말린 어깨 앞쪽과 쇄골 아래 가슴 근육을 시원하게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"팔이 영문자 W 모양이 되도록 유지하고, 손등이 뒤쪽을 향하게 돌립니다."}],caution:"어깨를 귀 쪽으로 으쓱 올리거나 허리를 과하게 앞으로 꺾어 배를 내밀지 마세요. 갈비뼈는 살짝 닫아 둡니다."},{id:"doorway-chest",number:"03",title:"문틀/벽 가슴 근육 스트레칭",english:"Doorway Pectoral Stretch",targetTag:"대흉근·소흉근 이완 · 굽은 등 교정",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:8,breath:"깊게 호흡하며 가슴 앞쪽을 천천히 열기",animationKey:"doorway-chest",keyPoints:[{type:"relax",label:"이완하기",text:"팔꿈치를 어깨보다 살짝 낮게 벽·문틀에 대고, 몸통만 앞쪽으로 천천히 이동합니다."},{type:"engage",label:"힘 주기",text:"배에 살짝 힘을 주어 허리가 꺾이지 않게 상체 기둥을 단단히 잡습니다."},{type:"align",label:"정렬 기준",text:"한쪽씩 20초, 또는 양쪽 동시에 가슴 앞쪽이 기분 좋게 당길 정도만 늘려 줍니다."}],caution:"어깨 앞쪽에 찌르는 통증이 있거나 저림이 오면 즉시 멈추세요. 팔을 지나치게 높게 올리거나 허리만 젖히지 마세요."},{id:"neck-side",number:"04",title:"목 옆면 & 상부 승모근 늘리기",english:"Upper Trapezius Stretch",targetTag:"목 옆면·상부 승모근 이완",difficulty:"기초",defaultHold:20,defaultSets:3,defaultRest:6,breath:"천천히 길게 내쉬며 반대쪽 어깨 내리기",animationKey:"neck-side",keyPoints:[{type:"relax",label:"이완하기",text:"반대쪽 어깨가 올라오지 않도록 의자 밑이나 바닥 쪽으로 편안하게 내려 둡니다."},{type:"relax",label:"부드럽게",text:"귀가 어깨에 살짝 가까워진다는 느낌으로 고개 무게만큼만 자연스럽게 기울입니다."},{type:"align",label:"정렬 기준",text:"시선은 정면을 바라보고, 좌우 번갈아 20초씩 호흡하며 긴장을 풀어 줍니다."}],caution:"손으로 머리를 억지로 꾹 누르거나 반동을 주지 마세요. 손은 올려놓기만 하거나 아예 내려놓고 수행하는 것이 안전합니다."},{id:"towel-thoracic",number:"05",title:"누워서 수건 말아 목 뒤에 대고 흉추 펴기",english:"Towel Roll Thoracic Extension",targetTag:"경추 C커브 회복 · 흉추(등) 신전",difficulty:"휴식형",defaultHold:30,defaultSets:3,defaultRest:10,breath:"복식 호흡으로 가슴과 갈비뼈가 넓어지게 숨쉬기",animationKey:"towel-thoracic",keyPoints:[{type:"align",label:"정렬 기준",text:"수건을 둥글게 말아 목 뒤(경추)의 오목한 C커브 위치에 부드럽게 받칩니다."},{type:"relax",label:"이완하기",text:"양팔은 손바닥이 하늘을 보도록 편안히 벌려 등 윗부분(흉추)과 가슴을 펴 줍니다."},{type:"engage",label:"힘 주기",text:"무릎을 세워 허리가 바닥에서 과하게 들뜨지 않도록 아랫배를 가볍게 유지합니다."}],caution:"수건을 너무 두껍고 딱딱하게 말아 목을 꺾지 마세요. 어지럼증이나 팔 저림이 생기면 바로 수건 높이를 낮추거나 중단하세요."}],w=[{id:"mckenzie",number:"01",title:"맥켄지 허리 신전 (팔꿈치 지지)",english:"McKenzie Extension on Elbows",targetTag:"요추 전만 회복 · 디스크 후방 압박 완화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"숨을 편하게 내쉬며 허리 근육 힘을 완전히 풀기",animationKey:"mckenzie",keyPoints:[{type:"align",label:"정렬 기준",text:"엎드린 상태에서 어깨 바로 아래 팔꿈치를 대고 상체만 부드럽게 들어 올립니다."},{type:"relax",label:"이완하기",text:"엉덩이와 허리 뒷부분에 힘을 빼고 골반이 매트에 묵직하게 닿아 있게 합니다."},{type:"engage",label:"힘 주기",text:"팔로 바닥을 가볍게 밀어 어깨가 귀 쪽으로 파묻히지 않게 목을 길게 유지합니다."}],caution:"허리가 찌릿하거나 엉덩이·다리로 저림이 내려가면 즉시 낮추고 중단하세요. 고개만 뒤로 젖히거나 무리하게 팔을 끝까지 펴지 마세요."},{id:"dead-bug",number:"02",title:"데드버그 (Dead Bug)",english:"Core Anti-Extension Drill",targetTag:"복횡근·코어 강화 · 허리 안정화",difficulty:"중급",defaultHold:20,defaultSets:3,defaultRest:12,breath:"팔다리를 뻗을 때 입으로 후- 길게 내쉬기",animationKey:"dead-bug",keyPoints:[{type:"engage",label:"힘 주기",text:"배꼽을 등 쪽으로 가볍게 당겨 허리 뒤 공간이 바닥에 딱 붙도록 유지합니다."},{type:"align",label:"정렬 기준",text:"반대쪽 팔과 다리를 천천히 동시에 뻗고, 허리가 들뜨지 않는 범위까지만 내려갑니다."},{type:"relax",label:"이완하기",text:"목과 어깨에는 힘을 빼고, 뒤통수가 바닥에 편안하게 놓이도록 턱을 살짝 당깁니다."}],caution:"다리를 내릴 때 허리가 바닥에서 아치형으로 들뜨면 절대 안 됩니다. 들뜨기 시작하면 다리를 더 높게 뻗으세요."},{id:"bird-dog",number:"03",title:"버드독 (Bird-Dog)",english:"Quadruped Spinal Stability",targetTag:"척추기립근·둔근·코어 협응 강화",difficulty:"기초",defaultHold:15,defaultSets:3,defaultRest:10,breath:"내쉬며 팔·다리를 앞뒤로 길게 뻗어 균형 잡기",animationKey:"bird-dog",keyPoints:[{type:"engage",label:"힘 주기",text:"배와 엉덩이에 고르게 힘을 주어 몸통이 좌우로 흔들리지 않게 단단히 고정합니다."},{type:"align",label:"정렬 기준",text:"머리부터 꼬리뼈까지 직선을 유지하며, 손끝과 발끝을 위가 아닌 앞뒤로 멀리 뻗습니다."},{type:"relax",label:"이완하기",text:"시선은 손 사이 매트를 바라보며 목 뒤가 꺾이지 않게 편안히 둡니다."}],caution:"다리를 높이 차올리려고 허리를 아래로 푹 꺾지 마세요. 골반이 옆으로 열리지 않게 두 엉덩이 높이를 나란히 맞춥니다."},{id:"cat-cow",number:"04",title:"고양이-소 자세 (Cat-Cow)",english:"Spinal Flexion & Extension Flow",targetTag:"척추 분절 가동성 · 등·허리 긴장 완화",difficulty:"기초",defaultHold:30,defaultSets:3,defaultRest:8,breath:"들이마시며 소 자세(가슴 열기) · 내쉬며 고양이 자세(등 말기)",animationKey:"cat-cow",keyPoints:[{type:"relax",label:"이완하기",text:"숨을 내쉴 때 손으로 바닥을 밀며 등 전체를 둥근 아치 모양으로 천천히 끌어올립니다."},{type:"engage",label:"힘 주기",text:"들이마실 때는 배꼽을 가볍게 내리면서 가슴을 앞으로 부드럽게 열어 줍니다."},{type:"align",label:"정렬 기준",text:"어깨 아래 손목, 골반 아래 무릎이 오도록 네 발 기기 자세에서 부드럽게 반복합니다."}],caution:"허리 한 부분만 툭 꺾지 말고 등(흉추)과 골반을 함께 움직이세요. 허리 디스크 급성 통증이 있다면 굽히는 폭을 줄입니다."},{id:"rest-9090",number:"05",title:"90/90 허리 감압 휴식 자세",english:"90/90 Psoas Relief Position",targetTag:"요추 압박 해소 · 장요근 이완",difficulty:"휴식형",defaultHold:60,defaultSets:2,defaultRest:15,breath:"느리고 깊은 복식 호흡으로 허리 긴장을 바닥에 녹이기",animationKey:"rest-9090",keyPoints:[{type:"align",label:"정렬 기준",text:"의자·소파·쿠션 위에 종아리를 올려 엉덩이와 무릎 각도가 모두 90도가 되게 합니다."},{type:"relax",label:"이완하기",text:"허리 전체가 바닥에 빈틈없이 닿으며 체중과 중력의 부담이 자연스럽게 빠져나갑니다."},{type:"relax",label:"호흡 팁",text:"양손을 배 위에 얹고 숨이 배까지 깊게 들어왔다 나가는 것을 느끼며 쉬세요."}],caution:"다리 저림이 심해지면 의자 높이를 조절하거나 무릎 아래 쿠션을 더 받치세요. 일어날 때는 바로 꺾지 말고 옆으로 돌아서 일어납니다."}],$={badCases:[{id:"phone-bad-high-pillow",badge:"❌ 최악의 자세 1",title:"높은 베개에 목만 꺾고 아래 내려다보기",animationKey:"phone-bad-high",warnings:["목뼈가 심하게 앞으로 꺾여(과굴곡) 디스크 압력이 평소의 3~4배까지 증가합니다.","턱을 가슴 쪽으로 짓누르면 거북목·일자목이 빠르게 악화됩니다.","어깨와 팔꿈치가 허공에 떠서 손목과 상부 승모근이 쉽게 뭉칩니다."]},{id:"phone-bad-side",badge:"❌ 최악의 자세 2",title:"옆으로 누워 고개 꺾고 한쪽 어깨 눌리기",animationKey:"phone-bad-side",warnings:["아래쪽 어깨가 체중에 짓눌려 회전근개 통증과 팔 저림이 생깁니다.","목과 척추가 옆으로 휘어진(비대칭 측굴) 상태로 오래 굳어집니다.","양눈과 화면 거리가 달라 눈의 피로와 시력 불균형까지 유발합니다."]}],bestCase:{id:"phone-best",badge:"⭕ 그나마 최선의 자세",title:"목·팔꿈치·무릎 3점 지지 + 시선 수직 위 보기",animationKey:"phone-good",checklist:[{title:"낮은 베개로 목 C커브만 받치기",desc:"뒤통수보다 목 뒤 오목한 공간이 자연스럽게 채워지도록 낮은 베개나 말은 수건을 댑니다."},{title:"양 팔꿈치 밑 쿠션 받치기 + 수직 위",desc:"팔꿈치를 쿠션·베개로 받쳐 손목 꺾임 없이 스마트폰을 눈높이 바로 위 수직 위치에 듭니다."},{title:"무릎 아래 베개 1개 끼우기",desc:"무릎이 살짝 굽혀지면서 허리(요추)가 바닥에서 들뜨지 않고 편안하게 밀착됩니다."}],tip:"누워서 보는 자세는 아무리 잘 맞춰도 오래 하면 부담이 쌓입니다. 아래 20분 휴식 알람으로 꼭 중간에 목과 눈을 쉬어 주세요!"}},p={badCase:{id:"bike-bad",badge:"❌ 나쁜 자세",title:"2층 침대 높은 태블릿 + 고개 젖힘 & 굽은 등",animationKey:"bike-bad",warnings:["시선이 위를 향하면서 뒷목이 찌그러지는 경추 과신전 상태가 지속됩니다.","등이 구부정하게 말리고 골반이 뒤로 누워 허리 디스크 압박이 커집니다.","어깨가 올라가고 팔에 체중이 쏠려 목·어깨·손목이 동시에 뻐근해집니다."]},goodCase:{id:"bike-good",badge:"⭕ 바른 자세",title:"눈높이보다 10~15° 아래 태블릿 + 허리 중립",animationKey:"bike-good",checklist:[{title:"태블릿 위치: 눈높이보다 10~15° 아래",desc:"2층 침대 난간보다 내려오는 집게 거치대/암이나 별도 스탠드를 사용해 시선을 살짝 아래로 둡니다."},{title:"골반 세워 허리 중립 유지",desc:"엉덩이 뼈(좌골)가 안장에 고르게 닿도록 골반을 세우고, 등이 말리지 않게 척추를 곧게 펴세요."},{title:"어깨 힘 빼기 + 팔꿈치 살짝 굽힘",desc:"핸들을 꽉 쥐지 말고 가볍게 얹어 어깨와 목이 편안하게 내려가게 합니다."}]},consoleBadCase:{id:"bike-console-bad",badge:"⚠️ 계기판 거치 · 나쁜 자세 (X)",title:"낮은 계기판 보려고 고개 푹 숙임 + 말린 어깨·굽은 등",animationKey:"bike-console-bad",warnings:["낮은 계기판을 따라 고개를 푹 숙이면 뒷목·승모근에 머리 무게의 수 배에 달하는 하중이 쏠립니다.","어깨가 앞으로 말리고 등이 구부정하게 굽어 허리 디스크 압박이 커집니다.","핸들에 상체 체중을 실어 기대면 손목과 어깨 관절까지 쉽게 뻐근해집니다."]},consoleGoodCase:{id:"bike-console-good",badge:"⭕ 계기판 거치 · 그나마 잘 타는 요령 (O)",title:"상체 꼿꼿이 + 턱 살짝 당기고 눈동자(시선)만 아래로",animationKey:"bike-console-good",checklist:[{title:"안장·상체 꼿꼿이 세우기",desc:"골반을 세워 허리·등을 곧게 펴고 어깨가 앞으로 말리지 않게 가슴을 열어 줍니다."},{title:"고개 꺾지 말고 시선(눈동자)만 아래로",desc:"고개를 숙이는 대신 턱만 살짝 당긴 채 눈동자만 아래 화면으로 내리고, 틈틈이 정면 먼 곳을 봐 줍니다."},{title:"거치 각도 최대한 세우기 & 핸들 체중 금지",desc:"태블릿 각도를 최대한 세워 시선 낙차를 줄이고, 핸들에는 체중을 싣지 말고 손만 가볍게 얹습니다."}]},saddleCheck:{id:"bike-saddle",badge:"📏 안장 높이 체크",title:"페달 최하단(6시)에서 무릎이 15~20° 살짝 구부러짐",animationKey:"bike-saddle",guides:[{status:"good",label:"적정 높이 (15~20°)",desc:"발뒤꿈치나 앞꿈치를 페달에 얹어 최하단에 왔을 때 무릎이 완전히 펴지지 않고 살짝 구부러집니다."},{status:"warn",label:"너무 낮음 (35° 이상)",desc:"무릎 앞쪽(슬개골) 압박이 커져 관절 통증이 생기고 페달 효율이 떨어집니다."},{status:"warn",label:"너무 높음 (0~5°)",desc:"페달을 밟을 때마다 골반이 좌우로 들썩이며 허리 통증을 유발합니다."}]}},B={"chin-tuck":["준비 · 시선 정면","턱 수평 뒤로 당기기","귀·어깨 정렬 유지","천천히 힘 빼기"],"w-squeeze":["준비 · 가슴 열기","W자로 팔 당기기","날개뼈 모아 유지","부드럽게 복귀"],"doorway-chest":["문틀에 팔 대기","몸통 앞으로 이동","앞가슴 이완 유지","천천히 돌아오기"],"neck-side":["정면 · 어깨 내림","고개 무게로 기울임","목 옆면 호흡 이완","반대쪽 부드럽게"],"towel-thoracic":["목 C커브 수건 지지","양팔 열어 가슴 펴기","깊은 복식 호흡 유지","편안히 이완"],mckenzie:["엎드려 팔꿈치 지지","상체 부드럽게 들기","허리 힘 빼고 유지","호흡하며 편안히"],"dead-bug":["허리 바닥 밀착","반대 팔·다리 뻗기","코어 힘주어 유지","천천히 제자리"],"bird-dog":["네 발 기기 정렬","팔·다리 수평 뻗기","머리~발끝 일직선 유지","균형 잡으며 복귀"],"cat-cow":["들이마시며 가슴 열기","척추 부드럽게 펴기","내쉬며 등 둥글게 말기","고양이 자세 이완"],"rest-9090":["90°/90° 다리 올림","코로 깊게 들이마시기","허리 바닥 밀착 감압","입으로 길게 내쉬기"],"phone-good":["낮은 목 베개 · 팔꿈치 쿠션","시선 수직 위 스마트폰 (O)"],"bike-good":["눈높이 -10~15° 거치대","허리 중립 · 어깨 힘 빼기 (O)"],"bike-console-good":["상체 꼿꼿이 · 턱 살짝 당김","시선만 아래로 · 핸들 체중 금지 (O)"],"bike-saddle":["페달 최하단(6시) 무릎 15~20°","적정 안장 높이 확인 (O)"]},G=new Set(Object.keys(B));let M=null;const v=new Map;function F(){v.forEach(e=>{e.videoEl&&e.videoEl.pause()}),v.clear()}function X(e){return G.has(e)}function Z(e){return`./videos/${e}.mp4?v=2`}function K(e){return`./photos/${e}.jpg?v=2`}function W(e,t,i){const a=B[t]||["동작 시연 중"],l=i.videoEl||null,o={id:e,animationKey:t,phases:a,videoEl:l,barEl:i.barEl||null,phaseEl:i.phaseEl||null,playing:!0,speed:1};v.set(e,o),l&&(l.muted=!0,l.loop=!0,l.playsInline=!0,l.playbackRate=1,l.play().catch(()=>{})),H(o),Y()}function J(e){const t=v.get(e);return!t||!t.videoEl?!0:(t.videoEl.paused?(t.playing=!0,t.videoEl.play().catch(()=>{})):(t.playing=!1,t.videoEl.pause()),t.playing)}function U(e){const t=v.get(e);return!t||!t.videoEl?1:(t.speed=t.speed===1?.5:1,t.videoEl.playbackRate=t.speed,t.speed)}function H(e){if(!e.videoEl)return;const t=e.videoEl.duration,i=t&&Number.isFinite(t)&&t>0?Math.min(1,Math.max(0,e.videoEl.currentTime/t)):0;if(e.barEl&&(e.barEl.style.width=`${(i*100).toFixed(1)}%`),e.phaseEl&&e.phases.length>0){let a=0;e.phases.length===4?i<.2?a=0:i<.45?a=1:i<.78?a=2:a=3:e.phases.length===2&&(a=i<.55?0:1);const l=e.phases[a];e.phaseEl.textContent!==l&&(e.phaseEl.textContent=l)}}function P(){v.forEach(e=>{H(e)}),M=requestAnimationFrame(P)}function Y(){M===null&&(M=requestAnimationFrame(P))}function c(e,t=18){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${{spine:'<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>',neck:'<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',back:'<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bike:'<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',sun:'<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',soundOn:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',soundOff:'<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',play:'<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>',reset:'<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>'}[e]||""}</svg>`}let f=null,C=!1;function Q(){if(!f&&typeof window<"u"){const e=window.AudioContext||window.webkitAudioContext;e&&(f=new e)}return f&&f.state==="suspended"&&f.resume().catch(()=>{}),f}function ee(){return C}function R(e){return C=!!e,C}function g(e,t=.14,i=.08,a=0,l="sine"){if(C)return;const o=Q();if(!o)return;const n=o.currentTime+a,d=o.createOscillator(),u=o.createGain();d.type=l,d.frequency.setValueAtTime(e,n),u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(i,n+.02),u.gain.exponentialRampToValueAtTime(1e-4,n+t),d.connect(u),u.connect(o.destination),d.start(n),d.stop(n+t+.02)}function I(){g(523.25,.16,.08,0,"sine"),g(659.25,.2,.07,.12,"sine")}function te(){g(587.33,.09,.055,0,"triangle")}function ae(){g(523.25,.15,.07,0,"sine"),g(659.25,.15,.07,.12,"sine"),g(783.99,.28,.08,.24,"sine")}function ie(){g(523.25,.16,.07,0,"sine"),g(659.25,.16,.07,.13,"sine"),g(783.99,.16,.07,.26,"sine"),g(1046.5,.42,.09,.4,"sine")}function ne(){g(659.25,.35,.09,0,"sine"),g(523.25,.35,.08,.28,"sine"),g(659.25,.35,.09,.65,"sine"),g(783.99,.55,.1,.95,"sine")}const j="posture-guide-theme",q="posture-guide-font",N="posture-guide-mute",z="posture-guide-done";function D(){const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function le(){try{const e=JSON.parse(localStorage.getItem(z)||"{}");if(e.date===D()&&e.done)return e.done}catch{}return{}}function se(e){localStorage.setItem(z,JSON.stringify({date:D(),done:e}))}const s={tab:"neck",theme:localStorage.getItem(j)||"light",fontSize:localStorage.getItem(q)||"normal",muted:localStorage.getItem(N)==="1",doneToday:le()};R(s.muted);document.documentElement.setAttribute("data-theme",s.theme);document.documentElement.setAttribute("data-font",s.fontSize);const S=new Map,T=1200;let r={remaining:T,running:!1,intervalId:null,alertShown:!1};function V(e){const t=Math.max(0,Math.ceil(e)),i=Math.floor(t/60),a=t%60;return`${String(i).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function oe(){S.forEach(e=>{e.intervalId&&(clearInterval(e.intervalId),e.intervalId=null),e.running=!1})}function A(e){return S.has(e.id)||S.set(e.id,{holdTotal:e.defaultHold,restTotal:e.defaultRest,setsTotal:e.defaultSets,mode:"idle",remaining:e.defaultHold,currentSet:1,running:!1,intervalId:null}),S.get(e.id)}function h(e){const t=document.querySelector(`[data-ex-id="${e.id}"]`);if(!t)return;const i=A(e),a=t.querySelector(".timer-digits"),l=t.querySelector(".timer-meta"),o=t.querySelector(".timer-progress-fill"),n=t.querySelector(".timer-start-btn");if(i.mode==="done")a.textContent="완료!",a.className="timer-digits is-done",l.textContent=`${i.setsTotal}세트 모두 끝냈어요`,o.style.width="100%",o.className="timer-progress-fill",n.innerHTML=`${c("reset",16)} 다시 하기`;else if(i.mode==="rest"){a.textContent=`휴식 ${i.remaining}초`,a.className="timer-digits is-rest",l.textContent=`다음 ${i.currentSet} / ${i.setsTotal} 세트 준비`;const d=(i.restTotal-i.remaining)/i.restTotal*100;o.style.width=`${Math.max(0,Math.min(100,d))}%`,o.className="timer-progress-fill is-rest",n.innerHTML=i.running?`${c("pause",16)} 일시정지`:`${c("play",16)} 이어하기`}else{a.textContent=`${i.remaining}초`,a.className="timer-digits",l.textContent=`${i.currentSet} / ${i.setsTotal} 세트 · ${i.holdTotal}초 유지`;const d=i.mode==="idle"?0:(i.holdTotal-i.remaining)/i.holdTotal*100;o.style.width=`${Math.max(0,Math.min(100,d))}%`,o.className="timer-progress-fill",n.innerHTML=i.running?`${c("pause",16)} 일시정지`:`${c("play",16)} 시작`}if(s.doneToday[e.id]){t.classList.add("is-completed");const d=t.querySelector(".done-badge");d&&(d.hidden=!1)}}function re(e){const t=A(e);if(t.mode==="done"){_(e);return}if(t.running){clearInterval(t.intervalId),t.intervalId=null,t.running=!1,h(e);return}t.mode==="idle"&&(t.mode="work",t.remaining=t.holdTotal),t.running=!0,I(),h(e),t.intervalId=setInterval(()=>{t.remaining-=1,t.remaining>0&&t.remaining<=3&&te(),t.remaining<=0&&(t.mode==="work"?t.currentSet>=t.setsTotal?(clearInterval(t.intervalId),t.intervalId=null,t.running=!1,t.mode="done",t.remaining=0,s.doneToday[e.id]=!0,se(s.doneToday),ie(),de()):(t.mode="rest",t.remaining=t.restTotal,t.currentSet+=1,ae()):t.mode==="rest"&&(t.mode="work",t.remaining=t.holdTotal,I())),h(e)},1e3)}function _(e){const t=A(e);t.intervalId&&(clearInterval(t.intervalId),t.intervalId=null),t.mode="idle",t.remaining=t.holdTotal,t.currentSet=1,t.running=!1,h(e)}function de(){const e=document.querySelector(".progress-pill");if(!e)return;const t=s.tab==="neck"?E:s.tab==="back"?w:null;if(!t)return;const i=t.filter(a=>s.doneToday[a.id]).length;e.innerHTML=`${c("check",16)} 오늘 완료 <strong>${i} / ${t.length}</strong>`}function b(e,t,i,a=""){return X(t)?`
      <div class="anim-stage-wrap ${a}" data-stage-wrap="${e}">
        <div class="photo-viewport">
          <video
            class="stage-video"
            src="${Z(t)}"
            poster="${K(t)}"
            autoplay
            loop
            muted
            playsinline
            preload="metadata"
            data-video="${e}"
            aria-label="${i} 자세 시연 동영상"
          ></video>
        </div>
        <div class="stage-progress-track">
          <div class="stage-progress-bar" data-bar="${e}"></div>
        </div>
        <div class="stage-controls">
          <div class="stage-btn-group">
            <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${e}">
              ${c("pause",14)} 일시정지
            </button>
            <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${e}">
              1x 속도
            </button>
          </div>
          <span class="phase-chip" data-phase="${e}">동작 시연 중</span>
        </div>
      </div>
    `:`
    <div class="anim-stage-wrap ${a}" data-stage-wrap="${e}">
      <div class="photo-viewport">
        <img
          class="stage-photo"
          src="${K(t)}"
          alt="${i} 피해야 할 자세 예시"
          data-photo="${e}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="stage-controls is-static">
        <span class="phase-chip is-danger">⚠️ 피해야 할 자세 (정지 예시)</span>
      </div>
    </div>
  `}function ce(e){const t=!!s.doneToday[e.id];return`
    <article class="exercise-card ${t?"is-completed":""}" data-ex-id="${e.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${e.number}</span>
            <span class="diff-badge">${e.difficulty}</span>
            <span class="done-badge" ${t?"":"hidden"}>오늘 완료</span>
          </div>
          <h2 class="card-title">${e.title}</h2>
          <p class="card-sub">${e.targetTag}</p>
        </div>
      </div>

      ${b(e.id,e.animationKey,e.title)}

      <div class="card-body">
        <ul class="points-list">
          ${e.keyPoints.map(i=>`
            <li class="point-item">
              <span class="point-tag ${i.type}">${i.label}</span>
              <span>${i.text}</span>
            </li>`).join("")}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${e.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${e.defaultHold}초</span>
              <span class="timer-meta">1 / ${e.defaultSets} 세트 · ${e.defaultHold}초 유지</span>
            </div>
            <span class="breath-note">${e.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${e.id}">
              ${c("play",16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${e.id}" aria-label="타이머 초기화">
              ${c("reset",16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `}function O(){return`
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `}function L(e,t){const i=t.filter(a=>s.doneToday[a.id]).length;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${e.fullTitle}</h1>
        <p class="section-subtitle">${e.subtitle}</p>
      </div>
      <div class="progress-pill">${c("check",16)} 오늘 완료 <strong>${i} / ${t.length}</strong></div>
    </section>
    ${O()}
    <div class="cards-grid">
      ${t.map(ce).join("")}
    </div>
  `}function ue(e){const{badCases:t,bestCase:i}=$;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${e.fullTitle}</h1>
        <p class="section-subtitle">${e.subtitle}</p>
      </div>
    </section>
    ${O()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${t.map(a=>`
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${a.badge}</span>
            <h2 class="card-title">${a.title}</h2>
          </div>
          ${b(a.id,a.animationKey,a.title,"is-danger")}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${a.warnings.map(l=>`<li>${l}</li>`).join("")}
            </ul>
          </div>
        </article>`).join("")}
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">그나마 최선의 자세 (O)</div>
    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${i.badge}</span>
        <h2 class="card-title">${i.title}</h2>
      </div>
      <div class="compare-body-split">
        ${b(i.id,i.animationKey,i.title,"is-good")}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${i.checklist.map(a=>`<li><strong>${a.title}</strong>${a.desc}</li>`).join("")}
          </ul>
          <div class="best-tip-banner">💡 ${i.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${c("bell",18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${V(r.remaining)}</div>
        <button type="button" class="btn-primary" style="flex:0 0 auto;" id="alarm-toggle-btn">
          ${r.running?`${c("pause",16)} 일시정지`:`${c("play",16)} 20분 시작`}
        </button>
        <button type="button" class="btn-secondary" id="alarm-reset-btn">
          ${c("reset",16)} 리셋
        </button>
      </div>
      <div class="alarm-status-msg ${r.alertShown?"is-visible":""}" id="alarm-status-msg">
        🔔 20분이 지났어요! 스마트폰을 내려놓고 턱 당기기(Chin Tuck)와 먼 곳 바라보기로 목과 눈을 쉬어 주세요.
      </div>
    </div>
  `}function ge(e){const{badCase:t,goodCase:i,consoleBadCase:a,consoleGoodCase:l,saddleCheck:o}=p;return`
    <section class="section-hero">
      <div>
        <h1 class="section-title">${e.fullTitle}</h1>
        <p class="section-subtitle">${e.subtitle}</p>
      </div>
    </section>
    ${O()}

    <div class="ox-section-label good">① 2층 침대 · 외부 거치대 높이 비교 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${t.badge}</span>
          <h2 class="card-title">${t.title}</h2>
        </div>
        ${b(t.id,t.animationKey,t.title,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${t.warnings.map(n=>`<li>${n}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${i.badge}</span>
          <h2 class="card-title">${i.title}</h2>
        </div>
        ${b(i.id,i.animationKey,i.title,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${i.checklist.map(n=>`<li><strong>${n.title}</strong>${n.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">② 실내자전거 자체 계기판(디스플레이) 위에 올려둘 때 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${a.badge}</span>
          <h2 class="card-title">${a.title}</h2>
        </div>
        ${b(a.id,a.animationKey,a.title,"is-danger")}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${a.warnings.map(n=>`<li>${n}</li>`).join("")}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${l.badge}</span>
          <h2 class="card-title">${l.title}</h2>
        </div>
        ${b(l.id,l.animationKey,l.title,"is-good")}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${l.checklist.map(n=>`<li><strong>${n.title}</strong>${n.desc}</li>`).join("")}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${o.badge}</span>
        <h2 class="card-title">${o.title}</h2>
      </div>
      <div class="compare-body-split">
        ${b(o.id,o.animationKey,o.title,"is-good")}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${o.guides.map(n=>`
              <div class="saddle-chip is-${n.status}">
                <strong>${n.status==="good"?"⭕":"⚠️"} ${n.label}</strong>
                <span>${n.desc}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `}function y(){const e=document.getElementById("alarm-clock"),t=document.getElementById("alarm-toggle-btn"),i=document.getElementById("alarm-status-msg");e&&(e.textContent=V(r.remaining)),t&&(t.innerHTML=r.running?`${c("pause",16)} 일시정지`:`${c("play",16)} ${r.remaining===T?"20분 시작":"계속"}`),i&&i.classList.toggle("is-visible",r.alertShown)}function pe(){if(r.running){clearInterval(r.intervalId),r.intervalId=null,r.running=!1,y();return}r.remaining<=0&&(r.remaining=T),r.alertShown=!1,r.running=!0,I(),y(),r.intervalId=setInterval(()=>{r.remaining-=1,r.remaining<=0&&(clearInterval(r.intervalId),r.intervalId=null,r.remaining=0,r.running=!1,r.alertShown=!0,ne(),navigator.vibrate&&navigator.vibrate([200,120,200])),y()},1e3)}function me(){r.intervalId&&(clearInterval(r.intervalId),r.intervalId=null),r.running=!1,r.remaining=T,r.alertShown=!1,y()}function m(e,t){const i=document.querySelector(`[data-video="${e}"]`),a=document.querySelector(`[data-bar="${e}"]`),l=document.querySelector(`[data-phase="${e}"]`);i&&W(e,t,{videoEl:i,barEl:a,phaseEl:l})}function x(){oe(),F();const e=k.find(a=>a.id===s.tab)||k[0];let t="";s.tab==="neck"?t=L(e,E):s.tab==="back"?t=L(e,w):s.tab==="phone"?t=ue(e):s.tab==="bike"&&(t=ge(e));const i=document.getElementById("app");i.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-mark">${c("spine",22)}</div>
          <div class="brand-text">
            <p class="brand-title">내 목·허리 자세 교정 가이드</p>
            <p class="brand-sub">스튜디오 실사 루프 동영상 · 타이머 · 오프라인 지원</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn ${s.muted?"":"is-active"}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${c(s.muted?"soundOff":"soundOn",17)}
            <span class="btn-label">${s.muted?"음소거":"소리"}</span>
          </button>
          <button type="button" class="icon-btn ${s.fontSize==="large"?"is-active":""}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${s.fontSize==="large"?"A+":"A"}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${c(s.theme==="dark"?"sun":"moon",17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${k.map(a=>`
          <button type="button" class="tab-btn ${s.tab===a.id?"is-active":""}" data-tab="${a.id}">
            ${c(a.icon,18)}
            <span>${a.label}</span>
          </button>`).join("")}
      </nav>
    </div>

    <main class="main-content">${t}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${k.map(a=>`
        <button type="button" class="bottom-tab-btn ${s.tab===a.id?"is-active":""}" data-tab="${a.id}">
          ${c(a.icon,20)}
          <span>${a.shortLabel}</span>
        </button>`).join("")}
    </nav>
  `,s.tab==="neck"?E.forEach(a=>{m(a.id,a.animationKey),h(a)}):s.tab==="back"?w.forEach(a=>{m(a.id,a.animationKey),h(a)}):s.tab==="phone"?($.badCases.forEach(a=>m(a.id,a.animationKey)),m($.bestCase.id,$.bestCase.animationKey),y()):s.tab==="bike"&&(m(p.badCase.id,p.badCase.animationKey),m(p.goodCase.id,p.goodCase.animationKey),m(p.consoleBadCase.id,p.consoleBadCase.animationKey),m(p.consoleGoodCase.id,p.consoleGoodCase.animationKey),m(p.saddleCheck.id,p.saddleCheck.animationKey)),be()}function be(){var t,i,a,l,o;document.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{const d=n.getAttribute("data-tab");d&&d!==s.tab&&(s.tab=d,x(),window.scrollTo({top:0,behavior:"smooth"}))})}),(t=document.getElementById("btn-theme"))==null||t.addEventListener("click",()=>{s.theme=s.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",s.theme),localStorage.setItem(j,s.theme),x()}),(i=document.getElementById("btn-font"))==null||i.addEventListener("click",()=>{s.fontSize=s.fontSize==="large"?"normal":"large",document.documentElement.setAttribute("data-font",s.fontSize),localStorage.setItem(q,s.fontSize),x()}),(a=document.getElementById("btn-mute"))==null||a.addEventListener("click",()=>{s.muted=!ee(),R(s.muted),localStorage.setItem(N,s.muted?"1":"0");const n=document.getElementById("btn-mute");n&&(n.classList.toggle("is-active",!s.muted),n.innerHTML=`${c(s.muted?"soundOff":"soundOn",17)}<span class="btn-label">${s.muted?"음소거":"소리"}</span>`)}),document.querySelectorAll('[data-action="toggle-play"]').forEach(n=>{n.addEventListener("click",()=>{const d=n.getAttribute("data-stage"),u=J(d);n.classList.toggle("is-active",u),n.innerHTML=u?`${c("pause",14)} 일시정지`:`${c("play",14)} 재생`})}),document.querySelectorAll('[data-action="toggle-speed"]').forEach(n=>{n.addEventListener("click",()=>{const d=n.getAttribute("data-stage"),u=U(d);n.classList.toggle("is-active",u===.5),n.textContent=`${u}x 속도`})});const e=[...E,...w];document.querySelectorAll("[data-timer-start]").forEach(n=>{n.addEventListener("click",()=>{const d=e.find(u=>u.id===n.getAttribute("data-timer-start"));d&&re(d)})}),document.querySelectorAll("[data-timer-reset]").forEach(n=>{n.addEventListener("click",()=>{const d=e.find(u=>u.id===n.getAttribute("data-timer-reset"));d&&_(d)})}),(l=document.getElementById("alarm-toggle-btn"))==null||l.addEventListener("click",pe),(o=document.getElementById("alarm-reset-btn"))==null||o.addEventListener("click",me)}x();
