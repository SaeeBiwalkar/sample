const express = require('express');
const db = require('./db');
const app = express();
const path = require('path');

app.use(express.static('public'));

app.get('/my_stocks', (req, res) => {
    db.query('SELECT * FROM my_stocks', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
