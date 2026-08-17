/* =========================================================
   24タイプ性格診断
   20問・4択
========================================================= */


/* =========================================================
   1. 質問データ
========================================================= */

const questions = [

  {
    category: "人間関係",
    question: "初対面の人が集まる場所では？",
    choices: [
      {
        text: "自分から話しかける",
        scores: { action: 3, leadership: 1 }
      },
      {
        text: "話しかけられたら楽しく話す",
        scores: { empathy: 2, adaptability: 1 }
      },
      {
        text: "まず周りの様子を見る",
        scores: { logic: 2, independence: 1 }
      },
      {
        text: "話しやすそうな人を探す",
        scores: { empathy: 3 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "友達から「最近ちょっと悩んでいて……」と相談されたら？",
    choices: [
      {
        text: "まず話を全部聞く",
        scores: { empathy: 3 }
      },
      {
        text: "「こうしたら？」と解決策を考える",
        scores: { logic: 3 }
      },
      {
        text: "自分の似た経験を話す",
        scores: { empathy: 1, adaptability: 2 }
      },
      {
        text: "「大丈夫！なんとかなるよ！」と励ます",
        scores: { action: 2, adaptability: 1 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "グループで意見が割れてしまいました。あなたは？",
    choices: [
      {
        text: "自分の意見をはっきり主張する",
        scores: { action: 2, independence: 2 }
      },
      {
        text: "全員の意見を聞いてまとめる",
        scores: { leadership: 3, empathy: 1 }
      },
      {
        text: "一番合理的な案を探す",
        scores: { logic: 3 }
      },
      {
        text: "誰かが傷ついていないか気になる",
        scores: { empathy: 3 }
      }
    ]
  },

  {
    category: "恋愛",
    question: "好きな人ができたら？",
    choices: [
      {
        text: "自分から積極的にアプローチする",
        scores: { action: 3 }
      },
      {
        text: "相手の気持ちを探りながら距離を縮める",
        scores: { empathy: 3 }
      },
      {
        text: "相手の好みや性格をじっくり分析する",
        scores: { logic: 3 }
      },
      {
        text: "自然に一緒にいる時間を増やす",
        scores: { adaptability: 2, empathy: 1 }
      }
    ]
  },

  {
    category: "恋愛",
    question: "恋人とケンカしてしまったときは？",
    choices: [
      {
        text: "すぐに話し合って解決したい",
        scores: { action: 3 }
      },
      {
        text: "相手の気持ちが落ち着くまで待つ",
        scores: { empathy: 3 }
      },
      {
        text: "何が原因だったのか整理する",
        scores: { logic: 3 }
      },
      {
        text: "とりあえず謝って仲直りする",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "目上の人",
    question: "目上の人から自分と違う意見を言われたら？",
    choices: [
      {
        text: "「私はこう思います」と伝える",
        scores: { independence: 3, action: 1 }
      },
      {
        text: "まず相手の考えを理解する",
        scores: { empathy: 2, adaptability: 1 }
      },
      {
        text: "正しいかどうかを冷静に考える",
        scores: { logic: 3 }
      },
      {
        text: "相手を立てながら自分の意見も伝える",
        scores: { leadership: 1, adaptability: 2 }
      }
    ]
  },

  {
    category: "後輩・部下",
    question: "後輩や部下が失敗してしまいました。",
    choices: [
      {
        text: "「次はどうすればいいか」を一緒に考える",
        scores: { leadership: 3 }
      },
      {
        text: "「誰でも失敗するよ」と安心させる",
        scores: { empathy: 3 }
      },
      {
        text: "原因を分析して改善策を考える",
        scores: { logic: 3 }
      },
      {
        text: "まず自分がフォローしてあげる",
        scores: { empathy: 2, action: 1 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "誰かが明らかに落ち込んでいるとき、あなたは？",
    choices: [
      {
        text: "「どうしたの？」と聞く",
        scores: { action: 2, empathy: 1 }
      },
      {
        text: "そっと寄り添う",
        scores: { empathy: 3 }
      },
      {
        text: "何があったのか状況を見る",
        scores: { logic: 3 }
      },
      {
        text: "相手が元気になるようなことをする",
        scores: { action: 2, adaptability: 1 }
      }
    ]
  },

  {
    category: "日常生活",
    question: "旅行の計画を立てるなら？",
    choices: [
      {
        text: "予定をびっしり決める",
        scores: { logic: 2, leadership: 1 }
      },
      {
        text: "みんなの希望を聞いて決める",
        scores: { empathy: 2, leadership: 1 }
      },
      {
        text: "移動時間や費用を比較する",
        scores: { logic: 3 }
      },
      {
        text: "「現地で決めればいいじゃん！」",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "自分が悪くないのに謝らなければならない状況になったら？",
    choices: [
      {
        text: "納得できないので謝らない",
        scores: { independence: 3 }
      },
      {
        text: "関係が壊れるくらいなら謝る",
        scores: { empathy: 2, adaptability: 1 }
      },
      {
        text: "なぜ謝る必要があるのか説明する",
        scores: { logic: 3 }
      },
      {
        text: "とりあえず謝って、その後で話し合う",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "仕事・勉強",
    question: "仕事や勉強で大きなミスをしてしまった！",
    choices: [
      {
        text: "すぐに報告して対処する",
        scores: { action: 3 }
      },
      {
        text: "周囲に迷惑をかけたことを気にする",
        scores: { empathy: 3 }
      },
      {
        text: "原因を徹底的に分析する",
        scores: { logic: 3 }
      },
      {
        text: "まず気持ちを切り替える",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "友達同士で一人だけ話に入れていない人がいたら？",
    choices: [
      {
        text: "自分から話題を振る",
        scores: { action: 2, leadership: 1 }
      },
      {
        text: "その人が話しやすい話題に変える",
        scores: { empathy: 3 }
      },
      {
        text: "なぜ入れないのか状況を見る",
        scores: { logic: 3 }
      },
      {
        text: "自然にその人の隣に行く",
        scores: { empathy: 2, adaptability: 1 }
      }
    ]
  },

  {
    category: "リーダーシップ",
    question: "自分がリーダーになったら？",
    choices: [
      {
        text: "どんどん指示を出す",
        scores: { leadership: 3, action: 1 }
      },
      {
        text: "みんなの意見を聞く",
        scores: { empathy: 2, leadership: 2 }
      },
      {
        text: "効率的な方法を考える",
        scores: { logic: 3 }
      },
      {
        text: "一人ひとりの得意なことを見つける",
        scores: { empathy: 2, leadership: 2 }
      }
    ]
  },

  {
    category: "恋愛",
    question: "大切な人が自分のことを誤解していたら？",
    choices: [
      {
        text: "すぐに誤解を解く",
        scores: { action: 3 }
      },
      {
        text: "相手がそう思った理由を聞く",
        scores: { empathy: 3 }
      },
      {
        text: "事実を整理して説明する",
        scores: { logic: 3 }
      },
      {
        text: "時間が経てば分かってもらえると思う",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "あなたにとって「良い人間関係」とは？",
    choices: [
      {
        text: "お互いに言いたいことを言える関係",
        scores: { independence: 2, empathy: 1 }
      },
      {
        text: "相手の気持ちを理解し合える関係",
        scores: { empathy: 3 }
      },
      {
        text: "適度な距離感を保てる関係",
        scores: { independence: 3 }
      },
      {
        text: "一緒にいて自然体でいられる関係",
        scores: { adaptability: 2, empathy: 1 }
      }
    ]
  },

  {
    category: "日常生活",
    question: "突然予定が変更になったら？",
    choices: [
      {
        text: "すぐに代わりの予定を考える",
        scores: { action: 2, logic: 1 }
      },
      {
        text: "周りの人が困っていないか確認する",
        scores: { empathy: 3 }
      },
      {
        text: "変更の理由や状況を整理する",
        scores: { logic: 3 }
      },
      {
        text: "「まあ、そういうこともある」と切り替える",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "仕事・勉強",
    question: "新しい仕事を任されたら？",
    choices: [
      {
        text: "まずやってみる",
        scores: { action: 3 }
      },
      {
        text: "周りに相談しながら進める",
        scores: { empathy: 2, adaptability: 1 }
      },
      {
        text: "最初にしっかり調べてから始める",
        scores: { logic: 3 }
      },
      {
        text: "自分なりの方法を試してみる",
        scores: { independence: 2, action: 1 }
      }
    ]
  },

  {
    category: "後輩・部下",
    question: "後輩があなたに頼らず、一人で頑張っています。",
    choices: [
      {
        text: "「困ったらいつでも言って」と声をかける",
        scores: { empathy: 2, leadership: 1 }
      },
      {
        text: "本人が助けを求めるまで見守る",
        scores: { independence: 2, adaptability: 1 }
      },
      {
        text: "進み具合を確認して必要なら助言する",
        scores: { leadership: 2, logic: 1 }
      },
      {
        text: "一緒にやってみようと誘う",
        scores: { action: 2, empathy: 1 }
      }
    ]
  },

  {
    category: "恋愛",
    question: "好きな人とのデート。あなたなら？",
    choices: [
      {
        text: "自分が行きたい場所を提案する",
        scores: { action: 2, independence: 1 }
      },
      {
        text: "相手が喜びそうな場所を選ぶ",
        scores: { empathy: 3 }
      },
      {
        text: "口コミや評判を調べて決める",
        scores: { logic: 3 }
      },
      {
        text: "その日の気分で決める",
        scores: { adaptability: 3 }
      }
    ]
  },

  {
    category: "人間関係",
    question: "あなたが苦手な人と一緒に仕事をすることになったら？",
    choices: [
      {
        text: "必要なことははっきり伝える",
        scores: { independence: 2, action: 1 }
      },
      {
        text: "相手の良いところを探す",
        scores: { empathy: 3 }
      },
      {
        text: "感情を入れず仕事として割り切る",
        scores: { logic: 2, independence: 1 }
      },
      {
        text: "できるだけ自然に距離を取る",
        scores: { adaptability: 2, independence: 1 }
      }
    ]
  },

  {
    category: "あなた自身",
    question: "最後に、あなたが一番大切にしているのは？",
    choices: [
      {
        text: "自分らしく前に進むこと",
        scores: { action: 2, independence: 2 }
      },
      {
        text: "大切な人とのつながり",
        scores: { empathy: 3, leadership: 1 }
      },
      {
        text: "納得できる答えを見つけること",
        scores: { logic: 3, independence: 1 }
      },
      {
        text: "無理をせず自然体でいること",
        scores: { adaptability: 3, empathy: 1 }
      }
    ]
  }

];


/* =========================================================
   2. 24タイプデータ
========================================================= */

const types = [

  {
    id: 1,
    name: "パズー",
    typeName: "冒険リーダー型",
    symbol: "🚂",
    catchphrase: "考えるより、まず動く！熱量で道を切り開くタイプ。",
    description:
      "あなたは行動力と人を巻き込む力を持っています。困っている人を見つけたら、自分から動いて状況を変えようとするタイプ。多少の失敗を恐れず、一歩踏み出せることが大きな魅力です。",
    strength:
      "行動が早く、周囲を前向きな方向へ動かせるところ。",
    weakness:
      "勢いが先行して、細かい確認を後回しにしてしまうことがあります。",
    love:
      "好きになったら比較的まっすぐ。駆け引きよりも、気持ちを行動で伝えるタイプです。",
    friendship:
      "友達のためならすぐに動く、頼れる存在。場を盛り上げることも得意です。",
    superior:
      "目上の人にも礼儀は守りつつ、自分の意見をしっかり持つタイプです。",
    junior:
      "後輩には「まずやってみよう！」と背中を押すタイプ。挑戦する勇気を与えます。",
    compatible: 8
  },

  {
    id: 2,
    name: "サン",
    typeName: "熱血信念型",
    symbol: "🐺",
    catchphrase: "譲れないものがある。自分の信念を貫くタイプ。",
    description:
      "あなたは芯が強く、納得できないことには簡単に流されません。人や物事に対して真剣に向き合うため、ときには熱くなりすぎることもありますが、その真っすぐさが周囲を動かします。",
    strength:
      "信念が強く、大切なものを守ろうとするところ。",
    weakness:
      "自分の正しさに集中すると、相手の考えを受け入れにくくなることがあります。",
    love:
      "好きな人にはとても一途。中途半端な関係より、深い関係を求めます。",
    friendship:
      "広く浅くより、狭く深く。信頼した友達はとても大切にします。",
    superior:
      "立場よりも、その人の考えや行動を見て判断するタイプです。",
    junior:
      "甘やかすより、本人の成長のために厳しく向き合うタイプです。",
    compatible: 7
  },

  {
    id: 3,
    name: "サツキ",
    typeName: "愛されリーダー型",
    symbol: "🌼",
    catchphrase: "周囲を見ながら、みんなを前に進めるタイプ。",
    description:
      "責任感と面倒見の良さを持つあなた。自分だけが楽しければいいとは考えず、周囲の人が安心できる状態を作ろうとします。自然とリーダー役を任されることも多いでしょう。",
    strength:
      "周囲への気配りと責任感を両立できるところ。",
    weakness:
      "人のことを優先しすぎて、自分の疲れに気づきにくいことがあります。",
    love:
      "相手を大切にする現実的な恋愛タイプ。付き合うと面倒見がとても良いです。",
    friendship:
      "相談役になりやすく、グループでは自然とまとめ役になります。",
    superior:
      "礼儀と責任感を大切にし、信頼される部下になりやすいタイプです。",
    junior:
      "後輩の面倒をよく見ます。困っている人を放っておけません。",
    compatible: 9
  },

  {
    id: 4,
    name: "ナウシカ",
    typeName: "理想リーダー型",
    symbol: "🦋",
    catchphrase: "強さと優しさを両方持つ、理想追求型。",
    description:
      "あなたは行動力だけでなく、周囲への深い理解も持っています。自分だけが正しいと考えるのではなく、複雑な状況でも全体を見ようとするタイプです。",
    strength:
      "理想を持ちながら、現実に向けて行動できるところ。",
    weakness:
      "自分一人で問題を背負い込みすぎることがあります。",
    love:
      "相手の内面を深く理解したいタイプ。表面的な関係では満足しにくいでしょう。",
    friendship:
      "相談されることが多く、相手の立場に立って考えることができます。",
    superior:
      "敬意を払いながらも、必要なことは勇気を持って伝えるタイプです。",
    junior:
      "一方的に答えを教えるより、本人が気づくように導きます。",
    compatible: 10
  },

  {
    id: 5,
    name: "ハウル",
    typeName: "自由なカリスマ型",
    symbol: "✨",
    catchphrase: "自分の世界観で周囲を魅了する、自由人タイプ。",
    description:
      "あなたは独自の感性を持ち、型にはまることをあまり好みません。気分や直感を大切にする一方、大切な人を守る場面では意外なほど強い力を発揮します。",
    strength:
      "独自の魅力と発想力で、周囲に新しい刺激を与えるところ。",
    weakness:
      "気分に左右されやすく、興味のないことへの集中力が続きにくいことがあります。",
    love:
      "恋愛では魅力的で自由。ただし、本気になると意外と一途です。",
    friendship:
      "一緒にいて楽しい人。予想外の発言で場を面白くするタイプです。",
    superior:
      "上下関係よりも、自分が納得できるかどうかを重視します。",
    junior:
      "細かく管理するより、自由にやらせて才能を引き出します。",
    compatible: 6
  },

  {
    id: 6,
    name: "アシタカ",
    typeName: "冷静な実行型",
    symbol: "🏹",
    catchphrase: "感情に流されず、静かに正解へ進むタイプ。",
    description:
      "あなたは冷静さと行動力のバランスに優れています。感情的な対立に巻き込まれても、一歩引いて状況を見ることができます。",
    strength:
      "冷静な判断と責任感を持って行動できるところ。",
    weakness:
      "自分の感情を抑えすぎてしまうことがあります。",
    love:
      "派手なアプローチより、行動で愛情を示すタイプです。",
    friendship:
      "困ったときに頼りになる、静かな信頼型の友人です。",
    superior:
      "礼儀を重視しつつ、筋が通らないことには流されません。",
    junior:
      "感情的に叱るより、冷静に成長をサポートします。",
    compatible: 4
  },

  {
    id: 7,
    name: "シータ",
    typeName: "優しいサポート型",
    symbol: "🌿",
    catchphrase: "相手の気持ちを感じ取り、そっと支えるタイプ。",
    description:
      "あなたは人の気持ちに敏感で、相手が何を求めているのかを自然に察することができます。目立つよりも、誰かの力になることに喜びを感じるタイプです。",
    strength:
      "優しさと共感力で、周囲に安心感を与えるところ。",
    weakness:
      "相手を優先しすぎて、自分の本音を後回しにしがちです。",
    love:
      "相手の気持ちを大切にする一途なタイプ。じっくり関係を育てます。",
    friendship:
      "相談相手として非常に頼られやすいタイプです。",
    superior:
      "相手を尊重しながら、丁寧にコミュニケーションを取ります。",
    junior:
      "失敗を責めるより、まず安心させてから成長を促します。",
    compatible: 2
  },

  {
    id: 8,
    name: "トトロ",
    typeName: "癒やしの包容型",
    symbol: "🌳",
    catchphrase: "そこにいるだけで安心される、包容力タイプ。",
    description:
      "あなたは無理に目立たなくても、周囲に安心感を与えることができます。相手を急かさず、自然体で受け止めることが得意です。",
    strength:
      "包容力と安心感。人をホッとさせる力があります。",
    weakness:
      "自分から積極的に問題を解決することを後回しにすることがあります。",
    love:
      "穏やかで安心できる恋愛を好みます。長く付き合うほど魅力が増すタイプです。",
    friendship:
      "一緒にいると落ち着くと言われることが多いでしょう。",
    superior:
      "無理に出しゃばらず、相手を立てながら信頼関係を築きます。",
    junior:
      "見守りながら必要なときに手を差し伸べるタイプです。",
    compatible: 1
  },

  {
    id: 9,
    name: "千尋",
    typeName: "静かな成長型",
    symbol: "🌱",
    catchphrase: "環境に適応しながら、最後には自分の力で進むタイプ。",
    description:
      "あなたは状況を見ながら少しずつ自分の力を発揮するタイプです。最初から前に出るわけではありませんが、必要な場面では驚くほどの粘り強さを見せます。",
    strength:
      "適応力と成長力。経験を自分の力に変えられます。",
    weakness:
      "最初の一歩を踏み出すまでに時間がかかることがあります。",
    love:
      "少しずつ距離を縮めるタイプ。信頼できる相手にはとても誠実です。",
    friendship:
      "相手に合わせるのが上手で、幅広いタイプと仲良くできます。",
    superior:
      "相手を尊重しながら、自分の考えも少しずつ伝えられます。",
    junior:
      "相手の成長を待ちながら、必要なときだけサポートします。",
    compatible: 3
  },

  {
    id: 10,
    name: "ソフィー",
    typeName: "世話焼き姉御型",
    symbol: "🧵",
    catchphrase: "人の面倒を見るのが得意な、頼れる姉御タイプ。",
    description:
      "あなたは責任感が強く、困っている人を見ると放っておけません。現実的に物事を進める力があり、周囲から頼られることが多いでしょう。",
    strength:
      "責任感と面倒見の良さ。",
    weakness:
      "何でも自分で抱え込んでしまう傾向があります。",
    love:
      "相手を現実的に支えるタイプ。言葉より行動で愛情を示します。",
    friendship:
      "困ったときに真っ先に頼りたくなる存在です。",
    superior:
      "仕事をきちんとこなし、信頼を積み上げるタイプです。",
    junior:
      "厳しさと優しさのバランスがあり、成長を本気で考えます。",
    compatible: 4
  },

  {
    id: 11,
    name: "ポルコ",
    typeName: "孤高の職人気質型",
    symbol: "✈️",
    catchphrase: "自分のスタイルを貫く、孤高のスペシャリスト。",
    description:
      "あなたは周囲に合わせるより、自分が納得できるスタイルを大切にします。人との距離感を上手に保ちながら、自分の得意分野では強い力を発揮します。",
    strength:
      "自立心と専門性。",
    weakness:
      "人に頼ることが苦手になりやすいタイプです。",
    love:
      "ベタベタした関係より、お互いを尊重できる恋愛を好みます。",
    friendship:
      "友達は多くなくても、長く続く深い関係を築きます。",
    superior:
      "必要以上に媚びず、自分の仕事で信頼を得るタイプです。",
    junior:
      "細かく干渉せず、本人の力を尊重します。",
    compatible: 12
  },

  {
    id: 12,
    name: "ジコ坊",
    typeName: "現実派プロデュース型",
    symbol: "🍚",
    catchphrase: "現実を見ながら、ちゃっかり道を作るタイプ。",
    description:
      "あなたは理想だけでなく現実もしっかり見ています。状況に応じて柔軟に立ち回ることができ、困ったときの対応力にも優れています。",
    strength:
      "現実的な判断力と柔軟性。",
    weakness:
      "損得を考えすぎてしまうことがあります。",
    love:
      "一緒にいて楽しく、現実的に支え合える関係を好みます。",
    friendship:
      "場の空気を読みながら、うまく人間関係を回すタイプです。",
    superior:
      "相手の考えを読み、上手に関係を築きます。",
    junior:
      "現実的なアドバイスをして、本人が動きやすい環境を作ります。",
    compatible: 11
  },

  {
    id: 13,
    name: "メイ",
    typeName: "好奇心爆発型",
    symbol: "🌽",
    catchphrase: "気になったら一直線！好奇心で世界を広げるタイプ。",
    description:
      "あなたは好奇心が強く、新しいものを見るとすぐに試したくなります。考えるより体験することで学ぶタイプです。",
    strength:
      "好奇心と行動力。",
    weakness:
      "興味が次々と移り、最後まで続けるのが苦手なことがあります。",
    love:
      "好きになったら気持ちが顔や態度に出やすいタイプです。",
    friendship:
      "一緒にいると楽しく、場を明るくする存在です。",
    superior:
      "素直なところが魅力。ただし、思ったことが顔に出やすいです。",
    junior:
      "楽しく挑戦させながら、経験から学ばせるタイプです。",
    compatible: 14
  },

  {
    id: 14,
    name: "キキ",
    typeName: "自立チャレンジャー型",
    symbol: "🧹",
    catchphrase: "自分の力で道を切り開く、努力型チャレンジャー。",
    description:
      "あなたは自立心が強く、自分でできるようになりたいという気持ちがあります。最初は不安でも、経験を積みながら確実に成長していきます。",
    strength:
      "努力を継続して自分の力に変えるところ。",
    weakness:
      "できない自分を責めすぎることがあります。",
    love:
      "対等な関係を好み、お互いに成長できる恋愛を求めます。",
    friendship:
      "適度な距離感を保ちながら、困ったときには助け合うタイプです。",
    superior:
      "素直に学びながら、最終的には自分のやり方を見つけます。",
    junior:
      "本人に挑戦させ、必要なときだけ助けるタイプです。",
    compatible: 13
  },

  {
    id: 15,
    name: "カルシファー",
    typeName: "気分屋クリエイター型",
    symbol: "🔥",
    catchphrase: "気分が乗れば最強！独特の感性を持つタイプ。",
    description:
      "あなたは感性が豊かで、自分が面白いと思ったことには驚くほどの集中力を発揮します。型にはめられるより自由に考える方が得意です。",
    strength:
      "発想力と独自性。",
    weakness:
      "気分が乗らないと本来の力を発揮しにくいことがあります。",
    love:
      "一見自由ですが、大切な相手には意外と尽くします。",
    friendship:
      "一緒にいると刺激があり、飽きない友人タイプです。",
    superior:
      "自由を尊重してくれる相手とは良い関係を築けます。",
    junior:
      "型にはめず、本人の個性を伸ばそうとします。",
    compatible: 5
  },

  {
    id: 16,
    name: "ネコバス",
    typeName: "自由奔放サポート型",
    symbol: "🐈",
    catchphrase: "必要なときに現れる、自由自在なサポーター。",
    description:
      "あなたは束縛されるのが苦手ですが、人が困っているときには意外なほど素早く動けます。自分のペースと人への優しさを両立するタイプです。",
    strength:
      "柔軟性とサービス精神。",
    weakness:
      "気分や状況によって行動が変わりやすいところがあります。",
    love:
      "自由を尊重しながら、一緒に楽しい時間を過ごしたいタイプです。",
    friendship:
      "フットワークが軽く、誘ったら来てくれる楽しい友人です。",
    superior:
      "堅苦しい関係より、自然体のコミュニケーションを好みます。",
    junior:
      "楽しく挑戦できる環境を作ります。",
    compatible: 8
  },

  {
    id: 17,
    name: "ハク",
    typeName: "静かな努力家型",
    symbol: "🐉",
    catchphrase: "表には出さず、静かに結果を出すタイプ。",
    description:
      "あなたは感情や考えをすべて表に出すタイプではありません。しかし内側には強い責任感と目的意識があります。",
    strength:
      "集中力と責任感。",
    weakness:
      "一人で抱え込んでしまいやすいところがあります。",
    love:
      "言葉よりも行動で大切な人を守るタイプです。",
    friendship:
      "必要なときに助けてくれる、静かな信頼型です。",
    superior:
      "与えられた役割をきっちり果たすタイプです。",
    junior:
      "言葉より背中で示し、必要なときだけ助言します。",
    compatible: 9
  },

  {
    id: 18,
    name: "湯婆婆",
    typeName: "パワフル経営者型",
    symbol: "💎",
    catchphrase: "場を支配するエネルギー！決断力抜群のタイプ。",
    description:
      "あなたは決断力とリーダーシップが強く、自分の考えを明確に持っています。周囲を動かす力があり、組織の中心に立つことも得意です。",
    strength:
      "決断力、交渉力、リーダーシップ。",
    weakness:
      "自分の考えを押し通しすぎることがあります。",
    love:
      "好きな相手には意外と面倒見がよく、強い愛情を注ぎます。",
    friendship:
      "頼られると強い。ただし、はっきりした関係を好みます。",
    superior:
      "相手の立場を理解しつつ、交渉する力があります。",
    junior:
      "要求は厳しめですが、成果を出した人はしっかり評価します。",
    compatible: 19
  },

  {
    id: 19,
    name: "カオナシ",
    typeName: "繊細な観察者型",
    symbol: "🌑",
    catchphrase: "周囲を深く観察する、繊細な感受性タイプ。",
    description:
      "あなたは場の空気や人の感情を細かく感じ取ることができます。静かに見えて、実は周囲から多くの情報を受け取っています。",
    strength:
      "観察力と繊細な感受性。",
    weakness:
      "周囲の感情に影響されすぎることがあります。",
    love:
      "好きな人をとても大切にしますが、相手に合わせすぎることがあります。",
    friendship:
      "相手の変化によく気づく聞き上手です。",
    superior:
      "相手の空気を読みながら慎重に関わります。",
    junior:
      "本人の気持ちを尊重し、急かさず見守ります。",
    compatible: 20
  },

  {
    id: 20,
    name: "もののけ姫",
    typeName: "反骨精神型",
    symbol: "🐾",
    catchphrase: "自分の信念を曲げない、芯の強いタイプ。",
    description:
      "あなたは周囲の常識に簡単には流されません。自分が大切だと思うもののためなら、多少の困難にも立ち向かえます。",
    strength:
      "信念と独立心。",
    weakness:
      "妥協することが苦手になりやすいタイプです。",
    love:
      "対等な関係を求め、一緒に強くなれる相手を好みます。",
    friendship:
      "信頼関係ができると非常に強い味方になります。",
    superior:
      "立場よりも、その人の行動や考えを重視します。",
    junior:
      "甘やかすより、自分の力で立てるように支えます。",
    compatible: 6
  },

  {
    id: 21,
    name: "ムスカ",
    typeName: "戦略家タイプ",
    symbol: "🔍",
    catchphrase: "先を読み、勝ち筋を考える戦略派タイプ。",
    description:
      "あなたは物事を客観的に分析し、効率的な方法を見つけるのが得意です。感情よりも状況を整理して考えることを好みます。",
    strength:
      "分析力と戦略性。",
    weakness:
      "合理性を優先しすぎると、人の感情を置き去りにしてしまうことがあります。",
    love:
      "相手をよく観察して距離を縮める慎重派です。",
    friendship:
      "困ったときに具体的な解決策を出してくれます。",
    superior:
      "筋道を立てて説明し、仕事で評価されるタイプです。",
    junior:
      "感情論より、具体的な改善方法を教えるタイプです。",
    compatible: 22
  },

  {
    id: 22,
    name: "フィオ",
    typeName: "合理的チャレンジャー型",
    symbol: "🛩️",
    catchphrase: "頭も行動力も使う、現実派チャレンジャー。",
    description:
      "あなたは考えるだけで終わらず、実際に行動へ移せるタイプです。現実的な判断と好奇心を組み合わせることができます。",
    strength:
      "論理性と実行力。",
    weakness:
      "効率を求めすぎて、遠回りを楽しめないことがあります。",
    love:
      "対等で刺激のある関係を好みます。",
    friendship:
      "頼られると具体的に動いてくれるタイプです。",
    superior:
      "仕事ができることで信頼を得るタイプです。",
    junior:
      "具体的な方法を示して、本人が動けるようにします。",
    compatible: 21
  },

  {
    id: 23,
    name: "ユパ",
    typeName: "知恵ある調停者型",
    symbol: "⚔️",
    catchphrase: "経験と冷静さで、対立をまとめるタイプ。",
    description:
      "あなたは経験や知識を活かしながら、感情的な対立を落ち着かせることができます。人と人の間に立つことが得意です。",
    strength:
      "判断力と調整力。",
    weakness:
      "周囲を優先して、自分の希望を後回しにすることがあります。",
    love:
      "穏やかで信頼できる関係を好みます。",
    friendship:
      "ケンカの仲裁役や相談役になりやすいタイプです。",
    superior:
      "相手を尊重しつつ、自分の考えも持っています。",
    junior:
      "経験を伝えながら、本人の判断を尊重します。",
    compatible: 24
  },

  {
    id: 24,
    name: "カンタ",
    typeName: "不器用な誠実型",
    symbol: "🌾",
    catchphrase: "口数は少なくても、行動で気持ちを示すタイプ。",
    description:
      "あなたは自分の気持ちを派手に表現するタイプではありません。しかし大切な人のためなら、照れながらも行動できます。",
    strength:
      "誠実さと責任感。",
    weakness:
      "素直に気持ちを表現するのが少し苦手です。",
    love:
      "好きな人には不器用ながら一途。行動に愛情が出ます。",
    friendship:
      "長く付き合うほど信頼が深まるタイプです。",
    superior:
      "口より仕事で信頼を積み上げます。",
    junior:
      "必要以上に干渉せず、困ったときには助けます。",
    compatible: 23
  }

];


/* =========================================================
   3. DOM
========================================================= */

const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const loadingScreen = document.getElementById("loading-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

const currentQuestionElement =
  document.getElementById("current-question");

const totalQuestionElement =
  document.getElementById("total-question");

const progressBar =
  document.getElementById("progress-bar");

const questionCategory =
  document.getElementById("question-category");

const questionText =
  document.getElementById("question-text");

const choicesContainer =
  document.getElementById("choices-container");


/* =========================================================
   4. 診断状態
========================================================= */

let currentQuestionIndex = 0;

let scores = {
  action: 0,
  empathy: 0,
  logic: 0,
  leadership: 0,
  independence: 0,
  adaptability: 0
};


/* =========================================================
   5. 画面切り替え
========================================================= */

function showScreen(screen) {

  document.querySelectorAll(".screen").forEach(function(element) {
    element.classList.remove("active");
  });

  screen.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* =========================================================
   6. 診断開始
========================================================= */

startButton.addEventListener("click", function() {

  resetDiagnosis();

  showScreen(questionScreen);

  showQuestion();

});


/* =========================================================
   7. リセット
========================================================= */

function resetDiagnosis() {

  currentQuestionIndex = 0;

  scores = {
    action: 0,
    empathy: 0,
    logic: 0,
    leadership: 0,
    independence: 0,
    adaptability: 0
  };

}


/* =========================================================
   8. 質問表示
========================================================= */

function showQuestion() {

  const question = questions[currentQuestionIndex];

  const questionNumber = currentQuestionIndex + 1;

  currentQuestionElement.textContent = questionNumber;

  totalQuestionElement.textContent = questions.length;

  questionCategory.textContent =
    question.category.toUpperCase();

  questionText.textContent =
    question.question;

  const progress =
    (questionNumber / questions.length) * 100;

  progressBar.style.width = progress + "%";

  choicesContainer.innerHTML = "";

  question.choices.forEach(function(choice, index) {

    const button =
      document.createElement("button");

    button.className = "choice-button";

    const letter =
      String.fromCharCode(65 + index);

    button.innerHTML = `
      <span class="choice-letter">${letter}</span>
      ${choice.text}
    `;

    button.addEventListener("click", function() {
      selectAnswer(choice);
    });

    choicesContainer.appendChild(button);

  });

}


/* =========================================================
   9. 回答処理
========================================================= */

function selectAnswer(choice) {

  Object.keys(choice.scores).forEach(function(key) {

    if (scores[key] !== undefined) {
      scores[key] += choice.scores[key];
    }

  });

  currentQuestionIndex++;

  if (currentQuestionIndex >= questions.length) {

    showLoading();

  } else {

    showQuestion();

  }

}


/* =========================================================
   10. 分析画面
========================================================= */

function showLoading() {

  showScreen(loadingScreen);

  setTimeout(function() {

    const result = calculateResult();

    displayResult(result);

    showScreen(resultScreen);

  }, 1300);

}


/* =========================================================
   11. 結果計算
========================================================= */

function calculateResult() {

  /*
    6つの性格軸から、

    ① メインタイプ
    ② セカンダリータイプ

    を決定します。
  */

  const dimensions = [
    {
      key: "action",
      value: scores.action
    },
    {
      key: "empathy",
      value: scores.empathy
    },
    {
      key: "logic",
      value: scores.logic
    },
    {
      key: "leadership",
      value: scores.leadership
    },
    {
      key: "independence",
      value: scores.independence
    },
    {
      key: "adaptability",
      value: scores.adaptability
    }
  ];

  dimensions.sort(function(a, b) {
    return b.value - a.value;
  });

  const primary =
    dimensions[0].key;

  const secondary =
    dimensions[1].key;

  /*
    6つのメイン軸 × 4つのセカンダリー傾向
    ＝ 24タイプ

    セカンダリーは以下の4グループに整理。
  */

  const secondaryGroup = getSecondaryGroup(
    secondary
  );

  const typeId =
    getTypeId(primary, secondaryGroup);

  const type =
    types.find(function(item) {
      return item.id === typeId;
    });

  /*
    隠れタイプ
    一番低い軸から簡易的に決定。
  */

  const lowest =
    dimensions[dimensions.length - 1].key;

  const hiddenType =
    getHiddenType(lowest);

  return {
    type: type,
    hiddenType: hiddenType
  };

}


/* =========================================================
   12. セカンダリーグループ
========================================================= */

function getSecondaryGroup(secondary) {

  if (
    secondary === "empathy" ||
    secondary === "leadership"
  ) {
    return "people";
  }

  if (
    secondary === "logic" ||
    secondary === "independence"
  ) {
    return "thinking";
  }

  if (
    secondary === "action"
  ) {
    return "drive";
  }

  return "flexible";

}


/* =========================================================
   13. 24タイプID
========================================================= */

function getTypeId(primary, group) {

  /*
    行動力
    1〜4

    共感力
    5〜8

    論理性
    9〜12

    リーダー力
    13〜16

    自立心
    17〜20

    柔軟性
    21〜24
  */

  const map = {

    action: {
      people: 1,
      thinking: 2,
      drive: 3,
      flexible: 4
    },

    empathy: {
      people: 5,
      thinking: 6,
      drive: 7,
      flexible: 8
    },

    logic: {
      people: 9,
      thinking: 10,
      drive: 11,
      flexible: 12
    },

    leadership: {
      people: 13,
      thinking: 14,
      drive: 15,
      flexible: 16
    },

    independence: {
      people: 17,
      thinking: 18,
      drive: 19,
      flexible: 20
    },

    adaptability: {
      people: 21,
      thinking: 22,
      drive: 23,
      flexible: 24
    }

  };

  return map[primary][group];

}


/* =========================================================
   14. 隠れタイプ
========================================================= */

function getHiddenType(lowestDimension) {

  const map = {

    action: 8,
    empathy: 11,
    logic: 13,
    leadership: 14,
    independence: 3,
    adaptability: 17

  };

  const typeId =
    map[lowestDimension] || 8;

  return types.find(function(item) {
    return item.id === typeId;
  });

}


/* =========================================================
   15. 結果表示
========================================================= */

function displayResult(result) {

  const type = result.type;

  const hiddenType = result.hiddenType;

  document.getElementById("result-type").textContent =
    type.name + "タイプ";

  document.getElementById("result-catchphrase").textContent =
    type.typeName + "｜" + type.catchphrase;

  document.getElementById("character-symbol").textContent =
    type.symbol;

  document.getElementById("character-name").textContent =
    type.name;

  document.getElementById("result-description").textContent =
    type.description;

  document.getElementById("friendship-text").textContent =
    type.friendship;

  document.getElementById("love-text").textContent =
    type.love;

  document.getElementById("superior-text").textContent =
    type.superior;

  document.getElementById("junior-text").textContent =
    type.junior;

  document.getElementById("strength-text").textContent =
    type.strength;

  document.getElementById("weakness-text").textContent =
    type.weakness;

  document.getElementById("hidden-type-name").textContent =
    hiddenType.name + "タイプ";

  document.getElementById("hidden-type-description").textContent =
    "あなたの中に眠っているもう一つの性格。「" +
    hiddenType.typeName +
    "」の要素も持っています。";

  const compatible =
    types.find(function(item) {
      return item.id === type.compatible;
    });

  document.getElementById("compatible-type").textContent =
    compatible.name + "タイプ";

  document.getElementById("compatible-description").textContent =
    "あなたとは違う魅力を持っているため、お互いの弱点を補い合いやすい組み合わせです。";


  /*
    スコア表示
  */

  setScore(
    "action",
    scores.action
  );

  setScore(
    "empathy",
    scores.empathy
  );

  setScore(
    "logic",
    scores.logic
  );

  setScore(
    "leadership",
    scores.leadership
  );

  setScore(
    "independence",
    scores.independence
  );

  setScore(
    "adaptability",
    scores.adaptability
  );

}


/* =========================================================
   16. スコア表示
========================================================= */

function setScore(name, value) {

  /*
    20問で最大60点程度になるため、
    60を基準に5段階表示。
  */

  const percentage =
    Math.min((value / 12) * 100, 100);

  const stars =
    Math.max(
      1,
      Math.min(
        5,
        Math.round(value / 2)
      )
    );

  const starText =
    "★".repeat(stars) +
    "☆".repeat(5 - stars);

  const bar =
    document.getElementById(
      "score-" + name
    );

  const text =
    document.getElementById(
      "score-" + name + "-text"
    );

  if (bar) {
    bar.style.width =
      percentage + "%";
  }

  if (text) {
    text.textContent =
      starText;
  }

}


/* =========================================================
   17. シェア
========================================================= */

document
  .getElementById("share-button")
  .addEventListener("click", function() {

    const resultName =
      document.getElementById("result-type").textContent;

    const text =
      "性格診断をやってみました！\n" +
      "私の結果は「" +
      resultName +
      "」でした🌿\n\n" +
      "あなたは何タイプ？";

    const url =
      window.location.href;

    if (navigator.share) {

      navigator.share({
        title: "24タイプ性格診断",
        text: text,
        url: url
      });

    } else {

      copyText(
        text + "\n" + url
      );

      alert(
        "診断結果をコピーしました！"
      );

    }

});


/* =========================================================
   18. コピー
========================================================= */

document
  .getElementById("copy-button")
  .addEventListener("click", function() {

    const resultName =
      document.getElementById("result-type").textContent;

    const text =
      "私の診断結果は「" +
      resultName +
      "」でした🌿\n" +
      window.location.href;

    copyText(text);

    alert(
      "診断結果をコピーしました！"
    );

});


function copyText(text) {

  if (
    navigator.clipboard &&
    window.isSecureContext
  ) {

    navigator.clipboard.writeText(text);

  } else {

    const textarea =
      document.createElement("textarea");

    textarea.value = text;

    document.body.appendChild(
      textarea
    );

    textarea.select();

    document.execCommand(
      "copy"
    );

    textarea.remove();

  }

}


/* =========================================================
   19. もう一度診断
========================================================= */

restartButton.addEventListener(
  "click",
  function() {

    resetDiagnosis();

    showScreen(startScreen);

  }
);
