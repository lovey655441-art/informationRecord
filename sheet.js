let editIndex = null;
function showAllItems() {
       let tableBody = document  .getElementById("tableBody");
         tableBody.innerHTML = "";
         let oldData = localStorage.getItem("contactData");
         let list = JSON.parse(oldData);
         console.log(list);
         let foreach = (function (item, index) {
            let row = tableBody.insertRow();
             row .insertCell(0).textContent = item.name;
             row .insertCell(1).textContent = item.number;
             row .insertCell(2).textContent = item.email;
             row .insertCell(3).textContent = item.message;
             let actioncell= row.insertCell(4);
             let editbutton = document.createElement("button");
               editbutton .textContent= "Edit";
               editbutton .classList = "btn btn-success";
                     editbutton.onclick = function(){
                        editItem(index)
                     }
               actioncell.appendChild(editbutton);
            let deleteButton = document.createElement("button");
               deleteButton.textContent ="Delete"
               deleteButton.classList = "btn btn-danger ms-2";
               deleteButton.onclick = function (){
                   deleteItem(index)
               }
               actioncell.appendChild(deleteButton);
         })
         function editItem(index){
           let list = JSON.parse(localStorage.getItem("contactData"))
           let item = list [index]
          document.getElementById("name").value = item.name;
          document.getElementById("number").value = item.number
           document.getElementById("email").value = item.email;
          document.getElementById("message").value = item.message;
          
          editIndex=index
                    bootstrap.Modal.getOrCreateInstance(document.getElementById("formModal")).show();
         }
         list.forEach(foreach);
}
showAllItems();

function deleteItem(index){
    let list = JSON.parse(localStorage.getItem("contactData"));
   list.splice(index,1); 
    localStorage.setItem("contactData", JSON.stringify(list));
    showAllItems();
}
function openAdd() {
    document.getElementById("name").value = "";
    document.getElementById("number").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
    editIndex = null;
}