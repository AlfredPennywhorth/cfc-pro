# CFC Pro - App de Treinamento

O CFC Pro é um aplicativo (PWA) de treinamento para o Exame de Suficiência do Conselho Federal de Contabilidade, integrado ao Firebase.

## Estrutura
- Interface: HTML, CSS (Vanilla), JavaScript.
- Backend: Firebase (Firestore).
- Dados: Node.js (scripts de importação de conteúdos).

## Pré-requisitos para Importação Local
Para adicionar ou atualizar conteúdos (resumos), você precisará do **Node.js** instalado na sua máquina (versão 18+ recomendada).
Para verificar se você tem o Node.js:
\`\`\`bash
node -v
npm -v
\`\`\`
*(Se não tiver, baixe e instale do [site oficial do Node.js](https://nodejs.org/)).*

## Como configurar o ambiente local
1. Instale as dependências executando no terminal, na pasta do projeto:
   \`\`\`bash
   npm install
   \`\`\`
2. Crie um arquivo \`.env\` na raiz do projeto (copie o conteúdo de \`.env.example\`).
3. Gere uma nova Chave Privada no painel do **Firebase Console** > **Configurações do Projeto** > **Contas de Serviço** > **Gerar nova chave privada**.
4. Preencha as variáveis do \`.env\` com os dados extraídos do arquivo JSON gerado pelo Firebase:
   - \`FIREBASE_PROJECT_ID\`: ID do seu projeto.
   - \`FIREBASE_CLIENT_EMAIL\`: email da conta de serviço.
   - \`FIREBASE_PRIVATE_KEY\`: A chave privada extensa (mantenha os \`\\n\` intactos se aplicável).

**NUNCA adicione o arquivo \`.env\` ou os arquivos JSON ao GitHub.**

## Como adicionar e importar materiais
1. Crie os materiais na pasta \`content/study-materials/\` em formato \`.md\` (Markdown).
2. Cada arquivo deve obrigatoriamente possuir um cabeçalho (Frontmatter) com \`id\`, \`topic\` e \`title\`. Exemplo:
   \`\`\`markdown
   ---
   id: cg01
   topic: Contabilidade Geral
   title: Fundamentos
   ---
   ## Título Secundário
   Texto do resumo...
   \`\`\`
3. Valide os arquivos sem enviar para a nuvem usando o dry-run:
   \`\`\`bash
   npm run import:study -- --dry-run
   \`\`\`
4. Se tudo estiver certo, envie para o Firebase:
   \`\`\`bash
   npm run import:study
   \`\`\`

## Como testar no App
1. Abra o arquivo \`index.html\` no seu navegador (usando uma extensão como Live Server) ou acesse seu link do Vercel.
2. Acesse a aba **Estudar**, os materiais deverão constar como "Não iniciado".
3. Clique em um material (ele passará para "Em andamento" ao voltar).
4. Clique em "Marcar como estudado" (ele ficará "Concluído" com etiqueta verde).
5. O progresso é salvo instantaneamente no Firestore para o usuário logado.
