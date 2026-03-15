(function () {
  var STORAGE_KEY = "foodmap_comments";
  var SCHOOL_KEY = "foodmap_school";
  var TOWN_KEY = "foodmap_town";
  var MERCHANT_RESTAURANT_KEY = "foodmap_merchant_restaurant";
  var FIVE_MIN_MS = 5 * 60 * 1000;

  function getTimeSlot() {
    return Math.floor(Date.now() / FIVE_MIN_MS);
  }

  function getCheckinCodeForSlot(restaurantId, slot) {
    var idNum = parseInt(String(restaurantId).replace(/\D/g, ""), 10) || 0;
    var n = (idNum * 31 + (slot % 10000)) % 10000;
    return "D" + String(n).padStart(4, "0");
  }

  function getCheckinCode(restaurantId) {
    return getCheckinCodeForSlot(restaurantId, getTimeSlot());
  }

  function validateCheckinCode(restaurantId, userInput) {
    if (!userInput || !restaurantId) return false;
    var trimmed = String(userInput).trim().toUpperCase();
    var slot = getTimeSlot();
    return trimmed === getCheckinCodeForSlot(restaurantId, slot) || trimmed === getCheckinCodeForSlot(restaurantId, slot - 1);
  }

  function getSchool() {
    return localStorage.getItem(SCHOOL_KEY) || "";
  }

  function getTown() {
    if (typeof TOWNS === "undefined" || !TOWNS.length) return "";
    var saved = localStorage.getItem(TOWN_KEY);
    if (saved && TOWNS.some(function (t) { return t.id === saved; })) return saved;
    return TOWNS[0].id;
  }

  function setTown(townId) {
    localStorage.setItem(TOWN_KEY, townId || getTown() || "");
  }

  function getSchoolName(schoolId) {
    if (!schoolId || typeof SCHOOLS === "undefined") return "";
    var s = SCHOOLS.find(function (x) { return x.id === schoolId; });
    return s ? s.name : "";
  }

  function setSchool(schoolId) {
    localStorage.setItem(SCHOOL_KEY, schoolId || "");
  }

  function getComments() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveComments(comments) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  }

  function getCommentsForRestaurant(id) {
    var all = getComments();
    return (all[id] || []).map(function (c) {
      return {
        id: c.id,
        nickname: c.nickname || "游客",
        text: c.text,
        rating: typeof c.rating === "number" ? c.rating : 0,
        likes: typeof c.likes === "number" ? c.likes : 0,
        liked: c.liked || false,
        school: c.school || ""
      };
    });
  }

  function addComment(restaurantId, nickname, text, rating, school) {
    var all = getComments();
    if (!all[restaurantId]) all[restaurantId] = [];
    all[restaurantId].unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      nickname: (nickname || "").trim() || "游客",
      text: text,
      rating: typeof rating === "number" ? rating : 5,
      likes: 0,
      liked: false,
      school: (school || "").trim() || getSchool()
    });
    saveComments(all);
  }

  function toggleLike(restaurantId, commentId) {
    var all = getComments();
    var list = all[restaurantId];
    if (!list) return;
    var c = list.find(function (x) { return x.id === commentId; });
    if (!c) return;
    c.likes = (c.likes || 0) + (c.liked ? -1 : 1);
    c.liked = !c.liked;
    saveComments(all);
  }

  function getCommentsWithSeedForRating(restaurantId, onlySchoolId) {
    var user = getCommentsForRestaurant(restaurantId).filter(function (c) { return c.rating > 0; });
    var seed = (typeof SEED_COMMENTS !== "undefined" && SEED_COMMENTS[restaurantId]) ? SEED_COMMENTS[restaurantId] : [];
    var seedAsComments = seed.map(function (s) {
      return { rating: typeof s.rating === "number" ? s.rating : 5, school: s.school || "" };
    });
    var combined = user.concat(seedAsComments);
    if (onlySchoolId) combined = combined.filter(function (c) { return c.school === onlySchoolId; });
    return combined;
  }

  function getRestaurantRating(r) {
    var mySchool = getSchool();
    var comments = getCommentsWithSeedForRating(r.id, mySchool || undefined);
    if (comments.length === 0) return typeof r.rating === "number" ? r.rating : 4.5;
    var sum = comments.reduce(function (a, c) { return a + c.rating; }, 0);
    return Math.round((sum / comments.length) * 10) / 10;
  }

  function getSameSchoolCount(restaurantId) {
    var mySchool = getSchool();
    if (!mySchool) return 0;
    var fromUser = (getComments()[restaurantId] || []).filter(function (c) { return c.school === mySchool; }).length;
    var seed = (typeof SEED_COMMENTS !== "undefined" && SEED_COMMENTS[restaurantId]) ? SEED_COMMENTS[restaurantId] : [];
    var fromSeed = seed.filter(function (s) { return (s.school || "") === mySchool; }).length;
    return fromUser + fromSeed;
  }

  function getPreviewComments(restaurantId, maxCount) {
    var need = maxCount || 2;
    var mySchool = getSchool();
    var out = [];
    var user = getCommentsForRestaurant(restaurantId);
    if (mySchool) user = user.filter(function (c) { return c.school === mySchool; });
    user.slice(0, need).forEach(function (c) {
      var text = (c.text || "").length > 28 ? (c.text || "").slice(0, 28) + "…" : (c.text || "");
      out.push({ nickname: c.nickname || "游客", text: text, schoolName: getSchoolName(c.school) });
    });
    if (out.length >= need) return out;
    var seed = (typeof SEED_COMMENTS !== "undefined" && SEED_COMMENTS[restaurantId]) ? SEED_COMMENTS[restaurantId].slice() : [];
    if (mySchool) seed.sort(function (a, b) { return ((b.school || "") === mySchool ? 1 : 0) - ((a.school || "") === mySchool ? 1 : 0); });
    for (var i = 0; i < seed.length && out.length < need; i++) {
      var s = seed[i];
      var t = (s.text || "").length > 28 ? (s.text || "").slice(0, 28) + "…" : (s.text || "");
      out.push({ nickname: s.nickname || "游客", text: t, schoolName: getSchoolName(s.school) });
    }
    return out;
  }

  function switchView(viewId) {
    document.querySelectorAll(".view").forEach(function (el) { el.classList.remove("active"); });
    document.querySelectorAll(".topnav-link").forEach(function (el) { el.classList.remove("active"); });
    var view = document.getElementById("view-" + viewId);
    var link = document.querySelector('.topnav-link[data-view="' + viewId + '"]');
    if (view) view.classList.add("active");
    if (link) link.classList.add("active");
    hideMapPopup();
    if (viewId === "merchant") renderMerchantView();
  }

  function hideMapPopup() {
    var popup = document.getElementById("map-popup");
    if (popup) popup.classList.remove("visible");
  }

  function renderMapPins() {
    var container = document.getElementById("map-pins");
    if (!container) return;
    container.innerHTML = "";
    RESTAURANTS.forEach(function (r) {
      if (!r.mapPin) return;
      var pin = document.createElement("button");
      pin.type = "button";
      pin.className = "map-pin";
      pin.setAttribute("aria-label", r.name);
      pin.style.left = r.mapPin.x + "%";
      pin.style.top = r.mapPin.y + "%";
      pin.dataset.id = r.id;
      pin.addEventListener("click", function (e) {
        e.stopPropagation();
        showMapPopup(r, e);
      });
      container.appendChild(pin);
    });
  }

  function getPopupComments(restaurantId) {
    var pre = getPreviewComments(restaurantId, 2);
    return pre.map(function (p) {
      var text = (p.text || "").length > 24 ? (p.text || "").slice(0, 24) + "…" : (p.text || "");
      return { nickname: p.nickname, text: text, schoolName: p.schoolName };
    });
  }

  function showMapPopup(restaurant, e) {
    var popup = document.getElementById("map-popup");
    var inner = document.getElementById("map-popup-inner");
    if (!popup || !inner) return;
    var comments = getPopupComments(restaurant.id);
    var commentsHtml = comments.length > 0
      ? '<div class="map-popup-comments">' + comments.map(function (c) {
          var author = c.schoolName ? escapeHtml(c.schoolName) + ' · ' + escapeHtml(c.nickname) : escapeHtml(c.nickname);
          return '<p class="map-popup-comment"><span class="map-popup-comment-author">' + author + '</span> ' + escapeHtml(c.text) + '</p>';
        }).join("") + '</div>'
      : "";
    inner.innerHTML =
      '<p class="map-popup-title">' + escapeHtml(restaurant.name) + '</p>' +
      '<p class="map-popup-desc">' + escapeHtml(restaurant.desc || "") + ' · ¥' + (restaurant.perCapita || "—") + '/人</p>' +
      commentsHtml +
      '<button type="button" class="map-popup-btn">立刻查看详情</button>';
    popup.classList.add("visible");
    var wrapper = document.querySelector(".map-wrapper");
    var rect = wrapper ? wrapper.getBoundingClientRect() : document.getElementById("map-container").getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    popup.style.left = Math.min(Math.max(x - 110, 12), rect.width - 220) + "px";
    popup.style.top = (y - 100) + "px";
    if (y - 100 < 12) popup.style.top = "12px";
    inner.querySelector(".map-popup-btn").addEventListener("click", function () {
      openDetail(restaurant.id);
      hideMapPopup();
    });
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".map-popup") && !e.target.closest(".map-pin")) {
      hideMapPopup();
    }
  });

  function escapeHtml(s) {
    var div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  function renderCategories(selectedId) {
    var container = document.getElementById("categories");
    if (!container) return;
    container.innerHTML = (CATEGORIES || []).map(function (cat) {
      var active = (selectedId || "all") === cat.id ? " active" : "";
      return '<button type="button" class="category-item' + active + '" data-category="' + cat.id + '">' +
        '<span class="category-icon">' + cat.icon + '</span>' +
        '<span>' + cat.label + '</span></button>';
    }).join("");

    container.querySelectorAll(".category-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderCategories(btn.getAttribute("data-category"));
        renderRestaurantList(btn.getAttribute("data-category"));
      });
    });
  }

  function getSearchQuery() {
    var el = document.getElementById("hero-search");
    return el ? (el.value || "").trim() : "";
  }

  function parseMaxPriceFromQuery(query) {
    var numbers = (query || "").match(/\d+/g);
    if (!numbers || numbers.length === 0) return null;
    return Math.max.apply(null, numbers.map(function (n) { return parseInt(n, 10); }));
  }

  function getRestaurantPriceMax(r) {
    var s = String(r.perCapita || "");
    var numbers = s.match(/\d+/g);
    if (!numbers || numbers.length === 0) return 0;
    return Math.max.apply(null, numbers.map(function (n) { return parseInt(n, 10); }));
  }

  function matchSearchRestaurant(r, q, maxPrice) {
    var priceOk = maxPrice == null || getRestaurantPriceMax(r) <= maxPrice;
    if (!q) return priceOk;
    var qLower = q.toLowerCase();
    var name = (r.name || "").toLowerCase();
    var desc = (r.desc || "").toLowerCase();
    var category = (r.category || "").toLowerCase();
    var dishes = (r.dishes || []).join(" ").toLowerCase();
    var textMatch = name.indexOf(qLower) >= 0 || desc.indexOf(qLower) >= 0 || category.indexOf(qLower) >= 0 || dishes.indexOf(qLower) >= 0;
    return (qLower.replace(/\d/g, "").trim() === "" ? priceOk : textMatch) && priceOk;
  }

  function getSearchResultRestaurants() {
    var raw = getSearchQuery();
    if (!raw) return [];
    var cat = getActiveCategoryId();
    var filtered = cat && cat !== "all"
      ? RESTAURANTS.filter(function (r) { return r.category === cat; })
      : RESTAURANTS.slice();
    var maxPrice = parseMaxPriceFromQuery(raw);
    var textQuery = raw.replace(/\d+/g, " ").replace(/\s+/g, " ").trim();
    if (!textQuery && maxPrice == null) return [];
    return filtered.filter(function (r) { return matchSearchRestaurant(r, textQuery, maxPrice); });
  }

  function renderSearchPanel() {
    var panel = document.getElementById("search-results-panel");
    var inner = document.getElementById("search-results-inner");
    if (!panel || !inner) return;
    var q = getSearchQuery();
    if (!q) {
      panel.setAttribute("hidden", "");
      return;
    }
    var list = getSearchResultRestaurants();
    panel.removeAttribute("hidden");
    if (list.length === 0) {
      inner.innerHTML = '<p class="search-results-empty">未找到「' + escapeHtml(q) + '」相关餐厅</p>';
      return;
    }
    inner.innerHTML = list.slice(0, 12).map(function (r) {
      var rating = getRestaurantRating(r);
      return '<button type="button" class="search-result-card" data-id="' + r.id + '">' +
        '<img class="search-result-img" src="' + (r.image || "") + '" alt="" loading="lazy" onerror="this.style.display=\'none\'" />' +
        '<div class="search-result-body">' +
        '<span class="search-result-name">' + escapeHtml(r.name) + '</span>' +
        '<span class="search-result-meta">' + (r.category || "") + ' · ¥' + (r.perCapita || "—") + '/人 · ' + rating + '分</span>' +
        '</div></button>';
    }).join("");
    inner.querySelectorAll(".search-result-card").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openDetail(btn.getAttribute("data-id"));
        document.getElementById("hero-search").value = "";
        renderSearchPanel();
        renderRestaurantList();
      });
    });
  }

  function getActiveCategoryId() {
    var active = document.querySelector(".category-item.active");
    return active ? (active.getAttribute("data-category") || "all") : "all";
  }

  function renderRestaurantList(categoryId) {
    var list = document.getElementById("restaurant-list");
    if (!list) return;
    var cat = categoryId != null ? categoryId : getActiveCategoryId();
    var filtered = cat && cat !== "all"
      ? RESTAURANTS.filter(function (r) { return r.category === cat; })
      : RESTAURANTS.slice();
    var raw = getSearchQuery();
    var maxPrice = parseMaxPriceFromQuery(raw);
    var textQuery = raw ? raw.replace(/\d+/g, " ").replace(/\s+/g, " ").trim() : "";
    if (raw) {
      filtered = filtered.filter(function (r) { return matchSearchRestaurant(r, textQuery || raw, maxPrice); });
    }

    var mySchool = getSchool();
    filtered.sort(function (a, b) {
      var sa = getSameSchoolCount(a.id);
      var sb = getSameSchoolCount(b.id);
      if (sa !== sb) return sb - sa;
      return getRestaurantRating(b) - getRestaurantRating(a);
    });

    list.innerHTML = filtered.map(function (r) {
      var tagsHtml = (r.tags || []).map(function (t) {
        var cls = t === "人气" ? "hot" : "";
        return '<span class="card-tag ' + cls + '">' + t + '</span>';
      }).join("");
      var rating = getRestaurantRating(r);
      var sameCount = getSameSchoolCount(r.id);
      var favoriteTag = mySchool && sameCount > 0 ? '<span class="card-tag favorite">本校最爱</span>' : "";
      var sameHtml = mySchool && sameCount > 0 ? '<span class="card-tag same-school">同校' + sameCount + '条</span>' : "";
      var ratingHtml = '<span class="card-rating"><span class="stars">' + "★".repeat(Math.round(rating)) + '</span> ' + rating + '</span>';
      var previewList = getPreviewComments(r.id, 2);
        var previewHtml = '<div class="card-preview-comments">';
        if (previewList.length) {
          previewHtml += previewList.map(function (p) {
            var author = p.schoolName ? escapeHtml(p.schoolName) + ' · ' + escapeHtml(p.nickname) : escapeHtml(p.nickname);
            return '<p class="card-preview-comment"><span class="author">' + author + '</span> ' + escapeHtml(p.text) + '</p>';
          }).join("");
        } else {
          previewHtml += '<p class="card-preview-comment card-preview-placeholder">—</p><p class="card-preview-comment card-preview-placeholder">—</p>';
        }
        previewHtml += '</div>';
        return '<article class="restaurant-card glass" data-id="' + r.id + '">' +
        '<div class="card-image-wrap">' +
        '<img class="card-image" src="' + (r.image || "") + '" alt="" loading="lazy" onerror="this.style.background=\'linear-gradient(135deg,#e8e8e8,#f0f0f0)\';this.src=\'\';" />' +
        '</div>' +
        '<div class="card-body">' +
        '<div class="card-content-wrap">' +
        '<div class="card-title-row">' +
        '<h3 class="card-title">' + r.name + '</h3>' +
        ratingHtml +
        '</div>' +
        '<p class="card-desc">' + (r.desc || "") + '</p>' +
        '<div class="card-meta">' +
        '<div class="card-tags">' + favoriteTag + sameHtml + tagsHtml + '</div>' +
        '<span class="card-price">¥' + (r.perCapita || "—") + '/人</span>' +
        '</div>' +
        previewHtml +
        '</div>' +
        '<button type="button" class="btn-detail">查看详情</button>' +
        '</div></article>';
    }).join("");

    list.querySelectorAll(".restaurant-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openDetail(card.getAttribute("data-id"));
      });
    });
  }

  function openDetail(id) {
    var r = RESTAURANTS.find(function (x) { return x.id === id; });
    if (!r) return;

    var rating = getRestaurantRating(r);
    var ratingHtml = '<p class="detail-rating"><span class="stars">' + "★".repeat(Math.round(rating)) + '</span> ' + rating + ' 分</p>';

    var content = document.getElementById("detail-content");
    if (content) {
      content.innerHTML =
        '<div class="detail-image-wrap">' +
        '<img class="detail-image" src="' + (r.image || "") + '" alt="" onerror="this.style.background=\'linear-gradient(135deg,#e8e8e8,#f0f0f0)\';this.src=\'\';" />' +
        '</div>' +
        ratingHtml +
        '<h2 class="detail-title">' + r.name + '</h2>' +
        '<p class="detail-meta">' + (r.school || "") + " · " + (r.address || "") + '</p>' +
        '<p class="detail-desc">' + (r.desc || "") + '</p>' +
        '<dl class="detail-info">' +
        '<dt>人均</dt><dd>¥' + (r.perCapita || "—") + '</dd>' +
        '<dt>营业时间</dt><dd>' + (r.openTime || "—") + '</dd>' +
        '<dt>特色菜</dt><dd>' + (r.dishes ? r.dishes.join("、") : "—") + '</dd>' +
        '</dl>';
    }

    document.getElementById("comment-form").dataset.restaurantId = id;
    setCommentStars(5);
    fillCommentSchoolSelect();
    setCommentSchool(getSchool());
    var codeErr = document.getElementById("comment-code-error");
    if (codeErr) { codeErr.style.display = "none"; codeErr.textContent = ""; }
    renderCommentList(id);
    switchView("detail");
  }

  function setCommentStars(value) {
    var stars = document.querySelectorAll("#comment-stars .star");
    var valueEl = document.getElementById("rating-value");
    if (!valueEl) return;
    valueEl.textContent = value;
    stars.forEach(function (s) {
      var v = parseInt(s.getAttribute("data-value"), 10);
      s.classList.toggle("active", v <= value);
    });
  }

  function getCommentStars() {
    var last = document.querySelector("#comment-stars .star.active:last-child");
    return last ? parseInt(last.getAttribute("data-value"), 10) : 5;
  }

  function getSeedCommentsForRestaurant(restaurantId) {
    if (typeof SEED_COMMENTS === "undefined" || !SEED_COMMENTS[restaurantId]) return [];
    return SEED_COMMENTS[restaurantId].map(function (s, i) {
      return {
        id: "seed-" + restaurantId + "-" + i,
        nickname: s.nickname || "网友",
        text: s.text || "",
        rating: typeof s.rating === "number" ? s.rating : 5,
        likes: 0,
        liked: false,
        school: s.school || "",
        isSeed: true
      };
    });
  }

  function renderCommentList(restaurantId) {
    var list = document.getElementById("comment-list");
    if (!list) return;
    var userComments = getCommentsForRestaurant(restaurantId);
    var mySchool = getSchool();
    userComments.sort(function (a, b) {
      if (mySchool && a.school === mySchool && b.school !== mySchool) return -1;
      if (mySchool && a.school !== mySchool && b.school === mySchool) return 1;
      return 0;
    });
    var seedComments = getSeedCommentsForRestaurant(restaurantId);
    var fullList = seedComments.concat(userComments);
    if (fullList.length === 0) {
      list.innerHTML = '<p class="empty-state">暂无评论，来写第一条吧～</p>';
      return;
    }
    list.innerHTML = fullList.map(function (c) {
      var initial = (c.nickname || "游").charAt(0);
      var likedClass = c.liked ? " liked" : "";
      var starsHtml = (c.rating > 0) ? ('<span class="comment-stars">' + "★".repeat(c.rating) + "</span>") : "";
      var schoolLabel = c.school ? (' <span class="comment-meta-school">' + escapeHtml(getSchoolName(c.school)) + '</span>') : "";
      var schoolBadge = mySchool && c.school === mySchool ? ' <span class="comment-school-badge">同校</span>' : "";
      var likeBtn = c.isSeed
        ? '<span class="comment-meta-static">👍 ' + (c.likes || 0) + '</span>'
        : '<button type="button" class="comment-like' + likedClass + '" data-id="' + c.id + '">👍 ' + (c.likes || 0) + '</button>';
      return '<div class="comment-item" data-comment-id="' + c.id + '" data-seed="' + (c.isSeed ? "1" : "0") + '">' +
        '<div class="comment-avatar">' + initial + '</div>' +
        '<div class="comment-body">' +
        '<p class="comment-author">' + (c.nickname || "游客") + schoolLabel + schoolBadge + (starsHtml ? ' ' + starsHtml + ' ' + c.rating + '分' : '') + '</p>' +
        '<p class="comment-text">' + escapeHtml(c.text) + '</p>' +
        '<div class="comment-meta">' + likeBtn + '</div></div></div>';
    }).join("");

    list.querySelectorAll(".comment-like").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.closest("[data-seed='1']")) return;
        toggleLike(restaurantId, btn.getAttribute("data-id"));
        renderCommentList(restaurantId);
      });
    });
  }

  function renderGlobalComments() {
    var list = document.getElementById("global-comment-list");
    if (!list) return;
    var all = getComments();
    var flat = [];
    Object.keys(all).forEach(function (rid) {
      var r = RESTAURANTS.find(function (x) { return x.id === rid; });
      var name = r ? r.name : "未知餐厅";
      (all[rid] || []).forEach(function (c) {
        flat.push({ restaurantId: rid, restaurantName: name, comment: c });
      });
    });
    flat.sort(function (a, b) { return (b.comment.id || "").localeCompare(a.comment.id || ""); });

    if (flat.length === 0) {
      list.innerHTML = '<p class="empty-state">暂无评论，去餐厅详情页写一条吧～</p>';
      return;
    }
    list.innerHTML = flat.slice(0, 30).map(function (item) {
      var c = item.comment;
      var initial = (c.nickname || "游").charAt(0);
      var starsHtml = (c.rating > 0) ? ('<span class="comment-stars">' + "★".repeat(c.rating) + "</span> " + c.rating + "分") : "";
      return '<div class="comment-item">' +
        '<div class="comment-avatar">' + initial + '</div>' +
        '<div class="comment-body">' +
        '<p class="comment-author">' + (c.nickname || "游客") + ' · ' + item.restaurantName + (starsHtml ? ' ' + starsHtml : '') + '</p>' +
        '<p class="comment-text">' + escapeHtml(c.text) + '</p>' +
        '<div class="comment-meta">👍 ' + (c.likes || 0) + '</div></div></div>';
    }).join("");
  }

  function setupMapZoomPan() {
    var container = document.getElementById("map-container");
    var inner = document.getElementById("map-inner");
    var zoomInBtn = document.getElementById("zoom-in");
    var zoomOutBtn = document.getElementById("zoom-out");
    if (!container || !inner) return;

    var scale = 1;
    var minScale = 0.6;
    var maxScale = 2.5;
    var pos = { x: 0, y: 0 };
    var dragging = false;
    var start = { mouseX: 0, mouseY: 0, posX: 0, posY: 0 };

    function applyTransform() {
      inner.style.transform = "translate(" + pos.x + "px, " + pos.y + "px) scale(" + scale + ")";
    }

    function zoom(delta) {
      scale = Math.max(minScale, Math.min(maxScale, scale + delta));
      applyTransform();
    }

    if (zoomInBtn) zoomInBtn.addEventListener("click", function () { zoom(0.25); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", function () { zoom(-0.25); });

    container.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (e.deltaY < 0) zoom(0.15);
      else zoom(-0.15);
    }, { passive: false });

    container.addEventListener("mousedown", function (e) {
      if (e.target.closest(".map-controls") || e.target.closest(".map-pin") || e.target.closest(".map-popup")) return;
      dragging = true;
      start = { mouseX: e.clientX, mouseY: e.clientY, posX: pos.x, posY: pos.y };
    });
    document.addEventListener("mousemove", function (e) {
      if (!dragging) return;
      pos.x = start.posX + (e.clientX - start.mouseX);
      pos.y = start.posY + (e.clientY - start.mouseY);
      applyTransform();
    });
    document.addEventListener("mouseup", function () { dragging = false; });
  }

  function renderSchoolPicker() {
    var pickerEl = document.getElementById("school-picker");
    if (!pickerEl || typeof SCHOOLS === "undefined") return;
    var mySchool = getSchool();
    pickerEl.innerHTML = SCHOOLS.map(function (s) {
      var active = s.id === mySchool ? " active" : "";
      return '<button type="button" class="school-picker-btn' + active + '" data-school="' + s.id + '">' + s.name + '</button>';
    }).join("");
    pickerEl.querySelectorAll(".school-picker-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSchool(btn.getAttribute("data-school"));
        renderSchoolPicker();
        renderCategories("all");
        renderRestaurantList();
      });
    });
  }

  function bindHeroSearch() {
    var input = document.getElementById("hero-search");
    var panel = document.getElementById("search-results-panel");
    var btn = document.getElementById("hero-search-btn");
    if (!input) return;
    input.addEventListener("input", function () {
      renderRestaurantList();
      renderSearchPanel();
    });
    input.addEventListener("search", function () { renderRestaurantList(); });
    input.addEventListener("focus", function () { renderSearchPanel(); });
    if (btn) {
      btn.addEventListener("click", function () {
        renderRestaurantList();
        renderSearchPanel();
        if (getSearchQuery()) input.focus();
      });
    }
    document.addEventListener("click", function (e) {
      if (panel && !panel.contains(e.target) && e.target !== input && e.target !== btn) {
        panel.setAttribute("hidden", "");
      }
    });
  }

  function updateTownUI() {
    var townId = getTown();
    if (typeof TOWNS === "undefined" || !TOWNS.length) return;
    var town = TOWNS.find(function (t) { return t.id === townId; }) || TOWNS[0];
    var versionEl = document.getElementById("town-version");
    if (versionEl) versionEl.textContent = town.name + "版";
  }

  function renderTownPicker() {
    var wrap = document.getElementById("town-picker-wrap");
    var dropdown = document.getElementById("town-dropdown");
    var btn = document.getElementById("town-picker-btn");
    if (!wrap || !dropdown || !btn || typeof TOWNS === "undefined" || !TOWNS.length) return;
    dropdown.innerHTML = TOWNS.map(function (t) {
      var current = t.id === getTown();
      return '<button type="button" class="town-option' + (current ? ' active' : '') + '" data-town="' + t.id + '" role="option">' + t.name + '</button>';
    }).join("");
    dropdown.setAttribute("hidden", "");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dropdown.getAttribute("hidden") != null;
      if (open) {
        dropdown.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        dropdown.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    dropdown.querySelectorAll(".town-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        setTown(opt.getAttribute("data-town"));
        updateTownUI();
        renderTownPicker();
        dropdown.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) {
        dropdown.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  var NOTIFY_MESSAGES = [
    "学生专享 · 凭觅食地图到店享学生专享优惠",
    "真实评分 · 看大家搜过、去过的真实评价",
    "简单易用 · 无需登录，打开即用",
    "活人评论 · 每个大学城都能看到同学的真实点评",
    "觅食地图：真实、简单、无需登录",
    "凭本页到店 · 享学生专享优惠",
    "动态打卡码 · 到店消费后可评论，真实有据",
    "凭动态码评论 · 防刷评，保证真实",
    "打卡码 5 分钟更新 · 评论更真实",
    "保证真实 · 动态码验证到店，拒绝刷评"
  ];

  function startNotifyRotation() {
    var el = document.getElementById("dynamic-island-text");
    if (!el || !NOTIFY_MESSAGES.length) return;
    var i = 0;
    setInterval(function () {
      i = (i + 1) % NOTIFY_MESSAGES.length;
      el.textContent = NOTIFY_MESSAGES[i];
    }, 4500);
  }

  function getMerchantRestaurantId() {
    return localStorage.getItem(MERCHANT_RESTAURANT_KEY) || "";
  }

  function setMerchantRestaurantId(id) {
    localStorage.setItem(MERCHANT_RESTAURANT_KEY, id || "");
  }

  var merchantCodeTimer = null;

  function renderMerchantView() {
    var selectWrap = document.getElementById("merchant-select-wrap");
    var codeWrap = document.getElementById("merchant-code-wrap");
    var storeNameEl = document.getElementById("merchant-store-name");
    var codeValueEl = document.getElementById("merchant-code-value");
    var selectEl = document.getElementById("merchant-restaurant-select");
    if (!selectWrap || !codeWrap) return;

    function fillMerchantSelect() {
      if (!selectEl || typeof RESTAURANTS === "undefined") return;
      selectEl.innerHTML = '<option value="">请选择店铺</option>';
      RESTAURANTS.forEach(function (r) {
        var opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.name;
        selectEl.appendChild(opt);
      });
    }

    function showCodePanel(restaurantId) {
      var r = RESTAURANTS.find(function (x) { return x.id === restaurantId; });
      if (!r) return;
      selectWrap.style.display = "none";
      codeWrap.style.display = "block";
      if (storeNameEl) storeNameEl.textContent = r.name;
      function updateCode() {
        if (codeValueEl) codeValueEl.textContent = getCheckinCode(restaurantId);
      }
      updateCode();
      if (merchantCodeTimer) clearInterval(merchantCodeTimer);
      merchantCodeTimer = setInterval(updateCode, 60 * 1000);
    }

    var currentId = getMerchantRestaurantId();
    if (currentId && RESTAURANTS.some(function (r) { return r.id === currentId; })) {
      selectWrap.style.display = "none";
      codeWrap.style.display = "block";
      if (storeNameEl) {
        var r = RESTAURANTS.find(function (x) { return x.id === currentId; });
        if (r) storeNameEl.textContent = r.name;
      }
      if (codeValueEl) codeValueEl.textContent = getCheckinCode(currentId);
      if (merchantCodeTimer) clearInterval(merchantCodeTimer);
      merchantCodeTimer = setInterval(function () {
        if (codeValueEl) codeValueEl.textContent = getCheckinCode(currentId);
      }, 60 * 1000);
    } else {
      fillMerchantSelect();
      selectWrap.style.display = "block";
      codeWrap.style.display = "none";
      if (merchantCodeTimer) { clearInterval(merchantCodeTimer); merchantCodeTimer = null; }
    }
  }

  function bindMerchantView() {
    var linkMerchant = document.getElementById("link-merchant");
    var backMerchant = document.getElementById("back-from-merchant");
    var confirmBtn = document.getElementById("merchant-confirm-btn");
    var changeBtn = document.getElementById("merchant-change-store");
    var selectEl = document.getElementById("merchant-restaurant-select");
    if (linkMerchant) linkMerchant.addEventListener("click", function (e) { e.preventDefault(); switchView("merchant"); });
    if (backMerchant) backMerchant.addEventListener("click", function (e) { e.preventDefault(); switchView("home"); });
    if (confirmBtn && selectEl) {
      confirmBtn.addEventListener("click", function () {
        var id = (selectEl.value || "").trim();
        if (!id) return;
        setMerchantRestaurantId(id);
        renderMerchantView();
      });
    }
    if (changeBtn) {
      changeBtn.addEventListener("click", function () {
        setMerchantRestaurantId("");
        if (merchantCodeTimer) { clearInterval(merchantCodeTimer); merchantCodeTimer = null; }
        renderMerchantView();
      });
    }
  }

  function init() {
    updateTownUI();
    renderTownPicker();
    fillCommentSchoolSelect();
    renderCategories("all");
    renderRestaurantList();
    bindHeroSearch();
    renderSchoolPicker();
    renderMapPins();
    setupMapZoomPan();
    startNotifyRotation();
    bindMerchantView();

    document.getElementById("back-from-detail").addEventListener("click", function () {
      switchView("home");
    });

    document.querySelectorAll("#comment-stars .star").forEach(function (star) {
      star.addEventListener("click", function () {
        setCommentStars(parseInt(star.getAttribute("data-value"), 10));
      });
    });

    document.getElementById("comment-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var id = this.dataset.restaurantId;
      var nickname = document.getElementById("comment-nickname").value;
      var text = document.getElementById("comment-text").value.trim();
      var rating = getCommentStars();
      var school = getCommentSchool();
      var codeInput = document.getElementById("comment-checkin-code");
      var code = codeInput ? codeInput.value.trim() : "";
      if (!id || !text) return;
      if (!validateCheckinCode(id, code)) {
        var errEl = document.getElementById("comment-code-error");
        if (errEl) { errEl.textContent = "验证码错误或已过期，请向商家索取当前码（5分钟内有效）"; errEl.style.display = "block"; }
        return;
      }
      var errEl2 = document.getElementById("comment-code-error");
      if (errEl2) errEl2.style.display = "none";
      addComment(id, nickname, text, rating, school);
      document.getElementById("comment-text").value = "";
      if (codeInput) codeInput.value = "";
      setCommentStars(5);
      renderCommentList(id);
    });
  }

  function fillCommentSchoolSelect() {
    var sel = document.getElementById("comment-school");
    if (!sel || typeof SCHOOLS === "undefined") return;
    if (sel.options.length > 1) return;
    SCHOOLS.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.name;
      sel.appendChild(opt);
    });
  }

  function getCommentSchool() {
    var sel = document.getElementById("comment-school");
    return sel ? (sel.value || "").trim() : "";
  }

  function setCommentSchool(schoolId) {
    var sel = document.getElementById("comment-school");
    if (sel) sel.value = schoolId || "";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
