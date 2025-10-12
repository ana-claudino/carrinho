let valorTotal;
limpar();

function adicionar() {
    //recuperar valores: nome do produto, quantidade e valor
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;

    let subtotal = valorUnitario * quantidade;
    
    //adicionar ao carrinho
    let carrinho = document.getElementById('lista-produtos');

    //minha interpretação pra solucionar o problema de alertar produto ou quantidade inválidos
    /*if (produto != document.getElementById('produto').value || quantidade <= 0) {
        alert('Erro! Selecione um produto ou uma quantidade válidos');
        limpar();
        return;
    } else {
       carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R${subtotal}</span>
    </section>`;
    } */

    //solução da alura 
    // Verificar se o produto selecionado é válido
    if (!produto || produto.trim() === "") { //produto.trim() === "" confere se após a remoção dos espaços em branco (trim) a string fica vazia
        alert("Selecione um produto válido.");
        return;
    }


    // Verificar se a quantidade inserida é válida
    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Insira uma quantidade válida.");
        return;
    }


    //atualizar total
    valorTotal = valorTotal + subtotal;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${valorTotal}`;
    document.getElementById('quantidade').value = 0;
}

function limpar() {
    valorTotal = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0,00';
    document.getElementById('quantidade').value = 0 //não tinha na função, no cód original. coloquei por conta do if.
}