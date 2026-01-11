// Servidor simples para executar o sistema de ovitrampas
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos da pasta raiz
app.use(express.static(path.join(__dirname)));

// Rotas para as páginas principais
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/region', (req, res) => {
    res.sendFile(path.join(__dirname, 'region.html'));
});

app.get('/visit', (req, res) => {
    res.sendFile(path.join(__dirname, 'visit.html'));
});

// Rota para API de autenticação (simulada)
app.post('/api/login', express.json(), (req, res) => {
    // Validação simples (em produção, use autenticação real com banco de dados)
    const { username, password } = req.body;
    
    // Simulação de autenticação
    if(username && password) {
        res.json({ 
            success: true, 
            user: { 
                id: 1, 
                username: username, 
                profile: 'agente' 
            },
            token: 'fake-jwt-token' 
        });
    } else {
        res.status(401).json({ success: false, message: 'Credenciais inválidas' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});