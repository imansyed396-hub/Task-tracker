const arr=new Array();

function addtask(){
    let text=document.getElementById("task")
    let data=text.value;
   if(data==""){
    alert("please enter ay task,task  field is empty");
   }
   else{
arr.push(data);
//console.log(arr)
   
    document.getElementById("task-container").innerHTML+=`<p class="mark"> ${data} &nbsp;&nbsp; <button  class="delete-btn">x</button> </p>`;
    text.value="";
    let dele=document.getElementsByClassName("delete-btn");
    for(let i=0;i<dele.length;i++){
    dele[i].addEventListener("click",function(e){
     deletetask(e);
      
    });
    let mark=document.getElementsByClassName("mark");
    for(let i=0;i<mark.length;i++){
        mark[i].addEventListener("click",function(e){
          marktask(e); 
        });
    }
}
}
}
function deletetask(e){
       e.target.parentElement.remove();
}
function marktask(e){
     e.target.style.textDecoration="line-through";
            e.target.style.color = "green";
}
document.getElementById("add").addEventListener("click",function(){
   addtask();
   });


    

