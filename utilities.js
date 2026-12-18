function addUtilityNav() {
  if (document.querySelector(".moive-utility-nav")) return;

  const style = document.createElement("style");
  style.textContent = `
    .moive-home-link{position:absolute;left:88px;top:28px;z-index:1000;color:#666b91;font-family:Georgia,serif;font-size:17px;letter-spacing:.12em;text-decoration:none}
    .moive-utility-nav{position:absolute;right:28px;top:28px;z-index:1000;display:flex;gap:18px}
    .moive-utility-nav button,.moive-utility-nav a{border:0;background:transparent;color:#666b91;padding:0;font-size:12px;cursor:pointer;text-decoration:none}
    .moive-user-panel{position:absolute;right:28px;top:78px;z-index:1001;width:min(340px,calc(100vw - 56px));max-height:calc(100vh - 110px);overflow-y:auto;display:none;border:1px solid rgba(102,107,145,.12);border-radius:14px;background:rgba(255,255,255,.96);box-shadow:0 18px 45px rgba(145,151,194,.18);padding:18px}
    .moive-user-panel.open{display:block}.moive-user-panel h2{font-size:16px;font-weight:500;margin-bottom:14px}
    .moive-panel-item{padding:12px 0;border-top:1px solid #edf0f6;font-size:13px}
    .moive-login-form{display:grid;gap:10px}.moive-login-form input{height:42px;border:1px solid #dfe1ea;border-radius:8px;padding:0 12px}.moive-login-form button{height:42px;border:0;border-radius:999px;background:#666b91;color:#fff}
    @media(max-width:768px){
      .moive-home-link{left:82px;top:18px;font-size:15px}
      .moive-utility-nav{right:12px;top:18px;height:36px;align-items:center;gap:8px}
      .moive-utility-nav button,.moive-utility-nav a{height:36px;display:flex;align-items:center;font-size:11px;line-height:36px;white-space:nowrap}
      .moive-user-panel{right:12px;top:62px}
    }
  `;
  document.head.appendChild(style);

  if (!/\/(index\.html)?$/.test(location.pathname)) {
    const home = document.createElement("a");
    home.className = "moive-home-link";
    home.href = "index.html";
    home.textContent = "MOIVE";
    home.setAttribute("aria-label", "MOIVE 홈");
    document.body.appendChild(home);
  }

  const nav = document.createElement("nav");
  nav.className = "moive-utility-nav";
  nav.innerHTML = `
    <a href="wishlist.html" style="color:inherit;text-decoration:none">찜목록 <span id="moive-wishlist-count">0</span></a>
    <a href="cart.html" style="color:inherit;text-decoration:none">장바구니 <span id="moive-cart-count">0</span></a>
    <button type="button" data-panel="moive-login" id="moive-login-button">로그인</button>
  `;
  document.body.appendChild(nav);

  nav.querySelectorAll('a[href="wishlist.html"], a[href="cart.html"]').forEach(link => {
    link.addEventListener("click", () => {
      sessionStorage.setItem("moive-return-url", location.href);
    });
  });

  const panels = document.createElement("div");
  panels.innerHTML = `
    <aside class="moive-user-panel" id="moive-login"><h2>로그인</h2><form class="moive-login-form" id="moive-login-form"><input type="email" placeholder="이메일" required><input type="password" placeholder="비밀번호" required><button type="submit">로그인</button></form></aside>
  `;
  document.body.appendChild(panels);

  const wishlist = () => JSON.parse(localStorage.getItem("moive-wishlist") || "[]");
  const cart = () => JSON.parse(localStorage.getItem("moive-cart") || "[]");

  function refresh() {
    document.getElementById("moive-wishlist-count").textContent = wishlist().length;
    document.getElementById("moive-cart-count").textContent =
      cart().reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  }

  nav.querySelectorAll("[data-panel]").forEach(button => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.dataset.panel);
      document.querySelectorAll(".moive-user-panel").forEach(item => {
        if (item !== panel) item.classList.remove("open");
      });
      panel.classList.toggle("open");
      refresh();
    });
  });

  document.getElementById("moive-login-form").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("moive-login-button").textContent = "로그인됨";
    document.getElementById("moive-login").classList.remove("open");
  });

  refresh();
}

addUtilityNav();
