// 名言データ（古今東西の偉人・有名人・格言 50選・読みやすい改行調整済み）
const QUOTES = [
  { text: '始めることが、\nすなわち半分終えたことである。', author: 'アリストテレス' },
  { text: '天才とは、1％のひらめきと\n99％の努力である。', author: 'トーマス・エジソン' },
  { text: '千里の道も一歩から。', author: '老子' },
  { text: '為せば成る、\n為さねば成らぬ何事も。', author: '上杉鷹山' },
  { text: '今日できることを\n明日に延ばすな。', author: 'ベンジャミン・フランクリン' },
  { text: '小さなことを積み重ねることが、\nとんでもないところへ行くただひとつの道。', author: 'イチロー' },
  { text: '夢見ることができれば、\nそれは実現できる。', author: 'ウォルト・ディズニー' },
  { text: '困難の中に、機会がある。', author: 'アルベルト・アインシュタイン' },
  { text: '人間は負けたら終わりなのではない。\n辞めたら終わりなのだ。', author: 'リチャード・ニクソン' },
  { text: '明日死ぬかのように生きよ。\n永遠に生きるかのように学べ。', author: 'マハトマ・ガンジー' },
  { text: '限界を決めているのは、\nいつも自分自身だ。', author: 'マイケル・ジョーダン' },
  { text: '精神一到何事か成らざらん。', author: '朱熹' },
  { text: '人間は一生のうちに\n逢うべき人には必ず逢える。', author: '森信三' },
  { text: '志を立ててもって\n万事の源となす。', author: '吉田松陰' },
  { text: '世の人は我を何とも言わば言え、\n我なす事は我のみぞ知る。', author: '坂本龍馬' },
  { text: '努力する人は希望を語り、\n怠ける人は不満を語る。', author: '井上靖' },
  { text: 'できると思えばできる、\nできないと思えばできない。', author: 'ヘンリー・フォード' },
  { text: '雨垂れ石を穿つ。', author: '漢書' },
  { text: '行動は必ずしも幸福をもたらさないが、\n行動のないところに幸福はない。', author: 'ベンジャミン・ディズレーリ' },
  { text: '今この瞬間に全力を尽くせ。', author: 'ヨハン・ヴォルフガング・フォン・ゲーテ' },
  { text: '最も強い者が生き残るのではなく、\n変化できる者が生き残る。', author: 'チャールズ・ダーウィン' },
  { text: '下を向いていたら、\n虹を見つけることはできないよ。', author: 'チャールズ・チャップリン' },
  { text: '勝つ意欲はたいして重要ではない。\n重要なのは準備する意欲だ。', author: 'ボビー・ナイト' },
  { text: '自分自身を信じてみるだけでいい。\nきっと、生きる道が見えてくる。', author: 'ゲーテ' },
  { text: '歩み続ける限り、\n遅さは問題ではない。', author: '孔子' },
  { text: '逆境は、人間を鍛える\n最高の師である。', author: 'セネカ' },
  { text: '壁というのは、\nできる人にしかやってこない。', author: 'イチロー' },
  { text: 'まず、一番難しいことから始めよ。', author: 'デール・カーネギー' },
  { text: '知識は力なり。', author: 'フランシス・ベーコン' },
  { text: '準備を怠ることは、\n失敗を準備することと同じだ。', author: 'ベンジャミン・フランクリン' },
  { text: 'どんなに長い夜でも、\n必ず朝は来る。', author: 'ウィリアム・シェイクスピア' },
  { text: '一番の近道は、\n遠回りに見える地道な努力だ。', author: '野口英世' },
  { text: 'やる気があるときなら誰でもできる。\n本当の成功者はやる気がないときでもやる。', author: 'フィル・ジャクソン' },
  { text: '人が想像できることは、\n必ず人が実現できる。', author: 'ジュール・ヴェルヌ' },
  { text: '人間万事塞翁が馬。', author: '淮南子' },
  { text: '失敗とは、より賢く再挑戦するための\n良い機会にすぎない。', author: 'ヘンリー・フォード' },
  { text: '今日という日は、\n残りの人生の最初の日である。', author: 'チャールズ・ディードリッヒ' },
  { text: '情熱なくして、\n偉大なことが達成されたことはない。', author: 'ラルフ・ワルド・エマーソン' },
  { text: '迷ったら、前へ。苦しかったら、前に。\nつらかったら、前に。', author: '星野仙一' },
  { text: '一点に集中せよ。\n光も集めれば火を起こす。', author: 'アレクサンダー・グラハム・ベル' },
  { text: '学問に王道なし。', author: 'ユークリッド' },
  { text: '己の欲せざる所は\n人に施す勿れ。', author: '孔子' },
  { text: '石の上にも三年。', author: '日本のことわざ' },
  { text: '勝って兜の緒を締めよ。', author: '北条氏綱' },
  { text: '夢なき者に成功なし。', author: '吉田松陰' },
  { text: '大きな木も、\n最初は小さな種から始まる。', author: '老子' },
  { text: '自分に打ち勝つことは、\n最も偉大な勝利である。', author: 'プラトン' },
  { text: '不可能とは、事実ではなく\n単なる思い込みだ。', author: 'モハメド・アリ' },
  { text: '一日の計は朝にあり。', author: '日本のことわざ' },
  { text: '全力でやったことには、\n後悔は残らない。', author: '松下幸之助' }
];

const quoteBoxEl = document.querySelector('.quote-box');
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const changeQuoteBtn = document.getElementById('change-quote-btn');

// 日付ベースで初期表示のインデックスを決定（日替わり）
function getDailyQuoteIndex() {
  const now = new Date();
  const daysSinceEpoch = Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
  return daysSinceEpoch % QUOTES.length;
}

let currentQuoteIndex = getDailyQuoteIndex();

function renderQuote(index, withFireEffect = false) {
  const quote = QUOTES[index];
  quoteTextEl.textContent = `「${quote.text}」`;
  quoteAuthorEl.textContent = `― ${quote.author}`;

  if (withFireEffect && quoteBoxEl) {
    quoteBoxEl.classList.remove('is-igniting');
    void quoteBoxEl.offsetWidth;
    quoteBoxEl.classList.add('is-igniting');
  }
}

// 切り替えボタン押下時は現在と異なる名言へ切り替え＋火のエフェクト発動
changeQuoteBtn.addEventListener('click', () => {
  if (QUOTES.length <= 1) return;
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * QUOTES.length);
  } while (nextIndex === currentQuoteIndex);
  currentQuoteIndex = nextIndex;
  renderQuote(currentQuoteIndex, true);
});

renderQuote(currentQuoteIndex, false);

// ToDoの追加・完了・削除
// 保存先は、このブラウザ内のlocalStorageです。
const STORAGE_KEY = 'class-todo-items-v1';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

let todos = loadTodos();
render();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: crypto.randomUUID(), text, completed: false });
  input.value = '';
  saveAndRender();
  input.focus();
});

function loadTodos() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function render() {
  list.replaceChildren();

  for (const todo of todos) {
    const item = document.createElement('li');
    item.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = Boolean(todo.completed);
    check.setAttribute('aria-label', todo.text + 'を完了にする');
    check.addEventListener('change', () => {
      todo.completed = check.checked;
      saveAndRender();
    });

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.setAttribute('aria-label', todo.text + 'を削除');
    deleteButton.addEventListener('click', () => {
      todos = todos.filter(item => item.id !== todo.id);
      saveAndRender();
    });

    item.append(check, text, deleteButton);
    list.append(item);
  }

  emptyMessage.hidden = todos.length > 0;
}