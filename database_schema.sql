-- Schema do Banco de Dados para o Sistema de Gestão de Ovitrampas

-- Tabela de Usuários
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    perfil ENUM('administrador', 'agente') DEFAULT 'agente',
    nome_completo VARCHAR(100),
    email VARCHAR(100),
    telefone VARCHAR(20),
    ativo BOOLEAN DEFAULT TRUE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultima_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de Regiões
CREATE TABLE regioes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    ativa BOOLEAN DEFAULT TRUE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Casas/Ovitrampas
CREATE TABLE casas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    endereco TEXT NOT NULL,
    regiao_id INT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    status ENUM('ativa', 'removida', 'manutencao', 'problema') DEFAULT 'ativa',
    data_instalacao DATE,
    ultima_visita DATE,
    observacoes TEXT,
    FOREIGN KEY (regiao_id) REFERENCES regioes(id),
    INDEX idx_codigo (codigo),
    INDEX idx_regiao (regiao_id),
    INDEX idx_status (status)
);

-- Tabela de Visitas
CREATE TABLE visitas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    casa_id INT NOT NULL,
    usuario_id INT NOT NULL,
    data_visita DATE NOT NULL,
    tipo_visita ENUM('rotineira', 'manutencao', 'inspecao', 'instalacao') DEFAULT 'rotineira',
    estado_geral ENUM('boa', 'regular', 'ruim', 'danificada'),
    nivel_agua ENUM('adequado', 'alto', 'baixo', 'seca'),
    larvas_encontradas BOOLEAN DEFAULT FALSE,
    quantidade_larvas INT DEFAULT 0,
    observacoes TEXT,
    data_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (casa_id) REFERENCES casas(id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    INDEX idx_casa_data (casa_id, data_visita),
    INDEX idx_usuario_data (usuario_id, data_visita)
);

-- Tabela de Fotos
CREATE TABLE fotos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    visita_id INT NOT NULL,
    caminho_arquivo VARCHAR(500) NOT NULL,
    descricao TEXT,
    data_upload TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (visita_id) REFERENCES visitas(id),
    INDEX idx_visita (visita_id)
);

-- Inserção de dados iniciais

-- Regiões
INSERT INTO regioes (nome, descricao) VALUES 
('Ipanema', 'Região de Ipanema - Zona Sul'),
('Tarumã', 'Região de Tarumã - Zona Oeste');

-- Usuários (senhas criptografadas - exemplo usando bcrypt)
-- admin123 -> $2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
-- agente123 -> $2y$10$mXGKiYHJl2tVWq9zHk7p.e3F4QgMwL4o0sY8q0vQ8z3Q9zHk7p.
INSERT INTO usuarios (username, password_hash, perfil, nome_completo) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'administrador', 'Administrador do Sistema'),
('agente1', '$2y$10$mXGKiYHJl2tVWq9zHk7p.e3F4QgMwL4o0sY8q0vQ8z3Q9zHk7p.', 'agente', 'Agente de Endemias 1'),
('agente2', '$2y$10$mXGKiYHJl2tVWq9zHk7p.e3F4QgMwL4o0sY8q0vQ8z3Q9zHk7p.', 'agente', 'Agente de Endemias 2');

-- Exemplo de casas
INSERT INTO casas (codigo, endereco, regiao_id, latitude, longitude, status, data_instalacao) VALUES 
('IP-001', 'Rua das Flores, 123 - Ipanema', 1, -22.986539, -43.198256, 'ativa', '2023-01-15'),
('IP-002', 'Av. Atlântica, 456 - Ipanema', 1, -22.983542, -43.193199, 'ativa', '2023-01-16'),
('TM-001', 'Rua Principal, 303 - Tarumã', 2, -22.884625, -43.258829, 'ativa', '2023-01-17'),
('TM-002', 'Av. Beira Mar, 404 - Tarumã', 2, -22.883462, -43.256744, 'ativa', '2023-01-18');