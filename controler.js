let produtos = [

    { nome: "Arroz 5kg", preco: 22.90, categoria: "Alimento", estoque: 10 },

    { nome: "Refrigerante 2L", preco: 8.50, categoria: "Bebida", estoque: 5 },

    { nome: "Sabonete", preco: 2.30, categoria: "Higiene", estoque: 20 }

];

/* ESSE MÉTODO LISTA TODOS OS PRODUTOS CADASTRADOS NO ARRAY*/
function ListaProdutos() {
    // PEGA O ARRAY E RODA O LOOPING ATÉ O FINAL DELE
    for (var i = 0; i < produtos.length; i++) {
        alert(` 
                Nome: ${produtos[i].nome}
                Preço: R$${produtos[i].preco.toFixed(2)}
                Categoria: ${produtos[i].categoria}
                Estoque: ${produtos[i].estoque}un`);
    }
    if (produtos == null) {
        alert('Lista vazia')
    }
}

function CadastroProdutos() {

    // VERIFICA O CAMPO DO INPUT, SE ESTIVER VAZIO E CLICAR EM OK O PROGRAMA PARA E RETORNA O ALERT
    const nomeProduto = prompt('Digite o nome do produto:');
    if (!nomeProduto) {
        alert("Campo nome não pode estar vazio");
        return;
    }

    // VERIFICA SE O PREÇO É MAIOR OU IGUAL A 0
    const precoProduto = Number(prompt('Digite o preço do produto:'));
    if (precoProduto <= 0) {
        alert("Campo preço tem que ser maior ou igual a zero(0)");
        return;
    }


    // VERIFICA O CAMPO DO INPUT, SE ESTIVER VAZIO E CLICAR EM OK O PROGRAMA PARA E RETORNA O ALERT
    const categoriaProduto = prompt('Digite o nome da categoria: ');
    if (!categoriaProduto) {
        alert("Campo categoria não pode estar vazio");
        return;
    }


    // VERIFICA SE O PREÇO É MAIOR OU IGUAL A 0
    const estoqueProduto = Number(prompt('Digite a quantidade do produto:'));
    if (estoqueProduto <= 0) {
        alert("Campo estoque tem que ser maior ou igual a zero(0)");
        return;
    }

    // UNIFICA OS VALORES DO NOVO PRODUTO PRA SER INSERIDO COMO UM ITEM SÓ
    const novoProduto = {
        nome: nomeProduto, //NOME ANTES DO :, É UMA REFERENCIA DIRETA AO CAMPO CONTIDO NO ARRAY;
        preco: precoProduto,
        categoria: categoriaProduto,
        estoque: estoqueProduto
    };

    //ADICIONA O NOVO PRODUTO AO ARRAY
    produtos.push(novoProduto);

    alert(`PRODUTOS CADASTRADO COM SUCESSO!
       Nome: ${nomeProduto}
       Preço: R$${precoProduto.toFixed(2)}
       Categoria: ${categoriaProduto}
       Estoque: ${estoqueProduto}un`)
}

function TotalEstoque() {
    //PEGA A QUANTIDADE DE PRODUTOS CADASTRADOS
    let qtdProdutosCadastrados = produtos.length;
    let somaEstoque = 0;
    let somaPreco = 0;
    let multTotalEstoque = 0;

    //PEGAR O TOTAL DE DO ESTOQUE E O VALOR TOTAL DOS PRODUTOS
    for (let i = 0; i < produtos.length; i++) {
        somaEstoque += produtos[i].estoque; // SOMA A QUANTIDADE DO ESTOQUE
        somaPreco += produtos[i].preco; // SOMA O PREÇO DOS PRODUTOS
        multTotalEstoque = somaPreco * somaEstoque; // CALCULO PARA O PREÇO TOTAL COM BASE NO ESTOQUE
    }

    alert(`TOTAL ESTOQUE
        Total de produtos cadastrados: ${qtdProdutosCadastrados}
        Soma das quantidades em estoque: ${somaEstoque}
        Valor total do estoque: R$${multTotalEstoque.toFixed(2)}`);
}

function FiltroCategoria() {
    let opcao;

    // LOOPING PRINCIPAL DO MENU QUE SÓ SAI ESCOLHENDO A OPÇÃO ZERO(0)
    do {
        opcao = Number(prompt(
            `FILTRO POR CATEGORIA
            1) ALIMENTO
            2) BEBIDA
            3) HIGIENE
            0) SAIR`
        ));

        switch (opcao) {
            case 1:
                // PERCORRE O LOOPING COM BASE NO TAMANHO DO ARRAY
                for (var i = 0; i < produtos.length; i++) {
                    // VERIFICA SE A CATEGORIA É IGUAL A ALIMENTO
                    if (produtos[i].categoria == 'Alimento') {
                        alert(
                            `Nome: ${produtos[i].nome}
                            Preço: R$${produtos[i].preco.toFixed(2)}
                            Categoria: ${produtos[i].categoria}
                            Estoque: ${produtos[i].estoque}un`);
                    }
                }
                break;
            case 2:
                for (var i = 0; i < produtos.length; i++) {
                    if (produtos[i].categoria == 'Bebida') {
                        alert(
                            `Nome: ${produtos[i].nome}
                            Preço: R$${produtos[i].preco.toFixed(2)}
                            Categoria: ${produtos[i].categoria}
                            Estoque: ${produtos[i].estoque}un`);
                    }
                }
                break;
            case 3:
                for (var i = 0; i < produtos.length; i++) {
                    if (produtos[i].categoria == 'Higiene') {
                        alert(
                            `Nome: ${produtos[i].nome}
                            Preço: R$${produtos[i].preco.toFixed(2)}
                            Categoria: ${produtos[i].categoria}
                            Estoque: ${produtos[i].estoque}un`);
                    }
                }
                break;
            case 0:
                break;
        }

        //ELE RODA ATÉ A A OPÇÃO SEJA DIFERENTE DE ZERO(0)  
    } while (opcao != 0);

}

function ModoAdmin() {
    let inserirSenha = null;
    const senha = 1234;
    const tentativa = 3;
    do {
        // LIMITE DE 3 TENTATIVAS
        // ENQUANTO A SENHA ESTIVER ERRADA, VAI RETORNAR MENSAGEM DE ERRO
        for (let i = 1; i <= tentativa; i++) {
            inserirSenha = Number(prompt("Digite a senha: "))
            if (inserirSenha != senha) {
                alert('Senha incorreta, tente novamente');
                if (i >= 3) {
                    alert('Limite de tentativas excedidas');
                }
            }
            // ASSIM QUE ACERTAR A SENHA A LISTA VAI SER ESVAZIADA
            else {
                produtos = [];
                alert('Lista resetada com sucesso!');
                return;
            }
        }
    } while (inserirSenha == senha);
}

function Sair() {
    document.writeln(`NÃO TIVE IDEIA MELHOR PRA SAIR DO SISTEMA, ENTÃO COPIEI DO ALAN. <br><br><br>`);
    document.writeln(`ANTES DE IR EMBORA, GOSTARIA DE RECITAR UM POEMA: <br><br><br><br><br>`);
    document.writeln(`Mamãe querida,<br> meu coração por ti bate <br> como caroço de abacate! <br> Mamãe querida <br> meu coração por ti bate <br> como sinos de chocolate!`);

}