const mongoose=require("mongoose");

const expenseSchema=new mongoose.Schema({
    title:String,
    amount:Number,
    date:Date,
    description:String,
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

module.exports=mongoose.model("Expense",expenseSchema);