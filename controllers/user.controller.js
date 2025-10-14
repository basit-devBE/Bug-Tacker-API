import expressAsyncHandler from 'express-async-handler'
import { registerUserSchemaValidator } from '../Validators/user.validator.js'
import { StatusCodes } from 'http-status-codes'
import { hashedPassword } from '../utils/password.js'
import User from '../models/user.model.js'


export const registerUser = expressAsyncHandler(async(req,res)=>{
    console.log("Received Request for User registration")
    const validateData =  registerUserSchemaValidator.parse(req.body)


    const {email,username,firstName,lastName,password} = validateData;

    const userExists = await User.findOne({
        $or:[{email},{username}]
    })
    if(userExists){
       res.status(StatusCodes.CONFLICT).json({
        message: "Username or Password already exists"
       })
       throw new Error("Username or Password already exists")
    }
    const hashPassword = await hashedPassword(password);

    try{

        const newUser = await User.create({
        username,
        email,
        firstName,
        lastName,
        password: hashPassword
    })

    res.status(StatusCodes.CREATED).json({
        message: "User created successfully",
        user:{
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName
        }
    })
    }catch(error){
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: "Error creating user",
            error: error.message
        })
        throw new Error("Error creating user")
    }
})