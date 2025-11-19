document.getElementById("form-contato")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const empresa = document.getElementById("empresa").value;
  const telefone = document.getElementById("telefone").value;
  const email = document.getElementById("email").value;
  const tipo = document.getElementById("tipo").value;
  const urgencia = document.getElementById("urgencia").value;
  const descricao = document.getElementById("descricao").value;

  const mensagem = `Olá, sou ${nome} (${empresa || "Pessoa Física"}).
📞 Telefone: ${telefone}
📧 E-mail: ${email}
🧩 Tipo de suporte: ${tipo}
⚠️ Urgência: ${urgencia}
📝 Descrição: ${descricao}`;

  const url = `https://wa.me/5511914828652?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
});
