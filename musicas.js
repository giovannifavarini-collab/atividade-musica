const express = require('express');
const app = express();
const musicasRoutes = require('./src/routes/musicaRoutes');

app.use(express.json());

app.use('/musicas', musicasRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});