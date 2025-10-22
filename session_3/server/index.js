const express = require('express');//import package
const app = express();
const port = 3000;
const fs = require('fs');//file system - needed to interact
const path = require('path');
const cors = require('cors');

app.use(cors());

app.use(express.json());

const recipesFilePath = path.join(__dirname, 'recipes.json');

app.get('/', (req, res) => {//request, response
    res.send("Homepage - test!");
});

app.get('/recipes', (req, res) => {
    // read in the json file to get recipes
    fs.readFile(recipesFilePath, 'utf-8', (err, data) => {
        //we read in the file through the filepath, encoding is added as a security measure
        //the err variable holds erors if there are any
        //the data variable holds the data read in from the file
        //we need to parse the json data to be turned into plain javascript
        const recipes = JSON.parse(data);
        //we send the recipes like before
        res.json(recipes);
    });
});

app.post('/recipes', (req, res) => {
    console.log(req.body);//test recipes are being received from the client side

    // if(err){
    //     return res.send;
    // }

    const newRecipe = req.body;//recipe object- currently understood as a JS object
    fs.readFile(recipesFilePath, "utf-8", (err, data) => {//need to open up the file to get existing recipes out
        const recipes = JSON.parse(data)//data is JSON since it comes from json file,    
        recipes.push(newRecipe);//array will include the new recipe
        
        fs.writeFile(recipesFilePath, JSON.stringify(recipes), () => {});//stringify all recipes, need a callback otherwise callback undefined error
    })//can verify file integrity, confirm no errors, close connections to databases, modify/confirm things

    res.send("Recipe added, storing your favourite dishes");
});

app.listen(port, () => {
    console.log("Server is running on http://localhost:", port);
});



//home directory - localhost:3000

// app.get("/sophia", (req, res) => {
//     res.send("Sophia so")
// });