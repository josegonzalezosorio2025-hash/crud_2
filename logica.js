let nombre=document.getElementById("nombre")
let numero=document.getElementById("numero")
let correo=document.getElementById("correo")
let boton=document.getElementById("boton")
let caja=document.getElementById("caja")
let arreglo=[]

boton.addEventListener("click", tarea)
function tarea(){
const objeto={
nombre:nombre.value,
dpi:dpi.value,
correo:correo.value
}

arreglo.push(objeto)
console.log(arreglo)

caja.innerHTML=caja.innerHTML+
`<div>
<p>${objeto.nombre}</p>
<p>${objeto.dpi}</p>
<p>${objeto.correo}</p>
</div>`
}

