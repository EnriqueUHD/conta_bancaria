const pessoa = {
  nome: 'João Pedro',
  idade: 30,
  visualizar: function() {
    console.log('Olá! Meu nome é: ' + this.nome);
  }
};

// Acessa o atributo nome
console.log(pessoa.nome);

// Acessa o método visualizar()
pessoa.visualizar();


