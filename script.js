
// object task

// task (1)

let user = {
 name: "<smith>",
 email: "<smith12345@gmail.com>",
 displayinfo(){
  console.log(`Name:${this.name}, Email:${this.email}`);
  
 }
 
}
user.displayinfo();

// task (2)

const person = {
    name: "shahzad",
    age: 18,
    city: "hyderabad"
    
}


for (let key in person){
console.log(key + ";"+ person[key]);
    
}

// task (3)

const person2 = {
 name: "david",
 birthYear: 2007,
 calculateage(){
    return 2024 - this.birthYear
    
}
}
console.log(person2.calculateage());
