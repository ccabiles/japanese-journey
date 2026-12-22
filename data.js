// All learning content lives here. Edit this file to change stories, words or phrases.
// Story text markup: spaces separate words, {漢字|かな} adds furigana,
// and ^は marks the particle は, which is read "wa".
// "say" is what the computer voice reads; "en" is shown on the grown-ups page only.
// ichigo puts Ichigo-san the turtle in a scene.
// one: the same for One the cube. Beside T-chan both are [x, motion, ground] and always drawn at their true
// small size. On a close-up page (close: 1, no T-chan) they are [x, y, scale, motion]. cam: [center x, zoom].
// cubes: [x, y, columns, rows]. op: [sign, x, y].
// place: [x, y, scale, object, position] draws a box, table or chair.
// extra: a set piece from EXTRA in art.js, such as the ramp or dominoes.
// top: like props, but in front of T-chan. flip: 1 turns him to the left. over: 1 puts the box in front of him. zzz: [x, y].
// who: [pose, x, motion, 'hige'] adds a seaweed moustache ('paint' adds paint). v: 'b' marks a rewritten line, so an old recording is not played for it.
// Every story ends on a joke that shows in the picture.
// crew: several T-chans at once, each [pose, x, motion]. 'back' in place of 'hige' shows him from behind, for left and right.
// Scene props: [picture, x, y, size, motion] on a 1200 x 600 stage.

const STORIES = [
  { id: 'umi', title: 'うみ', pic: '1f980', kanji: '水', bg: 'beach', en: 'The sea',
    pages: [
      { mood: 'waku', t: 'Tちゃん^は うみに きました。', say: 'ティーちゃんは、海に来ました。', en: 'T-chan came to the sea.', who: ['peace', 330], props: [['1f41a', 760, 480, 70]] },
      { mood: 'samui', v: 'b', t: '{水|みず}が つめたい！ ぶるぶる！', say: '水が、冷たい！ぶるぶる！', en: 'The water is cold! Brrr!', who: ['cheer', 560, 'shiver'], props: [['1f4a7', 380, 300, 70, 'float'], ['1f4a7', 790, 270, 90, 'float']] },
      { mood: 'oh', t: 'あ、 かにさんが いました。', say: 'あ、カニさんがいました。', en: 'Oh, there was a crab.', who: ['point', 340], props: [['1f980', 740, 410, 170, 'side']] },
      { mood: 'kiri', v: 'b', t: '「かにさん、 じゃんけん ぽん！」', say: 'カニさん、じゃんけん、ぽん！', en: '"Mr. Crab, rock, paper, scissors!"', who: ['peace', 340, 'talk'], props: [['1f980', 740, 410, 170, 'hop']] },
      { v: 'b', t: 'Tちゃん^は チョキ。 かにさんも チョキ！', say: 'ティーちゃんは、チョキ。カニさんも、チョキ！', en: 'T-chan plays scissors. The crab plays scissors too!', who: ['peace', 380], props: [['1f980', 680, 390, 200, 'side']] },
      { mood: 'haha', v: 'b', t: 'また チョキ！ かにさん^は ずっと チョキ！', say: 'また、チョキ！カニさんは、ずっと、チョキ！', en: 'Scissors again! The crab always plays scissors! (Its claws can\'t make anything else.)', who: ['peace', 270, 'jump'], props: [['1f980', 480, 420, 150, 'hop'], ['1f980', 680, 400, 180, 'hop'], ['1f980', 910, 420, 150, 'hop']] }
    ],
    q: { t: 'なにが いましたか？', a: '1f980', o: [['1f980', 'かに'], ['1f408', 'ねこ'], ['1f404', 'うし']] },
    talk: { ask: 'うみで なにが したい？', say: '海で、何がしたい？', frame: 'うみで ＿＿＿が したい！', en: 'What do you want to do at the sea?' } },

  { id: 'kazu', title: 'ワンと かず', pic: 'one', kanji: '一', bg: 'room', en: 'Numbers with One',
    pages: [
      { t: 'ワンが あそびに きました。', say: 'ワンが、遊びに来ました。', en: 'One came over to play.', who: ['wave', 520], one: [650, 'hop'], cam: [600, 1.2] },
      { t: '{一|いち} たす {一|いち}^は {二|に}！', say: 'いち、たす、いち、は、に！', en: 'One plus one is two!', close: 1, one: [90, 340, 1, 'bob'], cubes: [[360, 430, 1], [600, 430, 1], [870, 430, 1, 2]], op: [['+', 525, 500], ['=', 780, 500]] },
      { t: '{二|に} たす {一|いち}^は {三|さん}！', say: 'に、たす、いち、は、さん！', en: 'Two plus one is three!', close: 1, one: [90, 340, 1, 'hop'], cubes: [[360, 430, 1, 2], [600, 430, 1], [870, 430, 1, 3]], op: [['+', 525, 500], ['=', 780, 500]] },
      { t: '{二|に} かける {二|に}^は {四|よん}！', say: 'に、かける、に、は、よん！', en: 'Two times two is four!', close: 1, one: [300, 330, 1.1, 'hop'], cubes: [[660, 430, 2, 2]] },
      { t: 'おおきい しかくが できました！', say: '大きい四角ができました！', en: 'We made a big square!', close: 1, cubes: [[650, 430, 3, 3]], one: [320, 330, 1.1, 'hop'] },
      { v: 'b', t: 'あれ？ ワン^は どこ？', say: 'あれ？ワンは、どこ？', en: 'Huh? Where is One?', close: 1, cubes: [[490, 430, 3, 3]] },
      { v: 'b', t: '「ここだよ！」 ワンも しかくでした！', say: 'ここだよ！ワンも、四角でした！', en: '"Here I am!" One is a square too! (He was hiding as one of the blocks.)', close: 1, cubes: [[490, 430, 3, 3]], one: [557, 366, .6] }
    ],
    q: { t: '{一|いち} たす {一|いち}^は？', a: 'cube*2', o: [['cube*1', 'いち'], ['cube*2', 'に'], ['cube*3', 'さん']] },
    talk: { ask: 'どの かずが すき？', say: 'どの数が好き？', frame: '＿＿＿が すき！', en: 'Which number do you like?' } },

  { id: 'iro', title: 'いろいろな いろ', pic: 'c-aka', kanji: '赤', bg: 'room', en: 'All kinds of colors',
    pages: [
      { t: 'Tちゃん^は えを かきます。', say: 'ティーちゃんは、絵を描きます。', en: 'T-chan is painting a picture.', who: ['cheer', 330], props: [['1f3a8', 680, 300, 200, 'float']] },
      { t: '{赤|あか}と {青|あお}が ぎゅーっ！', say: '赤と、青が、ぎゅーっ！', en: 'Red and blue give each other a big hug!', props: [['c-aka', 380, 300, 220, 'side'], ['c-ao', 590, 300, 220, 'side']] },
      { mood: 'oh', t: 'あれ？ むらさきに なった！', say: 'あれ？紫になった！', en: 'Huh? They turned purple!', who: ['cheer', 330, 'jump'], props: [['c-murasaki', 640, 270, 250, 'hop']] },
      { t: '{赤|あか}と きいろ^は？ オレンジ！', say: '赤と、黄色は？オレンジ！', en: 'Red and yellow? Orange!', props: [['c-aka', 150, 330, 180, 'hop'], ['c-kiiro', 430, 330, 180, 'hop'], ['c-orange', 830, 270, 250, 'bob']], op: [['+', 380, 460], ['=', 720, 460]] },
      { t: '{青|あお}と きいろ^は？ みどり！', say: '青と、黄色は？緑！', en: 'Blue and yellow? Green!', props: [['c-ao', 150, 330, 180, 'hop'], ['c-kiiro', 430, 330, 180, 'hop'], ['c-midori', 830, 270, 250, 'bob']], op: [['+', 380, 460], ['=', 720, 460]] },
      { t: 'ぜんぶ まぜたら どう なる？', say: '全部混ぜたら、どうなる？', en: 'What happens if we mix them all?', props: [['c-aka', 130, 340, 170, 'hop'], ['c-kiiro', 320, 340, 170, 'side'], ['c-ao', 510, 340, 170, 'hop'], ['c-midori', 700, 340, 170, 'side'], ['c-orange', 890, 340, 170, 'hop']] },
      { t: 'ちゃいろ！ 「うんちじゃ ないよ！」', say: '茶色！うんちじゃないよ！', en: 'Brown! "I am not a poop!"', props: [['c-chairo', 460, 260, 280, 'hop']] },
      { mood: 'haha', t: 'Tちゃんの かおも いろだらけ！', say: 'ティーちゃんの顔も、色だらけ！', en: 'T-chan has paint all over his face too!', who: ['cheer', 480, 'talk', 'paint'], props: [['c-aka', 640, 440, 100, 'hop'], ['c-kiiro', 750, 440, 100, 'hop'], ['c-ao', 860, 440, 100, 'hop']], cam: [640, 1.15] }
    ],
    q: { t: '{赤|あか}と きいろを まぜると？', a: 'c-orange', o: [['c-ao', 'あお'], ['c-orange', 'オレンジ'], ['c-midori', 'みどり']] },
    talk: { ask: 'どの いろが すき？', say: 'どの色が好き？', frame: '＿＿＿が すき！', en: 'Which color do you like?' } },

  { id: 'oekaki', title: 'ちいさな げいじゅつか', pic: '1f3a8', kanji: '見', bg: 'atelier', en: 'The little artist',
    pages: [
      { mood: 'hate', t: '{白|しろ}い かみです。 なにを かこうかな？', say: '白い紙です。何を描こうかな？', en: 'A white sheet of paper. What shall I draw?', look: { head: 'bere' }, who: ['point', 340], extra: 'easel' },
      { t: '「{見|み}て！ ねこを かいたよ！」', say: '見て！猫を描いたよ！', en: '"Look! I drew a cat!"', look: { head: 'bere' }, who: ['point', 340, 'talk'], extra: 'easelNeko' },
      { mood: 'oh', t: 'にゃー！ ねこが {出|で}てきた！', say: 'にゃー！猫が、出てきた！', en: 'Meow! The cat came out of the picture!', look: { head: 'bere' }, who: ['cheer', 300, 'jump'], extra: 'easelAna', props: [['1f408', 880, 370, 190, 'hop']] },
      { t: 'ねこ^は おなかが ぺこぺこ。 さかなを かくね。', say: '猫は、おなかがぺこぺこ。魚を描くね。', en: "The cat is hungry. I'll draw a fish for it.", look: { head: 'bere' }, who: ['point', 340], extra: 'easelSakana', props: [['1f408', 930, 390, 160, 'side']] },
      { t: 'ぱくっ！ むしゃ むしゃ。 「おいしいにゃ！」', say: 'ぱくっ！むしゃむしゃ。おいしいにゃ！', en: 'Chomp! Munch, munch. "Meow, delicious!"', look: { head: 'bere' }, who: ['cheer', 300], extra: 'easel', props: [['1f41f', 760, 330, 100, 'float'], ['1f408', 880, 370, 190, 'hop']] },
      { mood: 'oishii', t: 'Tちゃんも バナナを かいて、 ぱくっ！', say: 'ティーちゃんも、バナナを描いて、ぱくっ！', en: 'T-chan draws a banana too, and chomp!', look: { head: 'bere' }, who: ['cheer', 340], extra: 'easelBanana', props: [['1f408', 940, 400, 150, 'side']], top: [['1f34c', 390, 300, 90, 'bob']] },
      { t: '「うえっ！ えのぐの あじ！」 にゃははは！', say: 'うえっ！絵の具の味！にゃははは！', en: '"Yuck! It tastes like paint!" Meow-ha-ha-ha!', look: { head: 'bere' }, who: ['pull', 400, '', 'funny'], props: [['1f408', 740, 370, 200, 'rattle']], cam: [560, 1.15] }
    ],
    q: { t: 'えから なにが でてきた？', a: '1f408', o: [['1f408', 'ねこ'], ['1f415', 'いぬ'], ['1f426', 'とり']] },
    talk: { ask: 'なにを かくのが すき？', say: '何を描くのが好き？', frame: '＿＿＿を かくのが すき！', en: 'What do you like to draw?' } },

  { id: 'doko', title: 'いちごさん^は どこ？', pic: 'ichigo', kanji: '中', bg: 'room', en: 'Where is Ichigo-san?',
    pages: [
      { t: 'かくれんぼ しよう！ もう いいかい？', say: 'かくれんぼしよう！もういいかい？', en: 'Let\'s play hide-and-seek! Ready or not?', who: ['wave', 520, 'talk'], ichigo: [650, 'hop'], cam: [600, 1.2] },
      { mood: 'hate', t: 'はこの {上|うえ}？ いません。', say: '箱の上？いません。', en: 'On top of the box? Not there.', who: ['point', 480], place: [600, 395, .68, 'はこ'], cam: [600, 1.2] },
      { mood: 'hate', t: 'つくえの {下|した}？ いません。', say: '机の下？いません。', en: 'Under the table? Not there.', who: ['point', 440], place: [560, 290, 1.12, 'つくえ'], cam: [600, 1.2] },
      { mood: 'komaru', t: 'いすの うしろ？ いません。', say: '椅子の後ろ？いません。', en: 'Behind the chair? Not there.', who: ['point', 440], place: [540, 290, 1.12, 'いす'], cam: [600, 1.2] },
      { t: 'あ！ しっぽが みえます。', say: 'あ！しっぽが見えます。', en: 'Oh! I can see a tail.', close: 1, place: [280, 165, 1.6, 'はこ', 'しっぽ'] },
      { v: 'b', t: 'いました！ はこの {中|なか}で ぐうぐう！', say: 'いました！箱の中で、ぐうぐう！', en: 'Found! Fast asleep in the box!', close: 1, place: [280, 165, 1.6, 'はこ', 'なか'], zzz: [640, 330] },
      { mood: 'kiri', v: 'b', t: 'つぎ^は Tちゃん。 「もう いいよ！」', say: '次は、ティーちゃん。もういいよ！', en: 'Now it is T-chan\'s turn. "Ready!"', who: ['down', 560], place: [500, 395, .68, 'はこ'], over: 1, ichigo: [760, 'bob'], cam: [620, 1.2] },
      { mood: 'tere', v: 'b', t: 'Tちゃん、 まるみえ！', say: 'ティーちゃん、丸見え！', en: 'T-chan, we can see all of you!', who: ['cheer', 560, 'jump'], place: [500, 395, .68, 'はこ'], over: 1, ichigo: [760, 'hop'], cam: [620, 1.2] }
    ],
    q: { t: 'いちごさん^は どこに いましたか？', a: 'p-naka', o: [['p-ue', 'はこの うえ'], ['p-naka', 'はこの なか'], ['p-shita', 'つくえの した']] },
    talk: { ask: 'かくれんぼで どこに かくれる？', say: 'かくれんぼで、どこに隠れる？', frame: '＿＿＿の ＿＿＿に かくれる！', en: 'Where do you hide in hide-and-seek? (for example つくえの した)' } },

  { id: 'puuru', title: 'プールの ひ', pic: '1f3ca-1f3fb', kanji: '入', bg: 'poolside', en: 'Pool day',
    pages: [
      { mood: 'waku', t: 'きょう^は プールです。 わくわく！', say: '今日は、プールです。わくわく！', en: "Today is pool day. I'm so excited!", look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 340, 'jump'], props: [['1f6df', 700, 420, 130, 'side']] },
      { t: '{水|みず}に {入|はい}ります。 ちゃぷん！', say: '水に、入ります。ちゃぷん！', en: 'T-chan gets into the water. Splash!', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 400], top: [['1f4a6', 520, 370, 90, 'float']] },
      { t: 'かおを つけて、 ぶく ぶく ぶく…', say: '顔をつけて、ぶくぶくぶく…', en: 'Face in the water. Blub, blub, blub...', bg: 'under', look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 420, 'wiggle', 'smile'], extra: 'awa', props: [['1f420', 820, 300, 110, 'float']] },
      { mood: 'oh', t: '「ぷはーっ！」 かおを {出|だ}しました。', say: 'ぷはーっ！顔を、出しました。', en: '"Pwaah!" Up comes his face.', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 400, 'talk'], top: [['1f4a6', 250, 330, 90, 'float'], ['1f4a6', 490, 330, 90, 'float']] },
      { mood: 'kiri', t: 'ばたあしです。 ばしゃ！ ばしゃ！', say: 'バタ足です。バシャ！バシャ！', en: 'Kicking practice. Splash! Splash!', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 470, 'wiggle'], tilt: 58, lift: 40, top: [['1f4a6', 210, 340, 130, 'float'], ['1f4a6', 130, 390, 90, 'hop']] },
      { mood: 'oh', t: 'すいーっ！ いちごさん^は とても はやい！', say: 'すいーっ！いちごさんは、とても速い！', en: 'Whoosh! Ichigo-san is so fast! (On land he is slow, but turtles are quick in the water.)', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['left', 270], ichigo: [860, 'run', 462, .55], top: [['dash', 600, 390, 130, 'side']] },
      { mood: 'oh', t: 'ワン^は ぷかぷか。 あひるが {上|うえ}に のった！', say: 'ワンは、ぷかぷか。あひるが、上に乗った！', en: 'One is floating. A duck got on top of him!', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['point', 270], one: [750, 'side', 510, .8], props: [['1f986', 752, 262, 130, 'side']] },
      { mood: 'haha', t: '「ぼく^は ふねじゃ ないよ！」 「ガーガー！」', say: 'ぼくは、船じゃないよ！ガーガー！', en: '"I\'m not a boat!" "Quack, quack!"', bg: 'pool', front: 'mizu', look: { wear: 'mizugi', head: 'suiei' }, who: ['cheer', 270, 'talk'], one: [750, 'shiver', 510, .8], props: [['1f986', 672, 280, 110, 'side'], ['1f986', 752, 258, 120, 'side'], ['1f986', 846, 280, 110, 'side']] }
    ],
    q: { t: 'だれが ワンに のった？', a: '1f986', o: [['1f986', 'あひる'], ['1f427', 'ペンギン'], ['1f415', 'いぬ']] },
    talk: { ask: 'なんびょう もぐれる？', say: '何秒、もぐれる？', frame: '＿＿＿びょう もぐれる！', en: 'How many seconds can you stay underwater? (Count out loud together.)' } },

  { id: 'dansu', title: 'ダンスの じかん', pic: 'b-atama', kanji: '足', bg: 'room', en: 'Dance time',
    pages: [
      { mood: 'waku', t: 'ダンスの じかんです！', say: 'ダンスの時間です！', en: 'It is dance time! (Stand up and copy every move.)', who: ['cheer', 380, 'jump'], props: [['1f3b5', 640, 240, 130, 'float'], ['1f3b5', 860, 310, 100, 'float']] },
      { t: '{右|みぎ}の {手|て}を あげて！', say: '右の手を、上げて！', en: 'Raise your right hand! (T-chan has his back to you, so his right is your right.)', who: ['wave', 600, '', 'back'], op: [['みぎ', 860, 350]] },
      { t: '{左|ひだり}の {手|て}を あげて！', say: '左の手を、上げて！', en: 'Raise your left hand!', who: ['left', 600, '', 'back'], op: [['ひだり', 300, 350]] },
      { t: 'あたま！ かた！ ひざ！', say: '頭！肩！膝！', en: 'Head! Shoulders! Knees! (Touch each one.)', crew: [['head', 260, ''], ['kata', 600, ''], ['hiza', 940, '']] },
      { t: '{右|みぎ}の {足|あし}で ぴょん、 ぴょん！', say: '右の足で、ぴょん、ぴょん！', en: 'Hop, hop on your right foot!', who: ['kick', 600, 'jump', 'back'], op: [['みぎ', 860, 480]] },
      { t: 'おしりを ふりふり！', say: 'おしりを、ふりふり！', en: 'Wiggle your bottom!', who: ['cheer', 600, 'wiggle', 'back'], one: [470, 'wiggle'], ichigo: [710, 'wiggle'], cam: [610, 1.2] },
      { t: 'いちごさんも ふりふり！', say: 'いちごさんも、ふりふり！', en: 'Ichigo-san wiggles too!', close: 1, ichigo: [370, 180, 1.7, 'wiggle'] },
      { t: 'あれ？ ワンの おしり^は どこ？', say: 'あれ？ワンのおしりは、どこ？', en: 'Huh? Where is One\'s bottom? (He is a cube, so nobody can tell!)', close: 1, one: [500, 270, 1.4, 'wiggle'], op: [['？', 420, 330], ['？', 800, 330]] }
    ],
    q: { t: 'どっちの {足|あし}で ぴょん？', a: '#→', o: [['#←', 'ひだり'], ['#→', 'みぎ']] },
    talk: { ask: 'どんな ダンスが すき？', say: 'どんなダンスが好き？', frame: 'みて！ ＿＿＿を ふりふり！', en: 'What dance do you like? Take turns: one calls a move, the other does it (みぎの てを あげて！)' } },

  { id: 'densha', title: 'でんしゃ', pic: '1f683', kanji: '口', bg: 'station', en: 'The train',
    pages: [
      { mood: 'waku', t: 'Tちゃん^は でんしゃに のります。', say: 'ティーちゃんは、電車に乗ります。', en: 'T-chan is getting on a train.', who: ['wave', 250], props: [['1f683', 560, 210, 330, 'arrive']] },
      { t: 'ドアが あきます。 プシュー！', say: 'ドアが開きます。プシュー！', en: 'The doors open. Pshhh!', who: ['cheer', 260], props: [['1f683', 520, 190, 360]] },
      { t: 'がたん ごとん、 がたん ごとん。', say: 'がたん、ごとん、がたん、ごとん。', en: 'Clickety-clack, clickety-clack.', bg: 'rail', props: [['1f683', 280, 210, 300, 'rattle'], ['1f683', 570, 210, 300, 'rattle']] },
      { mood: 'oh', v: 'b', t: '「ぐうう！」 へんな おとが します。', say: 'ぐうう！変な音がします。', en: '"Grrrumble!" There is a strange sound.', bg: 'window', who: ['wave', 330] },
      { mood: 'tere', v: 'b', t: 'でんしゃの おと？ いいえ、 おなかの おと！', say: '電車の音？いいえ、おなかの音！', en: 'Is it the train? No, it is T-chan\'s tummy!', bg: 'window', who: ['cheer', 330, 'shiver'], props: [['1f359', 700, 120, 130, 'float'], ['1f35e', 880, 170, 120, 'float']] },
      { mood: 'waku', v: 'b', t: '{出口|でぐち}^は あっち。 おにぎり^は こっち！', say: '出口は、あっち。おにぎりは、こっち！', en: 'The exit is that way. The rice balls are this way! (T-chan runs the wrong way.)', who: ['point', 480, 'walk'], flip: 1, sign: '出口', props: [['1f359', 190, 400, 140, 'hop']] }
    ],
    q: { t: 'なにに のりましたか？', a: '1f683', o: [['1f68c', 'バス'], ['1f683', 'でんしゃ'], ['1f6a2', 'ふね']] },
    talk: { ask: 'でんしゃで どこに いきたい？', say: '電車で、どこに行きたい？', frame: '＿＿＿に いきたい！', en: 'Where do you want to go by train?' } },

  { id: 'korokoro', title: 'ころころ マシン', pic: '1f6a9', kanji: '車', bg: 'room', en: 'The rolling machine',
    pages: [
      { t: 'ビーだまが ころころ。', say: 'ビー玉が、ころころ。', en: 'The marble goes roll, roll.', who: ['point', 280], extra: 'ramp' },
      { mood: 'waku', t: 'ドミノが ぱたぱた！', say: 'ドミノが、ぱたぱた！', en: 'The dominoes go flip, flap!', who: ['cheer', 280], extra: 'domino' },
      { t: '{車|くるま}が すーっと はしります。', say: '車が、すーっと走ります。', en: 'The car glides along.', props: [['1f697', 520, 350, 170, 'run']] },
      { mood: 'waku', t: 'ベルが ちりん、 ちりん！', say: 'ベルが、ちりん、ちりん！', en: 'The bell goes ding, ding!', who: ['cheer', 330], props: [['1f514', 700, 230, 220, 'swing']] },
      { mood: 'haha', t: 'はたが あがりました！', say: '旗が上がりました！', en: 'The flag went up!', who: ['cheer', 330, 'jump'], extra: 'flag' },
      { mood: 'oh', v: 'b', t: 'ぽとん！ あたまに バナナ！', say: 'ぽとん！頭に、バナナ！', en: 'Plop! A banana on the head!', who: ['cheer', 520], top: [['1f34c', 458, 150, 120, 'drop']], one: [650, 'hop'] },
      { mood: 'haha', v: 'b', t: '「もう いっかい！」 みんなに バナナ！', say: 'もう一回！みんなに、バナナ！', en: '"One more time!" Bananas for everyone!', who: ['peace', 420, 'talk'], one: [570], ichigo: [700], top: [['1f34c', 358, 150, 120, 'drop'], ['1f34c', 562, 440, 66, 'drop'], ['1f34c', 698, 455, 66, 'drop']] }
    ],
    q: { t: 'なにが あがりましたか？', a: '1f6a9', o: [['1f697', 'くるま'], ['1f514', 'ベル'], ['1f6a9', 'はた']] },
    talk: { ask: 'なにを ころがしたい？', say: '何を転がしたい？', frame: '＿＿＿を ころがしたい！', en: 'What do you want to roll?' } },

  { id: 'inu', title: 'しろい いぬ', pic: '1f436', kanji: '犬', bg: 'park', en: 'The white dog',
    pages: [
      { t: 'こうえんに しろい {犬|いぬ}が います。', say: '公園に、白い犬がいます。', en: 'There is a white dog in the park.', who: ['wave', 300], dog: [690, 370, 'side'] },
      { t: '{犬|いぬ}^は ボールが だいすき。', say: '犬は、ボールが大好き。', en: 'The dog loves balls.', dog: [400, 340, 'hop'], props: [['26bd', 760, 430, 110, 'float']] },
      { mood: 'kiri', t: 'Tちゃんが ボールを なげます。 えい！', say: 'ティーちゃんが、ボールを投げます。えい！', en: 'T-chan throws the ball. Hup!', who: ['cheer', 260], props: [['26bd', 720, 150, 90, 'throw']] },
      { t: '{犬|いぬ}が はしります。 はやい、 はやい！', say: '犬が走ります。速い、速い！', en: 'The dog runs. So fast!', dog: [430, 370, 'run'], props: [['26bd', 860, 440, 90, 'float']] },
      { mood: 'hate', v: 'b', t: 'あれ？ ボールじゃ ない。 さかなです！', say: 'あれ？ボールじゃない。魚です！', en: 'Huh? That is not the ball. It is a fish!', who: ['wave', 300], dog: [570, 370, 'bob'], top: [['1f41f', 775, 390, 110, 'bob']] },
      { mood: 'komaru', v: 'b', t: 'つぎ^は くつした！ ボール^は どこ？', say: '次は、靴下！ボールは、どこ？', en: 'Next, a sock! Where is the ball?', who: ['cheer', 300], dog: [570, 370, 'bob'], top: [['1f9e6', 765, 405, 120, 'bob']] },
      { v: 'b', t: '「ワン！」 「はい、 ワンです！」', say: 'ワン！はい、ワンです！', en: 'Then the dog brings One. "Woof!" "Yes, I\'m One!" (wan is both a dog\'s bark and how One\'s name sounds)', dog: [480, 388], one: [555, 'bob', 454], cam: [600, 1.2] }
    ],
    q: { t: 'いぬ^は なにが すきですか？', a: '26bd', o: [['1f34e', 'りんご'], ['1f4d6', 'ほん'], ['26bd', 'ボール']] },
    talk: { ask: 'どんな どうぶつが すき？', say: 'どんな動物が好き？', frame: '＿＿＿が すき！', en: 'What animal do you like?' } },

  { id: 'bike', title: 'きいろい バイク', pic: 'bike', kanji: '黄', bg: 'park', en: 'The yellow push bike (no pedals)',
    pages: [
      { t: 'Tちゃんの バイクです。 {黄色|きいろ}いよ！', say: 'ティーちゃんの、バイクです。黄色いよ！', en: "This is T-chan's bike. It's yellow!", who: ['point', 340], props: [['bike', 560, 290, 290]] },
      { mood: 'kiri', t: 'あしで けって、 ビューン！', say: '足で、けって、ビューン！', en: 'Kick with your feet and... zoom!', who: ['point', 520, 'walk', 'bike'], top: [['dash', 230, 330, 150, 'side']] },
      { mood: 'waku', t: 'かめさんを ぬいた！ はやい！', say: '亀さんを、ぬいた！速い！', en: 'He passed the turtle! So fast!', who: ['point', 700, 'walk', 'bike'], props: [['1f422', 330, 470, 92, 'side', 1]], top: [['dash', 440, 330, 130, 'side']] },
      { mood: 'waku', t: 'いぬさんも ぬいた！ はやい、 はやい！', say: '犬さんも、ぬいた！速い、速い！', en: 'He passed the dog too! So, so fast!', who: ['point', 860, 'walk', 'bike'], dog: [330, 390, 'run'] },
      { mood: 'oh', t: 'あれ？ いちごさんに ぬかれた！', say: 'あれ？いちごさんに、ぬかれた！', en: 'Huh? Ichigo-san passed us!', who: ['point', 340, 'walk', 'bike'], props: [['board', 748, 410, 150, 'side']], ichigo: [820, 'side', 512, .36], top: [['dash', 600, 440, 110, 'side']] },
      { mood: 'komaru', t: '「まってー！」 いちごさん^は とまらない！', say: '待ってー！いちごさんは、止まらない！', en: '"Wait!" Ichigo-san will not stop!', who: ['cheer', 260, 'run'], props: [['board', 888, 410, 150, 'side']], ichigo: [960, 'side', 512, .36], top: [['dash', 740, 440, 110, 'side']] },
      { mood: 'haha', t: 'ゴール！ いちごさんが {一|いち}ばん！', say: 'ゴール！いちごさんが、一番！', en: 'Finish! Ichigo-san came first!', who: ['cheer', 300, 'jump'], close: 0, props: [['1f3c1', 860, 250, 280, 'swing'], ['board', 612, 352, 236]], ichigo: [730, 'bob', 508, .6], top: [['1f3c6', 640, 270, 110, 'hop']] }
    ],
    q: { t: 'だれが {一|いち}ばん？', a: 'ichigo', o: [['1f422', 'かめ'], ['ichigo', 'いちごさん'], ['1f415', 'いぬ']] },
    talk: { ask: 'バイクで どこに いきたい？', say: 'バイクで、どこに行きたい？', frame: '＿＿＿に いきたい！', en: 'Where do you want to go on your bike? (こうえん, うみ, おみせ...)' } },

  { id: 'sakkaa', title: 'サッカー だいすき', pic: '26bd', kanji: '足', bg: 'pitch', en: 'I love soccer',
    pages: [
      { mood: 'kiri', t: '{七|なな}ばん、 Tです！ いくぞー！', say: '七番、ティーちゃんです！行くぞー！', en: "I'm T-chan, number seven! Here we go!", look: { wear: 'soccer' }, who: ['cheer', 380, 'jump'], props: [['26bd', 600, 460, 90, 'hop']] },
      { mood: 'kiri', t: '{右|みぎ}の {足|あし}で、 ポーン！', say: '右の足で、ポーン！', en: 'With my right foot, boing!', look: { wear: 'soccer' }, who: ['point', 320, 'walk'], props: [['26bd', 740, 270, 100, 'fly']] },
      { mood: 'komaru', t: 'ボール^は {左|ひだり}へ コロコロ。 まってー！', say: 'ボールは、左へコロコロ。待ってー！', en: 'The ball rolls to the left. Wait!', look: { wear: 'soccer' }, who: ['run', 760, 'walk'], props: [['26bd', 300, 460, 90, 'side'], ['dash', 430, 440, 120, 'side']] },
      { mood: 'oh', t: 'あれ？ ボールに {足|あし}が ある！', say: 'あれ？ボールに、足がある！', en: 'Huh? The ball has legs!', look: { wear: 'soccer' }, who: ['point', 380], ichigo: [700, 'side', 556, .62], top: [['26bd', 684, 412, 140, 'side']], cam: [540, 1.25] },
      { t: '「わたし^は ボールじゃ ないよ！」', say: '私は、ボールじゃないよ！', en: '"I\'m not a ball!" says Ichigo-san.', close: 1, ichigo: [430, 250, 1.15, 'shiver'], props: [['26bd', 850, 420, 130, 'hop']] },
      { mood: 'kiri', t: 'キーパー^は ワンです。 「こい！」', say: 'キーパーは、ワンです。来い！', en: 'One is the goalkeeper. "Come on!"', look: { wear: 'soccer' }, who: ['down', 260], extra: 'goal', one: [880, 'hop', 556, .5], props: [['26bd', 400, 460, 90, 'side']] },
      { mood: 'haha', t: 'シュート！ ワンも いっしょに ゴール！', say: 'シュート！ワンも、一緒にゴール！', en: 'Shoot! One goes into the goal along with the ball!', look: { wear: 'soccer' }, who: ['cheer', 300, 'jump'], extra: 'goal', one: [900, 'rattle', 440, .6], top: [['26bd', 850, 390, 90, 'rattle'], ['dash', 560, 390, 170, 'side']] }
    ],
    q: { t: 'キーパー^は だれ？', a: 'one', o: [['one', 'ワン'], ['ichigo', 'いちごさん'], ['1f415', 'いぬ']] },
    talk: { ask: 'どっちの あしで ける？', say: 'どっちの足で蹴る？', frame: '＿＿＿の あしで ける！', en: 'Which foot do you kick with? (みぎ or ひだり)' } },

  { id: 'zoo', title: 'どうぶつえん', pic: '1f418', kanji: '鳥', bg: 'savanna', en: 'The zoo',
    pages: [
      { mood: 'waku', t: 'どうぶつえんに きました！', say: '動物園に、来ました！', en: 'We came to the zoo!', bg: 'park', who: ['cheer', 330, 'jump'], props: [['1f418', 570, 330, 210, 'side'], ['1f992', 800, 260, 270, 'bob']] },
      { mood: 'oh', t: 'ぞうさん^は はなが ながい！', say: '象さんは、鼻が長い！', en: 'The elephant has a long nose!', who: ['point', 300], props: [['1f418', 640, 200, 330, 'side']] },
      { mood: 'samui', t: 'パオーン！ {水|みず}を かけられた！', say: 'パオーン！水を、かけられた！', en: 'Paooon! It sprayed water on T-chan! (Paoon is the Japanese elephant sound.)', who: ['cheer', 300, 'shiver'], props: [['1f418', 700, 200, 330, 'hop']], top: [['1f4a7', 240, 170, 80, 'float'], ['1f4a7', 350, 200, 70, 'float'], ['1f4a7', 520, 230, 80, 'float'], ['1f4a7', 600, 300, 60, 'float'], ['1f4a7', 180, 280, 60, 'float']] },
      { mood: 'haha', t: 'さるさんが まねを します。 「ウキー！」', say: 'お猿さんが、まねをします。ウキー！', en: 'The monkeys copy T-chan. "Ooh-ooh!"', bg: 'park', who: ['cheer', 300, 'jump'], props: [['1f412', 540, 370, 170, 'hop'], ['1f412', 730, 370, 170, 'hop'], ['1f412', 920, 370, 170, 'hop']] },
      { t: '{鳥|とり}さんも まねを します。 「ウキー！」', say: '鳥さんも、まねをします。ウキー！', en: 'The parrot copies the monkeys. "Ooh-ooh!" (That is not a bird sound!)', bg: 'park', who: ['wave', 300], props: [['1f99c', 640, 250, 270, 'hop']] },
      { mood: 'hate', t: 'かめさんが {三|さん}びき。 あれ？ もう {一|いっ}ぴき！', say: '亀さんが、三匹。あれ？もう一匹！', en: 'Three turtles. Huh? One more!', bg: 'park', who: ['point', 440], props: [['1f422', 570, 490, 72], ['1f422', 660, 490, 72], ['1f422', 840, 490, 72]], ichigo: [748, 'bob'], cam: [650, 1.2] },
      { mood: 'haha', t: '「かえるよ！」 みんな ついて きた！', say: '帰るよ！みんな、ついて来た！', en: '"Time to go home!" And all the turtles followed!', bg: 'park', who: ['wave', 810, 'walk'], ichigo: [665, 'side'], props: [['1f422', 570, 490, 72, 'side', 1], ['1f422', 470, 490, 72, 'side', 1], ['1f422', 370, 490, 72, 'side', 1]], cam: [620, 1.2] }
    ],
    q: { t: 'はなが ながいの^は だれ？', a: '1f418', o: [['1f418', 'ぞう'], ['1f412', 'さる'], ['1f422', 'かめ']] },
    talk: { ask: 'どうぶつの まねを して！ なにに なる？', say: '動物の、まねをして！何になる？', frame: '＿＿＿に なる！', en: 'Which animal will you be? Act it out and let the others guess (ぞう, さる, かえる...)' } },

  { id: 'kyouryuu', title: 'はらぺこ きょうりゅう', pic: '1f996', kanji: '石', bg: 'dino', en: 'The hungry dinosaur',
    pages: [
      { t: 'きょうりゅうの くにに きました。', say: '恐竜の国に、来ました。', en: 'T-chan came to dinosaur land.', who: ['wave', 380, 'talk'], props: [['1f995', 700, 250, 290, 'side']] },
      { mood: 'hate', t: '大きい {石|いし}？ いいえ、 たまごです！', say: '大きい石？いいえ、卵です！', en: "A big stone? No, it's an egg!", who: ['point', 380], props: [['1f95a', 640, 370, 190, 'wob']] },
      { mood: 'samui', t: '「ガオー！」 ティラノサウルスだ！', say: 'ガオー！ティラノサウルスだ！', en: '"ROAR!" It\'s a T. rex!', who: ['cheer', 300], props: [['1f996', 660, 200, 360, 'hop']] },
      { mood: 'komaru', t: '「おなかが すいたよ…」 えーん、 えーん。', say: 'お腹がすいたよ。えーん、えーん。', en: '"I\'m so hungry..." Boo hoo.', who: ['down', 300], props: [['1f996', 660, 200, 360, 'side']], top: [['1f4a7', 720, 330, 60, 'drop'], ['1f4a7', 660, 340, 50, 'drop']] },
      { t: '「おにぎりを どうぞ！」', say: 'おにぎりを、どうぞ！', en: '"Have a rice ball!"', who: ['point', 300], props: [['1f996', 660, 200, 360, 'side'], ['1f359', 500, 420, 120, 'hop']] },
      { mood: 'oh', t: 'あれ？ 手が みじかい！ とどかない！', say: 'あれ？手が短い！届かない！', en: "Huh? His arms are too short! He can't reach!", who: ['cheer', 300], props: [['1f996', 660, 200, 360, 'wob'], ['1f359', 540, 440, 110, '']] },
      { mood: 'haha', t: '「あーん！」 ぱくっ！ 「おいしい、 ガオー！」', say: 'あーん！ぱくっ！おいしい、ガオー！', en: '"Open wide!" Chomp! "Yummy, ROAR!"', who: ['point', 380], props: [['1f996', 660, 200, 360, 'hop'], ['1f359', 545, 330, 90, 'float']] },
      { mood: 'oh', t: 'たまごが パカッ！ 中^は… いちごさん！？', say: '卵がパカッ！中は…いちごさん？', en: 'The egg cracks open! Inside is... Ichigo-san!?', who: ['cheer', 330], extra: 'kara', ichigo: [690, 'hop', 505, .9], front: 'karaMae' }
    ],
    q: { t: 'きょうりゅう^は なにを たべた？', a: '1f359', o: [['1f95a', 'たまご'], ['1f359', 'おにぎり'], ['1faa8', 'いし']] },
    talk: { ask: 'どの きょうりゅうが すき？', say: 'どの恐竜が好き？', frame: '＿＿＿が すき！', en: 'Which dinosaur do you like?' } },

  { id: 'pan', title: 'パンやさん', pic: '1f35e', kanji: '三', bg: 'shop', en: 'The bakery',
    pages: [
      { mood: 'waku', t: 'いい におい！ パンやさんです。', say: 'いい匂い！パン屋さんです。', en: 'What a nice smell! It is the bakery.', who: ['cheer', 330], props: [['1f35e', 740, 340, 130], ['1f956', 900, 330, 140]] },
      { t: 'まるい パン。 ながい パン。', say: '丸いパン。長いパン。', en: 'Round bread. Long bread.', bread: 1, props: [['1f956', 680, 220, 260]] },
      { t: '「パンを {三|みっ}つ ください。」', say: 'パンを三つ、ください。', en: '"Three breads, please."', who: ['peace', 300, 'talk'], props: [['1f35e', 620, 340, 120], ['1f35e', 760, 340, 120], ['1f35e', 900, 340, 120]] },
      { t: '「はい、 どうぞ。」 「ありがとう！」', say: 'はい、どうぞ。ありがとう！', en: '"Here you are." "Thank you!"', who: ['wave', 300, 'talk'], clerk: 1, props: [['1f469-1f3fb', 790, 200, 170, 'bob']] },
      { v: 'b', t: '「この メロンパンも ください！」', say: 'このメロンパンも、ください！', en: '"This melon pan too, please!"', who: ['point', 490, 'talk'], extra: 'melon', props: [['1f35e', 740, 368, 74], ['1f956', 830, 366, 78]], cam: [640, 1.2] },
      { mood: 'oh', v: 'b', t: '「パンじゃ ないよ！」 いちごさんでした！', say: 'パンじゃないよ！いちごさんでした！', en: '"I\'m not bread!" It was Ichigo-san!', who: ['cheer', 490, 'jump'], ichigo: [650, 'hop', 440], props: [['1f35e', 740, 368, 74], ['1f956', 830, 366, 78]], cam: [640, 1.2] }
    ],
    q: { t: 'パンを いくつ かいましたか？', a: '1f35e*3', o: [['1f35e*1', 'ひとつ'], ['1f35e*2', 'ふたつ'], ['1f35e*3', 'みっつ']] },
    talk: { ask: 'なにを たべたい？', say: '何を食べたい？', frame: '＿＿＿を ください！', en: 'What do you want to eat?' } },

  { id: 'ryouri', title: 'おにぎりを つくろう', pic: '1f359', kanji: '手', bg: 'kitchen', en: 'Making rice balls',
    pages: [
      { t: '{手|て}を あらいます。 ごしごし。', say: '手を洗います。ごしごし。', en: 'T-chan washes hands. Scrub, scrub.', who: ['point', 330], extra: 'tap' },
      { t: 'ごはんに しおを ぱらぱら。', say: 'ご飯に、塩を、ぱらぱら。', en: 'Sprinkle salt on the rice.', who: ['point', 330], props: [['1f35a', 640, 300, 190], ['1f9c2', 880, 200, 120, 'swing']] },
      { mood: 'kiri', t: 'りょうてで にぎります。 ぎゅっ、 ぎゅっ！', say: '両手で握ります。ぎゅっ、ぎゅっ！', en: 'Press it with both hands. Squeeze, squeeze!', who: ['cheer', 330], extra: 'rice' },
      { mood: 'waku', t: 'さんかくの おにぎりが できました！', say: '三角のおにぎりが、できました！', en: 'A triangle rice ball is ready!', who: ['cheer', 330, 'jump'], props: [['1f359', 680, 230, 240, 'hop']] },
      { mood: 'oh', v: 'b', t: 'のりを ぺたっ！ あれ？ Tちゃんに ひげ！', say: '海苔を、ぺたっ！あれ？ティーちゃんに、ひげ！', en: 'Stick on the seaweed! Huh? T-chan has a moustache!', who: ['peace', 450, '', 'hige'], props: [['1f359', 690, 368, 100]], cam: [560, 1.2] },
      { v: 'b', t: 'いちごさんにも ひげ！', say: 'いちごさんにも、ひげ！', en: 'Ichigo-san has a moustache too!', close: 1, ichigo: [380, 150, 1.7, 'bob', 'hige'] },
      { mood: 'oishii', v: 'b', t: '「いただきます！」 ひげも もぐもぐ！', say: 'いただきます！ひげも、もぐもぐ！', en: '"Let\'s eat!" They munch the moustaches too!', who: ['cheer', 450, 'talk', 'hige'], ichigo: [590, 'hop', 468], props: [['1f359', 690, 398, 72], ['1f359', 780, 398, 72]], cam: [560, 1.2] }
    ],
    q: { t: 'なにを つくりましたか？', a: '1f359', o: [['1f370', 'ケーキ'], ['1f359', 'おにぎり'], ['1f35e', 'パン']] },
    talk: { ask: 'なにを つくりたい？', say: '何を作りたい？', frame: '＿＿＿を つくりたい！', en: 'What do you want to cook? A good one to ask while cooking together.' } },

  { id: 'oyatsu', title: 'おやつの じかん', pic: '1f353', kanji: '大', bg: 'park', en: 'Snack time',
    pages: [
      { mood: 'waku', t: 'おやつの じかんです。 やったー！', say: 'おやつの時間です。やったー！', en: "It's snack time. Hooray!", who: ['cheer', 320, 'jump'], props: [['1f369', 570, 420, 130, 'hop'], ['1f36a', 740, 420, 130, 'hop'], ['1f36e', 910, 420, 130, 'hop']] },
      { t: 'りんご、 バナナ、 ぶどう。 ぜんぶ すき！', say: 'りんご、バナナ、ぶどう。全部好き！', en: 'Apple, banana, grapes. I like them all!', who: ['cheer', 300], props: [['1f34e', 540, 400, 150, 'bob'], ['1f34c', 740, 400, 150, 'bob'], ['1f347', 940, 400, 150, 'bob']] },
      { mood: 'oishii', t: '{大|おお}きい すいか！ もぐもぐ。', say: '大きいすいか！もぐもぐ。', en: 'A big watermelon! Munch, munch.', who: ['cheer', 300], props: [['1f349', 580, 190, 360, 'side']] },
      { mood: 'oishii', t: '{小|ちい}さい いちご！ あーん！', say: '小さい、いちご！あーん！', en: 'A small strawberry! Open wide!', who: ['point', 400], props: [['1f353', 590, 415, 70, 'bob']], cam: [480, 1.25] },
      { t: '「いちごさんも あーん！」 「えっ？」', say: 'いちごさんも、あーん！えっ？', en: '"Ichigo-san, open wide too!" "What?" (Ichigo means strawberry, so it sounds like he might be eaten!)', who: ['point', 400], ichigo: [640, 'shiver'], cam: [480, 1.25] },
      { mood: 'oh', t: '「わたしを たべないで！」 ぴゅーん！', say: 'わたしを、食べないで！ぴゅーん！', en: '"Don\'t eat me!" Zoom! (He runs away.)', who: ['wave', 300], ichigo: [900, 'run', 556, .5], top: [['dash', 640, 420, 130, 'side']] },
      { t: 'いちごさんが いちごを ぜんぶ たべた！', say: 'いちごさんが、いちごを、全部食べた！', en: 'Ichigo-san ate all the strawberries!', close: 1, ichigo: [430, 250, 1.15, 'puff'], props: [['1f353', 300, 470, 80, 'hop'], ['1f353', 860, 470, 80, 'hop']] }
    ],
    q: { t: 'いちごさん^は なにを たべた？', a: '1f353', o: [['1f349', 'すいか'], ['1f34c', 'バナナ'], ['1f353', 'いちご']] },
    talk: { ask: 'おやつ^は なにが いい？', say: 'おやつは、何がいい？', frame: '＿＿＿が いい！', en: 'What would you like for a snack? (バナナ, クッキー, おせんべい...)' } },

  { id: 'yama', title: 'やまのぼり', pic: '26f0', kanji: '山', bg: 'mountain', en: 'Climbing a mountain',
    pages: [
      { t: 'きょう^は {山|やま}に のぼります。', say: '今日は、山に登ります。', en: 'Today we climb a mountain.', who: ['point', 330], props: [] },
      { mood: 'kiri', t: 'いち、 に！ いち、 に！', say: 'いち、に！いち、に！', en: 'One, two! One, two!', who: ['cheer', 520, 'walk'], props: [['1f332', 180, 270, 200], ['1f332', 900, 290, 180]] },
      { t: '「やっほー！」', say: 'やっほー！', en: '"Yoo-hoo!"', bg: 'peak', who: ['cheer', 520, 'talk'] },
      { mood: 'oh', t: '{山|やま}も いいました。 「やっほー！」', say: '山も言いました。やっほー！', en: 'The mountain said it too. "Yoo-hoo!"', bg: 'peak', face: 1, who: ['wave', 250] },
      { mood: 'komaru', v: 'b', t: '「おなか すいた！」', say: 'おなか、すいた！', en: '"I\'m hungry!"', bg: 'peak', who: ['cheer', 480, 'talk'], ichigo: [600, 'bob'] },
      { mood: 'oh', v: 'b', t: '{山|やま}も いいました。 「わたしも！」', say: '山も言いました。私も！', en: 'The mountain said, "Me too!" (An echo should only copy you.)', bg: 'peak', face: 1, who: ['wave', 250], ichigo: [380, 'hop'] },
      { mood: 'waku', v: 'b', t: '{山|やま}に おにぎり。 「あーん！」', say: '山に、おにぎり。あーん！', en: 'A rice ball for the mountain. "Aaah!"', bg: 'peak', face: 1, who: ['cheer', 330, 'jump'], ichigo: [460, 'bob'], top: [['1f359', 640, 330, 110, 'fly']] }
    ],
    q: { t: 'どこに いきましたか？', a: '26f0', o: [['26f0', 'やま'], ['1f689', 'えき'], ['1f3ea', 'コンビニ']] },
    talk: { ask: 'そとで なにを して あそぶ？', say: '外で、何をして遊ぶ？', frame: '＿＿＿を して あそぶ！', en: 'What do you play outside?' } },

  { id: 'tenki', title: 'きょうの てんき', pic: '1f324', kanji: '天', bg: 'park', en: "Today's weather",
    pages: [
      { t: 'はれです。 いい {天気|てんき}！ おさんぽ！', say: '晴れです。いい天気！お散歩！', en: "It's sunny. Lovely weather! Time for a walk!", who: ['cheer', 380], one: [640, 'hop'] },
      { mood: 'hate', bg: 'kumori', t: 'あれ？ くもが いっぱい。 くもりです。', say: 'あれ？雲がいっぱい。曇りです。', en: "Huh? Lots of clouds. It's cloudy.", who: ['point', 380], one: [640, ''] },
      { mood: 'waku', bg: 'kumori', t: '{雨|あめ}です。 ザーザー！ かえる^は にこにこ。', say: '雨です。ザーザー！かえるは、にこにこ。', en: "It's raining. Splish splash! The frog is all smiles.", who: ['raise', 400], props: [['1f438', 800, 420, 140, 'hop']], top: [['2602', 418, 100, 210, 'bob']], front: 'ame' },
      { mood: 'oh', bg: 'kumori', t: 'かぜが ビュービュー！ いちごさんが とんだ！', say: '風がビュービュー！いちごさんが、飛んだ！', en: 'Whoosh goes the wind! Ichigo-san is flying!', who: ['cheer', 330], ichigo: [720, 'float', 330, .8], top: [['2602', 700, 60, 200, 'float'], ['dash', 440, 200, 150, 'side'], ['dash', 960, 330, 150, 'side']] },
      { mood: 'samui', bg: 'arashi', t: 'ゴロゴロ、 ドーン！ 「おへそを かくして！」', say: 'ゴロゴロ、ドーン！おへそを隠して！', en: 'Rumble, BOOM! "Hide your belly button!" (In Japan, the thunder god is said to steal belly buttons.)', who: ['run', 380, ''], one: [660, 'hop'], props: [['26a1', 860, 120, 190, 'float']], front: 'ame' },
      { mood: 'haha', bg: 'arashi', t: '「ぼく、 おへそが ない！ へいき！」', say: '僕、おへそがない！平気！', en: '"I have no belly button! I\'m fine!" says One.', who: ['run', 380, ''], one: [600, 'hop'], cam: [500, 1.45] },
      { mood: 'waku', t: '{雨|あめ}が やんだ。 にじです！ 「ただいま！」', say: '雨がやんだ。虹です！ただいま！', en: 'The rain stopped. A rainbow! "I\'m home!" says Ichigo-san.', who: ['cheer', 330], one: [500, 'hop'], extra: 'niji', ichigo: [760, 'float', 450, .8], top: [['2602', 740, 180, 200, 'float']] }
    ],
    q: { t: 'なんで とんだ？', a: '1f32c', o: [['1f32c', 'かぜ'], ['1f438', 'かえる'], ['2744', 'ゆき']] },
    talk: { ask: 'きょうの てんき^は？', say: '今日の天気は？', frame: 'きょう^は ＿＿＿です！', en: 'Look out of the window together. What is the weather today?' } },

  { id: 'tairu', title: 'タイルの おしろ', pic: 't-ouchi', kanji: '中', bg: 'room', en: 'The magnet-tile castle',
    pages: [
      { t: 'じしゃくの タイルです。 カチッ！ くっついた！', say: '磁石のタイルです。カチッ！くっついた！', en: 'Magnet tiles. Click! They stick together!', who: ['cheer', 330], extra: 'tFutatsu' },
      { mood: 'waku', t: 'しかくと さんかくで、 おうちが できた！', say: '四角と三角で、おうちができた！', en: 'Squares and triangles make a house!', who: ['cheer', 330, 'jump'], extra: 'tOuchi' },
      { mood: 'kiri', t: 'もっと、 もっと！ 大きい おしろです！', say: 'もっと、もっと！大きいお城です！', en: 'More, more! A big castle!', who: ['point', 330], extra: 'tOshiro' },
      { mood: 'hate', t: 'いちごさん^は どこ？ あ、 おしろの {中|なか}！', say: 'いちごさんは、どこ？あ、お城の中！', en: 'Where is Ichigo-san? Oh, inside the castle!', who: ['point', 330], ichigo: [728, 'side', 552, .62], front: 'tOshiro' },
      { mood: 'oh', t: 'あれ？ おしろが あるいた！', say: 'あれ？お城が、歩いた！', en: 'Huh? The castle is walking!', who: ['cheer', 300], ichigo: [728, 'walks', 556, .62], front: 'tAruku', top: [['dash', 560, 430, 100, 'side']] },
      { mood: 'komaru', t: '「まってー！ ぼくの おしろ！」 のそ、 のそ…', say: '待ってー！ぼくのお城！のそ、のそ…', en: '"Wait! That\'s my castle!" Plod, plod...', who: ['run', 380, 'walk'], ichigo: [728, 'walks', 556, .62], front: 'tAruku' },
      { t: '「わたしの あたらしい おうち！」', say: '私の、新しいおうち！', en: '"My new house!" says Ichigo-san.', ichigo: [728, 'hop', 556, .62], front: 'tHop', cam: [800, 1.35] }
    ],
    q: { t: 'おしろの なかに だれが いた？', a: 'ichigo', o: [['ichigo', 'いちごさん'], ['one', 'ワン'], ['1f408', 'ねこ']] },
    talk: { ask: 'タイルで なにを つくる？', say: 'タイルで、何を作る？', frame: '＿＿＿を つくる！', en: 'What would you build with magnet tiles?' } },

  { id: 'tsuki', title: 'つきの うさぎ', pic: '1f407', kanji: '月', bg: 'night', en: 'The rabbit on the moon',
    pages: [
      { mood: 'nemui', t: 'よるに なりました。', say: '夜になりました。', en: 'Night has come.', who: ['down', 340], props: [['1f3e0', 700, 310, 210]] },
      { mood: 'oh', t: 'まるい {月|つき}が でて います。', say: '丸い月が、出ています。', en: 'A round moon is out.', who: ['point', 330], props: [['1f315', 780, 150, 220, 'float']] },
      { t: 'ロケットで しゅっぱつ！', say: 'ロケットで、出発！', en: 'Off we go in a rocket!', props: [['1f680', 470, 150, 280, 'fly'], ['1f315', 930, 190, 130]] },
      { t: '{月|つき}に うさぎさんが いました。', say: '月に、うさぎさんがいました。', en: 'There was a rabbit on the moon.', bg: 'moon', who: ['wave', 300], props: [['1f407', 700, 340, 210, 'hop']] },
      { t: '「おもちを どうぞ！」 ぺったん、 ぺったん。', say: 'お餅を、どうぞ！ぺったん、ぺったん。', en: '"Have some mochi!" Pound, pound.', bg: 'moon', who: ['cheer', 300], mochi: 1, props: [['1f407', 820, 310, 200, 'hop']] },
      { mood: 'oh', v: 'b', t: 'いちごさん、 たべすぎ！ ぷくーっ！', say: 'いちごさん、食べ過ぎ！ぷくーっ！', en: 'Ichigo-san ate too much! Pooof!', bg: 'moon', who: ['wave', 250], ichigo: [400, 'puff', 556, 1], props: [['1f407', 860, 340, 190, 'hop']] },
      { mood: 'haha', v: 'b', t: 'ふわふわ。 いちごさんが とんだ！', say: 'ふわふわ。いちごさんが、飛んだ！', en: 'Up, up and away. Ichigo-san is flying!', bg: 'moon', who: ['cheer', 280, 'jump'], ichigo: [480, 'fly', 340, .9], props: [['1f407', 900, 350, 190, 'hop']] }
    ],
    q: { t: 'つきに だれが いましたか？', a: '1f407', o: [['1f43b', 'くまさん'], ['1f407', 'うさぎさん'], ['1f980', 'かにさん']] },
    talk: { ask: 'ロケットで どこに いく？', say: 'ロケットで、どこに行く？', frame: 'ロケットで ＿＿＿に いく！', en: 'Where will you go by rocket?' } },

  { id: 'tokei', title: 'いま なんじ？', pic: 'tokei', kanji: '三', bg: 'room', en: 'What time is it?',
    pages: [
      { t: '「いま なんじ？」 {七|しち}じです。 「おはよう！」', say: '今、何時？七時です。おはよう！', en: '"What time is it?" It\'s seven o\'clock. "Good morning!"', who: ['wave', 330, 'talk'], clock: [800, 290, 150, 7, 0], props: [['2600', 1010, 40, 130, 'float']] },
      { mood: 'oishii', t: '{十二|じゅうに}じです。 おひるごはん！ もぐもぐ。', say: '十二時です。お昼ごはん！もぐもぐ。', en: "It's twelve o'clock. Lunch! Munch, munch.", who: ['cheer', 330], clock: [800, 290, 150, 12, 0], props: [['1f359', 520, 420, 130, 'hop']] },
      { mood: 'waku', t: '{三|さん}じです。 おやつ！ やったー！', say: '三時です。おやつ！やったー！', en: "It's three o'clock. Snack time! Hooray!", who: ['cheer', 330, 'jump'], clock: [800, 290, 150, 3, 0], props: [['1f369', 520, 430, 120, 'hop']] },
      { mood: 'oh', t: 'あれ？ また {三|さん}じ？ おやつ！', say: 'あれ？また三時？おやつ！', en: "Huh? Three o'clock again? Snack time!", who: ['cheer', 330], clock: [800, 290, 150, 3, 0], props: [['1f369', 480, 440, 110, ''], ['1f36e', 580, 430, 120, 'hop']] },
      { mood: 'hate', t: 'また {三|さん}じ！？ とけいが へんです。', say: 'また三時？時計が、変です。', en: "Three o'clock AGAIN!? This clock is strange.", who: ['point', 330], clock: [800, 290, 150, 3, 0], props: [['1f369', 440, 440, 110, ''], ['1f36e', 540, 430, 120, ''], ['1f366', 640, 420, 130, 'hop']] },
      { mood: 'oh', t: 'いちごさんが はりを まわして いた！', say: 'いちごさんが、針を回していた！', en: 'Ichigo-san was turning the hands!', who: ['point', 330], clock: [800, 390, 165, 3, 0, 1], ichigo: [728, 'side', 232, .62], cam: [600, 1.02] },
      { mood: 'haha', t: '「おやつ、 もっと！」 「もう おしまい！」', say: 'おやつ、もっと！もう、おしまい！', en: '"More snacks!" "No more!"', who: ['cheer', 330, 'talk'], clock: [800, 390, 165, 6, 0], ichigo: [728, 'hop', 232, .62], props: [['1f369', 560, 450, 100, '']] }
    ],
    q: { t: 'おやつ^は なんじ？', a: 'tokei', o: [['tokei', 'さんじ'], ['tokei7', 'しちじ'], ['tokei12', 'じゅうにじ']] },
    talk: { ask: 'なんじに ねる？', say: '何時に寝る？', frame: '＿＿＿じに ねる！', en: 'What time do you go to bed? (Look at a real clock together.)' } },

  { id: 'jump', title: 'ジャンプの くに', pic: '1fa99', kanji: '右', bg: 'jump', en: 'Jump Land',
    pages: [
      { mood: 'waku', t: 'ジャンプの くにに つきました！', say: 'ジャンプの国に、着きました！', en: 'T-chan arrived in Jump Land!', who: ['wave', 330], props: [['1fa99', 620, 260, 80, 'float'], ['1fa99', 740, 220, 80, 'float'], ['1fa99', 860, 260, 80, 'float']] },
      { mood: 'haha', t: 'ぴょん！ コインを とりました。', say: 'ぴょん！コインを取りました。', en: 'Boing! T-chan got a coin.', who: ['cheer', 560, 'jump'], props: [['1fa99', 690, 230, 110, 'float']] },
      { mood: 'kiri', v: 'b', t: '「{右|みぎ}に いこう！」 ダッシュ！', say: '右に行こう！ダッシュ！', en: '"Let\'s go right!" Dash!', who: ['point', 400, 'talk'], one: [540, 'hop'], op: [['→', 820, 400]] },
      { mood: 'hate', v: 'b', t: 'あれ？ そっち^は {左|ひだり}です！', say: 'あれ？そっちは、左です！', en: 'Huh? That way is left! (T-chan is running the wrong way.)', who: ['point', 300, 'walk'], flip: 1, one: [560, 'hop'], op: [['→', 820, 400]] },
      { mood: 'kiri', t: 'はしごを のぼります。', say: 'はしごを登ります。', en: 'T-chan climbs the ladder.', who: ['point', 480, 'walk'], extra: 'ladder', props: [['2b50', 880, 135, 85, 'float']] },
      { mood: 'oh', v: 'b', t: 'ゴール！ あれ？ ワンが いちばん！', say: 'ゴール！あれ？ワンが、一番！', en: 'Goal! Huh? One got there first! (He is sitting on top of the pole.)', who: ['cheer', 380, 'jump'], extra: 'flag', one: [745, 'bob', 186] }
    ],
    q: { t: 'なにを とりましたか？', a: '1fa99', o: [['1f34e', 'りんご'], ['1fa99', 'コイン'], ['1f4d6', 'ほん']] },
    talk: { ask: 'どんな ゲームが すき？', say: 'どんなゲームが好き？', frame: '＿＿＿の ゲームが すき！', en: 'What kind of game do you like?' } },

  { id: 'hiiroo', title: 'ヒーロー Tちゃん', pic: '1f4aa-1f3fb', kanji: '空', bg: 'city', en: 'T-chan the superhero',
    pages: [
      { mood: 'kiri', t: 'マスクと マントで、 へんしん！', say: 'マスクとマントで、変身！', en: 'With a mask and a cape, transform!', look: { head: 'masuku', extra: 'manto' }, who: ['star', 420], props: [['2b50', 220, 180, 80, 'float'], ['2b50', 620, 160, 100, 'float'], ['2b50', 700, 380, 70, 'float']] },
      { mood: 'kiri', t: 'ヒーロー Tちゃん、 さんじょう！', say: 'ヒーロー、ティーちゃん、参上！', en: 'T-chan the hero is here!', look: { head: 'masuku', extra: 'manto' }, who: ['raise', 420, 'talk'], cam: [505, 1.2] },
      { mood: 'kiri', t: '{力|ちから}が つよい！ {車|くるま}も もてる！', say: '力が強い！車も持てる！', en: "He's strong! He can even lift a car!", look: { head: 'masuku', extra: 'manto' }, who: ['cheer', 440], lift: 30, top: [['1f697', 280, -30, 310, 'float']] },
      { mood: 'tere', t: '…おもちゃの {車|くるま}でした。', say: '…おもちゃの車でした。', en: '...It was a toy car.', bg: 'room', look: { head: 'masuku', extra: 'manto' }, who: ['point', 440, '', 'smile'], props: [['1f697', 620, 480, 70, 'side'], ['1f9f8', 860, 400, 140, '']] },
      { mood: 'oh', t: '「たすけて！」 いちごさんが {木|き}の {上|うえ}に！', say: '助けて！いちごさんが、木の上に！', en: '"Help!" Ichigo-san is up in a tree!', bg: 'park', look: { head: 'masuku', extra: 'manto' }, who: ['point', 330], extra: 'ooki', ichigo: [820, 'shiver', 246, .45] },
      { mood: 'kiri', t: '{空|そら}を とぶぞ！ びゅーん！', say: '空を飛ぶぞ！びゅーん！', en: "I'll fly through the sky! Whoosh!", look: { head: 'masuku', extra: 'manto' }, who: ['raise', 560, 'wiggle'], lift: -110, tilt: 52, top: [['dash', 230, 250, 150, 'side']] },
      { mood: 'oh', t: 'あれ？ とんで いない。 ワンの {上|うえ}だ！', say: 'あれ？飛んでいない。ワンの上だ！', en: "Huh? He isn't flying. He's standing on One!", bg: 'park', look: { head: 'masuku', extra: 'manto' }, who: ['raise', 520], lift: -80, extra: 'ooki', one: [473, 'shiver', 556, .42], ichigo: [720, 'side', 330, .45] },
      { mood: 'tere', t: '「ありがとう、 ヒーロー！」 「ワン、 おもい…」', say: 'ありがとう、ヒーロー！ワン、重い…', en: '"Thank you, hero!" "One: So heavy..."', bg: 'park', look: { head: 'masuku', extra: 'manto' }, who: ['raise', 520, 'talk'], lift: -80, extra: 'ooki', one: [473, 'rattle', 556, .42], ichigo: [700, 'hop'], top: [['1f4a6', 560, 460, 60, 'float']] }
    ],
    q: { t: 'ヒーロー^は だれを たすけた？', a: 'ichigo', o: [['ichigo', 'いちごさん'], ['1f408', 'ねこ'], ['1f427', 'ペンギン']] },
    talk: { ask: 'どんな ヒーローに なりたい？', say: 'どんなヒーローになりたい？', frame: '＿＿＿ ヒーローに なりたい！', en: 'What kind of hero do you want to be? (つよい, はやい, やさしい...)' } },

  { id: 'yuki', title: 'ゆきの ひ', pic: '26c4', kanji: '木', bg: 'snow', en: 'A snowy day',
    pages: [
      { mood: 'oh', t: 'あさ おきたら、 ゆきでした。', say: '朝起きたら、雪でした。', en: 'When T-chan woke up, there was snow.', who: ['cheer', 420], props: [['1f3e0', 720, 280, 240]] },
      { mood: 'waku', t: 'まちも {木|き}も まっしろ！', say: '町も木も、真っ白！', en: 'The town and the trees are all white!', who: ['point', 330], props: [['1f3e0', 640, 320, 170], ['1f3e0', 960, 330, 150]] },
      { t: 'ゆきだるまを つくります。', say: '雪だるまを作ります。', en: 'T-chan makes a snowman.', who: ['point', 340, 'walk'], balls: 1 },
      { v: 'b', t: 'マフラーを あげました。', say: 'マフラーを、あげました。', en: 'T-chan gave it a scarf.', who: ['point', 330], props: [['26c4', 640, 260, 280], ['1f9e3', 960, 340, 100, 'float']] },
      { mood: 'oh', v: 'b', t: 'ゆきだるまが いいました。 「あつい！」', say: '雪だるまが言いました。暑い！', en: 'The snowman said, "I\'m hot!"', who: ['wave', 330], props: [['26c4', 640, 260, 280, 'side'], ['1f4a7', 610, 250, 60, 'float'], ['1f4a7', 880, 230, 70, 'float'], ['1f4a7', 930, 330, 50, 'float']] },
      { v: 'b', t: '「かきごおりを どうぞ！」', say: 'かき氷を、どうぞ！', en: '"Have some shaved ice!"', who: ['point', 370, 'talk'], props: [['26c4', 700, 260, 280, 'hop'], ['1f367', 520, 360, 130, 'float']] },
      { mood: 'samui', v: 'b', t: 'ゆきだるま^は にこにこ。 Tちゃん^は ぶるぶる！', say: '雪だるまは、にこにこ。ティーちゃんは、ぶるぶる！', en: 'The snowman is all smiles. T-chan is shivering!', who: ['cheer', 330, 'shiver'], ichigo: [470, 'bob'], props: [['26c4', 640, 260, 280, 'hop'], ['1f367', 940, 380, 120]] }
    ],
    q: { t: 'なにを つくりましたか？', a: '26c4', o: [['1f359', 'おにぎり'], ['1f370', 'ケーキ'], ['26c4', 'ゆきだるま']] },
    talk: { ask: 'ゆきで なにを して あそぶ？', say: '雪で、何をして遊ぶ？', frame: 'ゆきで ＿＿＿を する！', en: 'What will you play in the snow?' } },

  { id: 'kisetsu', title: 'はる なつ あき ふゆ', pic: '1f338', kanji: '花', bg: 'park', en: 'Spring, summer, autumn, winter',
    pages: [
      { t: 'はるです。 {花|はな}が さきました。', say: '春です。花が咲きました。', en: 'It is spring. The flowers are out.', who: ['cheer', 360], props: [['1f338', 600, 300, 120, 'float'], ['1f338', 760, 230, 150, 'float'], ['1f338', 900, 370, 110, 'float']] },
      { mood: 'komaru', t: 'なつです。 あつい、 あつい！', say: '夏です。暑い、暑い！', en: 'It is summer. So hot!', bg: 'beach', who: ['cheer', 380], props: [['1f4a7', 260, 230, 50, 'float'], ['1f4a7', 470, 240, 60, 'float'], ['1f349', 700, 400, 160]] },
      { t: '「ジャケットを ぬがないの？」 「ぬがない！」', say: 'ジャケットを、脱がないの？脱がない！', en: '"Aren\'t you taking off your jacket?" "Nope!"', bg: 'beach', who: ['peace', 520, 'talk'], one: [660, 'hop'], cam: [600, 1.2] },
      { mood: 'waku', t: 'あきです。 はっぱが いっぱい！', say: '秋です。葉っぱが、いっぱい！', en: 'It is autumn. Leaves everywhere!', who: ['cheer', 380, 'jump'], props: [['1f341', 560, 250, 100, 'swing'], ['1f341', 720, 330, 120, 'swing'], ['1f341', 870, 220, 90, 'swing'], ['1f383', 560, 420, 120]], top: [['1f341', 330, 165, 90, 'drop']] },
      { t: 'ふゆです。 {雪|ゆき}が ふって、 クリスマス！', say: '冬です。雪が降って、クリスマス！', en: 'It is winter. It is snowing, and it is Christmas!', bg: 'snow', who: ['cheer', 340], props: [['1f384', 600, 210, 330], ['1f381', 880, 420, 110, 'hop']] },
      { t: '「ほらね！ ジャケット、 あったかい！」', say: 'ほらね！ジャケット、あったかい！', en: '"See! My jacket is nice and warm!"', bg: 'snow', who: ['peace', 450, 'talk'], ichigo: [600, 'bob'], cam: [600, 1.2] },
      { mood: 'oh', t: 'あ！ サンタさんと おそろい！', say: 'あ！サンタさんと、おそろい！', en: 'Oh! He matches Santa! (Both wear red.)', bg: 'snow', who: ['cheer', 400, 'jump'], extra: 'santa' }
    ],
    q: { t: 'クリスマス^は いつですか？', a: '26c4', o: [['1f338', 'はる'], ['1f33b', 'なつ'], ['26c4', 'ふゆ']] },
    talk: { ask: 'どの きせつが すき？', say: 'どの季節が好き？', frame: '＿＿＿が すき！', en: 'Which season do you like? (はる, なつ, あき, ふゆ)' } },

  { id: 'sekai', title: 'せかい りょこう', pic: '1f30f', kanji: '海', bg: 'beach', en: 'A trip around the world',
    pages: [
      { t: 'ひこうきで {海|うみ}の うえを びゅーん！', say: '飛行機で、海の上を、びゅーん！', en: 'Whoosh! Over the sea in an airplane!', props: [['2708', 430, 190, 260, 'fly'], ['1f30f', 880, 240, 150, 'float']] },
      { mood: 'komaru', t: 'アフリカの ライオン。 「がおー！」', say: 'アフリカの、ライオン。がおー！', en: 'A lion in Africa. "Roar!"', bg: 'savanna', who: ['cheer', 320, 'shiver'], props: [['1f981', 680, 270, 250, 'hop']] },
      { mood: 'haha', t: 'オーストラリアの カンガルー。 ぴょん！', say: 'オーストラリアの、カンガルー。ぴょん！', en: 'A kangaroo in Australia. Boing!', bg: 'savanna', who: ['cheer', 320, 'jump'], props: [['1f998', 680, 240, 290, 'hop']] },
      { mood: 'hate', t: 'いちごさん^は？ ポケットの {中|なか}！', say: 'いちごさんは？ポケットの中！', en: 'Where is Ichigo-san? In the pouch!', bg: 'savanna', who: ['point', 330], props: [['1f998', 640, 170, 370]], ichigo: [752, 'bob', 412, .4] },
      { mood: 'samui', t: 'なんきょく^は さむい！ ペンギンが いっぱい！', say: '南極は、寒い！ペンギンが、いっぱい！', en: 'Antarctica is cold! So many penguins!', bg: 'ice', who: ['wave', 300, 'shiver'], props: [['1f427', 540, 360, 150, 'side'], ['1f427', 720, 370, 160, 'side'], ['1f427', 910, 360, 150, 'side']] },
      { t: 'おうちに かえりました。 「ただいま！」', say: 'おうちに帰りました。ただいま！', en: 'T-chan went home. "I\'m back!"', bg: 'room', who: ['wave', 360, 'talk'] },
      { mood: 'oh', t: '「ただいま！」 あれ？ ペンギンも いる！', say: 'ただいま！あれ？ペンギンも、いる！', en: '"I\'m back!" Huh? A penguin came home too!', bg: 'room', who: ['cheer', 360, 'jump'], props: [['1f427', 610, 380, 160, 'hop']] }
    ],
    q: { t: 'なんきょくに なにが いましたか？', a: '1f427', o: [['1f981', 'ライオン'], ['1f427', 'ペンギン'], ['1f998', 'カンガルー']] },
    talk: { ask: 'せかいの どこに いきたい？', say: '世界の、どこに行きたい？', frame: '＿＿＿に いきたい！', en: 'Where in the world do you want to go? (アジア, アフリカ, ヨーロッパ, なんきょく...)' } }
];

const LEVELS = [
  { name: 'みじかい ことば', en: 'Short words', words: [['いぬ', '1f415'], ['ねこ', '1f408'], ['かに', '1f980'], ['ほし', '2b50'], ['つき', '1f319'], ['くま', '1f43b'], ['うし', '1f404'], ['かさ', '2602']] },
  { name: 'ながい ことば', en: 'Longer words', words: [['りんご', '1f34e'], ['さかな', '1f41f'], ['うさぎ', '1f407'], ['くるま', '1f697'], ['たまご', '1f95a'], ['すいか', '1f349'], ['にわとり', '1f414'], ['おにぎり', '1f359']] },
  { name: 'ちいさい もじ', en: 'Tricky sounds: small っ ゃ ゅ ょ and long vowels', words: [['きっぷ', '1f3ab'], ['らっこ', '1f9a6'], ['おちゃ', '1f375'], ['でんしゃ', '1f683'], ['ひこうき', '2708'], ['きょうりゅう', '1f996'], ['ぎゅうにゅう', '1f95b'], ['しょうぼうしゃ', '1f692']] },
  { name: 'カタカナの ことば', en: 'Katakana words', words: [['バス', '1f68c'], ['パン', '1f35e'], ['トマト', '1f345'], ['バナナ', '1f34c'], ['ピアノ', '1f3b9'], ['ボール', '26bd'], ['ケーキ', '1f370'], ['ロケット', '1f680']] },
  { name: 'かたちの ことば', en: 'Shape words', free: 1, words: [['まる', 'maru'], ['さんかく', 'sankaku'], ['しかく', 'shikaku'], ['ながしかく', 'nagashikaku'], ['だえん', 'daen'], ['ハート', 'heart']] },
  { name: 'ばしょの ことば', en: 'Place words', free: 1, words: [['うえ', 'p-ue'], ['した', 'p-shita'], ['なか', 'p-naka'], ['まえ', 'p-mae'], ['うしろ', 'p-ushiro'], ['となり', 'p-tonari']] },
  { name: 'りょうりの ことば', en: 'Cooking words', free: 1, words: [['ごはん', '1f35a'], ['しお', '1f9c2'], ['にんじん', '1f955'], ['きゅうり', '1f952'], ['スプーン', '1f944'], ['フライパン', '1f373']] },
  { name: 'のりものの ことば', en: 'Trains and other vehicles', free: 1, words: [['しんかんせん', '1f685'], ['ちかてつ', '1f687'], ['ふね', '1f6a2'], ['じてんしゃ', '1f6b2'], ['トラック', '1f69a'], ['ヘリコプター', '1f681'], ['バイク', 'bike']] },
  { name: 'いろの ことば', en: 'Color words', free: 1, words: [['あか', 'c-aka'], ['あお', 'c-ao'], ['きいろ', 'c-kiiro'], ['みどり', 'c-midori'], ['オレンジ', 'c-orange'], ['むらさき', 'c-murasaki'], ['ピンク', 'c-pink'], ['ちゃいろ', 'c-chairo'], ['しろ', 'c-shiro'], ['くろ', 'c-kuro']] },
  { name: 'きせつの ことば', en: 'Seasons and holidays', free: 1, words: [['はる', '1f338'], ['なつ', '1f33b'], ['あき', '1f341'], ['ふゆ', '26c4'], ['クリスマス', '1f384'], ['おしょうがつ', '1f38d'], ['ひなまつり', '1f38e'], ['こいのぼり', '1f38f'], ['おつきみ', '1f391'], ['ハロウィン', '1f383']] },
  { name: 'せかいの ことば', en: 'Continents, each with something found there', free: 1, words: [['アジア', '1f43c'], ['アフリカ', '1f981'], ['ヨーロッパ', '1f3f0'], ['なんきょく', '1f427'], ['きたアメリカ', '1f5fd'], ['みなみアメリカ', '1f999'], ['オーストラリア', '1f998']] },
  { name: 'からだの ことば', en: 'Body words', free: 1, words: [['あたま', 'b-atama'], ['かた', 'b-kata'], ['おなか', 'b-onaka'], ['ひざ', 'b-hiza'], ['おしり', 'b-oshiri'], ['て', '270b'], ['あし', '1f9b6-1f3fb'], ['め', '1f440'], ['みみ', '1f442-1f3fb'], ['はな', '1f443-1f3fb'], ['くち', '1f444']] },
  { name: 'どうぶつの ことば', en: 'Animal words', free: 1, words: [['ぞう', '1f418'], ['きりん', '1f992'], ['さる', '1f412'], ['ぶた', '1f416'], ['うま', '1f40e'], ['ひつじ', '1f411'], ['かえる', '1f438'], ['とら', '1f405'], ['かめ', '1f422'], ['とり', '1f426'], ['ねずみ', '1f42d'], ['ゴリラ', '1f98d'], ['ライオン', '1f981'], ['ペンギン', '1f427']] },
  { name: 'おやつの ことば', en: 'Fruit and snack words', free: 1, words: [['いちご', '1f353'], ['ぶどう', '1f347'], ['もも', '1f351'], ['みかん', '1f34a'], ['メロン', '1f348'], ['すいか', '1f349'], ['りんご', '1f34e'], ['バナナ', '1f34c'], ['アイス', '1f366'], ['プリン', '1f36e'], ['チョコ', '1f36b'], ['クッキー', '1f36a'], ['ドーナツ', '1f369'], ['おせんべい', '1f358']] },
  { name: 'プールの ことば', en: 'Swimming words', free: 1, words: [['みず', '1f4a7'], ['うきわ', '1f6df'], ['あひる', '1f986'], ['いるか', '1f42c'], ['さかな', '1f420'], ['すいえい', '1f3ca-1f3fb'], ['ゴーグル', '1f97d']] },
  { name: 'サッカーの ことば', en: 'Soccer words', free: 1, words: [['くつ', '1f45f'], ['はた', '1f6a9'], ['あし', '1f9b6-1f3fb'], ['ボール', '26bd'], ['ゴール', '1f945'], ['メダル', '1f3c5'], ['トロフィー', '1f3c6']] },
  { name: 'おえかきの ことば', en: 'Drawing words', free: 1, words: [['え', '1f5bc'], ['ふで', '1f58c'], ['にじ', '1f308'], ['ねこ', '1f408'], ['えのぐ', '1f3a8'], ['えんぴつ', '270f'], ['クレヨン', '1f58d']] },
  { name: 'ヒーローの ことば', en: 'Hero words', free: 1, words: [['き', '1f333'], ['ほし', '2b50'], ['そら', '26c5'], ['くるま', '1f697'], ['ちから', '1f4aa-1f3fb'], ['ビル', '1f3e2'], ['ロケット', '1f680']] },
  { name: 'つくる ことば', en: 'Building words', free: 1, words: [['まる', 'maru'], ['いえ', '1f3e0'], ['しかく', 'shikaku'], ['つみき', 'cube'], ['おしろ', '1f3f0'], ['さんかく', 'sankaku'], ['じしゃく', '1f9f2']] },
  { name: 'じかんの ことば', en: 'Time words', free: 1, words: [['あさ', '2600'], ['よる', '1f319'], ['とけい', 'tokei'], ['ごはん', '1f35a'], ['おやつ', '1f369'], ['めざまし', '23f0'], ['はみがき', '1faa5']] },
  { name: 'きょうりゅうの ことば', en: 'Dinosaur words', free: 1, words: [['いし', '1faa8'], ['くさ', '1f33f'], ['ほね', '1f9b4'], ['たまご', '1f95a'], ['かざん', '1f30b'], ['あしあと', '1f43e'], ['きょうりゅう', '1f996']] },
  { name: 'てんきの ことば', en: 'Weather words', free: 1, words: [['はれ', '2600'], ['くもり', '2601'], ['あめ', '1f327'], ['ゆき', '1f328'], ['かぜ', '1f32c'], ['にじ', '1f308'], ['かさ', '2602'], ['かみなり', '1f329']] }
];
// What animals say in Japanese, for the sound game: [sound, name, picture].
const VOICES = [['ワンワン', 'いぬ', '1f415'], ['ニャーニャー', 'ねこ', '1f408'], ['モーモー', 'うし', '1f404'], ['ブーブー', 'ぶた', '1f416'], ['メーメー', 'ひつじ', '1f411'], ['ケロケロ', 'かえる', '1f438'], ['コケコッコー', 'にわとり', '1f414'], ['ガーガー', 'あひる', '1f986'], ['チューチュー', 'ねずみ', '1f42d'], ['ヒヒーン', 'うま', '1f40e'], ['パオーン', 'ぞう', '1f418'], ['ウキー', 'さる', '1f412'], ['ガオー', 'ライオン', '1f981']];
const NEED = 6; // words read in a level before the next one opens

const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ を ん',
  'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
// A word for every character on the charts: character:word:picture. Where no easy word starts with it, the character is inside or at the end.
// Empty means the character is hardly ever used. _ is a space.
const KANA_WORDS = Object.fromEntries((
  'あ:あひる:1f986 い:いぬ:1f415 う:うさぎ:1f407 え:えび:1f990 お:おにぎり:1f359 か:かに:1f980 き:きのこ:1f344 く:くるま:1f697 け:けいと:1f9f6 こ:ことり:1f426 さ:さかな:1f41f し:しんかんせん:1f685 す:すいか:1f349 せ:せっけん:1f9fc そ:そり:1f6f7 ' +
  'た:たまご:1f95a ち:ちかてつ:1f687 つ:つき:1f319 て:てがみ:2709 と:とけい:23f0 な:なべ:1f372 に:にわとり:1f414 ぬ:ぬいぐるみ:1f9f8 ね:ねこ:1f408 の:のこぎり:1fa9a は:はな:1f338 ひ:ひこうき:2708 ふ:ふね:1f6a2 へ:へび:1f40d ほ:ほし:2b50 ' +
  'ま:まど:1fa9f み:みかん:1f34a む:むし:1f41b め:めがね:1f453 も:もも:1f351 や:やま:26f0 ゆ:ゆきだるま:26c4 よ:よる:1f303 ら:らくだ:1f42a り:りんご:1f34e る:るすばん:1f3e0 れ:れっしゃ:1f686 ろ:ろうそく:1f56f わ:わに:1f40a を:りんごを_たべる:1f34e ' +
  'ん:きりん:1f992 が:がっこう:1f3eb ぎ:ぎんこう:1f3e6 ぐ:ぐるぐる:1f300 げ:げんかん:1f6aa ご:ごはん:1f35a ざ:ざりがに:1f99e じ:じてんしゃ:1f6b2 ず:ずかん:1f4d6 ぜ:かぜ:1f343 ぞ:ぞう:1f418 だ:だんご:1f361 ぢ:はなぢ:1f443-1f3fb づ:みかづき:1f319 で:でんしゃ:1f683 ' +
  'ど:どせい:1fa90 ば:ばら:1f339 び:びっくり:1f632 ぶ:ぶた:1f416 べ:べんとう:1f371 ぼ:ぼうし:1f3a9 ぱ:らっぱ:1f3ba ぴ:えんぴつ:270f ぷ:てんぷら:1f364 ぺ:ぺろぺろ:1f366 ぽ:たんぽぽ:1f33c ' +
  'ア:アイス:1f366 イ:イルカ:1f42c ウ:ウサギ:1f407 エ:エビ:1f990 オ:オレンジ:1f34a カ:カメラ:1f4f7 キ:キウイ:1f95d ク:クッキー:1f36a ケ:ケーキ:1f370 コ:コアラ:1f428 サ:サンドイッチ:1f96a シ:シマウマ:1f993 ス:スプーン:1f944 セ:セブン:#7 ソ:ソックス:1f9e6 ' +
  'タ:タクシー:1f695 チ:チーズ:1f9c0 ツ:ツリー:1f384 テ:テレビ:1f4fa ト:トマト:1f345 ナ:ナッツ:1f95c ニ:ニワトリ:1f414 ヌ:ヌードル:1f35c ネ:ネクタイ:1f454 ノ:ノート:1f4d3 ハ:ハンバーガー:1f354 ヒ:ヒーロー:1f9b8 フ:フライパン:1f373 ヘ:ヘリコプター:1f681 ホ:ホットケーキ:1f95e ' +
  'マ:マイク:1f3a4 ミ:ミルク:1f95b ム:ムービー:1f3ac メ:メロン:1f348 モ:モノレール:1f69d ヤ:ヤギ:1f410 ユ:ユニコーン:1f984 ヨ:ヨット:26f5 ラ:ライオン:1f981 リ:リボン:1f380 ル:ルーペ:1f50d レ:レモン:1f34b ロ:ロボット:1f916 ワ:ワニ:1f40a ヲ:: ' +
  'ン:パン:1f35e ガ:ガソリン:26fd ギ:ギター:1f3b8 グ:グローブ:1f9e4 ゲ:ゲーム:1f3ae ゴ:ゴリラ:1f98d ザ:ザリガニ:1f99e ジ:ジグソーパズル:1f9e9 ズ:ズボン:1f456 ゼ:ゼロ:#0 ゾ:ゾウ:1f418 ダ:ダイヤ:1f48e ヂ:: ヅ:: デ:デパート:1f3ec ' +
  'ド:ドーナツ:1f369 バ:バナナ:1f34c ビ:ビル:1f3e2 ブ:ブロッコリー:1f966 ベ:ベル:1f514 ボ:ボール:26bd パ:パンダ:1f43c ピ:ピザ:1f355 プ:プレゼント:1f381 ペ:ペンギン:1f427 ポ:ポスト:1f4ee '
).trim().split(' ').map(e => { const [k, w, c] = e.split(':'); return [k, [w.replace('_', ' '), c]]; }));
const ALIKE = {
  h: ['さきち', 'ぬめあ', 'ねれわ', 'はほま', 'るろ', 'いりこ', 'たに', 'くへし', 'つう', 'らろ', 'すむ', 'けはに'],
  k: ['シツ', 'ソンリ', 'クケタ', 'ウワフ', 'コユヨ', 'スヌ', 'チテ', 'ナメ', 'マム', 'ルレ', 'アマ', 'ロコ']
};

const KANJI = [
  ['入', 'はいる', 'hairu', 'enter, go in'], ['出', 'でる', 'deru', 'come out'], ['白', 'しろ', 'c-shiro', 'white'], ['見', 'みる', '1f453', 'look, see'], ['空', 'そら', '26c5', 'sky'], ['力', 'ちから', '1f4aa-1f3fb', 'strength, power'],
  ['黄', 'き', 'c-kiiro', 'yellow'], ['大', 'おおきい', '1f349', 'big'], ['小', 'ちいさい', '1f353', 'small'],
  ['山', 'やま', '26f0', 'mountain'], ['川', 'かわ', '1f3de', 'river'], ['木', 'き', '1f333', 'tree'], ['日', 'ひ', '2600', 'sun, day'],
  ['月', 'つき', '1f319', 'moon'], ['火', 'ひ', '1f525', 'fire'], ['水', 'みず', '1f4a7', 'water'], ['犬', 'いぬ', '1f415', 'dog'],
  ['口', 'くち', '1f444', 'mouth, opening'], ['人', 'ひと', '1f9cd', 'person'], ['雨', 'あめ', '2614', 'rain'], ['一', 'いち', '#1', 'one'], ['二', 'に', '#2', 'two'], ['三', 'さん', '#3', 'three'], ['四', 'よん', '#4', 'four'], ['五', 'ご', '#5', 'five'],
  ['上', 'うえ', 'p-ue', 'on, up'], ['下', 'した', 'p-shita', 'under, down'], ['中', 'なか', 'p-naka', 'in, inside'],
  ['車', 'くるま', '1f697', 'car'], ['手', 'て', '270b', 'hand'], ['右', 'みぎ', '#→', 'right'], ['左', 'ひだり', '#←', 'left'],
  ['赤', 'あか', 'c-aka', 'red'], ['青', 'あお', 'c-ao', 'blue'], ['花', 'はな', '1f338', 'flower'], ['雪', 'ゆき', '2744', 'snow'], ['海', 'うみ', '1f30a', 'sea'], ['島', 'しま', '1f3dd', 'island'],
  ['鳥', 'とり', '1f426', 'bird'], ['虫', 'むし', '1f41b', 'bug'], ['足', 'あし', '1f9b6-1f3fb', 'foot, leg'], ['目', 'め', '1f440', 'eye'], ['耳', 'みみ', '1f442-1f3fb', 'ear'],
  ['六', 'ろく', '#6', 'six'], ['七', 'なな', '#7', 'seven'], ['八', 'はち', '#8', 'eight'], ['九', 'きゅう', '#9', 'nine'], ['十', 'じゅう', '#10', 'ten'],
  ['天', 'てん', '1f324', 'sky, heaven'], ['気', 'き', '1f32c', 'air, feeling'], ['石', 'いし', '1faa8', 'stone'], ['草', 'くさ', '1f33f', 'grass']
];

const SCENES = [
  { id: 'home', title: 'おうち', pic: '1f3e0', who: '1f469-1f3fb', bg: 'shop', en: 'At home', turns: [
    ['おはよう！', 'おはよう！', 'おやすみ！'], ['ごはんだよ！', 'いただきます！', 'ただいま！'], ['いってらっしゃい！', 'いってきます！', 'ごちそうさま！']] },
  { id: 'park', title: 'こうえん', pic: '1f6dd', who: '1f467-1f3fb', bg: 'park', en: 'At the park', turns: [
    ['いっしょに あそぼう！', 'いいよ！', 'ごちそうさま！'], ['なにして あそぶ？', 'おにごっこ！', 'おにぎり！'], ['またね！', 'バイバイ、 またね！', 'いただきます！']] },
  { id: 'youchien', title: 'ようちえん', pic: '1f3eb', who: '1f467-1f3fb', bg: 'room', en: 'At kindergarten', turns: [
    ['みんなで あそぼう！', 'いれて！', 'おやすみ！'], ['この くるま、 つかう？', 'うん、 かして！', 'いただきます！'], ['はい、 どうぞ！', 'ありがとう！', 'ただいま！']] },
  { id: 'store', title: 'コンビニ', pic: '1f3ea', who: '1f9d1-1f3fb', bg: 'shop', en: 'At the convenience store', turns: [
    ['いらっしゃいませ！', 'これ、 ください。', 'おやすみなさい。'], ['ふくろ^は いりますか？', 'だいじょうぶです。', 'いってきます。'], ['ありがとう ございました！', 'ありがとう！', 'おはよう！']] },
  { id: 'friend', title: 'ともだち', pic: '1f466-1f3fb', who: '1f466-1f3fb', bg: 'beach', en: 'Making a friend', turns: [
    ['おなまえ^は？', 'Tです！', 'バナナです！'], ['なにが すき？', 'でんしゃが すき！', 'おやすみ！'], ['ともだちに なろう！', 'うん、 なろう！', 'ただいま！']] },
  { id: 'atelier', title: 'えを みせる', pic: '1f3a8', who: '1f467-1f3fb', bg: 'room', en: 'Showing a drawing', turns: [
    ['なにを かいたの？', 'ねこを かいたよ！', 'ねこを たべたよ！'], ['なにいろが すき？', 'あおが すき！', 'おやすみが すき！'], ['すごい！ じょうずだね！', 'ありがとう！ みて みて！', 'ごちそうさま！']] },
  { id: 'pool', title: 'プール', pic: '1f3ca-1f3fb', who: '1f469-1f3fb', bg: 'beach', en: 'At a swimming lesson', turns: [
    ['じゅんび^は いい？', 'はい、 いいです！', 'はい、 バナナです！'], ['みず^は こわくない？', 'だいじょうぶ！', 'いただきます！'], ['じょうずに およげたね！', 'やったー！ もう いっかい！', 'おはよう ございます！']] },
  { id: 'soccer', title: 'サッカー', pic: '26bd', who: '1f466-1f3fb', bg: 'park', en: 'Playing soccer together', turns: [
    ['サッカー しよう！', 'うん、 しよう！', 'ただいま！'], ['こっち！ パス！', 'いくよ！ はい！', 'おやすみ！'], ['ナイス ゴール！', 'ありがとう！ やったー！', 'ごちそうさま！']] },
  { id: 'hero', title: 'ヒーロー', pic: '1f4aa-1f3fb', who: '1f467-1f3fb', bg: 'park', en: 'Hero to the rescue', turns: [
    ['たすけて！', 'いま いくよ！', 'いま たべるよ！'], ['ねこが きから おりられない！', 'だいじょうぶ！ まかせて！', 'おなか すいた！'], ['ありがとう、 ヒーロー！', 'どういたしまして！', 'いってきます！']] },
  { id: 'tairu', title: 'いっしょに つくる', pic: 't-ouchi', who: '1f466-1f3fb', bg: 'room', en: 'Building together', turns: [
    ['なにを つくって いるの？', 'おしろを つくって いるよ！', 'おしろを たべて いるよ！'], ['いっしょに やっても いい？', 'いいよ！ いっしょに やろう！', 'いただきます！'], ['さんかく、 ある？', 'はい、 どうぞ！', 'おやすみ！']] },
  { id: 'tokei', title: 'おやつの じかん', pic: 'tokei', who: '1f469-1f3fb', bg: 'kitchen', en: 'Asking the time', turns: [
    ['いま なんじ？', 'さんじだよ！', 'さんびきだよ！'], ['おやつの じかんだね！', 'うん、 たべよう！', 'うん、 ねよう！'], ['おいしかった？', 'おいしかった！ ごちそうさま！', 'おいしかった！ いってきます！']] },
  { id: 'kyouryuu', title: 'きょうりゅうと おはなし', pic: '1f996', who: '1f996', bg: 'dino', en: 'Talking with a dinosaur', turns: [
    ['ガオー！ おなまえ^は？', 'Tです！', 'たまごです！'], ['なにが すき？', 'おにぎりが すき！', 'おにぎりが いたい！'], ['いっしょに あそぼう！', 'いいよ！ あそぼう！', 'いただきます！']] },
  { id: 'tenki', title: 'てんきの はなし', pic: '1f324', who: '1f469-1f3fb', bg: 'kumori', en: 'Talking about the weather', turns: [
    ['きょうの てんき^は？', '{雨|あめ}だよ！', 'あめを たべたよ！'], ['かさ、 もった？', 'うん、 もったよ！', 'うん、 ねむいよ！'], ['いって らっしゃい！', 'いって きます！', 'おかえり！']] }
];

const MISSIONS = [
  ['deguchi', '出口', 'でぐち', 'えきで さがそう！', 'Exit sign at a station'],
  ['iriguchi', '入口', 'いりぐち', 'おみせで さがそう！', 'Entrance sign at a shop'],
  ['basu', 'バス', '', 'みちで さがそう！', 'Bus stop or bus'],
  ['toire', 'トイレ', '', 'えきで さがそう！', 'Toilet sign'],
  ['mizu', '水', 'みず', 'じどうはんばいきで さがそう！', 'Water in a vending machine'],
  ['yama', '山', 'やま', 'かんばんで さがそう！', 'In a place name, such as 山手線']
];

const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const got = o => Object.values(o).filter(v => v.ok > 0).length;
const BADGES = [
  ['first', 'はじめての おはなし', '1f4d6', s => sum(s.read) >= 1, 'Finished a first story'],
  ['again', 'もう いっかい！', '1f315', s => Object.values(s.read).some(n => n >= 3), 'Read one story three times'],
  ['three', 'おはなし 3つ', '1f680', s => Object.keys(s.read).length >= 3, 'Read three different stories'],
  ['seven', 'おはなし 7つ', '1f3c6', s => Object.keys(s.read).length >= 7, 'Read seven different stories'],
  ['words8', 'ことば 8こ', '1f34e', s => got(s.words) >= 8, 'Read 8 words'],
  ['words24', 'ことば 24こ', '1f996', s => got(s.words) >= 24, 'Read 24 words'],
  ['hira', 'ひらがな めいじん', '1f43b', s => Object.entries(s.kana).filter(([k, v]) => k < 'ァ' && v.ok).length >= 25, 'Got 25 different hiragana right'],
  ['kata', 'カタカナ めいじん', '1f68c', s => Object.entries(s.kana).filter(([k, v]) => k >= 'ァ' && v.ok).length >= 25, 'Got 25 different katakana right'],
  ['kanji', 'かんじ はかせ', '26f0', s => got(s.kanji) >= 6, 'Got 6 different kanji right'],
  ['talk', 'おしゃべり じょうず', '1f4ac', s => Object.keys(s.talk).length >= 4, 'Had four different conversations'],
  ['find', 'まちの たんてい', '1f50d', s => Object.keys(s.found).length >= 3, 'Found three signs around town'],
  ['rhythm', 'リズム めいじん', '1f941', s => Object.keys(s.beat).length >= 12, 'Read 12 different words to the beat'],
  ['marble', 'ビーだま めいじん', 'bidama', s => Object.keys(s.rolled).length >= 10, 'Built 10 different words on the marble run'],
  ['map', 'ちず はかせ', '1f5fe', s => Object.values(s.pref).filter(v => v.ok).length >= 15, 'Got 15 different prefectures right in the map quiz'],
  ['map47', 'にほん いっしゅう', '1f685', s => Object.keys(s.seen).length >= 47, 'Visited all 47 prefectures on the map'],
  ['art1', 'げいじゅつか', '1f3a8', s => Object.values(s.drawn).reduce((a, b) => a + b, 0) >= 1, 'Finished a drawing'],
  ['art10', 'だい げいじゅつか', '1f5bc', s => Object.values(s.drawn).reduce((a, b) => a + b, 0) >= 10, 'Finished 10 drawings'],
  ['poke', 'たんけんか', '1f98b', s => Object.keys(s.poked).length >= 20, 'Tapped 20 different things along the path'],
  ['mukashi', 'すらすら めいじん', '1f4da', s => Object.keys(s.again).length >= 5, 'Read an old story again on five different days'],
  ['days', '5にち あそんだ', '2600', s => s.days.length >= 5, 'Played on five different days (they need not be in a row)'],
  ['clock', 'とけい はかせ', 'tokei', s => s.math?.clock?.ok >= 10, 'Read the clock correctly 10 times'],
  ['tenki', 'てんき はかせ', '1f324', s => s.math?.tenki?.ok >= 10, 'Got the weather right 10 times'],
  ['pocket', 'ポケット パンパン', 'donguri', s => Object.values(s.pocket || {}).reduce((a, b) => a + b, 0) >= 10, 'Put 10 acorns and stones in his pocket'],
  ['mane', 'まねっこ めいじん', '1f3a4', s => Object.values(s.mane || {}).reduce((a, b) => a + b, 0) >= 10, 'Said 10 words or story pages aloud and listened back']
];

// The adventure path: one land per story. Each land is a short run of steps, in order.
// kana: [0 hiragana / 1 katakana, characters to practice]. kanji: characters met in this land.
const LANDS = [
  { story: 'umi', color: '#f3d7a0', words: [0, 0, 4], kana: [0, 'さきちぬめねれるろは'], kanji: '水川', scene: 'friend' },
  { story: 'kazu', song: 'wan', color: '#ffe9a6', words: [4, 0, 6], kana: [0, 'いこりけにまほたなお'], kanji: '一二四', math: 'add' },
  { story: 'iro', color: '#d9c8f0', words: [8, 0, 7], kana: [0, 'ばびぶべぼぱぴぷぺぽ'], kanji: '赤青', math: 'shape' },
  { story: 'oekaki', color: '#f3e3cf', words: [16, 0, 7], kana: [0, 'えかきしろねこいぬく'], kanji: '白見', math: 'shape', scene: 'atelier' },
  { story: 'doko', song: 'ichigo', color: '#ffd3da', words: [5, 0, 6], kana: [0, 'るろつうらちてそわれ'], kanji: '上下中', math: 'where' },
  { story: 'puuru', color: '#bfe9f2', words: [14, 0, 7], kana: [0, 'みずおよぐあしばぶは'], kanji: '入出', math: 'count', scene: 'pool' },
  { story: 'dansu', song: 'dansu', color: '#ffc9b8', words: [11, 0, 11], kana: [0, 'あたかひざおしりみめ'], kanji: '足目耳', math: 'rhythm' },
  { story: 'densha', song: 'densha', color: '#d3ebbd', words: [0, 4, 8], kana: [1, 'あいうえおかきくけこ'], kanji: '口人' },
  { story: 'korokoro', color: '#c9e7c4', words: [7, 0, 6], kana: [1, 'ぱぴぷぺぽばびぶべぼ'], kanji: '車', math: 'marble', scene: 'youchien' },
  { story: 'inu', song: 'chocho', color: '#a5d584', words: [1, 0, 4], kana: [1, 'さしすせそたちつてと'], kanji: '犬', math: 'rhythm', scene: 'park' },
  { story: 'bike', color: '#ffe680', words: [7, 0, 7], kana: [1, 'ばいくびゆぬたそつし'], kanji: '黄', math: 'shape' },
  { story: 'sakkaa', color: '#a9dc8c', words: [15, 0, 7], kana: [1, 'さしすせそたちつてと'], kanji: '足七八', math: 'add', scene: 'soccer' },
  { story: 'zoo', color: '#cfe39a', words: [12, 0, 14], kana: [0, 'ぞきりんさるかめとら'], kanji: '鳥虫', math: 'koe' },
  { story: 'kyouryuu', color: '#b5d98c', words: [20, 0, 7], kana: [1, 'がぎぐげござじずぜぞ'], kanji: '石草大', math: 'marble', scene: 'kyouryuu' },
  { story: 'pan', color: '#ffd08a', words: [1, 4, 8], kana: [1, 'なにぬねのはひふへほ'], kanji: '三五', math: 'count', scene: 'store' },
  { story: 'ryouri', song: 'onigiri', color: '#f9c9a8', words: [6, 0, 6], kana: [0, 'がぎぐげござじずぜぞ'], kanji: '手七', math: 'rhythm' },
  { story: 'oyatsu', color: '#ffc4d0', words: [13, 0, 14], kana: [0, 'おやつりんごもぐたべ'], kanji: '大小', math: 'count' },
  { story: 'yama', color: '#86bf72', words: [2, 0, 4], kana: [1, 'まみむめもやゆよ'], kanji: '山日' },
  { story: 'tenki', color: '#bfe0f2', words: [21, 0, 8], kana: [0, 'てんきはれくもりあめ'], kanji: '天気雨', math: 'tenki', scene: 'tenki' },
  { story: 'tairu', color: '#e6dcf7', words: [18, 0, 7], kana: [1, 'かきくけこたちつてと'], kanji: '中四', math: 'shape', scene: 'tairu' },
  { story: 'tsuki', color: '#274a7c', words: [2, 4, 8], kana: [1, 'らりるれろわん'], kanji: '月六', math: 'times' },
  { story: 'tokei', color: '#cfe6f5', words: [19, 0, 7], kana: [0, 'とけいさじはんよるあ'], kanji: '三七十', math: 'clock', scene: 'tokei' },
  { story: 'jump', color: '#8fd0ee', words: [3, 0, 5], kana: [1, 'だでどがぎぐげごじず'], kanji: '右左', math: 'add' },
  { story: 'hiiroo', color: '#bcd6f7', words: [17, 0, 7], kana: [1, 'ひへほまみむめもんら'], kanji: '空力', math: 'rhythm', scene: 'hero' },
  { story: 'yuki', color: '#eef7fb', words: [3, 0, 8], kana: [1, 'がぎぐげござじずぜぞばびぶべぼぱぴぷぺぽ'], kanji: '木雨火', scene: 'home' },
  { story: 'kisetsu', color: '#ffd6e2', words: [9, 0, 10], kana: [0, 'ひしくへふみゆよもや'], kanji: '花雪', math: 'rhythm' },
  { story: 'sekai', color: '#a9dcd6', words: [10, 0, 7], kana: [1, 'しつそんのぬふわねめ'], kanji: '海島', math: 'map' }
];
BADGES.push(
  ['land1', 'うみを クリア', '1f980', s => s.path['umi-end'], 'Finished the first land on the path'],
  ['land4', '4つの くにを クリア', '1f35e', s => Object.keys(s.path).filter(k => k.endsWith('-end')).length >= 4, 'Finished four lands'],
  ['land7', 'ぼうけん クリア！', '26c4', s => LANDS.every(l => s.path[l.story + '-end']), 'Finished the whole path'],
  ['add', 'たしざん めいじん', 'one', s => s.math?.add?.ok >= 10, 'Got 10 additions right'],
  ['times', 'かけざん めいじん', 'cube', s => s.math?.times?.ok >= 10, 'Got 10 multiplications right'],
  ['where', 'かくれんぼ めいじん', 'ichigo', s => s.math?.where?.ok >= 10, 'Got 10 place questions right'],
  ['koe', 'どうぶつ はかせ', '1f981', s => s.math?.koe?.ok >= 10, 'Knew 10 animal sounds'],
  ['shape', 'かたち めいじん', 'sankaku', s => s.math?.shape?.ok >= 10, 'Found 10 colored shapes']);

// Sing-along songs. Each line is [words, notes]: one note per sound, written as pitch and beats (G1, C2, A.5).
// "C5" style octaves are written with ' (up) or , (down). ちょうちょ is a traditional song in the public domain;
// the other songs have words written for this game, set to traditional tunes.
const SONGS = [
  { id: 'chocho', title: 'ちょうちょ', pic: '1f98b', bg: 'park', en: 'Butterfly (traditional, tune of “Lightly Row”)', bpm: 116,
    props: [['1f98b', 640, 230, 110, 'float'], ['1f338', 820, 330, 90, 'swing'], ['1f98b', 930, 210, 80, 'float']],
    lines: [['ちょうちょ ちょうちょ', 'G1 E1 E2 F1 D1 D2'], ['なのはに とまれ', 'C1 D1 E1 F1 G1 G1 G2'], ['なのはに あいたら', 'G1 E1 E1 E1 F1 D1 D1 D1'], ['さくらに とまれ', 'C1 E1 G1 G1 E1 E1 E2'],
      ['さくらの はなの', 'D1 D1 D1 D1 D1 E1 F2'], ['はなから はなへ', 'E1 E1 E1 E1 E1 F1 G2'], ['とまれよ あそべ', 'G1 E1 E1 E1 F1 D1 D2'], ['あそべよ とまれ', 'C1 E1 G1 G1 E1 E1 E2']] },
  { id: 'densha', title: 'でんしゃの うた', pic: '1f683', bg: 'rail', en: 'The train song (new words, tune of “Twinkle, Twinkle, Little Star”)', bpm: 104,
    props: [['1f683', 560, 230, 270, 'rattle'], ['1f683', 825, 230, 270, 'rattle']],
    lines: [['がたん ごとんと', 'C1 C1 G1 G1 A1 A1 G2'], ['でんしゃが くるよ', 'F1 F1 E1 E1 D1 D1 C2'], ['つぎ^は どの えき', 'G1 G1 F1 F1 E1 E1 D2'], ['みんな のろうよ', 'G1 G1 F1 F1 E1 E1 D2'], ['がたん ごとんと', 'C1 C1 G1 G1 A1 A1 G2'], ['でんしゃが くるよ', 'F1 F1 E1 E1 D1 D1 C2']] },
  { id: 'ichigo', title: 'いちごさん、 どこ？', pic: 'ichigo', bg: 'room', en: 'Where is Ichigo-san? (new words, tune of “Mary Had a Little Lamb”)', bpm: 112,
    place: [480, 395, .68, 'はこ', 'しっぽ'],
    lines: [['はこの なかかな', 'E1 D1 C1 D1 E1 E1 E2'], ['いない いない', 'D1 D1 D2 E1 G1 G2'], ['つくえの したに', 'E1 D1 C1 D1 E1 E1 E2'], ['いましたよ！', 'D1 D1 E1 D1 C3']] },
  { id: 'onigiri', title: 'おにぎりの うた', pic: '1f359', bg: 'kitchen', en: 'The rice ball song (new words, tune of “London Bridge”)', bpm: 112,
    extra: 'nori',
    lines: [['おにぎり にぎろ', 'G1.5 A.5 G1 F1 E1 F1 G2'], ['ぎゅっぎゅ ぎゅっぎゅ', 'D1 E1 F2 E1 F1 G2'], ['のりを まいたら', 'G1.5 A.5 G1 F1 E1 F1 G2'], ['できたよ！', 'D2 G2 E1 C3']] },
  { id: 'dansu', title: 'ダンスの うた', pic: 'b-oshiri', bg: 'room', en: 'The dance song: raise your right hand, raise your left hand, shake your bottom, and spin! (new words, tune of “Skip to My Lou”)', bpm: 116,
    one: [470, 'wiggle'],
    lines: [['みぎてを あげて', 'E1 E1 C1 C1 E1 E1 G2'], ['ひだりて あげて', 'D1 D1 B,1 B,1 D1 D1 F2'], ['おしりを ふって', 'E1 E1 C1 C1 E1 E1 G2'], ['くるりんぱ！', 'D1 F1 E1 D1 C3']] },
  { id: 'wan', title: 'ワンさんの うた', pic: 'one', bg: 'room', en: 'One’s song (new words, tune of “Frère Jacques”)', bpm: 108,
    one: [470, 'hop'],
    lines: [['ワンさん ワンさん', 'C1 D1 E1 C1 C1 D1 E1 C1'], ['あそぼ あそぼ', 'E1 F1 G2 E1 F1 G2'], ['いち に さん し', 'G.5 A.5 G.5 F.5 E1 C1'], ['いち に さん し', 'G.5 A.5 G.5 F.5 E1 C1'], ['やった！ やった！', "C1 G,1 C2 C1 G,1 C2"]] }
];
BADGES.push(['song', 'うたが だいすき', '1f3b5', s => Object.keys(s.sung || {}).length >= 3, 'Sang three different songs']);

// What lives beside the path in each land. x and y are percent of the land; sizes are pixels on a laptop.
// still: [picture, x, y, size, motion]. cross: things that travel over the land: [picture, y, size, seconds, 1 = to the right, motion].
// fall: [picture, how many, 'up' for bubbles and balloons]. road: [edge, middle, texture]. tex: ground textures from make-textures.py, and the part of the land they cover. The keep-clear strip for the path is x 24 to 76.
const SCENERY = {
  kyouryuu: { tex: ['grass'], road: ['#8a6a3c', '#ffefc4', 'steps'], still: [['1f995', 10, 17, 190, 'sway'], ['1f334', 91, 15, 180, 'sway'], ['1f95a', 90, 38, 110, 'wob'], ['1f30b', 10, 44, 190, ''], ['1f996', 89, 64, 190, 'hop'], ['1f9b4', 10, 68, 100, 'rock'], ['1f334', 9, 90, 180, 'sway'], ['1faa8', 91, 90, 120, '']] },
  tenki: { tex: ['cloud'], road: ['#4f86ad', '#f4fbff', 'dots'], still: [['2600', 10, 14, 150, 'beat'], ['2601', 90, 17, 150, 'float'], ['1f327', 10, 39, 150, 'float'], ['1f438', 90, 42, 110, 'hop'], ['1f329', 90, 65, 150, 'shake'], ['2602', 9, 64, 130, 'rock'], ['1f32c', 10, 89, 140, 'float'], ['1f308', 89, 90, 190, '']], fall: ['ame', 14] },
  tokei: { tex: ['wood'], road: ['#2f6f9c', '#f2faff', 'dots'], still: [['tokei', 9, 15, 150, 'rock'], ['2600', 91, 17, 130, 'beat'], ['23f0', 90, 41, 120, 'shake'], ['1f369', 9, 40, 110, 'tumble'], ['tokei7', 10, 65, 140, 'rock'], ['ichigo', 90, 66, 110, 'peek'], ['1f319', 91, 90, 130, 'float'], ['tokei12', 9, 91, 130, 'rock']] },
  tairu: { tex: ['cloth'], road: ['#7a5bc0', '#fff6ff', 'tile'], still: [['t-aka', 9, 15, 120, 'tumble'], ['t-ouchi', 90, 18, 160, 'hop'], ['1f9f2', 10, 38, 110, 'rock'], ['t-ao', 91, 42, 110, 'hop'], ['ichigo', 9, 62, 110, 'peek'], ['1f3f0', 90, 67, 160, ''], ['t-kiiro', 10, 88, 110, 'tumble'], ['t-aka', 90, 91, 100, 'wob']] },
  oekaki: { tex: ['paper'], road: ['#c98a4b', '#fff3df', 'dots'], still: [['1f3a8', 91, 16, 130, 'rock'], ['1f58d', 9, 20, 110, 'sway'], ['1f408', 10, 44, 130, 'hop'], ['1f5bc', 91, 40, 140, 'swing'], ['1f58c', 90, 64, 110, 'sway'], ['270f', 9, 70, 110, 'rock'], ['c-ao', 91, 88, 90, 'hop'], ['c-kiiro', 10, 91, 80, 'wob']], fall: ['drops', 7] },
  puuru: { tex: ['water'], road: ['#3f9ab8', '#ffffff', 'tile'], still: [['1f6df', 9, 16, 140, 'bob'], ['1f986', 91, 20, 110, 'bob'], ['1f97d', 90, 44, 110, 'rock'], ['1f420', 9, 42, 100, 'bob'], ['one', 91, 68, 110, 'bob'], ['1f6df', 10, 68, 120, 'bob'], ['1f986', 9, 91, 100, 'bob'], ['1f42c', 90, 91, 140, 'leap']], cross: [['ichigo', 55, 90, 10, 1, 'bob']], fall: ['bubble', 6, 'up'] },
  sakkaa: { tex: ['grass'], road: ['#4d9a45', '#f4fff0', 'dots'], still: [['1f945', 10, 17, 170, ''], ['26bd', 90, 18, 100, 'bounce'], ['1f45f', 9, 42, 100, 'hop'], ['1f3c6', 91, 44, 120, 'beat'], ['one', 10, 66, 110, 'hop'], ['1f3c5', 90, 68, 100, 'swing'], ['1f945', 90, 91, 170, ''], ['26bd', 10, 91, 90, 'bounce']], cross: [['26bd', 55, 70, 9, 0, 'roll']] },
  hiiroo: { tex: ['cloud'], road: ['#4a5a9a', '#fff3b8', 'stars'], still: [['1f3e2', 9, 16, 170, ''], ['1f308', 90, 17, 160, 'float'], ['1f4aa-1f3fb', 91, 41, 110, 'beat'], ['1f3e2', 10, 45, 180, ''], ['2b50', 90, 64, 90, 'twinkle'], ['ichigo', 9, 70, 110, 'peek'], ['1f3e2', 91, 90, 180, ''], ['1f408', 10, 92, 100, 'hop']], cross: [['cloud', 30, 170, 34, 0, ''], ['1f426', 58, 80, 15, 1, 'flutter'], ['cloud', 80, 150, 44, 1, '']] },
  umi: { tex: ['sand', 'water left'], road: ['#b98a4e', '#e9c48c', 'plank'], still: [['1f334', 90, 22, 190, 'sway'], ['1f980', 86, 48, 90, 'scuttle'], ['1f41a', 24, 34, 60, 'rock'], ['26f5', 8, 32, 120, 'bob'], ['1f42c', 7, 60, 130, 'leap'], ['1f334', 93, 74, 200, 'sway'], ['1f980', 80, 92, 80, 'scuttle'], ['1f420', 9, 88, 80, 'bob']], fall: ['bubble', 6, 'up'] },
  kazu: { tex: ['paper'], road: ['#c93721', '#ffd9cf', 'dots'], still: [['one', 11, 20, 120, 'hop'], ['cube', 90, 20, 90, 'tumble'], ['sankaku', 8, 48, 100, 'rock'], ['maru', 91, 45, 90, 'bounce'], ['shikaku', 12, 74, 100, 'tumble'], ['one', 88, 70, 110, 'hop'], ['heart', 91, 91, 80, 'beat']] },
  iro: { tex: ['paper'], road: 'rainbow', still: [['c-aka', 9, 18, 110, 'hop'], ['c-ao', 91, 20, 110, 'hop'], ['c-kiiro', 13, 45, 100, 'wob'], ['c-midori', 88, 46, 100, 'wob'], ['c-murasaki', 8, 72, 110, 'hop'], ['c-orange', 92, 72, 110, 'hop'], ['c-pink', 14, 92, 80, 'wob']], fall: ['drops', 9] },
  doko: { tex: ['grass'], road: ['#d9708a', '#fff0f3', 'dots'], still: [['p-naka', 10, 18, 150, 'shake'], ['1f337', 90, 14, 90, 'sway'], ['ichigo', 90, 36, 120, 'peek'], ['1f33c', 8, 44, 90, 'sway'], ['p-ushiro', 91, 62, 150, 'shake'], ['ichigo', 11, 68, 110, 'peek'], ['1f337', 13, 90, 90, 'sway'], ['1f98b', 82, 86, 70, 'flutter']], cross: [['1f41d', 52, 60, 17, 0, 'flutter']] },
  dansu: { tex: ['wood'], road: ['#7a3fa0', '#f3dcff', 'tile'], still: [['1f941', 10, 20, 120, 'beat'], ['1f3b8', 91, 22, 130, 'rock'], ['one', 10, 46, 110, 'hop'], ['ichigo', 90, 48, 120, 'hop'], ['1f3b9', 9, 74, 120, 'beat'], ['1f3b6', 91, 74, 110, 'bounce']], fall: ['1f3b5', 7, 'up'] },
  densha: { tex: ['grass'], road: ['#6b5a4c', '#d9cdbd', 'plank'], rails: [34, 73], still: [['1f689', 10, 15, 150, ''], ['1f6a6', 91, 17, 100, 'beat'], ['1f333', 8, 53, 150, 'sway'], ['1f33b', 90, 52, 110, 'sway'], ['1f333', 91, 92, 140, 'sway']], cross: [['1f685', 34, 170, 9, 0, 'chug'], ['1f682', 73, 170, 14, 1, 'chug']] },
  korokoro: { tex: ['cloth'], road: ['#3f8f6a', '#e6fff0', 'plank'], ramp: [2, 12], domino: [78, 40], still: [['1f514', 91, 16, 100, 'ring'], ['1f697', 10, 88, 110, 'scuttle'], ['1f6a9', 91, 72, 110, 'sway'], ['maru', 86, 92, 80, 'bounce']] },
  inu: { tex: ['grass'], road: ['#8a6a3f', '#e7cfa4', ''], still: [['1f333', 8, 14, 190, 'sway'], ['1f33c', 90, 18, 90, 'sway'], ['1f98b', 88, 32, 80, 'flutter'], ['1f337', 12, 46, 90, 'sway'], ['1f333', 92, 58, 190, 'sway'], ['1f98b', 14, 66, 70, 'flutter'], ['1f33b', 9, 86, 120, 'sway'], ['26bd', 88, 90, 80, 'bounce']], cross: [['26bd', 76, 60, 9, 1, 'roll'], ['1f415', 76, 130, 9, 1, 'gallop', 1.1]] },
  bike: { tex: ['stone'], road: ['#5b636b', '#8b949c', 'lane'], still: [['bike', 10, 18, 170, 'rock'], ['1f6a6', 91, 16, 110, 'beat'], ['1f3c1', 90, 42, 120, 'swing'], ['1f333', 8, 48, 160, 'sway'], ['bike', 90, 70, 160, 'hop'], ['1f33c', 12, 74, 90, 'sway'], ['1f333', 9, 92, 150, 'sway'], ['1f3c6', 90, 92, 90, 'beat']], cross: [['skate', 58, 120, 12, 1, 'bob']] },
  zoo: { tex: ['grass'], road: ['#9a7a3a', '#f3e2b4', 'plank'], still: [['1f418', 9, 17, 180, 'rock'], ['1f992', 91, 20, 200, 'sway'], ['1f412', 10, 42, 110, 'swing'], ['1f981', 90, 46, 120, 'hop'], ['1f438', 11, 66, 90, 'leap'], ['1f422', 89, 70, 100, 'scuttle'], ['1f98d', 9, 90, 130, 'beat'], ['1f427', 91, 91, 100, 'rock']], cross: [['1f426', 32, 70, 15, 0, 'flutter'], ['1f99c', 56, 80, 19, 1, 'flutter']] },
  pan: { tex: ['cloth'], road: ['#a9682c', '#ffe9c4', 'dots'], still: [['1f3ea', 10, 17, 170, ''], ['1f35e', 90, 20, 120, 'hop'], ['1f9c1', 9, 46, 110, 'rock'], ['1f370', 91, 48, 110, 'hop'], ['1f35e', 11, 74, 120, 'hop'], ['ichigo', 90, 75, 110, 'peek'], ['1f9c1', 88, 93, 80, 'rock']], fall: ['steam', 7, 'up'] },
  ryouri: { tex: ['stone'], road: ['#c06a4a', '#fff3e6', 'tile'], still: [['1f373', 10, 18, 140, 'toss'], ['1f955', 90, 19, 100, 'rock'], ['1f359', 9, 46, 120, 'hop'], ['1f35a', 91, 48, 120, 'beat'], ['1f345', 10, 74, 100, 'bounce'], ['1f952', 90, 75, 100, 'rock'], ['1f95a', 12, 93, 70, 'shake']], fall: ['steam', 7, 'up'] },
  oyatsu: { tex: ['cloth'], road: ['#a4552f', '#ffe2ec', 'dots'], still: [['1f353', 10, 15, 120, 'hop'], ['1f349', 90, 17, 140, 'rock'], ['1f366', 9, 36, 110, 'sway'], ['1f347', 91, 38, 110, 'swing'], ['1f369', 10, 57, 120, 'tumble'], ['1f36e', 90, 58, 120, 'wob'], ['1f34c', 9, 77, 110, 'rock'], ['ichigo', 90, 78, 120, 'peek'], ['1f36a', 11, 94, 90, 'tumble'], ['1f34a', 89, 95, 80, 'bounce']], fall: ['fruit', 10] },
  yama: { tex: ['grass'], road: ['#7a6040', '#e2cfa8', 'plank'], still: [['26f0', 10, 18, 230, ''], ['1f332', 88, 22, 150, 'sway'], ['1f43f', 87, 44, 90, 'hop'], ['1f332', 7, 50, 160, 'sway'], ['1f344', 15, 64, 70, 'beat'], ['26f0', 90, 72, 230, ''], ['1f43b', 11, 88, 120, 'peek']], cross: [['cloud', 9, 190, 40, 1, ''], ['1f6a0', 34, 110, 24, 0, 'rock'], ['cloud', 56, 160, 52, 0, '']] },
  tsuki: { tex: ['moon'], road: ['#1b3259', '#c9d6f2', 'stars'], still: [['1f315', 11, 18, 180, 'float'], ['1f407', 90, 26, 100, 'hop'], ['2b50', 88, 48, 80, 'twinkle'], ['1f407', 9, 60, 110, 'hop'], ['1f6f8', 90, 70, 130, 'flutter'], ['2b50', 14, 86, 70, 'twinkle']], cross: [['1f680', 40, 130, 11, 1, 'fly45'], ['2604', 14, 90, 7, 0, '']], fall: ['stars', 26] },
  jump: { tex: ['cloud'], road: ['#b5562a', '#ffd9a0', 'brick'], blocks: [[5, 26], [83, 20], [4, 62], [82, 58], [84, 88]], still: [['1fa99', 7, 18, 70, 'coin'], ['1fa99', 13, 18, 70, 'coin'], ['2b50', 90, 12, 80, 'twinkle'], ['one', 10, 55, 100, 'hop'], ['1fa99', 86, 50, 70, 'coin'], ['1fa99', 92, 50, 70, 'coin'], ['ichigo', 89, 81, 100, 'hop'], ['1f6a9', 10, 88, 120, 'sway']], cross: [['cloud', 38, 170, 36, 0, ''], ['cloud', 74, 150, 48, 1, '']] },
  yuki: { tex: ['snow'], road: ['#8fb4c9', '#ffffff', 'steps'], still: [['26c4', 10, 18, 160, 'rock'], ['1f332', 91, 17, 170, 'sway'], ['1f427', 89, 42, 100, 'hop'], ['1f332', 8, 48, 170, 'sway'], ['1f9e3', 12, 68, 90, 'sway'], ['26c4', 90, 70, 150, 'rock'], ['1f9ca', 11, 90, 90, 'shake'], ['1f407', 87, 91, 90, 'hop']], fall: ['snow', 26] },
  kisetsu: { tex: ['grass upper', 'snow lower'], road: ['#b98a5a', '#fff4dc', ''], still: [['1f38f', 91, 15, 130, 'sway'], ['1f338', 9, 13, 110, 'rock'], ['1f33b', 10, 38, 130, 'sway'], ['1f349', 90, 38, 110, 'rock'], ['1f383', 90, 63, 120, 'beat'], ['1f341', 9, 63, 110, 'rock'], ['1f384', 10, 89, 160, 'beat'], ['26c4', 90, 89, 130, 'rock']], fall: ['season', 24] },
  sekai: { tex: ['water'], road: ['#4b8f9c', '#fff6dd', 'stars'], isles: [[90, 26], [9, 44], [91, 62], [9, 84]], still: [['1f30f', 10, 16, 170, 'float'], ['1f981', 90, 20, 110, 'hop'], ['1f998', 9, 38, 110, 'leap'], ['1f427', 91, 56, 100, 'rock'], ['1f43c', 9, 78, 110, 'rock'], ['1f433', 90, 88, 130, 'leap']], cross: [['2708', 30, 120, 13, 1, 'fly45'], ['1f6a2', 70, 130, 22, 0, 'bob']] }
};

// Presents: finishing a land gives him these to wear or walk with. [id, name, slot, picture for friends, land].
// Slots: head, wear (jacket), extra, with (a friend or ride beside him). The drawings of the clothes are in art.js.
const ITEMS = [
  ['mugi', 'むぎわら ぼうし', 'head', '', 'umi'], ['kani', 'かにさん', 'with', '1f980', 'umi'],
  ['wan', 'ワン', 'with', 'one', 'kazu'],
  ['ao', 'あおい ジャケット', 'wear', '', 'iro'],
  ['ichigo', 'いちごさん', 'with', 'ichigo', 'doko'],
  ['megane', 'サングラス', 'extra', '', 'dansu'],
  ['untenshu', 'うんてんしゅの ぼうし', 'head', '', 'densha'], ['densha', 'でんしゃ', 'with', '1f683', 'densha'],
  ['fuusen', 'ふうせん', 'with', '1f388', 'korokoro'],
  ['inu', 'しろい いぬ', 'with', 'dog', 'inu'], ['soccer', 'サッカーの ふく', 'wear', '', 'inu'],
  ['bike', 'きいろい バイク', 'with', 'bike', 'bike'], ['met', 'あかい ヘルメット', 'head', '', 'bike'],
  ['kuma', 'くまの みみ', 'head', '', 'zoo'], ['tori', 'とりさん', 'with', '1f99c', 'zoo'],
  ['midori', 'みどりの ジャケット', 'wear', '', 'pan'],
  ['cook', 'コックさんの ぼうし', 'head', '', 'ryouri'],
  ['ichigobou', 'いちごの ぼうし', 'head', '', 'oyatsu'],
  ['ryukku', 'リュック', 'extra', '', 'yama'],
  ['uchuu', 'うちゅうふく', 'wear', '', 'tsuki'],
  ['akabou', 'あかい ぼうし', 'head', '', 'jump'], ['manto', 'マント', 'extra', '', 'jump'],
  ['mafura', 'マフラー', 'extra', '', 'yuki'],
  ['santa', 'サンタの ぼうし', 'head', '', 'kisetsu'],
  ['kanmuri', 'かんむり', 'head', '', 'sekai'], ['pengin', 'ペンギンさん', 'with', '1f427', 'sekai'],
  ['bere', 'ベレーぼう', 'head', '', 'oekaki'], ['neko', 'えの ねこさん', 'with', '1f408', 'oekaki'], ['suiei', 'すいえいの ぼうし', 'head', '', 'puuru'], ['mizugi', 'みずぎ', 'wear', '', 'puuru'],
  ['booru', 'サッカーボール', 'with', '26bd', 'sakkaa'], ['masuku', 'ヒーローの マスク', 'head', '', 'hiiroo'],
  ['oshiro', 'タイルの おうち', 'with', 't-ouchi', 'tairu'],
  ['tokei', 'めざましどけい', 'with', '23f0', 'tokei'],
  ['kyouryuu', 'きょうりゅうの ぼうし', 'head', '', 'kyouryuu'], ['tirano', 'ティラノサウルス', 'with', '1f996', 'kyouryuu'],
  ['kappa', 'レインコート', 'wear', '', 'tenki'], ['kasa', 'かさ', 'with', '2602', 'tenki'],
  ['soft', 'ソフトクリーム', 'hand', '1f366', 'oyatsu'], ['aisu', 'あおい アイス', 'hand', 'aisu', 'kisetsu'], ['donguri', 'どんぐり', 'hand', 'donguri', 'yama'],
  ['tablet', 'タブレット', 'hand', 'tablet', 'kazu'], ['ami', 'むしとりあみ', 'hand', 'ami', 'doko'], ['suitou', 'あおい すいとう', 'hand', 'suitou', 'dansu'], ['bat', 'バット', 'hand', 'bat', 'sakkaa'],
  ['hikaru', 'ひかる くつ', 'feet', '', 'hiiroo'], ['rajikon', 'ラジコン', 'with', 'rajikon', 'korokoro']
];

// Everything along the path can be tapped: name | sound | what it says.
const POKE = {
  '1f996': 'ティラノサウルス|boing|ガオー！', '1f995': 'ブラキオサウルス|boing|のーび のび！', '1f30b': 'かざん|drum|ドカーン！', '1f9b4': 'ほね|clack|', '1faa8': 'いし|clack|', '2601': 'くも|pop|ふわふわ', '1f327': 'あめ|splash|ザーザー！', '1f329': 'かみなり|drum|ゴロゴロ！', '2602': 'かさ|pop|パッ！', '1f32c': 'かぜ|whoosh|ビュービュー！', '26a1': 'かみなり|drum|ドーン！',
  'tokei': 'とけい|clack|さんじ！', 'tokei7': 'とけい|clack|しちじ！', 'tokei12': 'とけい|clack|じゅうにじ！', '2600': 'おひさま|twinkle|おはよう！', '1f319': 'つき|twinkle|おやすみ！', '23f0': 'めざましどけい|bell|おきて！',
  't-aka': 'さんかく|clack|カチッ！', 't-ao': 'しかく|clack|カチッ！', 't-kiiro': 'しかく|clack|カチッ！', 't-ouchi': 'おうち|clack|できた！', '1f9f2': 'じしゃく|clack|くっついた！', '1f3f0': 'おしろ|twinkle|',
  // seen only inside the stories
  'me': 'Tちゃん|boing|くすぐったい！', 'dog': 'いぬ|bark|ワン ワン！', '1f4a7': 'しずく|splash|ぽたん！', '1f4a6': 'みず|splash|ばしゃ！', '1f41f': 'さかな|splash|ぴち ぴち！', 'c-chairo': 'ちゃいろ|wobble|', '1f3b5': 'おんぷ|piano|ラララ♪', '1f683': 'でんしゃ|toot|がたん ごとん！',
  '1f9e6': 'くつした|pop|', 'board': 'スケボー|whoosh|', '1f956': 'フランスパン|pop|カリッ！', '1f469-1f3fb': 'おみせの ひと|twinkle|いらっしゃいませ！', '1f9c2': 'しお|shake|ぱら ぱら…', '1f34e': 'りんご|pop|', '1f3e0': 'いえ|bell|ただいま！', '1f9f8': 'くまさん|boing|', '1f367': 'かきごおり|twinkle|つめたい！', '1f381': 'プレゼント|twinkle|わーい！',
  '1f3a8': 'えのぐ|wobble|なにいろ？', '1f58d': 'クレヨン|pop|', '1f408': 'ねこ|pop|ニャー！', '1f5bc': 'え|twinkle|きれい！', '1f58c': 'ふで|whoosh|ぬり ぬり…', '270f': 'えんぴつ|pop|かき かき…',
  '1f6df': 'うきわ|splash|ぷか ぷか…', '1f986': 'あひる|splash|ガー ガー！', '1f97d': 'ゴーグル|pop|', '1f945': 'ゴール|cheer|シュート！', '1f45f': 'くつ|clack|タッ タッ！', '1f3c5': 'メダル|twinkle|きらきら！',
  '1f3e2': 'ビル|beep|たかい！', '1f308': 'にじ|twinkle|', '1f4aa-1f3fb': 'ちから|drum|ムキ ムキ！',
  '1f334': 'やしのき|whoosh|ざわ ざわ…', '1f980': 'かに|snip|チョキ チョキ！', '1f41a': 'かい|twinkle|', '26f5': 'ヨット|splash|すいー！',
  '1f42c': 'いるか|splash|ジャンプ！', '1f420': 'さかな|pop|ぷく ぷく…', 'one': 'ワン|boing|いち！', 'cube': 'つみき|clack|',
  'sankaku': 'さんかく|pop|', 'maru': 'まる|pop|', 'shikaku': 'しかく|pop|', 'heart': 'ハート|twinkle|だいすき！',
  'c-aka': 'あか|wobble|', 'c-ao': 'あお|wobble|', 'c-kiiro': 'きいろ|wobble|', 'c-midori': 'みどり|wobble|',
  'c-murasaki': 'むらさき|wobble|', 'c-orange': 'オレンジ|wobble|', 'c-pink': 'ピンク|wobble|', 'p-naka': 'なか|pop|はこの なか！',
  'p-ushiro': 'うしろ|pop|はこの うしろ！', '1f337': 'チューリップ|twinkle|', '1f33c': 'はな|twinkle|', 'ichigo': 'いちごさん|boing|みつかった！',
  '1f98b': 'ちょうちょ|twinkle|ひら ひら…', '1f41d': 'はち|buzz|ブーン！', '1f941': 'たいこ|drum|ドン ドン！', '1f3b8': 'ギター|strum|ジャーン！',
  '1f3b9': 'ピアノ|piano|', '1f3b6': 'おんぷ|piano|ラララ♪', '1f689': 'えき|beep|ドアが しまります！', '1f6a6': 'しんごう|beep|あお！ すすめ！',
  '1f333': 'き|whoosh|ざわ ざわ…', '1f332': 'き|whoosh|ざわ ざわ…', '1f33b': 'ひまわり|twinkle|', '1f685': 'しんかんせん|whoosh|ビューン！',
  '1f682': 'きかんしゃ|toot|シュッ シュッ ポッポー！', '1f514': 'ベル|bell|チリン チリン！', '1f697': 'くるま|horn|ブッブー！', '1f6a9': 'はた|whoosh|',
  '26bd': 'ボール|boing|', '1f415': 'いぬ|bark|ワン ワン！', 'bike': 'バイク|whoosh|しゅっぱつ！', '1f3c1': 'ゴール|cheer|やったー！',
  '1f3c6': 'トロフィー|cheer|いちばん！', 'skate': 'いちごさん|whoosh|はやい はやい！', '1f418': 'ぞう|trumpet|パオーン！', '1f992': 'きりん|crunch|くびが ながいよ！',
  '1f412': 'さる|chatter|ウキー！', '1f981': 'ライオン|roar|ガオー！', '1f438': 'かえる|ribbit|ケロ ケロ！', '1f422': 'かめ|pop|のそ のそ…',
  '1f98d': 'ゴリラ|drum|ウホ ウホ！', '1f427': 'ペンギン|chirp|よち よち…', '1f426': 'とり|chirp|チュン チュン！', '1f99c': 'オウム|chirp|オハヨー！',
  '1f3ea': 'コンビニ|beep|いらっしゃいませ！', '1f35e': 'パン|pop|ふわ ふわ！', '1f9c1': 'カップケーキ|pop|あまい！', '1f370': 'ケーキ|pop|おいしい！',
  '1f373': 'フライパン|sizzle|ジュージュー！', '1f955': 'にんじん|crunch|ポリ ポリ！', '1f359': 'おにぎり|pop|いただきます！', '1f35a': 'ごはん|pop|ほか ほか！',
  '1f345': 'トマト|wobble|', '1f952': 'きゅうり|crunch|ポリ ポリ！', '1f95a': 'たまご|crunch|パカッ！', '1f353': 'いちご|pop|あまい！',
  '1f349': 'すいか|crunch|シャリ シャリ！', '1f366': 'アイス|twinkle|つめたい！', '1f347': 'ぶどう|pop|', '1f369': 'ドーナツ|wobble|まんなかが ない！',
  '1f36e': 'プリン|wobble|ぷる ぷる！', '1f34c': 'バナナ|pop|', '1f36a': 'クッキー|crunch|サク サク！', '1f34a': 'みかん|pop|すっぱい！',
  '26f0': 'やま|bell|やっほー！', '1f43f': 'りす|crunch|カリ カリ！', '1f344': 'きのこ|pop|にょき！', '1f43b': 'くま|roar|ガオー！',
  'cloud': 'くも|whoosh|ふわ ふわ…', '1f6a0': 'ロープウェイ|bell|', '1f315': 'つき|twinkle|', '1f407': 'うさぎ|boing|ぴょん ぴょん！',
  '2b50': 'ほし|twinkle|キラ キラ！', '1f6f8': 'ユーフォー|ufo|ピロピロピロ！', '1f680': 'ロケット|rocket|3、 2、 1、 ゴー！', '2604': 'ながれぼし|twinkle|おねがい！',
  '1fa99': 'コイン|coin|', '26c4': 'ゆきだるま|wobble|あついよー！', '1f9e3': 'マフラー|pop|あったかい！', '1f9ca': 'こおり|twinkle|つめたい！',
  '1f38f': 'こいのぼり|whoosh|', '1f338': 'さくら|twinkle|ひら ひら…', '1f383': 'かぼちゃ|roar|おばけだぞー！', '1f341': 'もみじ|whoosh|ひら ひら…',
  '1f384': 'クリスマスツリー|bell|メリー クリスマス！', '1f30f': 'ちきゅう|twinkle|', '1f998': 'カンガルー|boing|ぴょーん！', '1f43c': 'パンダ|crunch|もぐ もぐ…',
  '1f433': 'くじら|splash|プシュー！', '2708': 'ひこうき|whoosh|ゴォー！', '1f6a2': 'ふね|ship|ボー！', 'blocks': 'はてな？|coin|コイン ゲット！',
  'marble': 'ビーだま|marble|ころ ころ…', 'domino': 'ドミノ|clack|パタ パタ パタ！'
};

// Acorns and stones for his pocket: one lies in every land, and a new one is there the next day. [picture, name]
const FINDS = [['donguri', 'どんぐり'], ['1faa8', 'いし'], ['ishi', 'つるつるの いし'], ['kira', 'きらきらの いし']];
// Where it lies: the emptiest spot at either side of the path, away from the pictures and the path's buttons. nodes: [x percent, y percent].
const findSpot = (l, nodes) => {
  const c = SCENERY[l.story], W = 1240, box = (q, n) => q ? [[q[0] + n / W * 50, q[1] + 8, n]] : [];
  const near = [...c.still.map(t => [t[1], t[2], t[3]]), ...nodes.map(n => [n[0], n[1], 100]), ...(c.blocks || []).map(q => [q[0], q[1], 150]), ...box(c.ramp, 220), ...box(c.domino, 220)];
  let best = [16, 50], room = -1e9;
  for (const x of [6, 16, 22, 78, 84, 94]) for (let y = 14; y <= 92; y += 2) {
    const d = Math.min(...near.map(q => Math.max(Math.abs(q[0] - x) / 100 * W, Math.abs(q[1] - y) / 100 * l.h) - q[2] / 2)); if (d > room) { room = d; best = [x, y]; }
  }
  return best;
};
