(() => {
    const RAW = {
        "Romance": "Sense and Sensibility~Jane Austen|Persuasion~Jane Austen|Emma~Jane Austen|Wuthering Heights~Emily Brontë|Outlander~Diana Gabaldon|Me Before You~Jojo Moyes|Beach Read~Emily Henry|The Hating Game~Sally Thorne|Normal People~Sally Rooney|North and South~Elizabeth Gaskell",
        "Fantasy": "The Hobbit~J.R.R. Tolkien|A Wizard of Earthsea~Ursula K. Le Guin|The Name of the Wind~Patrick Rothfuss|Mistborn~Brandon Sanderson|A Game of Thrones~George R.R. Martin|The Last Unicorn~Peter S. Beagle|American Gods~Neil Gaiman|The Priory of the Orange Tree~Samantha Shannon|Circe~Madeline Miller|The Fifth Season~N.K. Jemisin",
        "Mystery & Thriller": "Gone Girl~Gillian Flynn|The Hound of the Baskervilles~Arthur Conan Doyle|And Then There Were None~Agatha Christie|Rebecca~Daphne du Maurier|The Big Sleep~Raymond Chandler|The Silent Patient~Alex Michaelides|The Da Vinci Code~Dan Brown|In the Woods~Tana French|Big Little Lies~Liane Moriarty|The Girl with the Dragon Tattoo~Stieg Larsson",
        "Science Fiction": "Dune~Frank Herbert|Foundation~Isaac Asimov|Neuromancer~William Gibson|The Martian~Andy Weir|Fahrenheit 451~Ray Bradbury|Ender's Game~Orson Scott Card|Kindred~Octavia E. Butler|Hyperion~Dan Simmons|Solaris~Stanisław Lem|The Left Hand of Darkness~Ursula K. Le Guin",
        "Classic Literature": "Moby-Dick~Herman Melville|Great Expectations~Charles Dickens|Crime and Punishment~Fyodor Dostoevsky|War and Peace~Leo Tolstoy|Don Quixote~Miguel de Cervantes|Les Misérables~Victor Hugo|Frankenstein~Mary Shelley|Dracula~Bram Stoker|Middlemarch~George Eliot|The Odyssey~Homer",
        "History": "Sapiens~Yuval Noah Harari|The Muqaddimah~Ibn Khaldun|SPQR~Mary Beard|The Silk Roads~Peter Frankopan|Guns, Germs, and Steel~Jared Diamond|The Guns of August~Barbara Tuchman|A Savage War of Peace~Alistair Horne|Postwar~Tony Judt|The Histories~Herodotus|1491~Charles C. Mann",
        "Psychology": "Thinking, Fast and Slow~Daniel Kahneman|Man's Search for Meaning~Viktor Frankl|Influence~Robert Cialdini|Flow~Mihaly Csikszentmihalyi|Quiet~Susan Cain|Predictably Irrational~Dan Ariely|Mindset~Carol Dweck|The Interpretation of Dreams~Sigmund Freud|Stumbling on Happiness~Daniel Gilbert|The Righteous Mind~Jonathan Haidt",
        "Personal Development": "Atomic Habits~James Clear|Deep Work~Cal Newport|The 7 Habits of Highly Effective People~Stephen Covey|Grit~Angela Duckworth|Essentialism~Greg McKeown|Make Time~Jake Knapp & John Zeratsky|Getting Things Done~David Allen|The Power of Habit~Charles Duhigg|So Good They Can't Ignore You~Cal Newport|Ultralearning~Scott Young",
        "Technology & Computing": "Code~Charles Petzold|Refactoring~Martin Fowler|Design Patterns~Erich Gamma et al.|The Mythical Man-Month~Frederick Brooks|Eloquent JavaScript~Marijn Haverbeke|The C Programming Language~Kernighan & Ritchie|Code Complete~Steve McConnell|Designing Data-Intensive Applications~Martin Kleppmann|The Design of Everyday Things~Don Norman|Programming Pearls~Jon Bentley",
        "Children's Books": "Matilda~Roald Dahl|Charlotte's Web~E.B. White|The Little Prince~Antoine de Saint-Exupéry|Alice in Wonderland~Lewis Carroll|The Secret Garden~Frances Hodgson Burnett|Winnie-the-Pooh~A.A. Milne|Paddington~Michael Bond|Pippi Longstocking~Astrid Lindgren|The Wind in the Willows~Kenneth Grahame|Coraline~Neil Gaiman"
    };

    const COL = [
        "#7a2630",
        "#1f4e42",
        "#8a6420",
        "#2c3a5c",
        "#5d3a52",
        "#8b4a2b",
        "#35606a"
    ];

    let id = Math.max(0, ...books.map(b => b.id));

    for (const [category, list] of Object.entries(RAW)) {
        for (const s of list.split("|")) {
            let [title, author] = s.split("~");
            let have = books.filter(b => b.category === category);

            if (have.length >= 10 || books.some(b => b.title === title)) {
                continue;
            }

            books.push({
                id: ++id,
                title,
                author,
                category,
                summary: `${title}, by ${author}. Category: ${category}.`,
                coverUrl: "",
                totalCopies: 3,
                availableCopies: 1 + id % 3
            });
        }
    }

    persist();

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const G = !calm && window.gsap;

    const root = document.documentElement;

    const theme = t => {
        root.dataset.theme = t;
        localStorage.setItem("itc-theme", t);
    };

    theme(
        localStorage.getItem("itc-theme") ||
        (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );

    const key = () => "itc-fav-" + (session?.id || "guest");
    const favs = () => read(key(), []);

    document.body.insertAdjacentHTML(
        "beforeend",
        '<div id="bar"></div><div class="shade"><div class="modal" data-lenis-prevent role="dialog" aria-modal="true"></div></div><aside id="side" data-lenis-prevent aria-label="Account"></aside>'
    );

    const shade = $(".shade");
    const side = $("#side");

    const spine = b => `
        <button class="spine" data-spine="${b.id}" style="--c:${COL[b.id % 7]};--h:${225 + b.id * 37 % 45}px" title="${esc(b.title)}">
            <span class="f">${esc(b.title)}</span>
            <span class="c">
                <b>${esc(b.title)}</b>
                <small>${esc(b.author)}</small>
            </span>
        </button>
    `;

    const shelves = list => `
        <div class="shelves">
            ${categories.map(c => {
                let l = list.filter(b => b.category === c);

                return l.length
                    ? `<h3>${esc(c)}</h3><div class="shelf" data-lenis-prevent-horizontal>${l.map(spine).join("")}</div>`
                    : "";
            }).join("")}
        </div>
    `;

    function account(tab = "login") {
        const f = books.filter(b => favs().includes(b.id));

        side.innerHTML = `
            <button class="x" data-x>✕</button>
            <h2>Menu</h2>
            ${session
                ? '<button class="btn" data-out>Log out</button>'
                : `
                    <div class="row">
                        <button class="x" data-t="login">Login</button>
                        <button class="x" data-t="register">Register</button>
                    </div>
                `
            }
            <h3>Genres</h3>
            <div class="row">
                ${categories.filter(c => books.some(b => b.category === c)).map(c => `
                    <button class="x" data-g="${esc(c)}">${esc(c)}</button>
                `).join("")}
            </div>
            <h3>Favorites</h3>
            <div class="row">
                ${f.map(b => `<button class="x" data-info="${b.id}">♥ ${esc(b.title)}</button>`).join("") || "No favorites yet."}
            </div>
        `;
    }

    function info(n) {
        const b = books.find(x => x.id === +n);

        if (!b) {
            return;
        }

        side.classList.remove("on");

        $(".modal").innerHTML = `
            ${b.coverUrl ? `<img src="${esc(b.coverUrl)}" alt="" style="height:180px;border-radius:6px" onerror="this.remove()">` : ""}
            <h2>${esc(b.title)}</h2>
            <p>${esc(b.author)}</p>
            <p>${esc(b.summary)}</p>
            <p>
                <span class="badge ${b.availableCopies ? "" : "out"}">
                    ${b.availableCopies ? "Available" : "Unavailable"}
                </span>
            </p>
            <p><b>${b.availableCopies}</b> of ${b.totalCopies} copies available</p>
            <p>Category: ${esc(b.category)}</p>
            <div class="tools">
                ${session?.role === "admin"
                    ? `<button data-adm="${b.id}">Edit this book</button>`
                    : `<button data-res="${b.id}" ${b.availableCopies ? "" : "disabled"}>${b.availableCopies ? "Reserve this book" : "All reserved"}</button>`}                <button data-fav="${b.id}">${favs().includes(b.id) ? "♥ Saved" : "♡ Favorite"}</button>
                <button data-x>Close</button>
            </div>
        `;

        shade.classList.add("on");
        window.__itcLenis?.stop();

        if (G) {
            gsap.fromTo(
                ".modal",
                {
                    rotateY: -90,
                    scale: 0.6,
                    opacity: 0
                },
                {
                    rotateY: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 0.7,
                    ease: "back.out(1.6)",
                    transformPerspective: 900
                }
            );
        }
    }

    const close = () => {
        shade.classList.remove("on");
        side.classList.remove("on");
        window.__itcLenis?.start();
    };

    document.addEventListener("click", e => {
        const t = e.target.closest("button") || e.target;
        const d = t.dataset;

        if (d.spine) {
            if (t.classList.contains("sel") || innerWidth < 1280) {
                info(d.spine);
            } else {
                document.querySelectorAll(".spine.sel").forEach(x => x.classList.remove("sel"));
                t.classList.add("sel");
                want(+d.spine, true);
            }
        } else if (d.pick) {
            const sel = $("#" + d.pick);
            sel.value = d.v;
            sel.dispatchEvent(new Event("change", {
                bubbles: true
            }));
        } else if (d.info) {
            info(d.info);
        } else if (d.fav) {
            let f = favs();
            let n = +d.fav;

            write(
                key(),
                f.includes(n) ? f.filter(x => x !== n) : [...f, n]
            );

            info(n);
                    } else if (d.adm) {
            close();
            setPage("book-edit", { editId: d.adm });
        } else if (d.res) {
            close();
            setPage("checkout", {
                bookId: d.res
            });
        } else if ("x" in d || t === shade) {
            close();
        } else if (d.theme !== undefined && t !== root) {
            theme(root.dataset.theme === "dark" ? "light" : "dark");
        } else if (d.acc !== undefined) {
            account();
            side.classList.add("on");

            if (G) {
                gsap.from("#side>*", {
                    x: 60,
                    opacity: 0,
                    stagger: 0.07,
                    delay: 0.15
                });
            }
                } else if (d.t) {
            close();
            state.loginTab = d.t;
            setPage("login");
        } else if (d.g) {
            close();
            state.category = d.g;
            state.search = "";
            setPage("catalog");
        } else if ("out" in d) {
            session = null;
            persist();
            close();
            render();
        }
    });

    addEventListener("click", e => {
        const sel = $(".spine.sel");

        if (!sel || !e.detail || e.target.closest(".shade,#side,.topbar")) {
            return;
        }

        const r = sel.querySelector(".c").getBoundingClientRect();

        if (
            sel.contains(e.target) ||
            (
                e.clientX >= r.left &&
                e.clientX <= r.right &&
                e.clientY >= r.top &&
                e.clientY <= r.bottom
            )
        ) {
            e.stopPropagation();
            info(sel.dataset.spine);
        }
    }, true);

    document.addEventListener("click", e => {
        const c = e.target.closest(".book-card");

        if (c && !e.target.closest("button")) {
            info(c.querySelector("[data-book]").dataset.book);
        }
    });

    addEventListener("keydown", e => {
        if (e.key === "Escape") {
            close();
        }
    });

    side.addEventListener("submit", e => {
        e.preventDefault();

        const fd = new FormData(e.target);
        const email = fd.get("email").trim().toLowerCase();
        const password = fd.get("password");
        const err = side.querySelector(".error");

        let u = users.find(u => u.email === email);

        if (e.target.dataset.mode === "register") {
            if (u) {
                return err.textContent = "This email is already registered.";
            }

            u = {
                id: "u" + Date.now(),
                name: fd.get("name").trim(),
                email,
                password,
                role: "student"
            };

            users.push(u);
        } else if (u?.password !== password) {
            return err.textContent = "Email or password is incorrect.";
        }

        session = {
            id: u.id,
            name: u.name,
            email,
            role: u.role
        };

        persist();
        render();
        account();
        toast("Welcome, " + u.name);
    });

    const done = read("itc-covers", {});
    const queue = [];

    let busy = false;

    const loads = u => new Promise(ok => {
        const i = new Image();

        i.onload = () => ok(i.naturalWidth > 1);
        i.onerror = () => ok(false);
        i.src = u;
    });

    function paint(n, url) {
        document.querySelectorAll(`.spine[data-spine="${n}"] .c`).forEach(c => {
            c.style.backgroundImage = `url("${encodeURI(decodeURI(url))}")`;
            c.classList.add("real");
        });
    }

    async function cover1(n) {
        const b = books.find(x => x.id === n);

        if (!b) {
            return;
        }

        let url = b.coverUrl || done[n];

        if (url && await loads(url)) {
            return paint(n, url);
        }

        try {
            const q = new URLSearchParams({
                title: b.title,
                author: b.author.split(/ & | et al/)[0],
                limit: 5,
                fields: "cover_i"
            });

            const res = await fetch("https://openlibrary.org/search.json?" + q);

            if (!res.ok) {
                return;
            }

            const id = (await res.json()).docs.find(d => d.cover_i)?.cover_i;

            if (!id) {
                return;
            }

            url = `https://covers.openlibrary.org/b/id/${id}-L.jpg`;

            if (await loads(url)) {
                done[n] = b.coverUrl = url;
                write("itc-covers", done);
                persist();
                paint(n, url);
            }

            await new Promise(r => setTimeout(r, 900));
        } catch {
        }
    }

    async function pump() {
        if (busy) {
            return;
        }

        busy = true;

        while (queue.length) {
            await cover1(queue.shift());
        }

        busy = false;
    }

    const want = (n, first) => {
        queue[first ? "unshift" : "push"](n);
        pump();
    };

    const seen = new IntersectionObserver(es => {
        es.forEach(e => {
            if (e.isIntersecting) {
                seen.unobserve(e.target);
                want(+e.target.dataset.spine);
            }
        });
    }, {
        rootMargin: "200px"
    });

    const watch = () => {
        seen.disconnect();
        queue.length = 0;

        document.querySelectorAll(".spine").forEach(x => {
            seen.observe(x);
        });
    };

    const base = window.render;

    window.render = () => {
        base();

        $(".nav")?.insertAdjacentHTML(
    "beforeend",
    '<span class="tools"><button data-acc aria-label="Account menu">☰</button></span>'
);

        if (state.page === "landing" && $("#landing3d")) {
            $("#landing3d").outerHTML = shelves(books);
        }

        if (state.page === "catalog" && $(".book-grid")) {
            $(".book-grid").outerHTML = shelves(filteredBooks());
        }

        if (state.page === "landing" && $(".hero-visual")) {
            $(".hero-visual").innerHTML = `
                <div class="shelf" data-lenis-prevent-horizontal>
                    ${books.slice(0, 12).map(spine).join("")}
                </div>
            `;
        }

        document.querySelectorAll(".filters select").forEach(sel => {
            sel.hidden = true;

            sel.insertAdjacentHTML(
                "afterend",
                `<div class="pills" role="group" aria-label="${sel.ariaLabel}">
                    ${[...sel.options].map(o => `
                        <button
                            type="button"
                            class="${o.selected ? "on" : ""}"
                            aria-pressed="${o.selected}"
                            data-pick="${sel.id}"
                            data-v="${esc(o.value)}"
                        >
                            ${esc(o.text)}
                        </button>
                    `).join("")}
                </div>`
            );
        });

        if (!G) {
            return watch();
        }

        document.querySelectorAll(".shelf").forEach(s => {
            gsap.from(s.children, {
                y: -160,
                rotation: () => gsap.utils.random(-25, 25),
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
                stagger: 0.06,
                clearProps: "transform,translate,rotate,opacity",
                scrollTrigger: {
                    trigger: s,
                    start: "top 90%",
                    once: true
                }
            });
        });

        document.querySelectorAll(".book-card").forEach(c => {
            c.onmousemove = e => {
                const r = c.getBoundingClientRect();

                gsap.to(c, {
                    rotateY: ((e.clientX - r.left) / r.width - 0.5) * 18,
                    rotateX: -((e.clientY - r.top) / r.height - 0.5) * 18,
                    transformPerspective: 700,
                    duration: 0.3
                });
            };

            c.onmouseleave = () => {
                gsap.to(c, {
                    rotateX: 0,
                    rotateY: 0
                });
            };
        });
    };

    const painted = window.render;

    window.render = () => {
        painted();

        if (G) {
            watch();
        }
    };

    addEventListener("scroll", () => {
        $("#bar").style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
    }, {
        passive: true
    });

    render();
})();