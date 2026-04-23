const mongoose = require("mongoose")
const { Schema} = mongoose;

const restaurantSchema = new Schema({
  name: String, // String is shorthand for {type: String}
  image: String,
  rating: String
 
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

module.exports = Restaurant