import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const port = 5173;

const mimeTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
};

function resolveRequestPath(url) {
    const pathname = decodeURIComponent(url.split("?")[0]);
    const cleanPath = normalize(pathname === "/" ? "/index.html" : pathname).replace(/^(\.\.[/\\])+/, "");
    return join(root, cleanPath);
}

createServer(async (request, response) => {
    try {
        const filePath = resolveRequestPath(request.url ?? "/");
        const file = await readFile(filePath);
        response.writeHead(200, {
            "Content-Type": mimeTypes[extname(filePath)] ?? "text/plain; charset=utf-8"
        });
        response.end(file);
    } catch {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
    }
}).listen(port, "127.0.0.1", () => {
    console.log(`Servidor activo en http://127.0.0.1:${port}`);
});
