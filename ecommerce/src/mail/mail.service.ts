import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
    constructor(private mailerService: MailerService) {}

    async sendVerificationEmail(email: string, token: string) {
        const verifyUrl = `http://localhost:3000/users/verify-email/${token}`;

        try {
            await this.mailerService.sendMail({
                from: process.env.SMTP_USER,
                to: email,
                subject: 'Verify Email',
                html: `<p>Click <a href="${verifyUrl}">here</a> to verify your email</p>`,
            });
            console.log('Verification email sent successfully');
        } catch (error) {
            console.error('Error sending verification email', error);
            throw new Error('Email sending failed');
        }
    }
}
