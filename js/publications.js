// Filtro da lista de publicações. Lê os tipos direto do HTML:
// ao adicionar um artigo novo, nada precisa mudar aqui.
(function () {
    var list = document.getElementById("publication-list");
    var papers = Array.from(list.querySelectorAll(".paper"));
    var typeOf = function (p) { return p.querySelector(".paper-type").textContent.trim(); };
    var plain = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
    var current = "";

    var bar = document.createElement("div");
    bar.className = "filters";
    var search = document.createElement("input");
    search.type = "search";
    search.id = "publication-search";
    search.placeholder = "Search by title, author or venue";
    search.setAttribute("aria-label", search.placeholder);
    var status = document.createElement("output");
    bar.append(search);

    ["", ...new Set(papers.map(typeOf))].forEach(function (type) {
        var b = document.createElement("button");
        var n = type ? papers.filter(function (p) { return typeOf(p) === type; }).length : papers.length;
        var label = type === "PHD THESIS" ? "PhD thesis" : type.charAt(0) + type.slice(1).toLowerCase();
        b.type = "button";
        b.textContent = (type ? label : "All") + " (" + n + ")";
        b.setAttribute("aria-pressed", String(type === ""));
        b.addEventListener("click", function () {
            current = type;
            bar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            apply();
        });
        bar.append(b);
    });
    bar.append(status);
    list.querySelector("h1").after(bar);
    search.addEventListener("input", apply);

    function apply() {
        var q = plain(search.value.trim()), shown = 0;
        papers.forEach(function (p) {
            var ok = (!current || typeOf(p) === current) && plain(p.textContent).includes(q);
            p.hidden = !ok;
            if (ok) shown++;
        });
        list.querySelectorAll(".year").forEach(function (y) { y.hidden = !y.querySelector(".paper:not([hidden])"); });
        status.textContent = current || q ? (shown ? shown + " of " + papers.length + " publications" : "No publications match. Try another word or type.") : "";
    }
})();
