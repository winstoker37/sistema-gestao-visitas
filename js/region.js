// Script para a página de região do sistema de ovitrampas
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
    
    // Obter região selecionada
    const selectedRegion = sessionStorage.getItem('selectedRegion');
    if(selectedRegion) {
        const regionName = selectedRegion === 'ipanema' ? 'Ipanema' : 'Tarumã';
        document.getElementById('regionTitle').textContent = `Região ${regionName} - Sistema de Ovitrampas`;
        document.getElementById('currentRegionNav').textContent = regionName;
    }
    
    // Adicionar evento ao botão de logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        logout();
    });
    
    // Carregar casas da região
    loadHousesForRegion(selectedRegion);
    
    // Adicionar eventos aos botões de ação
    document.getElementById('visitBtn').addEventListener('click', function() {
        alert('Funcionalidade de registro de visita será implementada');
    });
    
    document.getElementById('photosBtn').addEventListener('click', function() {
        alert('Funcionalidade de visualização de fotos será implementada');
    });
    
    document.getElementById('formBtn').addEventListener('click', function() {
        alert('Funcionalidade de formulário de visita será implementada');
    });
});

function loadHousesForRegion(region) {
    // Simulação de dados de casas
    // Em uma implementação real, esses dados viriam de uma API
    const houses = getHousesByRegion(region);
    
    const houseListElement = document.getElementById('houseList');
    houseListElement.innerHTML = '';
    
    houses.forEach(house => {
        const houseItem = document.createElement('div');
        houseItem.className = 'house-item';
        houseItem.dataset.id = house.id;
        houseItem.innerHTML = `
            <h4>${house.code}</h4>
            <p>${house.address}</p>
            <p>Status: ${house.status}</p>
        `;
        
        houseItem.addEventListener('click', function() {
            showHouseDetails(house);
            // Remover classe ativa dos outros itens
            document.querySelectorAll('.house-item').forEach(item => {
                item.classList.remove('active');
            });
            // Adicionar classe ativa ao item clicado
            this.classList.add('active');
        });
        
        houseListElement.appendChild(houseItem);
    });
    
    // Se houver casas, mostrar a primeira por padrão
    if(houses.length > 0) {
        showHouseDetails(houses[0]);
        if(document.querySelector('.house-item')) {
            document.querySelector('.house-item').classList.add('active');
        }
    }
}

function showHouseDetails(house) {
    document.getElementById('houseId').textContent = house.id;
    document.getElementById('houseAddress').textContent = house.address;
    document.getElementById('houseStatus').textContent = house.status;
    document.getElementById('houseCoords').textContent = `${house.latitude}, ${house.longitude}`;
    
    document.getElementById('houseDetails').style.display = 'block';
}

function getHousesByRegion(region) {
    // Dados simulados de casas por região
    if(region === 'ipanema') {
        return [
            {id: 1, code: 'IP-001', address: 'Rua das Flores, 123 - Ipanema', status: 'Ativa', latitude: -22.986539, longitude: -43.198256},
            {id: 2, code: 'IP-002', address: 'Av. Atlântica, 456 - Ipanema', status: 'Ativa', latitude: -22.983542, longitude: -43.193199},
            {id: 3, code: 'IP-003', address: 'Rua Farme de Amoedo, 789 - Ipanema', status: 'Manutenção', latitude: -22.987642, longitude: -43.192126},
            {id: 4, code: 'IP-004', address: 'Rua Visconde de Pirajá, 101 - Ipanema', status: 'Removida', latitude: -22.985094, longitude: -43.190321},
            {id: 5, code: 'IP-005', address: 'Rua Jardim Botânico, 202 - Ipanema', status: 'Ativa', latitude: -22.982105, longitude: -43.196838}
        ];
    } else if(region === 'taruma') {
        return [
            {id: 6, code: 'TM-001', address: 'Rua Principal, 303 - Tarumã', status: 'Ativa', latitude: -22.884625, longitude: -43.258829},
            {id: 7, code: 'TM-002', address: 'Av. Beira Mar, 404 - Tarumã', status: 'Ativa', latitude: -22.883462, longitude: -43.256744},
            {id: 8, code: 'TM-003', address: 'Rua das Palmeiras, 505 - Tarumã', status: 'Problema', latitude: -22.886725, longitude: -43.254587},
            {id: 9, code: 'TM-004', address: 'Rua dos Coqueiros, 606 - Tarumã', status: 'Ativa', latitude: -22.882105, longitude: -43.259856},
            {id: 10, code: 'TM-005', address: 'Travessa das Orquídeas, 707 - Tarumã', status: 'Ativa', latitude: -22.885125, longitude: -43.261234}
        ];
    }
    return [];
}