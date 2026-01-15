function sortear() {
   // 1. Captura os valores (Corrigido parseInt e .checked)
   const quantidade = parseInt(document.getElementById("quantidade").value);
   const de = parseInt(document.getElementById("min").value);
   const ate = parseInt(document.getElementById("max").value);
   const naoRepetir = document.getElementById("nao-repetir").checked;

   // TODO O CÓDIGO ABAIXO PRECISA ESTAR DENTRO DA FUNÇÃO SORTEAR

   // 2. Validação básica (Corrigido texto do alert)
   if (de >= ate) {
      alert('O valor "Do número" deve ser menor que o "Até o número".');
      return;
   }

   if (naoRepetir && quantidade > ate - de + 1) {
      alert(
         "A quantidade de números é maior que o intervalo disponível para não repetir."
      );
      return;
   }

   // 3. Lógica do sorteio
   let sorteados = [];

   if (naoRepetir) {
      let conjunto = new Set();
      while (conjunto.size < quantidade) {
         conjunto.add(gerarNumeroAleatorio(de, ate));
      }
      sorteados = [...conjunto];
   } else {
      for (let i = 0; i < quantidade; i++) {
         sorteados.push(gerarNumeroAleatorio(de, ate));
      }
   }

   // 4. Exibir o resultado e alterar botões
   exibirResultado(sorteados);
   alterarStatusBotao();
} // AQUI TERMINA A FUNÇÃO SORTEAR

function gerarNumeroAleatorio(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min;
}

function exibirResultado(numeros) {
   const campoResultado = document.getElementById("lista-resultado");
   // Corrigido o fechamento da span </span>
   campoResultado.innerHTML = numeros
      .map((num) => `<span class="numero-sorteado">${num}</span>`)
      .join("");
}

function alterarStatusBotao() {
   const btnReiniciar = document.getElementById("btn-reiniciar");
   const btnSortear = document.getElementById("btn-sortear");

   if (btnReiniciar.hasAttribute("disabled")) {
      btnReiniciar.removeAttribute("disabled");
      btnSortear.setAttribute("disabled", "true");
   } else {
      btnReiniciar.setAttribute("disabled", "true");
      btnSortear.removeAttribute("disabled");
   }
}

function reiniciar() {
   document.getElementById("quantidade").value = 1;
   document.getElementById("min").value = 1;
   document.getElementById("max").value = 100;
   document.getElementById("nao-repetir").checked = false;
   // Corrigido o fechamento da span </span>
   document.getElementById(
      "lista-resultado"
   ).innerHTML = `<span class="placeholder">Os números aparecerão aqui...</span>`;

   alterarStatusBotao();
}
