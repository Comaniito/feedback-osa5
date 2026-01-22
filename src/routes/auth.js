const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { users } = require('../models/users');


// =======================
// GET: Rekisteröitymissivu
// =======================
router.get('/register', (req, res) => {
  res.send(`
    <h1>Rekisteröidy</h1>
    <form method="POST" action="/auth/register">
      <input name="username" placeholder="Käyttäjänimi" required />
      <br />
      <input type="password" name="password" placeholder="Salasana" required />
      <br />
      <button type="submit">Rekisteröidy</button>
    </form>
  `);
});


// =======================
// POST: Rekisteröityminen
// =======================
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);
  users.push({ username, password_hash: hash });

  res.send('Käyttäjä luotu');
});


// =======================
// GET: Kirjautumissivu
// =======================
router.get('/login', (req, res) => {
  res.send(`
    <h1>Kirjaudu</h1>
    <form method="POST" action="/auth/login">
      <input name="username" placeholder="Käyttäjänimi" required />
      <br />
      <input type="password" name="password" placeholder="Salasana" required />
      <br />
      <button type="submit">Kirjaudu</button>
    </form>
  `);
});


// =======================
// POST: Kirjautuminen
// =======================
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).send('Käyttäjää ei löydy');

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).send('Väärä salasana');

  res.send('Kirjautuminen onnistui');
});

module.exports = router;