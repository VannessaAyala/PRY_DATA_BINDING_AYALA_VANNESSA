import { LitElement, html } from "lit";

export class SumarDosNumeros extends LitElement{

    static properties ={
        num1:{type: Number},
        num2:{type: Number},
        resultado:{type: Number},
        error:{type: String}
    }

    constructor(){
        super();
        this.num1 = 20;
        this.num2 = 30;
        this.resultado = 0;
        this.error = "";
        this.calcular();
    }

    validar(valor){
        if (valor.trim() === "" || isNaN(valor)) {
            this.error = "dato no válido";
            return false;
        }

        this.error = ""; 
        return true;
    }

    actualizarNum1(e){
        const valor = e.target.value;

        if (this.validar(valor)) {
            this.num1 = Number(valor);
            this.calcular();
        }
    }

    actualizarNum2(e){
        const valor = e.target.value;

        if (this.validar(valor)) {
            this.num2 = Number(valor);
            this.calcular();
        }
    }

    calcular(){
        this.resultado = this.num1 + this.num2;
    }

    render(){
        return html`
            <div>
                <input type="number" @input="${this.actualizarNum1}" value="${this.num1}">
                <input type="number" @input="${this.actualizarNum2}" value="${this.num2}">
                <p>La suma es: <strong>${this.error ? this.error : this.resultado}</strong></p>
            </div>
        `;
    }
}

customElements.define('sumar-dos-numeros', SumarDosNumeros);
