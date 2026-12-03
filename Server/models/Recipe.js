import { model, Schema } from "mongoose";


// Recipe: { title, ingredients[], steps[], cookTime, category, imageUrl }

const recipeSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    ingredients: {
        type: [String],
        required: true,
    },
    steps: {
        type: [String],
        
    },
    cookTime: {
        type: Number,
        
    },
    category: {
        type: String,
        
    },
    imageUrl: {
        type: String,
        
    }
},
{timestamps: true}

); 

export const Recipe = model("Recipe", recipeSchema);
