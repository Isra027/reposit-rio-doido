const url = 'http://localhost:3000/disciplinas';

function renderizar(disciplinas) {
    // Limpa somente as listas, sem apagar as seções das fases.
    for (let i = 1; i <= 5; i++) {
        const lista = document.querySelector(`#fase-${i} .lista-disciplinas`);

        if (lista) {
            lista.replaceChildren();
        }
    }

    disciplinas.forEach(disciplina => {
        const fase = Number(disciplina.fase);

        // Ignora disciplinas sem fase válida ou fora das fases 1 a 5.
        if (!Number.isInteger(fase) || fase < 1 || fase > 5) {
            return;
        }

        const lista = document.querySelector(
            `#fase-${fase} .lista-disciplinas`
        );

        if (lista) {
            const item = document.createElement('p');
            item.textContent = disciplina.nome || 'Disciplina sem nome';
            lista.appendChild(item);
        }
    });
}

async function mostrarDisciplinas() {
    const mensagem = document.querySelector('#mensagem');

    mensagem.textContent = 'Carregando disciplinas...';

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error(`Erro na requisição: ${resposta.status}`);
        }

        const disciplinas = await resposta.json();

        if (!Array.isArray(disciplinas)) {
            throw new Error('A API não retornou uma lista de disciplinas.');
        }

        renderizar(disciplinas);
        mensagem.textContent = disciplinas.length > 0
            ? 'Disciplinas carregadas com sucesso!'
            : 'Nenhuma disciplina encontrada.';
    } catch (erro) {
        console.error('Não foi possível carregar as disciplinas:', erro);
        mensagem.textContent =
            'Erro ao carregar as disciplinas. Verifique se a API está funcionando.';
    }
}

mostrarDisciplinas();
