</> JavaScript

const express = require('express');
const { exec } = require('child_process');
const app = express();

app.use(express.static(__dirname));

app.get('/api/clients', (req, res) => {
    exec("arp -a", (err, stdout) => {
        if (err) return res.json([]);

        const lines = stdout.split('\n');
        const clients = [];

        lines.forEach(line => {
            const match = line.match(/\((.*?)\) at ([0-9a-f:]+)/i);
            if (match) {
                clients.push({
                    ip: match[1],
                    mac: match[2]
                });
            }
        });

        res.json(clients);
    });
});

app.listen(3000, '0.0.0.0', () => console.log("Server running on port 3000"));