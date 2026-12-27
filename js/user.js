let openMenuId = null;
const hasActiveReservation = id =>
    reservations.some(r => r.userId === id && !["cancelled", "returned"].includes(r.status));

function initials(name) {
    return name.split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
}
function userRow(u) {
    const menu = u.role === "admin" ? "<span></span>" : `
        <div class="user-actions">
            <button class="user-dots" data-menu="${esc(u.id)}" aria-label="Actions for ${esc(u.name)}">⋮</button>
            <div class="user-menu" ${openMenuId === u.id ? "" : "hidden"}>
                <button data-block="${esc(u.id)}">${u.blocked ? "Unblock" : "Block"}</button>
                <button data-remove-user="${esc(u.id)}">Delete</button>
            </div>
        </div>`;

    return `<li class="user-row" data-search="${esc((u.name + " " + u.email).toLowerCase())}">
        <span class="user-avatar" aria-hidden="true">${esc(initials(u.name))}</span>
        <div class="user-info">
            <strong>${esc(u.name)}</strong>
            <span>${esc(u.email)}</span>
        </div>
        <span class="user-role">${esc(u.role)}</span>
        <span class="user-status ${u.blocked ? "blocked" : ""}">${u.blocked ? "Blocked" : "Active"}</span>
        ${menu}
    </li>`;
}

function usersPage() {
    return `<section class="users-card">
        <div class="users-head">
            <h1>Users</h1>
            <span>${users.length} account(s)</span>
        </div>
        <input id="userSearch" class="users-search" placeholder="Search by name or email..." aria-label="Search users">
        <ul class="users-list">${users.map(userRow).join("")}</ul>
        <p id="noUsers" class="users-empty" hidden>No user found.</p>
    </section>`;
}

document.addEventListener("input", e => {
    if (e.target.id !== "userSearch") return;

    const q = e.target.value.trim().toLowerCase();
    let found = 0;

    document.querySelectorAll(".user-row").forEach(row => {
        row.hidden = !row.dataset.search.includes(q);
        if (!row.hidden) found++;
    });

    document.getElementById("noUsers").hidden = found > 0;
});

document.addEventListener("click", e => {
    if (!e.target.closest(".users-card") || session?.role !== "admin") return;

    const dots = e.target.closest("[data-menu]");
    const block = e.target.closest("[data-block]");
    const remove = e.target.closest("[data-remove-user]");

    if (dots) {
        openMenuId = openMenuId === dots.dataset.menu ? null : dots.dataset.menu;
        document.querySelectorAll(".user-menu").forEach(m => {
            m.hidden = m.previousElementSibling.dataset.menu !== openMenuId;
        });
        return;
    }

    if (block) {
        const u = users.find(x => x.id === block.dataset.block);
        if (u && confirm(`${u.blocked ? "Unblock" : "Block"} ${u.name}?`)) {
            u.blocked = !u.blocked;
            openMenuId = null;
            persist();
            render();
        }
    }

    if (remove) {
        const id = remove.dataset.removeUser;
        if (hasActiveReservation(id)) {
            toast("This user has an active reservation and cannot be deleted.");
        } else if (confirm("Delete this user?")) {
            users = users.filter(u => u.id !== id);
            openMenuId = null;
            persist();
            render();
        }
    }
});
