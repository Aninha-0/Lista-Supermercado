function atualizarTotais() {
  let totalGeral = 0;
  const linhas = document.querySelectorAll(".lista tbody tr");

  linhas.forEach(linha => {
    const qtd = parseFloat(linha.querySelector(".qtd").value) || 0;
    const preco = parseFloat(linha.querySelector(".preco").value) || 0;
    const totalLinha = qtd * preco;
    linha.querySelector(".linhaTotal").textContent = totalLinha.toFixed(2);
    totalGeral += totalLinha;
  });

  document.getElementById("totalGeral").textContent = totalGeral.toFixed(2);
}

// Atualiza sempre que digitar algo
document.querySelectorAll(".qtd, .preco").forEach(input => {
  input.addEventListener("input", atualizarTotais);
});

// Quando marcar "OK", destacar a linha
document.querySelectorAll(".ok").forEach(check => {
  check.addEventListener("change", () => {
    const linha = check.closest("tr");
    if (check.checked) {
      linha.style.backgroundColor = "#d4eddaaf"; // verde claro
    } else {
      linha.style.backgroundColor = "";
    }
  });
});