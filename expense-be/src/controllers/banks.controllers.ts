import { NextFunction, Request } from "express";
import { addBanksService, getBanksService, updateBankService } from "../services/banks.services";

export async function addBanksController(req: any, res: any, next: NextFunction) {
    const data = await addBanksService(req);
    
    if(data.success){
        res.status(200).json({ success:true, data: data})
    } else {
        next({status: 400, data: {message: data.message}})
    }

}

export async function getBanksController(req: any, res: any, next: NextFunction) {
    const data = await getBanksService(req);
    
    if(data.success){
        res.status(200).json(data)
    } else {
        next({status: 400, data: {message: data.message}})
    }
}

export async function updateBankController(req: any, res: any, next: NextFunction){
    const data = await updateBankService(req);

    if(data.success){
        res.status(200).json({success:true, data:data})
    } else {
        next({status:400, data: {message: data.message}})
    }
}