require('dotenv').config();
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');
const admin = require('firebase-admin');

const isDryRun = process.argv.includes('--dry-run');

console.log('--- Iniciando Importação de Materiais de Estudo ---');
if (isDryRun) {
    console.log('MODO DRY-RUN: Nenhuma gravação será feita no Firebase.\n');
}

// 1. Validação de Variáveis de Ambiente
if (!isDryRun) {
    const requiredEnvVars = ['FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'];
    const missingVars = requiredEnvVars.filter(v => !process.env[v]);

    if (missingVars.length > 0) {
        console.error('ERRO CRÍTICO: Variáveis de ambiente ausentes no arquivo .env:');
        missingVars.forEach(v => console.error(` - ${v}`));
        console.error('\nCrie o arquivo .env baseado no .env.example e adicione suas credenciais do Firebase Admin SDK.');
        console.error('NUNCA commite seu .env ou arquivos com chaves reais.');
        process.exit(1);
    }

    // Corrige formatação de quebra de linha da private key que vem do env
    const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');

    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: privateKey
        })
    });
} else {
    console.log('Ignorando validação do Firebase no modo dry-run...\n');
}

const db = isDryRun ? null : admin.firestore();
const contentDir = path.join(__dirname, '../content/study-materials');

async function importMaterials() {
    try {
        if (!fs.existsSync(contentDir)) {
            console.error(`Erro: Diretório não encontrado: ${contentDir}`);
            process.exit(1);
        }

        const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.md'));
        
        if (files.length === 0) {
            console.log('Nenhum arquivo .md encontrado para importar.');
            process.exit(0);
        }

        console.log(`Encontrados ${files.length} arquivos Markdown.`);
        
        let successCount = 0;
        let errorCount = 0;

        for (const file of files) {
            const filePath = path.join(contentDir, file);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            
            try {
                // Extrai o frontmatter
                const parsed = matter(fileContent);
                const data = parsed.data;
                const htmlContent = marked.parse(parsed.content);
                
                // Validação mínima
                if (!data.id || !data.topic || !data.title) {
                    console.warn(`[AVISO] Arquivo ${file} ignorado: 'id', 'topic' e 'title' são obrigatórios no frontmatter.`);
                    errorCount++;
                    continue;
                }

                const docData = {
                    id: data.id,
                    topic: data.topic,
                    title: data.title,
                    readTimeMinutes: data.readTimeMinutes || 5,
                    order: data.order || 99,
                    tags: data.tags || [],
                    content: htmlContent,
                    importedAt: new Date().toISOString()
                };

                if (isDryRun) {
                    console.log(`[DRY-RUN OK] Arquivo: ${file} | ID: ${docData.id} | Topic: ${docData.topic}`);
                    successCount++;
                } else {
                    await db.collection('study_materials').doc(docData.id).set(docData);
                    console.log(`[SUCESSO] ${docData.id} importado com sucesso.`);
                    successCount++;
                }
            } catch (err) {
                console.error(`[ERRO] Falha ao processar ${file}:`, err.message);
                errorCount++;
            }
        }

        console.log('\n--- Relatório Final ---');
        console.log(`Modo: ${isDryRun ? 'DRY-RUN' : 'PRODUÇÃO'}`);
        console.log(`Total de arquivos processados: ${files.length}`);
        console.log(`Sucessos: ${successCount}`);
        console.log(`Erros/Ignorados: ${errorCount}`);
        
        process.exit(0);

    } catch (error) {
        console.error('Erro fatal durante a execução:', error);
        process.exit(1);
    }
}

importMaterials();
