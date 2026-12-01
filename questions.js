const QUESTION_SETS = [
  {
    "id": "upgrade-03",
    "label": "第3回 ②＋③",
    "title": "仮定法",
    "range": "UPGRADE 3",
    "questions": [
      {
        "id": 1,
        "sourceSet": "②",
        "sourceNo": 4,
        "text": "If I （　） the truth, I would tell you.",
        "choices": [
          "know",
          "knew",
          "will know",
          "have known"
        ],
        "answer": 1,
        "translation": "もし私が真実を知っていれば、あなたに話すのに。",
        "tip": "仮定法過去：If + S + 過去形, S + would V。現在の事実に反する仮定。"
      },
      {
        "id": 2,
        "sourceSet": "②",
        "sourceNo": 5,
        "text": "I （　） buy that coat if I were you.",
        "choices": [
          "don't",
          "didn't",
          "hadn't",
          "wouldn't"
        ],
        "answer": 3,
        "translation": "もし私があなたなら、そのコートは買わないだろう。",
        "tip": "If I were you, I would ... が基本形。否定は wouldn't V。"
      },
      {
        "id": 3,
        "sourceSet": "②",
        "sourceNo": 6,
        "text": "If the police （　） the girl earlier, they might have saved her life.",
        "choices": [
          "had found",
          "has found",
          "would find",
          "could find"
        ],
        "answer": 0,
        "translation": "もし警察がもっと早くその少女を見つけていたら、彼女の命を救えたかもしれない。",
        "tip": "仮定法過去完了：If + had + 過去分詞, might/would have + 過去分詞。"
      },
      {
        "id": 4,
        "sourceSet": "②",
        "sourceNo": 7,
        "text": "If he （　） care of himself in his younger days, he would not be in hospital now.",
        "choices": [
          "took",
          "had taken",
          "would take",
          "has taken"
        ],
        "answer": 1,
        "translation": "もし彼が若い頃に健康に気をつけていたら、今入院してはいないだろう。",
        "tip": "過去の仮定＋現在の結果＝混合仮定法。If had p.p. ..., would V now。"
      },
      {
        "id": 5,
        "sourceSet": "②",
        "sourceNo": 8,
        "text": "I don't think she will visit me, but if she （　） while I'm out, tell her more details about our company.",
        "choices": [
          "came",
          "had come",
          "should come",
          "will come"
        ],
        "answer": 2,
        "translation": "彼女が私を訪ねてくるとは思わないが、万一私の留守中に来たら、会社についてもっと詳しく話しておいて。",
        "tip": "if S should V = 「万一SがVするなら」。実現可能性が低い未来。"
      },
      {
        "id": 6,
        "sourceSet": "②",
        "sourceNo": 9,
        "text": "（　） I known more about his character, I would not have trusted him.",
        "choices": [
          "If",
          "Could",
          "Had",
          "As",
          "Were"
        ],
        "answer": 2,
        "translation": "もし彼の性格をもっと知っていたら、私は彼を信用しなかっただろう。",
        "tip": "Had I known ... = If I had known ...。if省略による倒置。"
      },
      {
        "id": 7,
        "sourceSet": "②",
        "sourceNo": 10,
        "text": "（　） you need any help, just let me know.",
        "choices": [
          "Could",
          "Had",
          "Should",
          "Would"
        ],
        "answer": 2,
        "translation": "万一何か助けが必要なら、知らせてください。",
        "tip": "Should you need ... = If you should need ...。if省略の倒置。"
      },
      {
        "id": 8,
        "sourceSet": "②",
        "sourceNo": 11,
        "text": "（　） she to tell us what really happened, we could do our best to solve her problems.",
        "choices": [
          "Were",
          "Would",
          "If",
          "Should"
        ],
        "answer": 0,
        "translation": "もし彼女が本当に何が起こったのか話してくれたなら、私たちは問題解決のために最善を尽くせるのに。",
        "tip": "Were she to tell ... = If she were to tell ...。未来の仮定を表す。"
      },
      {
        "id": 9,
        "sourceSet": "②",
        "sourceNo": 12,
        "text": "I （　） happy to see him, but I didn't have time.",
        "choices": [
          "will have been",
          "would be",
          "will be",
          "would have been"
        ],
        "answer": 3,
        "translation": "彼に会えたらうれしかったのだが、時間がなかった。",
        "tip": "過去の実現しなかったこと → would have been。"
      },
      {
        "id": 10,
        "sourceSet": "②",
        "sourceNo": 13,
        "text": "I had a previous appointment. Otherwise I （　） the party last night.",
        "choices": [
          "would join",
          "could have joined",
          "had joined",
          "could join"
        ],
        "answer": 1,
        "translation": "先約があった。そうでなければ昨夜のパーティーに参加できたのに。",
        "tip": "otherwise = 「そうでなければ」。過去の反事実なので could have p.p.。"
      },
      {
        "id": 11,
        "sourceSet": "②",
        "sourceNo": 14,
        "text": "Why did you go there by taxi? You （　） my car.",
        "choices": [
          "could have taken",
          "couldn't have taken",
          "hadn't taken",
          "must have taken"
        ],
        "answer": 0,
        "translation": "どうしてタクシーでそこへ行ったの？ 私の車を使えたのに。",
        "tip": "could have p.p. = 「〜できたのに（実際はしなかった）」。"
      },
      {
        "id": 12,
        "sourceSet": "②",
        "sourceNo": 15,
        "text": "（　） for the support of the public, the President could not have survived the revolt.",
        "choices": [
          "But",
          "If it were not",
          "Regardless",
          "Unless",
          "Without"
        ],
        "answer": 0,
        "translation": "国民の支持がなかったら、大統領は反乱を切り抜けられなかっただろう。",
        "tip": "but for A = 「Aがなかったら」。仮定法でよく使う。"
      },
      {
        "id": 13,
        "sourceSet": "②",
        "sourceNo": 16,
        "text": "（　） the greenhouse effect, the climate on the earth would be much colder.",
        "choices": [
          "Without",
          "Against",
          "At",
          "To"
        ],
        "answer": 0,
        "translation": "温室効果がなければ、地球の気候はずっと寒いだろう。",
        "tip": "Without A = If it were not for A「Aがなければ」。"
      },
      {
        "id": 14,
        "sourceSet": "②",
        "sourceNo": 17,
        "text": "I wish I had enough money to buy the house. = I'm sorry that I （　） enough money to buy the house.",
        "choices": [
          "have",
          "had",
          "don't have",
          "didn't have"
        ],
        "answer": 2,
        "translation": "その家を買えるだけのお金があればいいのに。＝十分なお金がなくて残念だ。",
        "tip": "wish + 仮定法過去 → 現在の事実に反する願望。I don't have ... が現実。"
      },
      {
        "id": 15,
        "sourceSet": "②",
        "sourceNo": 18,
        "text": "I wish I （　） learned another foreign language in my college days.",
        "choices": [
          "have",
          "had",
          "will have",
          "should have"
        ],
        "answer": 1,
        "translation": "大学時代に別の外国語を学んでおけばよかった。",
        "tip": "wish + had p.p. = 「〜しておけばよかった」。過去への後悔。"
      },
      {
        "id": 16,
        "sourceSet": "②",
        "sourceNo": 19,
        "text": "You speak Spanish very well. I wish I （　） as well as you.",
        "choices": [
          "can speak",
          "could speak",
          "were spoken",
          "would have spoken"
        ],
        "answer": 1,
        "translation": "あなたはスペイン語がとても上手ですね。私もあなたのように話せたらいいのに。",
        "tip": "wish + could V = 「Vできればいいのに」。現在の願望。"
      },
      {
        "id": 17,
        "sourceSet": "②",
        "sourceNo": 20,
        "text": "I know they are busy, but I wish they （　） come to the party tomorrow.",
        "choices": [
          "will",
          "would",
          "had",
          "would have"
        ],
        "answer": 1,
        "translation": "彼らが忙しいのは分かっているが、明日のパーティーに来てくれたらいいのに。",
        "tip": "wish + would V は、相手の行動への願望・不満を表すことがある。"
      },
      {
        "id": 18,
        "sourceSet": "②",
        "sourceNo": 21,
        "text": "（　） we had left ten minutes earlier!",
        "choices": [
          "I hope",
          "It's time",
          "If only",
          "No wonder"
        ],
        "answer": 2,
        "translation": "あと10分早く出発していればなあ！",
        "tip": "If only + had p.p. = 「〜していればなあ」。過去への強い後悔。"
      },
      {
        "id": 19,
        "sourceSet": "②",
        "sourceNo": 22,
        "text": "\"May I smoke here?\"\n\"I'd rather you （　）.\"",
        "choices": [
          "didn't",
          "won't",
          "hadn't",
          "shouldn't"
        ],
        "answer": 0,
        "translation": "「ここでタバコを吸ってもいいですか。」「できれば吸わないでほしいです。」",
        "tip": "would rather + S + 過去形 = 「Sには〜してほしい／ほしくない」。"
      },
      {
        "id": 20,
        "sourceSet": "②",
        "sourceNo": 23,
        "text": "It is about time you （　） a Shakespearian play.",
        "choices": [
          "have seen",
          "had seen",
          "saw",
          "will see"
        ],
        "answer": 2,
        "translation": "そろそろシェイクスピアの劇を見るべき時だ。",
        "tip": "It is (about/high) time + S + 過去形 = 「そろそろSが〜すべき時だ」。"
      },
      {
        "id": 21,
        "sourceSet": "③",
        "sourceNo": 4,
        "text": "If I （　） the truth, I would tell you.",
        "choices": [
          "know",
          "knew",
          "will know",
          "have known"
        ],
        "answer": 1,
        "translation": "もし私が真実を知っていれば、あなたに話すのに。",
        "tip": "仮定法過去：If + 過去形, would V。"
      },
      {
        "id": 22,
        "sourceSet": "③",
        "sourceNo": 5,
        "text": "I （　） buy that coat if I were you.",
        "choices": [
          "don't",
          "didn't",
          "hadn't",
          "wouldn't"
        ],
        "answer": 3,
        "translation": "もし私があなたなら、そのコートは買わないだろう。",
        "tip": "If I were you, I wouldn't ... が基本。"
      },
      {
        "id": 23,
        "sourceSet": "③",
        "sourceNo": 6,
        "text": "If the police （　） the girl earlier, they might have saved her life.",
        "choices": [
          "had found",
          "has found",
          "would find",
          "could find"
        ],
        "answer": 0,
        "translation": "もし警察がもっと早く少女を見つけていたら、彼女の命を救えたかもしれない。",
        "tip": "仮定法過去完了：If had p.p. ..., might have p.p.。"
      },
      {
        "id": 24,
        "sourceSet": "③",
        "sourceNo": 7,
        "text": "If he （　） care of himself in his younger days, he would not be in hospital now.",
        "choices": [
          "took",
          "had taken",
          "would take",
          "has taken"
        ],
        "answer": 1,
        "translation": "もし彼が若い頃に健康に気をつけていたら、今入院してはいないだろう。",
        "tip": "過去の条件＋現在の結果＝混合仮定法。"
      },
      {
        "id": 25,
        "sourceSet": "③",
        "sourceNo": 8,
        "text": "I don't think she will visit me, but if she （　） while I'm out, tell her more details about our company.",
        "choices": [
          "came",
          "had come",
          "should come",
          "will come"
        ],
        "answer": 2,
        "translation": "彼女が来るとは思わないが、万一留守中に来たら、会社について詳しく話しておいて。",
        "tip": "if S should V = 「万一〜なら」。"
      },
      {
        "id": 26,
        "sourceSet": "③",
        "sourceNo": 9,
        "text": "If you were to go down that road, it （　） impossible to turn back.",
        "choices": [
          "has been",
          "will be",
          "would have been",
          "would be"
        ],
        "answer": 3,
        "translation": "もしその道を進むようなことがあれば、引き返すことは不可能だろう。",
        "tip": "If S were to V, S would V = 未来の仮定。"
      },
      {
        "id": 27,
        "sourceSet": "③",
        "sourceNo": 10,
        "text": "（　） I known more about his character, I would not have trusted him.",
        "choices": [
          "If",
          "Could",
          "Had",
          "As",
          "Were"
        ],
        "answer": 2,
        "translation": "もし彼の性格をもっと知っていたら、私は彼を信用しなかっただろう。",
        "tip": "Had I known ... = If I had known ...。"
      },
      {
        "id": 28,
        "sourceSet": "③",
        "sourceNo": 11,
        "text": "（　） you need any help, just let me know.",
        "choices": [
          "Could",
          "Had",
          "Should",
          "Would"
        ],
        "answer": 2,
        "translation": "万一助けが必要なら、知らせてください。",
        "tip": "Should you need ... = If you should need ...。"
      },
      {
        "id": 29,
        "sourceSet": "③",
        "sourceNo": 12,
        "text": "（　） she to tell us what really happened, we could do our best to solve her problems.",
        "choices": [
          "Were",
          "Would",
          "If",
          "Should"
        ],
        "answer": 0,
        "translation": "もし彼女が実際に何が起こったか話してくれたなら、最善を尽くせるのに。",
        "tip": "Were she to tell ... = If she were to tell ...。"
      },
      {
        "id": 30,
        "sourceSet": "③",
        "sourceNo": 13,
        "text": "I （　） happy to see him, but I didn't have time.",
        "choices": [
          "will have been",
          "would be",
          "will be",
          "would have been"
        ],
        "answer": 3,
        "translation": "彼に会えたらうれしかったのだが、時間がなかった。",
        "tip": "過去の反事実 → would have been。"
      },
      {
        "id": 31,
        "sourceSet": "③",
        "sourceNo": 14,
        "text": "I had a previous appointment. Otherwise I （　） the party last night.",
        "choices": [
          "would join",
          "could have joined",
          "had joined",
          "could join"
        ],
        "answer": 1,
        "translation": "先約があった。そうでなければ昨夜のパーティーに参加できたのに。",
        "tip": "otherwise は仮定条件を表し、過去なら could/would have p.p.。"
      },
      {
        "id": 32,
        "sourceSet": "③",
        "sourceNo": 15,
        "text": "Why did you go there by taxi? You （　） my car.",
        "choices": [
          "could have taken",
          "couldn't have taken",
          "hadn't taken",
          "must have taken"
        ],
        "answer": 0,
        "translation": "どうしてタクシーで行ったの？ 私の車を使えたのに。",
        "tip": "could have p.p. = 「〜できたのに」。"
      },
      {
        "id": 33,
        "sourceSet": "③",
        "sourceNo": 16,
        "text": "（　） for the support of the public, the President could not have survived the revolt.",
        "choices": [
          "But",
          "If it were not",
          "Regardless",
          "Unless",
          "Without"
        ],
        "answer": 0,
        "translation": "国民の支持がなかったら、大統領は反乱を切り抜けられなかっただろう。",
        "tip": "but for A = 「Aがなかったら」。"
      },
      {
        "id": 34,
        "sourceSet": "③",
        "sourceNo": 17,
        "text": "（　） the greenhouse effect, the climate on the earth would be much colder.",
        "choices": [
          "Without",
          "Against",
          "At",
          "To"
        ],
        "answer": 0,
        "translation": "温室効果がなければ、地球の気候はずっと寒いだろう。",
        "tip": "Without A = 「Aがなければ」。"
      },
      {
        "id": 35,
        "sourceSet": "③",
        "sourceNo": 18,
        "text": "I wish I had enough money to buy the house. = I'm sorry that I （　） enough money to buy the house.",
        "choices": [
          "have",
          "had",
          "don't have",
          "didn't have"
        ],
        "answer": 2,
        "translation": "その家を買えるだけのお金があればいいのに。＝十分なお金がなくて残念だ。",
        "tip": "wish + 仮定法過去 → 現在の事実と反対。"
      },
      {
        "id": 36,
        "sourceSet": "③",
        "sourceNo": 19,
        "text": "You speak Spanish very well. I wish I （　） as well as you.",
        "choices": [
          "can speak",
          "could speak",
          "were spoken",
          "would have spoken"
        ],
        "answer": 1,
        "translation": "あなたはスペイン語がとても上手ですね。私もあなたのように話せたらいいのに。",
        "tip": "wish + could V = 「Vできればいいのに」。"
      },
      {
        "id": 37,
        "sourceSet": "③",
        "sourceNo": 20,
        "text": "I know they are busy, but I wish they （　） come to the party tomorrow.",
        "choices": [
          "will",
          "would",
          "had",
          "would have"
        ],
        "answer": 1,
        "translation": "彼らが忙しいのは分かっているが、明日のパーティーに来てくれたらいいのに。",
        "tip": "wish + would V = 相手の行動への願望。"
      },
      {
        "id": 38,
        "sourceSet": "③",
        "sourceNo": 21,
        "text": "（　） we had left ten minutes earlier!",
        "choices": [
          "I hope",
          "It's time",
          "If only",
          "No wonder"
        ],
        "answer": 2,
        "translation": "あと10分早く出発していればなあ！",
        "tip": "If only + had p.p. = 過去への強い後悔。"
      },
      {
        "id": 39,
        "sourceSet": "③",
        "sourceNo": 22,
        "text": "\"May I smoke here?\"\n\"I'd rather you （　）.\"",
        "choices": [
          "didn't",
          "won't",
          "hadn't",
          "shouldn't"
        ],
        "answer": 0,
        "translation": "「ここでタバコを吸ってもいいですか。」「できれば吸わないでほしいです。」",
        "tip": "would rather + S + 過去形。"
      },
      {
        "id": 40,
        "sourceSet": "③",
        "sourceNo": 23,
        "text": "It is about time you （　） a Shakespearian play.",
        "choices": [
          "have seen",
          "had seen",
          "saw",
          "will see"
        ],
        "answer": 2,
        "translation": "そろそろシェイクスピアの劇を見るべき時だ。",
        "tip": "It is about time + S + 過去形 = 「そろそろ〜すべき時だ」。"
      }
    ]
  }
];
