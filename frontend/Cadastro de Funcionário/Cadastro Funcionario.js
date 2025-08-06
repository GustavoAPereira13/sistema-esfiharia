// Seleciona os elementos do DOM
const nomeInput = document.getElementById('nome');
const cpfInput = document.getElementById('cpf');
const funcaoInput = document.getElementById('funcao');
const salarioInput = document.getElementById('salario');
const tabelaFuncionariosBody = document.querySelector('.order-table tbody');

const inserirBtn = document.querySelector('.button-container button:nth-child(1)');
const removerBtn = document.querySelector('.button-container button:nth-child(2)');
const editarBtn = document.querySelector('.button-container button:nth-child(3)');
const concluirBtn = document.querySelector('.button-container button:nth-child(4)');

let linhaSelecionada = null;
let funcionarioIdSelecionado = null; // Para rastrear o ID do funcionário ao editar

// Função para limpar inputs
function limparCampos() {
    nomeInput.value = '';
    cpfInput.value = '';
    funcaoInput.value = '';
    salarioInput.value = '';
    linhaSelecionada = null;
    funcionarioIdSelecionado = null;
    // Remover a classe 'selecionado' de qualquer linha
    document.querySelectorAll('.order-table tbody tr').forEach(row => row.classList.remove('selecionado'));
}

// Carregar funcionários do backend
async function carregarFuncionarios() {
    try {
        const resposta = await fetch('http://localhost:3000/funcionarios');
        if (!resposta.ok) {
            console.error('Erro ao buscar funcionários:', resposta.status);
            return;
        }
        const data = await resposta.json();
        atualizarTabelaFuncionarios(data);
    } catch (erro) {
        console.error('Erro ao buscar funcionários:', erro);
    }
}

// Atualizar a tabela de funcionários no HTML
function atualizarTabelaFuncionarios(funcionarios) {
    tabelaFuncionariosBody.innerHTML = '';
    funcionarios.forEach(funcionario => {
        const novaLinha = tabelaFuncionariosBody.insertRow();
        novaLinha.dataset.id = funcionario.id;
        novaLinha.insertCell(0).textContent = funcionario.nome;
        novaLinha.insertCell(1).textContent = funcionario.cpf;
        novaLinha.insertCell(2).textContent = funcionario.funcao;
        novaLinha.insertCell(3).textContent = funcionario.salario;
        novaLinha.addEventListener('click', () => selecionarLinhaFuncionario(novaLinha, funcionario.id));
    });
}

// Selecionar linha do funcionário
function selecionarLinhaFuncionario(linha, id) {
    if (linhaSelecionada) {
        linhaSelecionada.classList.remove('selecionado');
    }
    linhaSelecionada = linha;
    linhaSelecionada.classList.add('selecionado');
    funcionarioIdSelecionado = id;

    // Preencher os campos para edição
    nomeInput.value = linha.cells[0].textContent;
    cpfInput.value = linha.cells[1].textContent;
    funcaoInput.value = linha.cells[2].textContent;
    salarioInput.value = linha.cells[3].textContent;
}

// Adicionar novo funcionário ou editar existente
inserirBtn.addEventListener('click', async () => {
    const nome = nomeInput.value.trim();
    const cpf = cpfInput.value.trim();
    const funcao = funcaoInput.value.trim();
    const salario = salarioInput.value.trim();

    if (!nome || !cpf || !funcao || !salario) {
        alert("Preencha todos os campos!");
        return;
    }

    const payload = { nome, cpf, funcao, salario };
    const method = funcionarioIdSelecionado ? 'PUT' : 'POST';
    const url = funcionarioIdSelecionado ? `http://localhost:3000/funcionarios/${funcionarioIdSelecionado}` : 'http://localhost:3000/funcionarios';
    const mensagemSucesso = funcionarioIdSelecionado ? 'atualizado' : 'adicionado';
    const mensagemErro = funcionarioIdSelecionado ? 'atualizar' : 'adicionar';

    try {
        const resposta = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!resposta.ok) {
            const erroDetalhes = await resposta.json();
            alert(`Erro ao ${mensagemErro} funcionário: ${resposta.status} - ${erroDetalhes.message || 'Detalhes não disponíveis'}`);
            return;
        }

        await carregarFuncionarios();
        limparCampos();
        alert(`Funcionário ${mensagemSucesso} com sucesso!`);

    } catch (erro) {
        console.error(`Erro ao ${mensagemErro} funcionário:`, erro);
        alert(`Erro ao ${mensagemErro} funcionário.`);
    }
});

// Remover funcionário
removerBtn.addEventListener('click', async () => {
    if (!funcionarioIdSelecionado) {
        alert("Selecione um funcionário para remover.");
        return;
    }

    if (confirm("Tem certeza que deseja remover este funcionário?")) {
        try {
            const resposta = await fetch(`http://localhost:3000/funcionarios/${funcionarioIdSelecionado}`, {
                method: 'DELETE',
            });

            if (!resposta.ok) {
                const erroDetalhes = await resposta.json();
                alert(`Erro ao remover funcionário: ${resposta.status} - ${erroDetalhes.message || 'Detalhes não disponíveis'}`);
                return;
            }

            await carregarFuncionarios();
            limparCampos();
            alert("Funcionário removido com sucesso!");

        } catch (erro) {
            console.error("Erro ao remover funcionário:", erro);
            alert("Erro ao remover o funcionário.");
        }
    }
});

// Preparar para editar (já feito na seleção da linha)
editarBtn.addEventListener('click', () => {
    if (!linhaSelecionada) {
        alert("Selecione um funcionário para editar.");
    }
    // A seleção da linha já preenche os campos
});

// Botão Concluir (pode ser removido, a lógica de edição está no "Inserir")
concluirBtn.addEventListener('click', () => {
    alert("Processo Finalizado'.");
});

// Carregar funcionários ao carregar a página
carregarFuncionarios();