// Script de autenticação para o sistema de ovitrampas
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simulação de autenticação (em produção, isso seria feito no backend)
            authenticateUser(username, password);
        });
    }
});

function authenticateUser(username, password) {
    // Em uma implementação real, esta chamada seria para o backend
    // Por enquanto, vamos simular a autenticação
    
    // Armazenar credenciais simuladas para testes
    const validUsers = [
        { username: 'admin', password: 'admin123', profile: 'administrador' },
        { username: 'agente1', password: 'agente123', profile: 'agente' },
        { username: 'agente2', password: 'agente123', profile: 'agente' }
    ];
    
    const user = validUsers.find(u => u.username === username && u.password === password);
    
    if(user) {
        // Armazenar informações do usuário na sessão
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('username', user.username);
        sessionStorage.setItem('profile', user.profile);
        
        // Redirecionar para a página principal
        window.location.href = 'dashboard.html';
    } else {
        alert('Credenciais inválidas. Tente novamente.');
    }
}

// Função para verificar se o usuário está autenticado
function checkAuth() {
    return sessionStorage.getItem('isLoggedIn') === 'true';
}

// Função para fazer logout
function logout() {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('profile');
    window.location.href = 'index.html';
}