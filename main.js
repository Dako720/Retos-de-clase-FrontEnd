const formulario    = document.getElementById('formulario');  
const inputTarea    = document.getElementById('inputTarea');   
const listaTareas   = document.getElementById('listaTareas');  
 
formulario.addEventListener('submit', function(evento) { 

    evento.preventDefault(); 
     inputTarea.focus();

    const textoTarea = inputTarea.value.trim(); // elimina espacios al inicio y al final

    if (textoTarea === '') { 
        return;
    }
    crearTarea(textoTarea); 
    inputTarea.value = ''; // Limpia
   
});



function crearTarea(texto) {

    
    const li = document.createElement('li'); 
    console.log(li); 

    // CHECKBOX
    const checkbox = document.createElement('input'); 
    console.log(checkbox);
    checkbox.type = 'checkbox'; 

    checkbox.addEventListener('change', function() { 
       
        li.classList.toggle('completada', checkbox.checked); //.toggle agrega o quita la clase 'completada' según el estado del checkbox
    
    });


    // Lo que ingresa el usuario
    const span = document.createElement('span'); 
    console.log(span);  
    span.textContent = texto; // Ponemos el texto que escribió el usuario


    // ELIMINAR
    const btnEliminar = document.createElement('button'); 
    btnEliminar.textContent = '🗑️'; 

    btnEliminar.addEventListener('click', function() {
        li.remove();          
    });


    // Enlaces del <li>

    li.appendChild(checkbox); 
    li.appendChild(span);        
    li.appendChild(btnEliminar);

    listaTareas.appendChild(li); 

}

