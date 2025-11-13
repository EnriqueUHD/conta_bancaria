import { Conta } from "../Model/Conta";
import { contaRepository } from "../Repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements contaRepository{
    
    
    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 0;
    
    
      listarTodas(): void {
        for (let conta of this.listaContas){
            conta.visualizar();
        }
    }
    
    
    cadastrar(conta: Conta): void {
          this.listaContas.push(conta);
          console.log(colors.fg.green, "\nA Conta número: " + conta.numero + " foi criada com sucesso!", colors.reset);
    }
    
    
    
    
    procurarPorNumero(numero: number): void {
       let buscaConta = this.buscarNoArray(numero);

       if (buscaConta != null){
           buscaConta.visualizar();
       } else
        console.log(colors.fg.red,"\nA Conta numero: " + numero + " não foi encontrada!", colors.reset);
    }

  
    public gerarNumero(): number {
        return ++ this.numero;
    }


    atualizar(conta: Conta): void {
        let buscaConta = this.buscarNoArray(conta.numero);

        if (buscaConta != null) {
            this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
            console.log(colors.fg.green, "\nA Conta numero: " + conta.numero + " foi atualizada com sucesso!", colors.reset);
        } else 
            console.log(colors.fg.red, "\nA Conta numero: " + conta.numero + " não foi encontrada!", colors.reset);
    }
    deletar(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);

        if (buscaConta != null) {
            this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
            console.log(colors.fg.green, "\nA Conta numero: " + numero + " foi apagada com sucesso!", colors.reset);
        } else
            console.log(colors.fg.red,"\nA Conta numero: " + numero + " não foi encontrada!", colors.reset);
    }
    sacar(numero: number, valor: number): void {
        throw new Error("Method not implemented.");
    }
    depositar(numero: number, valor: number): void {
        throw new Error("Method not implemented.");
    }
    transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
        throw new Error("Method not implemented.");
    }

   

    public buscarNoArray(numero: number): Conta | null {

        for (let conta of this.listaContas){
            if(conta.numero === numero)
                return conta;
        }

        return null;
    }
    
    
}