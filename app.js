// Inicialização dos Ícones Lucide
lucide.createIcons();

const MY_USER_ID = "usuario_padrao";
let firebaseQuestions = [];
let firebaseMaterials = [];
let userData = {
    streak: 0,
    lastLogin: null,
    totalQuizzes: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0
};
let userProgress = {
    completedMaterials: [],
    viewedMaterials: [],
    lastStudyMaterialId: null,
    lastTopic: null,
    answeredQuestions: {}
};

// --- GERENCIAMENTO DE TEMA (DARK/LIGHT MODE) ---
const btnTheme = document.getElementById('btn-theme');
let isDark = localStorage.getItem('theme') === 'dark';

function applyTheme() {
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        btnTheme.innerHTML = '<i data-lucide="sun"></i>';
    } else {
        document.documentElement.removeAttribute('data-theme');
        btnTheme.innerHTML = '<i data-lucide="moon"></i>';
    }
    lucide.createIcons();
}

btnTheme.addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    applyTheme();
});
applyTheme();

// --- INICIALIZAÇÃO FIREBASE ---
async function initializeAppFromCloud() {
    const contentArea = document.getElementById('app-content');
    contentArea.innerHTML = `<div style="text-align:center; padding: 40px; color: var(--text-muted)">Carregando dados da nuvem...</div>`;
    
    try {
        // 1. Carregar Perfil do Usuário
        const userRef = window.db.collection('users').doc(MY_USER_ID);
        const userSnap = await userRef.get();
        
        const todayStr = new Date().toISOString().split('T')[0];

        if (!userSnap.exists) {
            // Cria o usuário pela primeira vez
            userData.lastLogin = todayStr;
            userData.streak = 1;
            await userRef.set(userData);
        } else {
            userData = userSnap.data();
            // Lógica de Ofensiva (Streak)
            if (userData.lastLogin !== todayStr) {
                const lastDate = new Date(userData.lastLogin);
                const todayDate = new Date(todayStr);
                const diffTime = Math.abs(todayDate - lastDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    userData.streak += 1; // Logou no dia seguinte
                } else if (diffDays > 1) {
                    userData.streak = 1; // Quebrou a ofensiva
                }
                userData.lastLogin = todayStr;
                await userRef.update({ streak: userData.streak, lastLogin: userData.lastLogin });
            }
        }

        // Carregar Progresso do Usuário
        const progressRef = window.db.collection('user_progress').doc(MY_USER_ID);
        const progressSnap = await progressRef.get();
        if (!progressSnap.exists) {
            await progressRef.set(userProgress);
        } else {
            const data = progressSnap.data();
            userProgress.completedMaterials = data.completedMaterials || [];
            userProgress.viewedMaterials = data.viewedMaterials || [];
            userProgress.lastStudyMaterialId = data.lastStudyMaterialId || null;
            userProgress.lastTopic = data.lastTopic || null;
            userProgress.answeredQuestions = data.answeredQuestions || {};
        }

        // 2. Carregar Materiais
        const matSnap = await window.db.collection('study_materials').get();
        firebaseMaterials = [];
        matSnap.forEach(doc => firebaseMaterials.push(doc.data()));

        // 3. Carregar Questões
        const qSnap = await window.db.collection('questions').get();
        firebaseQuestions = [];
        qSnap.forEach(doc => firebaseQuestions.push(doc.data()));

        // Inicia na tela de dashboard
        navigateTo('dashboard');
    } catch (error) {
        console.error("Erro ao carregar do Firebase:", error);
        contentArea.innerHTML = `<div style="text-align:center; padding: 40px; color: var(--danger)">Erro de conexão com o banco de dados. Verifique a internet e as regras do Firebase.</div>`;
    }
}


// --- GERENCIAMENTO DE ROTAS (SPA) ---
const contentArea = document.getElementById('app-content');
const navItems = document.querySelectorAll('.bottom-nav .nav-item');

function navigateTo(pageId) {
    // Atualiza Nav
    navItems.forEach(item => {
        if(item.dataset.target === pageId) item.classList.add('active');
        else item.classList.remove('active');
    });

    contentArea.innerHTML = ''; 
    window.scrollTo(0, 0);

    if (pageId === 'dashboard') renderDashboard();
    if (pageId === 'study') renderStudyList();
    if (pageId === 'quiz') renderQuizSetup();
    
    lucide.createIcons();
}

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(item.dataset.target);
    });
});

// --- PÁGINAS ---

function renderDashboard() {
    // Prova estimada (baseada em edital anterior, ex: inicio de novembro)
    const today = new Date();
    const testDate = new Date("2026-11-08"); 
    const diffTime = Math.abs(testDate - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calcula Percentual de Acerto Histórico
    let accuracy = 0;
    if (userData.totalQuestionsAnswered > 0) {
        accuracy = Math.round((userData.totalCorrectAnswers / userData.totalQuestionsAnswered) * 100);
    }

    // Calcula Progresso de Materiais
    const totalMat = firebaseMaterials.length;
    const completedMat = userProgress.completedMaterials ? userProgress.completedMaterials.length : 0;
    
    // Total Questões Respondidas únicas
    const answeredQCount = userProgress.answeredQuestions ? Object.keys(userProgress.answeredQuestions).length : 0;
    const totalQ = firebaseQuestions.length;

    let continueBtnHtml = '';
    if (userProgress.lastStudyMaterialId) {
        continueBtnHtml = `
            <button class="btn-primary" onclick="continueStudy()" style="margin-bottom:12px;">
                <i data-lucide="play-circle"></i> Continuar: ${userProgress.lastTopic || 'Último Estudo'}
            </button>
        `;
    }

    const html = `
        <div class="page active">
            <h2 class="page-title">Bem-vindo de volta!</h2>
            
            <div class="hero-card">
                <div class="hero-label">Estimativa para a Prova</div>
                <div class="hero-value">${diffDays} dias</div>
                <div class="hero-label">Baseado na data de 08/11 do ano passado.</div>
            </div>

            <div class="grid-2">
                <div class="stat-card">
                    <div class="icon-bg"><i data-lucide="book-check"></i></div>
                    <div style="font-weight:700">Materiais</div>
                    <div style="font-size:1.2rem; color:var(--primary)">${completedMat}/${totalMat}</div>
                    <div style="font-size:0.7rem; color:var(--text-muted)">Concluídos</div>
                </div>
                <div class="stat-card">
                    <div class="icon-bg"><i data-lucide="check-circle"></i></div>
                    <div style="font-weight:700">Questões</div>
                    <div style="font-size:1.2rem; color:var(--primary)">${answeredQCount}/${totalQ}</div>
                    <div style="font-size:0.7rem; color:var(--text-muted)">Únicas respondidas</div>
                </div>
                <div class="stat-card">
                    <div class="icon-bg"><i data-lucide="target"></i></div>
                    <div style="font-weight:700">Acertos (Geral)</div>
                    <div style="font-size:1.2rem; color:var(--primary)">${accuracy}%</div>
                    <div style="font-size:0.7rem; color:var(--text-muted)">Em ${userData.totalQuizzes} simulados</div>
                </div>
                <div class="stat-card">
                    <div class="icon-bg"><i data-lucide="flame"></i></div>
                    <div style="font-weight:700">Ofensiva</div>
                    <div style="font-size:1.2rem; color:var(--primary)">${userData.streak} <span style="font-size:0.8rem">dias</span></div>
                    <div style="font-size:0.7rem; color:var(--text-muted)">Dias seguidos no app</div>
                </div>
            </div>

            ${continueBtnHtml}
            <button class="btn-primary" onclick="navigateTo('study')" style="${continueBtnHtml ? 'background: var(--secondary); color: var(--text-main);' : ''}">
                <i data-lucide="book-open"></i> Ver Lista de Estudos
            </button>
        </div>
    `;
    contentArea.innerHTML = html;
}

window.continueStudy = function() {
    if (!userProgress.lastStudyMaterialId) return;
    const index = firebaseMaterials.findIndex(m => m.id === userProgress.lastStudyMaterialId);
    if (index !== -1) {
        navigateTo('study');
        renderStudyDetail(index);
    }
}

function renderStudyList() {
    let listHtml = '';
    
    if (firebaseMaterials.length === 0) {
        listHtml = `<p style="color:var(--text-muted)">Nenhum material encontrado no Firebase.</p>`;
    }

    let sortedMaterials = [...firebaseMaterials].sort((a, b) => {
        const aCompleted = userProgress.completedMaterials.includes(a.id);
        const bCompleted = userProgress.completedMaterials.includes(b.id);
        const aViewed = userProgress.viewedMaterials.includes(a.id);
        const bViewed = userProgress.viewedMaterials.includes(b.id);

        const getScore = (completed, viewed) => {
            if (completed) return 3;
            if (viewed) return 1;
            return 2; 
        };

        const scoreA = getScore(aCompleted, aViewed);
        const scoreB = getScore(bCompleted, bViewed);

        if (scoreA !== scoreB) return scoreA - scoreB;
        return (a.order || 99) - (b.order || 99);
    });

    sortedMaterials.forEach((material) => {
        const originalIndex = firebaseMaterials.findIndex(m => m.id === material.id);
        
        const isCompleted = userProgress.completedMaterials.includes(material.id);
        const isViewed = userProgress.viewedMaterials.includes(material.id);
        
        let statusTag = '<span style="font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; background: var(--border); color: var(--text-muted)">Não iniciado</span>';
        if (isCompleted) {
            statusTag = '<span style="font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; background: var(--success-bg); color: var(--success)">Concluído</span>';
        } else if (isViewed) {
            statusTag = '<span style="font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; background: rgba(9,52,117,0.1); color: var(--primary)">Em andamento</span>';
        }

        listHtml += `
            <div class="list-card" onclick="renderStudyDetail(${originalIndex})">
                <div class="icon-bg" style="margin-bottom:0"><i data-lucide="book-open"></i></div>
                <div class="list-content">
                    <div class="list-title" style="display: flex; justify-content: space-between; align-items: center;">
                        ${material.topic} ${statusTag}
                    </div>
                    <div class="list-subtitle">${material.title} • ${material.readTimeMinutes || 5} min</div>
                </div>
                <i data-lucide="chevron-right" style="color:var(--text-muted)"></i>
            </div>
        `;
    });

    const html = `
        <div class="page active">
            <h2 class="page-title">Pílulas de Estudo</h2>
            <p style="margin-bottom:24px; color:var(--text-muted)">Resumos em nuvem baseados nos últimos editais.</p>
            ${listHtml}
        </div>
    `;
    contentArea.innerHTML = html;
}

window.renderStudyDetail = async function(index) {
    const material = firebaseMaterials[index];
    
    // Atualiza Progresso de Visualização
    let progressUpdated = false;
    if (!userProgress.viewedMaterials.includes(material.id)) {
        userProgress.viewedMaterials.push(material.id);
        progressUpdated = true;
    }
    if (userProgress.lastStudyMaterialId !== material.id || userProgress.lastTopic !== material.topic) {
        userProgress.lastStudyMaterialId = material.id;
        userProgress.lastTopic = material.topic;
        progressUpdated = true;
    }

    if (progressUpdated) {
        try {
            await window.db.collection('user_progress').doc(MY_USER_ID).update({
                viewedMaterials: userProgress.viewedMaterials,
                lastStudyMaterialId: userProgress.lastStudyMaterialId,
                lastTopic: userProgress.lastTopic
            });
        } catch (e) {
            console.error("Erro ao atualizar progresso de leitura:", e);
        }
    }

    const isCompleted = userProgress.completedMaterials.includes(material.id);
    let completeBtnHtml = '';
    if (!isCompleted) {
        completeBtnHtml = `<button class="btn-primary" onclick="markAsStudied('${material.id}')" style="margin-bottom: 12px; background: var(--success);"><i data-lucide="check"></i> Marcar como Estudado</button>`;
    } else {
        completeBtnHtml = `<div style="text-align: center; color: var(--success); font-weight: 600; margin-bottom: 16px;"><i data-lucide="check-circle" style="vertical-align: middle;"></i> Você já concluiu este material</div>`;
    }

    const html = `
        <div class="page active">
            <div class="study-header">
                <button class="icon-btn" onclick="renderStudyList()" style="margin-bottom:16px;">
                    <i data-lucide="arrow-left"></i>
                </button>
                <div style="color:var(--primary); font-weight:700; font-size:0.8rem; text-transform:uppercase;">${material.topic}</div>
                <h2 style="margin-top:8px;">${material.title}</h2>
            </div>
            
            <div class="study-content">
                ${material.content}
            </div>

            ${completeBtnHtml}
            <button class="btn-primary" onclick="renderStudyList()" style="background: var(--secondary); color: var(--text-main);">Voltar para Lista</button>
        </div>
    `;
    contentArea.innerHTML = html;
    lucide.createIcons();
    window.scrollTo(0,0);
}

window.markAsStudied = async function(materialId) {
    if (!userProgress.completedMaterials.includes(materialId)) {
        userProgress.completedMaterials.push(materialId);
        try {
            await window.db.collection('user_progress').doc(MY_USER_ID).update({
                completedMaterials: userProgress.completedMaterials
            });
        } catch (e) {
            console.error("Erro ao concluir material:", e);
        }
        
        // Re-render para atualizar o botão
        const index = firebaseMaterials.findIndex(m => m.id === materialId);
        if (index !== -1) renderStudyDetail(index);
    }
}

// Variáveis do Simulado
let currentQuestionIndex = 0;
let score = 0;
let quizQuestions = [];

function renderQuizSetup() {
    const html = `
        <div class="page active">
            <h2 class="page-title">Simulado Semanal</h2>
            <div class="hero-card" style="background:var(--surface); color:var(--text-main); border:1px solid var(--nav-border); box-shadow:none;">
                <h3 style="margin-bottom:16px;">Treinamento Rápido</h3>
                <p style="margin-bottom:24px; color:var(--text-muted)">Escolha o foco do seu teste. Serão sorteadas até 10 questões.</p>
                
                <div style="margin-bottom: 24px;">
                    <label style="display:block; margin-bottom:8px; font-weight:600;">Filtro de Questões:</label>
                    <select id="quiz-filter" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--nav-border); background: var(--bg); color: var(--text-main); font-family: 'Inter', sans-serif;">
                        <option value="unanswered">Priorizar Não Respondidas</option>
                        <option value="wrong">Revisar Erradas</option>
                        <option value="all">Todas as Questões</option>
                    </select>
                </div>

                <button class="btn-primary" onclick="startQuiz()">
                    <i data-lucide="play"></i> Iniciar Teste
                </button>
            </div>
        </div>
    `;
    contentArea.innerHTML = html;
}

window.startQuiz = function() {
    if (firebaseQuestions.length === 0) {
        alert("Nenhuma questão no Firebase! Acesse o painel Admin para sincronizar.");
        return;
    }
    
    const filterSelect = document.getElementById('quiz-filter');
    const filterType = filterSelect ? filterSelect.value : 'all';

    let pool = [];

    if (filterType === 'unanswered') {
        pool = firebaseQuestions.filter(q => !userProgress.answeredQuestions[q.id]);
        if (pool.length === 0) {
            alert("Você já respondeu todas as questões! Buscando do banco completo...");
            pool = [...firebaseQuestions];
        }
    } else if (filterType === 'wrong') {
        pool = firebaseQuestions.filter(q => {
            const ans = userProgress.answeredQuestions[q.id];
            return ans && ans.correct === false;
        });
        if (pool.length === 0) {
            alert("Você não tem questões erradas registradas! Buscando do banco completo...");
            pool = [...firebaseQuestions];
        }
    } else {
        pool = [...firebaseQuestions];
    }
    
    // Embaralha e pega as primeiras 10
    const shuffled = pool.sort(() => 0.5 - Math.random());
    quizQuestions = shuffled.slice(0, 10);
    
    currentQuestionIndex = 0;
    score = 0;
    renderQuestion();
}

function renderQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        return renderQuizResult();
    }

    const q = quizQuestions[currentQuestionIndex];
    let optionsHtml = '';
    
    q.options.forEach((opt, index) => {
        optionsHtml += `<button class="option-btn" onclick="handleAnswer(${index}, ${q.correctAnswerIndex})">${opt}</button>`;
    });

    const html = `
        <div class="page active">
            <div style="display:flex; justify-content:space-between; margin-bottom:16px; font-weight:600; color:var(--text-muted)">
                <span>Questão ${currentQuestionIndex + 1} de ${quizQuestions.length}</span>
                <span>CFC ${q.year}/${q.exam}</span>
            </div>
            
            <div class="question-card">
                <div class="q-topic">${q.topic}</div>
                <div class="q-text">${q.text}</div>
                
                <div id="options-container">
                    ${optionsHtml}
                </div>

                <div id="explanation-box" class="explanation-box">
                    <h4 style="color:var(--primary); margin-bottom:8px;">Explicação</h4>
                    <p>${q.explanation}</p>
                    <button class="btn-primary" style="margin-top:16px;" onclick="nextQuestion()">Próxima Questão</button>
                </div>
            </div>
        </div>
    `;
    
    contentArea.innerHTML = html;
    lucide.createIcons();
}

window.handleAnswer = async function(selectedIndex, correctIndex) {
    const container = document.getElementById('options-container');
    const buttons = container.querySelectorAll('.option-btn');
    const explanation = document.getElementById('explanation-box');
    const q = quizQuestions[currentQuestionIndex];

    buttons.forEach(btn => btn.style.pointerEvents = 'none');

    const isCorrect = (selectedIndex === correctIndex);
    if (isCorrect) {
        buttons[selectedIndex].classList.add('correct');
        score++;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
    }

    // Atualiza Progress das Questões
    let qRecord = userProgress.answeredQuestions[q.id];
    if (!qRecord) {
        qRecord = {
            answered: true,
            attempts: 0
        };
    }
    qRecord.correct = isCorrect;
    qRecord.selectedAnswerIndex = selectedIndex;
    qRecord.correctAnswerIndex = correctIndex;
    qRecord.attempts += 1;
    qRecord.answeredAt = new Date().toISOString();

    userProgress.answeredQuestions[q.id] = qRecord;

    try {
        await window.db.collection('user_progress').doc(MY_USER_ID).update({
            [`answeredQuestions.${q.id}`]: qRecord
        });
    } catch (e) {
        console.error("Erro ao salvar progresso da questão:", e);
    }

    explanation.style.display = 'block';
};

window.nextQuestion = function() {
    currentQuestionIndex++;
    renderQuestion();
};

async function renderQuizResult() {
    const totalQ = quizQuestions.length;
    const percentage = Math.round((score / totalQ) * 100);
    
    // ATUALIZA NO FIREBASE
    userData.totalQuizzes += 1;
    userData.totalQuestionsAnswered += totalQ;
    userData.totalCorrectAnswers += score;

    try {
        await window.db.collection('users').doc(MY_USER_ID).update({
            totalQuizzes: userData.totalQuizzes,
            totalQuestionsAnswered: userData.totalQuestionsAnswered,
            totalCorrectAnswers: userData.totalCorrectAnswers
        });
    } catch (e) {
        console.error("Erro ao salvar resultado:", e);
    }

    const html = `
        <div class="page active">
            <h2 class="page-title">Resultado Salvo!</h2>
            
            <div class="hero-card" style="text-align:center;">
                <div class="hero-label">Você acertou neste teste</div>
                <div class="hero-value">${percentage}%</div>
                <div class="hero-label">${score} de ${totalQ} questões</div>
            </div>
            <p style="text-align:center; color:var(--text-muted); margin-bottom:24px;">Seus acertos já foram enviados para a nuvem e atualizaram a sua média no painel Inicial.</p>

            <button class="btn-primary" onclick="navigateTo('dashboard')">Concluir Simulado</button>
        </div>
    `;
    contentArea.innerHTML = html;
    lucide.createIcons();
}

// INICIA O APP CHAMANDO O FIREBASE PRIMEIRO
initializeAppFromCloud();
