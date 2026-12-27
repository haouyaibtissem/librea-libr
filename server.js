const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const USERS = path.join(ROOT, "data", "users.json");
const TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
    ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp"
};

http.createServer((req, res) => {
    const send = (code, body, type = "application/json") => {
        res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
        res.end(body);
    };

    if (req.method === "POST" && req.url === "/api/register") {
        let body = "";
        req.on("data", chunk => {
            body += chunk;
            if (body.length > 10000) req.destroy();
        });
        req.on("end", () => {
            try {
                const { id, name, email, password } = JSON.parse(body);
                if (!id || !name || !email || !password) return send(400, '{"error":"missing fields"}');
                const users = JSON.parse(fs.readFileSync(USERS, "utf8"));
                if (users.some(u => u.email === email)) return send(409, '{"error":"exists"}');
                users.push({ id, name, email, password, role: "student" });
                fs.writeFileSync(USERS, JSON.stringify(users, null, 2));
                send(200, '{"ok":true}');
            } catch {
                send(400, '{"error":"bad request"}');
            }
        });
        return;
    }

    let file;
    try {
        file = decodeURIComponent(req.url.split("?")[0]);
    } catch {
        return send(400, "Bad request", "text/plain");
    }
    if (file === "/") file = "/index.html";
    const full = path.join(ROOT, file);
    if (!full.startsWith(ROOT + path.sep) || file.includes("/.")) return send(403, "Forbidden", "text/plain");

    fs.readFile(full, (err, data) => {
        if (err) return send(404, "Not found", "text/plain");
        send(200, data, TYPES[path.extname(full).toLowerCase()] || "application/octet-stream");
    });
}).listen(8000, "0.0.0.0", () => console.log("http://localhost:8000"));