let string = "Hola";
let num = 3
let boolean = true
let boolean2 = false
const num2=4

console.log(string)
console.log(num)
console.log(num2)

console.log(num/num2)
console.log(num)

let finishedProject = false;

function MakeProject(){
    if(!finishedProject){
        return "Buen trabajo!"
    }else{
        return "Sigue trabajando!"
    }
}

console.log(MakeProject())

console.log(finishedProject ? "buen trabajo" : "Ponte hacer el proyecto")

function RepatirFylers(){
    return "Repartido"
}

for(let step = 0; step < 20; step++){
    console.log(RepatirFylers())
}

function PedirAyuda(persona = "compi"){
    return "Necesito ayuda" +" "+ persona
}
console.log(PedirAyuda())
console.log(PedirAyuda("Judith"))

let array=[
    "Hola",
    "Adios"
]

console.log(array)

let array2=[
    {
        name: "Lorena"
    },
    {
        name:"Umar"
    }
]

console.log(array2)

