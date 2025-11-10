import { NextFunction, Request, Response } from "express"
import { createUser, getUser, login } from "../services/user.services";

export const createUserController = async (req: Request, res: Response, next: NextFunction) => {
    let data = await createUser(req.body);
    if(data.success){
        res.status(200).json({ success: true, data:data})
    } else {
        next({status:400, data: {message: data.message}})
    }
}

export const loginUserController = async (req:Request, res: Response, next: NextFunction) => {
    let data = await login(req.body);
    if(data.success){
        res.status(200).json({ success:true, data: data})
    } else {
        next({status: 400, data: {message: data.message}})
    }
}

export const getUserController = async (req:Request, res: Response, next: NextFunction) => {
    let data = await getUser(req.headers);
    res.status(200).send(data)
}