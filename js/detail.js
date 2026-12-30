/* 正向循环 AI 创造力作品馆 —— 作品详情页与模拟体验区（仅用于视觉原型） */

(function () {

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");
  var work = WORKS.find(function (w) { return w.id === id; }) || null;

  /* 老师后台「发布预览」的模拟作品 */
  if (!work) {
    try {
      var previewRaw = sessionStorage.getItem("previewWork");
      if (previewRaw) work = JSON.parse(previewRaw);
    } catch (e) { /* 忽略 */ }
  }

  /* 兜底：找不到就展示第一件作品 */
  var isFallback = false;
  if (!work) { work = WORKS[0]; isFallback = true; }

  var c = CATEGORY_COLORS[work.category] || { bg: "#eee", ink: "#555" };

  /* ---------- 渲染详情信息 ---------- */
  document.title = work.title + " · 正向循环 AI 创造力作品馆";

  document.getElementById("crumb-title").textContent = work.title;
  document.getElementById("detail-title").textContent = work.title;
  document.getElementById("detail-student").textContent = "作者 · " + work.student;
  document.getElementById("detail-date").textContent = "发布于 " + (work.date || "2026-12");
  var tag = document.getElementById("detail-tag");
  tag.textContent = work.category;
  tag.style.background = c.bg;
  tag.style.color = c.ink;
  document.getElementById("detail-desc").textContent = work.desc;

  /* 创作故事：有内容才展示（PRD 要求不编造） */
  if (work.story && work.story.original) {
    document.getElementById("story-text").textContent = work.story.original;
    document.getElementById("story-section").style.display = "";
  } else {
    document.getElementById("story-section").style.display = "none";
  }

  /* 相关作品：同分类优先，不足则用最新作品补位 */
  var related = WORKS.filter(function (w) {
    return w.id !== work.id && (w.category === work.category);
  });
  if (related.length < 3) {
    WORKS.forEach(function (w) {
      if (related.length < 3 && w.id !== work.id && related.indexOf(w) < 0) related.push(w);
    });
  }
  document.getElementById("related-grid").innerHTML =
    related.slice(0, 3).map(workCard).join("");

  /* ---------- 体验区 ---------- */
  var stage = document.getElementById("exp-stage");
  var expandBtn = document.getElementById("exp-expand");
  if (expandBtn) {
    expandBtn.addEventListener("click", function () {
      stage.classList.toggle("expanded");
      expandBtn.textContent = stage.classList.contains("expanded") ? "收起体验区" : "放大体验区";
    });
  }

  /* ---------- 全屏体验：真实全屏 API，不支持时铺满屏幕兜底 ---------- */
  var fsBtn = document.getElementById("fs-btn");

  function addExitBtn() {
    if (stage.querySelector(".fs-exit")) return;
    var b = document.createElement("button");
    b.className = "fs-exit";
    b.textContent = "退出全屏 ✕";
    b.onclick = function () { exitFS(); };
    stage.appendChild(b);
  }
  function removeExitBtn() {
    var b = stage.querySelector(".fs-exit");
    if (b) b.remove();
  }
  function fallbackFS() {
    /* 浏览器不支持元素全屏（或被拒绝）时，把体验区铺满整个屏幕 */
    stage.classList.add("pseudo-fs");
    document.body.style.overflow = "hidden";
    addExitBtn();
    if (fsBtn) fsBtn.textContent = "退出全屏";
  }
  function enterFS() {
    try {
      var p = stage.requestFullscreen ? stage.requestFullscreen() : (stage.webkitRequestFullscreen && stage.webkitRequestFullscreen());
      if (p && p.then) p.then(null, fallbackFS);
      /* 部分浏览器不返回 Promise，稍后确认是否真的进入了全屏 */
      setTimeout(function () {
        var active = document.fullscreenElement || document.webkitFullscreenElement;
        if (!active && !stage.classList.contains("pseudo-fs")) fallbackFS();
      }, 250);
    } catch (e) { fallbackFS(); }
  }
  function exitFS() {
    var ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (ex) ex.call(document);
    }
    stage.classList.remove("pseudo-fs");
    document.body.style.overflow = "";
    removeExitBtn();
    if (fsBtn) fsBtn.textContent = "全屏体验";
  }

  if (fsBtn) {
    fsBtn.addEventListener("click", function () {
      if (stage.classList.contains("pseudo-fs") || document.fullscreenElement || document.webkitFullscreenElement) exitFS();
      else enterFS();
    });
  }
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement) removeExitBtn();
    if (fsBtn) fsBtn.textContent = document.fullscreenElement ? "退出全屏" : "全屏体验";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stage.classList.contains("pseudo-fs")) exitFS();
  });

  /* 原型测试辅助：detail.html?id=xxx&exp=1 直接放大，&fs=1 直接触发全屏 */
  if (params.get("exp") === "1") {
    stage.classList.add("expanded");
    if (expandBtn) expandBtn.textContent = "收起体验区";
  }
  if (params.get("fs") === "1") setTimeout(enterFS, 300);

  var wrap = document.createElement("div");
  wrap.className = "demo-wrap";
  stage.innerHTML = "";
  stage.appendChild(wrap);

  function el(tagName, cls, html) {
    var n = document.createElement(tagName);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  var demoRenderers = {

    /* —— 抓住小飞船：点击/拖动控制飞船躲陨石 —— */
    "catch": function () {
      wrap.innerHTML = "";
      var tip = el("p", "demo-tip", "在下方区域移动手指或鼠标，控制小飞船躲开陨石");
      var score = el("p", "demo-score", "得分 0");
      var arena = el("div");
      arena.style.cssText = "position:relative;width:min(680px,100%);height:300px;background:#1D2733;border-radius:14px;overflow:hidden;touch-action:none;cursor:none";
      var ship = el("div");
      ship.style.cssText = "position:absolute;bottom:14px;left:50%;width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:24px solid #F2A154;transform:translateX(-50%)";
      arena.appendChild(ship);
      var running = true, px = 0.5, meteors = [], t0 = Date.now(), raf;

      function move(clientX) {
        var r = arena.getBoundingClientRect();
        px = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
        ship.style.left = (px * 100) + "%";
      }
      arena.addEventListener("pointermove", function (e) { move(e.clientX); });
      arena.addEventListener("pointerdown", function (e) { move(e.clientX); });

      function spawn() {
        var m = el("div");
        var size = 14 + Math.random() * 22;
        m.style.cssText = "position:absolute;top:-30px;width:" + size + "px;height:" + size + "px;border-radius:50%;background:#7FD1C1;left:" + (5 + Math.random() * 90) + "%";
        arena.appendChild(m);
        meteors.push({ n: m, v: 1.6 + Math.random() * 1.8, x: parseFloat(m.style.left) });
      }

      function loop() {
        if (!document.body.contains(arena)) return; /* 已切换 demo 则停止 */
        if (running) {
          if (Math.random() < 0.032) spawn();
          var sr = ship.getBoundingClientRect(), hit = false;
          meteors.forEach(function (o) {
            var top = parseFloat(o.n.style.top || "-30") + o.v;
            o.n.style.top = top + "px";
            o.x = o.x + (Math.random() - 0.5) * 0.15;
            o.n.style.left = o.x + "%";
            var mr = o.n.getBoundingClientRect();
            if (Math.abs((mr.left + mr.width / 2) - (sr.left + sr.width / 2)) < 26 &&
                Math.abs((mr.top + mr.height / 2) - (sr.top + sr.height / 2)) < 26) hit = true;
          });
          meteors = meteors.filter(function (o) {
            if (parseFloat(o.n.style.top) > 280) { o.n.remove(); return false; }
            return true;
          });
          score.textContent = "得分 " + Math.floor((Date.now() - t0) / 100) / 10;
          if (hit) {
            running = false;
            score.textContent = "游戏结束！最终得分 " + score.textContent.replace("得分 ", "") ;
            var again = el("button", "demo-btn primary", "再玩一次");
            again.onclick = function () { demoRenderers["catch"](); };
            wrap.appendChild(again);
            return;
          }
        }
        raf = requestAnimationFrame(loop);
      }
      wrap.appendChild(tip); wrap.appendChild(score); wrap.appendChild(arena);
      loop();
      window.__stopDemo = function () { cancelAnimationFrame(raf); };
    },

    /* —— 记忆翻翻乐 —— */
    "memory": function () {
      wrap.innerHTML = "";
      var steps = 0, matched = 0;
      var grid = el("div", "memory-grid");
      var info = el("p", "demo-score", "已翻 0 次 · 已配对 0/6");
      var syms = [["★", "#E8875A"], ["●", "#48749B"], ["■", "#4E7B4C"], ["▲", "#C9903E"], ["♥", "#B45A7B"], ["♦", "#6A4FA3"]];
      var deck = syms.concat(syms).sort(function () { return Math.random() - 0.5; });
      var open = [], lock = false;

      deck.forEach(function (s, i) {
        var b = el("button", "memory-card");
        b.innerHTML = s[0];
        b.style.color = "transparent";
        b.onclick = function () {
          if (lock || b.classList.contains("flipped") || b.classList.contains("matched")) return;
          b.classList.add("flipped");
          b.style.color = s[1];
          open.push({ b: b, s: s });
          if (open.length === 2) {
            steps++; lock = true;
            setTimeout(function () {
              if (open[0].s[0] === open[1].s[0]) {
                open.forEach(function (o) { o.b.classList.add("matched"); });
                matched++;
              } else {
                open.forEach(function (o) {
                  o.b.classList.add("shake");
                  setTimeout(function () {
                    o.b.classList.remove("flipped", "shake");
                    o.b.style.color = "transparent";
                  }, 180);
                });
              }
              open = []; lock = false;
              info.textContent = "已翻 " + steps + " 次 · 已配对 " + matched + "/6" + (matched === 6 ? " · 全部配对完成，太厉害了！" : "");
            }, 650);
          }
        };
        grid.appendChild(b);
      });
      wrap.appendChild(info); wrap.appendChild(grid);
      wrap.appendChild(el("p", "demo-tip", "翻开两张一样的卡片就算配对成功"));
    },

    /* —— 口算闯关 —— */
    "quiz": function () {
      wrap.innerHTML = "";
      var qs = [
        { q: "7 + 8 = ?", opts: ["14", "15", "16", "17"], a: 1 },
        { q: "16 - 9 = ?", opts: ["6", "7", "8", "9"], a: 1 },
        { q: "6 × 4 = ?", opts: ["18", "22", "24", "26"], a: 2 }
      ];
      var idx = 0, right = 0;
      var box = el("div", "quiz-box");

      function show() {
        if (idx >= qs.length) {
          box.innerHTML = '<p class="quiz-q">通关！</p><p class="quiz-progress">答对 ' + right + ' / ' + qs.length + ' 题' +
            (right === qs.length ? "，全对，出题人对你很满意" : "，再试一次可以更快") + '</p>';
          var again = el("button", "demo-btn primary", "再闯一次");
          again.style.cssText = "margin:18px auto 0;display:block";
          again.onclick = function () { idx = 0; right = 0; show(); };
          box.appendChild(again);
          return;
        }
        var cur = qs[idx];
        box.innerHTML = '<p class="quiz-q">' + cur.q + '</p><div class="quiz-opts"></div><p class="quiz-progress">第 ' + (idx + 1) + ' / ' + qs.length + ' 题</p>';
        var opts = box.querySelector(".quiz-opts");
        cur.opts.forEach(function (o, i) {
          var b = el("button", "quiz-opt", o);
          b.onclick = function () {
            if (i === cur.a) { b.classList.add("right"); right++; }
            else {
              b.classList.add("wrong");
              opts.children[cur.a].classList.add("right");
            }
            setTimeout(function () { idx++; show(); }, 900);
          };
          opts.appendChild(b);
        });
      }
      show();
      wrap.appendChild(box);
      wrap.appendChild(el("p", "demo-tip", "题目由学生自己设计，专挑容易算错的"));
    },

    /* —— 虚拟宠物 —— */
    "pet": function () {
      wrap.innerHTML = "";
      var happy = 20;
      var face = el("div", "pet-face");
      function petSVG(mood) {
        var mouth = mood >= 70 ? "M-22 8 Q0 34 22 8" : mood >= 40 ? "M-16 12 Q0 26 16 12" : "M-14 16 Q0 8 14 16";
        return '<svg viewBox="-100 -100 200 200"><circle r="78" fill="#E37B5C"/>' +
          '<polygon points="-52,-46 -40,-84 -14,-50" fill="#E37B5C"/><polygon points="52,-46 40,-84 14,-50" fill="#E37B5C"/>' +
          '<circle cx="-28" cy="-12" r="9" fill="#2b2b2b"/><circle cx="28" cy="-12" r="9" fill="#2b2b2b"/>' +
          '<circle cx="-25" cy="-15" r="3" fill="#fff"/><circle cx="31" cy="-15" r="3" fill="#fff"/>' +
          '<circle cx="0" cy="10" r="6" fill="#e58d8d"/>' +
          '<path d="' + mouth + '" stroke="#2b2b2b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          (mood >= 70 ? '<path d="M62 -62 q7 -13 15 0 q7 -13 15 0 q-6 13 -15 7 q-9 6 -15 -7z" fill="#C96F2E"/>' : '') +
          '</svg>';
      }
      face.innerHTML = petSVG(happy);
      var meter = el("div", "pet-meter", '<p class="label">开心值</p><div class="bar"><div class="fill"></div></div>');
      var fill = meter.querySelector(".fill");
      function draw() {
        fill.style.width = happy + "%";
        face.innerHTML = petSVG(happy);
        label.textContent = happy >= 70 ? "小猫超级开心！" : happy >= 40 ? "小猫很开心" : "小猫有点饿了……";
      }
      var label = el("p", "demo-score", "");
      var feed = el("button", "demo-btn primary", "喂小鱼干");
      feed.onclick = function () {
        happy = Math.min(100, happy + 18);
        face.classList.add("happy");
        setTimeout(function () { face.classList.remove("happy"); }, 500);
        draw();
      };
      var pat = el("button", "demo-btn", "摸摸头");
      pat.onclick = function () {
        happy = Math.min(100, happy + 6);
        draw();
      };
      var tools = el("div", "choice-row");
      tools.appendChild(feed); tools.appendChild(pat);
      wrap.appendChild(label); wrap.appendChild(face); wrap.appendChild(meter); wrap.appendChild(tools);
      draw();
    },

    /* —— 线上画廊：可涂鸦画布 —— */
    "draw": function () {
      wrap.innerHTML = "";
      var colors = ["#202321", "#C96F2E", "#4E7B4C", "#48749B", "#B45A7B", "#E3A93C"];
      var cur = colors[1];
      var tools = el("div", "draw-tools");
      colors.forEach(function (col, i) {
        var d = el("button", "draw-dot" + (i === 1 ? " active" : ""));
        d.style.background = col;
        d.onclick = function () {
          cur = col;
          tools.querySelectorAll(".draw-dot").forEach(function (x) { x.classList.remove("active"); });
          d.classList.add("active");
        };
        tools.appendChild(d);
      });
      var clear = el("button", "demo-btn", "清空画布");
      tools.appendChild(clear);

      var canvas = el("canvas", "draw-canvas");
      canvas.width = 560; canvas.height = 320;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      var drawing = false;
      function pos(e) {
        var r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
      }
      canvas.addEventListener("pointerdown", function (e) { drawing = true; var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
      canvas.addEventListener("pointermove", function (e) {
        if (!drawing) return;
        var p = pos(e);
        ctx.strokeStyle = cur; ctx.lineWidth = 4; ctx.lineCap = "round";
        ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      window.addEventListener("pointerup", function () { drawing = false; });
      clear.onclick = function () { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); };

      wrap.appendChild(el("p", "demo-score", "选个颜色，开始你的大作"));
      wrap.appendChild(tools);
      wrap.appendChild(canvas);
      wrap.appendChild(el("p", "demo-tip", "这是学生阿哲的原型演示，正式版还能保存作品"));
    },

    /* —— 天气穿搭助手 —— */
    "weather": function () {
      wrap.innerHTML = "";
      var rules = {
        "又冷又下雨": { main: "厚外套 + 雨鞋", sub: "奶奶说的：春捂秋冻，别急着减衣服" },
        "有点凉": { main: "薄外套 + 长裤", sub: "早晚温差大，外套别忘带" },
        "刚刚好": { main: "长袖 T 恤", sub: "这种天气最舒服，放心出门玩" },
        "太阳很大": { main: "短袖 + 防晒帽", sub: "记得多喝水，别中午在操场疯跑" }
      };
      var result = el("div", "result-card", '<p class="r-main">选一选今天的感觉</p><p class="r-sub">小赵把奶奶的穿衣经验写进了规则里</p>');
      var row = el("div", "choice-row");
      Object.keys(rules).forEach(function (k) {
        var b = el("button", "demo-btn", k);
        b.onclick = function () {
          var r = rules[k];
          result.innerHTML = '<p class="r-main">' + r.main + '</p><p class="r-sub">' + r.sub + '</p>';
        };
        row.appendChild(b);
      });
      wrap.appendChild(row); wrap.appendChild(result);
    },

    /* —— 贪吃蛇（自动巡游演示） —— */
    "snake": function () {
      wrap.innerHTML = "";
      var size = 360, cell = 18, N = size / cell;
      var canvas = el("canvas");
      canvas.width = size; canvas.height = size;
      canvas.style.cssText = "border-radius:12px;max-width:100%;background:#22261F";
      var ctx = canvas.getContext("2d");
      var snake = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
      var dir = { x: 1, y: 0 }, food = { x: 12, y: 8 }, timer = null, eaten = 0;

      function step() {
        var head = { x: (snake[0].x + dir.x + N) % N, y: (snake[0].y + dir.y + N) % N };
        if (snake.some(function (s) { return s.x === head.x && s.y === head.y; })) {
          snake = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
          dir = { x: 1, y: 0 }; eaten = 0;
        } else {
          snake.unshift(head);
          if (head.x === food.x && head.y === food.y) {
            eaten++;
            food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
          } else snake.pop();
        }
        ctx.fillStyle = "#22261F"; ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = "#D9C87B";
        ctx.beginPath(); ctx.arc(food.x * cell + 7.5, food.y * cell + 7.5, 6, 0, 7); ctx.fill();
        snake.forEach(function (s, i) {
          ctx.fillStyle = i === 0 ? "#8CBF5A" : "rgba(140,191,90," + Math.max(0.35, 1 - i * 0.06) + ")";
          ctx.fillRect(s.x * cell + 1, s.y * cell + 1, cell - 2, cell - 2);
        });
      }
      function start() { if (!timer) timer = setInterval(step, 130); play.textContent = "暂停"; }
      function stop() { clearInterval(timer); timer = null; play.textContent = "开始巡游"; }
      var play = el("button", "demo-btn primary", "暂停");
      play.onclick = function () { timer ? stop() : start(); };
      var up = el("button", "demo-btn", "↑"); up.onclick = function () { dir = { x: 0, y: -1 }; };
      var down = el("button", "demo-btn", "↓"); down.onclick = function () { dir = { x: 0, y: 1 }; };
      var left = el("button", "demo-btn", "←"); left.onclick = function () { dir = { x: -1, y: 0 }; };
      var right = el("button", "demo-btn", "→"); right.onclick = function () { dir = { x: 1, y: 0 }; };
      var row = el("div", "choice-row");
      [left, up, down, right].forEach(function (b) { row.appendChild(b); });
      wrap.appendChild(el("p", "demo-score", "吃掉豆豆，蛇会变长"));
      wrap.appendChild(canvas);
      wrap.appendChild(row);
      wrap.appendChild(play);
      start();
      window.__stopDemo = function () { stop(); };
    },

    /* —— 汉字笔顺 —— */
    "stroke": function () {
      wrap.innerHTML = "";
      var strokes = [
        { d: "M120 130 L280 130", name: "第一笔：横" },
        { d: "M200 60 L200 260", name: "第二笔：竖" },
        { d: "M200 150 Q150 210 120 255", name: "第三笔：撇" },
        { d: "M200 150 Q250 210 280 255", name: "第四笔：捺" }
      ];
      var stepIdx = 0;
      var svgNS = "http://www.w3.org/2000/svg";
      var svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 400 320");
      var board = document.createElementNS(svgNS, "rect");
      board.setAttribute("x", 60); board.setAttribute("y", 20);
      board.setAttribute("width", 280); board.setAttribute("height", 280);
      board.setAttribute("rx", 10); board.setAttribute("fill", "#fff");
      board.setAttribute("stroke", "#e6e2d8");
      svg.appendChild(board);
      var paths = strokes.map(function (s, i) {
        var p = document.createElementNS(svgNS, "path");
        p.setAttribute("d", s.d);
        p.setAttribute("stroke", i === stepIdx ? "#D9A441" : "#202321");
        p.setAttribute("stroke-width", 14);
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("fill", "none");
        p.style.opacity = 0;
        svg.appendChild(p);
        return p;
      });
      var info = el("p", "stroke-step", "<b>" + strokes[0].name + "</b><br>跟着一笔一笔写");
      var show = function (n) {
        paths.forEach(function (p, i) { p.style.opacity = i <= n ? 1 : 0; });
        info.innerHTML = "<b>" + strokes[n].name + "</b><br>" + (n === strokes.length - 1 ? "一个「木」写完啦" : "跟着一笔一笔写");
      };
      show(0);
      var prev = el("button", "demo-btn", "上一笔");
      var next = el("button", "demo-btn primary", "下一笔");
      prev.onclick = function () { stepIdx = Math.max(0, stepIdx - 1); show(stepIdx); };
      next.onclick = function () {
        if (stepIdx < strokes.length - 1) { stepIdx++; show(stepIdx); }
        else { stepIdx = 0; paths.forEach(function (p) { p.style.opacity = 0; }); setTimeout(function () { show(0); }, 200); }
      };
      var row = el("div", "choice-row");
      row.appendChild(prev); row.appendChild(next);
      var box = el("div", "stroke-stage");
      box.appendChild(svg); box.appendChild(info);
      wrap.appendChild(box); wrap.appendChild(row);
    },

    /* —— 二十四节气翻翻卡 —— */
    "solar": function () {
      wrap.innerHTML = "";
      var cards = [
        { n: "立春", s: "一年之计在于春", c: "#5D7F5B" },
        { n: "惊蛰", s: "春雷响，万物长", c: "#7C9BC4" },
        { n: "夏至", s: "吃过夏至面，一天短一线", c: "#C96F2E" },
        { n: "白露", s: "白露身不露", c: "#48749B" },
        { n: "霜降", s: "霜降吃柿子，不会流鼻涕", c: "#A8663F" },
        { n: "冬至", s: "冬至饺子夏至面", c: "#6A4FA3" }
      ];
      var idx = 0;
      var card = el("div", "result-card");
      card.style.minWidth = "300px";
      function draw() {
        var cc = cards[idx];
        card.innerHTML =
          '<p style="font-size:12px;color:' + cc.c + ';font-weight:700;letter-spacing:2px">节气 ' + (idx + 1) + ' / 24</p>' +
          '<p class="r-main" style="color:' + cc.c + ';font-size:34px;margin-top:6px">' + cc.n + '</p>' +
          '<p class="r-sub">「' + cc.s + '」</p>';
      }
      draw();
      var prev = el("button", "demo-btn", "上一张");
      var next = el("button", "demo-btn primary", "下一张");
      prev.onclick = function () { idx = (idx - 1 + cards.length) % cards.length; draw(); };
      next.onclick = function () { idx = (idx + 1) % cards.length; draw(); };
      var row = el("div", "choice-row");
      row.appendChild(prev); row.appendChild(next);
      wrap.appendChild(card); wrap.appendChild(row);
      wrap.appendChild(el("p", "demo-tip", "每个节气的老话，都是豆豆的爷爷教的"));
    },

    /* —— 单位换算 —— */
    "convert": function () {
      wrap.innerHTML = "";
      var val = el("input"); val.type = "number"; val.value = "3.5";
      var from = el("select");
      [["m", "米"], ["cm", "厘米"], ["yuan", "元"], ["fen", "分"]].forEach(function (o) {
        var op = el("option", null, o[1]); op.value = o[0]; from.appendChild(op);
      });
      var to = el("select");
      [["cm", "厘米"], ["m", "米"], ["fen", "分"], ["yuan", "元"]].forEach(function (o) {
        var op = el("option", null, o[1]); op.value = o[0]; to.appendChild(op);
      });
      to.selectedIndex = 1;
      var result = el("div", "result-card", '<p class="r-main">3.5 米 = 350 厘米</p><p class="r-sub">输入数字，右边自动算</p>');

      function calc() {
        var base = { "m": 100, "cm": 1, "yuan": 100, "fen": 1 };
        var n = parseFloat(val.value || "0");
        var out = n * base[from.value] / base[to.value];
        result.innerHTML = '<p class="r-main">' + val.value + " " + from.options[from.selectedIndex].text +
          " = " + Math.round(out * 100) / 100 + " " + to.options[to.selectedIndex].text + '</p><p class="r-sub">再也不会写错单位了</p>';
      }
      [val, from, to].forEach(function (n) { n.addEventListener("input", calc); n.addEventListener("change", calc); });
      var row = el("div", "convert-row");
      row.appendChild(val); row.appendChild(from);
      row.appendChild(el("span", null, "→"));
      row.appendChild(to);
      wrap.appendChild(row); wrap.appendChild(result);
    },

    /* —— 静态模拟运行画面 —— */
    "static": function () {
      wrap.innerHTML = "";
      var box = el("div", "static-demo");
      box.innerHTML =
        '<p class="sd-title">' + escapeHTML(work.title) + '</p>' +
        '<p class="sd-sub">' + escapeHTML(work.desc) + '</p>' +
        '<div class="sd-scene">' + coverSVG(work) + '</div>' +
        '<p class="sd-note">模拟运行画面 · 正式发布后可完整在线体验</p>';
      wrap.appendChild(box);
    }
  };

  (demoRenderers[work.demo] || demoRenderers["static"])();

  /* 离开页面时停掉动画，避免后台空转 */
  window.addEventListener("beforeunload", function () {
    if (window.__stopDemo) window.__stopDemo();
  });
})();
