import nodemailer from 'nodemailer';
import logger from '../utils/logger.js';
import { generateClinicalReportEmail } from '../templates/email.js';

export const sendClinicalReport = async (email: string, reportText: string, userName?: string) => {
    const isSecure = process.env.SMTP_PORT === '465';
    
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '465'),
        secure: isSecure, 
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const mailOptions = {
        from: `"SymptomSage AI" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `SymptomSage AI - Clinical Report for ${userName || 'User'}`,
        text: reportText,
        html: generateClinicalReportEmail(reportText, userName)
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        logger.info(`Email sent successfully to ${email}`, { messageId: info.messageId });
        return info;
    } catch (error) {
        logger.error(`Failed to send email to ${email}`, { error });
        throw new Error('Failed to send email. Please check your SMTP configuration.');
    }
};
