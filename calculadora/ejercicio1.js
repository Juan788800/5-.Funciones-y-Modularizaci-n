import {sumas , restas } from './index.js';

      

try {
    let resultado = sumas (4,9);
    console.log (resultado);
} catch (error) {
    console.log ("Se ha producido un error: " + error.message);
}