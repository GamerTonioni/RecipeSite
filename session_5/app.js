/*
1. Make a request that loads in the recipes from our own backend
2. Capture the response value
3. Turn it into Javascript
4. Loop through each recipe
5. Create the html components for these recipes
6. Populate the text part using innerText
*/

document.addEventListener("DOMContentLoaded", async () => {//when JS gets loaded into html file
    const response = await fetch("http://localhost:3000/recipes");//fetch method takes in url, await will wait until done
    const recipes = await response.json();//json method gives back json contents of response
    //console.log(recipes);
    for (recipe of recipes) {
        console.log(recipe);//finished steps 1-3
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
        nameTag.innerText = recipe.name;//innerText or textContent
        recipeContainer.appendChild(nameTag);
        //same with cuisine and time
        const cuisineTag = document.createElement("p");
        cuisineTag.innerText = recipe.cuisine;//innerText or textContent
        recipeContainer.appendChild(cuisineTag);

        const timeTag = document.createElement("p");
        timeTag.innerText = recipe.time;//innerText or textContent
        recipeContainer.appendChild(timeTag);

        //create the unordered list for ingredients
        const ingredientsListTag = document.createElement("ul");

        //create the list items for ingredients list
        for (ingredient of recipe.ingredients) {
            const ingredientsListItemTag = document.createElement("li");
            ingredientsListItemTag.innerText = ingredient;
            ingredientsListTag.appendChild(ingredientsListItemTag);
        }
        // const ingredientsListItemTag = document.createElement("li");
        // ingredientsListItemTag.innerText = "Pasta";
        // ingredientsListTag.appendChild(ingredientsListItemTag);

        recipeContainer.appendChild(ingredientsListTag);


        //recipeContainer.appendChild(document.createElement("br"));

        //create the ordered list element for the steps of the recipe
        const stepsListTag = document.createElement("ol");
        //stepsListTag.innerText = "Cooking Steps";

        for (step of recipe.steps) {
            const stepsListItemTag = document.createElement("li");
            stepsListItemTag.innerText = step;
            stepsListTag.appendChild(stepsListItemTag);
        }
        //create the list items for the steps list
        // const stepsListItemTag = document.createElement("li");
        // stepsListItemTag.innerText = "Cook the pasta";
        // stepsListTag.appendChild(stepsListItemTag);

        recipeContainer.appendChild(stepsListTag);

        //console.log(recipeContainer);
        const recipeList = document.querySelector("#recipe-list");
        //# for id
        recipeList.appendChild(recipeContainer);

    }

    //when user submits, grab form values, generate new recipe, make post request, send as data
    const recipeForm = document.querySelector("form");
    recipeForm.addEventListener("submit", (event) => {
        event.preventDefault();//blocks default behaviour of the event - stops refresh
        console.log(event.target.name.value);//event.target is the form

        //create a recipe object from the form elements, then send post request to backend
        const newRecipe = {};
        newRecipe.name = event.target.name.value;
        newRecipe.cuisine = event.target.cuisine.value;
        newRecipe.time = event.target.time.value;
        const ingredientsText = event.target.ingredients.value;//take out ingredients as a piece of text
        newRecipe.ingredients = ingredientsText.split(/\r?\n/);//split method takes something in to break text down on
        //regex - regular expressions,\r, new line,\n 
        console.log(newRecipe);

        const stepsText = event.target.steps.value;
        newRecipe.steps = stepsText.split(/\r?\n/);
        //recipe is now constructed
        //creating a fetch request, post req made with fetch
        fetch("http://localhost:3000/recipes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"//tells backend, prepare for arrival of json data
            },
            body: JSON.stringify(newRecipe)//get the actual msg we want to send as data, new recipe object needs to turn into json object/datatype
            //currently sending text not JS object, stringify make it JSON compatible easily
        })
    })
    console.log(recipeForm);//test

})//what are frameworks?

