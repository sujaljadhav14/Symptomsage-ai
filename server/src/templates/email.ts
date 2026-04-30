export const generateClinicalReportEmail = (reportText: string, userName?: string): string => `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
    <div style="background: #2563eb; padding: 20px; border-radius: 8px 8px 0 0; color: white;">
        <h1 style="margin: 0; font-size: 24px;">SymptomSage AI</h1>
        <p style="margin: 5px 0 0; opacity: 0.8;">Clinical Triage Report</p>
    </div>
    <div style="padding: 20px; color: #1e293b; line-height: 1.6;">
        <p>Hello ${userName || 'there'},</p>
        <p>Please find your clinical triage report below, as requested from SymptomSage AI.</p>
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; font-family: monospace; font-size: 14px;">
${reportText}
        </div>
        <p style="margin-top: 20px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            <strong>Disclaimer:</strong> This report is AI-generated for informational purposes only. It is not a clinical diagnosis. Always consult a qualified healthcare professional for medical advice and treatment.
        </p>
    </div>
    <div style="text-align: center; padding: 20px; font-size: 12px; color: #94a3b8;">
        &copy; ${new Date().getFullYear()} SymptomSage AI. All rights reserved.
    </div>
</div>
`;
