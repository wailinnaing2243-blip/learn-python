export function paint(canvas, logo = false) {
  const g = canvas.getContext("2d"),
    r = (x, y, w, h, c) => {
      g.fillStyle = c;
      g.fillRect(Math.round(x), Math.round(y), w, h);
    };
  let seed = 43,
    rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function snake(x, y) {
    let sprite = [
      "       ##########",
      "     ##hhhhhhhhgg##",
      "    #hhwwgggggggggg#",
      "   #hhwggggggggggggs#",
      "   #hggggggggggggggs#",
      "  #hggg##ggggggg##gs#",
      "  #gggg#wggggggg#wgs#",
      "  #gggg##ggggggg##gs#",
      "  #ggppgggggggggggpp#",
      "   #gggggg#gggg#ggs#",
      "    ##ggggg####ggs#",
      "      ##yyyyyyyy##",
      "       #s#byyyyb#",
      "       #gs#byyyy#     ##",
      "     ###gs#byyyy#    #g#",
      "   ##hhggs#byyyy### #gs#",
      "  #hggggss#byyyb#gg#gss#",
      " #hggsss##byyyb#ggggss#",
      " #gg####yyyybb#ssssss#",
      " #sggggg######gggs###",
      "  ##ssggggggggsss#",
      "    #############",
    ];
    let colors = {
      "#": "#123b36",
      h: "#aff881",
      g: "#60df79",
      s: "#25ac68",
      p: "#ffa78e",
      w: "white",
      y: "#fff4ad",
      b: "#efcd70",
    };
    sprite.forEach((a, j) =>
      [...a].forEach((k, i) => {
        if (colors[k]) r(x + 2 * i, y + 2 * j, 2, 2, colors[k]);
      }),
    );
  }
  if (logo) {
    snake(-2, 1);
    return;
  }
  for (let y = 0; y < 100; y++)
    r(0, y, 400, 1, "hsl(166 69% " + (88 + y * 0.09) + "%)");
  function cloud(x, y) {
    for (let [a, b, w] of [
      [0, 0, 39],
      [5, -2, 27],
      [10, -5, 14],
      [13, -7, 8],
      [29, -3, 6],
    ])
      r(x + a, y + b, w, 3, "#ffffffcf");
  }
  cloud(171, 29);
  cloud(248, 14);
  cloud(354, 23);
  cloud(214, 41);
  for (let y = -12; y <= 12; y++) {
    let d = Math.round(Math.sqrt(150 - y * y));
    r(318 - d, 24 + y, 2 * d, 1, "#ffda71");
  }
  cloud(286, 33);
  function peak(x, y, w, a, b) {
    for (let i = 0; i < 70; i++) {
      let d = Math.floor((i * w) / 2) * 2,
        t = Math.floor(i * 0.14) * 2;
      r(x - d, y + i, d + t + 1, 1, a);
      r(x + t, y + i, d - t + 1, 1, b);
      if (i < 16) {
        for (let j = -d; j <= d; j++)
          if (i < 10 + 3 * Math.cos(j * 0.5) + 2 * Math.sin(j * 0.8))
            r(x + j, y + i, 1, 1, j < t ? "#faffef" : "#d4f6ec");
      }
    }
  }
  peak(236, 37, 1.35, "#91dbca", "#70c6bf");
  peak(332, 39, 1.5, "#8bd8c5", "#62b9b3");
  peak(280, 21, 1.16, "#60b9ac", "#419c99");
  r(280, 8, 1, 14, "#225651");
  r(281, 8, 10, 6, "#ff7559");
  r(291, 10, 4, 5, "#e95246");
  function tree(x, y, h, c, b) {
    r(x - 1, y - h, 2, h, c);
    for (let i = 1; i < h - 2; i++) {
      let d = Math.floor(i * 0.29 * (1 - (i % Math.ceil(h / 4)) * 0.028));
      r(x - d, y - h + i, d + 1, 1, b);
      r(x, y - h + i, d + 1, 1, c);
    }
  }
  for (let i = 155; i < 410; i += 3)
    tree(
      i,
      74,
      Math.floor(11 + rand() * 12 + 7 * Math.sin(i * 0.08)),
      "#3ea88c",
      "#54bb92",
    );
  for (let i = 120; i < 400; i++) {
    let y = Math.floor(65 + 5 * Math.sin(i * 0.05));
    r(i, y, 1, 50, "#80d882");
    r(i, y + 6, 1, 45, "#53c879");
  }
  for (let y = 67; y < 100; y++) {
    let x = 274 + Math.sin((y - 65) * 0.21) * (y - 60) * 1.25;
    r(x, y, Math.floor((y - 64) * 0.81), 1, "#ffdf98");
  }
  for (let i = 0; i < 450; i++) {
    let x = 145 + rand() * 255,
      y = 68 + rand() * 32;
    if (
      Math.abs(x - 274 - Math.sin((y - 65) * 0.21) * (y - 60) * 1.25 - 12) > 19
    )
      r(x, y, 3, 1, rand() < 0.5 ? "#abea78" : "#32ae70");
  }
  for (let [x, y, h] of [
    [207, 78, 31],
    [222, 83, 45],
    [191, 82, 24],
    [369, 80, 48],
    [389, 88, 69],
    [360, 90, 36],
    [239, 76, 19],
  ])
    tree(x, y, h, "#146558", "#238c69");
  for (let x = 145; x < 400; x++) {
    let y = Math.round(90 + 5 * Math.cos(x * 0.075));
    if (x < 251 || x > 303) {
      r(x, y, 1, 22, "#21855f");
      r(x, y, 1, 4, "#99e865");
    }
  }
  for (let x of [210, 226, 235, 358, 365, 384, 392]) {
    let y = 87 + Math.floor(rand() * 10);
    r(x, y, 1, 4, "#124f49");
    r(x - 1, y, 3, 2, x % 2 ? "#fff" : "#ffcc43");
  }
  r(306, 91, 46, 3, "#196847");
  snake(302, 49);
  let fade = g.createLinearGradient(132, 0, 214, 0);
  fade.addColorStop(0, "#ddfbf1");
  fade.addColorStop(1, "#ddfbf100");
  r(0, 0, 215, 100, fade);
}
