import { NextFunction, Request, Response } from "express";

interface CustomRequest extends Request {
    data?: any;
}

interface ErrorWithStatus extends Error {
    status?: number;
    data?: any;
}

export function handleErrors(err: ErrorWithStatus ,req:CustomRequest, res:Response, next:NextFunction){
    const status = err.status || 500;
    const data = err.data || {message: err.message || "Internal server error"};

    res.status(status).json({success:false, message: data.message})
}