export interface Stage {
  id: number;
  title: string;
  description: string;
  entries: Entry[];
}

export interface Entry {
  id: string;
  text: string;
  isCorrect: boolean;
  nextStageId?: number;
}

export const stages: Stage[] = [
  {
    id: 1,
    title: "Stage 1: 玄関",
    description: "古い家の玄関に立っています。どこから入りましょうか？",
    entries: [
      { id: "door1", text: "🚪 正面の扉", isCorrect: false },
      { id: "door2", text: "🚪 左側の扉", isCorrect: true, nextStageId: 2 },
      { id: "door3", text: "🚪 右側の扉", isCorrect: false },
      { id: "window", text: "🪟 窓から侵入", isCorrect: false },
    ]
  },
  {
    id: 2,
    title: "Stage 2: リビング",
    description: "古いリビングルームです。次の部屋はどこでしょう？",
    entries: [
      { id: "kitchen", text: "🍳 キッチンへ", isCorrect: false },
      { id: "stairs", text: "🪜 階段を上る", isCorrect: true, nextStageId: 3 },
      { id: "closet", text: "🚪 クローゼット", isCorrect: false },
      { id: "window2", text: "🪟 窓から外へ", isCorrect: false },
    ]
  },
  {
    id: 3,
    title: "Stage 3: 2階廊下",
    description: "2階の廊下です。いくつかの部屋があります。",
    entries: [
      { id: "bedroom1", text: "🛏️ 主寝室", isCorrect: false },
      { id: "bedroom2", text: "🛏️ 子供部屋", isCorrect: false },
      { id: "bathroom", text: "🚿 バスルーム", isCorrect: true, nextStageId: 4 },
      { id: "attic", text: "🏠 屋根裏部屋", isCorrect: false },
    ]
  },
  {
    id: 4,
    title: "Stage 4: バスルーム",
    description: "古いバスルームです。何か隠されたものがありそうです。",
    entries: [
      { id: "mirror", text: "🪞 鏡を調べる", isCorrect: false },
      { id: "cabinet", text: "🚪 洗面台の下", isCorrect: true, nextStageId: 5 },
      { id: "bathtub", text: "🛁 浴槽を調べる", isCorrect: false },
      { id: "window3", text: "🪟 窓から外を見る", isCorrect: false },
    ]
  },
  {
    id: 5,
    title: "Stage 5: 隠し部屋",
    description: "洗面台の下に隠し部屋を発見しました！",
    entries: [
      { id: "treasure", text: "💎 宝箱を開ける", isCorrect: true, nextStageId: 6 },
      { id: "book", text: "📖 古い本を読む", isCorrect: false },
      { id: "exit", text: "🚪 元の部屋に戻る", isCorrect: false },
      { id: "wait", text: "⏰ しばらく待つ", isCorrect: false },
    ]
  },
  {
    id: 6,
    title: "🎉 クリア！",
    description: "おめでとうございます！探索を完了しました！",
    entries: [
      { id: "restart", text: "🔄 最初からやり直す", isCorrect: true, nextStageId: 1 },
      { id: "end", text: "🏁 終了", isCorrect: false },
    ]
  }
];

export const getStageById = (id: number): Stage | undefined => {
  return stages.find(stage => stage.id === id);
};
