// All learning content lives here. Edit this file to change stories, words or phrases.
// Story text markup: spaces separate words, {漢字|かな} adds furigana,
// and ^は marks the particle は, which is read "wa".
// "say" is what the computer voice reads; "en" is shown on the grown-ups page only.
// ichigo puts Ichigo-san the turtle in a scene.
// one: the same for One the cube. Beside T-san both are [x, motion, ground] and always drawn at their true
// small size. On a close-up page (close: 1, no T-san) they are [x, y, scale, motion]. cam: [center x, zoom].
// cubes: [x, y, columns, rows]. op: [sign, x, y].
// place: [x, y, scale, object, position] draws a box, table or chair.
// extra: a set piece from EXTRA in art.js, such as the ramp or dominoes.
// Scene props: [picture, x, y, size, motion] on a 1200 x 600 stage.

const STORIES = [
  { id: 'umi', title: 'うみ', pic: '1f980', kanji: '水', bg: 'beach', en: 'The sea',
    pages: [
      { t: 'Tさん^は うみに きました。', say: 'ティーさんは、海に来ました。', en: 'T-san came to the sea.', who: ['peace', 330], props: [['1f41a', 760, 480, 70]] },
      { t: 'ざぶん！ {水|みず}が つめたい！', say: 'ざぶん！水が、冷たい！', en: 'Splash! The water is cold!', who: ['cheer', 560, 'jump'], props: [['1f4a7', 380, 300, 70, 'float'], ['1f4a7', 790, 270, 90, 'float']] },
      { t: 'あ、 かにさんが いました。', say: 'あ、カニさんがいました。', en: 'Oh, there was a crab.', who: ['point', 340], props: [['1f980', 740, 410, 170, 'side']] },
      { t: '「かにさん、 こんにちは！」', say: 'カニさん、こんにちは！', en: '"Hello, Mr. Crab!"', who: ['wave', 340, 'talk'], props: [['1f980', 740, 410, 170, 'hop']] },
      { t: 'かにさんと いっしょに ピース！', say: 'カニさんと一緒に、ピース！', en: 'A peace sign together with the crab!', who: ['peace', 380], props: [['1f980', 680, 390, 200, 'hop'], ['2b50', 930, 230, 80, 'float']] }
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
      { t: 'ワンも いちごさんも おおよろこび！', say: 'ワンも、いちごさんも、大喜び！', en: 'One and Ichigo-san are both so happy!', who: ['cheer', 560], one: [660, 'hop'], ichigo: [750, 'bob'], cam: [610, 1.2] }
    ],
    q: { t: '{一|いち} たす {一|いち}^は？', a: 'cube*2', o: [['cube*1', 'いち'], ['cube*2', 'に'], ['cube*3', 'さん']] },
    talk: { ask: 'どの かずが すき？', say: 'どの数が好き？', frame: '＿＿＿が すき！', en: 'Which number do you like?' } },

  { id: 'doko', title: 'いちごさん^は どこ？', pic: 'ichigo', kanji: '中', bg: 'room', en: 'Where is Ichigo-san?',
    pages: [
      { t: 'かくれんぼ しよう！ もう いいかい？', say: 'かくれんぼしよう！もういいかい？', en: 'Let\'s play hide-and-seek! Ready or not?', who: ['wave', 520, 'talk'], ichigo: [650, 'hop'], cam: [600, 1.2] },
      { t: 'はこの {上|うえ}？ いません。', say: '箱の上？いません。', en: 'On top of the box? Not there.', who: ['point', 480], place: [600, 395, .68, 'はこ'], cam: [600, 1.2] },
      { t: 'つくえの {下|した}？ いません。', say: '机の下？いません。', en: 'Under the table? Not there.', who: ['point', 440], place: [560, 290, 1.12, 'つくえ'], cam: [600, 1.2] },
      { t: 'いすの うしろ？ いません。', say: '椅子の後ろ？いません。', en: 'Behind the chair? Not there.', who: ['point', 440], place: [540, 290, 1.12, 'いす'], cam: [600, 1.2] },
      { t: 'あ！ しっぽが みえます。', say: 'あ！しっぽが見えます。', en: 'Oh! I can see a tail.', close: 1, place: [280, 165, 1.6, 'はこ', 'しっぽ'] },
      { t: 'いました！ はこの {中|なか}です！', say: 'いました！箱の中です！', en: 'Found! In the box!', close: 1, place: [280, 165, 1.6, 'はこ', 'なか'] }
    ],
    q: { t: 'いちごさん^は どこに いましたか？', a: 'p-naka', o: [['p-ue', 'はこの うえ'], ['p-naka', 'はこの なか'], ['p-shita', 'つくえの した']] },
    talk: { ask: 'かくれんぼで どこに かくれる？', say: 'かくれんぼで、どこに隠れる？', frame: '＿＿＿の ＿＿＿に かくれる！', en: 'Where do you hide in hide-and-seek? (for example つくえの した)' } },

  { id: 'densha', title: 'でんしゃ', pic: '1f683', kanji: '口', bg: 'station', en: 'The train',
    pages: [
      { t: 'Tさん^は でんしゃに のります。', say: 'ティーさんは、電車に乗ります。', en: 'T-san is getting on a train.', who: ['wave', 250], props: [['1f683', 560, 210, 330, 'arrive']] },
      { t: 'ドアが あきます。 プシュー！', say: 'ドアが開きます。プシュー！', en: 'The doors open. Pshhh!', who: ['cheer', 260], props: [['1f683', 520, 190, 360]] },
      { t: 'がたん ごとん、 がたん ごとん。', say: 'がたん、ごとん、がたん、ごとん。', en: 'Clickety-clack, clickety-clack.', bg: 'rail', props: [['1f683', 280, 210, 300, 'rattle'], ['1f683', 570, 210, 300, 'rattle']] },
      { t: 'まどから やまが みえます。', say: '窓から、山が見えます。', en: 'You can see a mountain from the window.', bg: 'window', who: ['point', 330] },
      { t: 'つきました！ {出口|でぐち}^は あっちです。', say: '着きました！出口は、あっちです。', en: 'We arrived! The exit is over there.', who: ['point', 380], sign: '出口' }
    ],
    q: { t: 'なにに のりましたか？', a: '1f683', o: [['1f68c', 'バス'], ['1f683', 'でんしゃ'], ['1f6a2', 'ふね']] },
    talk: { ask: 'でんしゃで どこに いきたい？', say: '電車で、どこに行きたい？', frame: '＿＿＿に いきたい！', en: 'Where do you want to go by train?' } },

  { id: 'korokoro', title: 'ころころ マシン', pic: '1f6a9', kanji: '車', bg: 'room', en: 'The rolling machine',
    pages: [
      { t: 'ビーだまが ころころ。', say: 'ビー玉が、ころころ。', en: 'The marble goes roll, roll.', who: ['point', 280], extra: 'ramp' },
      { t: 'ドミノが ぱたぱた！', say: 'ドミノが、ぱたぱた！', en: 'The dominoes go flip, flap!', who: ['cheer', 280], extra: 'domino' },
      { t: '{車|くるま}が すーっと はしります。', say: '車が、すーっと走ります。', en: 'The car glides along.', props: [['1f697', 520, 350, 170, 'run']] },
      { t: 'ベルが ちりん、 ちりん！', say: 'ベルが、ちりん、ちりん！', en: 'The bell goes ding, ding!', who: ['cheer', 330], props: [['1f514', 700, 230, 220, 'swing']] },
      { t: 'はたが あがりました！', say: '旗が上がりました！', en: 'The flag went up!', who: ['cheer', 330, 'jump'], extra: 'flag' },
      { t: '「できた！ もう いっかい！」', say: 'できた！もう一回！', en: '"It worked! One more time!"', who: ['peace', 520, 'talk'], one: [650, 'hop'], cam: [600, 1.2] }
    ],
    q: { t: 'なにが あがりましたか？', a: '1f6a9', o: [['1f697', 'くるま'], ['1f514', 'ベル'], ['1f6a9', 'はた']] },
    talk: { ask: 'なにを ころがしたい？', say: '何を転がしたい？', frame: '＿＿＿を ころがしたい！', en: 'What do you want to roll?' } },

  { id: 'inu', title: 'しろい いぬ', pic: '1f436', kanji: '犬', bg: 'park', en: 'The white dog',
    pages: [
      { t: 'こうえんに しろい {犬|いぬ}が います。', say: '公園に、白い犬がいます。', en: 'There is a white dog in the park.', who: ['wave', 300], dog: [690, 370, 'side'] },
      { t: '{犬|いぬ}^は ボールが だいすき。', say: '犬は、ボールが大好き。', en: 'The dog loves balls.', dog: [400, 340, 'hop'], props: [['26bd', 760, 430, 110, 'float']] },
      { t: 'Tさんが ボールを なげます。 えい！', say: 'ティーさんが、ボールを投げます。えい！', en: 'T-san throws the ball. Hup!', who: ['cheer', 260], props: [['26bd', 720, 150, 90, 'throw']] },
      { t: '{犬|いぬ}が はしります。 はやい、 はやい！', say: '犬が走ります。速い、速い！', en: 'The dog runs. So fast!', dog: [430, 370, 'run'], props: [['26bd', 860, 440, 90, 'float']] },
      { t: '「ワン！」 もう いっかい！', say: 'ワン！もう一回！', en: '"Woof!" One more time!', who: ['peace', 360], dog: [660, 370, 'hop'], props: [['26bd', 960, 450, 80]] },
      { t: '「ワン！」 「はい、 ワンです！」', say: 'ワン！はい、ワンです！', en: '"Woof!" "Yes, I\'m One!" (wan is both a dog\'s bark and how One\'s name sounds)', dog: [380, 388, 'hop'], one: [690, 'hop'], cam: [600, 1.2] }
    ],
    q: { t: 'いぬ^は なにが すきですか？', a: '26bd', o: [['1f34e', 'りんご'], ['1f4d6', 'ほん'], ['26bd', 'ボール']] },
    talk: { ask: 'どんな どうぶつが すき？', say: 'どんな動物が好き？', frame: '＿＿＿が すき！', en: 'What animal do you like?' } },

  { id: 'pan', title: 'パンやさん', pic: '1f35e', kanji: '三', bg: 'shop', en: 'The bakery',
    pages: [
      { t: 'いい におい！ パンやさんです。', say: 'いい匂い！パン屋さんです。', en: 'What a nice smell! It is the bakery.', who: ['cheer', 330], props: [['1f35e', 740, 340, 130], ['1f956', 900, 330, 140]] },
      { t: 'まるい パン。 ながい パン。', say: '丸いパン。長いパン。', en: 'Round bread. Long bread.', bread: 1, props: [['1f956', 680, 220, 260]] },
      { t: '「パンを {三|みっ}つ ください。」', say: 'パンを三つ、ください。', en: '"Three breads, please."', who: ['peace', 300, 'talk'], props: [['1f35e', 620, 340, 120], ['1f35e', 760, 340, 120], ['1f35e', 900, 340, 120]] },
      { t: '「はい、 どうぞ。」 「ありがとう！」', say: 'はい、どうぞ。ありがとう！', en: '"Here you are." "Thank you!"', who: ['wave', 300, 'talk'], clerk: 1, props: [['1f469-1f3fb', 790, 200, 170, 'bob']] },
      { t: 'もぐもぐ。 おいしいね！', say: 'もぐもぐ。おいしいね！', en: 'Munch munch. Yummy!', who: ['cheer', 500], props: [['1f35e', 300, 290, 100, 'float'], ['1f35e', 830, 280, 100, 'float']] },
      { t: '「いちごさんの せなかも メロンパン！」', say: 'いちごさんの背中も、メロンパン！', en: '"Ichigo-san\'s back is a melon pan too!"', who: ['point', 490, 'talk'], ichigo: [650, 'hop', 440], props: [['1f35e', 740, 368, 74], ['1f956', 830, 366, 78]], cam: [640, 1.2] }
    ],
    q: { t: 'パンを いくつ かいましたか？', a: '1f35e*3', o: [['1f35e*1', 'ひとつ'], ['1f35e*2', 'ふたつ'], ['1f35e*3', 'みっつ']] },
    talk: { ask: 'なにを たべたい？', say: '何を食べたい？', frame: '＿＿＿を ください！', en: 'What do you want to eat?' } },

  { id: 'ryouri', title: 'おにぎりを つくろう', pic: '1f359', kanji: '手', bg: 'kitchen', en: 'Making rice balls',
    pages: [
      { t: '{手|て}を あらいます。 ごしごし。', say: '手を洗います。ごしごし。', en: 'T-san washes hands. Scrub, scrub.', who: ['point', 330], extra: 'tap' },
      { t: 'ごはんに しおを ぱらぱら。', say: 'ご飯に、塩を、ぱらぱら。', en: 'Sprinkle salt on the rice.', who: ['point', 330], props: [['1f35a', 640, 300, 190], ['1f9c2', 880, 200, 120, 'swing']] },
      { t: 'りょうてで にぎります。 ぎゅっ、 ぎゅっ！', say: '両手で握ります。ぎゅっ、ぎゅっ！', en: 'Press it with both hands. Squeeze, squeeze!', who: ['cheer', 330], extra: 'rice' },
      { t: 'のりを まきます。', say: '海苔を巻きます。', en: 'Wrap it in seaweed.', who: ['point', 330], extra: 'nori' },
      { t: 'さんかくの おにぎりが できました！', say: '三角のおにぎりが、できました！', en: 'A triangle rice ball is ready!', who: ['cheer', 330, 'jump'], props: [['1f359', 680, 230, 240, 'hop']] },
      { t: '「いただきます！」 もぐもぐ。', say: 'いただきます！もぐもぐ。', en: '"Let\'s eat!" Munch munch.', who: ['peace', 450, 'talk'], ichigo: [590, 'bob', 468], props: [['1f359', 690, 398, 72], ['1f359', 780, 398, 72]], cam: [560, 1.2] }
    ],
    q: { t: 'なにを つくりましたか？', a: '1f359', o: [['1f370', 'ケーキ'], ['1f359', 'おにぎり'], ['1f35e', 'パン']] },
    talk: { ask: 'なにを つくりたい？', say: '何を作りたい？', frame: '＿＿＿を つくりたい！', en: 'What do you want to cook? A good one to ask while cooking together.' } },

  { id: 'yama', title: 'やまのぼり', pic: '26f0', kanji: '山', bg: 'mountain', en: 'Climbing a mountain',
    pages: [
      { t: 'きょう^は {山|やま}に のぼります。', say: '今日は、山に登ります。', en: 'Today we climb a mountain.', who: ['point', 330], props: [] },
      { t: 'いち、 に！ いち、 に！', say: 'いち、に！いち、に！', en: 'One, two! One, two!', who: ['cheer', 520, 'walk'], props: [['1f332', 180, 270, 200], ['1f332', 900, 290, 180]] },
      { t: 'おおきい きが あります。', say: '大きい木があります。', en: 'There is a big tree.', who: ['point', 330], props: [['1f333', 660, 150, 380]] },
      { t: '「やっほー！」', say: 'やっほー！', en: '"Yoo-hoo!"', bg: 'peak', who: ['cheer', 520, 'talk'] },
      { t: '{山|やま}も いいました。 「やっほー！」', say: '山も言いました。やっほー！', en: 'The mountain said it too. "Yoo-hoo!"', bg: 'peak', face: 1, who: ['wave', 250] },
      { t: 'いちごさんも いいました。 「やっほー！」', say: 'いちごさんも言いました。やっほー！', en: 'Ichigo-san said it too. "Yoo-hoo!"', bg: 'peak', who: ['cheer', 500], ichigo: [610, 'hop'], cam: [600, 1.2] }
    ],
    q: { t: 'どこに いきましたか？', a: '26f0', o: [['26f0', 'やま'], ['1f689', 'えき'], ['1f3ea', 'コンビニ']] },
    talk: { ask: 'そとで なにを して あそぶ？', say: '外で、何をして遊ぶ？', frame: '＿＿＿を して あそぶ！', en: 'What do you play outside?' } },

  { id: 'tsuki', title: 'つきの うさぎ', pic: '1f407', kanji: '月', bg: 'night', en: 'The rabbit on the moon',
    pages: [
      { t: 'よるに なりました。', say: '夜になりました。', en: 'Night has come.', who: ['down', 340], props: [['1f3e0', 700, 310, 210]] },
      { t: 'まるい {月|つき}が でて います。', say: '丸い月が、出ています。', en: 'A round moon is out.', who: ['point', 330], props: [['1f315', 780, 150, 220, 'float']] },
      { t: 'ロケットで しゅっぱつ！', say: 'ロケットで、出発！', en: 'Off we go in a rocket!', props: [['1f680', 470, 150, 280, 'fly'], ['1f315', 930, 190, 130]] },
      { t: '{月|つき}に うさぎさんが いました。', say: '月に、うさぎさんがいました。', en: 'There was a rabbit on the moon.', bg: 'moon', who: ['wave', 300], props: [['1f407', 700, 340, 210, 'hop']] },
      { t: '「おもちを どうぞ！」 ぺったん、 ぺったん。', say: 'お餅を、どうぞ！ぺったん、ぺったん。', en: '"Have some mochi!" Pound, pound.', bg: 'moon', who: ['cheer', 300], mochi: 1, props: [['1f407', 820, 310, 200, 'hop']] },
      { t: 'いちごさんも おもちを たべました。', say: 'いちごさんも、お餅を食べました。', en: 'Ichigo-san ate some mochi too.', bg: 'moon', who: ['peace', 390], mochi: 1, ichigo: [490, 'bob'], props: [['1f407', 780, 390, 130]], cam: [600, 1.2] }
    ],
    q: { t: 'つきに だれが いましたか？', a: '1f407', o: [['1f43b', 'くまさん'], ['1f407', 'うさぎさん'], ['1f980', 'かにさん']] },
    talk: { ask: 'ロケットで どこに いく？', say: 'ロケットで、どこに行く？', frame: 'ロケットで ＿＿＿に いく！', en: 'Where will you go by rocket?' } },

  { id: 'jump', title: 'ジャンプの くに', pic: '1fa99', kanji: '右', bg: 'jump', en: 'Jump Land',
    pages: [
      { t: 'ジャンプの くにに つきました！', say: 'ジャンプの国に、着きました！', en: 'T-san arrived in Jump Land!', who: ['wave', 330], props: [['1fa99', 620, 260, 80, 'float'], ['1fa99', 740, 220, 80, 'float'], ['1fa99', 860, 260, 80, 'float']] },
      { t: 'ぴょん！ コインを とりました。', say: 'ぴょん！コインを取りました。', en: 'Boing! T-san got a coin.', who: ['cheer', 560, 'jump'], props: [['1fa99', 690, 230, 110, 'float']] },
      { t: '{右|みぎ}に いこう！ ダッシュ！', say: '右に行こう！ダッシュ！', en: 'Let\'s go right! Dash!', who: ['point', 400, 'walk'], op: [['→', 820, 400]] },
      { t: '{左|ひだり}から ボール！ ジャンプ！', say: '左から、ボール！ジャンプ！', en: 'A ball from the left! Jump!', who: ['cheer', 720, 'jump'], props: [['26bd', 300, 410, 100, 'side']] },
      { t: 'はしごを のぼります。', say: 'はしごを登ります。', en: 'T-san climbs the ladder.', who: ['point', 480, 'walk'], extra: 'ladder', props: [['2b50', 880, 135, 85, 'float']] },
      { t: 'ゴール！ やったね！', say: 'ゴール！やったね！', en: 'Goal! We did it!', who: ['peace', 330], extra: 'flag', one: [470, 'hop'] }
    ],
    q: { t: 'なにを とりましたか？', a: '1fa99', o: [['1f34e', 'りんご'], ['1fa99', 'コイン'], ['1f4d6', 'ほん']] },
    talk: { ask: 'どんな ゲームが すき？', say: 'どんなゲームが好き？', frame: '＿＿＿の ゲームが すき！', en: 'What kind of game do you like?' } },

  { id: 'yuki', title: 'ゆきの ひ', pic: '26c4', kanji: '木', bg: 'snow', en: 'A snowy day',
    pages: [
      { t: 'あさ おきたら、 ゆきでした。', say: '朝起きたら、雪でした。', en: 'When T-san woke up, there was snow.', who: ['cheer', 420], props: [['1f3e0', 720, 280, 240]] },
      { t: 'まちも {木|き}も まっしろ！', say: '町も木も、真っ白！', en: 'The town and the trees are all white!', who: ['point', 330], props: [['1f3e0', 640, 320, 170], ['1f3e0', 960, 330, 150]] },
      { t: 'ゆきだるまを つくります。', say: '雪だるまを作ります。', en: 'T-san makes a snowman.', who: ['point', 340, 'walk'], balls: 1 },
      { t: 'マフラーも あげました。', say: 'マフラーも、あげました。', en: 'T-san gave it a scarf too.', who: ['point', 330], props: [['26c4', 640, 260, 280], ['1f9e3', 960, 340, 100, 'float']] },
      { t: '「ゆきだるまさん、 あったかいね！」', say: '雪だるまさん、あったかいね！', en: '"You\'re nice and warm, Mr. Snowman!"', who: ['peace', 370, 'talk'], ichigo: [500, 'bob'], props: [['26c4', 620, 260, 280, 'hop']] }
    ],
    q: { t: 'なにを つくりましたか？', a: '26c4', o: [['1f359', 'おにぎり'], ['1f370', 'ケーキ'], ['26c4', 'ゆきだるま']] },
    talk: { ask: 'ゆきで なにを して あそぶ？', say: '雪で、何をして遊ぶ？', frame: 'ゆきで ＿＿＿を する！', en: 'What will you play in the snow?' } }
];

const LEVELS = [
  { name: 'みじかい ことば', en: 'Short words', words: [['いぬ', '1f415'], ['ねこ', '1f408'], ['かに', '1f980'], ['ほし', '2b50'], ['つき', '1f319'], ['くま', '1f43b'], ['うし', '1f404'], ['かさ', '2602']] },
  { name: 'ながい ことば', en: 'Longer words', words: [['りんご', '1f34e'], ['さかな', '1f41f'], ['うさぎ', '1f407'], ['くるま', '1f697'], ['たまご', '1f95a'], ['すいか', '1f349'], ['にわとり', '1f414'], ['おにぎり', '1f359']] },
  { name: 'ちいさい もじ', en: 'Tricky sounds: small っ ゃ ゅ ょ and long vowels', words: [['きっぷ', '1f3ab'], ['らっこ', '1f9a6'], ['おちゃ', '1f375'], ['でんしゃ', '1f683'], ['ひこうき', '2708'], ['きょうりゅう', '1f996'], ['ぎゅうにゅう', '1f95b'], ['しょうぼうしゃ', '1f692']] },
  { name: 'カタカナの ことば', en: 'Katakana words', words: [['バス', '1f68c'], ['パン', '1f35e'], ['トマト', '1f345'], ['バナナ', '1f34c'], ['ピアノ', '1f3b9'], ['ボール', '26bd'], ['ケーキ', '1f370'], ['ロケット', '1f680']] },
  { name: 'かたちの ことば', en: 'Shape words', free: 1, words: [['まる', 'maru'], ['さんかく', 'sankaku'], ['しかく', 'shikaku'], ['ながしかく', 'nagashikaku'], ['だえん', 'daen'], ['ハート', 'heart']] },
  { name: 'ばしょの ことば', en: 'Place words', free: 1, words: [['うえ', 'p-ue'], ['した', 'p-shita'], ['なか', 'p-naka'], ['まえ', 'p-mae'], ['うしろ', 'p-ushiro'], ['となり', 'p-tonari']] },
  { name: 'りょうりの ことば', en: 'Cooking words', free: 1, words: [['ごはん', '1f35a'], ['しお', '1f9c2'], ['にんじん', '1f955'], ['きゅうり', '1f952'], ['スプーン', '1f944'], ['フライパン', '1f373']] },
  { name: 'のりものの ことば', en: 'Trains and other vehicles', free: 1, words: [['しんかんせん', '1f685'], ['ちかてつ', '1f687'], ['ふね', '1f6a2'], ['じてんしゃ', '1f6b2'], ['トラック', '1f69a'], ['ヘリコプター', '1f681']] }
];
const NEED = 6; // words read in a level before the next one opens

const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ を ん',
  'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
const ALIKE = {
  h: ['さきち', 'ぬめあ', 'ねれわ', 'はほま', 'るろ', 'いりこ', 'たに', 'くへし', 'つう', 'らろ', 'すむ', 'けはに'],
  k: ['シツ', 'ソンリ', 'クケタ', 'ウワフ', 'コユヨ', 'スヌ', 'チテ', 'ナメ', 'マム', 'ルレ', 'アマ', 'ロコ']
};

const KANJI = [
  ['山', 'やま', '26f0', 'mountain'], ['川', 'かわ', '1f3de', 'river'], ['木', 'き', '1f333', 'tree'], ['日', 'ひ', '2600', 'sun, day'],
  ['月', 'つき', '1f319', 'moon'], ['火', 'ひ', '1f525', 'fire'], ['水', 'みず', '1f4a7', 'water'], ['犬', 'いぬ', '1f415', 'dog'],
  ['口', 'くち', '1f444', 'mouth, opening'], ['人', 'ひと', '1f9cd', 'person'], ['雨', 'あめ', '2614', 'rain'], ['一', 'いち', '#1', 'one'], ['二', 'に', '#2', 'two'], ['三', 'さん', '#3', 'three'], ['四', 'よん', '#4', 'four'], ['五', 'ご', '#5', 'five'],
  ['上', 'うえ', 'p-ue', 'on, up'], ['下', 'した', 'p-shita', 'under, down'], ['中', 'なか', 'p-naka', 'in, inside'],
  ['車', 'くるま', '1f697', 'car'], ['手', 'て', '270b', 'hand'], ['右', 'みぎ', '#→', 'right'], ['左', 'ひだり', '#←', 'left'],
  ['六', 'ろく', '#6', 'six'], ['七', 'なな', '#7', 'seven'], ['八', 'はち', '#8', 'eight'], ['九', 'きゅう', '#9', 'nine'], ['十', 'じゅう', '#10', 'ten']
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
    ['おなまえ^は？', 'Tです！', 'バナナです！'], ['なにが すき？', 'でんしゃが すき！', 'おやすみ！'], ['ともだちに なろう！', 'うん、 なろう！', 'ただいま！']] }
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
  ['days', '5にち あそんだ', '2600', s => s.days.length >= 5, 'Played on five different days (they need not be in a row)']
];

// The adventure path: one land per story. Each land is a short run of steps, in order.
// kana: [0 hiragana / 1 katakana, characters to practice]. kanji: characters met in this land.
const LANDS = [
  { story: 'umi', color: '#f3d7a0', deco: ['1f41a', '1f980'], words: [0, 0, 4], kana: [0, 'さきちぬめねれるろは'], kanji: '水川', scene: 'friend' },
  { story: 'kazu', song: 'wan', color: '#ffe9a6', deco: ['cube', 'sankaku'], words: [4, 0, 6], kana: [0, 'いこりけにまほたなお'], kanji: '一二四', math: 'add' },
  { story: 'doko', song: 'ichigo', color: '#ffd3da', deco: ['ichigo', 'p-tonari'], words: [5, 0, 6], kana: [0, 'るろつうらちてそわれ'], kanji: '上下中', math: 'where' },
  { story: 'densha', song: 'densha', color: '#bfe0ee', deco: ['1f683', '1f689'], words: [0, 4, 8], kana: [1, 'あいうえおかきくけこ'], kanji: '口人' },
  { story: 'korokoro', color: '#c9e7c4', deco: ['1f685', '1f514'], words: [7, 0, 6], kana: [1, 'ぱぴぷぺぽばびぶべぼ'], kanji: '車', math: 'count', scene: 'youchien' },
  { story: 'inu', song: 'chocho', color: '#a5d584', deco: ['1f333', '26bd'], words: [1, 0, 4], kana: [1, 'さしすせそたちつてと'], kanji: '犬', math: 'shape', scene: 'park' },
  { story: 'pan', color: '#ffd08a', deco: ['1f35e', '1f3ea'], words: [1, 4, 8], kana: [1, 'なにぬねのはひふへほ'], kanji: '三五', math: 'count', scene: 'store' },
  { story: 'ryouri', song: 'onigiri', color: '#f9c9a8', deco: ['1f359', '1f373'], words: [6, 0, 6], kana: [0, 'がぎぐげござじずぜぞ'], kanji: '手七', math: 'where' },
  { story: 'yama', color: '#86bf72', deco: ['26f0', '1f332'], words: [2, 0, 4], kana: [1, 'まみむめもやゆよ'], kanji: '山日' },
  { story: 'tsuki', color: '#274a7c', deco: ['1f680', '1f315'], words: [2, 4, 8], kana: [1, 'らりるれろわん'], kanji: '月六', math: 'times' },
  { story: 'jump', color: '#8fd0ee', deco: ['1fa99', '2b50'], words: [3, 0, 5], kana: [1, 'だでどがぎぐげごじず'], kanji: '右左', math: 'add' },
  { story: 'yuki', color: '#eef7fb', deco: ['26c4', '1f332'], words: [3, 0, 8], kana: [1, 'がぎぐげござじずぜぞばびぶべぼぱぴぷぺぽ'], kanji: '木雨火', scene: 'home' }
];
BADGES.push(
  ['land1', 'うみを クリア', '1f980', s => s.path['umi-end'], 'Finished the first land on the path'],
  ['land4', '4つの くにを クリア', '1f35e', s => Object.keys(s.path).filter(k => k.endsWith('-end')).length >= 4, 'Finished four lands'],
  ['land7', 'ぼうけん クリア！', '26c4', s => LANDS.every(l => s.path[l.story + '-end']), 'Finished the whole path'],
  ['add', 'たしざん めいじん', 'one', s => s.math?.add?.ok >= 10, 'Got 10 additions right'],
  ['times', 'かけざん めいじん', 'cube', s => s.math?.times?.ok >= 10, 'Got 10 multiplications right'],
  ['where', 'かくれんぼ めいじん', 'ichigo', s => s.math?.where?.ok >= 10, 'Got 10 place questions right'],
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
  { id: 'wan', title: 'ワンさんの うた', pic: 'one', bg: 'room', en: 'One’s song (new words, tune of “Frère Jacques”)', bpm: 108,
    one: [470, 'hop'],
    lines: [['ワンさん ワンさん', 'C1 D1 E1 C1 C1 D1 E1 C1'], ['あそぼ あそぼ', 'E1 F1 G2 E1 F1 G2'], ['いち に さん し', 'G.5 A.5 G.5 F.5 E1 C1'], ['いち に さん し', 'G.5 A.5 G.5 F.5 E1 C1'], ['やった！ やった！', "C1 G,1 C2 C1 G,1 C2"]] }
];
BADGES.push(['song', 'うたが だいすき', '1f3b5', s => Object.keys(s.sung || {}).length >= 3, 'Sang three different songs']);
