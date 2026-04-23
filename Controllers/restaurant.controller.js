const Restaurant = require("../Model/restaurant.model");

async function getRestaurant(req,res){

  const data = await Restaurant.find()
   

  res.json({data:data})

}


async function createRestaurant(req,res){

    console.log(req.body)

  const newRestaurant = await Restaurant.create(req.body)
   

  res.json({newRestaurant:newRestaurant})

}

async function updateRestaurant(req, res){

      const id = req.params.id

      const updatedRestaurant = await Restaurant.findByIdAndUpdate(id, req.body)


      const fresh = await Restaurant.findById(id)
      res.json({updatedRestaurant: fresh})
}


async function deleteRestaurant(req, res){
   const id = req.params.id

      const deletedRestaurant = await Restaurant.findByIdAndDelete(id)


      
      res.json({deletedRestaurant})
}


module.exports = {
    getRestaurant,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant
}