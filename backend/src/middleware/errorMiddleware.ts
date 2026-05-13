import { Request,Response,NextFunction } from "express";

export const errorMiddleware = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) =>{
    console.log(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
};