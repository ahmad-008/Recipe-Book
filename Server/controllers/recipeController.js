import { Recipe } from "../models/Recipe.js";
import { isValidObjectId } from "mongoose";

//   GET    /api/recipes  
export const getRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.status(200).json(recipes);
        console.log("Recipes Found Successfully!");

    } catch (error) {
        res.status(500).json({message:"Something went wrong!"});
        console.log("Something went wrong while Fetching the Recipes");
    }
}


//   GET    /api/recipes/:id 
export const getRecipe = async (req, res) => {
    const id = req.params.id;

    try {
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Please enter a valid Id." });
        }
        const recipe = await Recipe.findById(id);
        if(!recipe){
            return res.status(404).json({message: "Requested recipe not found!"});
        }
        
        res.status(200).json(recipe);
        console.log("Recipe Found Successfully!");
    } catch (error) {
        res.status(500).json({message:"Something went wrong!"});
        console.log("Something went wrong while Fetching the Recipes");
    }
}


//   POST   /api/recipes          — banao (title, ingredients zaroori)

export const createRecipe = async (req, res) => {
    const recipeField = ['title', 'ingredients', 'steps', 'cookTime', 'category', 'imageUrl',];
    const newRecipeData= {};

    for (const key of recipeField){
        if(req.body[key] !== undefined){
            newRecipeData[key]= req.body[key];
        }
    }

    if (!newRecipeData.title || !newRecipeData.ingredients || newRecipeData.ingredients.length === 0 ){
        return res.status(400).json({ message: "Title and Ingredients are required!"})     
    }

    try {
        const newRecipe = await Recipe.create(newRecipeData);
        res.status(201).json(newRecipe);
        console.log("New Recipe added successfully!");

    } catch (error) {
        res.status(500).json({message:"Something went wrong!"});
        console.log("Something went wrong!");
    }
}


//   PATCH  /api/recipes/:id      — badlo
export const updateRecipe = async (req, res) => {
    const allowedUpdates = ['title', 'ingredients', 'steps', 'cookTime', 'category', 'imageUrl',];
    const updates = {};
    const id = req.params.id;
    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: "Please enter a valid Id." });
    }

    for (const key of allowedUpdates) {
        if (req.body[key] !== undefined) {
            updates[key] = req.body[key];
        }
    }

    try {

        const recipeById = await Recipe.findByIdAndUpdate(id, updates, { new: true });
        if (!recipeById) {
            return res.status(404).json({ message: "Requested Recipe is not found!" });
        }
        res.status(200).json(recipeById);
        console.log("Recipe Updated Successfully!");
    } catch (error) {
        res.status(500).json({message:"Something went wrong!"});
        console.log("Something went wrong while Updating the Recipes");
    }
}


//   DELETE /api/recipes/:id      — hatao
export const deleteRecipe = async (req,res) => {
    try{
        const id = req.params.id;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Please enter a valid Id." });    }
         
        const deleteById = await Recipe.findByIdAndDelete(id);
        if (!deleteById) {
            return res.status(404).json({ message: "Requested Recipe is not found!" });
        }
        res.status(200).json(deleteById);
        console.log("Recipe Deleted Successfully!");
    } catch (error) {
        res.status(500).json({message:"Something went wrong!"});
        console.log("Something went wrong while Deleting the Recipes");
    }
}
