let fruit = "grape";
let avalaibleFruits = new Set(["lemon" , "banana" , "watermelon"]);

let isAvaialable = (avalaibleFruits.has(fruit)) ? "available" : "not available";

console.log(isAvaialable);