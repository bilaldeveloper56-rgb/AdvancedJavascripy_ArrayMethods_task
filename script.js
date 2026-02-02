                                        
let arr = [1, 2, 3, 4, 5];
 let newArr = arr.map((num) => {
    return num * 3;
});
console.log( "Task_1" , newArr);

                                           
let fillarray = [12, 5, 8, 130, 44] 
let filterarray = fillarray.filter((num) => num >= 10);
console.log("Task_2", filterarray);

                                            
let fruit = ["apple", "banana", "mango"] 
let eachFruit = fruit.forEach((item) => {
    console.log("Task_3", "fruit:" ,item);
});

const users = [ 
{ name: "Ali", age: 22 }, 
{ name: "Sara", age: 18 }, 
{ name: "Ahmed", age: 25 }
]
let namearr = users.map((item)=>{
return item.name
})
console.log("Task_4", namearr);

let agecondition = users.filter((item)=> item.age >= 18)
console.log("Task_5", agecondition);

const products = [ 
{ id: 1, name: "Laptop" }, 
{ id: 2, name: "Phone" }, 
{ id: 3, name: "Tablet" } 
]; 
let findid = products.find((ids) => ids.id === 2)
console.log("Task_6", findid);


const scores = [70, 85, 90, 60];
let everycodition = scores.every((a)=> a > 50)
console.log("Task_7", everycodition);


const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"]; 
let somecondition = emails.some((email) => {
    if(email.includes("@gmail.com")){
        return true;
    }
    else{
        return false;
    }
})
console.log("Task_8", somecondition);

