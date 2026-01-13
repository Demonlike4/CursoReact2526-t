//fuciones tipadas
//crear la funcion sumar: que sume dos números y retorne un numero

function sumar(a:number,b:number):number {
    return a+b;
}

console.log(sumar(2,4));

//Función saludar

function saludar(nombre:string = "Usuario"):void{
    console.log("Bienvenido,", nombre);

}
saludar("Ramon");


//Función con parámetros opcionales
interface Usuario {
    nombre:string
    email:string
    edad?:number
}

function crearUsuario(nombre:string, email:string, edad?:number):Usuario{
    return {
        nombre,
        email,
        edad
    }
}

crearUsuario("Antonio", "antonio@gmail.com", 12);

// types en TypeScript sirve para asociar diferentes tipos a una variable

let id: string | number;
//id= "10";

type Tamano = "small" | "medium" | "large"

let talla: Tamano="large"

//Ejercicio 1: Crear una interfaz llamada producto que tenga id, nombre, precio, disponible y categoría siendo opcional la categoría.
// Declarar una funcion llamada calcularTotal que reciba un array de productos y retorne la suma de los productos que estén disponibles.

interface Producto{
    id:number
    nombre:string
    precio:number
    disponible:boolean
    categoria?:string
}

//Reduce: nombre del array .reduce(() => {}, 0) -> el 0 es el valor inicial
function calcularTotal(productos: Producto[]):number{
    return productos.reduce((total,producto)=>{
        return total + (producto.disponible ? producto.precio: 0)
    }, 0)
}

const misProductos: Producto[]= [
    {
        id:1,
        nombre:"Camisa",
        precio:20, 
        disponible:true, 
        categoria:"Ropa"},
    {
        id:2,
        nombre:"Pantalón",
        precio:30,
        disponible:false},
    {
        id:3,
        nombre:"Zapatos",
        precio:50,
        disponible:true,
        categoria:"Calzado"}
]

const total= calcularTotal(misProductos);
console.log("El total de mis prductos es: ", total)



