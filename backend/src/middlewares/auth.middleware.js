const blacklistModel = require("../model/blacklist.model");
const userModel = require("../model/user.model");
const redis = require("../config/cache")
const jwt = require("jsonwebtoken");

async function authUser(req,res,next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    // const isTokenBlacklisted = await blacklistModel.findOne({   // check token by blacklisting
    //     token
    // })

    const isTokenBlacklisted = await redis.get(token)      // check token by redis

    if (isTokenBlacklisted) {
        return res.status(401).json ({
            message: "Invalid token"
        })
    }

    let decoded;

    try {
         decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
        )

    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
    req.user = decoded

        next()
        
}

module.exports = { authUser }