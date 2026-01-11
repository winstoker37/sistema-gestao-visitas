// Script para a página de registro de visita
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
    
    // Definir data atual como padrão
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('visitDate').value = today;
    
    // Definir agente logado como padrão
    document.getElementById('agent').value = username;
    
    // Adicionar evento ao botão de logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        logout();
    });
    
    // Adicionar evento para mostrar/esconder campo de contagem de larvas
    document.getElementById('larvaeFound').addEventListener('change', function() {
        const larvaeCountGroup = document.getElementById('larvaeCountGroup');
        if(this.value === 'sim') {
            larvaeCountGroup.style.display = 'block';
        } else {
            larvaeCountGroup.style.display = 'none';
            document.getElementById('larvaeCount').value = '';
        }
    });
    
    // Adicionar evento para pré-visualização de fotos
    document.getElementById('photos').addEventListener('change', function(e) {
        previewImages(e.target.files);
    });
    
    // Adicionar evento ao formulário
    document.getElementById('visitForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveVisit();
    });
    
    // Carregar informações da casa (simulação)
    loadHouseInfo();
});

function previewImages(files) {
    const previewContainer = document.getElementById('previewContainer');
    previewContainer.innerHTML = '';
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'preview-image';
            previewContainer.appendChild(img);
        };
        
        reader.readAsDataURL(file);
    });
}

function saveVisit() {
    // Obter dados do formulário
    const formData = new FormData(document.getElementById('visitForm'));
    
    // Converter FormData para objeto
    const visitData = {};
    for (let [key, value] of formData.entries()) {
        visitData[key] = value;
    }
    
    // Adicionar timestamp
    visitData.timestamp = new Date().toISOString();
    
    // Simular salvamento (em uma implementação real, enviar para API)
    console.log('Dados da visita:', visitData);
    
    // Mostrar mensagem de sucesso
    alert('Visita registrada com sucesso!');
    
    // Redirecionar para página da região
    window.location.href = 'region.html';
}

function loadHouseInfo() {
    // Simulação de carregamento de informações da casa
    // Em uma implementação real, isso viria dos parâmetros da URL ou do sessionStorage
    const houseCode = 'EX-001'; // Simulação
    const houseAddress = 'Rua Exemplo, 123 - Exemplo'; // Simulação
    
    document.getElementById('houseInfo').textContent = `${houseCode} - ${houseAddress}`;
}