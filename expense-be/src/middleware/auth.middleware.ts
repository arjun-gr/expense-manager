import jwt from 'jsonwebtoken';
export function authMiddleware(req: any, res: any, next: any) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ success: false, message: "No token provided" });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    
    if (!decoded) {
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
    req.user = decoded;
    next();
}