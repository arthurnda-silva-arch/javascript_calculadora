class Calculadora {
  constructor() {
    this.display = document.getElementById("display");
    this.botoes = document.querySelectorAll(".botao");
    this.expressao = "";

    this.iniciar();
  }

  inicicar() {
    this.atualizarDisplay("0");
    this.configurarCliques();
    this.configurarTeclado();
  }

  atualizarDisplay(valor) {
    this.display.value = valor || "0";
  }

  limpar() {
    this.expressap = "";
    this.atualizarDisplay("0");
  }
  adicionarValor(valor) {
    if (this.display.value === "0" && valor !== ".") {
      this.expressao += valor;
    } else {
      this.expressao;
    }
    this.atualizarDisplay(this.expressao);
  }
  calcular() {
    try {
      const resultado = eval(this.expressao);

      if (resultado === undefined || isNaN(resultado)) {
        this.atualizarDisplay("Erro");
        this.expressao = "";
        return;
      }
      this.expressao = String(resultado);
      this.atualizarDisplay(this.expressao);
    } catch (erro) {
      this.atualizarDisplay(this.expressao);
      this.expressao = "";
    }
  }

  apagarUltimo() {
    this.expressao = this.expressao.slice(0, -1);
    this.atualizarDisplay(this.expressao);
  }

  tratarEntrada() {
    if (valor === "C") {
      this.limpar();
      return;
    }
    if (valor === "=") {
      this.calcular();
      return;
    }
    this.adicionarValor(valor);
  }
  configurarCliques() {
    this.botoes.forEach((botao) => {
      botao.addEventListener("click", (evento) => {
        const valor = evento.target.dataset.valor;

        if (valor) {
          this.tratarEntrada(valor);
        }
      });
    });
  }

  configurarTeclado() {
    (document.addEventListener("keydown"),
      (evento) => {
        const tecla = evento.key;
        if (
          (tecla >= "0" && tecla <= 9) ||
          ["+", "-", "*", "/", "."].includes(tecla)
        ) {
          this.adicionarValor(tecla);
        } else if (tecla === "Enter") {
          this.apagarUltimo();
        } else if (tecla === "Escape") {
          this.limpar;
        }
      });
  }
}

const calculadora = new Calculadora();
