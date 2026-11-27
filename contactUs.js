let pendingData = null;
const inputField = document.getElementById("number");
const errorText = document.getElementById("error");
inputField.addEventListener("input", () => {
  const numberPattern = /^\d+$/;
if (inputField.value.length !==10 || !numberPattern.test(inputField.value)) {
errorText.textContent = "Mobile number only 10 digits.";
} else {
errorText.textContent = ""; 
}
});
//email validation
const emailfield = document.getElementById("email");
const emailerror = document.getElementById("emailerror");
emailfield.addEventListener("input", () => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(emailfield.value.length < 10 || !emailPattern.test(emailfield.value)){
        
        emailerror.textContent="Enter a valid email address, like name@example.com"
      }else{
        emailerror.textContent="";
      }
})

//sumbit button
const submitButton = document.getElementById("submit");
const submitError = document.getElementById("submitError");
submitButton.addEventListener("click", (event) => {
  const name = document.getElementById("name").value;
  const number = document.getElementById("number").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name  === "" || number === "" || email === "" || message === "") {
     document.getElementById("submitError").textContent = "Please fill in all the fields.";
     event.preventDefault();
     return ;
  }
  submitError.textContent="";


  let contactData = {
    name: name,
    number: number,
    email: email,
    message: message,
  };
  if(editIndex !==null){
      event.preventDefault();
    pendingData= contactData;
      bootstrap.Toast.getOrCreateInstance(document.getElementById("confirm")).show();
      return
  }
  setitem("contactData", contactData);
});
document.getElementById("btnYes").addEventListener("click", (event)=> {
  setitem("contactData",pendingData)
   bootstrap.Toast.getOrCreateInstance(document.getElementById("confirm")).hide();
    bootstrap.Toast.getOrCreateInstance(document.getElementById("")).hide();
     showAllItems();
});
