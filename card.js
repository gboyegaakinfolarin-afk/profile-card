let myAge = 25;
if (myAge >= 20){
    console.log("you are an adult");
}

let score = 50;

if(score >=60){
    console.log("YOU PASSED")
} else{
    console.log("YOU FAILED")
}

let pin =12345;
if(pin == 12345){
    console.log("Access Granted")
} else{
    console.log("Wrong Pin")
}

let pins =12345;
if(pins == 12345){
    console.log("Access Granted")
} else{
    console.log("Wrong Pin")
}

let userName = "student";

if(userName != "admin"){
    console.log("Welcome User")
} else{
    console.log("admin user only");
}



let register = true;
let paidfees = false;

if(register){
    if(paidfees){
        console.log("you can enter exam hall")
    }
    else{
        console.log("pay your fees first")
    }
} else{
    console.log("Register first")
}
function greet(){
    console.log("welcome back")
}
greet();

function greetMe(name, age){
    console.log(name, "is" + age + "Years old")
}
greetMe("Dennis", 20);

