// 成績判定 if文 範囲や複雑な条件に使う
const score = 82;
let rank = "";

if (score >= 90) {
  rank = "S";
} else if (score >= 80) {
  rank = "A";
} else if (score >= 70) {
  rank = "B";
} else if (score >= 60) {
  rank = "C";
} else {
  rank = "再提出";
}

document.getElementById("grade").innerHTML =
  `<h2>成績判定 if文</h2><p>${score}点：評価 ${rank}</p>`;

// 天気の switch文 値ごとに処理を分けるときに使う
const weather = "晴れ";
let activity = "";

switch (weather) {
  case "晴れ":
    activity = "散歩する";
    break;
  case "雨":
    activity = "家で過ごす";
    break;
  default:
    activity = "天気を確認する";
    break;
}

document.getElementById("weather").innerHTML =
  `<h2>天気 switch文</h2><p>天気：${weather}</p><p>行動：${activity}</p>`;

// ジャンケン
const player = "グー";
const computer = "チョキ";
let result = "";

if (player === computer) {
  result = "あいこ";
} else if (
  (player === "グー" && computer === "チョキ") ||
  (player === "チョキ" && computer === "パー") ||
  (player === "パー" && computer === "グー")
) {
  result = "勝ち";
} else {
  result = "負け";
}

document.getElementById("janken").innerHTML =
  `<h2>じゃんけん</h2><p>あなた：${player}</p><p>相手：${computer}</p><p>結果：${result}</p>`;
