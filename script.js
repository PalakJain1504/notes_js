const newNote= document.querySelector("#newNote");
const delNote= document.querySelector(".notes i");
const noteList= document.querySelector(".notes-app");
const notes= document.querySelector(".notes");
const notePara= document.querySelectorAll(".input-box");

getData();

function addNote(){
    let element= document.createElement("div");
    element.classList.add("notes");
    element.innerHTML= `<p contenteditable="true" class="input-box"> </p>
                <i class="fa-solid fa-trash"></i>`;
    noteList.appendChild(element);
    

    
}

noteList.addEventListener("click",(e)=>{
   let target=e.target;
   if(target.tagName==='I'){
    target.parentElement.remove();
   saveData();
   }

    
})
noteList.addEventListener("input",(e)=>{
    if(e.target.classList.contains("input-box")){
        saveData();
    }
})

function saveData(){
  
    localStorage.setItem('NoteData',noteList.innerHTML);

}
function getData(){
    noteList.innerHTML=localStorage.getItem("NoteData") || "";
}


document.addEventListener('keydown',event=>{
    if(event.key==='Enter'){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})