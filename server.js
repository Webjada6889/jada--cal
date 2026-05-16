const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/health", (req, res) => {
    res.json({ 
        status: "✅ Jada's Calculator is running smoothly!",
        message: "Built with love for Jada"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\n🚀 Jada's Calculator is live!`);
    console.log(`📍 http://localhost:${PORT}`);
});