/* ==========================================================================
   main.js —— 全站交互
   1) 顶栏滚动状态
   2) 滚动渐入
   3) 联系方式一键复制
   4) 留言板：把新留言存在浏览器本地
   ========================================================================== */
(function () {
    "use strict";

    /* ---------- 1. 顶栏滚动状态 ---------- */
    var head = document.querySelector(".site-head");
    if (head) {
        var onScroll = function () {
            head.classList.toggle("is-scrolled", window.scrollY > 12);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* ---------- 2. 滚动渐入 ---------- */
    var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (revealItems.length) {
        var viewportH = window.innerHeight || document.documentElement.clientHeight || 800;
        var io = null;

        if ("IntersectionObserver" in window) {
            io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        io.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
        }

        revealItems.forEach(function (el, i) {
            el.style.transitionDelay = (i % 3) * 90 + "ms";

            /* 首屏里本来就看得见的，直接显示，别让内容在动画里“闪”一下 */
            var rect = el.getBoundingClientRect();
            if (!io || (rect.top < viewportH * 0.94 && rect.bottom > 0)) {
                el.classList.add("is-in");
            } else {
                io.observe(el);
            }
        });
    }

    /* ---------- 3. 一键复制 ---------- */
    function legacyCopy(text) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* 忽略 */ }
        document.body.removeChild(ta);
    }

    document.querySelectorAll("[data-copy]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var text = btn.getAttribute("data-copy");
            var done = function () {
                var old = btn.textContent;
                btn.textContent = "已复制";
                btn.classList.add("is-done");
                window.setTimeout(function () {
                    btn.textContent = old;
                    btn.classList.remove("is-done");
                }, 1600);
            };

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(done, function () {
                    legacyCopy(text);
                    done();
                });
            } else {
                legacyCopy(text);
                done();
            }
        });
    });

    /* ---------- 4. 留言板 ---------- */
    var form = document.getElementById("msgForm");
    var list = document.getElementById("msgList");
    var countEl = document.getElementById("msgCount");
    var statusEl = document.getElementById("formStatus");

    if (form && list && countEl) {
        var KEY = "hjh.portfolio.messages.v1";
        var baseCount = list.querySelectorAll(".msg-item").length;

        var read = function () {
            try {
                var raw = window.localStorage.getItem(KEY);
                var arr = raw ? JSON.parse(raw) : [];
                return Array.isArray(arr) ? arr : [];
            } catch (e) {
                return [];
            }
        };

        var write = function (arr) {
            try {
                window.localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 60)));
            } catch (e) { /* 无痕模式等情况，忽略 */ }
        };

        var pad = function (n) { return (n < 10 ? "0" : "") + n; };

        var stamp = function (d) {
            return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
                " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
        };

        var updateCount = function (extra) {
            var total = baseCount + extra;
            countEl.textContent = "共 " + total + " 条";
        };

        var makeItem = function (msg, isNew) {
            var li = document.createElement("li");
            li.className = "msg-item" + (isNew ? " is-new" : "");

            var avatar = document.createElement("span");
            avatar.className = "avatar avatar-letter";
            avatar.textContent = (msg.name || "访").slice(0, 1);
            avatar.setAttribute("aria-hidden", "true");

            var body = document.createElement("div");
            var meta = document.createElement("div");
            meta.className = "msg-meta";

            var name = document.createElement("b");
            name.textContent = msg.name;

            var time = document.createElement("time");
            time.textContent = msg.time;

            var text = document.createElement("p");
            text.className = "msg-text";
            text.textContent = msg.text;

            meta.appendChild(name);
            meta.appendChild(time);
            body.appendChild(meta);
            body.appendChild(text);
            li.appendChild(avatar);
            li.appendChild(body);
            return li;
        };

        var saved = read();
        saved.slice().reverse().forEach(function (msg) {
            list.insertBefore(makeItem(msg, false), list.firstChild);
        });
        updateCount(saved.length);

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var nameInput = document.getElementById("nickname");
            var textInput = document.getElementById("message");
            var name = (nameInput.value || "").trim();
            var text = (textInput.value || "").trim();

            if (!name || !text) {
                statusEl.textContent = "昵称和留言都要填一下。";
                (name ? textInput : nameInput).focus();
                return;
            }

            var msg = { name: name.slice(0, 20), text: text.slice(0, 300), time: stamp(new Date()) };
            var arr = read();
            arr.push(msg);
            write(arr);

            list.insertBefore(makeItem(msg, true), list.firstChild);
            updateCount(arr.length);

            form.reset();
            statusEl.textContent = "写好了，已经记在这台电脑上 ✓";
            window.setTimeout(function () { statusEl.textContent = ""; }, 4000);
        });
    }
})();
