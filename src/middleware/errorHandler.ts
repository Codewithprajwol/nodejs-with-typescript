import {Request,Response,NextFunction } from "express";

// export interface ApiError extends Error {
//     status?:number;

// }

export type ApiError<T extends Error>=T &{
    status?:number;
}


export const errorHandler=(err:ApiError<Error>,req:Request,res:Response,next:NextFunction)=>{
    console.error(err);
    res.status(err.status || 500).json({message:err.message || "Internal Server Error"})

}