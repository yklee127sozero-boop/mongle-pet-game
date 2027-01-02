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
const STAGE_LV=[1,3,6,12];               // 1~4단계가 되는 레벨 (튜닝용)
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
  {w:'fish',e:'🐟',ko:'물고기'},{w:'duck',e:'🦆',ko:'오리'},{w:'frog',e:'🐸',ko:'개구리'},{w:'bear',e:'🐻',ko:'곰'},{w:'lion',e:'🦁',ko:'사자'},
  {w:'horse',e:'🐴',ko:'말'},{w:'sheep',e:'🐑',ko:'양'},{w:'rabbit',e:'🐰',ko:'토끼'},{w:'mouse',e:'🐭',ko:'쥐'},{w:'tiger',e:'🐯',ko:'호랑이'},{w:'monkey',e:'🐵',ko:'원숭이'},{w:'elephant',e:'🐘',ko:'코끼리'},{w:'bird',e:'🐦',ko:'새'},{w:'snake',e:'🐍',ko:'뱀'},{w:'turtle',e:'🐢',ko:'거북이'},{w:'bee',e:'🐝',ko:'벌'},{w:'butterfly',e:'🦋',ko:'나비'},{w:'penguin',e:'🐧',ko:'펭귄'},{w:'panda',e:'🐼',ko:'판다'},{w:'giraffe',e:'🦒',ko:'기린'},{w:'shark',e:'🦈',ko:'상어'},{w:'whale',e:'🐳',ko:'고래'},{w:'owl',e:'🦉',ko:'부엉이'},{w:'fox',e:'🦊',ko:'여우'},{w:'deer',e:'🦌',ko:'사슴'},
  {w:'goat',e:'🐐',ko:'염소'}]},
 {id:'colors',stat:'spd',name:'Color Park',icon:'🎨',items:[
  {w:'red',e:'🔴',ko:'빨강'},{w:'blue',e:'🔵',ko:'파랑'},{w:'green',e:'🟢',ko:'초록'},{w:'yellow',e:'🟡',ko:'노랑'},
  {w:'pink',e:'🩷',ko:'분홍'},{w:'black',e:'⚫',ko:'검정'},{w:'white',e:'⚪',ko:'하양'},{w:'orange',e:'🟠',ko:'주황'},
  {w:'purple',e:'🟣',ko:'보라'},{w:'brown',e:'🟤',ko:'갈색'},{w:'gray',e:'🩶',ko:'회색'}]},
 {id:'food',stat:'hp',name:'Yummy Town',icon:'🍎',items:[
  {w:'apple',e:'🍎',ko:'사과'},{w:'milk',e:'🥛',ko:'우유'},{w:'egg',e:'🥚',ko:'달걀'},{w:'rice',e:'🍚',ko:'밥'},{w:'bread',e:'🍞',ko:'빵'},
  {w:'pizza',e:'🍕',ko:'피자'},{w:'cake',e:'🍰',ko:'케이크'},{w:'banana',e:'🍌',ko:'바나나'},{w:'grape',e:'🍇',ko:'포도'},{w:'candy',e:'🍬',ko:'사탕'},
  {w:'water',e:'💧',ko:'물'},{w:'juice',e:'🧃',ko:'주스'},{w:'cookie',e:'🍪',ko:'쿠키'},{w:'soup',e:'🍲',ko:'국'},{w:'noodle',e:'🍜',ko:'국수'},{w:'cheese',e:'🧀',ko:'치즈'},{w:'meat',e:'🥩',ko:'고기'},{w:'carrot',e:'🥕',ko:'당근'},{w:'tomato',e:'🍅',ko:'토마토'},{w:'potato',e:'🥔',ko:'감자'},{w:'strawberry',e:'🍓',ko:'딸기'},{w:'watermelon',e:'🍉',ko:'수박'},{w:'lemon',e:'🍋',ko:'레몬'},{w:'peach',e:'🍑',ko:'복숭아'},{w:'corn',e:'🌽',ko:'옥수수'},{w:'icecream',e:'🍦',ko:'아이스크림'},{w:'burger',e:'🍔',ko:'햄버거'},{w:'chicken',e:'🍗',ko:'치킨'},{w:'fries',e:'🍟',ko:'감자튀김'},
  {w:'pineapple',e:'🍍',ko:'파인애플'},{w:'pear',e:'🍐',ko:'배'},{w:'broccoli',e:'🥦',ko:'브로콜리'},{w:'donut',e:'🍩',ko:'도넛'},{w:'cupcake',e:'🧁',ko:'컵케이크'}]},
 {id:'numbers',stat:'def',name:'Number Hill',icon:'🔢',items:[
  {w:'one',e:'1️⃣',ko:'하나'},{w:'two',e:'2️⃣',ko:'둘'},{w:'three',e:'3️⃣',ko:'셋'},{w:'four',e:'4️⃣',ko:'넷'},{w:'five',e:'5️⃣',ko:'다섯'},
  {w:'six',e:'6️⃣',ko:'여섯'},{w:'seven',e:'7️⃣',ko:'일곱'},{w:'eight',e:'8️⃣',ko:'여덟'},{w:'nine',e:'9️⃣',ko:'아홉'},{w:'ten',e:'🔟',ko:'열'},
  {w:'zero',e:'0️⃣',ko:'영'}]},
 {id:'body',stat:'def',name:'Body Beach',icon:'🖐️',items:[
  {w:'eye',e:'👁️',ko:'눈'},{w:'nose',e:'👃',ko:'코'},{w:'ear',e:'👂',ko:'귀'},{w:'mouth',e:'👄',ko:'입'},
  {w:'hand',e:'✋',ko:'손'},{w:'foot',e:'🦶',ko:'발'},{w:'leg',e:'🦵',ko:'다리'},{w:'arm',e:'💪',ko:'팔'},
  {w:'face',e:'😀',ko:'얼굴'},{w:'tooth',e:'🦷',ko:'이'},{w:'tongue',e:'👅',ko:'혀'},{w:'finger',e:'👆',ko:'손가락'},{w:'heart',e:'❤️',ko:'심장'},{w:'hair',e:'💇',ko:'머리카락'},{w:'bone',e:'🦴',ko:'뼈'},{w:'brain',e:'🧠',ko:'뇌'}]},
 {id:'go',stat:'spd',name:'Go Go Road',icon:'🧭',items:[
  {w:'up',e:'⬆️',ko:'위로'},{w:'down',e:'⬇️',ko:'아래로'},{w:'left',e:'⬅️',ko:'왼쪽'},{w:'right',e:'➡️',ko:'오른쪽'},{w:'go',e:'🟢',ko:'가요'},{w:'stop',e:'🛑',ko:'멈춰요'}]},
 {id:'game',stat:'atk',name:'Engmon Words',icon:'🎮',items:[
  {w:'attack',e:'⚔️',ko:'공격'},{w:'catch',e:'🎯',ko:'잡다'},{w:'ball',e:'🔴',ko:'공'},{w:'shop',e:'🏪',ko:'상점'},{w:'map',e:'🗺️',ko:'지도'},
  {w:'win',e:'🏆',ko:'이기다'},{w:'gem',e:'💎',ko:'보석'},{w:'level',e:'🆙',ko:'레벨'},{w:'power',e:'💥',ko:'힘'},{w:'friend',e:'🤝',ko:'친구'},
  {w:'treasure',e:'💰',ko:'보물'}]},
 {id:'life',stat:'spd',name:'Real Life',icon:'🗽',items:[
  {s:'Hi! How are you?',e:'👋',ko:'안녕! 잘 지내?'},{s:'I am fine, thank you.',e:'😊',ko:'잘 지내요, 고마워요'},
  {s:'What is your name?',e:'🏷️',ko:'이름이 뭐예요?'},{s:'Can I have water, please?',e:'💧',ko:'물 주세요'},
  {s:'I want a hamburger, please.',e:'🍔',ko:'햄버거 주세요'},{s:'Thank you!',e:'🙏',ko:'고마워요!'},
  {s:'You are welcome.',e:'🤗',ko:'천만에요'},{s:'Excuse me.',e:'🙋',ko:'실례합니다'},
  {s:'I am sorry.',e:'😢',ko:'미안해요'},{s:'I need help.',e:'🆘',ko:'도와주세요'},
  {s:'Can I go to the bathroom?',e:'🚻',ko:'화장실 가도 돼요?',bg:'classroom'},{s:'Let us play!',e:'⚽',ko:'같이 놀자!',bg:'playground'},
  {s:'I am hungry.',e:'🤤',ko:'배고파요'},{s:'I do not understand.',e:'❓',ko:'이해 못 했어요'},
  {s:'Good morning!',e:'☀️',ko:'좋은 아침!',bg:'bathroom'},{s:'Good night!',e:'🌙',ko:'잘 자요!',bg:'bedroom'},{s:'See you later!',e:'👋',ko:'나중에 봐요!'},{s:'Nice to meet you.',e:'🤝',ko:'만나서 반가워요'},{s:'How old are you?',e:'🎂',ko:'몇 살이에요?'},{s:'I am five years old.',e:'🖐️',ko:'나는 다섯 살이에요'},{s:'Where is the toilet?',e:'🚻',ko:'화장실이 어디예요?'},{s:'Can you help me?',e:'🙏',ko:'도와줄래요?'},{s:'Please sit down.',e:'🪑',ko:'앉아 주세요',bg:'classroom'},{s:'Me too!',e:'🙌',ko:'나도요!'},{s:'Wait for me!',e:'✋',ko:'기다려 줘요!',bg:'playground'},{s:'Look at this!',e:'👀',ko:'이것 봐요!'},{s:'I love you.',e:'❤️',ko:'사랑해요'},{s:'Happy birthday!',e:'🎂',ko:'생일 축하해요!',bg:'birthday'},{s:'Can I play with you?',e:'🧒',ko:'같이 놀아도 돼요?',bg:'playground'},{s:'Good job!',e:'👍',ko:'잘했어요!',bg:'classroom'}]},
 {id:'talk',stat:'atk',name:'Talk Tower',icon:'💬',items:[
  {s:'I see a cat.',e:'👀🐱',ko:'나는 고양이를 봐요'},{s:'I like red.',e:'❤️🔴',ko:'나는 빨강이 좋아요'},
  {s:'I have an apple.',e:'🙋🍎',ko:'나는 사과가 있어요'},{s:'It is a dog.',e:'🐶',ko:'그건 강아지예요'},
  {s:'I am happy.',e:'😊',ko:'나는 행복해요'},{s:'I can jump.',e:'🦘',ko:'나는 점프할 수 있어요'},
  {s:'I eat rice.',e:'🍚',ko:'나는 밥을 먹어요'},{s:'This is my nose.',e:'👃',ko:'이건 내 코예요'},
  {s:'I see a bird.',e:'👀🐦',ko:'나는 새를 봐요'},{s:'I like pizza.',e:'🍕',ko:'나는 피자가 좋아요'},{s:'I have a ball.',e:'⚽',ko:'나는 공이 있어요',bg:'toyshop'},{s:'It is a big bus.',e:'🚌',ko:'그건 큰 버스예요'},{s:'The sun is hot.',e:'☀️',ko:'해가 뜨거워요'},{s:'I can run fast.',e:'🏃',ko:'나는 빨리 달릴 수 있어요',bg:'playground'},{s:'I can swim.',e:'🏊',ko:'나는 수영할 수 있어요'},{s:'I love my mom.',e:'👩',ko:'나는 엄마를 사랑해요'},{s:'This is my hand.',e:'✋',ko:'이건 내 손이에요'},{s:'I drink milk.',e:'🥛',ko:'나는 우유를 마셔요',bg:'picnic'},{s:'I am sleepy.',e:'🥱',ko:'나는 졸려요',bg:'bedroom'},{s:'The moon is bright.',e:'🌙',ko:'달이 밝아요',bg:'bedroom'},{s:'I see a rainbow.',e:'🌈',ko:'나는 무지개를 봐요'},{s:'My dad is tall.',e:'👨',ko:'우리 아빠는 키가 커요'},{s:'We play together.',e:'👫',ko:'우리는 같이 놀아요',bg:'playground'},{s:'I read a book.',e:'📖',ko:'나는 책을 읽어요',bg:'classroom'},{s:'I wear a hat.',e:'🎩',ko:'나는 모자를 써요'},{s:'It is raining.',e:'🌧️',ko:'비가 와요'},{s:'The train is fast.',e:'🚆',ko:'기차는 빨라요'},{s:'I see two dogs.',e:'🐶',ko:'나는 강아지 두 마리를 봐요'},{s:'I eat an apple.',e:'🍎',ko:'나는 사과를 먹어요',bg:'picnic'},{s:'She has a red bag.',e:'🎒',ko:'그녀는 빨간 가방이 있어요'},{s:'He likes to sing.',e:'🎤',ko:'그는 노래하는 걸 좋아해요'},{s:'The fish can swim.',e:'🐟',ko:'물고기는 수영할 수 있어요'}]},
 {id:'family',stat:'def',name:'Family Home',icon:'👪',items:[
  {w:'mom',e:'👩',ko:'엄마'},{w:'dad',e:'👨',ko:'아빠'},{w:'baby',e:'👶',ko:'아기'},{w:'boy',e:'👦',ko:'소년'},{w:'girl',e:'👧',ko:'소녀'},{w:'grandma',e:'👵',ko:'할머니'},{w:'grandpa',e:'👴',ko:'할아버지'},{w:'teacher',e:'🧑‍🏫',ko:'선생님'},{w:'doctor',e:'🧑‍⚕️',ko:'의사'},{w:'police',e:'👮',ko:'경찰'},{w:'king',e:'🤴',ko:'왕'},{w:'queen',e:'👸',ko:'여왕'}]},
 {id:'things',stat:'hp',name:'Things Shop',icon:'🎒',items:[
  {w:'house',e:'🏠',ko:'집'},{w:'door',e:'🚪',ko:'문'},{w:'bed',e:'🛏️',ko:'침대'},{w:'chair',e:'🪑',ko:'의자'},{w:'bag',e:'🎒',ko:'가방'},{w:'hat',e:'🎩',ko:'모자'},{w:'shoes',e:'👟',ko:'신발'},{w:'socks',e:'🧦',ko:'양말'},{w:'shirt',e:'👕',ko:'셔츠'},{w:'umbrella',e:'☂️',ko:'우산'},{w:'clock',e:'⏰',ko:'시계'},{w:'phone',e:'📱',ko:'전화기'},{w:'key',e:'🔑',ko:'열쇠'},{w:'cup',e:'☕',ko:'컵'},{w:'spoon',e:'🥄',ko:'숟가락'},{w:'toy',e:'🧸',ko:'장난감'},
  {w:'gift',e:'🎁',ko:'선물'},{w:'toothbrush',e:'🪥',ko:'칫솔'},{w:'coin',e:'🪙',ko:'동전'}]},
 {id:'nature',stat:'def',name:'Sky & Nature',icon:'🌤️',items:[
  {w:'sun',e:'☀️',ko:'해'},{w:'moon',e:'🌙',ko:'달'},{w:'star',e:'⭐',ko:'별'},{w:'cloud',e:'☁️',ko:'구름'},{w:'rain',e:'🌧️',ko:'비'},{w:'snow',e:'❄️',ko:'눈'},{w:'wind',e:'🌬️',ko:'바람'},{w:'tree',e:'🌳',ko:'나무'},{w:'flower',e:'🌸',ko:'꽃'},{w:'fire',e:'🔥',ko:'불'},{w:'mountain',e:'⛰️',ko:'산'},{w:'sea',e:'🌊',ko:'바다'},{w:'rainbow',e:'🌈',ko:'무지개'},{w:'leaf',e:'🍃',ko:'잎'},{w:'rock',e:'🪨',ko:'바위'},
  {w:'clover',e:'🍀',ko:'클로버'}]},
 {id:'transport',stat:'spd',name:'Vroom Station',icon:'🚗',items:[
  {w:'car',e:'🚗',ko:'자동차'},{w:'bus',e:'🚌',ko:'버스'},{w:'train',e:'🚆',ko:'기차'},{w:'plane',e:'✈️',ko:'비행기'},{w:'ship',e:'🚢',ko:'배'},{w:'bike',e:'🚲',ko:'자전거'},{w:'truck',e:'🚚',ko:'트럭'},{w:'rocket',e:'🚀',ko:'로켓'},{w:'taxi',e:'🚕',ko:'택시'},{w:'helicopter',e:'🚁',ko:'헬리콥터'}]},
 {id:'actions',stat:'atk',name:'Action Field',icon:'🏃',items:[
  {w:'run',e:'🏃',ko:'달리다'},{w:'jump',e:'🦘',ko:'뛰다'},{w:'walk',e:'🚶',ko:'걷다'},{w:'eat',e:'🍽️',ko:'먹다'},{w:'sleep',e:'😴',ko:'자다'},{w:'swim',e:'🏊',ko:'수영하다'},{w:'read',e:'📖',ko:'읽다'},{w:'sing',e:'🎤',ko:'노래하다'},{w:'dance',e:'💃',ko:'춤추다'},{w:'draw',e:'🖍️',ko:'그리다'},{w:'drink',e:'🥤',ko:'마시다'},{w:'wash',e:'🚿',ko:'씻다'},{w:'play',e:'⚽',ko:'놀다'},{w:'clap',e:'👏',ko:'박수치다'},{w:'hug',e:'🤗',ko:'안다'}]},
 {id:'feelings',stat:'hp',name:'Feeling Fair',icon:'😊',items:[
  {w:'happy',e:'😊',ko:'행복한'},{w:'sad',e:'😢',ko:'슬픈'},{w:'angry',e:'😠',ko:'화난'},{w:'sleepy',e:'🥱',ko:'졸린'},{w:'scared',e:'😨',ko:'무서운'},{w:'surprised',e:'😮',ko:'놀란'},{w:'hungry',e:'🤤',ko:'배고픈'},{w:'tired',e:'😩',ko:'피곤한'},{w:'hot',e:'🥵',ko:'더운'},{w:'cold',e:'🥶',ko:'추운'},{w:'sick',e:'🤒',ko:'아픈'},{w:'love',e:'🥰',ko:'사랑'}]},
 {id:'shapes',stat:'spd',name:'Shape Square',icon:'🔷',items:[
  {w:'circle',e:'⭕',ko:'동그라미'},{w:'square',e:'🟥',ko:'네모'},{w:'triangle',e:'🔺',ko:'세모'},{w:'diamond',e:'🔷',ko:'마름모'},{w:'cross',e:'❌',ko:'엑스'}]},
 {id:'school',stat:'def',name:'School Yard',icon:'🏫',items:[
  {w:'school',e:'🏫',ko:'학교'},{w:'book',e:'📚',ko:'책'},{w:'pen',e:'🖊️',ko:'펜'},{w:'pencil',e:'✏️',ko:'연필'},{w:'paper',e:'📄',ko:'종이'},{w:'scissors',e:'✂️',ko:'가위'},{w:'ruler',e:'📏',ko:'자'},{w:'computer',e:'💻',ko:'컴퓨터'},{w:'music',e:'🎵',ko:'음악'},{w:'crayon',e:'🖍️',ko:'크레용'}]},
 {id:'daily',stat:'atk',name:'My Day',icon:'📅',items:[
  {s:'I wake up at seven.',e:'⏰',ko:'나는 일곱 시에 일어나요',bg:'bathroom'},{s:'I brush my teeth.',e:'🪥',ko:'나는 양치질을 해요',bg:'bathroom'},{s:'I wash my face.',e:'🚿',ko:'나는 세수를 해요',bg:'bathroom'},{s:'I eat breakfast.',e:'🍳',ko:'나는 아침을 먹어요'},{s:'I go to school.',e:'🏫',ko:'나는 학교에 가요',bg:'classroom'},{s:'I play with my friends.',e:'🧒',ko:'나는 친구들과 놀아요',bg:'playground'},{s:'I draw a picture.',e:'🖍️',ko:'나는 그림을 그려요',bg:'classroom'},{s:'I sing a song.',e:'🎤',ko:'나는 노래를 불러요',bg:'classroom'},{s:'I read a story.',e:'📖',ko:'나는 이야기를 읽어요',bg:'bedroom'},{s:'I take a bath.',e:'🛁',ko:'나는 목욕을 해요',bg:'bathroom'},{s:'I go to bed.',e:'🛏️',ko:'나는 잠자리에 들어요',bg:'bedroom'},{s:'Good night, mom.',e:'🌙',ko:'엄마, 잘 자요',bg:'bedroom'}]},
 {id:'counter',stat:'spd',name:'Food Counter',icon:'🍔',bg:'counter',items:[
  {s:'I want a hamburger, please.',e:'🍔',ko:'햄버거 주세요',bg:'counter'},{s:'French fries, please.',e:'🍟',ko:'감자튀김 주세요',bg:'counter'},{s:'I want a cola, please.',e:'🥤',ko:'콜라 주세요',bg:'counter'},{s:'Can I have an ice cream?',e:'🍦',ko:'아이스크림 먹어도 돼요?',bg:'counter'},{s:'I want a donut.',e:'🍩',ko:'도넛 주세요',bg:'counter'},{s:'How much is it?',e:'💰',ko:'얼마예요?',bg:'counter'},{s:'Here you are.',e:'🤲',ko:'여기 있어요',bg:'counter'},{s:'It looks yummy!',e:'😋',ko:'맛있어 보여요!',bg:'counter'},{s:'One cupcake, please.',e:'🧁',ko:'컵케이크 하나 주세요',bg:'counter'},{s:'Thank you very much!',e:'🙏',ko:'정말 고마워요!',bg:'counter'}]},
 {id:'restaurant',stat:'def',name:'Restaurant',icon:'🍽️',bg:'restaurant',items:[
  {s:'Can I have water, please?',e:'💧',ko:'물 주세요',bg:'restaurant'},{s:'A table for two, please.',e:'🪑',ko:'두 명 자리 주세요',bg:'restaurant'},{s:'Can I see the menu?',e:'📋',ko:'메뉴 볼 수 있어요?',bg:'restaurant'},{s:'I want spaghetti.',e:'🍝',ko:'스파게티 주세요',bg:'restaurant'},{s:'I want a salad.',e:'🥗',ko:'샐러드 주세요',bg:'restaurant'},{s:'The food is yummy!',e:'😋',ko:'음식이 맛있어요!',bg:'restaurant'},{s:'Can I have a spoon?',e:'🥄',ko:'숟가락 주세요',bg:'restaurant'},{s:'More water, please.',e:'🫗',ko:'물 더 주세요',bg:'restaurant'},{s:'The bill, please.',e:'🧾',ko:'계산서 주세요',bg:'restaurant'},{s:'Thank you. Bye-bye!',e:'👋',ko:'고마워요. 안녕히 계세요!',bg:'restaurant'}]},
 {id:'classroom',stat:'def',name:'Classroom',icon:'🏫',bg:'classroom',items:[
  {s:'Hello, teacher!',e:'👋',ko:'선생님, 안녕하세요!',bg:'classroom'},{s:'Good morning, class.',e:'☀️',ko:'좋은 아침, 여러분',bg:'classroom'},{s:'Open your book, please.',e:'📖',ko:'책을 펴세요',bg:'classroom'},{s:'I have a pencil.',e:'✏️',ko:'나는 연필이 있어요',bg:'classroom'},{s:'Can I ask a question?',e:'🙋',ko:'질문해도 돼요?',bg:'classroom'},{s:'Look at the board.',e:'🧑‍🏫',ko:'칠판을 보세요',bg:'classroom'},{s:'Please be quiet.',e:'🤫',ko:'조용히 해 주세요',bg:'classroom'},{s:'Let us sing the ABC song.',e:'🔤',ko:'ABC 노래를 불러요',bg:'classroom'},{s:'I can count to ten.',e:'🔟',ko:'나는 열까지 셀 수 있어요',bg:'classroom'},{s:'Clean up time!',e:'🧹',ko:'정리 시간이에요!',bg:'classroom'}]},
 {id:'playground',stat:'spd',name:'Playground',icon:'🛝',bg:'playground',items:[
  {s:'Let us go to the slide.',e:'🛝',ko:'미끄럼틀 타러 가요',bg:'playground'},{s:'I want to swing.',e:'🎠',ko:'나는 그네 타고 싶어요',bg:'playground'},{s:'Push me, please!',e:'🙏',ko:'밀어 주세요!',bg:'playground'},{s:'Take turns, please.',e:'🔄',ko:'차례를 지켜요',bg:'playground'},{s:'Can I try the seesaw?',e:'⚖️',ko:'시소 타 봐도 돼요?',bg:'playground'},{s:'Catch me if you can!',e:'🏃',ko:'잡아 봐요!',bg:'playground'},{s:'Be careful!',e:'⚠️',ko:'조심해요!',bg:'playground'},{s:'Throw me the ball.',e:'⚽',ko:'공을 던져 줘요',bg:'playground'},{s:'Let us run together.',e:'👫',ko:'같이 달려요',bg:'playground'},{s:'That was fun!',e:'🎉',ko:'재미있었어요!',bg:'playground'}]},
 {id:'bathroom',stat:'hp',name:'Morning Bath',icon:'🪥',bg:'bathroom',items:[
  {s:'Brush, brush, brush!',e:'🪥',ko:'쓱싹쓱싹!',bg:'bathroom'},{s:'Open your mouth.',e:'😮',ko:'입을 벌려요',bg:'bathroom'},{s:'Where is my toothbrush?',e:'🔍',ko:'내 칫솔 어디 있어요?',bg:'bathroom'},{s:'Wash your hands.',e:'🧼',ko:'손을 씻어요',bg:'bathroom'},{s:'The water is cold.',e:'🥶',ko:'물이 차가워요',bg:'bathroom'},{s:'I need a towel.',e:'🧺',ko:'수건이 필요해요',bg:'bathroom'},{s:'Look in the mirror.',e:'🪞',ko:'거울을 봐요',bg:'bathroom'},{s:'I am clean now.',e:'✨',ko:'이제 깨끗해요',bg:'bathroom'},{s:'Soap, please.',e:'🧼',ko:'비누 주세요',bg:'bathroom'},{s:'Ready for the day!',e:'💪',ko:'하루를 시작할 준비 됐어요!',bg:'bathroom'}]},
 {id:'toyshop',stat:'atk',name:'Toy Shop',icon:'🧸',bg:'toyshop',items:[
  {s:'I want this robot.',e:'🤖',ko:'이 로봇 갖고 싶어요',bg:'toyshop'},{s:'Do you have a teddy bear?',e:'🧸',ko:'곰인형 있어요?',bg:'toyshop'},{s:'I like the red car.',e:'🚗',ko:'나는 빨간 자동차가 좋아요',bg:'toyshop'},{s:'Can I hold it?',e:'🤲',ko:'만져 봐도 돼요?',bg:'toyshop'},{s:'How much is the ball?',e:'⚽',ko:'공은 얼마예요?',bg:'toyshop'},{s:'I want blue balloons.',e:'🎈',ko:'파란 풍선 주세요',bg:'toyshop'},{s:'It is so cute!',e:'🥰',ko:'너무 귀여워요!',bg:'toyshop'},{s:'Can I have two?',e:'✌️',ko:'두 개 주세요',bg:'toyshop'},{s:'I will take it.',e:'🛍️',ko:'이걸로 할게요',bg:'toyshop'},{s:'Can I play with it?',e:'🎮',ko:'가지고 놀아도 돼요?',bg:'toyshop'}]},
 {id:'clinic',stat:'hp',name:'Clinic',icon:'🩺',bg:'clinic',items:[
  {s:'I do not feel well.',e:'🤒',ko:'몸이 안 좋아요',bg:'clinic'},{s:'My tummy hurts.',e:'🤕',ko:'배가 아파요',bg:'clinic'},{s:'Open your mouth, please.',e:'😮',ko:'입을 벌려 주세요',bg:'clinic'},{s:'Take a deep breath.',e:'😤',ko:'숨을 크게 쉬어요',bg:'clinic'},{s:'Say ah!',e:'👅',ko:'아~ 해 봐요',bg:'clinic'},{s:'Do I have a fever?',e:'🌡️',ko:'열이 있어요?',bg:'clinic'},{s:'I feel better now.',e:'😊',ko:'이제 나아졌어요',bg:'clinic'},{s:'Thank you, doctor.',e:'🧑‍⚕️',ko:'의사 선생님, 고마워요',bg:'clinic'},{s:'Drink lots of water.',e:'💧',ko:'물을 많이 마셔요',bg:'clinic'},{s:'Get well soon!',e:'💐',ko:'빨리 나아요!',bg:'clinic'}]},
 {id:'picnic',stat:'def',name:'Picnic',icon:'🧺',bg:'picnic',items:[
  {s:'Let us have a picnic!',e:'🧺',ko:'소풍 가요!',bg:'picnic'},{s:'I made a sandwich.',e:'🥪',ko:'나는 샌드위치를 만들었어요',bg:'picnic'},{s:'I want grapes, please.',e:'🍇',ko:'포도 주세요',bg:'picnic'},{s:'The lake is so big.',e:'🏞️',ko:'호수가 정말 커요',bg:'picnic'},{s:'Let us share the food.',e:'🤝',ko:'음식을 나눠 먹어요',bg:'picnic'},{s:'It is sunny today.',e:'🌞',ko:'오늘은 날씨가 맑아요',bg:'picnic'},{s:'I see a butterfly.',e:'🦋',ko:'나비가 보여요',bg:'picnic'},{s:'Can I have a banana?',e:'🍌',ko:'바나나 먹어도 돼요?',bg:'picnic'},{s:'This is yummy!',e:'😋',ko:'이거 맛있어요!',bg:'picnic'},{s:'Time to go home.',e:'🏠',ko:'집에 갈 시간이에요',bg:'picnic'}]},
 {id:'birthday',stat:'atk',name:'Birthday Party',icon:'🎂',bg:'birthday',items:[
  {s:'Today is my birthday!',e:'🎂',ko:'오늘은 내 생일이에요!',bg:'birthday'},{s:'Happy birthday to you!',e:'🎉',ko:'생일 축하해요!',bg:'birthday'},{s:'Make a wish!',e:'🌠',ko:'소원을 빌어요!',bg:'birthday'},{s:'Blow out the candles.',e:'🕯️',ko:'촛불을 불어요',bg:'birthday'},{s:'I got a present!',e:'🎁',ko:'선물 받았어요!',bg:'birthday'},{s:'Thank you for the gift.',e:'🙏',ko:'선물 고마워요',bg:'birthday'},{s:'Let us eat cake.',e:'🍰',ko:'케이크 먹어요',bg:'birthday'},{s:'Clap your hands!',e:'👏',ko:'박수 쳐요!',bg:'birthday'},{s:'This party is fun!',e:'🥳',ko:'파티가 재미있어요!',bg:'birthday'},{s:'Look at the balloons!',e:'🎈',ko:'풍선을 봐요!',bg:'birthday'}]},
 {id:'bedroom',stat:'hp',name:'Bedtime',icon:'🌙',bg:'bedroom',items:[
  {s:'It is time for bed.',e:'🛏️',ko:'잘 시간이에요',bg:'bedroom'},{s:'I am very sleepy.',e:'🥱',ko:'나는 너무 졸려요',bg:'bedroom'},{s:'Read me a story.',e:'📖',ko:'이야기를 읽어 주세요',bg:'bedroom'},{s:'Turn off the light.',e:'💡',ko:'불을 꺼요',bg:'bedroom'},{s:'Hug my teddy bear.',e:'🧸',ko:'곰인형을 안아요',bg:'bedroom'},{s:'Tuck me in, please.',e:'🛌',ko:'이불 덮어 주세요',bg:'bedroom'},{s:'I see the stars.',e:'⭐',ko:'별이 보여요',bg:'bedroom'},{s:'Close your eyes.',e:'😌',ko:'눈을 감아요',bg:'bedroom'},{s:'I love you, mom.',e:'💕',ko:'엄마 사랑해요',bg:'bedroom'},{s:'Sweet dreams!',e:'💤',ko:'좋은 꿈 꿔요!',bg:'bedroom'}]}
];
const STAGE_SIZE=5; // 한 스테이지에 나오는 문제 수
const ALL_WORDS=WORLDS.flatMap(w=>w.items);
const ICN={'heart':'heart','tree':'tree','tiger':'tiger','red':'red','pizza':'pizza','banana':'banana','cow':'cow','sing':'sing','mountain':'mountain','treasure':'treasure','apple':'apple','diamond':'diamond','rabbit':'rabbit','bag':'bag','pineapple':'pineapple','six':'six','giraffe':'giraffe','lion':'lion','key':'key','star':'star','bread':'bread','ship':'ship','shoes':'shoes','gem':'gem','milk':'milk','frog':'frog','up':'up','four':'four','clock':'clock','monkey':'monkey','eight':'eight','elephant':'elephant','pear':'pear','seven':'seven','fish':'fish','zero':'zero','win':'win','water':'water','rain':'rain','cupcake':'cupcake','play':'play','plane':'plane','two':'two','mouse':'mouse','umbrella':'umbrella','one':'one','sheep':'sheep','bear':'bear','icecream':'icecream','triangle':'triangle','bike':'bike','toothbrush':'toothbrush','flower':'flower','train':'train','grape':'grape','house':'house','rice':'rice','broccoli':'broccoli','duck':'duck','music':'music','goat':'goat','watermelon':'watermelon','nine':'nine','leaf':'leaf','coin':'coin','cheese':'cheese','burger':'burger','gift':'gift','donut':'donut','rainbow':'rainbow','book':'book','horse':'horse','cloud':'cloud','clover':'clover','carrot':'carrot','down':'down','cat':'cat','square':'square','strawberry':'strawberry','hen':'hen','fox':'fox','left':'left','car':'car','egg':'egg','right':'right','five':'five','three':'three','pig':'pig','dog':'dog','sun':'sun','pencil':'pencil','moon':'moon','cake':'cupcake','ball':'play','read':'book','circle':'red'};
function picHTML(it){const f=it.w&&ICN[it.w];return f?`<img class="pimg" src="assets/icons/w_${f}.png" alt="">`:it.e}
const SENTENCES=ALL_WORDS.filter(x=>x.s);
