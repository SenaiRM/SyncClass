<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SyncClass - Protótipo 4: Decisão, Feedback e Busca | SENAI</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        senai: {
                            blue: '#004595',
                            darkblue: '#00316b',
                            lightblue: '#e6f0fa',
                            orange: '#E35205',
                            orangehover: '#c84400',
                            bg: '#F4F6F8',
                            text: '#333333',
                            subtext: '#666666'
                        }
                    },
                    fontFamily: { sans: ['Inter', 'sans-serif'] },
                    /* Escala tipográfica ampliada para projetor/monitor (valores em rem; a raiz escala com a tela) */
                    fontSize: {
                        xs:   ['0.92rem', { lineHeight: '1.45' }],
                        sm:   ['1.02rem', { lineHeight: '1.5' }],
                        base: ['1.12rem', { lineHeight: '1.55' }],
                        lg:   ['1.28rem', { lineHeight: '1.45' }],
                        xl:   ['1.55rem', { lineHeight: '1.3' }],
                        '2xl':['1.9rem',  { lineHeight: '1.25' }]
                    }
                }
            }
        }
    </script>
    <style>
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }
        .shake { animation: shake 0.4s; }
        /* ===== AMPLIAÇÃO DE LAYOUT E TIPOGRAFIA (projetor / monitor) =====
           A raiz (rem) acompanha a largura da tela: ~21px em Full HD, 17px no mínimo.
           Todo o sistema é dimensionado em rem, então telas, textos, ícones e espaçamentos crescem juntos. */
        html { font-size: clamp(17px, 1.08vw, 28px); -webkit-text-size-adjust: 100%; }
        body { font-size: 1.02rem; line-height: 1.5; overflow-wrap: break-word; }
        /* Tamanhos em px do protótipo original → escala em rem (sem alterar o HTML dos componentes) */
        .text-\[9px\], .text-\[10px\], html .\!text-\[10px\] { font-size: .86rem !important; line-height: 1.35 !important; }
        .text-\[11px\] { font-size: .94rem !important; line-height: 1.45 !important; }
        .min-w-\[760px\] { min-width: 0 !important; }
        .min-w-\[640px\] { min-width: 0 !important; }
        /* Nenhum texto é cortado: sem reticências e com quebra de linha segura */
        .truncate { overflow: visible !important; text-overflow: clip !important; white-space: normal !important; }
        .field { width:100%; padding:0.7rem 0.9rem; background:#f9fafb; border:1px solid #d1d5db; border-radius:0.6rem; font-size:1rem; line-height:1.4; transition:all .15s; }
        select.field { padding-right:2rem; text-overflow:clip; white-space:normal; }
        .field:focus { outline:none; box-shadow:0 0 0 2px #004595; background:#fff; }
        .field.err { border-color:#dc2626; background:#fef2f2; }
        .field.ok { border-color:#10b981; }
        .field:disabled { background:#f3f4f6; color:#6b7280; cursor:not-allowed; }
        .lbl { display:block; font-size:0.84rem; font-weight:700; color:#004595; text-transform:uppercase; letter-spacing:.04em; margin-bottom:.3rem; }
        .chip { padding:.4rem .85rem; border-radius:9999px; border:1px solid #d1d5db; font-size:.86rem; font-weight:600; color:#555; background:#fff; transition:all .15s; cursor:pointer; }
        .chip:hover { border-color:#004595; color:#004595; }
        .chip:disabled { opacity:.6; cursor:not-allowed; }
        .nav-item { display:flex; align-items:center; gap:.65rem; padding:.7rem .85rem; border-radius:.6rem; font-size:.98rem; font-weight:600; color:#cfe0f5; transition:all .15s; width:100%; text-align:left; border-left:3px solid transparent; }
        .nav-item:hover { background:rgba(255,255,255,.08); color:#fff; }
        .nav-item.active { background:rgba(255,255,255,.14); color:#fff; border-left-color:#E35205; }
        .modal-backdrop { background:rgba(15,23,42,.55); backdrop-filter: blur(2px); }
        .tbl th { font-size:.8rem; text-transform:uppercase; letter-spacing:.05em; color:#004595; font-weight:800; text-align:left; padding:.75rem .85rem; background:#f1f5f9; }
        .tbl td { padding:.75rem .85rem; font-size:.96rem; border-top:1px solid #eef0f3; vertical-align:middle; }
        .tbl tr:hover td { background:#fafbfd; }
        /* ===== CHECKLIST DO PLANO DE ENSINO ===== */
        .ck-group { border:1px solid #dbe3ee; border-radius:.9rem; background:#fff; padding:1rem 1.1rem; display:flex; flex-direction:column; gap:.75rem; }
        .ck-title { font-size:.9rem; font-weight:800; color:#004595; text-transform:uppercase; letter-spacing:.04em; }
        .ck-count { font-size:.86rem; font-weight:700; color:#6b7280; background:#f3f4f6; border-radius:9999px; padding:.2rem .7rem; }
        .ck-count.done { color:#047857; background:#d1fae5; }
        .ck-row { display:flex; align-items:flex-start; gap:.7rem; padding:.65rem .8rem; border:1px solid #e5e7eb; border-radius:.7rem; background:#fafbfc; cursor:pointer; transition:all .12s; font-size:1rem; line-height:1.4; }
        .ck-row:hover { border-color:#004595; background:#f3f8fd; }
        .ck-row.on { border-color:#004595; background:#e6f0fa; }
        .ck-row.off { cursor:not-allowed; opacity:.75; }
        .ck-row input.ck { width:1.3rem; height:1.3rem; margin-top:.1rem; flex-shrink:0; accent-color:#004595; cursor:pointer; }
        .ck-text { flex:1; min-width:0; }
        .ck-code { font-size:.78rem; font-weight:700; color:#6b7280; background:#fff; border:1px solid #e5e7eb; border-radius:.4rem; padding:.05rem .4rem; white-space:nowrap; align-self:flex-start; }
        .ck-group.bad { border-color:#fca5a5; background:#fffafa; }
        .doc-list { list-style:disc; padding-left:1.3rem; display:flex; flex-direction:column; gap:.3rem; }
    </style>
</head>
<body class="bg-senai-bg text-senai-text font-sans antialiased min-h-screen flex flex-col">

    <div id="toast-container" class="fixed bottom-5 right-5 z-[70] flex flex-col-reverse gap-2 max-w-md pointer-events-none"></div>
    <div id="modal-root"></div>

    <!-- BARRA SUPERIOR DO PROTÓTIPO -->
    <nav class="bg-slate-900 text-white px-4 py-2.5 shadow-md flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-800">
        <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-senai-orange animate-pulse"></span>
            <span class="font-bold tracking-wide">SyncClass SENAI</span>
            <span class="text-slate-400">| Protótipo 4: Decisão, Feedback e Busca</span>
        </div>
        <div class="flex items-center gap-2">
            <span class="hidden sm:inline text-slate-400">Evolução: Fluxo de envio e análise → Aprovação, rejeição e devolução</span>
            <button onclick="openRFMap()" class="px-3 py-1 rounded bg-senai-orange hover:bg-senai-orangehover font-bold transition flex items-center gap-1.5">
                <i data-lucide="map" class="w-3.5 h-3.5"></i> Mapa de Requisitos
            </button>
        </div>
    </nav>

    <main id="stage" class="flex-grow flex flex-col">

        <!-- ============ TELA DE LOGIN ============ -->
        <section id="login-screen" class="flex-grow flex items-center justify-center p-4">
            <div class="w-full max-w-xl animate-fade-in py-6">
                <div id="login-card" class="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                    <div class="bg-senai-blue p-6 text-white text-center relative">
                        <div class="inline-flex items-center gap-1.5 bg-white text-senai-blue px-3 py-1 rounded font-black text-xl shadow mb-2">
                            <span>SENAI</span>
                            <span class="w-2 h-2 rounded-full bg-senai-orange"></span>
                        </div>
                        <h1 class="text-lg font-bold tracking-tight">SyncClass SENAI</h1>
                        <p class="text-xs text-blue-100 mt-1 font-light">Gestão e Validação de Planos de Ensino</p>
                    </div>

                    <div class="p-6 space-y-5">
                        <form onsubmit="handleLogin(event)" class="space-y-4" novalidate>
                            <div>
                                <label class="lbl">Perfil de Acesso</label>
                                <div class="relative">
                                    <i data-lucide="user-check" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                    <select id="input-role" onchange="updateAccountPreset(this.value)" class="field pl-10 font-semibold">
                                        <option value="admin">Administrador do Sistema</option>
                                        <option value="coordinator">Coordenação Pedagógica</option>
                                        <option value="teacher">Docente (Professor)</option>
                                        <option value="student">Aluno</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label class="lbl">E-mail Corporativo / Matrícula</label>
                                <div class="relative">
                                    <i data-lucide="mail" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                    <input type="email" id="input-email" value="diogo.moreira@senai.br" class="field pl-10" placeholder="usuario@senai.br" autocomplete="off">
                                </div>
                            </div>
                            <div>
                                <label class="lbl">Senha</label>
                                <div class="relative">
                                    <i data-lucide="lock" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                    <input type="password" id="input-password" value="123456" class="field pl-10 pr-10" placeholder="••••••••">
                                    <button type="button" onclick="togglePass()" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-senai-blue" title="Mostrar/ocultar senha">
                                        <i data-lucide="eye" id="eye-icon" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            </div>

                            <div id="login-error" class="hidden p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-[11px] font-semibold flex items-start gap-2"></div>

                            <button type="submit" id="btn-login" class="w-full py-3 bg-senai-blue hover:bg-senai-darkblue text-white font-bold rounded-lg text-xs shadow-md transition flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                                <span id="btn-login-label">Acessar Sistema SyncClass</span>
                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            </button>
                        </form>

                        <p class="text-[10px] text-gray-400 text-center leading-relaxed">
                            Demonstração: senha <strong class="text-gray-500">123456</strong> para todos os perfis. O sistema valida credenciais e bloqueia após 3 tentativas incorretas.
                        </p>
                    </div>
                    <div class="bg-gray-50 border-t border-gray-100 p-3 text-center text-[11px] text-senai-subtext">
                        Faculdade de Tecnologia SENAI • Protótipo 4
                    </div>
                </div>
            </div>
        </section>

        <!-- ============ APLICAÇÃO ============ -->
        <section id="app-screen" class="hidden flex-grow flex">
            <aside id="sidebar" class="hidden md:flex w-64 xl:w-72 shrink-0 bg-senai-blue text-white flex-col"></aside>
            <div class="flex-1 min-w-0 flex flex-col">
                <header id="topbar" class="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 sticky top-0 z-30"></header>
                <div id="mobile-nav" class="md:hidden bg-senai-blue px-2 py-2 flex gap-1 overflow-x-auto"></div>
                <div id="impersonation"></div>
                <div id="view" class="p-4 sm:p-6 max-w-7xl w-full mx-auto animate-fade-in"></div>
            </div>
        </section>
    </main>

    <footer class="p-3 text-center text-xs text-senai-subtext border-t border-gray-200 bg-white">
        SyncClass • Faculdade de Tecnologia SENAI © 2026
    </footer>

<script>
/* =====================================================================
   UTILITÁRIOS E DADOS-BASE (simulação)
   ===================================================================== */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic = (n, c = 'w-4 h-4') => `<i data-lucide="${n}" class="${c}"></i>`;
const nowStr = () => new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const refreshIcons = () => { if (window.lucide) lucide.createIcons(); };
const uniq = a => [...new Set(a.filter(Boolean))];
const lines = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);
const lineCount = s => lines(s).length;
const verParts = v => String(v).split('.').map(Number);
const IES = 'Serviço Nacional de Aprendizagem Industrial - SENAI Goiás';

const ROLES = {
    admin:       { label: 'Administrador do Sistema', short: 'Admin' },
    coordinator: { label: 'Coordenação Pedagógica',   short: 'Coordenação' },
    teacher:     { label: 'Docente / Professor',      short: 'Docente' },
    student:     { label: 'Aluno',                    short: 'Aluno' }
};

/* Estrutura oficial (corpo docente × cursos × matriz curricular).
   Obs.: os IDs internos (u-diogo, u-rob, u-marcos, u-camila) foram mantidos de propósito para preservar
   intactos os atalhos do Mapa de Requisitos; apenas os nomes/perfis exibidos foram atualizados. */
const USERS = [
    { id: 'u-diogo',  name: 'Diogo Moreira',            email: 'diogo.moreira@senai.br',     pass: '123456', role: 'admin' },
    { id: 'u-ana',    name: 'Profª. Ana Mendes',        email: 'ana.pedagogico@senai.br',    pass: '123456', role: 'coordinator' },
    { id: 'u-rob',    name: 'Prof. Kleber Diogo',       email: 'kleber.diogo@senai.br',      pass: '123456', role: 'teacher' },
    { id: 'u-marcos', name: 'Prof. Gabriel Araújo',     email: 'gabriel.araujo@senai.br',    pass: '123456', role: 'teacher' },
    { id: 'u-camila', name: 'Profª. Nayara Maximiano',  email: 'nayara.maximiano@senai.br',  pass: '123456', role: 'teacher' },
    { id: 'u-lucas',  name: 'Lucas Ferreira',           email: 'lucas.aluno@senai.br',       pass: '123456', role: 'student' }
];
const PRESETS = { admin: 'u-diogo', coordinator: 'u-ana', teacher: 'u-rob', student: 'u-lucas' };
const userById = id => USERS.find(u => u.id === id);
const initials = n => n.replace(/^(Prof\.|Profa\.|Profª\.)\s*/, '').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();

/* ----- Itens padronizados (iguais em todos os Planos de Curso SENAI Goiás) ----- */
const mkItems = (pfx, arr) => arr.map((name, i) => ({ id: pfx + (i + 1), name }));
const STD = {
    capSoc: mkItems('soc', ['Interagir com a equipe de trabalho na realização de serviços', 'Reconhecer diferentes comportamentos das pessoas nos grupos sociais', 'Demonstrar postura ética e profissional no tratamento de informações', 'Demonstrar responsabilidade em serviços', 'Ter atitude empreendedora']),
    capOrg: mkItems('org', ['Organizar ambientes profissionais durante e após as atividades laborais', 'Estabelecer critérios e ordem de prioridade de serviços', 'Ter responsabilidade ambiental para realização de serviço']),
    capMet: mkItems('met', ['Utilizar métodos e técnicas de registro e documentação de dados', 'Utilizar ferramentas da qualidade no gerenciamento do processo'])
};

/* ----- Cadastro institucional de recursos (ambientes, equipamentos, máquinas, ferramentas, instrumentos, software e materiais) ----- */
const RES_CATS = [
    { k: 'ambientes',    t: 'Ambientes Pedagógicos',          pfx: 'AMB' },
    { k: 'equipamentos', t: 'Equipamentos',                   pfx: 'EQP' },
    { k: 'maquinas',     t: 'Máquinas',                       pfx: 'MAQ' },
    { k: 'ferramentas',  t: 'Ferramentas e Utensílios',       pfx: 'FER' },
    { k: 'instrumentos', t: 'Instrumentos',                   pfx: 'INS' },
    { k: 'software',     t: 'Software',                       pfx: 'SFT' },
    { k: 'materiais',    t: 'Material Didático e de Consumo', pfx: 'MAT' }
];
const RES = [
    // Ambientes
    { id: 'amb-sala',   cat: 'ambientes', name: 'Sala de aula', areas: ['all'] },
    { id: 'amb-info',   cat: 'ambientes', name: 'Laboratório de Informática', areas: ['ads', 'aut'] },
    { id: 'amb-dev',    cat: 'ambientes', name: 'Laboratório de Desenvolvimento de Software e Banco de Dados', areas: ['ads'] },
    { id: 'amb-bib',    cat: 'ambientes', name: 'Biblioteca', areas: ['all'] },
    { id: 'amb-eletr',  cat: 'ambientes', name: 'Laboratório de Eletrônica', areas: ['aut'] },
    { id: 'amb-aut',    cat: 'ambientes', name: 'Laboratório de Automação e Controle', areas: ['aut'] },
    { id: 'amb-manut',  cat: 'ambientes', name: 'Oficina de Manutenção Eletroeletrônica', areas: ['aut'] },
    { id: 'amb-quim',   cat: 'ambientes', name: 'Laboratório de Química Orgânica', areas: ['pq'] },
    { id: 'amb-anal',   cat: 'ambientes', name: 'Laboratório de Análises Químicas', areas: ['pq'] },
    { id: 'amb-planta', cat: 'ambientes', name: 'Planta-piloto de Processos Químicos', areas: ['pq'] },
    // Equipamentos
    { id: 'eq-proj',    cat: 'equipamentos', name: 'Projetor multimídia', areas: ['all'] },
    { id: 'eq-pc',      cat: 'equipamentos', name: 'Computador/notebook', areas: ['all'] },
    { id: 'eq-quadro',  cat: 'equipamentos', name: 'Quadro branco e marcadores', areas: ['all'] },
    { id: 'eq-srv',     cat: 'equipamentos', name: 'Servidor de banco de dados do laboratório', areas: ['ads'] },
    { id: 'eq-rede',    cat: 'equipamentos', name: 'Rede local do laboratório (switch e roteador)', areas: ['ads'] },
    { id: 'eq-bancada', cat: 'equipamentos', name: 'Bancada didática de eletrônica', areas: ['aut'] },
    { id: 'eq-clp',     cat: 'equipamentos', name: 'Kit didático de CLP (controlador lógico programável)', areas: ['aut'] },
    { id: 'eq-micro',   cat: 'equipamentos', name: 'Kit didático de microcontroladores', areas: ['aut'] },
    { id: 'eq-capela',  cat: 'equipamentos', name: 'Capela de exaustão de gases', areas: ['pq'] },
    { id: 'eq-manta',   cat: 'equipamentos', name: 'Manta aquecedora e agitador magnético', areas: ['pq'] },
    { id: 'eq-banho',   cat: 'equipamentos', name: 'Estufa e banho-maria', areas: ['pq'] },
    { id: 'eq-destil',  cat: 'equipamentos', name: 'Conjunto de destilação de bancada', areas: ['pq'] },
    { id: 'eq-epc',     cat: 'equipamentos', name: 'Chuveiro de emergência e lava-olhos', areas: ['pq'] },
    // Máquinas
    { id: 'maq-esteira', cat: 'maquinas', name: 'Esteira transportadora didática', areas: ['aut'] },
    { id: 'maq-robo',    cat: 'maquinas', name: 'Braço robótico didático', areas: ['aut'] },
    { id: 'maq-centr',   cat: 'maquinas', name: 'Centrífuga de bancada', areas: ['pq'] },
    { id: 'maq-reator',  cat: 'maquinas', name: 'Reator de bancada (batelada)', areas: ['pq'] },
    // Ferramentas e utensílios
    { id: 'fer-manual', cat: 'ferramentas', name: 'Kit de ferramentas manuais (chaves, alicates e pinças)', areas: ['aut'] },
    { id: 'fer-solda',  cat: 'ferramentas', name: 'Estação de solda e dessoldagem', areas: ['aut'] },
    { id: 'fer-crimp',  cat: 'ferramentas', name: 'Alicate de crimpagem e decapador de fios', areas: ['aut'] },
    { id: 'fer-vidr',   cat: 'ferramentas', name: 'Vidrarias de laboratório (béqueres, balões, provetas e condensadores)', areas: ['pq'] },
    { id: 'fer-espat',  cat: 'ferramentas', name: 'Espátulas, pinças e suportes universais', areas: ['pq'] },
    // Instrumentos
    { id: 'ins-mult',   cat: 'instrumentos', name: 'Multímetro digital', areas: ['aut'] },
    { id: 'ins-osc',    cat: 'instrumentos', name: 'Osciloscópio digital', areas: ['aut'] },
    { id: 'ins-ger',    cat: 'instrumentos', name: 'Gerador de funções', areas: ['aut'] },
    { id: 'ins-fonte',  cat: 'instrumentos', name: 'Fonte de alimentação CC regulada', areas: ['aut'] },
    { id: 'ins-bal',    cat: 'instrumentos', name: 'Balança analítica', areas: ['pq'] },
    { id: 'ins-ph',     cat: 'instrumentos', name: 'pHmetro', areas: ['pq'] },
    { id: 'ins-termo',  cat: 'instrumentos', name: 'Termômetros e densímetros', areas: ['pq'] },
    // Software
    { id: 'sw-sgbd',    cat: 'software', name: 'SGBD relacional (MySQL / PostgreSQL)', areas: ['ads'] },
    { id: 'sw-admin',   cat: 'software', name: 'Ferramenta de administração de banco de dados (DBeaver / pgAdmin)', areas: ['ads'] },
    { id: 'sw-model',   cat: 'software', name: 'Ferramenta de modelagem de dados (brModelo / MySQL Workbench)', areas: ['ads'] },
    { id: 'sw-nosql',   cat: 'software', name: 'SGBD NoSQL (MongoDB)', areas: ['ads'] },
    { id: 'sw-ardu',    cat: 'software', name: 'Ambiente de programação de microcontroladores (Arduino IDE)', areas: ['aut'] },
    { id: 'sw-sim',     cat: 'software', name: 'Simulador de circuitos eletrônicos (Proteus / Tinkercad)', areas: ['aut'] },
    { id: 'sw-pcb',     cat: 'software', name: 'Software de projeto de placas de circuito impresso (KiCad)', areas: ['aut'] },
    { id: 'sw-quim',    cat: 'software', name: 'Editor de estruturas químicas (ChemSketch / MarvinSketch)', areas: ['pq'] },
    { id: 'sw-molec',   cat: 'software', name: 'Visualizador de modelos moleculares (Avogadro)', areas: ['pq'] },
    { id: 'sw-office',  cat: 'software', name: 'Pacote de escritório e editor de relatórios', areas: ['all'] },
    // Material didático e de consumo
    { id: 'mat-livro',  cat: 'materiais', name: 'Livro impresso e/ou digital', areas: ['all'] },
    { id: 'mat-apost',  cat: 'materiais', name: 'Apostila e roteiros de aulas práticas', areas: ['all'] },
    { id: 'mat-ava',    cat: 'materiais', name: 'Ambiente virtual de aprendizagem (AVA)', areas: ['all'] },
    { id: 'mat-dados',  cat: 'materiais', name: 'Bases de dados e scripts SQL para prática', areas: ['ads'] },
    { id: 'mat-comp',   cat: 'materiais', name: 'Protoboard, jumpers e componentes eletrônicos (resistores, capacitores, diodos, transistores e CIs)', areas: ['aut'] },
    { id: 'mat-sens',   cat: 'materiais', name: 'Sensores e atuadores didáticos', areas: ['aut'] },
    { id: 'mat-pcb',    cat: 'materiais', name: 'Estanho, fluxo de solda e placas de circuito impresso', areas: ['aut'] },
    { id: 'mat-epi',    cat: 'materiais', name: 'Equipamentos de proteção individual (jaleco, óculos de segurança e luvas)', areas: ['aut', 'pq'] },
    { id: 'mat-reag',   cat: 'materiais', name: 'Reagentes e solventes orgânicos', areas: ['pq'] },
    { id: 'mat-cons',   cat: 'materiais', name: 'Materiais de consumo de laboratório (papel de filtro, pipetas e tubos de ensaio)', areas: ['pq'] },
    { id: 'mat-fispq',  cat: 'materiais', name: 'Fichas de informação de segurança de produtos químicos (FISPQ/FDS)', areas: ['pq'] }
];
(() => { const n = {}; RES.forEach(r => { n[r.cat] = (n[r.cat] || 0) + 1; r.code = RES_CATS.find(c => c.k === r.cat).pfx + '-' + String(n[r.cat]).padStart(3, '0'); }); })();

/* ----- Matriz curricular: um curso × uma unidade curricular × um docente ----- */
const ADS = 'Análise e Desenvolvimento de Sistemas';
const AUT = 'Automação Industrial';
const PQ = 'Processos Químicos';
const UCS = [
    { id: 'bd', name: 'Banco de Dados', curso: ADS, area: 'ads', modulo: 'MÓDULO 2', comp: 'UC3', hours: 80, teacher: 'u-rob',
      turmas: ['ADS-2A', 'ADS-2B', 'ADS-2C', 'ADS-3A', 'ADS-3B'],
      objetivo: 'Desenvolver capacidades técnicas referentes a modelagem, implementação e administração de banco de dados, bem como capacidades sociais, organizativas e metodológicas, de acordo com a área de atuação da ocupação no mundo do trabalho.',
      capTec: mkItems('bd-t', [
        'Identificar conceitos, componentes e arquiteturas de sistemas gerenciadores de banco de dados (SGBD)',
        'Reconhecer os modelos de dados relacional e não relacional (NoSQL)',
        'Elaborar modelos conceitual, lógico e físico de banco de dados',
        'Aplicar normalização para eliminação de redundâncias e anomalias',
        'Criar estruturas de banco de dados utilizando a linguagem SQL (DDL)',
        'Manipular e consultar dados utilizando a linguagem SQL (DML e DQL)',
        'Implementar restrições de integridade, índices, visões, procedimentos armazenados e gatilhos',
        'Executar rotinas de segurança, backup e recuperação de dados',
        'Analisar o desempenho de consultas e propor otimizações']),
      conhecimentos: mkItems('bd-k', [
        'Conceitos de dados, informação e sistemas gerenciadores de banco de dados (SGBD)',
        'Modelagem de dados: modelo entidade-relacionamento (MER) e diagrama entidade-relacionamento (DER)',
        'Modelo relacional: chaves, relacionamentos e restrições de integridade',
        'Normalização (1FN, 2FN e 3FN)',
        'Linguagem SQL: DDL, DML, DQL, DCL e TCL',
        'Consultas avançadas: junções, subconsultas, funções de agregação e agrupamentos',
        'Visões, índices, procedimentos armazenados (stored procedures), funções e gatilhos (triggers)',
        'Controle de transações e concorrência (propriedades ACID)',
        'Segurança, controle de acesso, backup e recuperação de dados',
        'Otimização e desempenho de consultas',
        'Bancos de dados não relacionais (NoSQL): conceitos e aplicações',
        'Integração de aplicações com banco de dados']),
      defRes: { ambientes: ['amb-sala', 'amb-info', 'amb-dev'], equipamentos: ['eq-proj', 'eq-pc', 'eq-srv'], software: ['sw-sgbd', 'sw-admin', 'sw-model'], materiais: ['mat-livro', 'mat-apost', 'mat-dados'] },
      bib: 'Básica\nELMASRI, Ramez; NAVATHE, Shamkant B. Sistemas de banco de dados. 7. ed. São Paulo: Pearson, 2018.\nSILBERSCHATZ, Abraham; KORTH, Henry F.; SUDARSHAN, S. Sistema de banco de dados. 6. ed. Rio de Janeiro: Elsevier, 2012.\nDATE, C. J. Introdução a sistemas de bancos de dados. 8. ed. Rio de Janeiro: Elsevier, 2004.\nComplementar\nHEUSER, Carlos Alberto. Projeto de banco de dados. 6. ed. Porto Alegre: Bookman, 2009.' },
    { id: 'ele', name: 'Eletrônica Aplicada', curso: AUT, area: 'aut', modulo: 'MÓDULO 2', comp: 'UC2', hours: 60, teacher: 'u-marcos',
      turmas: ['AUT-1A', 'AUT-2A', 'AUT-2B'],
      objetivo: 'Desenvolver capacidades técnicas referentes à eletrônica analógica e digital aplicada a sistemas de automação industrial, bem como capacidades sociais, organizativas e metodológicas, de acordo com a área de atuação da ocupação no mundo do trabalho.',
      capTec: mkItems('el-t', [
        'Identificar componentes eletrônicos passivos e ativos e suas aplicações em circuitos',
        'Interpretar diagramas e esquemas de circuitos eletrônicos',
        'Utilizar instrumentos de medição (multímetro, osciloscópio e fonte de alimentação) em circuitos eletrônicos',
        'Aplicar as leis de Ohm e de Kirchhoff na análise de circuitos',
        'Montar circuitos eletrônicos com diodos, transistores e amplificadores operacionais',
        'Dimensionar fontes de alimentação e circuitos de condicionamento de sinais',
        'Aplicar sensores e transdutores em sistemas de automação',
        'Montar circuitos digitais com portas lógicas, flip-flops e contadores',
        'Programar e interfacear microcontroladores com sensores e atuadores',
        'Realizar manutenção preventiva e corretiva em circuitos eletrônicos']),
      conhecimentos: mkItems('el-k', [
        'Grandezas elétricas, Lei de Ohm e leis de Kirchhoff',
        'Componentes passivos: resistores, capacitores e indutores',
        'Semicondutores: diodos, LEDs, transistores bipolares e MOSFETs',
        'Retificação, filtragem e fontes de alimentação reguladas',
        'Amplificadores operacionais e condicionamento de sinais',
        'Sensores e transdutores industriais',
        'Eletrônica digital: sistemas de numeração, álgebra booleana e portas lógicas',
        'Circuitos combinacionais e sequenciais: flip-flops, registradores e contadores',
        'Temporizadores e osciladores (circuito integrado 555)',
        'Microcontroladores: arquitetura, entradas/saídas e programação básica',
        'Instrumentação eletrônica: multímetro, osciloscópio e gerador de funções',
        'Segurança em eletricidade (NR-10) e proteção contra descarga eletrostática (ESD)']),
      defRes: { ambientes: ['amb-sala', 'amb-eletr', 'amb-aut'], equipamentos: ['eq-proj', 'eq-bancada', 'eq-micro'], ferramentas: ['fer-manual', 'fer-solda'], instrumentos: ['ins-mult', 'ins-osc', 'ins-fonte'], software: ['sw-sim', 'sw-ardu'], materiais: ['mat-livro', 'mat-comp', 'mat-sens'] },
      bib: 'Básica\nBOYLESTAD, Robert L.; NASHELSKY, Louis. Dispositivos eletrônicos e teoria de circuitos. 11. ed. São Paulo: Pearson, 2013.\nMALVINO, Albert; BATES, David J. Eletrônica. 8. ed. Porto Alegre: AMGH, 2016.\nTOCCI, Ronald J.; WIDMER, Neal S.; MOSS, Gregory L. Sistemas digitais: princípios e aplicações. 11. ed. São Paulo: Pearson, 2011.\nComplementar\nCAPUANO, Francisco G.; MARINO, Maria Aparecida M. Laboratório de eletricidade e eletrônica. 24. ed. São Paulo: Érica, 2007.' },
    { id: 'qui', name: 'Química Orgânica', curso: PQ, area: 'pq', modulo: 'MÓDULO 2', comp: 'UC4', hours: 80, teacher: 'u-camila',
      turmas: ['PQ-1A', 'PQ-2A'],
      objetivo: 'Desenvolver capacidades técnicas referentes à estrutura, nomenclatura, propriedades e reações dos compostos orgânicos aplicados aos processos químicos industriais, bem como capacidades sociais, organizativas e metodológicas, de acordo com a área de atuação da ocupação no mundo do trabalho.',
      capTec: mkItems('qo-t', [
        'Identificar funções orgânicas, grupos funcionais e classes de compostos',
        'Nomear compostos orgânicos segundo as regras da IUPAC',
        'Relacionar estrutura molecular, ligações e propriedades físico-químicas dos compostos orgânicos',
        'Reconhecer isomeria plana e espacial em compostos orgânicos',
        'Interpretar mecanismos e tipos de reações orgânicas (adição, substituição, eliminação e oxirredução)',
        'Executar técnicas de separação e purificação (destilação, extração, recristalização e cromatografia)',
        'Realizar sínteses e reações orgânicas em escala de laboratório',
        'Aplicar normas de segurança, manuseio e descarte de reagentes e resíduos químicos',
        'Interpretar fichas de segurança (FISPQ/FDS) e a rotulagem de produtos químicos',
        'Registrar resultados e elaborar relatórios técnicos de experimentos']),
      conhecimentos: mkItems('qo-k', [
        'Estrutura do átomo de carbono, hibridização e ligações químicas',
        'Cadeias carbônicas: classificação e representação',
        'Hidrocarbonetos: alcanos, alcenos, alcinos e aromáticos',
        'Funções oxigenadas: álcoois, fenóis, éteres, aldeídos, cetonas, ácidos carboxílicos e ésteres',
        'Funções nitrogenadas e halogenadas: aminas, amidas, nitrilas e haletos orgânicos',
        'Nomenclatura IUPAC e nomes usuais',
        'Isomeria plana e espacial (geométrica e óptica)',
        'Propriedades físicas: polaridade, pontos de fusão e ebulição e solubilidade',
        'Acidez e basicidade de compostos orgânicos',
        'Reações orgânicas: adição, substituição, eliminação, oxirredução e esterificação',
        'Polímeros, petróleo e biocombustíveis: aplicações industriais',
        'Técnicas de separação, purificação e identificação de compostos orgânicos',
        'Segurança em laboratório químico, FISPQ e gerenciamento de resíduos']),
      defRes: { ambientes: ['amb-sala', 'amb-quim'], equipamentos: ['eq-proj', 'eq-capela', 'eq-manta', 'eq-destil'], maquinas: ['maq-centr'], ferramentas: ['fer-vidr', 'fer-espat'], instrumentos: ['ins-bal', 'ins-ph'], software: ['sw-quim'], materiais: ['mat-livro', 'mat-epi', 'mat-reag', 'mat-fispq'] },
      bib: 'Básica\nSOLOMONS, T. W. Graham; FRYHLE, Craig B. Química orgânica. 10. ed. Rio de Janeiro: LTC, 2012.\nBRUICE, Paula Yurkanis. Química orgânica. 4. ed. São Paulo: Pearson Prentice Hall, 2006.\nMORRISON, Robert; BOYD, Robert. Química orgânica. 16. ed. Lisboa: Fundação Calouste Gulbenkian, 2011.\nComplementar\nFELTRE, Ricardo. Química: química orgânica. v. 3. 7. ed. São Paulo: Moderna, 2008.' }
];
const ucById = id => UCS.find(u => u.id === id);
const perfilOf = uc => 'Tecnólogo em ' + uc.curso;
const SEMESTRES = ['2026.2', '2027.1'];

/* Itens disponíveis para cada grupo do checklist, de acordo com a unidade curricular */
const SEL_KEYS = ['capTec', 'capSoc', 'capOrg', 'capMet', 'conhecimentos', 'ambientes', 'equipamentos', 'maquinas', 'ferramentas', 'instrumentos', 'software', 'materiais'];
const emptySel = () => Object.fromEntries(SEL_KEYS.map(k => [k, []]));
function groupItems(k, uc) {
    if (!uc) return [];
    if (k === 'capTec' || k === 'conhecimentos') return uc[k];
    if (STD[k]) return STD[k];
    return RES.filter(r => r.cat === k && (r.areas.includes('all') || r.areas.includes(uc.area)));
}
/* Nomes dos itens marcados (na ordem do cadastro) */
const pickedNames = (p, k) => groupItems(k, ucById(p.ucId)).filter(i => p.sel[k].includes(i.id)).map(i => i.name);

/* RF15 — Status do plano */
const STATUS = {
    'Rascunho':                { c: 'bg-gray-100 text-gray-700 border-gray-300',         i: 'pencil',         d: 'Plano em elaboração pelo professor; editável.' },
    'Enviado':                 { c: 'bg-blue-50 text-senai-blue border-blue-200',        i: 'send',           d: 'Enviado para avaliação; bloqueado para edição.' },
    'Em análise':              { c: 'bg-amber-50 text-amber-700 border-amber-200',       i: 'search',         d: 'Coordenação/pedagógico está analisando o plano.' },
    'Devolvido para correção': { c: 'bg-red-50 text-red-700 border-red-200',             i: 'undo-2',         d: 'Devolvido ao professor com feedback para ajustes.' },
    'Reenviado':               { c: 'bg-indigo-50 text-indigo-700 border-indigo-200',    i: 'repeat',         d: 'Professor corrigiu e reenviou para nova análise.' },
    'Aprovado':                { c: 'bg-emerald-50 text-emerald-700 border-emerald-200', i: 'check-circle-2', d: 'Validado pelo pedagógico; liberado para consulta.' },
    'Rejeitado':               { c: 'bg-rose-50 text-rose-700 border-rose-300',          i: 'ban',            d: 'Reprovado com feedback; exige nova versão do plano.' }
};
const statusBadge = s => `<span class="inline-flex items-center gap-1 whitespace-nowrap px-2 py-0.5 rounded-full border text-[10px] font-bold ${STATUS[s].c}">${ic(STATUS[s].i, 'w-3 h-3')}${s}</span>`;
const BAR_COLOR = { 'Rascunho': 'bg-gray-400', 'Enviado': 'bg-senai-blue', 'Em análise': 'bg-amber-500', 'Devolvido para correção': 'bg-red-500', 'Reenviado': 'bg-indigo-500', 'Aprovado': 'bg-emerald-500', 'Rejeitado': 'bg-rose-600' };
const IN_QUEUE = ['Enviado', 'Reenviado', 'Em análise'];

/* ----- Datas (data de elaboração do plano de ensino) ----- */
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = iso => ISO_RE.test(iso || '') ? iso.split('-').reverse().join('/') : '—';
const longDate = iso => {
    if (!ISO_RE.test(iso || '')) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const s = new Date(y, m - 1, d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return s.charAt(0).toUpperCase() + s.slice(1);
};

/* ----- Plano de exemplo: marca todos os itens padrão da unidade + recursos habituais ----- */
function fullSample(uc, date) {
    const sel = emptySel();
    ['capTec', 'capSoc', 'capOrg', 'capMet', 'conhecimentos'].forEach(k => { sel[k] = groupItems(k, uc).map(i => i.id); });
    Object.entries(uc.defRes).forEach(([k, ids]) => { sel[k] = ids.slice(); });
    return { dataPlano: date || todayISO(), sel, bibliografia: uc.bib };
}

let plans = [], activity = [], notifications = [], pid = 10;

function newPlanObj(teacher) {
    return { id: 'p' + (++pid), ucId: '', turma: '', semestre: '', dataPlano: '', teacherId: teacher, status: 'Rascunho', version: '0.1',
             sel: emptySel(), bibliografia: '',
             history: [], analysis: { checks: {}, notes: '' }, feedback: null, alt: null, updated: nowStr() };
}
function addHistory(p, who, what, when, note) {
    const w = when || nowStr();
    p.history.unshift({ when: w, who, what, note: note || '' });
    activity.unshift({ when: w, who, what, uc: p.ucId ? ucById(p.ucId).name : 'Novo plano' });
    p.updated = w;
}
function notify(role, text, uid) { notifications.unshift({ id: Date.now() + Math.random(), role, uid: uid || null, text, when: nowStr(), read: false }); }

function seed() {
    const mk = (id, ucId, turma, teacher, status, version, date) => {
        const uc = ucById(ucId);
        return Object.assign(newPlanObj(teacher), { id, ucId, turma, semestre: '2026.2', status, version }, fullSample(uc, date));
    };
    const p1 = mk('p1', 'bd',  'ADS-2B', 'u-rob',    'Enviado',                 '1.0', '2026-10-14');
    const p2 = mk('p2', 'ele', 'AUT-2B', 'u-marcos', 'Em análise',              '1.0', '2026-09-28');
    const p3 = mk('p3', 'qui', 'PQ-1A',  'u-camila', 'Aprovado',                '1.1', '2026-09-01');
    const p5 = mk('p5', 'ele', 'AUT-2A', 'u-marcos', 'Enviado',                 '1.0', '2026-10-01');
    const p6 = mk('p6', 'bd',  'ADS-2A', 'u-rob',    'Devolvido para correção', '1.0', '2026-10-07');
    const p7 = mk('p7', 'bd',  'ADS-3A', 'u-rob',    'Rejeitado',               '1.0', '2026-09-26');
    const p8 = mk('p8', 'ele', 'AUT-1A', 'u-marcos', 'Aprovado',                '1.0', '2026-09-03');
    // Plano rejeitado: seleção incompleta (não contempla modelagem e SQL)
    p7.sel.capTec = p7.sel.capTec.slice(0, 3); p7.sel.conhecimentos = p7.sel.conhecimentos.slice(0, 3);
    p7.bibliografia = 'Básica\nELMASRI, Ramez; NAVATHE, Shamkant B. Sistemas de banco de dados. 7. ed. São Paulo: Pearson, 2018.';
    // Rascunho em andamento
    const p4 = Object.assign(newPlanObj('u-rob'), { id: 'p4', ucId: 'bd', turma: 'ADS-2C', semestre: '2026.2', version: '0.3', dataPlano: '2026-10-14' });
    p4.sel.capTec = ['bd-t1', 'bd-t2', 'bd-t3']; p4.sel.capSoc = ['soc1', 'soc2']; p4.sel.ambientes = ['amb-sala', 'amb-info'];

    addHistory(p3, 'Profª. Nayara Maximiano', 'Plano criado (v0.1)', '01/09/2026 09:10');
    addHistory(p3, 'Profª. Nayara Maximiano', 'Enviado para avaliação (v1.0)', '03/09/2026 15:40');
    addHistory(p3, 'Profª. Ana Mendes', 'Plano aprovado (v1.1)', '08/09/2026 11:02');
    addHistory(p8, 'Prof. Gabriel Araújo', 'Enviado para avaliação (v1.0)', '03/09/2026 16:20');
    addHistory(p8, 'Profª. Ana Mendes', 'Plano aprovado (v1.0)', '10/09/2026 10:05');
    addHistory(p7, 'Prof. Kleber Diogo', 'Enviado para avaliação (v1.0)', '28/09/2026 09:30');
    addHistory(p7, 'Profª. Ana Mendes', 'Análise iniciada', '29/09/2026 08:20');
    p7.feedback = { kind: 'reject', by: 'Profª. Ana Mendes', when: '01/10/2026 14:10', text: 'Os conteúdos formativos marcados não contemplam as capacidades de modelagem de dados, SQL e administração previstas no plano de curso, e a bibliografia está incompleta. Refazer o plano seguindo o modelo padrão SENAI Goiás.' };
    addHistory(p7, 'Profª. Ana Mendes', 'Plano rejeitado', '01/10/2026 14:10', p7.feedback.text);
    addHistory(p2, 'Prof. Gabriel Araújo', 'Enviado para avaliação (v1.0)', '29/09/2026 10:20');
    addHistory(p2, 'Profª. Ana Mendes', 'Análise iniciada', '30/09/2026 08:45');
    addHistory(p5, 'Prof. Gabriel Araújo', 'Enviado para avaliação (v1.0)', '02/10/2026 16:05');
    addHistory(p6, 'Prof. Kleber Diogo', 'Enviado para avaliação (v1.0)', '08/10/2026 14:00');
    addHistory(p6, 'Profª. Ana Mendes', 'Análise iniciada', '09/10/2026 08:30');
    p6.feedback = { kind: 'return', by: 'Profª. Ana Mendes', when: '12/10/2026 10:15', text: 'Itens a ajustar:\n- Incluir, na bibliografia, ao menos uma obra sobre bancos de dados não relacionais (NoSQL).\n- Marcar o SGBD utilizado nas aulas práticas e o ambiente "Laboratório de Informática".' };
    addHistory(p6, 'Profª. Ana Mendes', 'Plano devolvido para correção', '12/10/2026 10:15', p6.feedback.text);
    addHistory(p1, 'Prof. Kleber Diogo', 'Enviado para avaliação (v1.0)', '15/10/2026 13:50');
    addHistory(p4, 'Prof. Kleber Diogo', 'Rascunho criado (v0.1)', '14/10/2026 17:30');
    p3.alt = { state: 'pendente', by: 'Profª. Nayara Maximiano', when: '19/10/2026 09:30', text: 'Necessário atualizar a bibliografia com a edição mais recente das obras de referência.' };
    addHistory(p3, 'Profª. Nayara Maximiano', 'Solicitação de alteração registrada', '19/10/2026 09:30', p3.alt.text);
    p2.analysis = { checks: { c1: 'ok', c2: 'ok' }, notes: '' };
    plans = [p1, p2, p3, p4, p5, p6, p7, p8];
    notifications = [
        { id: 1, role: 'coordinator', text: 'Plano de Banco de Dados (ADS-2B) enviado por Prof. Kleber Diogo.', when: '15/10/2026 13:50', read: false },
        { id: 2, role: 'coordinator', text: 'Plano de Eletrônica Aplicada (AUT-2A) enviado por Prof. Gabriel Araújo.', when: '02/10/2026 16:05', read: false },
        { id: 3, role: 'coordinator', text: 'Profª. Nayara Maximiano solicitou alteração no plano de Química Orgânica.', when: '19/10/2026 09:30', read: false },
        { id: 4, role: 'teacher', uid: 'u-rob', text: 'Plano de Banco de Dados (ADS-2A) devolvido para correção.', when: '12/10/2026 10:15', read: false },
        { id: 5, role: 'teacher', uid: 'u-rob', text: 'Plano de Banco de Dados (ADS-3A) foi rejeitado. Consulte o feedback.', when: '01/10/2026 14:10', read: false },
        { id: 6, role: 'teacher', text: 'Prazo de entrega dos planos do semestre 2026.2: 30/10/2026.', when: '01/10/2026 08:00', read: false },
        { id: 7, role: 'student', text: 'Novo plano publicado: Química Orgânica (PQ-1A).', when: '08/09/2026 11:10', read: false },
        { id: 8, role: 'admin', text: '3 planos aguardam análise e 1 solicitação de alteração está pendente.', when: '19/10/2026 10:00', read: false }
    ];
}

/* =====================================================================
   ESTADO E AUTENTICAÇÃO  (RF01)
   ===================================================================== */
const defaultFilters = () => ({ q: '', teacher: '', uc: '', curso: '', turma: '', semestre: '', status: '' });
let state = { user: null, realUser: null, route: 'dashboard', analysisId: null, filters: defaultFilters() };
const resetFilters = () => { state.filters = defaultFilters(); };
let attempts = 0, lockedUntil = 0;

function togglePass() {
    const i = $('input-password'); const show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    $('eye-icon').setAttribute('data-lucide', show ? 'eye-off' : 'eye'); refreshIcons();
}
function updateAccountPreset(role) {
    const u = userById(PRESETS[role]);
    $('input-email').value = u.email; $('input-password').value = '123456'; hideLoginError();
}
function showLoginError(msg) {
    const b = $('login-error'); b.innerHTML = `${ic('alert-triangle', 'w-4 h-4 shrink-0 mt-0.5')}<span>${msg}</span>`;
    b.classList.remove('hidden'); b.classList.add('flex');
    const c = $('login-card'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); refreshIcons();
}
function hideLoginError() { const b = $('login-error'); b.classList.add('hidden'); b.classList.remove('flex'); }

function handleLogin(e) {
    e.preventDefault(); hideLoginError();
    const email = $('input-email').value.trim().toLowerCase(), pass = $('input-password').value, role = $('input-role').value;
    if (Date.now() < lockedUntil) { showLoginError(`Acesso temporariamente bloqueado. Tente novamente em ${Math.ceil((lockedUntil - Date.now()) / 1000)}s.`); return; }
    if (!email || !pass) { showLoginError('Informe o e-mail corporativo e a senha.'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { showLoginError('Formato de e-mail inválido.'); return; }
    const u = USERS.find(x => x.email === email);
    const fail = msg => {
        attempts++;
        if (attempts >= 3) { lockedUntil = Date.now() + 15000; attempts = 0; showLoginError('3 tentativas inválidas. Acesso bloqueado por 15 segundos (demonstração).'); }
        else showLoginError(`${msg} (tentativa ${attempts} de 3)`);
    };
    if (!u || u.pass !== pass) return fail('E-mail ou senha incorretos.');
    if (u.role !== role) return fail(`Este usuário não possui o perfil "${ROLES[role].label}".`);
    attempts = 0;
    const btn = $('btn-login'); btn.disabled = true; $('btn-login-label').textContent = 'Autenticando...';
    setTimeout(() => { btn.disabled = false; $('btn-login-label').textContent = 'Acessar Sistema SyncClass'; loginAs(u.id); }, 700);
}
function loginAs(id) {
    state.user = state.realUser = userById(id); state.route = 'dashboard'; state.analysisId = null; resetFilters(); ed = null;
    $('login-screen').classList.add('hidden'); $('app-screen').classList.remove('hidden');
    toast(`Acesso confirmado como ${state.user.name}!`, 'success'); render();
}
function logout() {
    state.user = state.realUser = null; ed = null;
    $('app-screen').classList.add('hidden'); $('login-screen').classList.remove('hidden'); closeModal();
    updateAccountPreset($('input-role').value);
}

/* =====================================================================
   PERFIS E ROTAS  (RF02) — "Perfis e Permissões" somente no Administrador
   ===================================================================== */
const ROLE_MENU = {
    admin: ['dashboard', 'plans', 'analysis', 'profiles'],
    coordinator: ['dashboard', 'analysis', 'plans'],
    teacher: ['dashboard', 'plans', 'new'],
    student: ['dashboard', 'plans']
};
const MENU_META = {
    dashboard: { icon: 'layout-dashboard', label: 'Painel' },
    plans: { icon: 'files', label: 'Planos de Ensino' },
    new: { icon: 'file-plus-2', label: 'Novo Plano' },
    analysis: { icon: 'search-check', label: 'Análise de Planos' },
    profiles: { icon: 'shield-check', label: 'Perfis e Permissões' }
};
const ROUTE_ROLES = { dashboard: ['admin', 'coordinator', 'teacher', 'student'], plans: ['admin', 'coordinator', 'teacher', 'student'], editor: ['teacher'], analysis: ['admin', 'coordinator'], profiles: ['admin'] };
const PERMS = [
    ['Autenticar-se com login e senha', [1, 1, 1, 1]],
    ['Cadastrar plano de ensino', [0, 0, 1, 0]],
    ['Editar rascunho / plano devolvido', [0, 0, 1, 0]],
    ['Enviar plano para avaliação', [0, 0, 1, 0]],
    ['Visualizar e analisar planos enviados', [1, 1, 0, 0]],
    ['Aprovar plano de ensino (RF09)', [1, 1, 0, 0]],
    ['Rejeitar plano com feedback obrigatório (RF10)', [1, 1, 0, 0]],
    ['Devolver plano para ajuste (RF11)', [1, 1, 0, 0]],
    ['Solicitar alteração após envio (RF12)', [0, 0, 1, 0]],
    ['Autorizar / negar solicitações de alteração (RF12)', [1, 1, 0, 0]],
    ['Acompanhar o status do plano (RF15)', [1, 1, 1, 1]],
    ['Buscar e filtrar planos (RF27)', [1, 1, 1, 1]],
    ['Consultar todos os planos', [1, 1, 0, 0]],
    ['Consultar planos aprovados', [1, 1, 1, 1]],
    ['Visualizar como outro perfil', [1, 0, 0, 0]]
];
const ROLE_ORDER = ['admin', 'coordinator', 'teacher', 'student'];

function navigate(route, opts = {}) {
    if (!ROUTE_ROLES[route].includes(state.user.role)) { state.route = 'denied'; render(); return; }
    state.route = route; if (opts.analysisId !== undefined) state.analysisId = opts.analysisId; else if (route !== 'analysis') state.analysisId = null;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function menuClick(id) { if (id === 'new') startNew(); else navigate(id, { analysisId: null }); }
function viewAs(id) { state.user = userById(id); state.route = 'dashboard'; state.analysisId = null; ed = null; resetFilters(); toast(`Visualizando o sistema como ${state.user.name}`, 'info'); render(); }
function backToAdmin() { state.user = state.realUser; state.route = 'profiles'; ed = null; resetFilters(); render(); }

/* =====================================================================
   RENDERIZAÇÃO DO SHELL
   ===================================================================== */
const altPending = () => plans.filter(p => p.alt && p.alt.state === 'pendente');
const myNotifs = () => notifications.filter(n => n.role === state.user.role && (!n.uid || n.uid === state.user.id));

function render() {
    const u = state.user; const menu = ROLE_MENU[u.role];
    const pending = plans.filter(p => ['Enviado', 'Reenviado'].includes(p.status)).length + altPending().length;
    const active = state.route === 'editor' ? 'new' : state.route;
    const label = id => id === 'plans' ? (u.role === 'teacher' ? 'Meus Planos' : u.role === 'student' ? 'Planos Publicados' : 'Planos de Ensino') : MENU_META[id].label;
    const item = id => {
        const badge = id === 'analysis' && pending ? `<span class="ml-auto bg-senai-orange text-white text-[10px] font-extrabold px-1.5 rounded-full">${pending}</span>` : '';
        return `<button onclick="menuClick('${id}')" class="nav-item ${active === id ? 'active' : ''}">${ic(MENU_META[id].icon, 'w-4 h-4')}<span>${label(id)}</span>${badge}</button>`;
    };
    $('sidebar').innerHTML = `
        <div class="p-5 border-b border-white/10">
            <div class="inline-flex items-center gap-1.5 bg-white text-senai-blue px-2.5 py-0.5 rounded font-black text-base shadow"><span>SENAI</span><span class="w-1.5 h-1.5 rounded-full bg-senai-orange"></span></div>
            <div class="mt-2 text-sm font-bold">SyncClass</div>
            <div class="text-[11px] text-blue-200 font-light">Planos de Ensino</div>
        </div>
        <nav class="p-3 space-y-1 flex-1">${menu.map(item).join('')}</nav>
        <div class="p-3 border-t border-white/10">
            <div class="flex items-center gap-2.5 p-2 rounded-lg bg-white/10">
                <div class="w-9 h-9 rounded-full bg-senai-orange font-black flex items-center justify-center text-xs">${initials(u.name)}</div>
                <div class="min-w-0"><div class="text-xs font-bold truncate">${esc(u.name)}</div><div class="text-[10px] text-blue-200">${ROLES[u.role].short}</div></div>
            </div>
        </div>`;
    $('mobile-nav').innerHTML = menu.map(id => `<button onclick="menuClick('${id}')" class="shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold ${active === id ? 'bg-senai-orange text-white' : 'text-blue-100 bg-white/10'}">${label(id)}</button>`).join('');

    const unread = myNotifs().filter(n => !n.read).length;
    $('topbar').innerHTML = `
        <div class="min-w-0"><div class="text-[10px] font-bold uppercase tracking-wider text-senai-orange">${ROLES[u.role].label}</div><div class="text-sm font-black text-senai-blue truncate">${esc(u.name)}</div></div>
        <div class="flex items-center gap-2">
            <div class="relative">
                <button onclick="toggleNotif()" class="relative w-9 h-9 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-senai-blue" title="Notificações">
                    ${ic('bell', 'w-4 h-4')}${unread ? `<span class="absolute -top-1 -right-1 bg-senai-orange text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">${unread}</span>` : ''}
                </button>
                <div id="notif-panel" class="hidden absolute right-0 mt-2 w-80 max-w-[85vw] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-40"></div>
            </div>
            <button onclick="logout()" class="px-3 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-semibold flex items-center gap-1.5">${ic('log-out', 'w-4 h-4')}<span class="hidden sm:inline">Sair</span></button>
        </div>`;
    $('impersonation').innerHTML = state.user !== state.realUser ? `
        <div class="bg-senai-orange text-white text-xs font-semibold px-4 py-2 flex flex-wrap items-center justify-between gap-2">
            <span class="flex items-center gap-2">${ic('eye', 'w-4 h-4')} Modo "Visualizar como": você está vendo o sistema como <strong>${esc(state.user.name)}</strong> (${ROLES[state.user.role].short})</span>
            <button onclick="backToAdmin()" class="px-3 py-1 bg-white text-senai-orange rounded font-bold">Voltar ao Admin</button>
        </div>` : '';

    const views = { dashboard: viewDashboard, plans: viewPlans, editor: viewEditor, analysis: viewAnalysis, profiles: viewProfiles, denied: viewDenied };
    $('view').innerHTML = views[state.route]();
    if (state.route === 'editor' && ed) { updateProgress(); afterStep(); }
    refreshIcons();
}
function viewDenied() {
    return `<div class="bg-white rounded-2xl border border-gray-200 p-10 text-center space-y-3">
        <div class="w-14 h-14 mx-auto rounded-full bg-red-50 text-red-600 flex items-center justify-center">${ic('shield-x', 'w-7 h-7')}</div>
        <h2 class="text-lg font-black text-senai-blue">Acesso negado</h2>
        <p class="text-xs text-senai-subtext">O perfil <strong>${ROLES[state.user.role].label}</strong> não possui permissão para acessar esta área.</p>
        <button onclick="navigate('dashboard')" class="px-4 py-2 bg-senai-blue text-white rounded-lg text-xs font-bold">Voltar ao Painel</button></div>`;
}

/* Notificações */
function toggleNotif() {
    const p = $('notif-panel'); const open = p.classList.contains('hidden');
    if (!open) { p.classList.add('hidden'); return; }
    const list = myNotifs();
    p.innerHTML = `<div class="px-4 py-2.5 border-b border-gray-100 text-xs font-extrabold text-senai-blue flex justify-between"><span>Notificações</span><button class="text-senai-orange font-bold" onclick="markAllRead()">Marcar como lidas</button></div>
        <div class="max-h-72 overflow-y-auto">${list.length ? list.map(n => `<div class="px-4 py-3 border-b border-gray-50 text-xs ${n.read ? 'text-gray-500' : 'bg-blue-50/50 text-senai-text font-semibold'}"><div>${esc(n.text)}</div><div class="text-[10px] text-gray-400 mt-0.5">${n.when}</div></div>`).join('') : '<div class="p-4 text-xs text-gray-400">Sem notificações.</div>'}</div>`;
    p.classList.remove('hidden');
}
function markAllRead() { myNotifs().forEach(n => n.read = true); render(); }
document.addEventListener('click', e => { const p = $('notif-panel'); if (p && !p.classList.contains('hidden') && !e.target.closest('#notif-panel') && !e.target.closest('[title="Notificações"]')) p.classList.add('hidden'); });

/* =====================================================================
   RF15 — COMPONENTES DE STATUS
   ===================================================================== */
function statusFlow(p) {
    const s = p.status;
    const stages = [
        s === 'Rascunho' ? 'Rascunho' : 'Rascunho',
        s === 'Reenviado' ? 'Reenviado' : 'Enviado',
        s === 'Devolvido para correção' ? 'Devolvido' : 'Em análise',
        s === 'Rejeitado' ? 'Rejeitado' : 'Aprovado'
    ];
    const idx = { 'Rascunho': 0, 'Enviado': 1, 'Reenviado': 1, 'Em análise': 2, 'Devolvido para correção': 2, 'Rejeitado': 3, 'Aprovado': 3 }[s];
    const bad = s === 'Rejeitado' || s === 'Devolvido para correção';
    return `<div class="flex items-center gap-1 flex-wrap">${stages.map((label, i) => {
        const done = i < idx || (i === idx && s === 'Aprovado');
        const cur = i === idx && !done;
        const cls = done ? 'bg-emerald-500 text-white border-emerald-500' : cur ? (bad ? 'bg-red-500 text-white border-red-500' : 'bg-senai-orange text-white border-senai-orange') : 'bg-white text-gray-400 border-gray-300';
        return `<span class="px-2.5 py-1 rounded-full border text-[10px] font-extrabold ${cls}">${label}</span>${i < 3 ? '<span class="text-gray-300 text-xs">→</span>' : ''}`;
    }).join('')}</div>`;
}
function statusLegend() {
    return `<details class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4"><summary class="text-xs font-bold text-senai-blue cursor-pointer flex items-center gap-2 inline-flex">${ic('info', 'w-4 h-4 text-senai-orange')} Legenda de status do plano <span class="text-[10px] bg-blue-100 text-senai-blue px-2 py-0.5 rounded-full">RF15</span></summary>
        <div class="grid sm:grid-cols-2 gap-2 mt-3">${Object.keys(STATUS).map(s => `<div class="flex items-start gap-2 text-[11px]">${statusBadge(s)}<span class="text-senai-subtext pt-0.5">${STATUS[s].d}</span></div>`).join('')}</div></details>`;
}
function feedbackBox(p) {
    const f = p.feedback; if (!f) return '';
    const t = { reject: 'Plano rejeitado', return: 'Devolvido para correção', alt: 'Alteração autorizada' }[f.kind];
    return `<div class="p-3.5 rounded-xl border border-red-200 bg-red-50 text-xs space-y-1"><div class="font-extrabold text-red-700 flex items-center gap-1.5">${ic('message-square-warning', 'w-4 h-4')} Feedback do setor pedagógico • ${t}</div><div class="text-red-800 whitespace-pre-line leading-relaxed">${esc(f.text)}</div><div class="text-[10px] text-red-500">${esc(f.by)} • ${f.when}</div></div>`;
}
function altBox(p) {
    const a = p.alt; if (!a) return '';
    const m = { pendente: ['bg-amber-50 border-amber-200 text-amber-800', 'Solicitação de alteração pendente'], autorizada: ['bg-emerald-50 border-emerald-200 text-emerald-800', 'Solicitação de alteração autorizada'], negada: ['bg-gray-50 border-gray-300 text-gray-700', 'Solicitação de alteração negada'] }[a.state];
    return `<div class="p-3.5 rounded-xl border ${m[0]} text-xs space-y-1"><div class="font-extrabold flex items-center gap-1.5">${ic('pencil-line', 'w-4 h-4')} ${m[1]}</div><div class="whitespace-pre-line">${esc(a.text)}</div><div class="text-[10px] opacity-70">${esc(a.by)} • ${a.when}</div>${a.resp ? `<div class="pt-1 border-t border-current/20"><strong>Resposta:</strong> ${esc(a.resp)} <span class="text-[10px] opacity-70">(${esc(a.respBy)} • ${a.respWhen})</span></div>` : ''}</div>`;
}

/* =====================================================================
   PAINÉIS
   ===================================================================== */
function visiblePlans() {
    const u = state.user;
    if (u.role === 'teacher') return plans.filter(p => p.teacherId === u.id);
    if (u.role === 'student') return plans.filter(p => p.status === 'Aprovado');
    return plans;
}
const count = (arr, ...s) => arr.filter(p => s.includes(p.status)).length;
const statCard = (icon, color, label, value) => `
    <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg ${color} flex items-center justify-center shrink-0">${ic(icon, 'w-5 h-5')}</div>
        <div><div class="text-[11px] text-senai-subtext font-semibold">${label}</div><div class="text-lg font-black text-senai-text">${value}</div></div></div>`;
const isEditable = p => ['Rascunho', 'Devolvido para correção'].includes(p.status);
const canRequestAlt = p => ['Enviado', 'Em análise', 'Reenviado', 'Aprovado'].includes(p.status) && !(p.alt && p.alt.state === 'pendente');

function viewDashboard() {
    const u = state.user, mine = visiblePlans();
    const hero = (sub, extra = '') => `
        <div class="bg-gradient-to-r from-senai-blue to-senai-darkblue rounded-2xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div class="space-y-1">
                <div class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-senai-orange text-white text-[10px] font-extrabold uppercase tracking-wider">${ic('shield-check', 'w-3 h-3')} Perfil Ativo • ${ROLES[u.role].short}</div>
                <h2 class="text-2xl font-black tracking-tight">Bem-vindo, ${esc(u.name)}!</h2>
                <p class="text-xs text-blue-100 font-light">${sub}</p>
            </div>${extra}</div>`;

    if (u.role === 'teacher') {
        const myUcs = UCS.filter(x => x.teacher === u.id);
        const rows = myUcs.flatMap(uc => uc.turmas.map(t => {
            const p = mine.find(x => x.ucId === uc.id && x.turma === t && x.semestre === '2026.2');
            if (!p) return `<div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-dashed border-orange-300 bg-orange-50/50">
                <div><div class="text-xs font-bold text-senai-text">${uc.name} <span class="text-senai-subtext font-medium">• ${t}</span></div><div class="text-[11px] text-senai-subtext">${uc.modulo} • ${uc.hours}h • <span class="text-senai-orange font-bold">Plano ainda não iniciado</span></div></div>
                <button onclick="startNew('${uc.id}','${t}')" class="px-3 py-1.5 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold flex items-center gap-1.5">${ic('plus', 'w-3.5 h-3.5')} Criar plano</button></div>`;
            const hasFb = p.feedback && ['Devolvido para correção', 'Rejeitado'].includes(p.status);
            return `<div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border ${hasFb ? 'border-red-200 bg-red-50/40' : 'border-gray-200'}">
                <div><div class="text-xs font-bold text-senai-text">${uc.name} <span class="text-senai-subtext font-medium">• ${p.turma}</span></div><div class="text-[11px] text-senai-subtext">${uc.hours}h • v${p.version} • atualizado em ${p.updated}</div>${hasFb ? '<div class="text-[11px] text-red-600 font-semibold mt-0.5">Você recebeu feedback do setor pedagógico</div>' : ''}</div>
                <div class="flex items-center gap-2">${statusBadge(p.status)}<button onclick="openPlan('${p.id}')" class="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-semibold">${isEditable(p) ? (p.status === 'Devolvido para correção' ? 'Corrigir' : 'Continuar') : (p.status === 'Rejeitado' ? 'Ver feedback' : 'Visualizar')}</button></div></div>`;
        })).join('');
        const days = Math.ceil((new Date(2026, 9, 30, 23, 59) - new Date()) / 86400000);
        const deadline = days >= 0 ? `faltam ${days} dia(s) para o fechamento do semestre 2026.2.` : 'o prazo do semestre 2026.2 já foi encerrado.';
        return `<div class="space-y-5">${hero('Painel do Docente • Elabore, envie e acompanhe o status dos seus planos de ensino')}
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                ${statCard('pencil', 'bg-gray-100 text-gray-600', 'Rascunhos', count(mine, 'Rascunho'))}
                ${statCard('search', 'bg-amber-50 text-amber-600', 'Enviados / em análise', count(mine, 'Enviado', 'Reenviado', 'Em análise'))}
                ${statCard('undo-2', 'bg-red-50 text-red-600', 'Devolvidos / rejeitados', count(mine, 'Devolvido para correção', 'Rejeitado'))}
                ${statCard('check-circle-2', 'bg-emerald-50 text-emerald-600', 'Aprovados', count(mine, 'Aprovado'))}</div>
            <div class="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-center gap-2">${ic('calendar-clock', 'w-4 h-4 shrink-0')}<span><strong>Prazo de entrega:</strong> 30/10/2026 — ${deadline}</span></div>
            <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-3">
                <h3 class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('book-open', 'w-4 h-4 text-senai-orange')} Minhas Unidades Curriculares</h3>${rows}</div>
            ${statusLegend()}</div>`;
    }

    if (u.role === 'student') {
        return `<div class="space-y-5">${hero('Painel do Aluno • Consulte os planos de ensino publicados pela instituição')}
            <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-3">
                <h3 class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('graduation-cap', 'w-4 h-4 text-senai-orange')} Planos publicados</h3>
                ${mine.map(p => `<div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-gray-200"><div><div class="text-xs font-bold">${ucById(p.ucId).name} <span class="text-senai-subtext font-medium">• ${p.turma}</span></div><div class="text-[11px] text-senai-subtext">${userById(p.teacherId).name} • ${ucById(p.ucId).hours}h</div></div><button onclick="viewPlan('${p.id}')" class="px-3 py-1.5 bg-senai-blue text-white rounded-lg text-xs font-bold">Ler plano</button></div>`).join('') || '<p class="text-xs text-gray-400">Nenhum plano publicado.</p>'}</div></div>`;
    }

    // admin / coordenação
    const queue = plans.filter(p => IN_QUEUE.includes(p.status));
    const total = plans.length || 1;
    const bars = Object.keys(STATUS).map(s => { const n = count(plans, s); return `<div class="flex items-center gap-3 text-xs"><div class="w-36 shrink-0 font-semibold text-senai-subtext">${s}</div><div class="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden"><div class="h-full rounded-full ${BAR_COLOR[s]}" style="width:${n / total * 100}%"></div></div><div class="w-6 text-right font-bold">${n}</div></div>`; }).join('');
    const alts = altPending();
    return `<div class="space-y-5">${hero(u.role === 'admin' ? 'Painel do Administrador do Sistema • Gestão Integrada de Planos de Ensino' : 'Painel da Coordenação Pedagógica • Fila de análise e acompanhamento',
        u.role === 'admin' ? `<button onclick="navigate('profiles')" class="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-xs font-bold flex items-center gap-2 shrink-0">${ic('users', 'w-4 h-4')} Visualizar como outro perfil</button>` : '')}
        ${alts.length ? `<div class="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex flex-wrap items-center justify-between gap-2"><span class="flex items-center gap-2">${ic('pencil-line', 'w-4 h-4 shrink-0')}<span><strong>${alts.length} solicitação(ões) de alteração</strong> aguardando resposta do setor pedagógico.</span></span><button onclick="navigate('analysis')" class="px-3 py-1 bg-amber-600 text-white rounded-lg font-bold">Responder</button></div>` : ''}
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            ${statCard('files', 'bg-blue-50 text-senai-blue', 'Planos cadastrados', plans.length)}
            ${statCard('clock', 'bg-amber-50 text-amber-600', 'Aguardando análise', queue.length)}
            ${statCard('undo-2', 'bg-red-50 text-red-600', 'Devolvidos / rejeitados', count(plans, 'Devolvido para correção', 'Rejeitado'))}
            ${statCard('check-circle-2', 'bg-emerald-50 text-emerald-600', 'Aprovados', count(plans, 'Aprovado'))}</div>
        <div class="grid lg:grid-cols-5 gap-5">
            <div class="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-3">
                <div class="flex items-center justify-between"><h3 class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('inbox', 'w-4 h-4 text-senai-orange')} Fila de análise</h3><button onclick="navigate('analysis')" class="text-xs font-bold text-senai-orange">Ver tudo →</button></div>
                ${queue.map(p => `<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-gray-200"><div><div class="text-xs font-bold">${ucById(p.ucId).name} <span class="text-senai-subtext font-medium">• ${p.turma}</span></div><div class="text-[11px] text-senai-subtext">${userById(p.teacherId).name} • v${p.version}</div></div><div class="flex items-center gap-2">${statusBadge(p.status)}<button onclick="openAnalysis('${p.id}')" class="px-3 py-1.5 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold">Analisar</button></div></div>`).join('') || '<p class="text-xs text-gray-400">Nenhum plano pendente.</p>'}</div>
            <div class="lg:col-span-2 space-y-5">
                <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-3"><h3 class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('bar-chart-3', 'w-4 h-4 text-senai-orange')} Planos por status</h3>${bars}</div>
                <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 space-y-2"><h3 class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('activity', 'w-4 h-4 text-senai-orange')} Atividade recente</h3>
                    ${activity.slice(0, 5).map(a => `<div class="text-[11px] border-l-2 border-senai-orange pl-2.5"><div class="font-semibold">${esc(a.what)}</div><div class="text-gray-400">${esc(a.uc)} • ${esc(a.who)} • ${a.when}</div></div>`).join('')}</div>
            </div></div></div>`;
}

/* =====================================================================
   LISTA / CONSULTA DE PLANOS  (RF18 + RF27 busca e filtros)
   ===================================================================== */
function filteredPlans() {
    const f = state.filters, q = f.q.trim().toLowerCase();
    return visiblePlans().filter(p => {
        const uc = ucById(p.ucId), t = userById(p.teacherId);
        return (!f.status || p.status === f.status) && (!f.teacher || p.teacherId === f.teacher) && (!f.uc || p.ucId === f.uc)
            && (!f.curso || (uc && uc.curso === f.curso)) && (!f.turma || p.turma === f.turma) && (!f.semestre || p.semestre === f.semestre)
            && (!q || `${uc ? uc.name : ''} ${t.name} ${p.turma} ${uc ? uc.curso : ''} ${p.status}`.toLowerCase().includes(q));
    });
}
function setFilter(k, v) {
    state.filters[k] = v;
    const t = $('plans-body'); if (t) { t.innerHTML = plansRows(); }
    const c = $('plans-count'); if (c) c.textContent = resultText(); refreshIcons();
}
function clearFilters() { resetFilters(); $('view').innerHTML = viewPlans(); refreshIcons(); }
const resultText = () => { const n = filteredPlans().length, t = visiblePlans().length; return `${n} de ${t} plano(s) exibido(s)`; };
function rowActions(p) {
    const u = state.user; const btn = (fn, txt, cls) => `<button onclick="${fn}('${p.id}')" class="px-3 py-1.5 rounded-md font-bold ${cls}">${txt}</button>`;
    if (u.role === 'teacher') {
        if (p.status === 'Rascunho') return btn('openPlan', 'Editar', 'bg-senai-blue text-white');
        if (p.status === 'Devolvido para correção') return btn('openPlan', 'Corrigir', 'bg-senai-orange text-white');
        if (p.status === 'Rejeitado') return btn('viewPlan', 'Ver feedback', 'bg-red-600 text-white');
        return `<div class="flex flex-wrap gap-1.5 justify-end">${btn('viewPlan', 'Visualizar', 'border border-gray-300 font-semibold hover:bg-gray-50')}${canRequestAlt(p) ? btn('askAlt', 'Solicitar alteração', 'border border-senai-orange text-senai-orange hover:bg-orange-50') : ''}</div>`;
    }
    if (['admin', 'coordinator'].includes(u.role) && IN_QUEUE.includes(p.status)) return btn('openAnalysis', 'Analisar', 'bg-senai-orange text-white');
    return btn('viewPlan', 'Visualizar', 'border border-gray-300 font-semibold hover:bg-gray-50');
}
function plansRows() {
    const list = filteredPlans();
    if (!list.length) return `<tr><td colspan="7" class="text-center text-gray-400 py-8">Nenhum plano encontrado com os filtros aplicados.</td></tr>`;
    return list.map(p => {
        const uc = ucById(p.ucId);
        return `<tr><td><div class="font-bold">${uc ? uc.name : '<em class="text-gray-400">Sem unidade</em>'}${p.alt && p.alt.state === 'pendente' ? ' <span class="text-[9px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-extrabold">ALTERAÇÃO SOLICITADA</span>' : ''}</div><div class="text-[11px] text-senai-subtext font-medium">${p.dataPlano ? 'Plano elaborado em ' + fmtDate(p.dataPlano) : 'Data do plano não informada'}</div></td><td class="whitespace-nowrap">${p.turma || '—'}</td><td>${esc(userById(p.teacherId).name)}</td><td>${p.semestre || '—'}</td><td>${statusBadge(p.status)}</td><td>v${p.version}</td><td class="text-right">${rowActions(p)}</td></tr>`;
    }).join('');
}
function viewPlans() {
    const u = state.user, f = state.filters, vp = visiblePlans();
    const sel = (key, lbl, opts) => `<div><label class="lbl !text-[10px]">${lbl}</label><select class="field" onchange="setFilter('${key}',this.value)"><option value="">Todos</option>${opts.map(([v, t]) => `<option value="${esc(v)}" ${f[key] === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`;
    const teachers = uniq(vp.map(p => p.teacherId)).map(id => [id, userById(id).name]);
    const ucs = uniq(vp.map(p => p.ucId)).map(id => [id, ucById(id).name]);
    const cursos = uniq(vp.map(p => ucById(p.ucId) && ucById(p.ucId).curso)).map(c => [c, c]);
    const turmas = uniq(vp.map(p => p.turma)).map(t => [t, t]);
    const sems = uniq(vp.map(p => p.semestre)).map(s => [s, s]);
    return `<div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div><h2 class="text-xl font-black text-senai-blue">${u.role === 'teacher' ? 'Meus Planos de Ensino' : u.role === 'student' ? 'Planos Publicados' : 'Planos de Ensino'}</h2><p class="text-xs text-senai-subtext">Consulta, busca e filtros conforme as permissões do seu perfil</p></div>
            ${u.role === 'teacher' ? `<button onclick="startNew()" class="px-4 py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold shadow flex items-center gap-1.5">${ic('plus', 'w-4 h-4')} Novo plano</button>` : ''}</div>
        <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 space-y-3">
            <div class="flex items-center justify-between gap-2"><div class="text-xs font-bold text-senai-blue flex items-center gap-2">${ic('filter', 'w-4 h-4 text-senai-orange')} Busca e filtros <span class="text-[10px] bg-blue-100 text-senai-blue px-2 py-0.5 rounded-full">RF27</span></div><button onclick="clearFilters()" class="text-xs font-bold text-senai-orange flex items-center gap-1">${ic('x-circle', 'w-3.5 h-3.5')} Limpar filtros</button></div>
            <div class="relative">${ic('search', 'w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400')}<input class="field pl-10" placeholder="Busca livre: unidade, professor, curso, turma ou status" value="${esc(f.q)}" oninput="setFilter('q',this.value)"></div>
            <div class="grid grid-cols-[repeat(auto-fit,minmax(21rem,1fr))] gap-3">
                ${u.role !== 'teacher' ? sel('teacher', 'Professor', teachers) : ''}
                ${sel('uc', 'Unidade curricular', ucs)}${sel('curso', 'Curso', cursos)}${sel('turma', 'Turma', turmas)}${sel('semestre', 'Semestre', sems)}
                ${u.role !== 'student' ? sel('status', 'Status', Object.keys(STATUS).map(s => [s, s])) : ''}</div>
            <div id="plans-count" class="text-[11px] text-senai-subtext font-semibold">${resultText()}</div></div>
        <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-x-auto"><table class="tbl w-full min-w-[760px]"><thead><tr><th>Unidade Curricular</th><th>Turma</th><th>Professor</th><th>Semestre</th><th>Status</th><th>Versão</th><th></th></tr></thead><tbody id="plans-body">${plansRows()}</tbody></table></div>
        ${statusLegend()}</div>`;
}
function openPlan(id) { const p = plans.find(x => x.id === id); if (state.user.role === 'teacher' && isEditable(p)) openEditor(id); else viewPlan(id); }

/* =====================================================================
   VISUALIZAÇÃO DO PLANO — layout idêntico ao Plano de Curso SENAI Goiás
   ===================================================================== */
const isBibHead = l => /^(bibliografia\s+)?(b[áa]sica|complementar)\s*:?$/i.test(String(l).trim());
function planDocHTML(p) {
    const uc = ucById(p.ucId);
    const ul = a => a.length ? `<ul class="doc-list">${a.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : '<span class="text-gray-400">—</span>';
    const row = (k, v) => `<div class="grid grid-cols-1 sm:grid-cols-[13rem_minmax(0,1fr)] border-b border-gray-300 last:border-0"><div class="bg-senai-lightblue px-4 py-3 text-[11px] font-extrabold uppercase tracking-wide text-senai-blue">${k}</div><div class="px-4 py-3 text-sm leading-relaxed min-w-0">${v}</div></div>`;
    const head = t => `<div class="bg-senai-blue text-white text-xs font-extrabold uppercase tracking-wide px-4 py-2.5">${t}</div>`;
    const sub = (t, body) => `<div><div class="text-[11px] font-extrabold uppercase tracking-wider text-senai-orange mb-1.5">${t}</div>${body}</div>`;
    const grp = (t, k) => `<div><div class="font-bold text-sm mb-1">${t}</div>${ul(pickedNames(p, k))}</div>`;
    const core = { ambientes: 1, equipamentos: 1, materiais: 1, software: 1 };
    const resRows = RES_CATS.map(c => {
        const names = pickedNames(p, c.k);
        if (!names.length && !core[c.k]) return '';
        return row(c.t, names.length ? ul(names) : `<span class="text-gray-500">${c.k === 'software' ? 'Não se aplica' : '—'}</span>`);
    }).join('');
    const bib = lines(p.bibliografia).map(l => isBibHead(l)
        ? `<div class="font-extrabold text-senai-blue mt-3 first:mt-0 mb-1">${esc(l.replace(/:$/, ''))}</div>`
        : `<div class="mb-2">${esc(l)}</div>`).join('') || '<span class="text-gray-400">—</span>';
    return `<div class="border border-gray-300 rounded-xl overflow-hidden text-senai-text">
        <div class="bg-white px-4 py-3 border-b border-gray-300 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-bold text-senai-blue">${IES}</span><span class="text-sm font-black text-senai-orange">${uc ? uc.modulo : 'MÓDULO'}</span></div>
        ${row('Perfil Profissional', uc ? perfilOf(uc) : '—')}
        ${row('Unidade Curricular', uc ? `<strong>${esc(uc.name)}</strong>` : '—')}
        ${row('Carga Horária', uc ? uc.hours + ' horas' : '—')}
        ${row('Unidades de Competência', uc ? uc.comp : '—')}
        ${row('Objetivo Geral', uc ? esc(uc.objetivo) : '—')}
        ${row('Data do Plano de Ensino', p.dataPlano ? `<strong>${fmtDate(p.dataPlano)}</strong> <span class="text-senai-subtext">• ${longDate(p.dataPlano)}</span>` : '—')}
        ${head('Conteúdos Formativos')}
        <div class="grid md:grid-cols-2 gap-0 md:divide-x divide-gray-300 border-b border-gray-300">
            <div class="p-4 space-y-4 text-sm min-w-0">
                <div class="text-xs font-extrabold uppercase text-senai-blue">Fundamentos Técnicos e Científicos</div>
                ${sub('Capacidades Técnicas', ul(pickedNames(p, 'capTec')))}
                ${sub('Capacidades Sociais, Organizativas e Metodológicas', `<div class="space-y-3">${grp('Sociais', 'capSoc')}${grp('Organizativas', 'capOrg')}${grp('Metodológicas', 'capMet')}</div>`)}</div>
            <div class="p-4 space-y-4 text-sm min-w-0"><div class="text-xs font-extrabold uppercase text-senai-blue">Conhecimentos</div>${ul(pickedNames(p, 'conhecimentos'))}</div></div>
        ${head('Ambientes pedagógicos, com relação de equipamentos, máquinas, ferramentas, instrumentos e materiais')}
        ${resRows}
        ${head('Bibliografia')}
        <div class="px-4 py-3 text-sm leading-relaxed min-w-0">${bib}</div></div>
        <div class="text-[11px] text-gray-500 mt-2">Vínculo no SyncClass: ${esc(userById(p.teacherId).name)} • Turma ${p.turma || '—'} • Semestre ${p.semestre || '—'} • Plano elaborado em ${fmtDate(p.dataPlano)}</div>`;
}

function historyHTML(p) {
    return `<div class="space-y-2">${p.history.map(h => `<div class="text-[11px] border-l-2 border-senai-blue pl-2.5"><div class="font-semibold">${esc(h.what)}</div><div class="text-gray-400">${esc(h.who)} • ${h.when}</div>${h.note ? `<div class="mt-0.5 text-senai-subtext italic whitespace-pre-line">“${esc(h.note)}”</div>` : ''}</div>`).join('') || '<p class="text-xs text-gray-400">Sem registros.</p>'}</div>`;
}
function viewPlan(id) {
    const p = plans.find(x => x.id === id), u = state.user;
    const mine = u.role === 'teacher' && p.teacherId === u.id, staff = ['admin', 'coordinator'].includes(u.role), stu = u.role === 'student';
    const showFb = !stu && p.feedback && (['Devolvido para correção', 'Rejeitado'].includes(p.status) || (p.status === 'Rascunho' && p.feedback.kind === 'reject'));
    let actions = '';
    if (mine && canRequestAlt(p)) actions += `<button onclick="askAlt('${p.id}')" class="px-3.5 py-2 border border-senai-orange text-senai-orange hover:bg-orange-50 rounded-lg text-xs font-bold flex items-center gap-1.5">${ic('pencil-line', 'w-4 h-4')} Solicitar alteração</button>`;
    if (mine && p.status === 'Rejeitado') actions += `<button onclick="startNewVersion('${p.id}')" class="px-3.5 py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold flex items-center gap-1.5">${ic('file-plus-2', 'w-4 h-4')} Iniciar nova versão</button>`;
    if (staff && p.alt && p.alt.state === 'pendente') actions += `<button onclick="askAltAnswer('${p.id}',false)" class="px-3.5 py-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold">Negar solicitação</button><button onclick="askAltAnswer('${p.id}',true)" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold">Autorizar alteração</button>`;
    openModal(`<div class="flex items-start justify-between gap-3 mb-4"><div class="space-y-2"><h3 class="font-black text-senai-blue text-base">Plano de Ensino • v${p.version}</h3><div class="flex flex-wrap items-center gap-2">${statusBadge(p.status)}</div>${stu ? '' : statusFlow(p)}</div><button onclick="closeModal()" class="w-8 h-8 shrink-0 rounded-lg hover:bg-gray-100 flex items-center justify-center">${ic('x', 'w-4 h-4')}</button></div>
        <div class="space-y-3 mb-4">${showFb ? feedbackBox(p) : ''}${!stu && p.alt ? altBox(p) : ''}</div>
        ${planDocHTML(p)}
        ${stu ? '' : `<div class="mt-5 pt-4 border-t border-gray-100"><div class="text-[10px] font-extrabold uppercase tracking-wider text-senai-orange mb-2">Histórico</div>${historyHTML(p)}</div>`}
        <div class="mt-5 pt-4 border-t border-gray-100 flex flex-wrap justify-end gap-2">${actions}<button onclick="closeModal()" class="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-bold">Fechar</button></div>`, 'max-w-6xl');
}

/* =====================================================================
   REGRAS DE VALIDAÇÃO / PADRONIZAÇÃO  (RF04, RF05)
   ===================================================================== */
const bibRefs = p => lines(p.bibliografia).filter(l => !isBibHead(l));
const SELREQ = {
    capTec: 'Capacidades técnicas', capSoc: 'Capacidades sociais', capOrg: 'Capacidades organizativas', capMet: 'Capacidades metodológicas',
    conhecimentos: 'Conhecimentos (fundamentos técnicos e científicos)', ambientes: 'Ambientes pedagógicos', equipamentos: 'Equipamentos', materiais: 'Material didático'
};
const RULES = {
    ucId: { label: 'Unidade curricular', check: p => {
        if (!p.ucId) return 'Selecione a unidade curricular.';
        if (p.turma && p.semestre && plans.some(q => q !== p && q.ucId === p.ucId && q.turma === p.turma && q.semestre === p.semestre)) return 'Já existe um plano para esta unidade, turma e semestre.';
        return '';
    } },
    turma: { label: 'Turma', check: p => p.turma ? '' : 'Selecione a turma.' },
    semestre: { label: 'Semestre letivo', check: p => p.semestre ? '' : 'Selecione o semestre.' },
    dataPlano: { label: 'Data do plano de ensino', check: p => {
        if (!p.dataPlano) return 'Informe a data em que o plano de ensino foi elaborado.';
        if (!ISO_RE.test(p.dataPlano)) return 'Data inválida.';
        if (p.dataPlano > todayISO()) return 'A data do plano não pode ser futura.';
        if (p.dataPlano < '2020-01-01') return 'Informe uma data válida (a partir de 2020).';
        return '';
    } }
};
Object.entries(SELREQ).forEach(([k, label]) => {
    RULES[k] = { label: `${label} (mín. 1 item)`, check: p => (p.sel[k] || []).length >= 1 ? '' : 'Marque ao menos 1 item aplicável.' };
});
RULES.bibliografia = { label: 'Bibliografia (mín. 2 referências)', check: p => bibRefs(p).length >= 2 ? '' : 'Informe ao menos 2 referências, uma por linha.' };
const STEPS = [
    { title: 'Identificação', icon: 'link', keys: ['ucId', 'turma', 'semestre', 'dataPlano'] },
    { title: 'Conteúdos Formativos', icon: 'book-open', keys: ['capTec', 'capSoc', 'capOrg', 'capMet', 'conhecimentos'] },
    { title: 'Ambientes e Recursos', icon: 'library', keys: ['ambientes', 'equipamentos', 'materiais'] },
    { title: 'Bibliografia', icon: 'book-marked', keys: ['bibliografia'] },
    { title: 'Revisão e Envio', icon: 'send', keys: [] }
];
const allKeys = Object.keys(RULES);
const planErrors = p => allKeys.filter(k => RULES[k].check(p));
const completeness = p => Math.round((allKeys.length - planErrors(p).length) / allKeys.length * 100);

/* =====================================================================
   EDITOR EM ETAPAS (RF03, RF04, RF05, RF06, RF07)
   ===================================================================== */
let ed = null;
function startNew(ucId, turma) {
    const p = newPlanObj(state.user.id); if (ucId) { p.ucId = ucId; p.turma = turma || ucById(ucId).turmas[0]; p.semestre = '2026.2'; }
    ed = { plan: p, isNew: true, step: 0, showErrors: false, touched: new Set() }; state.route = 'editor'; render();
}
function openEditor(id) { ed = { plan: plans.find(p => p.id === id), isNew: false, step: 0, showErrors: false, touched: new Set() }; state.route = 'editor'; render(); }
function persist() { if (!plans.includes(ed.plan)) { plans.push(ed.plan); addHistory(ed.plan, state.user.name, 'Rascunho criado (v0.1)'); } ed.plan.updated = nowStr(); }

function viewEditor() {
    if (!ed) return viewDenied();
    const p = ed.plan; const ro = !isEditable(p);
    const showFb = p.feedback && (p.status === 'Devolvido para correção' || (p.status === 'Rascunho' && p.feedback.kind === 'reject'));
    return `<div class="space-y-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
            <div><button onclick="leaveEditor()" class="text-xs font-bold text-senai-orange flex items-center gap-1 mb-1">${ic('arrow-left', 'w-3.5 h-3.5')} Voltar aos planos</button>
                <h2 class="text-xl font-black text-senai-blue">${ed.isNew ? 'Novo Plano de Ensino' : 'Plano de Ensino'}</h2>
                <div class="flex items-center gap-2 mt-1">${statusBadge(p.status)}<span class="text-[11px] text-senai-subtext">v${p.version}</span><span id="save-state" class="text-[11px] text-gray-400"></span></div></div>
            <div class="flex items-center gap-3">
                <div class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-senai-lightblue text-senai-blue rounded-lg text-[11px] font-bold">${ic('file-badge', 'w-3.5 h-3.5')} Modelo Padrão SENAI Goiás</div>
                <div class="relative w-14 h-14"><svg viewBox="0 0 36 36" class="w-14 h-14 -rotate-90"><circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" stroke-width="3"/><circle id="ring" cx="18" cy="18" r="15.5" fill="none" stroke="#E35205" stroke-width="3" stroke-linecap="round" stroke-dasharray="97.4" stroke-dashoffset="97.4" style="transition:stroke-dashoffset .4s"/></svg><div id="ring-txt" class="absolute inset-0 flex items-center justify-center text-[11px] font-black text-senai-blue">0%</div></div></div></div>
        ${showFb ? feedbackBox(p) : ''}
        <div id="stepper" class="bg-white rounded-2xl border border-gray-200 p-3 grid grid-cols-2 sm:grid-cols-5 gap-2"></div>
        <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-6"><div id="step-content" class="space-y-4">${stepContent()}</div>
            <div class="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-gray-100">
                <button onclick="goStep(${ed.step - 1})" class="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${ed.step === 0 ? 'invisible' : ''}">${ic('arrow-left', 'w-4 h-4')} Voltar</button>
                <div class="flex flex-wrap gap-2">
                    ${!ro ? `<button onclick="fillDemo()" class="px-3 py-2 border border-dashed border-gray-300 text-gray-500 hover:text-senai-blue hover:border-senai-blue rounded-lg text-xs font-semibold flex items-center gap-1.5" title="Dados de teste para apresentação">${ic('wand-2', 'w-4 h-4')} Preencher exemplo</button>
                    <button onclick="saveDraft()" class="px-4 py-2 border border-senai-blue text-senai-blue hover:bg-senai-lightblue rounded-lg text-xs font-bold flex items-center gap-1.5">${ic('save', 'w-4 h-4')} Salvar rascunho</button>` : ''}
                    ${ed.step < 4 ? `<button onclick="goStep(${ed.step + 1}, true)" class="px-4 py-2 bg-senai-blue hover:bg-senai-darkblue text-white rounded-lg text-xs font-bold flex items-center gap-1.5">Próxima etapa ${ic('arrow-right', 'w-4 h-4')}</button>` : (!ro ? `<button onclick="trySend()" class="px-5 py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold shadow flex items-center gap-1.5">${ic('send', 'w-4 h-4')} ${p.status === 'Devolvido para correção' ? 'Reenviar para avaliação' : 'Enviar para avaliação'}</button>` : '')}
                </div></div></div></div>`;
}
function leaveEditor() { if (ed && !plans.includes(ed.plan)) { const p = ed.plan; if (p.ucId) { persist(); toast('Rascunho salvo automaticamente.', 'info'); } } ed = null; navigate('plans'); }
function saveDraft() { persist(); const p = ed.plan; addHistory(p, state.user.name, `Rascunho salvo (v${p.version})`); $('save-state').textContent = '• salvo às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); toast('Rascunho salvo com sucesso!', 'success'); }
function goStep(n, validate) {
    if (validate) { ed.showErrors = STEPS[ed.step].keys.some(k => RULES[k].check(ed.plan)); if (ed.showErrors) toast('Existem campos obrigatórios pendentes nesta etapa. Você pode avançar, mas o envio exigirá a correção.', 'warn'); }
    ed.step = Math.max(0, Math.min(4, n)); if (!plans.includes(ed.plan) && ed.plan.ucId) persist();
    $('view').innerHTML = viewEditor(); updateProgress(); afterStep(); refreshIcons(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function updateProgress() {
    const p = ed.plan; const pct = completeness(p);
    const ring = $('ring'); if (ring) { ring.style.strokeDashoffset = 97.4 * (1 - pct / 100); $('ring-txt').textContent = pct + '%'; }
    const st = $('stepper'); if (!st) return;
    st.innerHTML = STEPS.map((s, i) => {
        const bad = s.keys.filter(k => RULES[k].check(p)).length; const done = s.keys.length && !bad; const cur = i === ed.step;
        const reviewDone = i === 4 && !planErrors(p).length;
        const st_ = (done || reviewDone) ? 'ok' : (bad && (ed.showErrors || ed.touched.size) && s.keys.some(k => ed.touched.has(k)) ? 'err' : '');
        const cls = cur ? 'border-senai-orange bg-orange-50' : 'border-gray-200 hover:bg-gray-50';
        const dot = st_ === 'ok' ? 'bg-emerald-500 text-white' : st_ === 'err' ? 'bg-red-500 text-white' : cur ? 'bg-senai-orange text-white' : 'bg-gray-200 text-gray-600';
        return `<button onclick="goStep(${i})" class="flex items-center gap-2 p-2 rounded-xl border ${cls} text-left transition"><span class="w-7 h-7 rounded-full ${dot} flex items-center justify-center text-[11px] font-black shrink-0">${st_ === 'ok' ? ic('check', 'w-3.5 h-3.5') : st_ === 'err' ? ic('alert-circle', 'w-3.5 h-3.5') : i + 1}</span><span class="text-[11px] font-bold leading-tight ${cur ? 'text-senai-orange' : 'text-senai-text'}">${s.title}</span></button>`;
    }).join(''); refreshIcons();
}

/* Campos */
function touch(k) { ed.touched.add(k); updateFieldUI(k); updateProgress(); }
function onField(k, v) { ed.plan[k] = v; updateFieldUI(k); updateProgress(); }
function updateFieldUI(k) {
    if (!RULES[k] && !SEL_KEYS.includes(k)) return;
    const msg = RULES[k] ? RULES[k].check(ed.plan) : ''; const show = ed.touched.has(k) || ed.showErrors;
    const e = $('err-' + k); if (e) e.textContent = show ? msg : '';
    const f = $('f-' + k);
    if (f && f.tagName !== 'SELECT') { f.classList.toggle('err', show && !!msg); f.classList.toggle('ok', !msg && (ed.plan[k] || '').length > 0); }
    const g = $('grp-' + k); if (g) g.classList.toggle('bad', show && !!msg);
    const c = $('cnt-' + k);
    if (c) {
        if (SEL_KEYS.includes(k)) { const tot = groupItems(k, ucById(ed.plan.ucId)).length, n = ed.plan.sel[k].length; c.textContent = `${n} de ${tot} marcado(s)`; c.className = 'ck-count' + (n > 0 ? ' done' : ''); }
        else if (k === 'bibliografia') { const n = bibRefs(ed.plan).length; c.textContent = `${n} referência(s)`; c.className = 'ck-count' + (n >= 2 ? ' done' : ''); }
    }
    if (k === 'dataPlano') { const h = $('dp-long'); if (h) h.textContent = longDate(ed.plan.dataPlano); }
}
function rerenderStep() { $('step-content').innerHTML = stepContent(); afterStep(); updateProgress(); refreshIcons(); }
function afterStep() { STEPS[ed.step].keys.forEach(updateFieldUI); SEL_KEYS.forEach(k => { if ($('cnt-' + k)) updateFieldUI(k); }); }
function onSelect(k, v) { ed.plan[k] = v; if (k === 'ucId') { ed.plan.turma = ''; ed.plan.sel = emptySel(); } ed.touched.add(k); rerenderStep(); }
function useToday() { ed.plan.dataPlano = todayISO(); const i = $('f-dataPlano'); if (i) i.value = ed.plan.dataPlano; touch('dataPlano'); }
function insertBibModel() {
    const t = $('f-bibliografia'); let cur = ed.plan.bibliografia || '';
    if (/básica/i.test(cur) || /complementar/i.test(cur)) { toast('A bibliografia já possui as seções Básica/Complementar.', 'info'); return; }
    ed.plan.bibliografia = (cur ? cur.replace(/\s+$/, '') + '\n' : '') + 'Básica\n\n\nComplementar\n'; t.value = ed.plan.bibliografia; t.focus(); touch('bibliografia');
}

/* Checklist interativo: o professor apenas marca o que se aplica */
function toggleSel(k, id, el) {
    const a = ed.plan.sel[k], i = a.indexOf(id);
    if (el.checked && i < 0) a.push(id);
    if (!el.checked && i >= 0) a.splice(i, 1);
    el.closest('.ck-row').classList.toggle('on', el.checked);
    ed.touched.add(k); updateFieldUI(k); updateProgress();
}
function selAll(k, on) { ed.plan.sel[k] = on ? groupItems(k, ucById(ed.plan.ucId)).map(i => i.id) : []; ed.touched.add(k); rerenderStep(); }
function ckGroup(k, title, o = {}) {
    const p = ed.plan, uc = ucById(p.ucId), ro = !isEditable(p), items = groupItems(k, uc);
    if (!items.length) return '';
    const two = o.cols === 2 ? 'lg:grid-cols-2' : '';
    return `<div class="ck-group" id="grp-${k}">
        <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="min-w-0"><div class="ck-title">${title}${o.req ? ' <span class="text-senai-orange">*</span>' : ''}</div>${o.hint ? `<div class="text-[11px] text-senai-subtext mt-0.5">${o.hint}</div>` : ''}</div>
            <div class="flex flex-wrap items-center gap-2"><span id="cnt-${k}" class="ck-count"></span>${ro ? '' : `<button type="button" class="chip" onclick="selAll('${k}',true)">Marcar todos</button><button type="button" class="chip" onclick="selAll('${k}',false)">Limpar</button>`}</div></div>
        <div class="grid gap-2 ${two}">${items.map(it => { const on = p.sel[k].includes(it.id);
            return `<label class="ck-row ${on ? 'on' : ''} ${ro ? 'off' : ''}"><input type="checkbox" class="ck" ${on ? 'checked' : ''} ${ro ? 'disabled' : ''} onchange="toggleSel('${k}','${it.id}',this)"><span class="ck-text">${esc(it.name)}</span>${it.code ? `<span class="ck-code">${it.code}</span>` : ''}</label>`; }).join('')}</div>
        <div id="err-${k}" class="text-[11px] text-red-600 font-semibold"></div></div>`;
}

function stepContent() {
    const p = ed.plan; const ro = !isEditable(p); const uc = ucById(p.ucId);
    const tag = t => `<span class="text-[10px] bg-blue-100 text-senai-blue px-2 py-0.5 rounded-full">${t}</span>`;
    const needUc = `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex flex-wrap items-center justify-between gap-3"><span class="flex items-center gap-2">${ic('alert-triangle', 'w-5 h-5 shrink-0')} Selecione primeiro a unidade curricular para carregar os itens do plano de curso.</span><button onclick="goStep(0)" class="px-3 py-1.5 bg-amber-600 text-white rounded-lg font-bold">Ir para Identificação</button></div>`;
    if (ed.step === 0) {
        const mine = UCS.filter(x => x.teacher === state.user.id);
        return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('link', 'w-5 h-5 text-senai-orange')} Identificação e Vínculo ${tag('RF06')}</h3>
            <p class="text-xs text-senai-subtext">Os dados de identificação, o objetivo geral e os itens do plano são carregados automaticamente a partir da unidade curricular (Plano de Curso SENAI Goiás). Somente as unidades alocadas a você são exibidas.</p>
            <div class="grid sm:grid-cols-2 gap-4">
                <div><label class="lbl">Professor responsável</label><div class="field !bg-gray-100 flex items-center gap-2 text-gray-600">${ic('user', 'w-4 h-4')} ${esc(userById(p.teacherId).name)}</div></div>
                <div><label class="lbl">Unidade Curricular <span class="text-senai-orange">*</span></label><select id="f-ucId" class="field" onchange="onSelect('ucId',this.value)" onblur="touch('ucId')" ${ro ? 'disabled' : ''}><option value="">Selecione...</option>${mine.map(x => `<option value="${x.id}" ${p.ucId === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select><div id="err-ucId" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
                <div><label class="lbl">Turma <span class="text-senai-orange">*</span></label><select id="f-turma" class="field" onchange="onSelect('turma',this.value)" onblur="touch('turma')" ${ro || !uc ? 'disabled' : ''}><option value="">${uc ? 'Selecione...' : 'Escolha a unidade primeiro'}</option>${uc ? uc.turmas.map(t => `<option ${p.turma === t ? 'selected' : ''}>${t}</option>`).join('') : ''}</select><div id="err-turma" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
                <div><label class="lbl">Semestre / Período letivo <span class="text-senai-orange">*</span></label><select id="f-semestre" class="field" onchange="onSelect('semestre',this.value)" onblur="touch('semestre')" ${ro ? 'disabled' : ''}><option value="">Selecione...</option>${SEMESTRES.map(s => `<option ${p.semestre === s ? 'selected' : ''}>${s}</option>`).join('')}</select><div id="err-semestre" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
                <div class="sm:col-span-2"><label class="lbl" for="f-dataPlano">Data de elaboração do plano de ensino <span class="text-senai-orange">*</span></label>
                    <div class="flex flex-wrap items-center gap-3"><input type="date" id="f-dataPlano" class="field !w-auto min-w-[14rem]" value="${esc(p.dataPlano)}" max="${todayISO()}" oninput="onField('dataPlano',this.value)" onchange="onField('dataPlano',this.value)" onblur="touch('dataPlano')" ${ro ? 'disabled' : ''}>
                        ${ro ? '' : `<button type="button" class="chip" onclick="useToday()">${ic('calendar-check', 'w-4 h-4 inline -mt-0.5')} Usar a data de hoje</button>`}
                        <span id="dp-long" class="text-xs text-senai-subtext font-semibold"></span></div>
                    <div id="err-dataPlano" class="text-[11px] text-red-600 font-semibold mt-1"></div><p class="text-[11px] text-senai-subtext mt-1">Informe o dia em que este plano de ensino foi elaborado. A data é exibida no plano e no histórico de análise.</p></div></div>
            ${uc ? `<div class="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-orange-50 border border-blue-200 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div><div class="text-[10px] font-bold uppercase text-senai-subtext">Módulo</div><div class="font-bold text-senai-blue">${uc.modulo}</div></div>
                <div class="col-span-2"><div class="text-[10px] font-bold uppercase text-senai-subtext">Perfil Profissional</div><div class="font-bold text-senai-blue">${perfilOf(uc)}</div></div>
                <div><div class="text-[10px] font-bold uppercase text-senai-subtext">Carga horária</div><div class="font-bold text-senai-blue">${uc.hours} horas</div></div>
                <div><div class="text-[10px] font-bold uppercase text-senai-subtext">Unidade de Competência</div><div class="font-bold text-senai-blue">${uc.comp}</div></div></div>
            <div class="p-4 rounded-xl border border-blue-200 bg-senai-lightblue/60"><div class="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-senai-blue">${ic('lock', 'w-4 h-4')} Objetivo Geral • padronizado, preenchido automaticamente</div><p class="mt-1.5 text-sm leading-relaxed">${esc(uc.objetivo)}</p></div>` : ''}`;
    }
    if (ed.step === 1) {
        if (!uc) return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('book-open', 'w-5 h-5 text-senai-orange')} Conteúdos Formativos ${tag('RF03 • RF05')}</h3>${needUc}`;
        return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('book-open', 'w-5 h-5 text-senai-orange')} Conteúdos Formativos ${tag('RF03 • RF05')}</h3>
            <p class="text-xs text-senai-subtext">Questionário rápido: <strong>marque apenas os itens que serão trabalhados</strong> nesta turma. Todas as opções vêm do Plano de Curso de <strong>${esc(uc.name)}</strong>, sem necessidade de digitação.</p>
            <div class="grid xl:grid-cols-2 gap-5 items-start">
                <div class="space-y-4 min-w-0"><div class="text-xs font-extrabold uppercase tracking-wider text-senai-orange">Fundamentos Técnicos e Científicos</div>
                    ${ckGroup('capTec', 'Capacidades Técnicas', { req: 1 })}
                    ${ckGroup('capSoc', 'Capacidades Sociais', { req: 1 })}
                    ${ckGroup('capOrg', 'Capacidades Organizativas', { req: 1 })}
                    ${ckGroup('capMet', 'Capacidades Metodológicas', { req: 1 })}</div>
                <div class="space-y-4 min-w-0"><div class="text-xs font-extrabold uppercase tracking-wider text-senai-orange">Conhecimentos</div>
                    ${ckGroup('conhecimentos', 'Conhecimentos', { req: 1 })}</div></div>`;
    }
    if (ed.step === 2) {
        if (!uc) return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('library', 'w-5 h-5 text-senai-orange')} Ambientes Pedagógicos e Recursos ${tag('RF03 • RF04')}</h3>${needUc}`;
        const req = { ambientes: 1, equipamentos: 1, materiais: 1 };
        return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('library', 'w-5 h-5 text-senai-orange')} Ambientes Pedagógicos e Recursos ${tag('RF03 • RF04')}</h3>
            <p class="text-xs text-senai-subtext">Marque os ambientes, equipamentos, máquinas, ferramentas, instrumentos e materiais <strong>já cadastrados no SyncClass</strong> para o curso de ${esc(uc.curso)}. O código ao lado de cada item é o do cadastro institucional de recursos.</p>
            ${RES_CATS.map(c => ckGroup(c.k, c.t, { cols: 2, req: req[c.k] })).join('')}
            <p class="text-[11px] text-senai-subtext p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-start gap-2">${ic('info', 'w-4 h-4 shrink-0 mt-0.5 text-senai-blue')} Não encontrou um recurso necessário? Solicite o cadastro ao Administrador do Sistema para que ele fique disponível para todos os planos.</p>`;
    }
    if (ed.step === 3) return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('book-marked', 'w-5 h-5 text-senai-orange')} Bibliografia ${tag('RF03 • RF04')}</h3>
        <div><div class="flex flex-wrap items-center justify-between gap-2 mb-1"><label class="lbl !mb-0" for="f-bibliografia">Bibliografia <span class="text-senai-orange">*</span></label>${ro ? '' : `<button type="button" class="chip" onclick="insertBibModel()">+ Inserir estrutura Básica / Complementar</button>`}</div>
            <p class="text-[11px] text-senai-subtext mb-1.5">Único campo de texto livre do plano. Organize em <strong>Básica</strong> e <strong>Complementar</strong>, uma referência por linha, no padrão ABNT.</p>
            <textarea id="f-bibliografia" rows="12" class="field" placeholder="Básica&#10;SOBRENOME, Nome. Título da obra. 2. ed. Cidade: Editora, ano.&#10;&#10;Complementar&#10;SOBRENOME, Nome. Título da obra. Cidade: Editora, ano." oninput="onField('bibliografia',this.value)" onblur="touch('bibliografia')" ${ro ? 'disabled' : ''}>${esc(p.bibliografia)}</textarea>
            <div class="flex justify-between gap-2 mt-1"><span id="err-bibliografia" class="text-[11px] text-red-600 font-semibold"></span><span id="cnt-bibliografia" class="ck-count"></span></div></div>`;
    const errs = planErrors(p);
    return `<h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('send', 'w-5 h-5 text-senai-orange')} Revisão e Envio para Avaliação ${tag('RF04 • RF07')}</h3>
        <div class="p-4 rounded-xl border ${errs.length ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'} flex items-center gap-3 text-xs ${errs.length ? 'text-amber-800' : 'text-emerald-800'}">${ic(errs.length ? 'alert-triangle' : 'badge-check', 'w-5 h-5 shrink-0')}<div><strong>${errs.length ? `${errs.length} pendência(s) impedem o envio.` : 'Plano 100% conforme o modelo padrão SENAI Goiás.'}</strong><div>${errs.length ? 'Corrija os itens abaixo para liberar o envio.' : 'Tudo pronto para ser enviado ao setor pedagógico.'}</div></div></div>
        <div class="grid sm:grid-cols-2 gap-2">${allKeys.map(k => { const m = RULES[k].check(p); return `<div class="flex items-start gap-2 p-2.5 rounded-lg border ${m ? 'border-red-200 bg-red-50/60' : 'border-gray-200'} text-xs">${m ? ic('x-circle', 'w-4 h-4 text-red-500 shrink-0') : ic('check-circle-2', 'w-4 h-4 text-emerald-500 shrink-0')}<div class="flex-1 min-w-0"><div class="font-bold">${RULES[k].label}</div>${m ? `<div class="text-red-600 text-[11px]">${m}</div>` : ''}</div>${m ? `<button onclick="goStep(${STEPS.findIndex(s => s.keys.includes(k))}, false)" class="text-[10px] font-bold text-senai-orange shrink-0">Corrigir</button>` : ''}</div>`; }).join('')}</div>
        <details class="rounded-xl border border-gray-200 p-3" open><summary class="text-xs font-bold text-senai-blue cursor-pointer">Pré-visualizar plano no padrão SENAI Goiás</summary><div class="mt-3">${planDocHTML(p)}</div></details>`;
}
function fillDemo() {
    const p = ed.plan;
    if (!p.ucId) {
        let pick = null;
        for (const uc of UCS.filter(x => x.teacher === state.user.id)) for (const t of uc.turmas) if (!pick && !plans.some(q => q !== p && q.ucId === uc.id && q.turma === t && q.semestre === '2026.2')) pick = [uc, t];
        if (!pick) { toast('Todas as suas turmas já possuem plano neste semestre.', 'warn'); return; }
        p.ucId = pick[0].id; p.turma = pick[1]; p.semestre = '2026.2';
    }
    Object.assign(p, fullSample(ucById(p.ucId), p.dataPlano || todayISO())); ed.touched = new Set(allKeys); rerenderStep(); toast('Plano preenchido com dados de teste.', 'success');
}

/* Envio / reenvio para avaliação (RF07) */
function trySend() {
    const errs = planErrors(ed.plan); ed.showErrors = true;
    if (errs.length) { const first = STEPS.findIndex(s => s.keys.includes(errs[0])); toast(`Não foi possível enviar: ${errs.length} pendência(s) no preenchimento.`, 'error'); goStep(first, false); return; }
    const p = ed.plan; const uc = ucById(p.ucId); const re = p.status === 'Devolvido para correção';
    openModal(`<div class="text-center space-y-3"><div class="w-14 h-14 mx-auto rounded-full bg-orange-50 text-senai-orange flex items-center justify-center">${ic('send', 'w-7 h-7')}</div>
        <h3 class="font-black text-senai-blue text-base">${re ? 'Reenviar plano corrigido?' : 'Enviar plano para avaliação?'}</h3>
        <p class="text-xs text-senai-subtext">${uc.name} • ${p.turma} • ${p.semestre}<br>Após o envio, o plano será bloqueado para edição direta (RF12). Alterações só serão possíveis mediante solicitação ao setor pedagógico.</p>
        <div class="flex justify-center gap-2 pt-2"><button onclick="closeModal()" class="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold">Cancelar</button><button onclick="confirmSend()" class="px-5 py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold">Confirmar envio</button></div></div>`, 'max-w-md');
}
function confirmSend() {
    const p = ed.plan; persist(); const re = p.status === 'Devolvido para correção';
    if (re) { const [a, b] = verParts(p.version); p.version = `${a}.${b + 1}`; p.status = 'Reenviado'; }
    else { p.status = 'Enviado'; if (p.version.startsWith('0.')) p.version = '1.0'; }
    p.analysis = { checks: {}, notes: '' };
    addHistory(p, state.user.name, `${re ? 'Reenviado' : 'Enviado'} para avaliação (v${p.version})`);
    const uc = ucById(p.ucId); notify('coordinator', `Plano de ${uc.name} ${re ? 'reenviado' : 'enviado'} por ${state.user.name}.`); notify('admin', `Plano ${re ? 'reenviado' : 'enviado'}: ${uc.name} (${p.turma}).`);
    ed = null; closeModal(); toast('Plano enviado com sucesso! A coordenação foi notificada.', 'success'); navigate('plans');
}
function startNewVersion(id) {
    const p = plans.find(x => x.id === id); const [a] = verParts(p.version);
    p.version = `${a + 1}.0`; p.status = 'Rascunho'; addHistory(p, state.user.name, `Nova versão iniciada após rejeição (v${p.version})`);
    closeModal(); toast('Nova versão criada. Ajuste o plano conforme o feedback e envie novamente.', 'info'); openEditor(id);
}

/* =====================================================================
   RF12 — SOLICITAÇÃO DE ALTERAÇÃO (professor) E RESPOSTA (pedagógico)
   ===================================================================== */
function askAlt(id) {
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId);
    openModal(`<div class="space-y-3"><div class="flex items-center justify-between"><h3 class="font-black text-senai-blue text-base flex items-center gap-2">${ic('pencil-line', 'w-5 h-5 text-senai-orange')} Solicitar alteração</h3><button onclick="closeModal()" class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">${ic('x', 'w-4 h-4')}</button></div>
        <p class="text-xs text-senai-subtext">${uc.name} • ${p.turma} • v${p.version} (${p.status}).<br>Após o envio o plano não pode ser alterado livremente. Descreva o que precisa mudar e o setor pedagógico irá autorizar ou negar.</p>
        <div><label class="lbl">Justificativa / alteração desejada <span class="text-senai-orange">*</span></label><textarea id="alt-text" rows="4" class="field" placeholder="Descreva a alteração necessária (mín. 15 caracteres)"></textarea><div id="alt-err" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
        <div class="flex justify-end gap-2"><button onclick="closeModal()" class="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold">Cancelar</button><button onclick="confirmAlt('${id}')" class="px-4 py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold">Enviar solicitação</button></div></div>`, 'max-w-md');
}
function confirmAlt(id) {
    const t = $('alt-text').value.trim();
    if (t.length < 15) { $('alt-err').textContent = 'Informe a justificativa com ao menos 15 caracteres.'; $('alt-text').classList.add('err'); return; }
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId);
    p.alt = { state: 'pendente', text: t, by: state.user.name, when: nowStr() };
    addHistory(p, state.user.name, 'Solicitação de alteração registrada', undefined, t);
    notify('coordinator', `${state.user.name} solicitou alteração no plano de ${uc.name}.`); notify('admin', `Solicitação de alteração pendente: ${uc.name} (${p.turma}).`);
    closeModal(); toast('Solicitação enviada ao setor pedagógico.', 'success'); render();
}
function askAltAnswer(id, ok) {
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId);
    openModal(`<div class="space-y-3"><div class="flex items-center justify-between"><h3 class="font-black text-senai-blue text-base">${ok ? 'Autorizar alteração' : 'Negar solicitação'}</h3><button onclick="closeModal()" class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">${ic('x', 'w-4 h-4')}</button></div>
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs"><strong>${uc.name}</strong> • ${esc(p.alt.by)}<div class="mt-1 whitespace-pre-line">${esc(p.alt.text)}</div></div>
        <p class="text-xs text-senai-subtext">${ok ? 'Ao autorizar, o plano volta ao professor com status "Devolvido para correção" e a edição é liberada.' : 'O plano permanece bloqueado. Informe o motivo da negativa ao professor.'}</p>
        <div><label class="lbl">${ok ? 'Orientações (opcional)' : 'Motivo da negativa'} ${ok ? '' : '<span class="text-senai-orange">*</span>'}</label><textarea id="alt-resp" rows="3" class="field" placeholder="${ok ? 'Orientações para o professor...' : 'Explique por que a alteração não pode ser realizada (mín. 10 caracteres)'}"></textarea><div id="alt-err" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
        <div class="flex justify-end gap-2"><button onclick="closeModal()" class="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold">Cancelar</button><button onclick="confirmAltAnswer('${id}',${ok})" class="px-4 py-2 ${ok ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-lg text-xs font-bold">${ok ? 'Autorizar' : 'Negar'}</button></div></div>`, 'max-w-md');
}
function confirmAltAnswer(id, ok) {
    const r = $('alt-resp').value.trim();
    if (!ok && r.length < 10) { $('alt-err').textContent = 'O motivo da negativa é obrigatório (mín. 10 caracteres).'; $('alt-resp').classList.add('err'); return; }
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId); const w = nowStr();
    Object.assign(p.alt, { state: ok ? 'autorizada' : 'negada', resp: r, respBy: state.user.name, respWhen: w });
    if (ok) {
        p.status = 'Devolvido para correção';
        p.feedback = { kind: 'alt', by: state.user.name, when: w, text: `Alteração autorizada. Solicitação: ${p.alt.text}${r ? `\nOrientação: ${r}` : ''}` };
        addHistory(p, state.user.name, 'Alteração autorizada; plano devolvido ao professor', w, r);
        notify('teacher', `Sua solicitação de alteração em ${uc.name} foi autorizada. O plano está liberado para edição.`, p.teacherId);
    } else {
        addHistory(p, state.user.name, 'Solicitação de alteração negada', w, r);
        notify('teacher', `Sua solicitação de alteração em ${uc.name} foi negada. Veja o motivo no plano.`, p.teacherId);
    }
    closeModal(); toast(ok ? 'Alteração autorizada. Professor notificado.' : 'Solicitação negada. Professor notificado.', ok ? 'success' : 'info'); render();
}

/* =====================================================================
   ANÁLISE E DECISÃO (RF08, RF09, RF10, RF11)
   ===================================================================== */
const CRITERIA = [
    ['c1', 'Objetivo geral alinhado ao perfil profissional da unidade curricular'],
    ['c2', 'Capacidades técnicas descritas com verbos mensuráveis'],
    ['c3', 'Capacidades sociais, organizativas e metodológicas coerentes'],
    ['c4', 'Conhecimentos coerentes com a carga horária'],
    ['c5', 'Ambientes, equipamentos e materiais adequados'],
    ['c6', 'Bibliografia atualizada e pertinente']
];
function autoChecks(p) {
    const n = k => (p.sel[k] || []).length;
    const forms = ['capTec', 'capSoc', 'capOrg', 'capMet', 'conhecimentos'].every(k => n(k) > 0);
    const rec = n('ambientes') > 0 && n('equipamentos') > 0 && n('materiais') > 0;
    return [
        { ok: completeness(p) === 100, t: 'Campos obrigatórios', d: completeness(p) + '% preenchido' },
        { ok: forms, t: 'Conteúdos formativos marcados no plano de curso', d: `${n('capTec')} técnica(s) • ${n('capSoc') + n('capOrg') + n('capMet')} social(is)/organizativa(s)/metodológica(s) • ${n('conhecimentos')} conhecimento(s)` },
        { ok: bibRefs(p).length >= 2, t: 'Bibliografia informada', d: `${bibRefs(p).length} referência(s)` },
        { ok: rec, t: 'Ambientes e recursos do cadastro informados', d: `${n('ambientes')} ambiente(s) • ${n('equipamentos')} equipamento(s) • ${n('materiais')} material(is)` }
    ];
}

function viewAnalysis() {
    if (state.analysisId) return analysisDetail(plans.find(p => p.id === state.analysisId));
    const q = plans.filter(p => IN_QUEUE.includes(p.status)); const alts = altPending();
    const card = p => { const uc = ucById(p.ucId); const pre = autoChecks(p).filter(c => c.ok).length;
        return `<div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition">
            <div class="flex items-start justify-between gap-2"><div><div class="text-sm font-black text-senai-blue">${uc.name}</div><div class="text-[11px] text-senai-subtext">${p.turma} • ${p.semestre} • ${uc.hours}h</div></div>${statusBadge(p.status)}</div>
            <div class="flex items-center gap-2 text-xs"><div class="w-7 h-7 rounded-full bg-senai-blue text-white text-[10px] font-black flex items-center justify-center">${initials(userById(p.teacherId).name)}</div><span class="font-semibold">${esc(userById(p.teacherId).name)}</span></div>
            <div class="flex items-center justify-between text-[11px] text-senai-subtext"><span class="flex items-center gap-1">${ic('shield-check', 'w-3.5 h-3.5 text-emerald-500')} Pré-análise: ${pre}/4 conformes</span><span>v${p.version}</span></div>
            <button onclick="openAnalysis('${p.id}')" class="w-full py-2 bg-senai-orange hover:bg-senai-orangehover text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('search-check', 'w-4 h-4')} ${p.status === 'Em análise' ? 'Continuar análise' : 'Iniciar análise'}</button></div>`; };
    return `<div class="space-y-5"><div><h2 class="text-xl font-black text-senai-blue">Análise de Planos</h2><p class="text-xs text-senai-subtext">Analise, aprove, rejeite ou devolva os planos submetidos e responda às solicitações de alteração</p></div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">${statCard('inbox', 'bg-blue-50 text-senai-blue', 'Novos', count(plans, 'Enviado', 'Reenviado'))}${statCard('search', 'bg-amber-50 text-amber-600', 'Em análise', count(plans, 'Em análise'))}${statCard('undo-2', 'bg-red-50 text-red-600', 'Devolvidos / rejeitados', count(plans, 'Devolvido para correção', 'Rejeitado'))}${statCard('check-circle-2', 'bg-emerald-50 text-emerald-600', 'Aprovados', count(plans, 'Aprovado'))}</div>
        ${alts.length ? `<div class="bg-white rounded-2xl border border-amber-200 shadow-sm p-5 space-y-3"><div class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('pencil-line', 'w-4 h-4 text-senai-orange')} Solicitações de alteração <span class="text-[10px] bg-blue-100 text-senai-blue px-2 py-0.5 rounded-full">RF12</span></div>
            ${alts.map(p => `<div class="p-3 rounded-xl border border-amber-200 bg-amber-50/50 text-xs space-y-2"><div class="flex flex-wrap items-center justify-between gap-2"><div><span class="font-bold">${ucById(p.ucId).name}</span> <span class="text-senai-subtext">• ${p.turma} • ${esc(p.alt.by)} • ${p.alt.when}</span></div>${statusBadge(p.status)}</div><div class="whitespace-pre-line">${esc(p.alt.text)}</div>
                <div class="flex flex-wrap justify-end gap-2"><button onclick="viewPlan('${p.id}')" class="px-3 py-1.5 border border-gray-300 bg-white rounded-lg font-semibold">Ver plano</button><button onclick="askAltAnswer('${p.id}',false)" class="px-3 py-1.5 border border-red-300 text-red-600 bg-white rounded-lg font-bold">Negar</button><button onclick="askAltAnswer('${p.id}',true)" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold">Autorizar</button></div></div>`).join('')}</div>` : ''}
        <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">${q.map(card).join('') || '<p class="text-xs text-gray-400">Nenhum plano aguardando análise.</p>'}</div></div>`;
}
function openAnalysis(id) {
    const p = plans.find(x => x.id === id);
    if (['Enviado', 'Reenviado'].includes(p.status)) { p.status = 'Em análise'; addHistory(p, state.user.name, 'Análise iniciada'); toast('Status atualizado para "Em análise".', 'info'); }
    state.route = 'analysis'; state.analysisId = id; render(); window.scrollTo({ top: 0 });
}
function setCheck(id, k, v) { const p = plans.find(x => x.id === id); p.analysis.checks[k] = p.analysis.checks[k] === v ? null : v; const n = $('an-notes'); if (n) p.analysis.notes = n.value; render(); }
function saveNotes(id) { const p = plans.find(x => x.id === id); p.analysis.notes = $('an-notes').value; addHistory(p, state.user.name, 'Parecer preliminar registrado'); toast('Parecer preliminar salvo.', 'success'); render(); }

/* RF09 — Aprovação */
function askApprove(id) {
    const p = plans.find(x => x.id === id); const n = $('an-notes'); if (n) p.analysis.notes = n.value;
    const pend = CRITERIA.filter(([k]) => p.analysis.checks[k] !== 'ok');
    if (pend.length) { toast(`Para aprovar, marque todos os critérios como "Conforme" (${pend.length} pendente(s)).`, 'warn'); return; }
    openModal(`<div class="text-center space-y-3"><div class="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">${ic('check-circle-2', 'w-7 h-7')}</div>
        <h3 class="font-black text-senai-blue text-base">Aprovar plano de ensino?</h3>
        <p class="text-xs text-senai-subtext">${ucById(p.ucId).name} • ${p.turma} • v${p.version}<br>O plano ficará com status "Aprovado", o professor será notificado e o plano ficará disponível para consulta dos alunos.</p>
        <div class="flex justify-center gap-2 pt-2"><button onclick="closeModal()" class="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold">Cancelar</button><button onclick="confirmApprove('${id}')" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold">Confirmar aprovação</button></div></div>`, 'max-w-md');
}
function confirmApprove(id) {
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId);
    p.status = 'Aprovado'; p.feedback = null;
    addHistory(p, state.user.name, `Plano aprovado (v${p.version})`, undefined, p.analysis.notes ? 'Parecer: ' + p.analysis.notes : '');
    notify('teacher', `Seu plano de ${uc.name} (${p.turma}) foi aprovado.`, p.teacherId); notify('student', `Novo plano publicado: ${uc.name} (${p.turma}).`);
    closeModal(); toast('Plano aprovado com sucesso!', 'success'); navigate('analysis', { analysisId: null });
}
/* RF10 / RF11 — Rejeição e devolução com feedback obrigatório */
function askDecision(id, kind) {
    const p = plans.find(x => x.id === id); const n = $('an-notes'); if (n) p.analysis.notes = n.value;
    const fix = CRITERIA.filter(([k]) => p.analysis.checks[k] === 'fix').map(c => '- ' + c[1]);
    const pre = fix.length ? 'Itens a ajustar:\n' + fix.join('\n') + '\n' : '';
    const rej = kind === 'reject';
    openModal(`<div class="space-y-3"><div class="flex items-center justify-between"><h3 class="font-black text-senai-blue text-base flex items-center gap-2">${ic(rej ? 'ban' : 'undo-2', 'w-5 h-5 ' + (rej ? 'text-red-600' : 'text-amber-600'))} ${rej ? 'Rejeitar plano' : 'Devolver para ajuste'}</h3><button onclick="closeModal()" class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">${ic('x', 'w-4 h-4')}</button></div>
        <p class="text-xs text-senai-subtext">${ucById(p.ucId).name} • ${p.turma} • ${esc(userById(p.teacherId).name)}<br>${rej ? 'A rejeição encerra esta versão: o professor precisará iniciar uma nova versão do plano.' : 'O plano volta ao professor com status "Devolvido para correção" para que as correções sejam feitas e reenviadas.'}</p>
        <div><label class="lbl">Observações / feedback para correção <span class="text-senai-orange">*</span></label><textarea id="dec-text" rows="6" class="field" placeholder="Descreva o que precisa ser corrigido (mín. 15 caracteres)">${esc(pre)}</textarea><div id="dec-err" class="text-[11px] text-red-600 font-semibold mt-1"></div></div>
        <div class="flex justify-end gap-2"><button onclick="closeModal()" class="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold">Cancelar</button><button onclick="confirmDecision('${id}','${kind}')" class="px-4 py-2 ${rej ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-600 hover:bg-amber-700'} text-white rounded-lg text-xs font-bold">${rej ? 'Confirmar rejeição' : 'Devolver ao professor'}</button></div></div>`, 'max-w-lg');
}
function confirmDecision(id, kind) {
    const t = $('dec-text').value.trim();
    if (t.length < 15) { $('dec-err').textContent = 'O feedback é obrigatório (mín. 15 caracteres) para registrar as correções necessárias.'; $('dec-text').classList.add('err'); return; }
    const p = plans.find(x => x.id === id); const uc = ucById(p.ucId); const rej = kind === 'reject'; const w = nowStr();
    p.status = rej ? 'Rejeitado' : 'Devolvido para correção';
    p.feedback = { kind: rej ? 'reject' : 'return', text: t, by: state.user.name, when: w };
    addHistory(p, state.user.name, rej ? 'Plano rejeitado' : 'Plano devolvido para correção', w, t);
    notify('teacher', rej ? `Seu plano de ${uc.name} (${p.turma}) foi rejeitado. Consulte o feedback.` : `Seu plano de ${uc.name} (${p.turma}) foi devolvido para correção.`, p.teacherId);
    closeModal(); toast(rej ? 'Plano rejeitado e feedback registrado.' : 'Plano devolvido ao professor com o feedback.', rej ? 'error' : 'success'); navigate('analysis', { analysisId: null });
}
function analysisDetail(p) {
    const ch = p.analysis.checks; const ok = Object.values(ch).filter(v => v === 'ok').length, fix = Object.values(ch).filter(v => v === 'fix').length;
    const decidable = p.status === 'Em análise';
    return `<div class="space-y-5"><div class="flex flex-wrap items-start justify-between gap-3"><div><button onclick="navigate('analysis',{analysisId:null})" class="text-xs font-bold text-senai-orange flex items-center gap-1 mb-1">${ic('arrow-left', 'w-3.5 h-3.5')} Voltar à fila</button>
            <h2 class="text-xl font-black text-senai-blue">Análise: ${ucById(p.ucId).name}</h2><div class="flex items-center gap-2 mt-1">${statusBadge(p.status)}<span class="text-[11px] text-senai-subtext">${esc(userById(p.teacherId).name)} • v${p.version}</span></div><div class="mt-2">${statusFlow(p)}</div></div></div>
        <div class="grid lg:grid-cols-5 gap-5">
            <div class="lg:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6"><div class="flex items-center gap-2 text-senai-blue font-bold text-sm mb-4">${ic('file-text', 'w-4 h-4 text-senai-orange')} Conteúdo do plano (somente leitura)</div>${planDocHTML(p)}</div>
            <div class="lg:col-span-2 space-y-5">
                <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3"><div class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('cpu', 'w-4 h-4 text-senai-orange')} Pré-análise automática</div>
                    ${autoChecks(p).map(c => `<div class="flex items-center gap-2.5 p-2.5 rounded-lg border ${c.ok ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-200 bg-amber-50/60'} text-xs">${ic(c.ok ? 'check-circle-2' : 'alert-triangle', 'w-4 h-4 shrink-0 ' + (c.ok ? 'text-emerald-600' : 'text-amber-600'))}<div><div class="font-bold">${c.t}</div><div class="text-[11px] text-senai-subtext">${c.d}</div></div></div>`).join('')}</div>
                <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3"><div class="flex items-center justify-between"><div class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('list-checks', 'w-4 h-4 text-senai-orange')} Checklist pedagógico</div><div class="text-[11px] font-bold"><span class="text-emerald-600">${ok} ok</span> • <span class="text-red-600">${fix} ajustar</span></div></div>
                    ${CRITERIA.map(([k, t]) => `<div class="p-2.5 rounded-lg border border-gray-200 text-xs space-y-2"><div class="font-semibold">${t}</div><div class="flex gap-2"><button onclick="setCheck('${p.id}','${k}','ok')" class="flex-1 py-1 rounded-md border font-bold ${ch[k] === 'ok' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}">Conforme</button><button onclick="setCheck('${p.id}','${k}','fix')" class="flex-1 py-1 rounded-md border font-bold ${ch[k] === 'fix' ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}">Ajustar</button></div></div>`).join('')}</div>
                <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3"><div class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('gavel', 'w-4 h-4 text-senai-orange')} Parecer e decisão <span class="text-[10px] bg-blue-100 text-senai-blue px-2 py-0.5 rounded-full">RF09 • RF10 • RF11</span></div>
                    <textarea id="an-notes" rows="3" class="field" placeholder="Registre observações pedagógicas sobre o plano...">${esc(p.analysis.notes)}</textarea>
                    <button onclick="saveNotes('${p.id}')" class="w-full py-2 border border-senai-blue text-senai-blue hover:bg-senai-lightblue rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('save', 'w-4 h-4')} Salvar parecer</button>
                    ${decidable ? `<div class="pt-2 border-t border-gray-100 space-y-2">
                        <button onclick="askApprove('${p.id}')" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('check-circle-2', 'w-4 h-4')} Aprovar plano</button>
                        <div class="grid grid-cols-2 gap-2"><button onclick="askDecision('${p.id}','return')" class="py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('undo-2', 'w-4 h-4')} Devolver</button><button onclick="askDecision('${p.id}','reject')" class="py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('ban', 'w-4 h-4')} Rejeitar</button></div>
                        <p class="text-[10px] text-gray-400 text-center">Aprovar exige todos os critérios "Conforme". Rejeitar e devolver exigem feedback obrigatório.</p></div>` : `<p class="text-[11px] text-senai-subtext text-center pt-1">Decisão já registrada para este plano (${p.status}).</p>`}</div>
                <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3"><div class="font-bold text-senai-blue text-sm flex items-center gap-2">${ic('history', 'w-4 h-4 text-senai-orange')} Histórico</div>${historyHTML(p)}</div>
            </div></div></div>`;
}

/* =====================================================================
   PERFIS E PERMISSÕES (RF02) — exclusivo do Administrador
   ===================================================================== */
function viewProfiles() {
    if (state.user.role !== 'admin') return viewDenied();
    const u = state.user; const me = ROLE_ORDER.indexOf(u.role); const isAdmin = state.realUser.role === 'admin';
    const desc = { admin: 'Gerencia o sistema, acompanha todos os planos e pode visualizar como outros perfis.', coordinator: 'Analisa, aprova, rejeita ou devolve os planos e responde às solicitações de alteração.', teacher: 'Elabora, valida e envia os planos das suas unidades; solicita alterações após o envio.', student: 'Consulta somente os planos aprovados e publicados.' };
    return `<div class="space-y-5"><div><h2 class="text-xl font-black text-senai-blue">Perfis e Permissões</h2><p class="text-xs text-senai-subtext">Controle de acesso por nível: cada perfil enxerga apenas o que lhe compete</p></div>
        <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">${ROLE_ORDER.map((r, i) => { const demo = userById(PRESETS[r]);
            return `<div class="bg-white rounded-2xl border ${i === me ? 'border-senai-orange ring-2 ring-orange-100' : 'border-gray-200'} shadow-sm p-4 space-y-2.5">
                <div class="flex items-center justify-between"><div class="w-10 h-10 rounded-full bg-senai-blue text-white font-black text-sm flex items-center justify-center">${initials(demo.name)}</div>${i === me ? '<span class="text-[10px] font-extrabold bg-senai-orange text-white px-2 py-0.5 rounded-full">VOCÊ</span>' : ''}</div>
                <div class="font-black text-senai-blue text-sm">${ROLES[r].label}</div><p class="text-[11px] text-senai-subtext leading-relaxed">${desc[r]}</p>
                ${isAdmin && state.user.id !== demo.id ? `<button onclick="viewAs('${demo.id}')" class="w-full py-1.5 border border-senai-blue text-senai-blue hover:bg-senai-lightblue rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">${ic('eye', 'w-3.5 h-3.5')} Visualizar como</button>` : ''}</div>`; }).join('')}</div>
        <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto"><table class="tbl w-full min-w-[640px]"><thead><tr><th>Permissão</th>${ROLE_ORDER.map((r, i) => `<th class="text-center ${i === me ? '!bg-orange-50 !text-senai-orange' : ''}">${ROLES[r].short}</th>`).join('')}</tr></thead>
            <tbody>${PERMS.map(([t, v]) => `<tr><td class="font-semibold">${t}</td>${v.map((x, i) => `<td class="text-center ${i === me ? 'bg-orange-50/50' : ''}">${x ? ic('check-circle-2', 'w-4 h-4 text-emerald-500 inline') : ic('minus', 'w-4 h-4 text-gray-300 inline')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto"><div class="px-5 pt-4 pb-1"><h3 class="font-bold text-senai-blue text-base flex items-center gap-2">${ic('graduation-cap', 'w-5 h-5 text-senai-orange')} Corpo Docente e Matriz Curricular</h3><p class="text-xs text-senai-subtext">Estrutura oficial vigente: administrador do sistema, cursos, unidades curriculares e docentes responsáveis</p></div>
            <table class="tbl w-full"><thead><tr><th>Curso</th><th>Unidade Curricular</th><th>Módulo</th><th>Carga horária</th><th>Docente responsável</th><th>Turmas</th></tr></thead>
            <tbody>${UCS.map(uc => `<tr><td class="font-semibold">${uc.curso}</td><td>${uc.name}</td><td>${uc.modulo} • ${uc.comp}</td><td>${uc.hours} h</td><td class="font-semibold">${esc(userById(uc.teacher).name)}</td><td>${uc.turmas.join(', ')}</td></tr>`).join('')}
            <tr><td class="font-semibold">Gestão do sistema</td><td colspan="3" class="text-senai-subtext">Administrador do Sistema</td><td class="font-semibold">${esc(userById('u-diogo').name)}</td><td>—</td></tr></tbody></table></div></div>`;
}

/* =====================================================================
   MAPA DE REQUISITOS — concluídos x em foco no Protótipo 4
   ===================================================================== */
const RFS_DONE = [
    ['RF01', 'Autenticação de usuários', 'Login com validação de e-mail/senha, mensagens de erro e bloqueio após 3 tentativas.', 'lock-keyhole', 'rf01'],
    ['RF02', 'Controle de perfis', 'Menus, painéis e rotas distintos por perfil + matriz de permissões (somente Admin) e "Visualizar como".', 'shield-check', 'rf02'],
    ['RF03', 'Cadastro de plano de ensino', 'Editor em 5 etapas com os campos do Plano de Curso SENAI Goiás.', 'file-plus-2', 'rf03'],
    ['RF04', 'Validação de campos', 'Erros em tempo real, contadores, anel de completude e checklist antes do envio.', 'badge-check', 'rf04'],
    ['RF05', 'Padronização do plano', 'Modelo exato do Plano de Curso SENAI Goiás: módulo, perfil, objetivo, capacidades, conhecimentos, ambientes e bibliografia.', 'file-badge', 'rf05'],
    ['RF06', 'Associação à unidade curricular', 'Vínculo professor → unidade → turma → semestre, com carga horária e unidade de competência automáticas.', 'link', 'rf06'],
    ['RF07', 'Envio para avaliação', 'Confirmação, mudança de status, bloqueio de edição, histórico e notificação.', 'send', 'rf07'],
    ['RF08', 'Análise do plano', 'Fila, leitura detalhada, pré-análise automática, checklist e parecer preliminar.', 'search-check', 'rf08']
];
const RFS_NEW = [
    ['RF09', 'Aprovação', 'Coordenação aprova o plano após checklist 100% conforme; professor e alunos são notificados.', 'check-circle-2', 'rf09'],
    ['RF10', 'Rejeição com feedback', 'Rejeitar exige observações obrigatórias, registradas no histórico e exibidas ao professor.', 'ban', 'rf10'],
    ['RF11', 'Devolução para ajuste', 'Plano volta ao professor como "Devolvido para correção", com feedback; reenvio gera nova versão.', 'undo-2', 'rf11'],
    ['RF12', 'Solicitação de alteração', 'Plano enviado fica bloqueado; professor solicita alteração e o pedagógico autoriza ou nega.', 'pencil-line', 'rf12'],
    ['RF15', 'Status do plano', 'Linha de status (Rascunho → Enviado → Em análise → Aprovado), 7 status e legenda em todas as visões.', 'activity', 'rf15'],
    ['RF27', 'Busca e filtros', 'Busca livre + filtros por professor, unidade, curso, turma, semestre e status.', 'filter', 'rf27']
];
function openRFMap() {
    const card = (r, isNew) => `<div class="p-3.5 rounded-xl border ${isNew ? 'border-orange-300 bg-orange-50/40' : 'border-gray-200'} space-y-2"><div class="flex items-center gap-2"><div class="w-8 h-8 rounded-lg ${isNew ? 'bg-orange-100 text-senai-orange' : 'bg-blue-50 text-senai-blue'} flex items-center justify-center">${ic(r[3], 'w-4 h-4')}</div><div><div class="flex items-center gap-1.5"><span class="text-[10px] font-extrabold bg-senai-orange text-white px-1.5 rounded">${r[0]}</span>${isNew ? '<span class="text-[9px] font-extrabold bg-senai-blue text-white px-1.5 rounded uppercase">Novo no Protótipo 4</span>' : '<span class="text-[9px] font-extrabold bg-emerald-100 text-emerald-700 px-1.5 rounded uppercase">Concluído</span>'}</div><div class="text-xs font-bold text-senai-blue">${r[1]}</div></div></div><p class="text-[11px] text-senai-subtext leading-relaxed">${r[2]}</p><button onclick="tourGo('${r[4]}')" class="text-xs font-bold text-senai-orange">Ver na tela →</button></div>`;
    openModal(`<div class="flex items-center justify-between mb-1"><div><h3 class="font-black text-senai-blue text-base">Mapa de Requisitos • Protótipo 4</h3><p class="text-xs text-senai-subtext">Clique em "Ver na tela" para entrar com o perfil certo e ir direto à funcionalidade.</p></div><button onclick="closeModal()" class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">${ic('x', 'w-4 h-4')}</button></div>
        <div class="mt-3 p-3 rounded-xl bg-senai-lightblue"><div class="flex justify-between text-[11px] font-bold text-senai-blue mb-1"><span>${RFS_DONE.length} concluídos • ${RFS_NEW.length} em foco agora</span><span>${RFS_DONE.length + RFS_NEW.length} de 28 requisitos prototipados</span></div><div class="h-2.5 bg-white rounded-full overflow-hidden flex"><div class="h-full bg-emerald-500" style="width:${RFS_DONE.length / 28 * 100}%"></div><div class="h-full bg-senai-orange" style="width:${RFS_NEW.length / 28 * 100}%"></div></div></div>
        <div class="mt-4 text-[11px] font-extrabold uppercase tracking-wider text-senai-orange">Em foco neste protótipo (${RFS_NEW.length})</div>
        <div class="grid sm:grid-cols-2 gap-3 mt-2">${RFS_NEW.map(r => card(r, true)).join('')}</div>
        <div class="mt-5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">Já entregues nos protótipos anteriores (${RFS_DONE.length})</div>
        <div class="grid sm:grid-cols-2 gap-3 mt-2">${RFS_DONE.map(r => card(r, false)).join('')}</div>
        <p class="text-[11px] text-senai-subtext mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200"><strong>Próximos protótipos:</strong> RF13–RF14 (versionamento e registro de alterações), RF16–RF17 (notificações e alertas de prazo), RF19–RF23 (exportação, relatórios e publicação), RF24–RF26 (gestão de usuários, períodos e unidades) e RF28 (auditoria).</p>`, 'max-w-4xl');
}
function tourGo(rf) {
    closeModal();
    if (rf === 'rf01') { logout(); toast('Teste: informe uma senha errada 3 vezes para ver o bloqueio.', 'info'); return; }
    const goAs = (id, fn) => { if (!state.user || state.realUser.id !== id || state.user !== state.realUser) { state.user = state.realUser = userById(id); $('login-screen').classList.add('hidden'); $('app-screen').classList.remove('hidden'); } ed = null; resetFilters(); fn(); };
    const pickQueue = (prefs, hint) => {
        const id = prefs.find(i => { const p = plans.find(x => x.id === i); return p && IN_QUEUE.includes(p.status); }) || (plans.find(p => IN_QUEUE.includes(p.status)) || {}).id;
        if (id) { openAnalysis(id); toast(hint, 'info'); } else { navigate('analysis'); toast('Não há mais planos na fila de análise.', 'warn'); }
    };
    if (rf === 'rf02') goAs('u-diogo', () => navigate('profiles'));
    else if (['rf03', 'rf04', 'rf05', 'rf06', 'rf07'].includes(rf)) goAs('u-rob', () => { startNew(); toast(rf === 'rf07' ? 'Use "Preencher exemplo" e vá até a última etapa para enviar.' : 'Navegue pelas etapas do editor.', 'info'); });
    else if (rf === 'rf08') goAs('u-ana', () => navigate('analysis'));
    else if (rf === 'rf09') goAs('u-ana', () => pickQueue(['p2', 'p1', 'p5'], 'Marque os 6 critérios como "Conforme" e clique em "Aprovar plano".'));
    else if (rf === 'rf10') goAs('u-ana', () => pickQueue(['p5', 'p1', 'p2'], 'Clique em "Rejeitar" e tente confirmar sem feedback para ver a obrigatoriedade.'));
    else if (rf === 'rf11') goAs('u-ana', () => pickQueue(['p1', 'p5', 'p2'], 'Marque itens como "Ajustar" e clique em "Devolver" — o feedback já vem preenchido.'));
    else if (rf === 'rf12') goAs('u-rob', () => { navigate('plans'); toast('Na linha de um plano enviado, clique em "Solicitar alteração". Depois entre como Coordenação para responder.', 'info'); });
    else if (rf === 'rf15') goAs('u-rob', () => { navigate('plans'); viewPlan('p6'); });
    else if (rf === 'rf27') goAs('u-ana', () => { navigate('plans'); toast('Combine busca livre e filtros de professor, curso, turma, semestre e status.', 'info'); });
}

/* =====================================================================
   MODAL E TOAST
   ===================================================================== */
function openModal(html, w = 'max-w-lg') {
    /* Wrapper flex + margin:auto → centraliza modais curtos e, em conteúdos altos, começa no topo e rola (nada é cortado) */
    $('modal-root').innerHTML = `<div class="fixed inset-0 z-[60] modal-backdrop overflow-y-auto p-3 sm:p-6" onclick="if(event.target===this||event.target===this.firstElementChild)closeModal()"><div class="min-h-full flex"><div class="bg-white rounded-2xl shadow-2xl w-full ${w} p-5 sm:p-7 m-auto animate-fade-in">${html}</div></div></div>`; refreshIcons();
}
function closeModal() { $('modal-root').innerHTML = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
function toast(message, type = 'info') {
    const map = { success: ['bg-emerald-600', 'check-circle'], error: ['bg-red-600', 'x-circle'], warn: ['bg-amber-600', 'alert-triangle'], info: ['bg-senai-blue', 'info'] };
    const [bg, icon] = map[type] || map.info; const t = document.createElement('div');
    t.className = `p-3 rounded-lg shadow-lg ${bg} text-white text-xs font-semibold flex items-start gap-2 pointer-events-auto animate-fade-in`;
    t.innerHTML = `${ic(icon, 'w-4 h-4 shrink-0 mt-0.5')}<span>${message}</span>`; $('toast-container').appendChild(t); refreshIcons();
    setTimeout(() => { t.classList.add('opacity-0', 'transition-opacity', 'duration-300'); setTimeout(() => t.remove(), 300); }, 4200);
}

/* INIT */
seed();
window.addEventListener('DOMContentLoaded', refreshIcons);
</script>
</body>
</html>
