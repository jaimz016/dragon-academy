'use strict';

const translations = {
  en: {
    welcome: 'HELLO, EXPLORER!', heroTitle: 'Ready for a<br><em>dragon adventure?</em>', heroText: 'Kian and Tavi are ready to learn and play with you!', startBtn: '▶ Let’s start!', browseBtn: 'Choose a game', heroNote: 'Tap a choice. Take your time. You can ask for help.', dragonStars: 'Dragon stars', questsDone: 'Games completed', riderLevel: 'Rider level', yourPace: 'Your pace', noRush: 'No rush. Take breaks.', navActivities: '🧩 Activities', navVideos: '▶ Learning videos', navGrownups: '👨‍👩‍👦 Grown-ups', chooseQuest: 'PICK ONE ADVENTURE', activitiesTitle: 'What shall we do today?', activitiesSub: 'Choose one big button to begin.', smallSteps: 'Every try is a win!', readIt: 'Hear the question', stopVoice: 'Stop sound', typeAnswer: 'Type your answer', checkAnswer: 'Check', pickOrType: 'You can take your time.', nextPuzzle: 'Next game →', pauseBtn: '🌿 Take a break', backActivities: 'Back to games', watchLearn: 'WATCH & LEARN', videoTitle: 'A little video time', videoSub: 'Short, selected learning videos for when Wi-Fi is available.', alphablocksDesc: 'Letters and sounds that join together to make words.', numberblocksDesc: 'See numbers, counting and simple maths in action.', depedDesc: 'A Filipino Kinder lesson about names and identity.', watchSelected: '▶ Watch here', openCollection: 'Open DepEd TV collection ↗', offlineTitle: 'What works offline?', offlineText: 'After the website loads once, activities and saved progress can work offline on that device. Videos still need Wi-Fi unless the video service provides an official offline option.', breakTag: 'BREAK TIME', breakTitle: 'Dragon movie break', breakText: 'Take a short rest and watch an official trailer with a grown-up.', officialTrailer: '▶ Watch trailer here', copyrightNote: 'This website does not store movie clips. A grown-up should choose authorized video.', grownupCorner: 'GROWN-UP CORNER', grownupsTitle: 'A few helpful notes', grownupsSub: 'Use this as a practice companion, not a test.', gentleTitle: 'Keep it encouraging', gentleText: 'Try one short activity at a time. Praise effort, allow extra thinking time, and stop when he needs a break.', communicationTitle: 'Many ways to answer', communicationText: 'He can tap, type, point, or tell you his answer. The website does not use a microphone or require speech.', schoolTitle: 'Connect with his SPED teacher', schoolText: 'Ask which letters, sounds, words, number skills, and communication goals he is practising so home activities can support the same goals.', privacyTitle: 'Private and simple', privacyText: 'No account, chat, microphone, or child profile is needed. Progress stays in this browser on this device.', riderProgress: 'RIDER PROGRESS', rewardIntro: 'Complete puzzles to earn dragon stars.', resetButton: 'Reset progress (grown-up)', deviceNote: 'Note: Each device has its own saved progress. GitHub Pages hosts the website, but it does not automatically sync stars between a phone and computer.', footerText: 'Made for curious minds and brave little steps.', correct: 'That is right! Great work! ⭐', tryAgain: 'Good try. Let’s look again. You can try another answer.', puzzleComplete: 'Puzzle set complete! You earned 3 stars! ⭐', practicedAgain: 'You finished this puzzle set again. Great practice!', alreadyDone: 'Already completed', puzzleCount: 'Game {n} of {total}', readUnavailable: 'Audio is not available in this browser. You can still read or ask a grown-up to read it.', breakMessage: 'That’s okay. We can continue whenever you are ready.', typePlaceholder: 'Type here…', startHere: 'Start here', wordPlay: 'Word play', numberPlay: 'Number play', thinkingPuzzles: 'Thinking puzzles', stories: 'Stories', completed: 'Completed', playNow: 'Play this game', levelTag: 'Practice activity', progressTitle: 'Progress saved on this device', videoSupervision: 'A grown-up should choose the video and stay nearby. Videos play inside this website.', languagePlay: 'Word meaning', challengePlay: 'Number challenge', communicationPlay: 'Communication choices', companionLine: 'Your adventure buddies!', pathReadTitle: 'Read & Sounds', pathReadText: 'Letters, sounds and words', pathPuzzleTitle: 'Puzzles', pathPuzzleText: 'Look, think and choose', pathNumberTitle: 'Numbers', pathNumberText: 'Count and solve', pathTalkTitle: 'Communication', pathTalkText: 'Choose what you need', allPaths: 'All adventures', pickGame: 'Choose a game to play.', chooseAnswer: 'Tap the answer that you think is right.', typeInstead: 'Want to type your answer?', videoPanelTitle: 'Watch & learn', videoPanelText: 'Videos to watch with a grown-up', grownupPanelTitle: 'Grown-up corner', grownupPanelText: 'Progress and helpful notes'
  },
  fil: {
    welcome: 'HELLO, EXPLORER!', heroTitle: 'Handa ka na ba sa<br><em>dragon adventure?</em>', heroText: 'Handa nang matuto at maglaro sina Kian at Tavi kasama ka!', startBtn: '▶ Simulan na!', browseBtn: 'Pumili ng laro', heroNote: 'Pumili at pindutin. Dahan-dahan lang. Puwedeng humingi ng tulong.', dragonStars: 'Mga bituin ng dragon', questsDone: 'Natapos na laro', riderLevel: 'Antas ng rider', yourPace: 'Sarili mong bilis', noRush: 'Walang kailangang madaliin.', navActivities: '🧩 Mga gawain', navVideos: '▶ Mga araling video', navGrownups: '👨‍👩‍👦 Para sa nakatatanda', chooseQuest: 'PUMILI NG ADVENTURE', activitiesTitle: 'Ano ang gusto mong gawin?', activitiesSub: 'Pumili ng isang malaking button para magsimula.', smallSteps: 'Bawat pagsubok ay panalo!', readIt: 'Pakinggan ang tanong', stopVoice: 'Itigil ang tunog', typeAnswer: 'I-type ang sagot', checkAnswer: 'Suriin', pickOrType: 'Dahan-dahan lang. May oras ka.', nextPuzzle: 'Susunod na laro →', pauseBtn: '🌿 Magpahinga muna', backActivities: 'Bumalik sa mga laro', watchLearn: 'MANOOD AT MATUTO', videoTitle: 'Kaunting oras para sa video', videoSub: 'Maiikling piling araling video kapag may Wi-Fi.', alphablocksDesc: 'Mga titik at tunog na pinagsasama upang makabuo ng salita.', numberblocksDesc: 'Kilalanin ang mga numero, pagbibilang at simpleng math.', depedDesc: 'Isang aralin sa Kinder tungkol sa sariling pangalan at pagkakakilanlan.', watchSelected: '▶ Panoorin dito', openCollection: 'Buksan ang koleksiyon ng DepEd TV ↗', offlineTitle: 'Ano ang puwedeng gawin offline?', offlineText: 'Kapag nabuksan na nang isang beses ang website, puwedeng gumana offline ang mga gawain at naka-save na progreso sa device na iyon. Kailangan pa rin ng Wi-Fi para sa mga video maliban kung may opisyal na offline option ang serbisyo.', breakTag: 'ORAS NG PAHINGA', breakTitle: 'Pahinga kasama ang dragon', breakText: 'Magpahinga muna at manood ng opisyal na trailer kasama ang nakatatanda.', officialTrailer: '▶ Panoorin ang trailer dito', copyrightNote: 'Walang movie clip na naka-save sa website. Magpatulong pumili ng awtorisadong video.', grownupCorner: 'PARA SA NAKATATANDA', grownupsTitle: 'Ilang paalala', grownupsSub: 'Gawing katuwang sa pagsasanay, hindi pagsusulit.', gentleTitle: 'Maging mahinahon at positibo', gentleText: 'Isang maikling gawain muna. Purihin ang pagsisikap, bigyan siya ng sapat na oras mag-isip, at magpahinga kapag kailangan.', communicationTitle: 'Maraming paraan ng pagsagot', communicationText: 'Puwedeng pumindot, mag-type, tumuro, o sabihin sa iyo ang sagot. Hindi gumagamit ng mikropono ang website at hindi kailangang magsalita.', schoolTitle: 'Makipag-ugnayan sa SPED teacher', schoolText: 'Alamin kung anong mga titik, tunog, salita, kasanayan sa numero, at layunin sa komunikasyon ang pinag-aaralan niya upang masuportahan din ito sa bahay.', privacyTitle: 'Pribado at simple', privacyText: 'Hindi kailangan ng account, chat, mikropono, o profile ng bata. Nananatili ang progreso sa browser at device na ito.', riderProgress: 'PROGRESO NG RIDER', rewardIntro: 'Kumpletuhin ang mga palaisipan upang makakuha ng mga bituin.', resetButton: 'I-reset ang progreso (nakatatanda)', deviceNote: 'Paalala: May sariling naka-save na progreso ang bawat device. Naka-host sa GitHub Pages ang website, pero hindi kusang nagsi-sync ang mga bituin sa phone at computer.', footerText: 'Para sa mausisang isip at matatapang na maliliit na hakbang.', correct: 'Tama! Mahusay! ⭐', tryAgain: 'Ayos lang. Tingnan ulit natin. Subukan ang ibang sagot.', puzzleComplete: 'Tapos na ang mga palaisipan! May 3 bituin ka! ⭐', practicedAgain: 'Natapos mo ulit ang palaisipan. Mahusay na pagsasanay!', alreadyDone: 'Tapos na', puzzleCount: 'Laro {n} sa {total}', readUnavailable: 'Hindi gumagana ang audio sa browser na ito. Puwede mo pa ring basahin o magpatulong sa nakatatanda.', breakMessage: 'Ayos lang. Maaari tayong magpatuloy kapag handa ka na.', typePlaceholder: 'I-type dito…', startHere: 'Dito magsimula', wordPlay: 'Laro sa salita', numberPlay: 'Laro sa numero', thinkingPuzzles: 'Mga palaisipan', stories: 'Mga kuwento', completed: 'Natapos na', playNow: 'Laruin ito', levelTag: 'Gawain sa pagsasanay', progressTitle: 'Naka-save ang progreso sa device na ito', videoSupervision: 'Magpatulong sa nakatatanda sa pagpili ng video at manatili siyang malapit. Dito mismo sa website magpe-play ang video.', languagePlay: 'Kahulugan ng salita', challengePlay: 'Hamon sa numero', communicationPlay: 'Mga pagpipilian sa komunikasyon', companionLine: 'Mga kasama mo sa adventure!', pathReadTitle: 'Basa at Tunog', pathReadText: 'Mga titik, tunog at salita', pathPuzzleTitle: 'Mga Palaisipan', pathPuzzleText: 'Tumingin, mag-isip at pumili', pathNumberTitle: 'Mga Numero', pathNumberText: 'Magbilang at sumagot', pathTalkTitle: 'Komunikasyon', pathTalkText: 'Piliin ang kailangan mo', allPaths: 'Lahat ng adventure', pickGame: 'Pumili ng larong lalaruin.', chooseAnswer: 'Pindutin ang sagot na sa tingin mo ay tama.', typeInstead: 'Gusto mo bang i-type ang sagot?', videoPanelTitle: 'Manood at matuto', videoPanelText: 'Mga video na puwedeng panoorin kasama ang nakatatanda', grownupPanelTitle: 'Para sa nakatatanda', grownupPanelText: 'Progreso at mahahalagang paalala'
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
    { prompt:{en:'You did not understand. What can you choose?',fil:'Hindi mo naintindihan. Ano ang maaari mong piliin?'}, visual:'👂　❓', options:[['🔁',{en:'Please say it again.',fil:'Pakiulit po.'}],['🍪',{en:'I want a cookie.',fil:'Gusto ko ng biskwit.'}],['⚽',{en:'Let us play.',fil:'Maglaro tayo.'}]], answer:'🔁', accepted:['repeat','say it again','please say it again','pakiulit','pakiulit po','🔁'] },
    { prompt:{en:'You are thirsty. What can you choose?',fil:'Nauuhaw ka. Ano ang maaari mong piliin?'}, visual:'🥤　💧', options:[['💧',{en:'I want water.',fil:'Gusto ko ng tubig.'}],['🧸',{en:'I want a toy.',fil:'Gusto ko ng laruan.'}],['📘',{en:'I want a book.',fil:'Gusto ko ng aklat.'}]], answer:'💧', accepted:['water','i want water','tubig','gusto ko ng tubig','💧'] },
    { prompt:{en:'How are you feeling today?',fil:'Ano ang nararamdaman mo ngayon?'}, visual:'🙂　😟　😴', anyAnswer:true, feedbackByLanguage:{en:'Thanks for sharing how you feel!',fil:'Salamat sa pagbabahagi ng iyong nararamdaman!'}, options:[['🙂',{en:'Happy',fil:'Masaya'}],['😟',{en:'Worried',fil:'Nag-aalala'}],['😴',{en:'Tired',fil:'Pagod'}]], answer:'🙂', accepted:[] },
    { prompt:{en:'You want to use the toilet. What can you choose?',fil:'Gusto mong gumamit ng banyo. Ano ang maaari mong sabihin?'}, visual:'🚻　🙋', options:[['🚻',{en:'Toilet, please.',fil:'Maaari po bang gumamit ng banyo?'}],['⚽',{en:'Let us play.',fil:'Maglaro tayo.'}],['🍎',{en:'I want an apple.',fil:'Gusto ko ng mansanas.'}]], answer:'🚻', accepted:['toilet please','toilet','banyo','🚻'] },
    { prompt:{en:'Someone gives you something. What can you say?',fil:'May nagbigay sa iyo ng isang bagay. Ano ang maaari mong sabihin?'}, visual:'🎁　💛', options:[['🙏',{en:'Thank you!',fil:'Salamat po!'}],['🙅',{en:'No!',fil:'Ayoko!'}],['😴',{en:'I am sleepy.',fil:'Inaantok ako.'}]], answer:'🙏', accepted:['thank you','salamat','salamat po','🙏'] }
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

  ,{ id: 'vowels', icon: '🅰️', category: 'wordPlay', title: {en:'Vowel sound garden',fil:'Hardin ng mga patinig'}, description: {en:'Find the vowel at the beginning of a familiar word.',fil:'Hanapin ang patinig sa simula ng pamilyar na salita.'}, questions: [
    { letter:'A', phonemeLabel:{en:'a',fil:'a'}, soundCue:{en:'ah',fil:'ah'}, word:{en:'apple',fil:'araw'}, sampleEmoji:{en:'🍎',fil:'☀️'}, prompt:{en:'Which picture begins with the A sound?',fil:'Aling larawan ang nagsisimula sa tunog na A?'}, answer:'🍎', answerByLanguage:{en:'🍎',fil:'☀️'}, accepted:['apple','araw','🍎','☀️'], optionsByLanguage:{en:[['🍎','Apple'],['🐟','Fish'],['🥭','Mango']],fil:[['☀️','Araw'],['🐟','Isda'],['🥭','Mangga']]} },
    { letter:'E', phonemeLabel:{en:'e',fil:'e'}, soundCue:{en:'eh',fil:'eh'}, word:{en:'egg',fil:'elepante'}, sampleEmoji:{en:'🥚',fil:'🐘'}, prompt:{en:'Which picture begins with the E sound?',fil:'Aling larawan ang nagsisimula sa tunog na E?'}, answer:'🥚', answerByLanguage:{en:'🥚',fil:'🐘'}, accepted:['egg','elepante','🥚','🐘'], optionsByLanguage:{en:[['🥚','Egg'],['☀️','Sun'],['🐶','Dog']],fil:[['🐘','Elepante'],['☀️','Araw'],['🐶','Aso']]} },
    { letter:'I', phonemeLabel:{en:'i',fil:'i'}, soundCue:{en:'ih',fil:'ih'}, word:{en:'insect',fil:'isda'}, sampleEmoji:{en:'🐞',fil:'🐟'}, prompt:{en:'Which picture begins with the I sound?',fil:'Aling larawan ang nagsisimula sa tunog na I?'}, answer:'🐞', answerByLanguage:{en:'🐞',fil:'🐟'}, accepted:['insect','isda','🐞','🐟'], optionsByLanguage:{en:[['🐞','Insect'],['🍌','Banana'],['🐱','Cat']],fil:[['🐟','Isda'],['🐘','Elepante'],['☀️','Araw']]} }
  ]},
  { id: 'cvc', icon: '🧱', category: 'wordPlay', title: {en:'Sound-it-out builder',fil:'Buuin sa tunog'}, description: {en:'Put three sounds together to read a short word.',fil:'Pagsamahin ang mga tunog upang mabasa ang maikling salita.'}, questions: [
    { prompt:{en:'Blend the sounds: C – A – T',fil:'Pagsamahin ang mga tunog sa English: C – A – T'}, visual:'C  +  A  +  T  =  ?', options:[['🐱','CAT'],['🐶','DOG'],['☀️','SUN']], answer:'🐱', accepted:['cat','🐱'] },
    { prompt:{en:'Blend the sounds: S – U – N',fil:'Pagsamahin ang mga tunog sa English: S – U – N'}, visual:'S  +  U  +  N  =  ?', options:[['🌙','MOON'],['☀️','SUN'],['⭐','STAR']], answer:'☀️', accepted:['sun','☀️'] },
    { prompt:{en:'Blend the sounds: P – E – N',fil:'Pagsamahin ang mga tunog sa English: P – E – N'}, visual:'P  +  E  +  N  =  ?', options:[['✏️','PEN'],['📘','BOOK'],['🪑','CHAIR']], answer:'✏️', accepted:['pen','✏️'] }
  ]},
  { id: 'ending', icon: '🔚', category: 'wordPlay', title: {en:'Last sound finder',fil:'Hanap-huling-tunog'}, description: {en:'Listen for the sound at the end of a word.',fil:'Pakinggan ang tunog sa hulihan ng salita.'}, questions: [
    { prompt:{en:'What letter sound do you hear at the end of CAT?',fil:'Anong tunog ang maririnig sa hulihan ng CAT?'}, visual:'🐱  C A _', options:[['T','T'],['M','M'],['S','S']], answer:'T', accepted:['t'] },
    { prompt:{en:'What letter sound do you hear at the end of SUN?',fil:'Anong tunog ang maririnig sa hulihan ng SUN?'}, visual:'☀️  S U _', options:[['N','N'],['B','B'],['A','A']], answer:'N', accepted:['n'] },
    { prompt:{en:'What letter sound do you hear at the end of BUS?',fil:'Anong tunog ang maririnig sa hulihan ng BUS?'}, visual:'🚌  B U _', options:[['S','S'],['T','T'],['P','P']], answer:'S', accepted:['s'] }
  ]},
  { id: 'rhyming', icon: '🎵', category: 'wordPlay', title: {en:'Rhyme time',fil:'Magkatunog na salita'}, description: {en:'Find words that have the same ending sound.',fil:'Hanapin ang mga salitang magkapareho ang tunog sa hulihan.'}, questions: [
    { prompt:{en:'Which word rhymes with CAT?',fil:'Aling salita ang ka-rima ng CAT?'}, visual:'🐱  CAT', options:[['HAT','HAT'],['SUN','SUN'],['DOG','DOG']], answer:'HAT', accepted:['hat'] },
    { prompt:{en:'Which word rhymes with BATA?',fil:'Aling salita ang ka-rima ng BATA?'}, visual:'🧒  BATA', options:[['MATA','MATA'],['PUSA','PUSA'],['LAPIS','LAPIS']], answer:'MATA', accepted:['mata'] },
    { prompt:{en:'Which word rhymes with CAKE?',fil:'Aling salita ang ka-rima ng CAKE?'}, visual:'🎂  CAKE', options:[['LAKE','LAKE'],['BALL','BALL'],['FISH','FISH']], answer:'LAKE', accepted:['lake'] }
  ]},
  { id: 'sightwords', icon: '👀', category: 'wordPlay', title: {en:'Word spotter',fil:'Tagahanap ng salita'}, description: {en:'Find a familiar word by looking carefully.',fil:'Hanapin ang pamilyar na salita sa pamamagitan ng maingat na pagtingin.'}, questions: [
    { prompt:{en:'Find the word THE.',fil:'Hanapin ang salitang ANG.'}, visual:'👀  FIND IT!', optionsByLanguage:{en:[['THE','THE'],['AND','AND'],['YOU','YOU']],fil:[['ANG','ANG'],['AKO','AKO'],['MAY','MAY']]}, answerByLanguage:{en:'THE',fil:'ANG'}, answer:'THE', accepted:['the','ang'] },
    { prompt:{en:'Find the word AND.',fil:'Hanapin ang salitang AKO.'}, visual:'👀  FIND IT!', optionsByLanguage:{en:[['MY','MY'],['AND','AND'],['IS','IS']],fil:[['MAY','MAY'],['AKO','AKO'],['ITO','ITO']]}, answerByLanguage:{en:'AND',fil:'AKO'}, answer:'AND', accepted:['and','ako'] },
    { prompt:{en:'Find the word YOU.',fil:'Hanapin ang salitang ITO.'}, visual:'👀  FIND IT!', optionsByLanguage:{en:[['YOU','YOU'],['CAN','CAN'],['GO','GO']],fil:[['ITO','ITO'],['AKO','AKO'],['ANG','ANG']]}, answerByLanguage:{en:'YOU',fil:'ITO'}, answer:'YOU', accepted:['you','ito'] }
  ]},
  { id: 'shapes', icon: '🔺', category: 'thinkingPuzzles', title: {en:'Shape island',fil:'Isla ng mga hugis'}, description: {en:'Recognize circles, squares and triangles.',fil:'Kilalanin ang bilog, parisukat at tatsulok.'}, questions: [
    { prompt:{en:'Find the circle.',fil:'Hanapin ang bilog.'}, visual:'⚪  ◻️  🔺', options:[['⚪',{en:'Circle',fil:'Bilog'}],['◻️',{en:'Square',fil:'Parisukat'}],['🔺',{en:'Triangle',fil:'Tatsulok'}]], answer:'⚪', accepted:['circle','bilog','⚪'] },
    { prompt:{en:'Find the triangle.',fil:'Hanapin ang tatsulok.'}, visual:'⚪  ◻️  🔺', options:[['◻️',{en:'Square',fil:'Parisukat'}],['🔺',{en:'Triangle',fil:'Tatsulok'}],['⚪',{en:'Circle',fil:'Bilog'}]], answer:'🔺', accepted:['triangle','tatsulok','🔺'] },
    { prompt:{en:'Which shape has four equal sides?',fil:'Aling hugis ang may apat na magkakapantay na gilid?'}, visual:'◻️  🔺  ⚪', options:[['◻️',{en:'Square',fil:'Parisukat'}],['⚪',{en:'Circle',fil:'Bilog'}],['🔺',{en:'Triangle',fil:'Tatsulok'}]], answer:'◻️', accepted:['square','parisukat','◻️'] }
  ]},
  { id: 'oddoneout', icon: '🕵️', category: 'thinkingPuzzles', title: {en:'Odd one out',fil:'Alin ang naiiba?'}, description: {en:'Find the picture that does not belong.',fil:'Hanapin ang larawang hindi kabilang.'}, questions: [
    { prompt:{en:'Two are animals. Which one is not an animal?',fil:'Dalawa ay hayop. Alin ang hindi hayop?'}, visual:'🐶  🐱  🍎', options:[['🐶',{en:'Dog',fil:'Aso'}],['🐱',{en:'Cat',fil:'Pusa'}],['🍎',{en:'Apple',fil:'Mansanas'}]], answer:'🍎', accepted:['apple','mansanas','🍎'] },
    { prompt:{en:'Two are things for school. Which one is food?',fil:'Dalawa ay gamit sa paaralan. Alin ang pagkain?'}, visual:'✏️  📘  🍌', options:[['✏️',{en:'Pencil',fil:'Lapis'}],['📘',{en:'Book',fil:'Aklat'}],['🍌',{en:'Banana',fil:'Saging'}]], answer:'🍌', accepted:['banana','saging','🍌'] },
    { prompt:{en:'Two are fruits. Which one is an animal?',fil:'Dalawa ay prutas. Alin ang hayop?'}, visual:'🍊  🍇  🐟', options:[['🍊',{en:'Orange',fil:'Dalandan'}],['🍇',{en:'Grapes',fil:'Ubas'}],['🐟',{en:'Fish',fil:'Isda'}]], answer:'🐟', accepted:['fish','isda','🐟'] }
  ]},
  { id: 'sequence', icon: '🪜', category: 'thinkingPuzzles', title: {en:'What happens next?',fil:'Ano ang susunod na mangyayari?'}, description: {en:'Put familiar events in a sensible order.',fil:'Ayusin ang mga pangyayari sa tamang pagkakasunod-sunod.'}, questions: [
    { prompt:{en:'First you wake up. What do you do next?',fil:'Una, gumising ka. Ano ang susunod mong gagawin?'}, visual:'🛏️  ➜  ?', options:[['🪥',{en:'Brush teeth',fil:'Magsipilyo'}],['🌙',{en:'Go to sleep',fil:'Matulog'}],['🎂',{en:'Eat cake',fil:'Kumain ng keyk'}]], answer:'🪥', accepted:['brush teeth','magsipilyo','🪥'] },
    { prompt:{en:'You plant a seed. What comes next after watering it?',fil:'Nagtanim ka ng buto. Ano ang maaaring sumunod matapos diligan ito?'}, visual:'🌱  💧  ➜  ?', options:[['🌿',{en:'A small plant grows',fil:'Tutubo ang halaman'}],['🚗',{en:'A car appears',fil:'May lilitaw na kotse'}],['🍦',{en:'Ice cream appears',fil:'May lilitaw na sorbetes'}]], answer:'🌿', accepted:['plant','a small plant grows','tutubo ang halaman','🌿'] },
    { prompt:{en:'You put on your shoes. What can you do next?',fil:'Isinuot mo ang sapatos. Ano ang maaari mong gawin pagkatapos?'}, visual:'👟  ➜  ?', options:[['🚶',{en:'Walk outside',fil:'Maglakad sa labas'}],['🛁',{en:'Take a bath first',fil:'Maligo muna'}],['🛏️',{en:'Go to bed',fil:'Humiga sa kama'}]], answer:'🚶', accepted:['walk','walk outside','maglakad','🚶'] }
  ]},
  { id: 'numberorder', icon: '🔢', category: 'numberPlay', title: {en:'Number neighbour',fil:'Kapitbahay na numero'}, description: {en:'Find the number that comes before or after.',fil:'Hanapin ang numerong nauuna o sumusunod.'}, questions: [
    { prompt:{en:'What number comes after 4?',fil:'Anong numero ang kasunod ng 4?'}, visual:'3  –  4  –  ?', options:[['5','5'],['6','6'],['3','3']], answer:'5', accepted:['5','five','lima'] },
    { prompt:{en:'What number comes before 8?',fil:'Anong numero ang nauuna sa 8?'}, visual:'?  –  8  –  9', options:[['6','6'],['7','7'],['9','9']], answer:'7', accepted:['7','seven','pito'] },
    { prompt:{en:'Count on: 9, 10, ...?',fil:'Magpatuloy sa pagbibilang: 9, 10, ...?'}, visual:'9  –  10  –  ?', options:[['11','11'],['12','12'],['8','8']], answer:'11', accepted:['11','eleven','labing-isa'] }
  ]},
  { id: 'moreless', icon: '⚖️', category: 'numberPlay', title: {en:'More or less?',fil:'Mas marami o mas kaunti?'}, description: {en:'Compare groups and find which has more or fewer.',fil:'Ihambing ang mga pangkat at hanapin ang mas marami o mas kaunti.'}, questions: [
    { prompt:{en:'Which group has MORE eggs?',fil:'Aling pangkat ang MAS MARAMING itlog?'}, visual:'🥚🥚     🥚🥚🥚🥚', optionsByLanguage:{en:[['2','2 eggs'],['4','4 eggs'],['same','Same']],fil:[['2','2 itlog'],['4','4 itlog'],['same','Magkapareho']]}, answer:'4', accepted:['4','four','apat'] },
    { prompt:{en:'Which group has FEWER stars?',fil:'Aling pangkat ang MAS KAUNTING bituin?'}, visual:'⭐⭐⭐     ⭐', optionsByLanguage:{en:[['3','3 stars'],['1','1 star'],['same','Same']],fil:[['3','3 bituin'],['1','1 bituin'],['same','Magkapareho']]}, answer:'1', accepted:['1','one','isa'] },
    { prompt:{en:'Are these groups equal?',fil:'Magkapareho ba ang dami ng dalawang pangkat?'}, visual:'🍎🍎🍎     🍎🍎🍎', optionsByLanguage:{en:[['yes','Yes'],['no','No']],fil:[['yes','Oo'],['no','Hindi']]}, answer:'yes', accepted:['yes','oo'] }
  ]},
  { id: 'subtraction', icon: '➖', category: 'numberPlay', title: {en:'Take-away trail',fil:'Bawas adventure'}, description: {en:'Take some away and find how many remain.',fil:'Magbawas at alamin kung ilan ang natitira.'}, questions: [
    { prompt:{en:'Tavi has 5 eggs. He gives away 1. How many are left?',fil:'May 5 itlog si Tavi. Ibinigay niya ang 1. Ilan ang natira?'}, visual:'🥚🥚🥚🥚🥚  −  🥚  =  ?', options:[['3','3'],['4','4'],['5','5']], answer:'4', accepted:['4','four','apat'] },
    { prompt:{en:'There are 7 apples. 2 are eaten. How many remain?',fil:'May 7 mansanas. Kinain ang 2. Ilan ang natira?'}, visual:'🍎🍎🍎🍎🍎🍎🍎  −  🍎🍎  =  ?', options:[['4','4'],['5','5'],['6','6']], answer:'5', accepted:['5','five','lima'] },
    { prompt:{en:'There are 6 birds. 3 fly away. How many stay?',fil:'May 6 ibon. Lumipad palayo ang 3. Ilan ang naiwan?'}, visual:'🐦🐦🐦🐦🐦🐦  −  🐦🐦🐦  =  ?', options:[['2','2'],['3','3'],['4','4']], answer:'3', accepted:['3','three','tatlo'] }
  ]},
  { id: 'placevalue', icon: '🔟', category: 'numberPlay', title: {en:'Tens and ones',fil:'Sampuan at isahan'}, description: {en:'Build two-digit numbers with tens and ones.',fil:'Bumuo ng dalawang-digit na numero gamit ang sampuan at isahan.'}, questions: [
    { prompt:{en:'2 tens and 3 ones make which number?',fil:'Anong numero ang mabubuo sa 2 sampuan at 3 isahan?'}, visual:'10 + 10 + 1 + 1 + 1 = ?', options:[['13','13'],['23','23'],['32','32']], answer:'23', accepted:['23','twenty three','dalawampu tatlo'] },
    { prompt:{en:'1 ten and 5 ones make which number?',fil:'Anong numero ang mabubuo sa 1 sampuan at 5 isahan?'}, visual:'10 + 1 + 1 + 1 + 1 + 1 = ?', options:[['51','51'],['10','10'],['15','15']], answer:'15', accepted:['15','fifteen','labinlima'] },
    { prompt:{en:'3 tens and 0 ones make which number?',fil:'Anong numero ang mabubuo sa 3 sampuan at 0 isahan?'}, visual:'10 + 10 + 10 = ?', options:[['30','30'],['3','3'],['13','13']], answer:'30', accepted:['30','thirty','tatlumpu'] }
  ]},
  { id: 'multiplication', icon: '✖️', category: 'numberPlay', title: {en:'Equal groups',fil:'Magkakapantay na pangkat'}, description: {en:'Count equal groups to discover early multiplication.',fil:'Bilangin ang magkakapantay na pangkat.'}, questions: [
    { prompt:{en:'2 groups have 3 eggs each. How many eggs altogether?',fil:'May 2 pangkat na tig-3 itlog. Ilang itlog lahat?'}, visual:'🥚🥚🥚   🥚🥚🥚', options:[['5','5'],['6','6'],['7','7']], answer:'6', accepted:['6','six','anim'] },
    { prompt:{en:'3 groups have 2 stars each. How many stars altogether?',fil:'May 3 pangkat na tig-2 bituin. Ilang bituin lahat?'}, visual:'⭐⭐   ⭐⭐   ⭐⭐', options:[['5','5'],['6','6'],['8','8']], answer:'6', accepted:['6','six','anim'] },
    { prompt:{en:'4 groups have 2 apples each. How many apples altogether?',fil:'May 4 pangkat na tig-2 mansanas. Ilang mansanas lahat?'}, visual:'🍎🍎   🍎🍎   🍎🍎   🍎🍎', options:[['6','6'],['8','8'],['10','10']], answer:'8', accepted:['8','eight','walo'] }
  ]}

];

// Keep the first choice simple: show only the games inside the path a child selected.
const activityGroups = {
  read: ['sounds', 'letters', 'vowels', 'syllables', 'cvc', 'ending', 'rhyming', 'vocabulary', 'sightwords', 'sentences', 'story'],
  puzzles: ['picture', 'shapes', 'oddoneout', 'patterns', 'sequence'],
  numbers: ['counting', 'numberorder', 'moreless', 'math', 'subtraction', 'placevalue', 'numberpatterns', 'multiplication'],
  talk: ['communication']
};
const pathTitles = {
  en: {read:'Read & Sounds', puzzles:'Puzzles', numbers:'Numbers', talk:'Communication'},
  fil: {read:'Basa at Tunog', puzzles:'Mga Palaisipan', numbers:'Mga Numero', talk:'Komunikasyon'}
};

// The path rotates across reading, thinking and number skills. A skill advances
// after two independently completed sessions confirmed by a grown-up.
const learningLanes = {
  read: ['sounds', 'letters', 'vowels', 'syllables', 'cvc', 'ending', 'rhyming', 'vocabulary', 'sightwords', 'sentences', 'story'],
  puzzles: ['picture', 'shapes', 'oddoneout', 'patterns', 'sequence'],
  numbers: ['counting', 'numberorder', 'moreless', 'math', 'subtraction', 'placevalue', 'numberpatterns', 'multiplication']
};
const learningLaneOrder = ['read', 'puzzles', 'numbers'];
const defaultStartingSkills = { read: 'sounds', puzzles: 'picture', numbers: 'counting' };
const missionCopy = {
  en: {
    read: ['Word Woods', 'Listen to a sound and find its picture.', '🌱 Starter step', 'A little more practice', 'Ready for a new challenge'],
    puzzles: ['Riddle Ridge', 'Look carefully and choose what belongs.', '🌱 Starter step', 'A little more practice', 'Ready for a new challenge'],
    numbers: ['Number Bay', 'Count the things you can see.', '🌱 Starter step', 'A little more practice', 'Ready for a new challenge'],
    first: 'FIRST FLIGHT', step: 'NEXT STEP', mission: 'MISSION', starter: 'Your first little challenge', mastered: 'All first steps are complete! Choose an island to keep exploring.',
    independent: 'Great! Two independent tries unlock the next step.', supported: 'That is good practice. We will keep this step ready for another try.',
    bySelf: 'He completed it independently.', withHint: 'He completed it with a little help.', together: 'You worked through it together.', skipped: 'Practice saved. Support level was not recorded.',
    laneStart: 'Starting out', laneProgress: 'Independent tries: {n} of 2', laneReady: 'Next step unlocked', laneMastered: 'Trail explored',
    obsIndependent: '{n} / 2 independent sessions', obsReady: 'Next step unlocked', obsHelp: '{n} practice sessions with support',
    videoOffline: 'Video streaming needs Wi-Fi. The player stays inside this website.',
    teacherSaved: 'Learning settings saved on this device.'
  },
  fil: {
    read: ['Gubat ng mga Salita', 'Pakinggan ang tunog at hanapin ang larawan.', '🌱 Unang hamon', 'Kaunting dagdag na pagsasanay', 'Handa na sa bagong hamon'],
    puzzles: ['Gulod ng Palaisipan', 'Tumingin nang mabuti at piliin ang bagay.', '🌱 Unang hamon', 'Kaunting dagdag na pagsasanay', 'Handa na sa bagong hamon'],
    numbers: ['Look ng Numero', 'Bilangin ang mga bagay na nakikita mo.', '🌱 Unang hamon', 'Kaunting dagdag na pagsasanay', 'Handa na sa bagong hamon'],
    first: 'UNANG LIPAD', step: 'SUSUNOD NA HAKBANG', mission: 'MISYON', starter: 'Ang una mong munting hamon', mastered: 'Tapos na ang mga unang hakbang! Pumili ng isla para magpatuloy.',
    independent: 'Mahusay! Dalawang pagsubok nang mag-isa para mabuksan ang susunod na hakbang.', supported: 'Magandang pagsasanay ito. Uulitin pa natin ang hakbang na ito.',
    bySelf: 'Natapos niya nang mag-isa.', withHint: 'Natapos niya nang may kaunting tulong.', together: 'Sabay ninyong ginawa ang gawain.', skipped: 'Na-save ang pagsasanay. Hindi naitala ang uri ng tulong.',
    laneStart: 'Magsisimula pa lang', laneProgress: 'Sariling pagsubok: {n} sa 2', laneReady: 'Bukas na ang susunod na hakbang', laneMastered: 'Natuklasan na ang landas',
    obsIndependent: '{n} / 2 sesyon nang mag-isa', obsReady: 'Bukas na ang susunod na hakbang', obsHelp: '{n} sesyon na may tulong',
    videoOffline: 'Kailangan ng Wi-Fi para mag-stream ng video. Mananatili ang player sa website na ito.',
    teacherSaved: 'Na-save ang mga setting ng pag-aaral sa device na ito.'
  }
};

const adventureText = {
  en: {
    trailEyebrow: "TAVI'S PERSONAL LEARNING TRAIL", trailTitle: 'Your next dragon mission', trailIntro: 'A few little steps today. Bigger adventures as you grow!',
    mapEyebrow: 'YOUR ADVENTURE MAP', mapTitle: 'Choose an island', mapNote: 'Tap any island to explore',
    readTitle: 'Word Woods', readSub: 'Letters, sounds & words', puzzleTitle: 'Riddle Ridge', puzzleSub: 'Look, match & figure it out',
    numberTitle: 'Number Bay', numberSub: 'Count, add & discover', talkTitle: 'Friendship Camp', talkSub: 'Share what you need', reassurance: '💛 No timers. No losing. You can ask for help or take a break.',
    backTrail: '← Back to my trail', chooseGame: 'Choose a game to play.',
    finishTitle: 'You did it! Great effort!', supportQuestion: 'Grown-up: how did he complete this activity?',
    independent: 'By himself', independentSub: 'No adult help needed', hint: 'With a little help', hintSub: 'A hint or reminder', together: 'We did it together', togetherSub: 'Worked side by side', skipSupport: 'Skip for now',
    reviewTitle: 'Mission complete!', continuePath: 'Next mission ➜', backTrailButton: 'Back to my trail',
    teacherEyebrow: 'SPED TEACHER GUIDANCE', teacherTitle: 'Choose his starting point', teacherIntro: 'Ask his SPED teacher which skill to practise first. These settings only change the practice path; they do not diagnose or grade him.',
    readStart: 'Reading start', puzzleStart: 'Puzzle start', numberStart: 'Numbers start', notesLabel: 'Teacher notes / goals (optional)', notesPlaceholder: 'Example: practising /m/ and /s/ sounds, counting to 5, asking for help...', saveTeacher: 'Save learning settings',
    observationEyebrow: 'LEARNING OBSERVATIONS', observationTitle: 'Skills practised', observationText: 'These are practice notes from this device. Use them to discuss progress with his teacher.',
    videoNow: 'NOW PLAYING IN DRAGON ACADEMY', videoClose: '✕ Close', videoNote: '📶 This video streams inside this page and needs Wi-Fi. Some publishers block embedded playback. Close it when you are finished.',
    videoSupervision: 'A grown-up should choose the video and stay nearby. Videos play inside this website.',
    breakText: 'Take a short rest and watch an official trailer with a grown-up.'
  },
  fil: {
    trailEyebrow: 'PERSONAL NA LANDAS NG PAG-AARAL NI TAVI', trailTitle: 'Ang susunod mong misyon', trailIntro: 'Kaunting hakbang muna ngayon. Mas malalaking adventure habang natututo ka!',
    mapEyebrow: 'MAPA NG IYONG ADVENTURE', mapTitle: 'Pumili ng isla', mapNote: 'Pindutin ang isla para tuklasin',
    readTitle: 'Gubat ng mga Salita', readSub: 'Mga titik, tunog at salita', puzzleTitle: 'Gulod ng Palaisipan', puzzleSub: 'Tumingin, magpares at mag-isip',
    numberTitle: 'Look ng Numero', numberSub: 'Magbilang at tumuklas', talkTitle: 'Kampo ng Pagkakaibigan', talkSub: 'Ibahagi ang kailangan mo', reassurance: '💛 Walang timer. Walang talo. Puwedeng humingi ng tulong o magpahinga.',
    backTrail: '← Bumalik sa aking landas', chooseGame: 'Pumili ng larong lalaruin.',
    finishTitle: 'Nagawa mo! Mahusay ang pagsisikap mo!', supportQuestion: 'Para sa nakatatanda: paano niya natapos ang gawain?',
    independent: 'Nang mag-isa', independentSub: 'Walang tulong mula sa nakatatanda', hint: 'May kaunting tulong', hintSub: 'May pahiwatig o paalala', together: 'Sabay nating ginawa', togetherSub: 'Magkatulong na ginawa', skipSupport: 'Laktawan muna',
    reviewTitle: 'Tapos na ang misyon!', continuePath: 'Susunod na misyon ➜', backTrailButton: 'Bumalik sa aking landas',
    teacherEyebrow: 'GABAY NG SPED TEACHER', teacherTitle: 'Piliin kung saan magsisimula', teacherIntro: 'Tanungin ang SPED teacher kung anong kasanayan ang unang dapat sanayin. Binabago lamang nito ang practice path; hindi ito pagsusuri o paglalagay ng grado.',
    readStart: 'Simula sa pagbasa', puzzleStart: 'Simula sa palaisipan', numberStart: 'Simula sa numero', notesLabel: 'Paalala / layunin ng guro (opsyonal)', notesPlaceholder: 'Halimbawa: pagsasanay sa tunog /m/ at /s/, pagbilang hanggang 5, paghingi ng tulong...', saveTeacher: 'I-save ang learning settings',
    observationEyebrow: 'MGA NAOBSERBAHAN SA PAGKATUTO', observationTitle: 'Mga kasanayang nasanay', observationText: 'Mga tala ng pagsasanay sa device na ito. Gamitin ito sa pakikipag-usap sa kanyang guro.',
    videoNow: 'KASALUKUYANG PINAPANOOD SA DRAGON ACADEMY', videoClose: '✕ Isara', videoNote: '📶 Kailangan ng Wi-Fi para mapanood ang video rito. May ilang publisher na hindi pumapayag sa embedded playback. Isara kapag tapos na.',
    videoSupervision: 'Magpatulong sa nakatatanda sa pagpili ng video at manatili siyang malapit. Dito mismo sa website magpe-play ang video.',
    breakText: 'Magpahinga muna at manood ng opisyal na trailer kasama ang nakatatanda.'
  }
};

function applyAdventureLanguage() {
  const x = adventureText[language];
  const set = (id, value) => { const el = $(id); if (el) el.textContent = value; };
  const setText = (selector, value) => { const el = document.querySelector(selector); if (el) el.textContent = value; };
  setText('.trail-heading .eyebrow', x.trailEyebrow);
  set('pathsTitle', x.trailTitle); set('pathIntro', x.trailIntro);
  setText('.trail-map-heading .eyebrow', x.mapEyebrow); setText('.trail-map-heading h3', x.mapTitle); setText('.trail-map-note', x.mapNote);
  setText('.read-lane .lane-info strong', x.readTitle); setText('.read-lane .lane-info small', x.readSub);
  setText('.puzzle-lane .lane-info strong', x.puzzleTitle); setText('.puzzle-lane .lane-info small', x.puzzleSub);
  setText('.number-lane .lane-info strong', x.numberTitle); setText('.number-lane .lane-info small', x.numberSub);
  setText('.talk-lane .lane-info strong', x.talkTitle); setText('.talk-lane .lane-info small', x.talkSub);
  setText('.trail-reassurance', x.reassurance);
  setText('#categoryBackBtn span', x.backTrail); set('categorySubtitle', x.chooseGame);
  set('finishTitle', x.finishTitle); set('supportQuestion', x.supportQuestion);
  set('independentLabel', x.independent); set('independentSub', x.independentSub);
  set('hintLabel', x.hint); set('hintSub', x.hintSub); set('togetherLabel', x.together); set('togetherSub', x.togetherSub);
  set('skipSupportBtn', x.skipSupport); set('reviewSavedTitle', x.reviewTitle);
  set('continuePathBtn', x.continuePath); set('backTrailBtn', x.backTrailButton);
  setText('.teacher-settings > .eyebrow', x.teacherEyebrow); set('teacherSettingsTitle', x.teacherTitle); setText('.teacher-intro', x.teacherIntro);
  const labels = document.querySelectorAll('.teacher-select-grid label');
  if (labels[0]) labels[0].childNodes[0].textContent = x.readStart + ' ';
  if (labels[1]) labels[1].childNodes[0].textContent = x.puzzleStart + ' ';
  if (labels[2]) labels[2].childNodes[0].textContent = x.numberStart + ' ';
  setText('.teacher-notes-label', x.notesLabel); $('teacherNotes').placeholder = x.notesPlaceholder; set('saveTeacherSettings', x.saveTeacher);
  setText('.skill-observations > .eyebrow', x.observationEyebrow); setText('.skill-observations h3', x.observationTitle); setText('.skill-observations > p:not(.eyebrow)', x.observationText);
  setText('.video-player-heading .tag', x.videoNow); set('closeVideoBtn', x.videoClose); setText('.video-player-note', x.videoNote);
  const teacherOptions = language === 'fil' ? {
    teacherReadStart: ['Tunog ng mga titik', 'Unang titik', 'Mga patinig', 'Pantig', 'Pagdugtong ng tunog', 'Huling tunog', 'Mga salitang magkatugma', 'Kahulugan ng salita', 'Karaniwang salita', 'Maiikling pangungusap', 'Maikling kuwento'],
    teacherPuzzleStart: ['Pagtutugma ng larawan', 'Mga hugis', 'Alin ang naiiba?', 'Mga pattern', 'Pagkakasunod-sunod'],
    teacherNumberStart: ['Pagbibilang', 'Bago at pagkatapos na numero', 'Mas marami o mas kaunti', 'Pagdaragdag', 'Pagbabawas', 'Sampuan at isahan', 'Mga pattern ng numero', 'Pantay na pangkat']
  } : {
    teacherReadStart: ['Letter sounds', 'First letters', 'Vowels', 'Syllables', 'Blend sounds', 'Ending sounds', 'Rhyming words', 'Word meanings', 'Sight words', 'Short sentences', 'Short stories'],
    teacherPuzzleStart: ['Picture matching', 'Shapes', 'Odd one out', 'Patterns', 'Sequencing'],
    teacherNumberStart: ['Counting', 'Number order', 'More or less', 'Addition', 'Subtraction', 'Tens and ones', 'Number patterns', 'Equal groups']
  };
  Object.entries(teacherOptions).forEach(([id, labels]) => {
    const select = $(id);
    if (select) Array.from(select.options).forEach((option, index) => { if (labels[index]) option.textContent = labels[index]; });
  });
  const videoHeadings = document.querySelectorAll('.video-card h3');
  if (videoHeadings[0]) videoHeadings[0].textContent = language === 'en' ? 'Alphablocks: Letter sounds' : 'Alphablocks: Mga tunog ng titik';
  if (videoHeadings[1]) videoHeadings[1].textContent = language === 'en' ? 'Numberblocks: Counting & patterns' : 'Numberblocks: Pagbilang at pattern';
  if (videoHeadings[2]) videoHeadings[2].textContent = language === 'en' ? 'DepEd TV: Kinder lesson' : 'DepEd TV: Aralin sa Kinder';
  const watch = document.querySelectorAll('.watch-button');
  watch.forEach(btn => { if (btn.dataset.videoId === 'KZtbJ_I9IFM') btn.textContent = language === 'en' ? '▶ Watch trailer here' : '▶ Panoorin ang trailer dito'; else btn.textContent = language === 'en' ? '▶ Watch here' : '▶ Panoorin dito'; });
  setText('.break-card p', x.breakText);
  setText('.device-note[data-i18n="videoSupervision"]', x.videoSupervision);
}

let state;
try { state = JSON.parse(localStorage.getItem('dragonAcademyAccessible') || 'null'); } catch { state = null; }
if (!state || !Array.isArray(state.done) || typeof state.stars !== 'number') state = { stars: 0, done: [] };
if (!state.learning || typeof state.learning !== 'object') state.learning = {};
state.learning.sessions = state.learning.sessions && typeof state.learning.sessions === 'object' ? state.learning.sessions : {};
state.learning.cursor = Number.isInteger(state.learning.cursor) ? ((state.learning.cursor % learningLaneOrder.length) + learningLaneOrder.length) % learningLaneOrder.length : 0;
state.learning.startAt = { ...defaultStartingSkills, ...(state.learning.startAt || {}) };
for (const lane of learningLaneOrder) { if (!learningLanes[lane].includes(state.learning.startAt[lane])) state.learning.startAt[lane] = defaultStartingSkills[lane]; }
state.learning.notes = typeof state.learning.notes === 'string' ? state.learning.notes : '';
let language = 'en';
let currentActivity = null;
let currentQuestions = [];
let currentCategory = 'read';
let currentQuestion = 0;
let currentCorrect = 0;
let currentFirstTryCorrect = 0;
let currentQuestionAttempts = 0;
let currentAssistedAnswers = 0;
let answered = false;
let installPrompt = null;

const $ = (id) => document.getElementById(id);
const t = (key) => translations[language][key] || translations.en[key] || key;
const langValue = (value) => typeof value === 'string' ? value : (value?.[language] || value?.en || '');

let showAllActivityCards = false;
const VOICE_STORAGE_KEY = 'dragonAcademyVoicePrefs';
let voicePreferences = { style: 'story', selected: { en: '', fil: '' }, cheers: true };
try {
  const savedVoice = JSON.parse(localStorage.getItem(VOICE_STORAGE_KEY) || 'null');
  if (savedVoice && typeof savedVoice === 'object') {
    voicePreferences = {
      style: savedVoice.style === 'calm' ? 'calm' : 'story',
      selected: { en: savedVoice.selected?.en || '', fil: savedVoice.selected?.fil || '' },
      cheers: savedVoice.cheers !== false
    };
  }
} catch { /* Keep friendly defaults if storage is unavailable. */ }
let availableSpeechVoices = [];

function saveVoicePreferences() {
  try { localStorage.setItem(VOICE_STORAGE_KEY, JSON.stringify(voicePreferences)); } catch { /* Voice settings are optional. */ }
}

function voiceKey(voice) { return `${voice.name}|||${voice.lang}`; }
function languageVoiceMatch(voice, requestedLanguage) {
  const lang = String(voice.lang || '').toLowerCase();
  return requestedLanguage === 'fil' ? (lang.startsWith('fil') || lang.startsWith('tl')) : lang.startsWith('en');
}
function preferredSpeechVoice(requestedLanguage) {
  if (!availableSpeechVoices.length || !('speechSynthesis' in window)) return null;
  const chosenKey = voicePreferences.selected[requestedLanguage];
  if (chosenKey) {
    const chosen = availableSpeechVoices.find(voice => voiceKey(voice) === chosenKey);
    if (chosen) return chosen;
  }
  const score = voice => {
    const lang = String(voice.lang || '').toLowerCase();
    const name = String(voice.name || '').toLowerCase();
    let result = voice.default ? 2 : 0;
    if (requestedLanguage === 'fil') {
      if (lang.startsWith('fil') || lang.startsWith('tl')) result += 100;
      else if (lang === 'en-ph') result += 65;
      else if (lang.startsWith('en')) result += 10;
    } else {
      if (lang === 'en-ph') result += 90;
      else if (lang.startsWith('en-us')) result += 80;
      else if (lang.startsWith('en-gb')) result += 70;
      else if (lang.startsWith('en')) result += 55;
    }
    if (/natural|neural|aria|jenny|samantha|zira|google.*female|female/i.test(name)) result += 4;
    return result;
  };
  const candidates = availableSpeechVoices.filter(voice => languageVoiceMatch(voice, requestedLanguage));
  const pool = candidates.length ? candidates : availableSpeechVoices;
  return [...pool].sort((a, b) => score(b) - score(a))[0] || null;
}

function refreshVoiceSelector() {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    $('voiceAvailabilityNote').textContent = language === 'en'
      ? 'This browser does not provide speech voices. The games still work without audio.'
      : 'Walang speech voice ang browser na ito. Gagana pa rin ang mga laro kahit walang audio.';
    $('testVoiceBtn').disabled = true;
    return;
  }
  availableSpeechVoices = window.speechSynthesis.getVoices();
  const select = $('voiceSelect');
  if (!select) return;
  select.innerHTML = '';
  const auto = document.createElement('option');
  auto.value = '';
  auto.textContent = language === 'en' ? 'Automatic best match' : 'Awtomatikong pagpili';
  select.appendChild(auto);
  const preferred = availableSpeechVoices.filter(voice => languageVoiceMatch(voice, language));
  const list = preferred.length ? preferred : availableSpeechVoices;
  [...list].sort((a, b) => `${a.lang} ${a.name}`.localeCompare(`${b.lang} ${b.name}`)).forEach(voice => {
    const option = document.createElement('option');
    option.value = voiceKey(voice);
    option.textContent = `${voice.name} (${voice.lang})`;
    select.appendChild(option);
  });
  const saved = voicePreferences.selected[language];
  select.value = saved && list.some(voice => voiceKey(voice) === saved) ? saved : '';
  $('voiceStyle').value = voicePreferences.style;
  $('voiceCheersToggle').checked = voicePreferences.cheers;
  const hasFilipino = availableSpeechVoices.some(voice => /^(fil|tl)(-|$)/i.test(voice.lang || ''));
  $('voiceAvailabilityNote').textContent = language === 'en'
    ? `${availableSpeechVoices.length} device voice(s) found. The storyteller setting uses a gentle pace and a brighter tone. Choose one that sounds clear and comfortable.`
    : `${hasFilipino ? 'May Filipino voice' : 'Walang nakitang hiwalay na Filipino voice'} sa device. Kung wala, maaaring hindi perpekto ang bigkas; puwede pa ring pumili ng ibang available na boses.`;
  $('testVoiceBtn').disabled = availableSpeechVoices.length === 0;
}

function applyVoiceLabels() {
  const copy = language === 'en' ? {
    title: 'Choose a friendly voice', text: 'The voice comes from this device. Try the storyteller style, then choose a voice that sounds clear and pleasant to him.',
    style: 'Voice style', voice: 'Available device voice', test: "🔊 Try Tavi's voice", cheers: 'Let Tavi cheer after correct answers'
  } : {
    title: 'Pumili ng magiliw na boses', text: 'Galing sa device ang boses. Subukan ang storyteller style at pumili ng boses na malinaw at komportable para sa kanya.',
    style: 'Uri ng boses', voice: 'Available na boses sa device', test: '🔊 Pakinggan ang boses ni Tavi', cheers: 'Magbigay ng papuri si Tavi kapag tama ang sagot'
  };
  $('voiceSettingsTitle').textContent = copy.title;
  $('voiceSettingsText').textContent = copy.text;
  $('voiceStyleLabel').childNodes[0].textContent = copy.style + ' ';
  $('voiceSelectLabel').childNodes[0].textContent = copy.voice + ' ';
  $('voiceStyle').options[0].textContent = language === 'en' ? 'Friendly storyteller' : 'Masiglang tagapagkuwento';
  $('voiceStyle').options[1].textContent = language === 'en' ? 'Calm and clear' : 'Kalmado at malinaw';
  $('testVoiceBtn').textContent = copy.test;
  $('voiceCheersLabel').textContent = copy.cheers;
}

function testTaviVoice() {
  const sample = language === 'en'
    ? "Hi, dragon rider! I'm Tavi. Let's learn a little, one step at a time. You're doing great!"
    : 'Kumusta, kaibigang dragon! Ako si Tavi. Matuto tayo nang paunti-unti. Mahusay ang ginagawa mo!';
  speakText(sample, language);
}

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
  updateLearningPath();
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
  applyAdventureLanguage();
  applyVoiceLabels();
  refreshVoiceSelector();
  if (currentActivity) renderQuestion();
}

function updateCategoryHeader() {
  $('categoryTitle').textContent = pathTitles[language][currentCategory] || pathTitles.en[currentCategory];
  $('categorySubtitle').textContent = t('pickGame');
}

function selectCategory(category) {
  if (!activityGroups[category]) return;
  showAllActivityCards = false;
  currentCategory = category;
  updateCategoryHeader();
  renderActivityCards();
  $('activityPicker').classList.remove('hidden');
  $('activityPicker').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAllCategories() {
  stopVoice();
  currentActivity = null;
  $('playArea').classList.add('hidden');
  $('activityPicker').classList.add('hidden');
  $('paths').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderActivityCards() {
  const ids = activityGroups[currentCategory] || activityGroups.read;
  const allVisibleActivities = ids.map(id => activities.find(item => item.id === id)).filter(Boolean);
  const visibleActivities = showAllActivityCards ? allVisibleActivities : allVisibleActivities.slice(0, 3);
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
  const moreButton = $('showMoreGamesBtn');
  if (allVisibleActivities.length > 3) {
    moreButton.classList.remove('hidden');
    moreButton.textContent = language === 'en'
      ? (showAllActivityCards ? 'Show fewer games ↑' : `Show ${allVisibleActivities.length - 3} more games ↓`)
      : (showAllActivityCards ? 'Mas kaunting laro ↑' : `Ipakita ang ${allVisibleActivities.length - 3} pang laro ↓`);
  } else {
    moreButton.classList.add('hidden');
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function startActivity(id) {
  currentActivity = activities.find(x => x.id === id);
  if (!currentActivity) return;
  currentQuestions = [...currentActivity.questions];
  for (let i = currentQuestions.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
  }
  currentQuestion = 0;
  currentCorrect = 0;
  currentFirstTryCorrect = 0;
  currentAssistedAnswers = 0;
  $('completionReview').classList.add('hidden');
  $('reviewSaved').classList.add('hidden');
  $('quitPuzzleBtn').classList.remove('hidden');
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
  const question = currentQuestions[currentQuestion];
  answered = false;
  currentQuestionAttempts = 0;
  $('completionReview').classList.add('hidden');
  $('reviewSaved').classList.add('hidden');
  $('correctionPanel').classList.add('hidden');
  $('correctionPanel').classList.remove('answer-revealed');
  $('correctionActions').classList.remove('hidden');
  $('correctionRevealTools').classList.add('hidden');
  $('roundLabel').textContent = t('puzzleCount').replace('{n}', currentQuestion + 1).replace('{total}', currentQuestions.length);
  $('roundProgress').style.width = `${((currentQuestion) / currentQuestions.length) * 100}%`;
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
  $('nextPuzzleBtn').textContent = currentQuestion === currentQuestions.length - 1 ? (language === 'en' ? 'Finish →' : 'Tapusin →') : t('nextPuzzle');
}

function normalize(value) {
  return String(value).trim().toLocaleLowerCase().replace(/[.!?,]/g, '').replace(/\s+/g, ' ');
}

function localizedCorrectionCopy() {
  return language === 'en' ? {
    title: 'Good thinking! 💛',
    first: 'That choice does not match yet. Would you like to try again, or should Tavi show you?',
    retryTitle: 'Let’s look one more time!',
    retry: 'You can try as many times as you like. Take your time.',
    show: 'Tavi can show me',
    tryAgain: '↻ Try again',
    showButton: '👀 Show me',
    shownTitle: 'Let’s learn it together! ⭐',
    shownPrefix: 'The answer is:',
    next: 'Next question →',
    hint: 'Here is a little clue: '
  } : {
    title: 'Magandang pag-iisip! 💛',
    first: 'Hindi pa tugma ang napili. Gusto mo bang sumubok ulit, o ipakita ni Tavi ang sagot?',
    retryTitle: 'Tingnan natin ulit!',
    retry: 'Puwede kang sumubok nang maraming beses. Dahan-dahan lang.',
    show: 'Ipakita ni Tavi',
    tryAgain: '↻ Subukan ulit',
    showButton: '👀 Ipakita sa akin',
    shownTitle: 'Sabay nating alamin! ⭐',
    shownPrefix: 'Ang tamang sagot ay:',
    next: 'Susunod na tanong →',
    hint: 'Narito ang munting pahiwatig: '
  };
}

function getQuestionHint() {
  const id = currentActivity?.id || '';
  const hints = {
    en: {
      sounds: 'Listen to the letter sound again. Find the picture that starts with that sound.',
      letters: 'Look at the letter shape. You can listen to it again.',
      vowels: 'Listen to the first sound in the word. Which picture starts the same way?',
      cvc: 'Say each sound slowly, then slide the sounds together.',
      ending: 'Say the whole word slowly. Listen carefully to its last sound.',
      rhyming: 'Listen to the ending of the word. Find another word with the same ending sound.',
      syllables: 'Clap the word parts slowly. Count the claps.',
      counting: 'Point to each picture as you count. Count each one only once.',
      numberorder: 'Look at the numbers in order. What number comes just before or after?',
      numberpatterns: 'Look at how the numbers change. Is the pattern going up or down?',
      patterns: 'Look at the colors or shapes. What part repeats?',
      shapes: 'Look at the corners and sides of each shape.',
      sequence: 'Think about what usually happens next in everyday life.',
      math: 'Count slowly. You can use your fingers or the pictures.',
      subtraction: 'Start with all the objects, then take some away and count what remains.',
      multiplication: 'Count each group, then count all the groups together.',
      placevalue: 'Remember: one ten is a group of ten. Count the tens first, then the ones.',
      vocabulary: 'Think about what the word means. Which picture or word matches it?',
      sightwords: 'Look carefully at every letter in the word. Find the same word.',
      sentences: 'Read or listen to the whole sentence. Think about what it tells you.',
      story: 'Look back at the story. Find the part that helps answer the question.',
      moreless: 'Compare the groups. Which group has more or fewer things?',
      oddoneout: 'Look at what each item is. Which one is different from the others?',
      picture: 'Look at the picture clues. Which choice matches the question?',
      communication: 'Think about what you need right now. Choose the message that tells someone.'
    },
    fil: {
      sounds: 'Pakinggan ulit ang tunog ng titik. Hanapin ang larawang nagsisimula sa tunog na iyon.',
      letters: 'Tingnan ang hugis ng titik. Puwede mo itong pakinggan ulit.',
      vowels: 'Pakinggan ang unang tunog ng salita. Aling larawan ang nagsisimula sa ganoong tunog?',
      cvc: 'Bigkasin nang dahan-dahan ang bawat tunog, saka pagsamahin ang mga ito.',
      ending: 'Bigkasin nang dahan-dahan ang salita. Pakinggan ang huling tunog nito.',
      rhyming: 'Pakinggan ang hulihan ng salita. Hanapin ang salitang magkapareho ang tunog sa hulihan.',
      syllables: 'Palakpakan nang dahan-dahan ang bawat pantig. Bilangin ang palakpak.',
      counting: 'Ituro ang bawat larawan habang bumibilang. Isang beses lang bilangin ang bawat isa.',
      numberorder: 'Tingnan ang ayos ng mga numero. Ano ang nauuna o sumusunod?',
      numberpatterns: 'Tingnan kung paano nagbabago ang mga numero. Pataas ba o pababa ang pattern?',
      patterns: 'Tingnan ang mga kulay o hugis. Aling bahagi ang nauulit?',
      shapes: 'Tingnan ang mga sulok at gilid ng bawat hugis.',
      sequence: 'Isipin kung ano ang karaniwang kasunod na nangyayari sa araw-araw.',
      math: 'Dahan-dahang magbilang. Puwede mong gamitin ang daliri o mga larawan.',
      subtraction: 'Bilangin muna ang lahat, alisin ang ilan, at bilangin ang natira.',
      multiplication: 'Bilangin ang bawat pangkat, saka bilangin ang lahat ng pangkat.',
      placevalue: 'Tandaan: ang isang sampuan ay pangkat na may sampu. Bilangin muna ang sampuan, saka ang isahan.',
      vocabulary: 'Isipin ang kahulugan ng salita. Aling larawan o salita ang katugma nito?',
      sightwords: 'Tingnan nang mabuti ang bawat titik. Hanapin ang kaparehong salita.',
      sentences: 'Basahin o pakinggan ang buong pangungusap. Isipin kung ano ang sinasabi nito.',
      story: 'Balikan ang kuwento. Hanapin ang bahaging makatutulong sa pagsagot.',
      moreless: 'Paghambingin ang mga pangkat. Alin ang mas marami o mas kaunti?',
      oddoneout: 'Tingnan kung ano ang bawat bagay. Alin ang naiiba sa iba?',
      picture: 'Tingnan ang mga palatandaan sa larawan. Aling sagot ang tugma sa tanong?',
      communication: 'Isipin kung ano ang kailangan mo ngayon. Piliin ang mensaheng makapagsasabi nito.'
    }
  };
  return hints[language][id] || (language === 'en'
    ? 'Look carefully at each picture. You can listen to the question again.'
    : 'Tingnan nang mabuti ang bawat larawan. Puwede mong pakinggan ulit ang tanong.');
}

function showCorrectionChoice() {
  const copy = localizedCorrectionCopy();
  $('correctionPanel').classList.remove('hidden', 'answer-revealed');
  $('correctionTitle').textContent = currentQuestionAttempts > 1 ? copy.retryTitle : copy.title;
  const message = currentQuestionAttempts > 1
    ? `${copy.first} ${copy.hint}${getQuestionHint()}`
    : copy.first;
  $('correctionMessage').textContent = message;
  $('retryAnswerBtn').textContent = copy.tryAgain;
  $('showAnswerBtn').textContent = copy.showButton;
  $('correctionActions').classList.remove('hidden');
  $('correctionRevealTools').classList.add('hidden');
}

function retryAnswer() {
  if (answered) return;
  $('correctionPanel').classList.add('hidden');
  $('typedAnswer').value = '';
  if ($('typeAnswerForm').closest('details').open) $('typedAnswer').focus({ preventScroll: true });
  else $('answerGrid').querySelector('button')?.focus({ preventScroll: true });
  $('feedback').textContent = language === 'en' ? 'You can do it. Take another look! 🌱' : 'Kaya mo iyan. Tingnan natin ulit! 🌱';
  $('feedback').className = 'feedback gentle-feedback';
}

function correctAnswerDetails(question) {
  const answerSymbol = question.answerByLanguage?.[language] || question.answer;
  const questionOptions = question.optionsByLanguage?.[language] || question.options || [];
  const correctOption = questionOptions.find(([symbol, label]) =>
    normalize(symbol) === normalize(answerSymbol) || normalize(langValue(label)) === normalize(answerSymbol)
  );
  if (!correctOption) return { symbol: answerSymbol, label: String(answerSymbol ?? '') };
  const [symbol, labelValue] = correctOption;
  const label = langValue(labelValue);
  return { symbol, label: label && normalize(label) !== normalize(symbol) ? label : '' };
}

function revealCorrectAnswer() {
  if (!currentActivity || answered) return;
  const question = currentQuestions[currentQuestion];
  const copy = localizedCorrectionCopy();
  const answer = correctAnswerDetails(question);
  currentAssistedAnswers += 1;
  answered = true;

  const answerDisplay = [answer.symbol, answer.label].filter(Boolean).join(' ');
  let explanation = question.explanationByLanguage?.[language] || question.explanation || '';
  if (!explanation && question.letter) {
    const sound = langValue(question.phonemeLabel);
    const word = langValue(question.word);
    explanation = language === 'en'
      ? `The letter ${question.letter} makes the /${sound}/ sound. ${question.letter} is for ${word}.`
      : `Ang titik ${question.letter} ay may tunog na /${sound}/. ${question.letter} ay para sa ${word}.`;
  }
  if (!explanation) explanation = language === 'en'
    ? `Look! ${answerDisplay} is the answer. We can remember it together.`
    : `Tingnan! ${answerDisplay} ang sagot. Puwede natin itong tandaan nang magkasama.`;

  $('correctionPanel').classList.remove('hidden');
  $('correctionPanel').classList.add('answer-revealed');
  $('correctionTitle').textContent = copy.shownTitle;
  $('correctionMessage').textContent = `${copy.shownPrefix} ${answerDisplay}. ${explanation}`;
  $('correctionActions').classList.add('hidden');
  $('correctionRevealTools').classList.remove('hidden');
  $('hearCorrectionBtn').textContent = language === 'en' ? '🔊 Hear the answer' : '🔊 Pakinggan ang sagot';
  $('feedback').textContent = language === 'en' ? 'Now we know a little more. ⭐' : 'May bago na tayong natutuhan. ⭐';
  $('feedback').className = 'feedback assisted-feedback';

  $('answerGrid').querySelectorAll('button').forEach(btn => {
    btn.disabled = true;
    if (normalize(btn.dataset.answer) === normalize(answer.symbol)) btn.classList.add('correct-choice');
  });
  $('typedAnswer').disabled = true;
  $('typeAnswerForm').querySelector('button').disabled = true;
  $('nextPuzzleBtn').textContent = currentQuestion === currentQuestions.length - 1
    ? (language === 'en' ? 'Finish →' : 'Tapusin →')
    : copy.next;
  $('nextPuzzleBtn').classList.remove('hidden');
  $('roundProgress').style.width = `${(currentQuestion + 1) / currentQuestions.length * 100}%`;
  $('correctionPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function checkAnswer(value) {
  if (!currentActivity || answered) return;
  const question = currentQuestions[currentQuestion];
  const normalized = normalize(value);
  if (!normalized) {
    $('feedback').textContent = language === 'en' ? 'Choose a picture or type an answer when you are ready.' : 'Pumili ng larawan o i-type ang sagot kapag handa ka na.';
    $('feedback').className = 'feedback';
    return;
  }
  currentQuestionAttempts += 1;
  const answerSymbol = question.answerByLanguage?.[language] || question.answer;
  const questionOptions = question.optionsByLanguage?.[language] || question.options || [];
  const selectedChoice = questionOptions.find(([symbol, label]) =>
    normalize(symbol) === normalized || normalize(langValue(label)) === normalized
  );
  // Feelings and other open-response activities are sharing, not right/wrong tests.
  const valid = question.anyAnswer
    ? (Boolean(selectedChoice) || Boolean(normalized))
    : [answerSymbol, ...(question.accepted || [])].some(answer => normalize(answer) === normalized);
  if (!valid) {
    $('feedback').textContent = language === 'en' ? 'Every explorer learns by trying. 💛' : 'Natututo ang bawat explorer sa pagsubok. 💛';
    $('feedback').className = 'feedback gentle-feedback';
    showCorrectionChoice();
    return;
  }
  answered = true;
  currentCorrect += 1;
  if (currentQuestionAttempts === 1) currentFirstTryCorrect += 1;
  $('correctionPanel').classList.add('hidden');
  $('feedback').textContent = currentQuestionAttempts > 1
    ? (language === 'en' ? 'You kept trying and found it! ⭐' : 'Nagpatuloy ka at nahanap mo ang sagot! ⭐')
    : (question.feedbackByLanguage?.[language] || t('correct'));
  $('feedback').className = 'feedback correct-feedback';
  if (voicePreferences.cheers) {
    const praise = question.anyAnswer
      ? (language === 'en' ? ['Thanks for sharing!', 'I am glad you told me!'] : ['Salamat sa pagbabahagi!', 'Mabuti at sinabi mo sa akin!'])
      : (language === 'en'
        ? ['You did it, dragon rider!', 'Great thinking!', 'Tavi says, fantastic!', 'Super work!']
        : ['Nagawa mo, kaibigang dragon!', 'Galing ng iyong pag-iisip!', 'Sabi ni Tavi, napakahusay!', 'Ang galing mo!']);
    speakText(praise[(currentQuestion + currentQuestionAttempts) % praise.length], language);
  }
  $('answerGrid').querySelectorAll('button').forEach(btn => {
    btn.disabled = true;
    const highlightedAnswer = question.anyAnswer ? selectedChoice?.[0] : answerSymbol;
    if (normalize(btn.dataset.answer) === normalize(highlightedAnswer)) btn.classList.add('correct-choice');
  });
  $('typedAnswer').disabled = true;
  $('typeAnswerForm').querySelector('button').disabled = true;
  $('nextPuzzleBtn').textContent = currentQuestion === currentQuestions.length - 1
    ? (language === 'en' ? 'Finish →' : 'Tapusin →')
    : (language === 'en' ? 'Next question →' : 'Susunod na tanong →');
  $('nextPuzzleBtn').classList.remove('hidden');
  $('roundProgress').style.width = `${(currentQuestion + 1) / currentQuestions.length * 100}%`;
}

function advancePuzzle() {
  if (!answered) return;
  if (currentQuestion < currentQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    $('questionText').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  $('nextPuzzleBtn').classList.add('hidden');
  $('quitPuzzleBtn').classList.add('hidden');
  $('completionReview').classList.remove('hidden');
  $('reviewSaved').classList.add('hidden');
  const independentChoice = document.querySelector('[data-support="independent"]');
  independentChoice.disabled = currentAssistedAnswers > 0;
  independentChoice.title = currentAssistedAnswers > 0
    ? (language === 'en' ? 'Tavi showed at least one answer, so record this as supported practice.' : 'Nagpakita si Tavi ng kahit isang sagot, kaya itala ito bilang pagsasanay na may tulong.')
    : '';
  $('finishTitle').textContent = language === 'en' ? 'You did it! Great effort!' : 'Nagawa mo! Mahusay ang pagsisikap mo!';
  $('supportQuestion').textContent = language === 'en'
    ? 'Grown-up: how did he complete this activity?'
    : 'Para sa nakatatanda: paano niya natapos ang gawain?';
  $('completionReview').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('supportQuestion').focus?.();
}

function laneActivities(lane) {
  const all = learningLanes[lane] || [];
  const startId = state.learning.startAt[lane] || defaultStartingSkills[lane];
  const startIndex = Math.max(0, all.indexOf(startId));
  return all.slice(startIndex);
}

function getLaneTarget(lane) {
  const items = laneActivities(lane);
  return items.find(id => (state.learning.sessions[id]?.independent || 0) < 2) || null;
}

function getRecommendedMission() {
  for (let offset = 0; offset < learningLaneOrder.length; offset += 1) {
    const laneIndex = (state.learning.cursor + offset) % learningLaneOrder.length;
    const lane = learningLaneOrder[laneIndex];
    const id = getLaneTarget(lane);
    if (id) return { lane, laneIndex, id, activity: activities.find(item => item.id === id) };
  }
  return null;
}

function updateLearningPath() {
  if (!$('missionTitle')) return;
  const copy = missionCopy[language];
  const recommendation = getRecommendedMission();
  const lanes = [
    { key: 'read', element: 'laneReadProgress' },
    { key: 'puzzles', element: 'lanePuzzleProgress' },
    { key: 'numbers', element: 'laneNumberProgress' }
  ];

  lanes.forEach(({ key, element }) => {
    const target = getLaneTarget(key);
    const list = laneActivities(key);
    const masteredCount = list.filter(id => (state.learning.sessions[id]?.independent || 0) >= 2).length;
    const currentStat = target ? (state.learning.sessions[target]?.independent || 0) : 0;
    const label = !target ? copy.laneMastered : (currentStat ? copy.laneProgress.replace('{n}', currentStat) : copy.laneStart);
    $(element).textContent = label;
    const button = document.querySelector(`[data-category="${key}"]`);
    if (button) button.dataset.mastered = String(masteredCount);
  });

  if (!recommendation) {
    $('missionStep').textContent = copy.mission;
    $('missionTitle').textContent = language === 'en' ? 'You explored every first trail!' : 'Natuklasan mo ang lahat ng unang landas!';
    $('missionDescription').textContent = copy.mastered;
    $('missionLevel').textContent = '🏅 ' + (language === 'en' ? 'Choose any island' : 'Pumili ng kahit anong isla');
    $('startRecommended').textContent = language === 'en' ? 'Choose an island ➜' : 'Pumili ng isla ➜';
    $('startRecommended').dataset.noMission = 'true';
  } else {
    const laneList = laneActivities(recommendation.lane);
    const stageIndex = laneList.indexOf(recommendation.id);
    const session = state.learning.sessions[recommendation.id] || {};
    const independent = session.independent || 0;
    const title = langValue(recommendation.activity.title);
    const description = langValue(recommendation.activity.description);
    const laneTitle = copy[recommendation.lane][0];
    $('missionStep').textContent = `${stageIndex === 0 ? copy.first : copy.step} • ${copy.mission} ${stageIndex + 1}`;
    $('missionTitle').textContent = title;
    $('missionDescription').textContent = description;
    $('missionLevel').textContent = independent === 0 ? copy[recommendation.lane][2] : `${copy[recommendation.lane][3]} • ${independent}/2 ${language === 'en' ? 'independent tries' : 'pagsubok nang mag-isa'}`;
    $('startRecommended').textContent = language === 'en' ? 'Start this mission ➜' : 'Simulan ang misyon ➜';
    $('startRecommended').dataset.noMission = 'false';
    $('startRecommended').dataset.lane = recommendation.lane;
    $('startRecommended').dataset.activity = recommendation.id;
  }
  renderObservationRows();
}

function startRecommendedMission() {
  const recommendation = getRecommendedMission();
  if (!recommendation) {
    selectCategory('read');
    return;
  }
  currentCategory = recommendation.lane;
  updateCategoryHeader();
  renderActivityCards();
  startActivity(recommendation.id);
}

function saveActivityReview(support) {
  if (!currentActivity) return;
  const id = currentActivity.id;
  const session = state.learning.sessions[id] || { independent: 0, supported: 0, together: 0, skipped: 0, total: 0 };
  session.total = (session.total || 0) + 1;
  session.lastAccuracy = Math.round((currentCorrect / currentQuestions.length) * 100);
  session.lastFirstTry = Math.round((currentFirstTryCorrect / currentQuestions.length) * 100);
  session.lastAssistedAnswers = currentAssistedAnswers;
  const recordedSupport = support === 'independent' && currentAssistedAnswers > 0 ? 'hint' : support;
  session.lastSupport = recordedSupport;
  if (recordedSupport === 'independent') session.independent = (session.independent || 0) + 1;
  else if (recordedSupport === 'hint') session.supported = (session.supported || 0) + 1;
  else if (recordedSupport === 'together') session.together = (session.together || 0) + 1;
  else if (recordedSupport === 'skipped') session.skipped = (session.skipped || 0) + 1;
  state.learning.sessions[id] = session;

  if (!state.done.includes(id)) {
    state.done.push(id);
    state.stars += 3;
  }
  const lane = learningLaneOrder.find(key => learningLanes[key].includes(id));
  if (lane) {
    const index = learningLaneOrder.indexOf(lane);
    state.learning.cursor = (index + 1) % learningLaneOrder.length;
  }
  saveProgress();
  renderActivityCards();
  $('completionReview').classList.add('hidden');
  $('reviewSaved').classList.remove('hidden');
  $('reviewSavedTitle').textContent = language === 'en' ? 'Mission complete!' : 'Tapos na ang misyon!';
  const messages = {
    independent: copyMessage('bySelf'),
    hint: currentAssistedAnswers > 0
      ? (language === 'en' ? `Tavi showed ${currentAssistedAnswers} answer(s). This is saved as supported practice.` : `Ipinakita ni Tavi ang ${currentAssistedAnswers} sagot. Naka-save ito bilang pagsasanay na may tulong.`)
      : copyMessage('withHint'),
    together: copyMessage('together'),
    skipped: copyMessage('skipped')
  };
  $('reviewSavedText').textContent = `${messages[recordedSupport] || messages.skipped} ${recordedSupport === 'independent' && session.independent >= 2 ? (language === 'en' ? 'The next step is ready!' : 'Handa na ang susunod na hakbang!') : recordedSupport === 'independent' ? copyMessage('independent') : copyMessage('supported')}`;
  $('continuePathBtn').textContent = language === 'en' ? 'Next mission ➜' : 'Susunod na misyon ➜';
  $('backTrailBtn').textContent = language === 'en' ? 'Back to my trail' : 'Bumalik sa aking landas';
  $('reviewSaved').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function copyMessage(key) { return missionCopy[language][key]; }

function renderObservationRows() {
  const target = $('observationRows');
  if (!target) return;
  const labels = language === 'en'
    ? { read: 'Reading & sounds', puzzles: 'Thinking puzzles', numbers: 'Number skills' }
    : { read: 'Pagbasa at tunog', puzzles: 'Mga palaisipan', numbers: 'Mga numero' };
  target.innerHTML = learningLaneOrder.map(lane => {
    const active = getLaneTarget(lane);
    const list = laneActivities(lane);
    const current = active || list[list.length - 1];
    const session = state.learning.sessions[current] || {};
    const independent = session.independent || 0;
    const supported = (session.supported || 0) + (session.together || 0);
    const status = active
      ? (independent ? missionCopy[language].obsIndependent.replace('{n}', independent) : (supported ? missionCopy[language].obsHelp.replace('{n}', supported) : missionCopy[language].laneStart))
      : missionCopy[language].obsReady;
    const metrics = [];
    if (session.lastFirstTry !== undefined) metrics.push(language === 'en' ? `First-try answers: ${session.lastFirstTry}%` : `Tamang sagot sa unang subok: ${session.lastFirstTry}%`);
    if (session.lastAssistedAnswers > 0) metrics.push(language === 'en' ? `Answers shown: ${session.lastAssistedAnswers}` : `Mga sagot na ipinakita: ${session.lastAssistedAnswers}`);
    const metric = metrics.join(' • ');
    return `<div class="observation-row"><span class="observation-icon">${lane === 'read' ? '🔤' : lane === 'puzzles' ? '🧩' : '🔢'}</span><div><strong>${labels[lane]}</strong><small>${status}${metric ? ` • ${metric}` : ''}</small></div><span class="observation-count">${independent}/2</span></div>`;
  }).join('');
}

function loadTeacherSettings() {
  $('teacherReadStart').value = state.learning.startAt.read || 'sounds';
  $('teacherPuzzleStart').value = state.learning.startAt.puzzles || 'picture';
  $('teacherNumberStart').value = state.learning.startAt.numbers || 'counting';
  $('teacherNotes').value = state.learning.notes || '';
}

function saveTeacherSettings() {
  state.learning.startAt = {
    read: $('teacherReadStart').value,
    puzzles: $('teacherPuzzleStart').value,
    numbers: $('teacherNumberStart').value
  };
  state.learning.notes = $('teacherNotes').value.trim();
  state.learning.cursor = 0;
  saveProgress();
  $('teacherSaveMessage').textContent = missionCopy[language].teacherSaved;
}

function openVideo(id, title) {
  const player = $('videoPlayer');
  const frame = $('videoFrame');
  $('videoPlayerTitle').textContent = title;
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
  player.classList.remove('hidden');
  player.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeVideo() {
  $('videoFrame').src = '';
  $('videoPlayer').classList.add('hidden');
}

function speakText(text, selectedLanguage = language) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    $('feedback').textContent = t('readUnavailable');
    return;
  }
  window.speechSynthesis.cancel();
  if (!availableSpeechVoices.length) availableSpeechVoices = window.speechSynthesis.getVoices();
  const utterance = new SpeechSynthesisUtterance(String(text));
  const voice = preferredSpeechVoice(selectedLanguage);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || (selectedLanguage === 'fil' ? 'fil-PH' : 'en-PH');
  } else {
    utterance.lang = selectedLanguage === 'fil' ? 'fil-PH' : 'en-PH';
  }
  const storyteller = voicePreferences.style !== 'calm';
  utterance.rate = storyteller ? 0.88 : 0.80;
  utterance.pitch = storyteller ? 1.16 : 1.0;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}
function readPrompt() {
  const text = `${$('playTitle').textContent}. ${$('questionText').textContent}. ${$('visualPrompt').textContent}`;
  speakText(text);
}
function hearLetterSound() {
  if (!currentActivity) return;
  const question = currentQuestions[currentQuestion];
  if (!question?.letter) return;
  const sound = langValue(question.soundCue);
  const text = language === 'en'
    ? `The letter ${question.letter}. Its sound is ${sound}. ${question.letter} is for ${langValue(question.word)}.`
    : `Ang titik ${question.letter}. Ang tunog nito ay ${sound}. ${question.letter} para sa ${langValue(question.word)}.`;
  speakText(text);
}
function hearExampleWord() {
  if (!currentActivity) return;
  const question = currentQuestions[currentQuestion];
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
$('startBtn').addEventListener('click', startRecommendedMission);
$('startRecommended').addEventListener('click', startRecommendedMission);
document.querySelectorAll('[data-category]').forEach(btn => btn.addEventListener('click', () => selectCategory(btn.dataset.category)));
$('categoryBackBtn').addEventListener('click', showAllCategories);
$('showMoreGamesBtn').addEventListener('click', () => { showAllActivityCards = !showAllActivityCards; renderActivityCards(); });
document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => $(btn.dataset.scroll).scrollIntoView({behavior:'smooth'})));
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => { language = btn.dataset.lang; stopVoice(); applyLanguage(); }));
$('backToActivities').addEventListener('click', () => closePuzzle());
$('quitPuzzleBtn').addEventListener('click', () => { $('feedback').textContent = t('breakMessage'); closePuzzle(); });
$('nextPuzzleBtn').addEventListener('click', advancePuzzle);
$('retryAnswerBtn').addEventListener('click', retryAnswer);
$('showAnswerBtn').addEventListener('click', revealCorrectAnswer);
$('hearCorrectionBtn').addEventListener('click', () => speakText($('correctionMessage').textContent, language));
$('readPromptBtn').addEventListener('click', readPrompt);
$('hearLetterSoundBtn').addEventListener('click', hearLetterSound);
$('hearExampleWordBtn').addEventListener('click', hearExampleWord);
$('stopVoiceBtn').addEventListener('click', stopVoice);
$('typeAnswerForm').addEventListener('submit', event => { event.preventDefault(); checkAnswer($('typedAnswer').value); });
$('resetProgress').addEventListener('click', () => {
  const promptText = language === 'en' ? 'Reset all stars, observations and learning progress on this device?' : 'I-reset ang lahat ng bituin, obserbasyon at progreso sa device na ito?';
  if (window.confirm(promptText)) {
    state = { stars: 0, done: [], learning: { sessions: {}, cursor: 0, startAt: { ...defaultStartingSkills }, notes: '' } };
    saveProgress();
    loadTeacherSettings();
    renderActivityCards();
  }
});

document.querySelectorAll('[data-support]').forEach(btn => btn.addEventListener('click', () => saveActivityReview(btn.dataset.support)));
$('skipSupportBtn').addEventListener('click', () => saveActivityReview('skipped'));
$('continuePathBtn').addEventListener('click', () => {
  $('playArea').classList.add('hidden');
  startRecommendedMission();
});
$('backTrailBtn').addEventListener('click', () => {
  $('playArea').classList.add('hidden');
  $('paths').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('saveTeacherSettings').addEventListener('click', saveTeacherSettings);
$('voiceStyle').addEventListener('change', () => { voicePreferences.style = $('voiceStyle').value === 'calm' ? 'calm' : 'story'; saveVoicePreferences(); });
$('voiceSelect').addEventListener('change', () => { voicePreferences.selected[language] = $('voiceSelect').value; saveVoicePreferences(); });
$('voiceCheersToggle').addEventListener('change', () => { voicePreferences.cheers = $('voiceCheersToggle').checked; saveVoicePreferences(); });
$('testVoiceBtn').addEventListener('click', testTaviVoice);
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => { availableSpeechVoices = window.speechSynthesis.getVoices(); refreshVoiceSelector(); };
  availableSpeechVoices = window.speechSynthesis.getVoices();
}
document.querySelectorAll('[data-video-id]').forEach(btn => btn.addEventListener('click', () => {
  const title = language === 'fil' ? (btn.dataset.titleFil || btn.dataset.titleEn) : btn.dataset.titleEn;
  openVideo(btn.dataset.videoId, title);
}));
$('closeVideoBtn').addEventListener('click', closeVideo);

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
window.addEventListener('pagehide', () => { stopVoice(); closeVideo(); });

loadTeacherSettings();
applyLanguage();
