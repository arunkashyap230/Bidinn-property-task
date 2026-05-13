import { Request, Response } from "express";
import { Properties } from "../data/propertyData";

export const getProperties = (
    req: Request,
    res: Response
) =>{

    res.status(200).json({
        success: true,
        data: Properties,
    });
};

export const createProperty= (
    req: Request,
    res: Response
) =>{

    const {
        name,
        city,
        pricePerNight,
        isActive,
    } = req.body;

    const newProperty = {
        id: Date.now(),
        name,
        city,
        pricePerNight,
        isActive
    };

    Properties.push(newProperty);

    res.status(201).json({
        success: true,
        message: "Property create successfully",
        data: newProperty,
    });
};