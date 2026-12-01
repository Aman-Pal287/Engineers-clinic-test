const express = require('express');
const app = express();
app.use(express.json());

const users = [];

app.post('/api/auth/register', (req, res) => {
  const user = { id: users.length + 1, ...req.body };
  users.push(user);
  res.json({ message: 'User created', user });
});

app.post('/api/auth/login', (req, res) => {
  const user = users.find((u) => u.email === req.body.email);
  res.json({ token: 'dummy-static-token', user });
});

app.get('/api/auth/me', (req, res) => {
  res.json({ user: users[0] || { name: 'Guest' } });
});

app.listen(5000, () => console.log('Server running'));
