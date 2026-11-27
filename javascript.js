// const Apnacollage ={
//     title:"instagram profile",
//       username: "love kumar",
//       follower: 240,
//       unfollow : 4,
//       isfollow:true,
//       post:430,
// }
// console.log(instagramprofile)

// for(let fullName=1; fullName <=10; fullName++){
//     console.log("Love kumar");
// }
// let sum = 0;
// for(let a=1; a <=15; a++){
//     sum = sum+a
// }
// console.log("sam=",sum)
// console.log("loop End")
// let mark = [12,14,18,20,50,60,80,90,20,40,50,27]
//  console.log(mark)
//  console.log(mark.length)

// let Name = ["rohit","mohit","kamal","kiran","nisha","karan" ,"lucky"]
//      console.log(Name);
// document.getElementById("java").innerHTML = "welcome to website javascript";
// document.getElementById("message").style.color="red";
// document.getElementById("message").style.color="green";
// let message = document.getElementById("message")
// let btn = document.getElementById("btn")

function about(name) {
  return "love " + name;
}
function alertMyName()
{
    var inputVal = document.getElementById("name").value;

     var ageVal = parseInt(document.getElementById("age").value);
    var ageValidator =  document.getElementById("ageError").value;

    if(inputVal == "love" && ageVal > 25) {
       document.getElementById("nameError").textContent = "My name is love and I a young male";    
       return false;
    }
    else if(inputVal == "love" && ageVal < 25) {
        document.getElementById("nameError").textContent = "My name is love and I a young male";    
        return false;
    }
    else{
        alert("My name is Yogesh");
    }
}
