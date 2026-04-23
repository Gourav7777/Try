const User = require("../Model/user.model")
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken');

const createUser= async(req,res)=>{
   
      const {fullName, email, password} = req.body

       const hashedPassword = await bcrypt.hashSync(password, 10);

      const user = {
        fullName,
        email,
        password:hashedPassword

      }

      console.log(user)

       const findUser =  await User.findOne({email})

        if(findUser){
            return res.status(400).json({message:"User already exist"})
        }

      const newUser = await User.create(user)


      return res.status(201).json({user:newUser, message:"New user registered"})



}



const loginUser = async(req, res)=>{

        const { email, password} = req.body


      const findUser =  await User.findOne({email})
  
      if(!findUser){
        return res.status(400).json({message: "User not found"})
      }


      else{


          let hash = findUser.password


     const result=    await bcrypt.compareSync(password, hash);

     const token = jwt.sign({ id: findUser._id , email: findUser.email }, 'secret', {expiresIn: '1h'} );

       console.log(token)
       if(result){

           return res.status(200).json({
            token,
            user:{
                email: findUser.email
            },
            message: "Successfully logged in"
          })
       }

       else{
          
         return res.status(401).json({message: "Invalid credentials"})
       }

           
      }

}

module.exports = {
    createUser,
    loginUser
}