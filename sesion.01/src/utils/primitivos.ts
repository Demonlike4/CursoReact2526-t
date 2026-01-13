const nombre: string= "pepe";
const edad: number = 20;
const esEstudiante: boolean= true;
const nulo:null= null;
const indefinido: undefined= undefined;

const lenguajes: string[] = ["JavaScript", "TypeScript", "React"];
const numeros: numbre[] = [1,2,3,4,5];

//Array de objetos
let usuarios : {nombre:string, edad:number }[]= [
  {nombre:"pepe", edad:20},
  {nombre:"ana", edad:25}
];

//solo un tipo de objeto

let persona: {nombre:string, edad:number, activo:boolean}={
    nombre:"María",
    edad:30,
    acrtivo:true
}

// Las interfaces o CONTRATOS.  Una interfaz es un cntrato que define la forma de un objeto. Las interfaces se definen con la primera letra en mayúscula.

interface Usuario {
    id:number
    nombre:string
    email:string
    edad?:number
    activo:boolean
}

const usuario1:Usuario = {
    id:1,
    nombre:"Ramón",
    email:"ramon@gmail.com",
    activo:false
}

const usuario2:Usuario = {
    id:2,
    nombre:"Marta",
    email:"marta@gmail.com",
    edad:20,
    activo:true
}