/*
MEAL API FROM THEMEALDB
*/
let recipes = [];
var baseUrl = "https://www.themealdb.com/api/json/v1/1/search.php"

document.addEventListener("DOMContentLoaded", ()=>{
    loadSuggestedRecipes()
})

function loadSuggestedRecipes(){
    fetch(`${baseUrl}?s=chicken`)
    .then(res => res.json())
    .then(data => {
        recipes = data.meals || [] 
        console.log(recipes);
    })
}

function displayRecipes()
{
    const container= document.getElementById("recipesContainer")
    
}