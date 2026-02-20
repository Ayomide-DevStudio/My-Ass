const userDetails =  require ("../schemas/userSchema")
const bcrypt = require('bcrypt')
const jwt =  require("jsonwebtoken")




const signIn = async (req, res) => {

    try {
        
        const {userEmail, userPassword} =  req.body
            if (!userEmail || !userPassword) {
                res.status(400).json({message: "Please provide all fields"})
                return 
            } else{
                const user =  await userDetails.findOne({userEmail})
                if (!user) return res.status(400).json({message: "User does not exist ❎"})
                    const pass = await bcrypt.compare(userPassword.trim(), user.userPassword)
                        if (!pass) return res.status(400).json({message: "email or password is incorrect😒"})
                             
                                const secret_key =  process.env.SECRET_KEY


                                const getToken = (id) => {
                                    return jwt.sign({id}, secret_key, {expiresIn: "10m"})
                                    
                                }
                            const token = getToken(user._id)
                             return res
                                        .cookie('token', token, {httpOnly: true, sameSite: 'strict'})
                                        .status(200)
                                        .json({message: "Signed in successfully ✅"})
            }
            
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }


}

const signUp = async (req, res) => {
 try {
    const {userName, userEmail, userPassword} = req.body

    if (!userName || !userEmail || !userPassword ){
        return res.status(400).json({
            message:  "All fields are required!"
        })
    }
    if (userName.length < 3){
        return res.status(400).json({
            message: "Username is too short"
        })
    }
    if (userPassword.length < 6){
        return res.status(400).json({
            message: "Password should be at least 6 characters"
        })
    }
    const emailExist =  await userDetails.findOne({userEmail})
    if (emailExist) return res.status(400).json({message: "pls try again , Email exists already"})
        
        //HASH PASSWORD
        const hashPass = await bcrypt.hash(userPassword, 15)
        

        
                                const secret_key =  process.env.SECRET_KEY


                                const getToken = (id) => {
                                    return jwt.sign({id}, secret_key, {expiresIn: "30m"})
                                    
                                }

                            const user = new userDetails ({userName, userEmail, userPassword: hashPass})
                            await user.save()
                            const token = getToken(user._id)
                         
                            return res
                                        .cookie('token', token, {httpOnly: true, sameSite: 'strict'})
                                        .status(200)
                                        .json({user, message: "Account created successfully✅"})
                                      

 } catch (error) {
    console.error
    res.status(500).json(({
        message: error.message
    }))
 }
}

module.exports = {signIn, signUp}