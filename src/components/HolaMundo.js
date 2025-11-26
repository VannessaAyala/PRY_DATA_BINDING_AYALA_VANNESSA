import { LitElement, html, css } from "lit";

export class HolaMundo extends LitElement{

    nombre = "VANNESSA";
    apellido = "AYALA";

    NOMBRES_COMPLETOS = this.nombre+" "+this.apellido;
    nombrescompletos = `${this.nombre} ${this.apellido}`;
    //nombrescompletos = `${this.nombre+" "+this.apellido}`;

    render(){

        return html `
        
            <p>HOLA ${this.nombrescompletos}</p>
        
        `;
        
    }




}

customElements.define('hola-mundo', HolaMundo);