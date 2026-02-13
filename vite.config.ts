import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

// Plugin to handle saving codes to JSON file during development
function codesApiPlugin(): Plugin {
  return {
    name: "codes-api",
    configureServer(server) {
      server.middlewares.use("/api/codes", (req, res) => {
        const codesPath = path.resolve(__dirname, "./src/data/codes.json");

        if (req.method === "GET") {
          const codes = JSON.parse(fs.readFileSync(codesPath, "utf-8"));
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(codes));
        } else if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk) => (body += chunk));
          req.on("end", () => {
            try {
              const newCode = JSON.parse(body);
              const codes = JSON.parse(fs.readFileSync(codesPath, "utf-8"));
              
              // Check for duplicate code
              const exists = codes.some(
                (c: { code: string }) => c.code.toUpperCase() === newCode.code.toUpperCase()
              );
              
              if (exists) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "Code already exists" }));
                return;
              }
              
              codes.push(newCode);
              fs.writeFileSync(codesPath, JSON.stringify(codes, null, 2));
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ success: true, code: newCode }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: "Failed to save" }));
            }
          });
        } else if (req.method === "DELETE") {
          let body = "";
          req.on("data", (chunk) => (body += chunk));
          req.on("end", () => {
            try {
              const { code } = JSON.parse(body);
              const codes = JSON.parse(fs.readFileSync(codesPath, "utf-8"));
              const filtered = codes.filter(
                (c: { code: string }) => c.code.toUpperCase() !== code.toUpperCase()
              );
              fs.writeFileSync(codesPath, JSON.stringify(filtered, null, 2));
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ success: true }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: "Failed to delete" }));
            }
          });
        }
      });
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), codesApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
