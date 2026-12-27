(async function () {
  const app = document.getElementById("app");
  app.innerHTML = '<main class="shell"><div class="notice">Loading the library catalogue…</div></main>';
  try {
    const [booksResponse, usersResponse] = await Promise.all([
      fetch("data/books.json"), fetch("data/users.json")
    ]);
    if (!booksResponse.ok || !usersResponse.ok) throw new Error("Could not read local JSON data.");
    window.SEED_BOOKS = await booksResponse.json();
    window.SEED_USERS = await usersResponse.json();
    const motion = document.createElement("script");
    motion.src = "js/motion.js";
    motion.onload = () => {
      const script = document.createElement("script");
      script.src = "js/app.js";
      script.onload = () => 
        document.body.appendChild(Object.assign(document.createElement("script"), { src: "js/wow.js" }));
      document.body.appendChild(script);
    };
    motion.onerror = () => {
      const script = document.createElement("script");
      script.src = "js/app.js";
      script.onload = () =>
         document.body.appendChild(Object.assign(document.createElement("script"), { src: "js/wow.js" }));
      document.body.appendChild(script);
    };
    document.body.appendChild(motion);
  } catch (error) {
    app.innerHTML = '<main class="shell"><div class="notice error-box"><h2>Could not load library data</h2><p>Run this project with VS Code Live Server or another local web server. Opening index.html directly may block fetch() for JSON files.</p></div></main>';
  }
})();