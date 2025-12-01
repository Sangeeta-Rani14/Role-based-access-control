import User from "../models/user_model.js";
import bcrypt from "bcrypt"
import generateToken from "../utils/genratetoken.js";
export const regiater = async(req,res)=>{
try{
          const {email,name,password,role}= req.body;
          console.log(email,name,password,role);

          const salt = await bcrypt.genSalt(10);
          const hashpassword= await bcrypt.hash(password,salt);

          const newUser = new User({
            name:name,
            email:email,
            role:role,
            password:hashpassword,
          })

          await newUser.save();

          return res.status(200).json({
            message:"user created"
          })

}
catch(err){
    console.log(err);
     res.status(500).json({message:"Internal Server Error"});
}
}


// export const login = async (req,res)=>{
//     try{
//        const  {email,password} = req.body;
//        const user = await User.findOne({email});

//        console.log(user);
//        if(!user){
//         res.status(500).json({
//             message:"User not found",
//         })
//        }

//        const isMatch = await bcrypt.compare(password,user.password);
//         if(!isMatch){
//             res.status(400).json({
//                 message:"Invalid credentials"
//             })
//         }
    
//      const token = generateToken(user);
//        console.log(token)

//       return res.status(200).json({
//         message:'login',
//         token
//       })


//     }
//     catch(err){
//         res.status(500).json({
//             message:"internal server error"
//         })
//     }
// }

export const login = async (req, res) => {
  try {
    const { name, password } = req.body;
    const user = await User.findOne({ name });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user); // make sure function name is correct

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
