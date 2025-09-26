// element selector = Methods used to target and manipulate HTML elements 
//                    They allow you to select one or multiple HTML elements
//                    from the DOM (Document Object Model)

// 1. document.getElementById()      // ELEMENT OR NULL
// 2. document.getElementClassName() // HTML COLLECTION
// 3. document.getElementByTagName() // HTML COLLECTION
// 4. document.querySelectors()      // ELEMENT OR NULL
// 5. document.querySelectorAll()    // NODELIST


/*
const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "Yellow";
myHeading.style.textAlign = "Center";

console.log(myHeading);
*/


const fruits = document.getElementsByClassName("fruits");

fruits[1].style.backgroundColor = "Green";

for(let fruit of fruits){                       // Array and for does the same thing at this point
    fruit.style.backgroundColor = "yellow";
}

Array.from(fruits).forEach(fruit => {           // Array and for does the same thing at this point
    fruit.style.backgroundColor = "pink";
});


const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");

h4Elements[0].style.backgroundColor = "red";

for(let h4Element of h4Elements){
    h4Element.style.backgroundColor = "yellow";
}
for(let liElement of liElements){
    liElement.style.backgroundColor = "lightgreen";
}

Array.from(h4Elements).forEach(h4Element => {
    h4Element.style.backgroundColor = "yellow";
});


const element = document.querySelector(".fruits");      // just selects the first one of the ("what you put here")

element.style.backgroundColor = "red";


const foods = document.querySelectorAll("li");

foods[2].style.backgroundColor = "Blue";

/*                                          // selects all of the list elements
foods.forEach(food =>{
    food.style.backgroundColor = "Purple";
})
    */