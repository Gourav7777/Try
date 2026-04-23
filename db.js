// bundiwalgourav_db_user
// iBHYOy5yEN09LQ6G

  //  mongodb+srv://bundiwalgourav_db_user:iBHYOy5yEN09LQ6G@cluster0.ovhrgcp.mongodb.net/

const mongoose = require('mongoose');

const dbConnection = async ()=>{

   await mongoose.connect('mongodb+srv://bundiwalgourav_db_user:iBHYOy5yEN09LQ6G@cluster0.ovhrgcp.mongodb.net/swiggyRestaurants');

   console.log("DB Connected")
}


module.exports = dbConnection