import { NextFunction, Request, Response } from "express";
import { addCategoriesService, getCategoriesdPaginatedService, getCategoriesService } from "../services/categories.services";

export async function getCategoriesController(req: Request, res: Response, next: NextFunction){
    const data = await getCategoriesService(req);
    if(data.success){
        res.status(200).json(data)
    } else{
        next({status:400, data: {message:data.message}})
    }
}

export async function getCategoriesPaginatedController(req: Request, res:Response, next:NextFunction){
    const data = await getCategoriesdPaginatedService(req);
    if(data.success){
        res.status(200).json(data)
    } else {
        next({status:400, data: {message: data.message}})
    }
}

export async function addCategoryController(req:Request, res:Response, next: NextFunction){
    const data = await addCategoriesService(req);

    if(data.success){
        res.status(200).json(data)
    } else {
        next({status:404, data: {message: data.message}})
    }
}
