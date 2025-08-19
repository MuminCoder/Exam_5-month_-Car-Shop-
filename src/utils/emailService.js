import nodemailer from "nodemailer";

export const emailService = async function (email, otp) {
    const transport = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "xamidovmumin755@gmail.com",
            pass: "grqe vsmz rrbv utdl"
        }
    });
    await transport.sendMail({
        from: "xamidovmumin755@gmail.com",
        to: email,
        subject: "Confirmation code below 🔽",
        html:`<div style="max-width: 400px; margin: 0; background-color: #ffffff; padding: 25px; border-radius: 8px; border: 1px solid #e0e0e0; text-align: left;">
                    <h2 style="font-size: 24px; color: #333;">Your Passcode</h2>
                    <p style="font-size: 16px; color: #555; line-height: 1.5;">Your one-time passcode is:</p>
                    <div style="background-color: #f0f0f0; padding: 15px; border-radius: 6px; margin: 20px auto; text-align: center;">
                        <code style="font-size: 28px; font-weight: bold; color: #007bff;">${otp}</code>
                    </div>
                    <p style="font-size: 14px; color: #888; text-align: center;">This passcode is valid for 1 minute.</p>
              </div>`
    })
}