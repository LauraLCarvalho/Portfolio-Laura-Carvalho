const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}


const campoTemperatura = document.getElementById("temperatura");
const campoUmidade = document.getElementById("umidade");
const campoPresenca = document.getElementById("presenca");

if (campoTemperatura && campoUmidade && campoPresenca) {
  const valorTemperatura = document.getElementById("valor-temperatura");
  const valorUmidade = document.getElementById("valor-umidade");
  const titulo = document.getElementById("resultado-titulo");
  const texto = document.getElementById("resultado-texto");
  const estadoVentilador = document.getElementById("estado-ventilador");
  const estadoNevoa = document.getElementById("estado-nevoa");

  function atualizar() {
    const temperatura = Number(campoTemperatura.value);
    const umidade = Number(campoUmidade.value);
    const temGente = campoPresenca.checked;
    let ventilador = false;
    let nevoa = false;

    if (!temGente) {
      titulo.textContent = "Modo de espera";
      texto.textContent = "Ninguém na parada: nada é ligado, para não gastar água nem energia.";
    } else if (umidade >= 85) {
      ventilador = true;
      titulo.textContent = "Só ventilação";
      texto.textContent = "O ar está saturado: a névoa não evaporaria e molharia as pessoas, então só o ventilador funciona.";
    } else if (temperatura >= 28) {
      ventilador = true;
      nevoa = true;
      titulo.textContent = "Ventilação e névoa";
      texto.textContent = "Calor e ar com espaço para evaporar: a névoa esfria o ambiente e o ventilador espalha o ar fresco.";
    } else {
      ventilador = true;
      titulo.textContent = "Só ventilação";
      texto.textContent = "Temperatura amena: o ventilador já é suficiente.";
    }

    valorTemperatura.textContent = temperatura;
    valorUmidade.textContent = umidade;
    estadoVentilador.classList.toggle("ligado", ventilador);
    estadoNevoa.classList.toggle("ligado", nevoa);
  }

  campoTemperatura.addEventListener("input", atualizar);
  campoUmidade.addEventListener("input", atualizar);
  campoPresenca.addEventListener("change", atualizar);
  atualizar();
}
