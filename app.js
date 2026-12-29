'use strict';

const translations = {
  en: {
    welcome: 'HELLO, EXPLORER!', heroTitle: 'Ready for a<br><em>dragon adventure?</em>', heroText: 'Kian and Tavi are ready to learn and play with you!', startBtn: '▶ Let’s start!', browseBtn: 'Choose a game', heroNote: 'Tap a choice. Take your time. You can ask for help.', dragonStars: 'Dragon stars', questsDone: 'Games completed', riderLevel: 'Rider level', yourPace: 'Your pace', noRush: 'No rush. Take breaks.', navActivities: '🧩 Activities', navVideos: '▶ Learning videos', navGrownups: '👨‍👩‍👦 Grown-ups', chooseQuest: 'PICK ONE ADVENTURE', activitiesTitle: 'What shall we do today?', activitiesSub: 'Choose one big button to begin.', smallSteps: 'Every try is a win!', readIt: 'Hear the question', stopVoice: 'Stop sound', typeAnswer: 'Type your answer', checkAnswer: 'Check', pickOrType: 'You can take your time.', nextPuzzle: 'Next game →', pauseBtn: '🌿 Take a break', backActivities: 'Back to games', watchLearn: 'WATCH & LEARN', videoTitle: 'A little video time', videoSub: 'Short, selected learning videos for when Wi-Fi is available.', alphablocksDesc: 'Letters and sounds that join together to make words.', numberblocksDesc: 'See numbers, counting and simple maths in action.', depedDesc: 'Filipino and English lessons from the DepEd TV collection.', watchSelected: 'Watch selected video ↗', openCollection: 'Open DepEd TV collection ↗', offlineTitle: 'What works offline?', offlineText: 'After the website loads once, activities and saved progress can work offline on that device. Videos still need Wi-Fi unless the video service provides an official offline option.', breakTag: 'BREAK TIME', breakTitle: 'Dragon movie break', breakText: 'Take a short rest. Ask a grown-up to open the official movie page and choose an authorized trailer or clip.', officialTrailer: 'Open official movie page ↗', copyrightNote: 'This website does not store movie clips. A grown-up should choose authorized video.', grownupCorner: 'GROWN-UP CORNER', grownupsTitle: 'A few helpful notes', grownupsSub: 'Use this as a practice companion, not a test.', gentleTitle: 'Keep it encouraging', gentleText: 'Try one short activity at a time. Praise effort, allow extra thinking time, and stop when he needs a break.', communicationTitle: 'Many ways to answer', communicationText: 'He can tap, type, point, or tell you his answer. The website does not use a microphone or require speech.', schoolTitle: 'Connect with his SPED teacher', schoolText: 'Ask which letters, sounds, words, number skills, and communication goals he is practising so home activities can support the same goals.', privacyTitle: 'Private and simple', privacyText: 'No account, chat, microphone, or child profile is needed. Progress stays in this browser on this device.', riderProgress: 'RIDER PROGRESS', rewardIntro: 'Complete puzzles to earn dragon stars.', resetButton: 'Reset progress (grown-up)', deviceNote: 'Note: Each device has its own saved progress. GitHub Pages hosts the website, but it does not automatically sync stars between a phone and computer.', footerText: 'Made for curious minds and brave little steps.', correct: 'That is right! Great work! ⭐', tryAgain: 'Good try. Let’s look again. You can try another answer.', puzzleComplete: 'Puzzle set complete! You earned 3 stars! ⭐', practicedAgain: 'You finished this puzzle set again. Great practice!', alreadyDone: 'Already completed', puzzleCount: 'Game {n} of {total}', readUnavailable: 'Audio is not available in this browser. You can still read or ask a grown-up to read it.', breakMessage: 'That’s okay. We can continue whenever you are ready.', typePlaceholder: 'Type here…', startHere: 'Start here', wordPlay: 'Word play', numberPlay: 'Number play', thinkingPuzzles: 'Thinking puzzles', stories: 'Stories', completed: 'Completed', playNow: 'Play this game', levelTag: 'Practice activity', progressTitle: 'Progress saved on this device', videoSupervision: 'Video links open external sites. A grown-up should choose the video and stay nearby because those sites may show other recommendations.', languagePlay: 'Word meaning', challengePlay: 'Number challenge', communicationPlay: 'Communication choices', companionLine: 'Your adventure buddies!', pathReadTitle: 'Read & Sounds', pathReadText: 'Letters, sounds and words', pathPuzzleTitle: 'Puzzles', pathPuzzleText: 'Look, think and choose', pathNumberTitle: 'Numbers', pathNumberText: 'Count and solve', pathTalkTitle: 'Communication', pathTalkText: 'Choose what you need', allPaths: 'All adventures', pickGame: 'Choose a game to play.', chooseAnswer: 'Tap the answer that you think is right.', typeInstead: 'Want to type your answer?', videoPanelTitle: 'Watch & learn', videoPanelText: 'Videos to watch with a grown-up', grownupPanelTitle: 'Grown-up corner', grownupPanelText: 'Progress and helpful notes'
  },
  fil: {
    welcome: 'HELLO, EXPLORER!', heroTitle: 'Handa ka na ba sa<br><em>dragon adventure?</em>', heroText: 'Handa nang matuto at maglaro sina Kian at Tavi kasama ka!', startBtn: '▶ Simulan na!', browseBtn: 'Pumili ng laro', heroNote: 'Pumili at pindutin. Dahan-dahan lang. Puwedeng humingi ng tulong.', dragonStars: 'Mga bituin ng dragon', questsDone: 'Natapos na laro', riderLevel: 'Antas ng rider', yourPace: 'Sarili mong bilis', noRush: 'Walang kailangang madaliin.', navActivities: '🧩 Mga gawain', navVideos: '▶ Mga araling video', navGrownups: '👨‍👩‍👦 Para sa nakatatanda', chooseQuest: 'PUMILI NG ADVENTURE', activitiesTitle: 'Ano ang gusto mong gawin?', activitiesSub: 'Pumili ng isang malaking button para magsimula.', smallSteps: 'Bawat pagsubok ay panalo!', readIt: 'Pakinggan ang tanong', stopVoice: 'Itigil ang tunog', typeAnswer: 'I-type ang sagot', checkAnswer: 'Suriin', pickOrType: 'Dahan-dahan lang. May oras ka.', nextPuzzle: 'Susunod na laro →', pauseBtn: '🌿 Magpahinga muna', backActivities: 'Bumalik sa mga laro', watchLearn: 'MANOOD AT MATUTO', videoTitle: 'Kaunting oras para sa video', videoSub: 'Maiikling piling araling video kapag may Wi-Fi.', alphablocksDesc: 'Mga titik at tunog na pinagsasama upang makabuo ng salita.', numberblocksDesc: 'Kilalanin ang mga numero, pagbibilang at simpleng math.', depedDesc: 'Mga araling Filipino at English mula sa DepEd TV.', watchSelected: 'Panoorin ang napiling video ↗', openCollection: 'Buksan ang koleksiyon ng DepEd TV ↗', offlineTitle: 'Ano ang puwedeng gawin offline?', offlineText: 'Kapag nabuksan na nang isang beses ang website, puwedeng gumana offline ang mga gawain at naka-save na progreso sa device na iyon. Kailangan pa rin ng Wi-Fi para sa mga video maliban kung may opisyal na offline option ang serbisyo.', breakTag: 'ORAS NG PAHINGA', breakTitle: 'Pahinga kasama ang dragon', breakText: 'Magpahinga muna. Magpatulong sa nakatatanda na buksan ang opisyal na movie page at pumili ng awtorisadong trailer o clip.', officialTrailer: 'Buksan ang opisyal na movie page ↗', copyrightNote: 'Walang movie clip na naka-save sa website. Magpatulong pumili ng awtorisadong video.', grownupCorner: 'PARA SA NAKATATANDA', grownupsTitle: 'Ilang paalala', grownupsSub: 'Gawing katuwang sa pagsasanay, hindi pagsusulit.', gentleTitle: 'Maging mahinahon at positibo', gentleText: 'Isang maikling gawain muna. Purihin ang pagsisikap, bigyan siya ng sapat na oras mag-isip, at magpahinga kapag kailangan.', communicationTitle: 'Maraming paraan ng pagsagot', communicationText: 'Puwedeng pumindot, mag-type, tumuro, o sabihin sa iyo ang sagot. Hindi gumagamit ng mikropono ang website at hindi kailangang magsalita.', schoolTitle: 'Makipag-ugnayan sa SPED teacher', schoolText: 'Alamin kung anong mga titik, tunog, salita, kasanayan sa numero, at layunin sa komunikasyon ang pinag-aaralan niya upang masuportahan din ito sa bahay.', privacyTitle: 'Pribado at simple', privacyText: 'Hindi kailangan ng account, chat, mikropono, o profile ng bata. Nananatili ang progreso sa browser at device na ito.', riderProgress: 'PROGRESO NG RIDER', rewardIntro: 'Kumpletuhin ang mga palaisipan upang makakuha ng mga bituin.', resetButton: 'I-reset ang progreso (nakatatanda)', deviceNote: 'Paalala: May sariling naka-save na progreso ang bawat device. Naka-host sa GitHub Pages ang website, pero hindi kusang nagsi-sync ang mga bituin sa phone at computer.', footerText: 'Para sa mausisang isip at matatapang na maliliit na hakbang.', correct: 'Tama! Mahusay! ⭐', tryAgain: 'Ayos lang. Tingnan ulit natin. Subukan ang ibang sagot.', puzzleComplete: 'Tapos na ang mga palaisipan! May 3 bituin ka! ⭐', practicedAgain: 'Natapos mo ulit ang palaisipan. Mahusay na pagsasanay!', alreadyDone: 'Tapos na', puzzleCount: 'Laro {n} sa {total}', readUnavailable: 'Hindi gumagana ang audio sa browser na ito. Puwede mo pa ring basahin o magpatulong sa nakatatanda.', breakMessage: 'Ayos lang. Maaari tayong magpatuloy kapag handa ka na.', typePlaceholder: 'I-type dito…', startHere: 'Dito magsimula', wordPlay: 'Laro sa salita', numberPlay: 'Laro sa numero', thinkingPuzzles: 'Mga palaisipan', stories: 'Mga kuwento', completed: 'Natapos na', playNow: 'Laruin ito', levelTag: 'Gawain sa pagsasanay', progressTitle: 'Naka-save ang progreso sa device na ito', videoSupervision: 'Bubukas ang mga video link sa ibang website. Magpatulong sa nakatatanda na pumili at manatili sa tabi mo dahil maaari itong magpakita ng iba pang rekomendasyon.', languagePlay: 'Kahulugan ng salita', challengePlay: 'Hamon sa numero', communicationPlay: 'Mga pagpipilian sa komunikasyon', companionLine: 'Mga kasama mo sa adventure!', pathReadTitle: 'Basa at Tunog', pathReadText: 'Mga titik, tunog at salita', pathPuzzleTitle: 'Mga Palaisipan', pathPuzzleText: 'Tumingin, mag-isip at pumili', pathNumberTitle: 'Mga Numero', pathNumberText: 'Magbilang at sumagot', pathTalkTitle: 'Komunikasyon', pathTalkText: 'Piliin ang kailangan mo', allPaths: 'Lahat ng adventure', pickGame: 'Pumili ng larong lalaruin.', chooseAnswer: 'Pindutin ang sagot na sa tingin mo ay tama.', typeInstead: 'Gusto mo bang i-type ang sagot?', videoPanelTitle: 'Manood at matuto', videoPanelText: 'Mga video na puwedeng panoorin kasama ang nakatatanda', grownupPanelTitle: 'Para sa nakatatanda', grownupPanelText: 'Progreso at mahahalagang paalala'
  }
};

const activities = [
  { id: 'sounds', icon: '🔊', category: 'wordPlay', title: {en:'Letter & sound explorer',fil:'Tuklas-titik at tunog'}, description: {en:'Hear a letter sound, then find a picture that starts with it.',fil:'Pakinggan ang tunog ng titik at hanapin ang larawang nagsisimula rito.'}, questions: [
    { letter:'M', phonemeLabel:{en:'m',fil:'m'}, soundCue:{en:'mmm',fil:'mmm'}, word:{en:'mango',fil:'mangga'}, sampleEmoji:'🥭', prompt:{en:'Which picture starts with the /m/ sound?',fil:'Aling larawan ang nagsisimula sa tunog na /m/?'}, answer:'🥭', accepted:['mango','mangga','🥭'], options:[['🥭',{en:'Mango',fil:'Mangga'}],['🐟',{en:'Fish',fil:'Isda'}],['☀️',{en:'Sun',fil:'Araw'}]] },
    { letter:'S', phonemeLabel:{en:'s',fil:'s'}, soundCue:{en:'sss',fil:'sss'}, word:{en:'sun',fil:'saging'}, sampleEmoji:{en:'☀️',fil:'🍌'}, prompt:{en:'Which picture starts with the /s/ sound?',fil:'Aling larawan ang nagsisimula sa tunog na /s/?'}, answerByLanguage:{en:'☀️',fil:'🍌'}, accepted:['sun','saging','☀️','🍌'], optionsByLanguage:{en:[['☀️',{en:'Sun',fil:'Araw'}],['🐶',{en:'Dog',fil:'Aso'}],['🍎',{en:'Apple',fil:'Mansanas'}]],fil:[['🍌',{en:'Banana',fil:'Saging'}],['🐶',{en:'Dog',fil:'Aso'}],['🥛',{en:'Milk',fil:'Gatas'}]]} },
    { letter:'B', phonemeLabel:{en:'b',fil:'b'}, soundCue:{en:'buh',fil:'beh'}, word:{en:'ball',fil:'bola'}, sampleEmoji:'⚽', prompt:{en:'Which picture starts with the /b/ sound?',fil:'Aling larawan ang nagsisimula sa tunog na /b/?'}, answer:'⚽', accepted:['ball','bola','⚽'], options:[['⚽',{en:'Ball',fil:'Bola'}],['🐱',{en:'Cat',fil:'Pusa'}],['🌙',{en:'Moon',fil:'Buwan'}]] }
  ]},
  { id: 'communication', icon: '💬', category: 'communicationPlay', title: {en:'Everyday choice cards',fil:'Mga pagpipilian sa araw-araw'}, description: {en:'Choose a helpful message for what you need. You do not have to say it aloud.',fil:'Pumili ng mensaheng angkop sa kailangan mo. Hindi kailangang sabihin nang malakas.'}, questions: [
    { prompt:{en:'The puzzle feels hard. What can you choose?',fil:'Nahihirapan ka sa palaisipan. Ano ang maaari mong piliin?'}, visual:'🧩　🤔', options:[['🙋',{en:'Help, please.',fil:'Tulong, pakiusap.'}],['🎈',{en:'I want a balloon.',fil:'Gusto ko ng lobo.'}],['🌧️',{en:'It is raining.',fil:'Umuulan.'}]], answer:'🙋', accepted:['help please','tulong','tulong pakiusap','🙋'] },
    { prompt:{en:'You feel tired. What can you choose?',fil:'Pagod ka na. Ano ang maaari mong piliin?'}, visual:'😴　🌿', options:[['🌿',{en:'I need a break.',fil:'Magpapahinga muna ako.'}],['🏃',{en:'Let us run.',fil:'Takbo tayo.'}],['🎵',{en:'Play music.',fil:'Magpatugtog ng musika.'}]], answer:'🌿', accepted:['break','i need a break','magpapahinga muna ako','pahinga','🌿'] },
    { prompt:{en:'You did not understand. What can you choose?',fil:'Hindi mo naintindihan. Ano ang maaari mong piliin?'}, visual:'👂　❓', options:[['🔁',{en:'Please say it again.',fil:'Pakiulit po.'}],['🍪',{en:'I want a cookie.',fil:'Gusto ko ng biskwit.'}],['⚽',{en:'Let us play.',fil:'Maglaro tayo.'}]], answer:'🔁', accepted:['repeat','say it again','please say it again','pakiulit','pakiulit po','🔁'] }
  ]},
  { id: 'picture', icon: '🖼️', category: 'startHere', title: {en:'Picture detective',fil:'Tagahanap ng larawan'}, description: {en:'Look at the pictures and choose the one that fits.',fil:'Tingnan ang mga larawan at piliin ang tamang sagot.'}, questions: [
    { prompt:{en:'Which one is a cat?',fil:'Alin dito ang pusa?'}, visual:'🐾', options:[['🐶',{en:'Dog',fil:'Aso'}],['🐱',{en:'Cat',fil:'Pusa'}],['🐟',{en:'Fish',fil:'Isda'}]], answer:'🐱', accepted:['cat','pusa','🐱'] },
    { prompt:{en:'Which animal can fly?',fil:'Aling hayop ang nakakalipad?'}, visual:'🪽', options:[['🐦',{en:'Bird',fil:'Ibon'}],['🐠',{en:'Fish',fil:'Isda'}],['🐢',{en:'Turtle',fil:'Pagong'}]], answer:'🐦', accepted:['bird','ibon','🐦'] },
    { prompt:{en:'Which one is used for writing?',fil:'Alin ang ginagamit sa pagsusulat?'}, visual:'✏️', options:[['🥄',{en:'Spoon',fil:'Kutsara'}],['✏️',{en:'Pencil',fil:'Lapis'}],['👟',{en:'Shoe',fil:'Sapatos'}]], answer:'✏️', accepted:['pencil','lapis','✏️'] }
  ]},
  { id: 'letters', icon: '🔤', category: 'wordPlay', title: {en:'First-letter finder',fil:'Hanap-unang-titik'}, description: {en:'Find the first letter of a familiar word.',fil:'Hanapin ang unang titik ng isang pamilyar na salita.'}, questions: [
    { prompt:{en:'Which letter starts CAT?',fil:'Anong titik ang simula ng CAT?'}, visual:'🐱  CAT', options:[['C','C'],['M','M'],['S','S']], answer:'C', accepted:['c'] },
    { prompt:{en:'Which letter starts SUN?',fil:'Anong titik ang simula ng ARAW sa English na SUN?'}, visual:'☀️  SUN', options:[['S','S'],['B','B'],['T','T']], answer:'S', accepted:['s'] },
    { prompt:{en:'Which letter starts DOG?',fil:'Anong titik ang simula ng DOG?'}, visual:'🐶  DOG', options:[['D','D'],['A','A'],['P','P']], answer:'D', accepted:['d'] }
  ]},
  { id: 'syllables', icon: '🧩', category: 'wordPlay', title: {en:'Word builder',fil:'Buuin ang salita'}, description: {en:'Join word parts to make a word.',fil:'Pagsamahin ang mga pantig upang makabuo ng salita.'}, questions: [
    { prompt:{en:'Put the parts together.',fil:'Pagsamahin ang mga pantig.'}, visual:'MA  +  TA  =  ?', options:[['MATA','MATA'],['MESA','MESA'],['BATA','BATA']], answer:'MATA', accepted:['mata'] },
    { prompt:{en:'Put the parts together.',fil:'Pagsamahin ang mga pantig.'}, visual:'BA  +  TA  =  ?', options:[['BATA','BATA'],['BOLA','BOLA'],['BASA','BASA']], answer:'BATA', accepted:['bata'] },
    { prompt:{en:'Put the sounds together.',fil:'Pagsamahin ang mga pantig.'}, visual:'BA  +  NA  +  NA  =  ?', options:[['BANANA','BANANA'],['BATA','BATA'],['BOLA','BOLA']], answer:'BANANA', accepted:['banana'] }
  ]},
  { id: 'counting', icon: '🥚', category: 'numberPlay', title: {en:'Count the dragon eggs',fil:'Bilangin ang itlog ng dragon'}, description: {en:'Count the objects. Take your time.',fil:'Bilangin ang mga bagay. Huwag magmadali.'}, questions: [
    { prompt:{en:'How many eggs can you see?',fil:'Ilang itlog ang nakikita mo?'}, visual:'🥚　🥚　🥚　🥚', options:[['3','3'],['4','4'],['5','5']], answer:'4', accepted:['4','four','apat'] },
    { prompt:{en:'How many stars can you see?',fil:'Ilang bituin ang nakikita mo?'}, visual:'⭐　⭐　⭐', options:[['2','2'],['3','3'],['4','4']], answer:'3', accepted:['3','three','tatlo'] },
    { prompt:{en:'How many apples can you see?',fil:'Ilang mansanas ang nakikita mo?'}, visual:'🍎　🍎　🍎　🍎　🍎', options:[['4','4'],['5','5'],['6','6']], answer:'5', accepted:['5','five','lima'] }
  ]},
  { id: 'patterns', icon: '🔮', category: 'thinkingPuzzles', title: {en:'Pattern puzzle',fil:'Palaisipang pattern'}, description: {en:'Look at what repeats. What comes next?',fil:'Tingnan ang inuulit na ayos. Ano ang kasunod?'}, questions: [
    { prompt:{en:'What comes next?',fil:'Ano ang kasunod?'}, visual:'🌙　⭐　🌙　⭐　❓', options:[['🌙','Moon'],['⭐','Star'],['☀️','Sun']], answer:'🌙', accepted:['moon','buwan','🌙'] },
    { prompt:{en:'What comes next?',fil:'Ano ang kasunod?'}, visual:'🔴　🔵　🔴　🔵　❓', options:[['🔴','Red'],['🔵','Blue'],['🟢','Green']], answer:'🔴', accepted:['red','pula','🔴'] },
    { prompt:{en:'What comes next?',fil:'Ano ang kasunod?'}, visual:'🐉　🥚　🐉　🥚　❓', options:[['🐉','Dragon'],['🥚','Egg'],['🐱','Cat']], answer:'🐉', accepted:['dragon','🐉'] }
  ]},
  { id: 'story', icon: '📖', category: 'stories', title: {en:'Story detective',fil:'Detektib ng kuwento'}, description: {en:'Read a short sentence and answer a question.',fil:'Basahin ang maikling pangungusap at sagutin ang tanong.'}, questions: [
    { prompt:{en:'Read: “The cat is on the mat.” Where is the cat?',fil:'Basahin: “Nasa banig ang pusa.” Nasaan ang pusa?'}, visual:'🐱　🟫', options:[['🟫',{en:'On the mat',fil:'Sa banig'}],['🌳',{en:'In a tree',fil:'Sa puno'}],['🌊',{en:'In the water',fil:'Sa tubig'}]], answer:'🟫', accepted:['mat','banig','on the mat','sa banig'] },
    { prompt:{en:'Read: “Ben has two red balls.” What color are the balls?',fil:'Basahin: “May dalawang pulang bola si Ben.” Anong kulay ng bola?'}, visual:'👦　🔴　🔴', options:[['🔵',{en:'Blue',fil:'Asul'}],['🔴',{en:'Red',fil:'Pula'}],['🟢',{en:'Green',fil:'Berde'}]], answer:'🔴', accepted:['red','pula','🔴'] },
    { prompt:{en:'Read: “Ari planted a seed. He gave it water and sunlight. Soon, a small plant grew.” What helped the seed grow?',fil:'Basahin: “Nagtanim si Ari ng buto. Diniligan niya ito at nasikatan ng araw. Lumaki ang isang halaman.” Ano ang nakatulong sa buto para lumaki?'}, visual:'🌱　💧　☀️', options:[['💧☀️',{en:'Water and sunlight',fil:'Tubig at sikat ng araw'}],['🧸',{en:'A toy',fil:'Laruan'}],['👟',{en:'Shoes',fil:'Sapatos'}]], answer:'💧☀️', accepted:['water and sunlight','tubig at sikat ng araw','💧☀️'] }
  ]},
  { id: 'math', icon: '➕', category: 'numberPlay', title: {en:'Little number quest',fil:'Munting misyon sa numero'}, description: {en:'Solve simple number puzzles.',fil:'Sagutan ang mga simpleng palaisipan sa numero.'}, questions: [
    { prompt:{en:'Kian finds 2 eggs. Tavi finds 1 more. How many eggs altogether?',fil:'Nakakita si Kian ng 2 itlog. Nakakita si Tavi ng 1 pa. Ilan lahat?'}, visual:'🥚　🥚　+　🥚　=　?', options:[['2','2'],['3','3'],['4','4']], answer:'3', accepted:['3','three','tatlo'] },
    { prompt:{en:'You have 5 apples. You give 2 away. How many are left?',fil:'May 5 mansanas ka. Ibinigay mo ang 2. Ilan ang natira?'}, visual:'🍎　🍎　🍎　🍎　🍎', options:[['2','2'],['3','3'],['4','4']], answer:'3', accepted:['3','three','tatlo'] },
    { prompt:{en:'There are 3 pairs of eggs. How many eggs are there?',fil:'May 3 pares ng itlog. Ilang itlog lahat?'}, visual:'🥚🥚　🥚🥚　🥚🥚', options:[['5','5'],['6','6'],['7','7']], answer:'6', accepted:['6','six','anim'] }
  ]},
  { id: 'vocabulary', icon: '🌏', category: 'languagePlay', title: {en:'Word meaning match',fil:'Itapat ang kahulugan'}, description: {en:'Connect familiar English and Filipino words.',fil:'Pagparesin ang pamilyar na salitang English at Filipino.'}, questions: [
    { prompt:{en:'What does ARAW mean in English?',fil:'Ano ang English ng ARAW?'}, visual:'ARAW  =  ?', options:[['☀️',{en:'Sun',fil:'Sun'}],['💧',{en:'Water',fil:'Water'}],['🐶',{en:'Dog',fil:'Dog'}]], answer:'☀️', accepted:['sun','araw','☀️'] },
    { prompt:{en:'What does TUBIG mean in English?',fil:'Ano ang English ng TUBIG?'}, visual:'TUBIG  =  ?', options:[['🌳',{en:'Tree',fil:'Tree'}],['💧',{en:'Water',fil:'Water'}],['📘',{en:'Book',fil:'Book'}]], answer:'💧', accepted:['water','tubig','💧'] },
    { prompt:{en:'What is the English word for LAPIS?',fil:'Ano ang English ng LAPIS?'}, visual:'LAPIS  =  ?', options:[['✏️',{en:'Pencil',fil:'Pencil'}],['🪑',{en:'Chair',fil:'Chair'}],['🍚',{en:'Rice',fil:'Rice'}]], answer:'✏️', accepted:['pencil','lapis','✏️'] }
  ]},
  { id: 'sentences', icon: '📝', category: 'stories', title: {en:'Sentence sense',fil:'Ayos ng pangungusap'}, description: {en:'Read and understand short sentences.',fil:'Basahin at unawain ang maiikling pangungusap.'}, questions: [
    { prompt:{en:'Which sentence is in the right order?',fil:'Aling pangungusap ang nasa tamang ayos?'}, visual:'🐶　🏃', options:[['✅',{en:'The dog runs.',fil:'Tumatakbo ang aso.'}],['❌',{en:'Dog the runs.',fil:'Aso tumatakbo ang.'}],['❌',{en:'Runs the dog.',fil:'Tumatakbo ang na aso.'}]], answer:'✅', accepted:['the dog runs','tumatakbo ang aso','✅'] },
    { prompt:{en:'Which sentence says the cat is sleeping?',fil:'Aling pangungusap ang nagsasabing natutulog ang pusa?'}, visual:'🐱　💤', options:[['1',{en:'The cat is sleeping.',fil:'Natutulog ang pusa.'}],['2',{en:'The cat is eating.',fil:'Kumakain ang pusa.'}],['3',{en:'The cat is running.',fil:'Tumatakbo ang pusa.'}]], answer:'1', accepted:['the cat is sleeping','natutulog ang pusa','1'] },
    { prompt:{en:'Which sentence has four words?',fil:'Aling pangungusap ang may apat na salita?'}, visual:'🐉　☁️', options:[['A',{en:'The dragon can fly.',fil:'Ang dragon ay lumilipad.'}],['B',{en:'Dragon flies.',fil:'Lumilipad ang dragon.'}],['C',{en:'The dragon flies.',fil:'Lumilipad ang dragon ngayon.'}]], answer:'A', accepted:['the dragon can fly','ang dragon ay lumilipad','a'] }
  ]},
  { id: 'numberpatterns', icon: '🔢', category: 'challengePlay', title: {en:'Number pattern quest',fil:'Palaisipan sa pattern ng numero'}, description: {en:'Find the rule and complete the number pattern.',fil:'Hanapin ang pattern at kumpletuhin ang mga numero.'}, questions: [
    { prompt:{en:'What number comes next?',fil:'Anong numero ang kasunod?'}, visual:'2　　4　　6　　?', options:[['7','7'],['8','8'],['9','9']], answer:'8', accepted:['8','eight','walo'] },
    { prompt:{en:'What number comes next?',fil:'Anong numero ang kasunod?'}, visual:'5　　10　　15　　?', options:[['18','18'],['20','20'],['25','25']], answer:'20', accepted:['20','twenty','dalawampu'] },
    { prompt:{en:'What number comes next?',fil:'Anong numero ang kasunod?'}, visual:'12　　10　　8　　?', options:[['5','5'],['6','6'],['7','7']], answer:'6', accepted:['6','six','anim'] }
  ]}
];

// Keep the first choice simple: show only the games inside the path a child selected.
const activityGroups = {
  read: ['sounds', 'letters', 'syllables', 'vocabulary', 'sentences', 'story'],
  puzzles: ['picture', 'patterns'],
  numbers: ['counting', 'math', 'numberpatterns'],
  talk: ['communication']
};
const pathTitles = {
  en: {read:'Read & Sounds', puzzles:'Puzzles', numbers:'Numbers', talk:'Communication'},
  fil: {read:'Basa at Tunog', puzzles:'Mga Palaisipan', numbers:'Mga Numero', talk:'Komunikasyon'}
};

let state;
try { state = JSON.parse(localStorage.getItem('dragonAcademyAccessible') || 'null'); } catch { state = null; }
if (!state || !Array.isArray(state.done) || typeof state.stars !== 'number') state = { stars: 0, done: [] };
let language = 'en';
let currentActivity = null;
let currentCategory = 'read';
let currentQuestion = 0;
let currentCorrect = 0;
let answered = false;
let installPrompt = null;

const $ = (id) => document.getElementById(id);
const t = (key) => translations[language][key] || translations.en[key] || key;
const langValue = (value) => typeof value === 'string' ? value : (value?.[language] || value?.en || '');

function saveProgress() {
  try { localStorage.setItem('dragonAcademyAccessible', JSON.stringify(state)); } catch { /* Local storage can be unavailable in private browsing. */ }
  updateProgress();
}
function updateProgress() {
  $('headerStars').textContent = state.stars;
  $('statStars').textContent = state.stars;
  $('statDone').textContent = state.done.length;
  $('statLevel').textContent = 1 + Math.floor(state.stars / 12);
  const withinLevel = state.stars % 12;
  $('progressBar').style.width = `${(withinLevel / 12) * 100}%`;
  const labels = language === 'en' ? ['New rider','Dragon helper','Brave explorer','Sky Island champion','Legendary rider'] : ['Bagong rider','Kaibigang dragon','Matapang na explorer','Kampeon ng Sky Island','Alamat na rider'];
  const level = Math.min(labels.length - 1, Math.floor(state.stars / 12));
  $('rewardTitle').textContent = labels[level];
  $('rewardText').textContent = state.stars >= 48 ? (language === 'en' ? 'You are a legendary learning rider!' : 'Isa ka nang maalamat na learning rider!') : (language === 'en' ? `${12 - withinLevel} more stars to your next badge.` : `${12 - withinLevel} pang bituin para sa susunod na badge.`);
  $('progressText').textContent = language === 'en' ? `${withinLevel} / 12 stars to the next badge` : `${withinLevel} / 12 bituin para sa susunod na badge`;
}

function applyLanguage() {
  document.documentElement.lang = language === 'fil' ? 'fil' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[language][key] !== undefined) el.innerHTML = translations[language][key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === language;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  $('typedAnswer').placeholder = t('typePlaceholder');
  updateCategoryHeader();
  renderActivityCards();
  updateProgress();
  if (currentActivity) renderQuestion();
}

function updateCategoryHeader() {
  $('categoryTitle').textContent = pathTitles[language][currentCategory] || pathTitles.en[currentCategory];
  $('categorySubtitle').textContent = t('pickGame');
}

function selectCategory(category) {
  if (!activityGroups[category]) return;
  currentCategory = category;
  updateCategoryHeader();
  renderActivityCards();
  $('categoryPicker').classList.add('hidden');
  $('activityPicker').classList.remove('hidden');
  $('activityPicker').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAllCategories() {
  stopVoice();
  currentActivity = null;
  $('playArea').classList.add('hidden');
  $('activityPicker').classList.add('hidden');
  $('categoryPicker').classList.remove('hidden');
  $('paths').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderActivityCards() {
  const ids = activityGroups[currentCategory] || activityGroups.read;
  const visibleActivities = ids.map(id => activities.find(item => item.id === id)).filter(Boolean);
  $('activityGrid').innerHTML = visibleActivities.map((activity) => {
    const done = state.done.includes(activity.id);
    const categoryKey = activity.category;
    return `<article class="activity-card ${done ? 'is-done' : ''}">
      <div class="activity-card-top"><span class="activity-card-icon" aria-hidden="true">${activity.icon}</span>${done ? `<span class="done-badge">✓ ${t('completed')}</span>` : ''}</div>
      <p class="activity-category">${escapeHtml(t(categoryKey))}</p>
      <h3>${escapeHtml(langValue(activity.title))}</h3>
      <p class="activity-description">${escapeHtml(langValue(activity.description))}</p>
      <button class="activity-start" type="button" data-activity="${activity.id}">${t('playNow')} <span aria-hidden="true">➜</span></button>
    </article>`;
  }).join('');
  $('activityGrid').querySelectorAll('[data-activity]').forEach(btn => btn.addEventListener('click', () => startActivity(btn.dataset.activity)));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function startActivity(id) {
  currentActivity = activities.find(x => x.id === id);
  if (!currentActivity) return;
  currentQuestion = 0;
  currentCorrect = 0;
  $('activityPicker').classList.add('hidden');
  $('playArea').classList.remove('hidden');
  $('playArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('playIcon').textContent = currentActivity.icon;
  $('playTitle').textContent = langValue(currentActivity.title);
  $('playCategory').textContent = t(currentActivity.category).toUpperCase();
  renderQuestion();
}

function renderQuestion() {
  if (!currentActivity) return;
  const question = currentActivity.questions[currentQuestion];
  answered = false;
  $('roundLabel').textContent = t('puzzleCount').replace('{n}', currentQuestion + 1).replace('{total}', currentActivity.questions.length);
  $('roundProgress').style.width = `${((currentQuestion) / currentActivity.questions.length) * 100}%`;
  $('questionText').textContent = langValue(question.prompt);
  if (question.letter) {
    $('soundHint').classList.remove('hidden');
    $('soundHint').textContent = language === 'en' ? 'Listen to the sound. Then find the picture that starts with it.' : 'Pakinggan ang tunog. Hanapin ang larawang nagsisimula rito.';
    const word = langValue(question.word);
    const sample = langValue(question.sampleEmoji);
    $('visualPrompt').innerHTML = `<div class="phonics-board"><div class="phonics-letter">${escapeHtml(question.letter)} <span>${escapeHtml(question.letter.toLowerCase())}</span></div><div class="phonics-sample"><span>${escapeHtml(sample)}</span><strong>${escapeHtml(word)}</strong></div></div>`;
    $('hearLetterSoundBtn').classList.remove('hidden');
    $('hearExampleWordBtn').classList.remove('hidden');
    const soundLabel = langValue(question.phonemeLabel);
    $('hearLetterSoundBtn').textContent = language === 'en' ? `🔤 Hear /${soundLabel}/` : `🔤 Pakinggan ang /${soundLabel}/`;
    $('hearExampleWordBtn').textContent = language === 'en' ? '🗣️ Hear the word' : '🗣️ Pakinggan ang salita';
  } else {
    $('soundHint').classList.add('hidden');
    $('visualPrompt').textContent = question.visual;
    $('hearLetterSoundBtn').classList.add('hidden');
    $('hearExampleWordBtn').classList.add('hidden');
  }
  const questionOptions = question.optionsByLanguage?.[language] || question.options || [];
  $('answerGrid').innerHTML = questionOptions.map(([symbol,label]) => `<button class="answer-option" type="button" data-answer="${escapeHtml(symbol)}"><span class="answer-symbol">${escapeHtml(symbol)}</span><span>${escapeHtml(langValue(label))}</span></button>`).join('');
  $('answerGrid').querySelectorAll('[data-answer]').forEach(btn => btn.addEventListener('click', () => checkAnswer(btn.dataset.answer)));
  $('typedAnswer').value = '';
  $('typedAnswer').disabled = false;
  $('typeAnswerForm').querySelector('button').disabled = false;
  $('feedback').textContent = t('pickOrType');
  $('feedback').className = 'feedback';
  $('nextPuzzleBtn').classList.add('hidden');
  $('nextPuzzleBtn').textContent = currentQuestion === currentActivity.questions.length - 1 ? (language === 'en' ? 'Finish →' : 'Tapusin →') : t('nextPuzzle');
}

function normalize(value) {
  return String(value).trim().toLocaleLowerCase().replace(/[.!?,]/g, '').replace(/\s+/g, ' ');
}

function checkAnswer(value) {
  if (!currentActivity || answered) return;
  const question = currentActivity.questions[currentQuestion];
  const normalized = normalize(value);
  const answerSymbol = question.answerByLanguage?.[language] || question.answer;
  const valid = [answerSymbol, ...(question.accepted || [])].some(answer => normalize(answer) === normalized);
  if (!valid) {
    $('feedback').textContent = t('tryAgain');
    $('feedback').className = 'feedback gentle-feedback';
    return;
  }
  answered = true;
  currentCorrect += 1;
  $('feedback').textContent = t('correct');
  $('feedback').className = 'feedback correct-feedback';
  $('answerGrid').querySelectorAll('button').forEach(btn => {
    btn.disabled = true;
    if (normalize(btn.dataset.answer) === normalize(answerSymbol)) btn.classList.add('correct-choice');
  });
  $('typedAnswer').disabled = true;
  $('typeAnswerForm').querySelector('button').disabled = true;
  $('nextPuzzleBtn').classList.remove('hidden');
  $('roundProgress').style.width = `${(currentQuestion + 1) / currentActivity.questions.length * 100}%`;
}

function advancePuzzle() {
  if (!answered) return;
  if (currentQuestion < currentActivity.questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    $('questionText').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const firstCompletion = !state.done.includes(currentActivity.id);
  if (firstCompletion) {
    state.done.push(currentActivity.id);
    state.stars += 3;
    saveProgress();
    $('feedback').textContent = t('puzzleComplete');
  } else {
    $('feedback').textContent = t('practicedAgain');
  }
  $('nextPuzzleBtn').classList.add('hidden');
  $('roundLabel').textContent = language === 'en' ? 'Finished!' : 'Natapos na!';
  $('activityGrid').classList.add('highlight-done');
  renderActivityCards();
  $('backToActivities').focus();
}

function speakText(text, selectedLanguage = language) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    $('feedback').textContent = t('readUnavailable');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(String(text));
  utterance.lang = selectedLanguage === 'fil' ? 'fil-PH' : 'en-PH';
  utterance.rate = 0.78;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}
function readPrompt() {
  const text = `${$('playTitle').textContent}. ${$('questionText').textContent}. ${$('visualPrompt').textContent}`;
  speakText(text);
}
function hearLetterSound() {
  if (!currentActivity) return;
  const question = currentActivity.questions[currentQuestion];
  if (!question?.letter) return;
  const sound = langValue(question.soundCue);
  const text = language === 'en'
    ? `The letter ${question.letter}. Its sound is ${sound}. ${question.letter} is for ${langValue(question.word)}.`
    : `Ang titik ${question.letter}. Ang tunog nito ay ${sound}. ${question.letter} para sa ${langValue(question.word)}.`;
  speakText(text);
}
function hearExampleWord() {
  if (!currentActivity) return;
  const question = currentActivity.questions[currentQuestion];
  if (!question?.letter) return;
  speakText(langValue(question.word));
}
function stopVoice() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }
function closePuzzle(message) {
  stopVoice();
  $('playArea').classList.add('hidden');
  $('activityPicker').classList.remove('hidden');
  $('activityPicker').scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (message) $('startBtn').setAttribute('aria-label', message);
}

// UI events
$('startBtn').addEventListener('click', () => { selectCategory('read'); startActivity('sounds'); });
document.querySelectorAll('[data-category]').forEach(btn => btn.addEventListener('click', () => selectCategory(btn.dataset.category)));
$('categoryBackBtn').addEventListener('click', showAllCategories);
document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => $(btn.dataset.scroll).scrollIntoView({behavior:'smooth'})));
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => { language = btn.dataset.lang; stopVoice(); applyLanguage(); }));
$('backToActivities').addEventListener('click', () => closePuzzle());
$('quitPuzzleBtn').addEventListener('click', () => { $('feedback').textContent = t('breakMessage'); closePuzzle(); });
$('nextPuzzleBtn').addEventListener('click', advancePuzzle);
$('readPromptBtn').addEventListener('click', readPrompt);
$('hearLetterSoundBtn').addEventListener('click', hearLetterSound);
$('hearExampleWordBtn').addEventListener('click', hearExampleWord);
$('stopVoiceBtn').addEventListener('click', stopVoice);
$('typeAnswerForm').addEventListener('submit', event => { event.preventDefault(); checkAnswer($('typedAnswer').value); });
$('resetProgress').addEventListener('click', () => {
  const promptText = language === 'en' ? 'Reset all stars and completed puzzles on this device?' : 'I-reset ang lahat ng bituin at natapos na palaisipan sa device na ito?';
  if (window.confirm(promptText)) { state = {stars:0,done:[]}; saveProgress(); renderActivityCards(); }
});

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  $('installBtn').classList.remove('hidden');
});
$('installBtn').addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $('installBtn').classList.add('hidden');
});
window.addEventListener('pagehide', stopVoice);

applyLanguage();
