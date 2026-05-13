(function () {
  const grid = document.getElementById("app-grid");
  const err = document.getElementById("load-error");

  function playUrl(packageId) {
    return (
      "https://play.google.com/store/apps/details?id=" +
      encodeURIComponent(packageId)
    );
  }

  function showError(msg) {
    err.textContent = msg;
    err.dataset.visible = "true";
  }

  function render(apps) {
    grid.innerHTML = "";
    apps.forEach(function (app) {
      const a = document.createElement("a");
      a.className = "app-card";
      a.href = playUrl(app.packageId);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", app.name + " — Google Play에서 설치");

      const row = document.createElement("div");
      row.className = "app-card__row";

      const img = document.createElement("img");
      img.className = "app-card__icon";
      img.src = app.icon;
      img.alt = "";
      img.width = 72;
      img.height = 72;
      img.loading = "lazy";

      const body = document.createElement("div");
      body.className = "app-card__body";

      const h2 = document.createElement("h2");
      h2.className = "app-card__name";
      h2.textContent = app.name;

      const p = document.createElement("p");
      p.className = "app-card__desc";
      p.textContent = app.description;

      body.appendChild(h2);
      body.appendChild(p);
      row.appendChild(img);
      row.appendChild(body);

      const cta = document.createElement("div");
      cta.className = "app-card__cta";
      cta.textContent = "Google Play에서 보기 →";

      a.appendChild(row);
      a.appendChild(cta);
      grid.appendChild(a);
    });
  }

  fetch("apps.json", { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("앱 목록을 불러오지 못했습니다.");
      return r.json();
    })
    .then(function (data) {
      if (!Array.isArray(data) || data.length === 0) {
        showError("등록된 앱이 없습니다. apps.json을 확인해 주세요.");
        return;
      }
      render(data);
    })
    .catch(function () {
      showError("앱 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
    });
})();
