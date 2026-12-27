const links = {
    users: "index.html?page=admin-users",
    reservations: "index.html?page=admin-reservations",
    reviews: "index.html?page=admin-reviews",
    books: "index.html?page=admin-books"
};

const sections = [
    ["users", "Users"],
    ["reservations", "Reservations"],
    ["reviews", "Reviews"],
    ["books", "Books"]
];

const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${k}-i"/></svg>`;

const read = key => {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
};

const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

function getReviews() {
    const reviews = read("library-reviews");
    return Array.isArray(reviews) ? reviews : [];
}

function renderUsers(users) {
    users = users.filter(user => String(user.role || "student").trim().toLowerCase() !== "admin");
    const container = document.getElementById("users-list");

    if (!container) return;

    if (!users.length) {
        container.innerHTML = `
            <p class="empty-reviews">No users registered yet.</p>
        `;
        return;
    }

    container.innerHTML = [...users].reverse().slice(0, 4).map(user => `
        <div class="admin-user-item">
            <div class="admin-user-avatar">
                ${escapeHTML((user.name || "U").charAt(0).toUpperCase())}
            </div>

            <div class="admin-item-info">
                <strong>${escapeHTML(user.name || "Unknown user")}</strong>
                <span>${escapeHTML(user.email || "No email")}</span>
            </div>

            <span class="user-role">
                ${escapeHTML(user.role || "student")}
            </span>
        </div>
    `).join("");
}

function renderReviews() {
    const container = document.getElementById("reviews-list");
    const reviews = getReviews();

    if (!container) return;

    if (!reviews.length) {
        container.innerHTML = `
            <p class="empty-reviews">
                No reviews yet. Your readers' notes will appear here.
            </p>
        `;
        return;
    }

    container.innerHTML = [...reviews].reverse().slice(0, 4).map(review => {
        const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

        return `
            <div class="admin-review-item">
                <div class="admin-review-top">
                    <strong>${escapeHTML(review.name || "Anonymous")}</strong>

                    <span class="admin-review-stars">
                        ${"★".repeat(rating)}${"☆".repeat(5 - rating)}
                    </span>
                </div>

                <p>${escapeHTML(review.comment || "")}</p>

                <small>${escapeHTML(review.date || "")}</small>
            </div>
        `;
    }).join("");
}

function renderReservations(reservations, books, users) {
    const container = document.getElementById("reservations-list");

    if (!container) return;

    if (!reservations.length) {
        container.innerHTML = `
            <p class="empty-reviews">No reservations yet.</p>
        `;
        return;
    }

    container.innerHTML = [...reservations].reverse().slice(0, 4).map(reservation => {
        const book = books.find(b =>
            String(b.id) === String(reservation.bookId)
        );

        const user = users.find(u =>
            String(u.id) === String(reservation.userId)
        );

        const status = reservation.status || "pending";

        return `
            <div class="admin-reservation-item">
                <div class="admin-item-info">
                    <strong>${escapeHTML(book?.title || "Unknown book")}</strong>
                    <span>${escapeHTML(user?.name || "Unknown student")}</span>
                </div>

                <div class="admin-item-details">
                    <span>${escapeHTML(reservation.pickupDate || "No date")}</span>

                    <span class="status ${escapeHTML(status)}">
                        ${escapeHTML(status)}
                    </span>
                </div>
            </div>
        `;
    }).join("");
}

function renderBooks(books) {
    const container = document.getElementById("books-list");

    if (!container) return;

    if (!books.length) {
        container.innerHTML = `
            <p class="empty-reviews">No books available.</p>
        `;
        return;
    }

    container.innerHTML = [...books].slice(0, 4).map(book => `
        <div class="admin-book-item">
            <div class="admin-item-info">
                <strong>${escapeHTML(book.title)}</strong>
                <span>${escapeHTML(book.author)}</span>
            </div>

            <div class="admin-item-details">
                <span>${escapeHTML(book.category)}</span>

                <span class="book-copies">
                    ${Number(book.availableCopies) || 0}/${Number(book.totalCopies) || 0} copies
                </span>
            </div>
        </div>
    `).join("");
}

function render(data) {
    const adminName = data.admin.name || "Admin";

    document.getElementById("name").textContent = adminName;


    document.getElementById("stats").innerHTML = sections.map(([key, title]) => `
        <article class="card stat">
            <span class="round">${icon(key)}</span>

            <div>
                <strong>${Number(data.stats[key]) || 0}</strong>
                <p>Total ${title}</p>
            </div>

            <svg class="trend" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true">
                <path class="area" d="M0 46C30 34 50 30 75 37S115 40 135 24S170 26 192 8V50H0Z"/>
                <path class="line" pathLength="1" d="M0 46C30 34 50 30 75 37S115 40 135 24S170 26 192 8"/>
                <path class="tip" d="M182 8L193 7L192 18"/>
            </svg>
        </article>
    `).join("");

    document.getElementById("panels").innerHTML = sections.map(([key, title]) => `
        <article class="card panel" id="${key}">
            <div class="head">
                ${icon(key)}
                <h3>${title}</h3>
                <a href="${links[key]}">View All →</a>
            </div>

            <div class="list" id="${key}-list"></div>

            <a class="manage" href="${links[key]}">
                ${icon(key)}Manage ${title} →
            </a>
        </article>
    `).join("");

    renderUsers(data.users);
    renderReviews();
    renderReservations(data.reservations, data.books, data.users);
    renderBooks(data.books);
}

const session = read("itc-session");
const button = document.getElementById("theme");

function setTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("dark", theme === "dark");

    if (button) {
        button.textContent = theme === "dark" ? "☀" : "☾";
    }

    localStorage.setItem("itc-theme", theme);
}

button?.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
});

setTheme(localStorage.getItem("itc-theme") || "light");

async function load(name) {
    const stored = read("itc-" + name);

    if (Array.isArray(stored)) {
        return stored;
    }

    try {
        const response = await fetch(`data/${name}.json`);

        if (!response.ok) return [];

        const data = await response.json();

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

async function refreshDashboard() {
    const [users, reservations, books] = await Promise.all([
        load("users"),
        load("reservations"),
        load("books")
    ]);

    render({
        admin: {
            name: session.name
        },

        stats: {
            users: users.filter(user => String(user.role || "student").trim().toLowerCase() !== "admin").length,
            reservations: reservations.length,
            reviews: getReviews().length,
            books: books.length
        },

        users,
        reservations,
        books
    });
}

if (session?.role !== "admin") {
    location.replace("index.html");
} else {
    refreshDashboard();
}

window.addEventListener("storage", event => {
    if ([
        "itc-users",
        "itc-reservations",
        "itc-books",
        "library-reviews"
    ].includes(event.key)) {
        refreshDashboard();
    }
});
window.addEventListener("load", () => {
    if (location.hash) {
        setTimeout(() => {
            document.querySelector(location.hash)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 300);
    }
});
const logoutButton = document.getElementById("logout");

logoutButton?.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("itc-session");
    window.location.replace("index.html");
});
