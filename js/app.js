// Controle de autenticação
function fazerLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Login fake para teste
    if (username === 'admin' && password === '123') {
        // Salvar no sessionStorage
        sessionStorage.setItem('user_logged', 'true');
        sessionStorage.setItem('username', username);
        
        // Redirecionar para dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('❌ Usuário ou senha inválidos!\n\nUse: admin / 123');
    }
}

// Verificar autenticação
function checkAuth() {
    const isLogged = sessionStorage.getItem('user_logged');
    
    if (!isLogged && window.location.pathname.includes('dashboard.html')) {
        window.location.href = 'login.html';
    }
}

// Logout
function logout() {
    sessionStorage.clear();
    window.location.href = 'login.html';
}

// Controle de abas do dashboard
function openTab(tabName) {
    // Remover active de todas as tabs
    const tabs = document.querySelectorAll('.sidebar-nav li');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Adicionar active na tab clicada
    document.getElementById(`tab-${tabName}`).classList.add('active');
    
    // Atualizar título
    const titles = {
        'dashboard': 'Dashboard Principal',
        'arquitetura': 'Arquitetura do Sistema',
        'roadmap': 'Roadmap do Projeto',
        'indicadores': 'Indicadores de Desempenho',
        'simulacao': 'Simulação de Dados'
    };
    document.getElementById('page-title').textContent = titles[tabName];
    
    // Carregar conteúdo
    const contentArea = document.getElementById('content-area');
    
    switch(tabName) {
        case 'dashboard':
            contentArea.innerHTML = `
                <div class="grid-2">
                    <div class="card">
                        <h3>📊 Giro de Estoque</h3>
                        <div class="indicator">8.5x</div>
                        <p>Últimos 12 meses</p>
                    </div>
                    <div class="card">
                        <h3>🎯 Nível de Serviço</h3>
                        <div class="indicator">95.8%</div>
                        <p>Meta: 98%</p>
                    </div>
                    <div class="card">
                        <h3>📦 Cobertura</h3>
                        <div class="indicator">32 dias</div>
                        <p>Estoque atual</p>
                    </div>
                    <div class="card">
                        <h3>💰 Economia</h3>
                        <div class="indicator">R$ 45.2K</div>
                        <p>Com otimização</p>
                    </div>
                </div>
                <div class="card">
                    <h3>🏥 Status do Sistema</h3>
                    <p>✅ Sistema operacional</p>
                    <p>🔒 Modo: Demonstração (sem dados reais)</p>
                    <p>🌐 Proxy: Em teste</p>
                </div>
            `;
            break;
            
        case 'arquitetura':
            contentArea.innerHTML = `
                <div class="card">
                    <h3>🏗️ Arquitetura Técnica</h3>
                    <pre style="background: #f0f0f0; padding: 20px; border-radius: 8px; overflow-x: auto;">
┌─────────────────────────────────────────┐
│         CAMADA DE APRESENTAÇÃO          │
│  HTML5 + CSS3 + JavaScript (Vanilla)    │
└────────────────┬────────────────────────┘
                 │
┌────────────────┴────────────────────────┐
│         CAMADA DE AUTENTICAÇÃO           │
│      Login Simulado (SessionStorage)     │
└────────────────┬────────────────────────┘
                 │
┌────────────────┴────────────────────────┐
│         PRÓXIMAS FASES                   │
│  • FastAPI (Backend)                     │
│  • SQLite/PostgreSQL (Database)         │
│  • Docker (Containerização)              │
│  • GitHub Pages / Railway (Deploy)      │
└─────────────────────────────────────────┘
                    </pre>
                </div>
                <div class="card">
                    <h3>🔒 LGPD e Segurança</h3>
                    <p>✅ Sem dados reais armazenados</p>
                    <p>✅ Ambiente isolado para teste</p>
                    <p>✅ Conformidade com proxy hospitalar</p>
                </div>
            `;
            break;
            
        case 'roadmap':
            contentArea.innerHTML = `
                <div class="card">
                    <h3>🗺️ Roadmap de Desenvolvimento</h3>
                    <div style="margin-top: 20px;">
                        <div style="background: #e0e0e0; padding: 15px; margin: 10px 0; border-radius: 8px;">
                            <strong>✅ FASE 1 (Atual):</strong> MVP Site Institucional<br>
                            <small>HTML/CSS/JS com login fake</small>
                        </div>
                        <div style="background: #f0f0f0; padding: 15px; margin: 10px 0; border-radius: 8px;">
                            <strong>📅 FASE 2:</strong> Backend com FastAPI<br>
                            <small>API REST + Banco de dados SQLite</small>
                        </div>
                        <div style="background: #f0f0f0; padding: 15px; margin: 10px 0; border-radius: 8px;">
                            <strong>📅 FASE 3:</strong> Teste com Proxy Hospitalar<br>
                            <small>Deploy e validação de acesso</small>
                        </div>
                        <div style="background: #f0f0f0; padding: 15px; margin: 10px 0; border-radius: 8px;">
                            <strong>📅 FASE 4:</strong> Dados Reais (LGPD)<br>
                            <small>Integração controlada e autorizada</small>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'indicadores':
            contentArea.innerHTML = `
                <div class="card">
                    <h3>📈 Indicadores Hospitalares</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr style="background: #667eea; color: white;">
                            <th style="padding: 10px; text-align: left;">Indicador</th>
                            <th style="padding: 10px; text-align: left;">Valor</th>
                            <th style="padding: 10px; text-align: left;">Meta</th>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">Giro de Estoque</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">8.5x</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">≥ 10x</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">Cobertura (dias)</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">32</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">≤ 30</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">Nível de Serviço</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">95.8%</td>
                            <td style="padding: 10px; border-bottom: 1px solid #ddd;">≥ 98%</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px;">Curva A (itens críticos)</td>
                            <td style="padding: 10px;">15%</td>
                            <td style="padding: 10px;">Monitorar</td>
                        </tr>
                    </table>
                </div>
            `;
            break;
            
        case 'simulacao':
            contentArea.innerHTML = `
                <div class="card">
                    <h3>🧪 Simulação de Dados</h3>
                    <p>Ambiente seguro para testes sem dados reais</p>
                    <button onclick="simularDados()" class="btn-login" style="margin-top: 20px;">Simular Dados</button>
                    <div id="simulacao-resultado" style="margin-top: 20px;"></div>
                </div>
            `;
            break;
    }
}

// Função para simular dados
function simularDados() {
    const resultado = document.getElementById('simulacao-resultado');
    const produtos = ['EPI', 'Medicamento A', 'Material B', 'Equipamento C'];
    const movimentos = [];
    
    for(let i = 0; i < 5; i++) {
        movimentos.push({
            produto: produtos[Math.floor(Math.random() * produtos.length)],
            quantidade: Math.floor(Math.random() * 100),
            tipo: Math.random() > 0.5 ? 'Entrada' : 'Saída'
        });
    }
    
    resultado.innerHTML = `
        <div style="background: #e8f5e9; padding: 15px; border-radius: 8px;">
            <strong>📊 Simulação de Movimentações:</strong><br><br>
            ${movimentos.map(m => `• ${m.produto}: ${m.quantidade} unidades (${m.tipo})`).join('<br>')}
            <br><br>
            <small>⚠️ Isso é apenas uma simulação. Nenhum dado real foi usado.</small>
        </div>
    `;
}

// Inicialização
if (window.location.pathname.includes('dashboard.html')) {
    checkAuth();
    // Abrir dashboard por padrão
    setTimeout(() => openTab('dashboard'), 100);
}