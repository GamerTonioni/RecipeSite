//const { createElement } = require("react");

//Create the container that will hold the recipe
const recipeContainer = document.createElement("div");
//creates tag element - div
//document is website/page, counterpart of HTML
//document objects allows us to communicate with HTML

/*
3 steps
1) Create the element
2) Give the element content- div tag is currently empty
3) Append it to the parent element
*/
//crate the name tag(h3), add text, glue it to container
const nameTag = document.createElement("h3");
nameTag.innerText = "Spaghetti Carbonara";//innerText or textContent
recipeContainer.appendChild(nameTag);
//same with cuisine and time
const cuisineTag = document.createElement("p");
cuisineTag.innerText = "Cuisine: Italian";//innerText or textContent
recipeContainer.appendChild(cuisineTag);

const timeTag = document.createElement("p");
timeTag.innerText = "30 minutes";//innerText or textContent
recipeContainer.appendChild(timeTag);

//create the unordered list for ingredients
const ingredientsListTag = document.createElement("ul");

//create the list items for ingredients list
const ingredientsListItemTag = document.createElement("li");
ingredientsListItemTag.innerText = "Pasta";
ingredientsListTag.appendChild(ingredientsListItemTag);

recipeContainer.appendChild(ingredientsListTag);


//recipeContainer.appendChild(document.createElement("br"));

//create the ordered list element for the steps of the recipe
const stepsListTag = document.createElement("ol");
//stepsListTag.innerText = "Cooking Steps";

//create the list items for the steps list
const stepsListItemTag = document.createElement("li");
stepsListItemTag.innerText = "Cook the pasta";
stepsListTag.appendChild(stepsListItemTag);

recipeContainer.appendChild(stepsListTag);

//console.log(recipeContainer);
const recipeList = document.querySelector("#recipe-list");
//# for id
recipeList.appendChild(recipeContainer);