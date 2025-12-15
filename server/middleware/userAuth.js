// Mục tiêu lấy đc userId, từ token được lưu trong cookie
import jwt from 'jsonwebtoken';


const userAuth = async (req, res, next) => {
    const {token} = req.cookies;
    if(!token) {
        return res.json({success: false, message: "Not Authorized. Login Again"})
    }
    try {
        // giải mã token lấy từ cookie của user, để lấy user id
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id) {
            // tạo userId
            req.body.userId = tokenDecode.id;

        } else {
            return res.json({success: false, message: "Not Authorized. Login Again"})
        }
        next();
        
    } catch (error) {
        res.json({success: false, message:error.message});
        
    }


}

export default userAuth;
