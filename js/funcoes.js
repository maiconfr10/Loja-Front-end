function alterarQtd(produto, acao) {
    const qtdElemento = document.getElementById("qtd_" + produto);
    const valorElemento = document.getElementById("valor_" + produto);
    const totalElemento = document.getElementById("total_" + produto);

    let qtd = parseInt(qtdElemento.innerHTML);
    let valor = parseFloat(valorElemento.innerHTML);

    if (acao === "+") {
        qtd++;
    } else if (acao === "-") {
        if (qtd > 0) {
            qtd--;
        } else {
            alert("A quantidade não pode ser menor que zero!");
            return;
        }
    }

    // Atualiza a quantidade e o total do produto específico
    qtdElemento.innerHTML = qtd;
    totalElemento.innerHTML = (qtd * valor).toFixed(2);

    // Sempre que alterar a quantidade, chama a soma do carrinho
    somarTotal();
}

function somarTotal() {
    // Seleciona todos os elementos que possuem a classe 'item-total'
    const subtotais = document.querySelectorAll('.item-total');
    let totalGeral = 0;

    subtotais.forEach(item => {
        totalGeral += parseFloat(item.innerHTML) || 0;
    });

    // Atualiza o valor no rodapé
    document.getElementById("valor_total_carrinho").innerHTML = totalGeral.toFixed(2);
}