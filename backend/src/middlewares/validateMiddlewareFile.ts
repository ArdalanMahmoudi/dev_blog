import type { NextFunction, Request, Response } from "express"
import type { ZodType } from "zod"

export function validateFile(schema:ZodType) {
    return (req:Request,res:Response,next:NextFunction) => {
        const result = schema.safeParse({filename:req.query.filename,contentType:req.headers["content-type"],contentLength:req.headers["content-length"] })
        if (!result.success) {
            return res.status(400).json(result.error.issues)
        }
        next()
    }
}
