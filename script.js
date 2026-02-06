function login(){

let user = document.getElementById("user").value;
let pass = document.getElementById("pass").value;
let msg = document.getElementById("msg");

if(user==="anand" && pass==="1234"){
msg.style.color="green";
msg.innerHTML="Login Successful ✅";

// fake redirect
setTimeout(()=>{
window.location.href="https://google.com";
},1500);

}else{
msg.style.color="red";
msg.innerHTML="Wrong Credentials ❌";
}
}
