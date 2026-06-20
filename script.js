var ToDocontainer = document.getElementById('ToDocontainer');
var AddButton = document.getElementById('AddToDo');
var inputField = document.getElementById('inputField');

AddButton.onclick = function(){
    // vérifier si l'input est vide
    if (inputField.value != "") {
        // alert('vous avez cliquez sur +')
        var paragraphe = document.createElement('p');
    //     // si input n'est pas vide cree un paragraphe
     
    }
    // // valoriser le pargraphe
        paragraphe.innerText = inputField.value ;
        // styliser le paragraphe
        paragraphe.classList.add("paragraphe_style");
       

    //     // inserere un paragraphe
         ToDocontainer.appendChild(paragraphe);
    

   //  vider l'input quant le paragraphes est ajputer
        inputField.value = "";
    // barrer le paragrphe
        paragraphe.addEventListener("click",function(){
            paragraphe.classList.add('paragraphe_click');
            
        })
    // supprimer la tâche quant onclique sur double clique
        paragraphe.addEventListener("dblclick",function(){
        ToDocontainer.removeChild(paragraphe);
        
    })
        
    
}

