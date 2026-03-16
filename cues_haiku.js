// Vídeo y textos del haiku para DreamsAR
export const VIDEO_URL = "https://pub-aa6ee859836d478ca4ac85eb9f71f0c3.r2.dev/Bajo%20El%20Mismo%20Cielo%20%20Dreamsar(1).mp4";

const langs = [
  ["SPANISH", ["Bajo el mismo cielo"], ["Mientras quede luz"], ["La música nos une"]],
  ["ENGLISH", ["Under the same sky"], ["As long as there is light"], ["Music unites us"]],
  ["FRENCH", ["Sous le même ciel"], ["Tant qu’il reste de la lumière"], ["La musique nous unit"]],
  ["GERMAN", ["Unter demselben Himmel"], ["Solange noch Licht bleibt"], ["Musik verbindet uns"]],
  ["ITALIAN", ["Sotto lo stesso cielo"], ["Finché c’è luce"], ["La musica ci unisce"]],
  ["PORTUGUESE", ["Sob o mesmo céu"], ["Enquanto houver luz"], ["A música nos une"]],
  ["RUSSIAN", ["Под одним небом"], ["Пока есть свет"], ["Музыка объединяет нас"]],
  ["CHINESE (SIMPLIFIED)", ["在同一片天空下"], ["只要还有光"], ["音乐让我们相连"]],
  ["JAPANESE", ["同じ空の下で"], ["光が残る限り"], ["音楽が私たちを結びつける"]],
  ["KOREAN", ["같은 하늘 아래"], ["빛이 남아 있는 한"], ["음악은 우리를 하나로 만듭니다"]],
  ["HINDI", ["उसी आकाश के नीचे"], ["जब तक रोशनी बाकी है"], ["संगीत हमें जोड़ता है"]],
  ["ARABIC", ["تحت السماء نفسها"], ["ما دام هناك نور"], ["الموسيقى توحّدنا"]],
  ["HEBREW", ["תחת אותו שמיים"], ["כל עוד יש אור"], ["המוזיקה מאחדת אותנו"]],
  ["PERSIAN (FARSI)", ["زیر یک آسمان"], ["تا وقتی نور هست"], ["موسیقی ما را متحد می‌کند"]],
  ["FILIPINO (TAGALOG)", ["Sa ilalim ng iisang langit"], ["Hangga’t may liwanag"], ["Pinagbubuklod tayo ng musika"]],
];

const STEP = 40 / 15;

export const CUES = [];
for (let i = 0; i < langs.length; i++) {
  const [lang, v1, v2, v3] = langs[i];
  const side = i % 2 === 0 ? "left" : "right";
  CUES.push({ t: +(i * STEP).toFixed(3), verse: 1, lang, side, text: v1 });
  CUES.push({ t: +(40 + i * STEP).toFixed(3), verse: 2, lang, side, text: v2 });
  CUES.push({ t: +(80 + i * STEP).toFixed(3), verse: 3, lang, side, text: v3 });
}

CUES.sort((a, b) => a.t - b.t);

