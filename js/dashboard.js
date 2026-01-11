// Script para o dashboard do sistema de ovitrampas
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o usuário está autenticado
    if(!checkAuth()) {
        window.location.href = 'index.html';
        return;
    }
    
    // Exibir informações do usuário
    const username = sessionStorage.getItem('username');
    const profile = sessionStorage.getItem('profile');
    document.getElementById('usernameDisplay').textContent = `${username} (${profile})`;
    
    // Adicionar evento ao botão de logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        logout();
    });
    
    // Carregar estatísticas
    loadStatistics();
});

function goToRegion(region) {
    // Armazenar a região selecionada na sessão
    sessionStorage.setItem('selectedRegion', region);
    // Redirecionar para a página da região
    window.location.href = 'region.html';
}

function loadStatistics() {
    // Simulação de dados de estatísticas
    // Em uma implementação real, esses dados viriam de uma API
    document.getElementById('activeTraps').textContent = '42';
    document.getElementById('completedVisits').textContent = '128';
    document.getElementById('monitoredRegions').textContent = '2';
    document.getElementById('activeAgents').textContent = '5';
}