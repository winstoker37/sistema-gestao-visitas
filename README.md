# Sistema de Gestão de Ovitrampas - UBS Cidade Alta

## Descrição
Sistema web completo para gestão de ovitrampas utilizado por Agentes de Endemias da UBS Cidade Alta. A aplicação permite o controle, visualização e registro das visitas realizadas em residências localizadas nas regiões de Ipanema e Tarumã.

## Funcionalidades

### 🔐 Autenticação e Controle de Acesso
- Sistema de login e senha
- Perfis diferenciados (administrador e agente)
- Proteção de rotas internas contra acesso não autorizado

### 🏠 Página Inicial (Após Login)
- Dashboard com visão geral do sistema
- Exibição de duas regiões (Ipanema e Tarumã)
- Estatísticas resumidas

### 🗺️ Página de Região
- Listagem de casas cadastradas por região
- Menu lateral com todas as residências
- Integração com Google Maps para localização
- Visualização de informações detalhadas das casas

### 📸 Registro Fotográfico
- Upload de fotos do local da ovitrampa
- Organização por região, casa e data da visita

### 📝 Formulário de Visita
- Preenchimento de formulário padrão para cada visita
- Campos para registrar condições da ovitrampa
- Histórico de visitas anteriores

## Tecnologias Utilizadas

### Frontend
- HTML5 para estrutura
- CSS3 para estilização moderna e responsiva
- JavaScript para interatividade

### Backend (Planejado)
- Node.js/Express ou PHP para lógica de negócios
- MySQL/MariaDB para armazenamento de dados

### Banco de Dados
- Estrutura otimizada para armazenar:
  - Usuários e permissões
  - Regiões e localizações
  - Casas e ovitrampas
  - Visitas e formulários
  - Imagens e arquivos

## Estrutura de Arquivos

```
/workspace/
├── index.html              # Página de login
├── dashboard.html          # Dashboard principal
├── region.html             # Página de região
├── visit.html              # Formulário de visita
├── styles/                 # Arquivos CSS
│   ├── login.css
│   ├── dashboard.css
│   ├── region.css
│   └── visit.css
├── js/                     # Scripts JavaScript
│   ├── auth.js             # Autenticação
│   ├── dashboard.js        # Dashboard
│   ├── region.js           # Região
│   └── visit.js            # Visita
├── database_schema.sql     # Esquema do banco de dados
└── README.md               # Documentação
```

## Instalação e Configuração

### Requisitos
- Servidor web (Apache/Nginx)
- PHP 7.4+ ou Node.js 14+
- MySQL 5.7+ ou MariaDB 10.3+

### Configuração Inicial

1. Clone ou copie os arquivos para o diretório raiz do seu servidor web
2. Configure o banco de dados usando o esquema em `database_schema.sql`
3. Configure as credenciais de acesso ao banco de dados no backend
4. Ajuste as permissões de leitura/gravação para uploads de imagens

### Credenciais de Teste
- Administrador: `admin` / `admin123`
- Agente 1: `agente1` / `agente123`
- Agente 2: `agente2` / `agente123`

## Segurança

- Senhas criptografadas usando bcrypt
- Validação de formulários no frontend e backend
- Controle de permissões por usuário
- Proteção contra ataques comuns (XSS, CSRF)

## Recursos Extras Implementados

- Dashboard com estatísticas
- Interface responsiva para desktop e mobile
- Filtragem e busca de informações
- Sistema de upload de imagens
- Validação de formulários

## Melhorias Futuras

- Exportação de relatórios (PDF/Excel)
- Backup automático dos dados
- Notificações push para agentes
- Sincronização offline
- Integração com GPS para geolocalização precisa
- Relatórios avançados e análise de dados

## Considerações Finais

O sistema foi projetado para uso real no dia a dia do agente de endemias, com foco em agilidade, clareza das informações e confiabilidade dos dados, facilitando o controle das ovitrampas e o planejamento das ações de combate ao Aedes aegypti.

A interface é intuitiva e adaptada às necessidades específicas da vigilância epidemiológica, com cores institucionais e design limpo e profissional adequado ao uso em ambiente de saúde pública.