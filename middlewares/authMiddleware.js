const userDetails =  require ("../schemas/userSchema")
const jwt =  require("jsonwebtoken")


const authMiddleWare = async (req, res, next) => {
    const token = req.cookies.token
    const passKey = process.env.SECRET_KEY
        if(!token) return res.status(401).json({message: "Key missing, user unauthorized😒"})
                try {
                    const verifiedToken = jwt.verify(token, passKey)
                        if (!verifiedToken) return res.status(401).json({message: "Invalid token "})
                            const user =  await userDetails.findById(verifiedToken.id).select("-password")
                                if (!user) return res.status(401).json({message: "Unable to get User"})
                                    req.user = user
                                        next()

                } catch (error) {
                      console.error
                    res.status(401).json({
                        message: "Invalid or expired token"
                    })
                }

    }
module.exports = authMiddleWare