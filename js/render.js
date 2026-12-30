/* 正向循环 AI 创造力作品馆 —— 封面绘制与卡片组件（仅用于视觉原型） */

/* 根据作品的 motif 与配色生成一张 16:9 的内联 SVG 封面 */
function coverSVG(w, cls) {
  const p = w.palette;
  const S = 'viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" class="' + (cls || "") + '" role="img" aria-label="' + w.title + '封面"';
  const open = '<svg ' + S + '>';
  let body = '<rect width="400" height="225" fill="' + p.bg + '"/>';
  const t = (x, y, s, size, fill, anchor) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" text-anchor="' + (anchor || "middle") + '" font-family="inherit" font-weight="600">' + s + '</text>';

  switch (w.motif) {
    case "space":
      body += '<circle cx="60" cy="50" r="2" fill="#fff"/><circle cx="120" cy="30" r="1.5" fill="#fff"/><circle cx="300" cy="45" r="2" fill="#fff"/><circle cx="350" cy="90" r="1.5" fill="#fff"/><circle cx="210" cy="70" r="1.5" fill="#fff"/>'
        + '<circle cx="300" cy="160" r="38" fill="' + p.b + '" opacity="0.9"/><ellipse cx="300" cy="160" rx="58" ry="12" fill="none" stroke="' + p.a + '" stroke-width="3" transform="rotate(-14 300 160)"/>'
        + '<polygon points="70,150 95,132 95,168" fill="' + p.a + '"/><rect x="95" y="146" width="34" height="14" rx="7" fill="#fff"/><polygon points="129,146 147,153 129,160" fill="' + p.a + '"/>'
        + '<circle cx="180" cy="190" r="5" fill="' + p.b + '"/><circle cx="205" cy="205" r="4" fill="' + p.a + '"/>';
      break;
    case "memory":
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        const x = 66 + i * 92, y = 45 + j * 74;
        body += '<rect x="' + x + '" y="' + y + '" width="72" height="56" rx="10" fill="' + (i === 1 ? p.a : "#fff") + '"/>'
          + (i === 1 ? t(x + 36, y + 38, "★", 26, "#fff") : '<circle cx="' + (x + 36) + '" cy="' + (y + 28) + '" r="8" fill="' + p.b + '"/>');
      }
      break;
    case "stroke":
      body += '<rect x="150" y="30" width="100" height="165" rx="8" fill="#fff" stroke="' + p.b + '" stroke-width="3"/>'
        + '<path d="M200 55 L200 170" stroke="' + p.a + '" stroke-width="7" stroke-linecap="round"/>'
        + '<path d="M150 95 L250 95" stroke="' + p.b + '" stroke-width="7" stroke-linecap="round"/>'
        + '<path d="M200 110 Q160 150 145 185" stroke="' + p.a + '" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.45"/>'
        + '<path d="M200 110 Q240 150 255 185" stroke="' + p.b + '" stroke-width="6" fill="none" stroke-linecap="round"/>'
        + t(80, 120, "第一笔", 18, p.a, "start");
      break;
    case "math":
      body += t(200, 95, "3 × 4 = ?", 44, p.a)
        + '<circle cx="105" cy="150" r="16" fill="' + p.b + '"/>' + t(105, 157, "12", 18, "#fff")
        + '<circle cx="165" cy="160" r="16" fill="#fff" stroke="' + p.b + '" stroke-width="2"/>' + t(165, 167, "?", 18, p.b)
        + '<circle cx="235" cy="160" r="16" fill="#fff" stroke="' + p.b + '" stroke-width="2"/>' + t(235, 167, "?", 18, p.b)
        + '<circle cx="295" cy="160" r="16" fill="#fff" stroke="' + p.b + '" stroke-width="2"/>' + t(295, 167, "?", 18, p.b)
        + t(345, 60, "＋", 22, p.a) + t(60, 60, "－", 22, p.b);
      break;
    case "pet":
      body += '<circle cx="200" cy="120" r="62" fill="' + p.a + '"/>'
        + '<polygon points="150,78 162,44 186,72" fill="' + p.a + '"/><polygon points="250,78 238,44 214,72" fill="' + p.a + '"/>'
        + '<circle cx="180" cy="110" r="7" fill="#2b2b2b"/><circle cx="220" cy="110" r="7" fill="#2b2b2b"/>'
        + '<path d="M188 138 Q200 148 212 138" stroke="#2b2b2b" stroke-width="4" fill="none" stroke-linecap="round"/>'
        + '<circle cx="200" cy="126" r="4" fill="#e58d8d"/>'
        + '<path d="M290 70 q8 -14 16 0 q8 -14 16 0 q-6 14 -16 8 q-10 6 -16 -8z" fill="' + p.b + '"/>';
      break;
    case "gallery":
      body += '<rect x="55" y="45" width="86" height="64" rx="6" fill="#fff" stroke="' + p.b + '" stroke-width="4"/><rect x="68" y="57" width="60" height="40" fill="' + p.a + '" opacity="0.8"/>'
        + '<rect x="157" y="30" width="86" height="64" rx="6" fill="#fff" stroke="' + p.b + '" stroke-width="4"/><rect x="170" y="42" width="60" height="40" fill="' + p.b + '" opacity="0.7"/>'
        + '<rect x="259" y="45" width="86" height="64" rx="6" fill="#fff" stroke="' + p.b + '" stroke-width="4"/><rect x="272" y="57" width="60" height="40" fill="' + p.a + '" opacity="0.5"/>'
        + '<rect x="55" y="140" width="130" height="10" rx="5" fill="' + p.a + '"/><rect x="215" y="140" width="130" height="10" rx="5" fill="' + p.b + '"/>'
        + t(200, 195, "正在展出", 16, "#8b8578");
      break;
    case "weather":
      body += '<circle cx="140" cy="85" r="34" fill="' + p.a + '"/>'
        + '<ellipse cx="245" cy="110" rx="52" ry="24" fill="#fff"/><ellipse cx="205" cy="95" rx="34" ry="20" fill="#fff"/>'
        + '<rect x="120" y="150" width="160" height="34" rx="17" fill="' + p.b + '"/>' + t(200, 173, "今天穿什么？", 16, "#fff");
      break;
    case "snake":
      for (let i = 1; i < 8; i++) body += '<line x1="' + (i * 50) + '" y1="0" x2="' + (i * 50) + '" y2="225" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>';
      for (let j = 1; j < 5; j++) body += '<line x1="0" y1="' + (j * 45) + '" x2="400" y2="' + (j * 45) + '" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>';
      body += '<circle cx="100" cy="135" r="13" fill="' + p.a + '"/><circle cx="150" cy="135" r="12" fill="' + p.b + '"/><circle cx="200" cy="135" r="11" fill="' + p.b + '"/><circle cx="248" cy="135" r="10" fill="' + p.b + '"/>'
        + '<circle cx="102" cy="131" r="2.5" fill="#22261F"/><circle cx="108" cy="131" r="2.5" fill="#22261F"/>'
        + '<circle cx="320" cy="80" r="9" fill="' + p.a + '"/>';
      break;
    case "solar":
      const names = ["立春", "夏至", "秋分", "冬至"], cs = [p.b, "#C96F2E", "#A8663F", "#48749B"];
      for (let i = 0; i < 4; i++) {
        const x = 40 + i * 84;
        body += '<rect x="' + x + '" y="55" width="66" height="100" rx="10" fill="#fff"/>'
          + '<rect x="' + x + '" y="55" width="66" height="34" rx="10" fill="' + cs[i] + '"/>'
          + t(x + 33, 130, names[i], 16, "#57534a") + t(x + 33, 82, (i * 3 + 1) + "月", 13, "#fff");
      }
      break;
    case "convert":
      body += '<rect x="60" y="80" width="150" height="42" rx="8" fill="#fff" stroke="' + p.b + '" stroke-width="2"/>' + t(135, 108, "3.5", 22, "#444")
        + '<path d="M215 95 L245 75 L245 115 Z" fill="' + p.a + '"/>'
        + '<rect x="255" y="80" width="85" height="42" rx="8" fill="' + p.a + '"/>' + t(297, 108, "350", 22, "#fff")
        + '<rect x="60" y="145" width="280" height="8" rx="4" fill="' + p.b + '"/>'
        + t(200, 195, "1 米 = 100 厘米", 15, "#8b8578");
      break;
    case "recycle":
      const bins = [p.b, p.a, "#7C9BC4", "#B45A7B"], labels = ["可回收", "厨余", "其他", "有害"];
      for (let i = 0; i < 4; i++) {
        const x = 52 + i * 80;
        body += '<rect x="' + x + '" y="90" width="52" height="70" rx="8" fill="' + bins[i] + '"/>'
          + '<rect x="' + (x - 4) + '" y="80" width="60" height="12" rx="6" fill="' + bins[i] + '"/>'
          + t(x + 26, 185, labels[i], 13, "#57534a");
      }
      body += t(200, 55, "瓶子扔哪个桶？", 20, p.b);
      break;
    case "words":
      const pairs = [["大", "小"], ["上", "下"], ["开", "关"]];
      for (let i = 0; i < 3; i++) {
        const y = 55 + i * 55;
        body += '<rect x="90" y="' + y + '" width="70" height="42" rx="21" fill="#fff" stroke="' + p.a + '" stroke-width="2"/>' + t(125, y + 29, pairs[i][0], 20, "#444")
          + '<path d="M175 ' + (y + 21) + ' L215 ' + (y + 21) + '" stroke="' + p.b + '" stroke-width="3" stroke-dasharray="5 5"/>'
          + '<circle cx="205" cy="' + (y + 21) + '" r="4" fill="' + p.b + '"/>'
          + '<rect x="230" y="' + y + '" width="70" height="42" rx="21" fill="' + p.b + '"/>' + t(265, y + 29, pairs[i][1], 20, "#fff");
      }
      break;
    default:
      body += t(200, 115, w.title, 26, p.a);
  }
  return open + body + "</svg>";
}

/* 统一的作品卡片组件（首页 / 列表页复用） */
function workCard(w) {
  const c = CATEGORY_COLORS[w.category] || { bg: "#eee", ink: "#555" };
  return (
    '<article class="work-card">' +
      '<a class="card-cover" href="detail.html?id=' + w.id + '" aria-label="查看作品：' + w.title + '">' +
        coverSVG(w) +
      '</a>' +
      '<div class="card-body">' +
        '<div class="card-toprow">' +
          '<h3 class="card-title"><a href="detail.html?id=' + w.id + '">' + w.title + '</a></h3>' +
          '<span class="cat-tag" style="background:' + c.bg + ';color:' + c.ink + '">' + w.category + '</span>' +
        '</div>' +
        '<p class="card-student">作者 · ' + w.student + '</p>' +
        '<p class="card-desc">' + w.desc + '</p>' +
      '</div>' +
    '</article>'
  );
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
