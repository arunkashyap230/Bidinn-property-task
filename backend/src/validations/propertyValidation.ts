import {Request,Response, NextFunction } from "express";

export const validateProperty = (
    req: Request,
    res: Response,
    next: NextFunction
)=>{

    const{
        name,
        city,
        pricePerNight,
        isActive
    } = req.body;

    if(!name || typeof name !== "string"){
        return res.status(400).json({
            message: "Valid name is required",
        });
    }

    if(!city || typeof city !== "string"){
       return res.status(400).json({
            message: "Valid city is required",
        });
    }

    if(pricePerNight === undefined || typeof pricePerNight !== "number"){
        return res.status(400).json({
            message: "Valid pricePernight is required",
        });
    }

    if(typeof isActive !== "boolean"){
        return res.status(400).json({
            message: "Valid isActive is required",
        });
    }

    next();
}