import express from "express"
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/userMiddleware.js";
const routes = express.Router();

routes.get("/test", (req, res) => {
  res.send("User routes are working");
});
routes.get('/admin',protect,authorize("admin"),(req,res)=>{
res.status(200).json({
    message:"welcome admin"
})
})
routes.get('/manager',protect,authorize("admin","manager"),(req,res)=>{
  res.status(200).json({
    message:"welcome manager"
})  
})
routes.get('/user',protect,authorize("admin","manager","user"),(req,res)=>{
  res.status(200).json({
    message:"welcome user"
})  
})

console.log("user auth")

export default routes