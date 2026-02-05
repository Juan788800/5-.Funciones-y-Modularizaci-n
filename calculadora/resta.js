
import esNumero from './validar.js';
export const  restas = ( a , b) => {
    if (!esNumero(a)) {
        throw new Error ("tiene que ser un numero");
    }
    if (!esNumero(b)) {
        throw new Error ("tiene que ser un numero");
    }
    return a - b;
}