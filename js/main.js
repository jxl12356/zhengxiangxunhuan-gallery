/* 正向循环 AI 创造力作品馆 —— 首页与列表页逻辑（仅用于视觉原型） */

/* 移动端导航折叠 */
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }
});

/* ---------- 首页 ---------- */
function initHome() {
  var featured = WORKS.filter(function (w) { return w.featured; });
  var latest = WORKS.filter(function (w) { return !w.featured; }).slice(0, 6);

  /* 精选作品（深色满幅带） */
  var featWrap = document.getElementById("featured-grid");
  if (featWrap) featWrap.innerHTML = featured.map(workCard).join("");

  /* 首屏拼贴 */
  var collage = document.getElementById("hero-collage");
  if (collage) {
    var picks = [WORKS[0], WORKS[1], WORKS[5]];
    collage.innerHTML = picks.map(function (w, i) {
      return '<a class="poster p' + (i + 1) + '" href="detail.html?id=' + w.id + '">' +
        coverSVG(w) +
        '<span class="poster-label">' + escapeHTML(w.title) + ' · ' + escapeHTML(w.student) + '</span>' +
        '</a>';
    }).join("");
  }

  /* 分类入口 */
  var catBand = document.getElementById("cat-band");
  if (catBand) {
    var dots = { "小游戏": "#C96F2E", "互动应用": "#6A4FA3", "学习工具": "#4E7B4C", "创意网页": "#44618F" };
    catBand.innerHTML = CATEGORIES.map(function (c) {
      var n = WORKS.filter(function (w) { return w.category === c; }).length;
      return '<a class="cat-tile" href="works.html?cat=' + encodeURIComponent(c) + '">' +
        '<span class="cat-name"><span class="cat-dot" style="background:' + dots[c] + '"></span>' + c + '</span>' +
        '<span class="cat-slogan">' + (CATEGORY_INTRO[c] || "") + '</span>' +
        '<span class="cat-count">' + n + ' 件作品</span>' +
        '<span class="cat-arrow">→</span>' +
        '</a>';
    }).join("");
  }

  /* 最新作品 */
  var latestWrap = document.getElementById("latest-grid");
  if (latestWrap) latestWrap.innerHTML = latest.map(workCard).join("");
}

/* ---------- 全部作品列表页 ---------- */
function initWorks() {
  var grid = document.getElementById("works-grid");
  if (!grid) return;

  var state = { cat: "全部", keyword: "" };

  /* 支持从分类入口带参数进来，如 works.html?cat=小游戏 */
  var params = new URLSearchParams(window.location.search);
  var fromUrl = params.get("cat");
  if (fromUrl && CATEGORIES.indexOf(fromUrl) >= 0) state.cat = fromUrl;

  var pillWrap = document.getElementById("filter-pills");
  var cats = ["全部"].concat(CATEGORIES);
  pillWrap.innerHTML = cats.map(function (c) {
    return '<button class="filter-pill' + (c === state.cat ? " active" : "") + '" data-cat="' + c + '">' + c + '</button>';
  }).join("");

  pillWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-pill");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    pillWrap.querySelectorAll(".filter-pill").forEach(function (p) {
      p.classList.toggle("active", p === btn);
    });
    render();
  });

  var searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", function () {
    state.keyword = this.value.trim().toLowerCase();
    render();
  });

  function filtered() {
    return WORKS.filter(function (w) {
      var okCat = state.cat === "全部" || w.category === state.cat;
      var kw = state.keyword;
      var okKw = !kw ||
        w.title.toLowerCase().indexOf(kw) >= 0 ||
        w.student.toLowerCase().indexOf(kw) >= 0 ||
        w.desc.toLowerCase().indexOf(kw) >= 0;
      return okCat && okKw;
    });
  }

  function render() {
    var list = filtered();
    document.getElementById("works-count").textContent =
      "共 " + list.length + " 件作品 · 按发布时间排序";
    if (list.length === 0) {
      grid.innerHTML = '<p class="works-empty">没有找到匹配的作品，换个关键词试试？</p>';
    } else {
      grid.innerHTML = list.map(workCard).join("");
    }
  }

  render();
}

document.addEventListener("DOMContentLoaded", function () {
  initHome();
  initWorks();
});
