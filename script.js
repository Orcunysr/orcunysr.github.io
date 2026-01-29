(function () {
  var GITHUB_USER = "Orcunysr";

  // Yıl
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobil menü
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("is-open");
    });
  }

  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function () {
      if (links) links.classList.remove("is-open");
    });
  });

  // GitHub pinned repoları (GraphQL); başarısız olursa REST ile son güncellenen repolar
  var grid = document.getElementById("projects-grid");
  if (grid) {
    function renderRepos(repos, isPinned) {
      grid.innerHTML = "";
      if (!repos || repos.length === 0) {
        grid.innerHTML = "<p class=\"projects-loading\">Proje bulunamadı.</p>";
        return;
      }
      repos.forEach(function (repo) {
        var name = repo.name || "";
        var desc = repo.description || "Açıklama yok.";
        var url = repo.url || repo.html_url || "https://github.com/" + GITHUB_USER + "/" + name;
        var tag = (repo.primaryLanguage && repo.primaryLanguage.name) ? repo.primaryLanguage.name : (repo.language || "Repo");
        var card = document.createElement("article");
        card.className = "project-card";
        card.innerHTML =
          "<div class=\"project-header\"><h3>" + escapeHtml(name) + "</h3><span class=\"project-tag\">" + escapeHtml(tag) + "</span></div>" +
          "<p>" + escapeHtml(desc) + "</p>" +
          "<div class=\"project-links\"><a href=\"" + escapeHtml(url) + "\" target=\"_blank\" rel=\"noopener\">GitHub</a></div>";
        grid.appendChild(card);
      });
    }

    fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "query { user(login: \"" + GITHUB_USER + "\") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name description url primaryLanguage { name } } } } } }"
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var nodes = data.data && data.data.user && data.data.user.pinnedItems ? data.data.user.pinnedItems.nodes : [];
        if (data.errors || nodes.length === 0) {
          return fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=6")
            .then(function (r) { return r.json(); })
            .then(function (repos) { renderRepos(Array.isArray(repos) ? repos : [], false); });
        }
        renderRepos(nodes, true);
      })
      .catch(function () {
        return fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=6")
          .then(function (r) { return r.json(); })
          .then(function (repos) { renderRepos(Array.isArray(repos) ? repos : [], false); });
      })
      .catch(function () {
        grid.innerHTML = "<p class=\"projects-loading\">Projeler yüklenemedi. <a href=\"https://github.com/" + GITHUB_USER + "?tab=repositories\" target=\"_blank\" rel=\"noopener\">GitHub’da görüntüle</a></p>";
      });
  }

  function escapeHtml(text) {
    if (!text) return "";
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
