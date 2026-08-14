import foodModel from "../models/foodModel.js";
import fs from 'fs'

const normalizeFoodItem = (food, req) => {
    const imageUrl = food.image ? `${req.protocol}://${req.get('host')}/images/${food.image}` : ''

    return {
        ...food.toObject(),
        _id: food._id,
        image: imageUrl,
        food_id: food._id,
        food_image: imageUrl,
        name: food.name,
        food_name: food.name,
        description: food.description,
        food_desc: food.description,
        price: food.price,
        food_price: food.price,
        category: food.category,
        food_category: food.category,
    }
}

// all food list
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({})
        res.json({
            success: true,
            data: foods.map((food) => normalizeFoodItem(food, req))
        })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

// add food
const addFood = async (req, res) => {

    try {
        let image_filename = `${req.file.filename}`

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category:req.body.category,
            image: image_filename,
        })

        await food.save();
        res.json({ success: true, message: "Food Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// delete food
const removeFood = async (req, res) => {
    try {

        const food = await foodModel.findById(req.body.id);
        if (food && food.image) {
            fs.unlink(`uploads/${food.image}`, () => { })
        }

        await foodModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Food Removed" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

export { listFood, addFood, removeFood }