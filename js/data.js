/* ===== 속성 / 계열 / 레어도 / 상성 ===== */
const ELEMENTS={
 fire:{name:'Fire',icon:'🔥',color:'#ff7a4d'},water:{name:'Water',icon:'💧',color:'#3aa7ff'},
 electric:{name:'Electric',icon:'⚡',color:'#f5c400'},wind:{name:'Wind',icon:'🌪️',color:'#7fd6c2'},
 nature:{name:'Nature',icon:'🌿',color:'#4fc25a'},earth:{name:'Earth',icon:'🪨',color:'#b8823f'},
 sun:{name:'Sun',icon:'☀️',color:'#ffb400'},moon:{name:'Moon',icon:'🌙',color:'#7a6cf0'}
};
// 이미지 경로: assets/monsters/{id}_s{1-4}.png  (없으면 임시 그림)
const LINES=[
 {id:'fire1',el:'fire',animal:'fox',names:['Ember','Cinder','Blazefox','Infernox']},
 {id:'fire2',el:'fire',animal:'blue dragon',names:['Spark','Flare','Scorch','Pyrodrake']},
 {id:'fire3',el:'fire',animal:'bird',names:['Torch','Flicker','Firehawk','Phoenix']},
 {id:'fire4',el:'fire',animal:'lava raptor',names:['Lavie','Magmo','Lavarex','Volcanox']},
 {id:'fire5',el:'fire',animal:'triceratops',names:['Hornie','Flamehorn','Blazeratops','Infernops']},
 {id:'fire6',el:'fire',animal:'lava ankylosaur',names:['Smolder','Molten','Lavashell','Magmarmor']},
 {id:'fire7',el:'fire',animal:'pterodactyl',names:['Pteri','Flameto','Firedactyl','Pyroptera']},
 {id:'water1',el:'water',animal:'otter',names:['Puddle','Splash','Tideotter','Tsunamo']},
 {id:'water2',el:'water',animal:'whale',names:['Bubble','Ripple','Wavefin','Leviathan']},
 {id:'water3',el:'water',animal:'turtle',names:['Drip','Brook','Torrentle','Tidalord']},
 {id:'water4',el:'water',animal:'shark',names:['Finlet','Chompy','Jetshark','Abyssal']},
 {id:'water5',el:'water',animal:'crocodile',names:['Snappy','Swampy','Gatorrent','Crocotide']},
 {id:'water6',el:'water',animal:'octopus',names:['Inky','Tentakle','Octowave','Krakenova']},
 {id:'water7',el:'water',animal:'dolphin-dino',names:['Pip','Dorsal','Mosawave','Aquasaur']},
 {id:'electric1',el:'electric',animal:'lynx',names:['Zap','Static','Voltcat','Thunderlynx']},
 {id:'electric2',el:'electric',animal:'bat',names:['Buzz','Flash','Stormbat','Tempestrix']},
 {id:'electric3',el:'electric',animal:'beetle-robot',names:['Fuse','Circuit','Dynamo','Megawatt']},
 {id:'electric4',el:'electric',animal:'raptor',names:['Jolt','Zipper','Voltraptor','Stormclaw']},
 {id:'electric5',el:'electric',animal:'stegosaurus',names:['Bolty','Crystego','Voltosaur','Prismaur']},
 {id:'electric6',el:'electric',animal:'eel',names:['Eely','Current','Electrel','Voltserpent']},
 {id:'electric7',el:'electric',animal:'robot ape',names:['Gearling','Boltbot','Mechape','Titanbot']},
 {id:'wind1',el:'wind',animal:'small bird',names:['Puff','Breeze','Gustwing','Zephyrion']},
 {id:'wind2',el:'wind',animal:'rabbit',names:['Whisper','Gale','Skyhare','Cyclonix']},
 {id:'wind3',el:'wind',animal:'dragonfly-bee',names:['Flutter','Swirl','Vortail','Hurricorn']},
 {id:'wind4',el:'wind',animal:'griffin',names:['Fledge','Gryphlet','Windgriff','Aerogryph']},
 {id:'wind5',el:'wind',animal:'cloud dragon',names:['Wisp','Nimbus','Cloudserp','Skydragon']},
 {id:'wind6',el:'wind',animal:'flying squirrel',names:['Acorny','Glidey','Skywhisk','Cirrusquirl']},
 {id:'wind7',el:'wind',animal:'manta ray',names:['Swishy','Glidefin','Skymanta','Stormray']},
 {id:'nature1',el:'nature',animal:'fawn',names:['Sprout','Leafy','Fawnwood','Elderstag']},
 {id:'nature2',el:'nature',animal:'bee-flower',names:['Bud','Bloom','Petalis','Florarch']},
 {id:'nature3',el:'nature',animal:'frog-mushroom',names:['Spore','Moss','Shroomp','Mycolord']},
 {id:'nature4',el:'nature',animal:'parasaurolophus',names:['Fernie','Frondy','Leafosaur','Blossomaur']},
 {id:'nature5',el:'nature',animal:'mantis',names:['Twiggy','Petalmant','Bloommantis','Orchidian']},
 {id:'nature6',el:'nature',animal:'bear',names:['Mossy','Bramble','Grizzmoss','Elderbear']},
 {id:'nature7',el:'nature',animal:'pitcher plant',names:['Gulpy','Vinelle','Pitcherose','Blossomaw']},
 {id:'earth1',el:'earth',animal:'armadillo-mole',names:['Pebble','Rocky','Bouldrill','Terratan']},
 {id:'earth2',el:'earth',animal:'golem',names:['Clay','Brick','Granite','Monolith']},
 {id:'earth3',el:'earth',animal:'desert lizard-cactus',names:['Sand','Dune','Cactaur','Saharox']},
 {id:'earth4',el:'earth',animal:'mammoth',names:['Woolly','Tusker','Crystusk','Amethystodon']},
 {id:'earth5',el:'earth',animal:'rhino',names:['Bumpy','Hornrock','Quartzhorn','Titanorn']},
 {id:'earth6',el:'earth',animal:'scorpion',names:['Scorpy','Pinchy','Geostinger','Amethystrix']},
 {id:'earth7',el:'earth',animal:'sauropod',names:['Dusty','Sandsaur','Mesaurus','Canyonodon']},
 {id:'sun1',el:'sun',animal:'lion cub',names:['Sunny','Ray','Lionbeam','Solarion']},
 {id:'sun2',el:'sun',animal:'butterfly-bird',names:['Dawn','Glow','Radiant','Helios']},
 {id:'sun3',el:'sun',animal:'golden stag-cat',names:['Glint','Shine','Lumistag','Aurorix']},
 {id:'sun4',el:'sun',animal:'tiger',names:['Amber','Glowstripe','Tigerlume','Suntigrex']},
 {id:'sun5',el:'sun',animal:'pegasus',names:['Twinkle','Prismane','Rainbowing','Pegasolar']},
 {id:'sun6',el:'sun',animal:'scarab',names:['Gleam','Scarabee','Sunshell','Solscarab']},
 {id:'sun7',el:'sun',animal:'dino',names:['Spotty','Raysaur','Solarex','Tyrannosol']},
 {id:'moon1',el:'moon',animal:'bunny',names:['Moonie','Twilight','Lunabun','Selenix']},
 {id:'moon2',el:'moon',animal:'owl',names:['Hoot','Dusk','Nightowl','Nocturnix']},
 {id:'moon3',el:'moon',animal:'jellyfish-cat',names:['Glimmer','Starling','Nebulox','Cosmara']},
 {id:'moon4',el:'moon',animal:'wolf',names:['Howly','Nightpaw','Lunawolf','Eclipsar']},
 {id:'moon5',el:'moon',animal:'star dragon',names:['Starlet','Cometail','Starwing','Galaxdrake']},
 {id:'moon6',el:'moon',animal:'moth',names:['Fuzzle','Moonwing','Lunamoth','Silkenova']},
 {id:'moon7',el:'moon',animal:'cloud hippo',names:['Snooze','Dozey','Nimbippo','Dreamhippo']}
];
const STAGE_LV=[1,4,10,20];               // 1~4단계가 되는 레벨 (튜닝용)
const STAGE_NAMES=['Baby','Child','Teen','Final'];
const RARITY=[
 {id:'common',name:'Common',w:70,mult:1,color:'#9aa5b1'},
 {id:'rare',name:'Rare',w:22,mult:1.2,color:'#3aa7ff'},
 {id:'epic',name:'Epic',w:7,mult:1.5,color:'#b05cf0'},
 {id:'legendary',name:'Legendary',w:1,mult:2,color:'#ffb400'}
];
const CHART={fire:['nature'],nature:['earth'],earth:['electric'],electric:['water','wind'],water:['fire'],wind:['earth'],sun:['moon'],moon:['sun']};

/* ===== 단어 월드 (5~7세 Pre-A1) : w=단어 / s=문장, e=그림(이모지 임시), ko=우리말 ===== */
const WORLDS=[
 {id:'animals',stat:'hp',name:'Animal Land',icon:'🐾',items:[
  {w:'cat',e:'🐱',ko:'고양이'},{w:'dog',e:'🐶',ko:'강아지'},{w:'pig',e:'🐷',ko:'돼지'},{w:'cow',e:'🐮',ko:'소'},{w:'hen',e:'🐔',ko:'암탉'},
  {w:'fish',e:'🐟',ko:'물고기'},{w:'duck',e:'🦆',ko:'오리'},{w:'frog',e:'🐸',ko:'개구리'},{w:'bear',e:'🐻',ko:'곰'},{w:'lion',e:'🦁',ko:'사자'}]},
 {id:'colors',stat:'spd',name:'Color Park',icon:'🎨',items:[
  {w:'red',e:'🔴',ko:'빨강'},{w:'blue',e:'🔵',ko:'파랑'},{w:'green',e:'🟢',ko:'초록'},{w:'yellow',e:'🟡',ko:'노랑'},
  {w:'pink',e:'🩷',ko:'분홍'},{w:'black',e:'⚫',ko:'검정'},{w:'white',e:'⚪',ko:'하양'},{w:'orange',e:'🟠',ko:'주황'}]},
 {id:'food',stat:'hp',name:'Yummy Town',icon:'🍎',items:[
  {w:'apple',e:'🍎',ko:'사과'},{w:'milk',e:'🥛',ko:'우유'},{w:'egg',e:'🥚',ko:'달걀'},{w:'rice',e:'🍚',ko:'밥'},{w:'bread',e:'🍞',ko:'빵'},
  {w:'pizza',e:'🍕',ko:'피자'},{w:'cake',e:'🍰',ko:'케이크'},{w:'banana',e:'🍌',ko:'바나나'},{w:'grape',e:'🍇',ko:'포도'},{w:'candy',e:'🍬',ko:'사탕'}]},
 {id:'numbers',stat:'def',name:'Number Hill',icon:'🔢',items:[
  {w:'one',e:'1️⃣',ko:'하나'},{w:'two',e:'2️⃣',ko:'둘'},{w:'three',e:'3️⃣',ko:'셋'},{w:'four',e:'4️⃣',ko:'넷'},{w:'five',e:'5️⃣',ko:'다섯'},
  {w:'six',e:'6️⃣',ko:'여섯'},{w:'seven',e:'7️⃣',ko:'일곱'},{w:'eight',e:'8️⃣',ko:'여덟'},{w:'nine',e:'9️⃣',ko:'아홉'},{w:'ten',e:'🔟',ko:'열'}]},
 {id:'body',stat:'def',name:'Body Beach',icon:'🖐️',items:[
  {w:'eye',e:'👁️',ko:'눈'},{w:'nose',e:'👃',ko:'코'},{w:'ear',e:'👂',ko:'귀'},{w:'mouth',e:'👄',ko:'입'},
  {w:'hand',e:'✋',ko:'손'},{w:'foot',e:'🦶',ko:'발'},{w:'leg',e:'🦵',ko:'다리'},{w:'arm',e:'💪',ko:'팔'}]},
 {id:'go',stat:'spd',name:'Go Go Road',icon:'🧭',items:[
  {w:'up',e:'⬆️',ko:'위로'},{w:'down',e:'⬇️',ko:'아래로'},{w:'left',e:'⬅️',ko:'왼쪽'},{w:'right',e:'➡️',ko:'오른쪽'},{w:'go',e:'🟢',ko:'가요'},{w:'stop',e:'🛑',ko:'멈춰요'}]},
 {id:'game',stat:'atk',name:'Engmon Words',icon:'🎮',items:[
  {w:'attack',e:'⚔️',ko:'공격'},{w:'catch',e:'🎯',ko:'잡다'},{w:'ball',e:'🔴',ko:'공'},{w:'shop',e:'🏪',ko:'상점'},{w:'map',e:'🗺️',ko:'지도'},
  {w:'win',e:'🏆',ko:'이기다'},{w:'gem',e:'💎',ko:'보석'},{w:'level',e:'🆙',ko:'레벨'},{w:'power',e:'💥',ko:'힘'},{w:'friend',e:'🤝',ko:'친구'}]},
 {id:'life',stat:'spd',name:'Real Life',icon:'🗽',items:[
  {s:'Hi! How are you?',e:'👋',ko:'안녕! 잘 지내?'},{s:'I am fine, thank you.',e:'😊',ko:'잘 지내요, 고마워요'},
  {s:'What is your name?',e:'🏷️',ko:'이름이 뭐예요?'},{s:'Can I have water, please?',e:'💧',ko:'물 주세요'},
  {s:'I want a hamburger, please.',e:'🍔',ko:'햄버거 주세요'},{s:'Thank you!',e:'🙏',ko:'고마워요!'},
  {s:'You are welcome.',e:'🤗',ko:'천만에요'},{s:'Excuse me.',e:'🙋',ko:'실례합니다'},
  {s:'I am sorry.',e:'😢',ko:'미안해요'},{s:'I need help.',e:'🆘',ko:'도와주세요'},
  {s:'Can I go to the bathroom?',e:'🚻',ko:'화장실 가도 돼요?'},{s:'Let us play!',e:'⚽',ko:'같이 놀자!'},
  {s:'I am hungry.',e:'🤤',ko:'배고파요'},{s:'I do not understand.',e:'❓',ko:'이해 못 했어요'}]},
 {id:'talk',stat:'atk',name:'Talk Tower',icon:'💬',items:[
  {s:'I see a cat.',e:'👀🐱',ko:'나는 고양이를 봐요'},{s:'I like red.',e:'❤️🔴',ko:'나는 빨강이 좋아요'},
  {s:'I have an apple.',e:'🙋🍎',ko:'나는 사과가 있어요'},{s:'It is a dog.',e:'🐶',ko:'그건 강아지예요'},
  {s:'I am happy.',e:'😊',ko:'나는 행복해요'},{s:'I can jump.',e:'🦘',ko:'나는 점프할 수 있어요'},
  {s:'I eat rice.',e:'🍚',ko:'나는 밥을 먹어요'},{s:'This is my nose.',e:'👃',ko:'이건 내 코예요'}]}
];
const STAGE_SIZE=5; // 한 스테이지에 나오는 문제 수
const ALL_WORDS=WORLDS.flatMap(w=>w.items);
