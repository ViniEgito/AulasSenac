function addItem(){
    // Seleciona o input pelo ID e pega o valor digitado
    let valor = document.getElementById("novoItem").value;
    
    // trim() remove espaços no inicio e fim; verificamos se não está vazio
    if (valor.trim() !== ""){
        // Cria um novo elemento <li> que vai pra lista
        let li = document.createElement("li");

        // Define o texto do <li> como o valor digitado pelo usuário
        li.innerText = valor;

        // Adiciona um botão de remover ao lado do item
        let removeBtn = document.createElement("button");
        removeBtn.innerText = "Remover";
        removeBtn.onclick = function() {
            li.remove();
        };
        
        li.appendChild(removeBtn);

        // Adiciona eventos de mouse para destacar em ciano
        li.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'cyan';
        });
        
        li.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });

        // Adiciona o novo <li> na lista <ul>
        document.getElementById("lista").appendChild(li);

        // Limpa o input para que o usuário possa digitar outro item
        document.getElementById("novoItem").value = "";
    }
    else {
        // Se o input estiver vazio, mostra um alerta
        alert("Digite algum valor antes de adicionar");
    }
}
