import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { sendClinicalReport } from '../services/emailService.js';

const reportSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    reportText: z.string().min(10, { message: "Report text is too short" }),
    userName: z.string().optional()
});

export const handleSendReport = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Validate input
        const validatedData = reportSchema.parse(req.body);
        
        // Send email
        await sendClinicalReport(validatedData.email, validatedData.reportText, validatedData.userName);
        
        res.status(200).json({ message: 'Email sent successfully' });
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: (error as any).issues[0].message });
        }
        next(error);
    }
};
