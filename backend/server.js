const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Configuração da conexão com o PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Esfirraria',
    password: 'Gusta4978@', // <--------------------- INSIRA SUA SENHA AQUI PARA O USUÁRIO 'postgres'
    port: 5432,
});

pool.connect((err, client, release) => {
    if (err) {
        return console.error('Erro ao conectar ao banco de dados', err);
    }
    console.log('Conectado ao PostgreSQL com sucesso!');
    release();
});

// --- Rotas para PEDIDOS (usando PostgreSQL) ---

app.get('/pedidos', async (req, res) => {
    try {
        const result = await pool.query('SELECT pedido_id AS id, nome_cliente, sabor, quantidade, data_pedido, status, pagamento_id FROM public.pedidos');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar pedidos', err);
        res.status(500).send('Erro ao buscar pedidos');
    }
});

app.post('/pedidos', async (req, res) => {
    const { nome_cliente, sabor, quantidade, pagamento_id } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO public.pedidos (nome_cliente, sabor, quantidade, data_pedido, pagamento_id) VALUES ($1, $2, $3, NOW(), $4) RETURNING pedido_id AS id, nome_cliente, sabor, quantidade, data_pedido, status, pagamento_id',
            [nome_cliente, sabor, quantidade, pagamento_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar pedido', err);
        res.status(500).send('Erro ao adicionar pedido');
    }
});

app.put('/pedidos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { nome_cliente, sabor, quantidade, pagamento_id, status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE public.pedidos SET nome_cliente = $1, sabor = $2, quantidade = $3, pagamento_id = $4, status = $5 WHERE pedido_id = $6 RETURNING pedido_id AS id, nome_cliente, sabor, quantidade, data_pedido, status, pagamento_id',
            [nome_cliente, sabor, quantidade, pagamento_id, status, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Pedido não encontrado');
        }
    } catch (err) {
        console.error('Erro ao atualizar pedido', err);
        res.status(500).send('Erro ao atualizar pedido');
    }
});

app.delete('/pedidos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.pedidos WHERE pedido_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).send('Pedido não encontrado');
        }
    } catch (err) {
        console.error('Erro ao deletar pedido', err);
        res.status(500).send('Erro ao deletar pedido');
    }
});



// --- Rotas para ENDEREÇOS (usando PostgreSQL) ---

app.get('/enderecos', async (req, res) => {
    try {
        const result = await pool.query('SELECT endereco_id AS id, rua, numero, complemento, telefone FROM public.enderecos');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar endereços', err);
        res.status(500).send('Erro ao buscar endereços');
    }
});

app.post('/enderecos', async (req, res) => {
    const { rua, numero, complemento, telefone } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO public.enderecos (rua, numero, complemento, telefone) VALUES ($1, $2, $3, $4) RETURNING endereco_id AS id, rua, numero, complemento, telefone',
            [rua, numero, complemento, telefone]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar endereço', err);
        res.status(500).send('Erro ao adicionar endereço');
    }
});

app.put('/enderecos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { rua, numero, complemento, telefone } = req.body;
    try {
        const result = await pool.query(
            'UPDATE public.enderecos SET rua = $1, numero = $2, complemento = $3, telefone = $4 WHERE endereco_id = $5 RETURNING endereco_id AS id, rua, numero, complemento, telefone',
            [rua, numero, complemento, telefone, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Endereço não encontrado');
        }
    } catch (err) {
        console.error('Erro ao atualizar endereço', err);
        res.status(500).send('Erro ao atualizar endereço');
    }
});

app.delete('/enderecos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.enderecos WHERE endereco_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).send('Endereço não encontrado');
        }
    } catch (err) {
        console.error('Erro ao deletar endereço', err);
        res.status(500).send('Erro ao deletar endereço');
    }
});



// --- Rotas para FORMAS DE PAGAMENTO (usando PostgreSQL) ---

const formasPagamentoValidas = ['Pix', 'Cartão', 'Dinheiro'];

app.get('/formas-pagamento', async (req, res) => {
    try {
        const result = await pool.query('SELECT forma_pagamento_id AS id, nome FROM public.formas_pagamento');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar formas de pagamento', err);
        res.status(500).send('Erro ao buscar formas de pagamento');
    }
});

app.post('/formas-pagamento', async (req, res) => {
    const { nome } = req.body;

    if (!formasPagamentoValidas.includes(nome)) {
        return res.status(400).send(`A forma de pagamento "${nome}" não é válida. As opções válidas são: ${formasPagamentoValidas.join(', ')}`);
    }

    try {
        const result = await pool.query(
            'INSERT INTO public.formas_pagamento (nome) VALUES ($1) RETURNING forma_pagamento_id AS id, nome',
            [nome]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar forma de pagamento', err);
        res.status(500).send('Erro ao adicionar forma de pagamento');
    }
});

app.put('/formas-pagamento/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { nome } = req.body;

    if (!formasPagamentoValidas.includes(nome)) {
        return res.status(400).send(`A forma de pagamento "${nome}" não é válida. As opções válidas são: ${formasPagamentoValidas.join(', ')}`);
    }

    try {
        const result = await pool.query(
            'UPDATE public.formas_pagamento SET nome = $1 WHERE forma_pagamento_id = $2 RETURNING forma_pagamento_id AS id, nome',
            [nome, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Forma de pagamento não encontrada');
        }
    } catch (err) {
        console.error('Erro ao atualizar forma de pagamento', err);
        res.status(500).send('Erro ao atualizar forma de pagamento');
    }
});

app.delete('/formas-pagamento/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.formas_pagamento WHERE forma_pagamento_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).send('Forma de pagamento não encontrada');
        }
    } catch (err) {
        console.error('Erro ao deletar forma de pagamento', err);
        res.status(500).send('Erro ao deletar forma de pagamento');
    }
});

    // --- Rotas para PAGAMENTOS (usando PostgreSQL) ---

    app.get('/pagamentos', async (req, res) => {
        try {
            const result = await pool.query('SELECT pagamento_id AS id, valor, fp.nome AS forma, data_pagamento FROM public.pagamentos p JOIN public.formas_pagamento fp ON p.forma_pagamento_id = fp.forma_pagamento_id');
            res.json(result.rows);
        } catch (err) {
            console.error('Erro ao buscar pagamentos', err);
            res.status(500).send('Erro ao buscar pagamentos');
        }
    });

    app.post('/pagamentos', async (req, res) => {
        const { valor, forma } = req.body; // 'forma' aqui é o nome da forma de pagamento (ex: "Pix")

        try {
            // Busca o ID da forma de pagamento na tabela 'formas_pagamento' pelo nome
            const formaResult = await pool.query('SELECT forma_pagamento_id FROM public.formas_pagamento WHERE nome = $1', [forma]);

            if (formaResult.rows.length === 0) {
                // Se a forma de pagamento não for encontrada, retorna um erro
                return res.status(400).send(`Forma de pagamento "${forma}" não encontrada ou inválida.`);
            }

            const formaPagamentoId = formaResult.rows[0].forma_pagamento_id; // Pega o ID da forma de pagamento

            // Insere o pagamento na tabela 'pagamentos' usando o ID da forma de pagamento
            const result = await pool.query(
                'INSERT INTO public.pagamentos (valor, forma_pagamento_id, data_pagamento) VALUES ($1, $2, NOW()) RETURNING pagamento_id AS id, valor, forma_pagamento_id, data_pagamento',
                [valor, formaPagamentoId]
            );
            res.status(201).json(result.rows[0]);

        } catch (err) {
            console.error('Erro ao adicionar pagamento', err);
            res.status(500).send('Erro ao adicionar pagamento');
        }
    });

    // --- Rota para ATUALIZAR um pagamento ---
    app.put('/pagamentos/:id', async (req, res) => {
        const id = parseInt(req.params.id);
        const { valor, forma } = req.body;

        try {
            // Busca o ID da forma de pagamento na tabela 'formas_pagamento' pelo nome
            const formaResult = await pool.query('SELECT forma_pagamento_id FROM public.formas_pagamento WHERE nome = $1', [forma]);

            if (formaResult.rows.length === 0) {
                return res.status(400).send(`Forma de pagamento "${forma}" não encontrada ou inválida.`);
            }

            const formaPagamentoId = formaResult.rows[0].forma_pagamento_id;

            const result = await pool.query(
                'UPDATE public.pagamentos SET valor = $1, forma_pagamento_id = $2 WHERE pagamento_id = $3 RETURNING pagamento_id AS id, valor, forma_pagamento_id, data_pagamento',
                [valor, formaPagamentoId, id]
            );

            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('Pagamento não encontrado');
            }

        } catch (err) {
            console.error('Erro ao atualizar pagamento', err);
            res.status(500).send('Erro ao atualizar pagamento');
        }
    });

    // --- Rota para DELETAR um pagamento ---
    app.delete('/pagamentos/:id', async (req, res) => {
        const id = parseInt(req.params.id);
        try {
            const result = await pool.query('DELETE FROM public.pagamentos WHERE pagamento_id = $1', [id]);
            if (result.rowCount > 0) {
                res.status(204).send(); // 204 No Content: Exclusão bem-sucedida
            } else {
                res.status(404).send('Pagamento não encontrado');
            }
        } catch (err) {
            console.error('Erro ao deletar pagamento', err);
            res.status(500).send('Erro ao deletar pagamento');
        }
    });

    app.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`);
    });



// --- Rotas para CONTROLE DE ESTOQUE (usando PostgreSQL) ---

app.get('/estoque', async (req, res) => {
    try {
        const result = await pool.query('SELECT estoque_id AS id, produto, quantidade, validade, tipo FROM public.estoque');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar estoque', err);
        res.status(500).send('Erro ao buscar estoque');
    }
});

app.post('/estoque', async (req, res) => {
    const { produto, quantidade, validade, tipo } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO public.estoque (produto, quantidade, validade, tipo) VALUES ($1, $2, $3, $4) RETURNING estoque_id AS id, produto, quantidade, validade, tipo',
            [produto, quantidade, validade, tipo]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar item ao estoque', err);
        res.status(500).send('Erro ao adicionar item ao estoque');
    }
});

app.put('/estoque/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { produto, quantidade, validade, tipo } = req.body;
    try {
        const result = await pool.query(
            'UPDATE public.estoque SET produto = $1, quantidade = $2, validade = $3, tipo = $4 WHERE estoque_id = $5 RETURNING estoque_id AS id, produto, quantidade, validade, tipo',
            [produto, quantidade, validade, tipo, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Item do estoque não encontrado');
        }
    } catch (err) {
        console.error('Erro ao atualizar item do estoque', err);
        res.status(500).send('Erro ao atualizar item do estoque');
    }
});

app.delete('/estoque/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.estoque WHERE estoque_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send(); // 204 No Content - sucesso, sem corpo na resposta
        } else {
            res.status(404).send('Item do estoque não encontrado');
        }
    } catch (err) {
        console.error('Erro ao deletar item do estoque', err);
        res.status(500).send('Erro ao deletar item do estoque');
    }
});



// --- Rotas para CARTÕES (usando PostgreSQL) ---

// Rota para listar todos os cartões
app.get('/cartoes', async (req, res) => {
    try {
        const result = await pool.query('SELECT cartao_id AS id, numero_cartao, cvv, TO_CHAR(validade, \'YYYY-MM-DD\') AS validade, nome_cartao FROM public.cartoes');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar cartões', err);
        res.status(500).send('Erro ao buscar cartões');
    }
});

// Rota para adicionar um novo cartão
app.post('/cartoes', async (req, res) => {
    const { numero_cartao, cvv, validade, nome_cartao } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO public.cartoes (numero_cartao, cvv, validade, nome_cartao) VALUES ($1, $2, $3, $4) RETURNING cartao_id AS id, numero_cartao, cvv, TO_CHAR(validade, \'YYYY-MM-DD\') AS validade, nome_cartao',
            [numero_cartao, cvv, validade, nome_cartao]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar cartão', err);
        res.status(500).send('Erro ao adicionar cartão');
    }
});

// Rota para obter um cartão específico por ID
app.get('/cartoes/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('SELECT cartao_id AS id, numero_cartao, cvv, TO_CHAR(validade, \'YYYY-MM-DD\') AS validade, nome_cartao FROM public.cartoes WHERE cartao_id = $1', [id]);
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Cartão não encontrado');
        }
    } catch (err) {
        console.error('Erro ao buscar cartão', err);
        res.status(500).send('Erro ao buscar cartão');
    }
});

// Rota para atualizar um cartão existente
app.put('/cartoes/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { numero_cartao, cvv, validade, nome_cartao } = req.body;
    try {
        const result = await pool.query(
            'UPDATE public.cartoes SET numero_cartao = $1, cvv = $2, validade = $3, nome_cartao = $4 WHERE cartao_id = $5 RETURNING cartao_id AS id, numero_cartao, cvv, TO_CHAR(validade, \'YYYY-MM-DD\') AS validade, nome_cartao',
            [numero_cartao, cvv, validade, nome_cartao, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Cartão não encontrado');
        }
    } catch (err) {
        console.error('Erro ao atualizar cartão', err);
        res.status(500).send('Erro ao atualizar cartão');
    }
});

// Rota para deletar um cartão
app.delete('/cartoes/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.cartoes WHERE cartao_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send();
        } else {
            res.status(404).send('Cartão não encontrado');
        }
    } catch (err) {
        console.error('Erro ao deletar cartão', err);
        res.status(500).send('Erro ao deletar cartão');
    }
});


// --- Rotas para FUNCIONÁRIOS (usando PostgreSQL) ---

// Rota para listar todos os funcionários
app.get('/funcionarios', async (req, res) => {
    try {
        const result = await pool.query('SELECT funcionario_id AS id, nome, cpf, funcao, salario FROM public.funcionarios');
        res.json(result.rows);
    } catch (err) {
        console.error('Erro ao buscar funcionários', err);
        res.status(500).send('Erro ao buscar funcionários');
    }
});

// Rota para adicionar um novo funcionário
app.post('/funcionarios', async (req, res) => {
    const { nome, cpf, funcao, salario } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO public.funcionarios (nome, cpf, funcao, salario) VALUES ($1, $2, $3, $4) RETURNING funcionario_id AS id, nome, cpf, funcao, salario',
            [nome, cpf, funcao, salario]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao adicionar funcionário', err);
        res.status(500).send('Erro ao adicionar funcionário');
    }
});

// Rota para obter um funcionário específico por ID (para edição, se necessário no futuro)
app.get('/funcionarios/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('SELECT funcionario_id AS id, nome, cpf, funcao, salario FROM public.funcionarios WHERE funcionario_id = $1', [id]);
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Funcionário não encontrado');
        }
    } catch (err) {
        console.error('Erro ao buscar funcionário', err);
        res.status(500).send('Erro ao buscar funcionário');
    }
});

// Rota para atualizar um funcionário existente
app.put('/funcionarios/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, cpf, funcao, salario } = req.body;
    try {
        const result = await pool.query(
            'UPDATE public.funcionarios SET nome = $1, cpf = $2, funcao = $3, salario = $4 WHERE funcionario_id = $5 RETURNING funcionario_id AS id, nome, cpf, funcao, salario',
            [nome, cpf, funcao, salario, id]
        );
        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).send('Funcionário não encontrado');
        }
    } catch (err) {
        console.error('Erro ao atualizar funcionário', err);
        res.status(500).send('Erro ao atualizar funcionário');
    }
});

// Rota para deletar um funcionário
app.delete('/funcionarios/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('DELETE FROM public.funcionarios WHERE funcionario_id = $1', [id]);
        if (result.rowCount > 0) {
            res.status(204).send(); // 204 No Content - sucesso, sem corpo na resposta
        } else {
            res.status(404).send('Funcionário não encontrado');
        }
    } catch (err) {
        console.error('Erro ao deletar funcionário', err);
        res.status(500).send('Erro ao deletar funcionário');
    }
});