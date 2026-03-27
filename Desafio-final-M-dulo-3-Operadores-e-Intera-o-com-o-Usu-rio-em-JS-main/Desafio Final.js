function descobrir() {
  let data = document.getElementById("data").value;

  if (!data) {
    alert("Por favor, selecione uma data!");
    return;
  }

  let dia = new Date(data).getDate();
  let mes = new Date(data).getMonth() + 1;

  let signo = "";
  let cavaleiro = "";
  let descricao = "";
  let imagem = "";

  // Lógica dos signos
  if ((mes == 3 && dia >= 21) || (mes == 4 && dia <= 19)) {
    signo = "Áries";
    cavaleiro = "Mu";
    imagem = "./aries.jpg";
    descricao = "Mestre da telecinese e proteção.";
  } 
  else if ((mes == 4 && dia >= 20) || (mes == 5 && dia <= 20)) {
    signo = "Touro";
    cavaleiro = "Aldebaran de Touro";
    imagem = "./touro.jpg";
    descricao = "Força bruta e golpes devastadores.";
  } 
  else if ((mes == 5 && dia >= 21) || (mes == 6 && dia <= 20)) {
    signo = "Gêmeos";
    cavaleiro = "Saga de Gêmeos";
    imagem = "./gemeos.jpg";
    descricao = "Dualidade e poder mental extremo.";
  } 
  else if ((mes == 6 && dia >= 21) || (mes == 7 && dia <= 22)) {
    signo = "Câncer";
    cavaleiro = "Máscara da Morte";
    imagem = "./cancer.jpg";
    descricao = "Manipulação das almas.";
  } 
  else if ((mes == 7 && dia >= 23) || (mes == 8 && dia <= 22)) {
    signo = "Leão";
    cavaleiro = "Aiolia";
    imagem = "./leão.jpg";
    descricao = "Velocidade e golpes de luz.";
  } 
  else if ((mes == 8 && dia >= 23) || (mes == 9 && dia <= 22)) {
    signo = "Virgem";
    cavaleiro = "Shaka";
    imagem = "./virgem.jpg";
    descricao = "O homem mais próximo de Deus.";
  } 
  else if ((mes == 9 && dia >= 23) || (mes == 10 && dia <= 22)) {
    signo = "Libra";
    cavaleiro = "Dohko";
    imagem = "./libra.jpg";
    descricao = "Guardião das armas sagradas.";
  } 
  else if ((mes == 10 && dia >= 23) || (mes == 11 && dia <= 21)) {
    signo = "Escorpião";
    cavaleiro = "Milo";
    imagem = "./escorpiao.jpg";
    descricao = "Golpes precisos e venenosos.";
  } 
  else if ((mes == 11 && dia >= 22) || (mes == 12 && dia <= 21)) {
    signo = "Sagitário";
    cavaleiro = "Aiolos";
    imagem = "./sagitario.jpg";
    descricao = "Justiça e precisão absoluta.";
  } 
  else if ((mes == 12 && dia >= 22) || (mes == 1 && dia <= 19)) {
    signo = "Capricórnio";
    cavaleiro = "Shura";
    imagem = "./capricornio.jpg";
    descricao = "Espada sagrada Excalibur.";
  } 
  else if ((mes == 1 && dia >= 20) || (mes == 2 && dia <= 18)) {
    signo = "Aquário";
    cavaleiro = "Camus";
    imagem = "./aquario.jpg";
    descricao = "Controle total do gelo.";
  } 
  else {
    signo = "Peixes";
    cavaleiro = "Afrodite";
    imagem = "./peixes.jpg";
    descricao = "Rosas mortais e beleza letal.";
  }

  document.getElementById("resultado").innerHTML = `
    <h2>${signo}</h2>
    <img src="${imagem}" alt="${signo}" style="max-width:200px;">
    <p><strong>Cavaleiro:</strong> ${cavaleiro}</p>
    <p>${descricao}</p>
  `;
}