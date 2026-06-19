Crie um site onepage dinâmico com nome de "PDI" com os itens "Entregas", "Certificações" e "Estudos", onde os dados são controlados por um único arquivo JSON. O resultado final deve ser pronto para abrir em http://localhost:8000 quando o servidor local for iniciado (por exemplo via linha de comando no CMD com um script python: "python -m http.server 8000").

Arquivos a criar
index.html — estrutura da página com seções: Estudos, Entregas, Certificações e referência ao CSS e JS.

style.css — estilos responsivos para layout, grid de certificações, cards de projeto e painéis retráteis.

script.js — lógica para:

carregar data.json via fetch,

renderizar dinamicamente Releases → Sprints → Projetos (cada projeto com título, descrição, imagem, tags e link),

renderizar grid de certificações (4 colunas responsivas),

renderizar seção de estudos com tópicos e subitens,

rolagem suave entre seções e tratamento de imagens faltantes.

data.json — dados de exemplo contendo:

releases com sprints e projetos (cada projeto com title, description, link, image, tags),

certifications com name e image (placeholders),

studies com topic e subtopics.

Requisitos operacionais
Codificação: gravar todos os arquivos em UTF-8.

Substituição: sobrescrever arquivos existentes sem pedir confirmação adicional.

Permissões: garantir permissões de leitura/escrita para o usuário atual nos arquivos criados.

Validação: após gravar, validar que data.json é JSON válido; em caso de erro, reportar a falha e o motivo.

Mensagens: imprimir um resumo ao final com:

caminhos completos dos arquivos criados,

resultado da validação do JSON,

instruções rápidas para testar localmente.

Opção de iniciar servidor local
Se o script for executado com um argumento --start-server, iniciar um servidor HTTP local na porta 8000 (ex.: http://localhost:8000) usando o mecanismo padrão do Python.

Ao iniciar o servidor, imprimir:

a URL local,

o PID do processo do servidor,

instruções claras para encerrar o servidor (ex.: Ctrl+C ou comando para matar o PID).

Se o servidor não puder ser iniciado, reportar o erro de forma clara.

Comportamento esperado após execução
Os quatro arquivos estarão presentes na pasta de trabalho.

index.html carregará style.css e script.js.

script.js fará fetch('data.json') com sucesso quando servido via HTTP.

A página exibirá:

painéis retráteis hierárquicos para Releases → Sprints → Projetos,

cards de projeto com imagem, descrição, tags e link,

grid responsivo de certificações com 4 colunas (ajustando para telas menores),

seção de estudos com tópicos expansíveis e subitens.

Placeholders de imagem devem ser usados quando imagens reais não estiverem disponíveis.

O script deve tratar erros de carregamento de data.json e exibir mensagem amigável no DOM se ocorrer falha.

Saída final do script
Mensagem de sucesso com lista de arquivos criados e caminhos.

Resultado da validação do data.json.

Se --start-server foi usado: URL local, PID e instruções para encerrar.

Em caso de erro em qualquer etapa, mensagem clara descrevendo o problema e sugestão de correção.