function otpEmailTemplate(name = "User", otp = "000000") {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <title>Password Reset OTP</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f5f5f5; padding: 20px;">
      <table width="100%" cellspacing="0" cellpadding="0" style="max-width: 500px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
        <tr>
          <td style="background-color: #2563eb; padding: 16px 24px; color: #ffffff;">
            <h2 style="margin: 0;">Password Reset Request</h2>
          </td>
        </tr>

        <tr>
          <td style="padding: 24px;">
            <p style="margin: 0 0 12px;">Hi ${name},</p>
            <p style="margin: 0 0 12px;">
              You requested to reset your password. Use the OTP below to complete the process:
            </p>

            <div style="text-align: center; margin: 24px 0;">
              <span style="
                display: inline-block;
                font-size: 24px;
                letter-spacing: 6px;
                padding: 12px 24px;
                background-color: #111827;
                color: #ffffff;
                border-radius: 6px;
              ">
                ${otp}
              </span>
            </div>

            <p style="margin: 0 0 8px;">
              This OTP is valid for <strong>10 minutes</strong>. Please do not share it with anyone.
            </p>

            <p style="margin: 16px 0 0; font-size: 12px; color: #6b7280;">
              If you did not request this, you can safely ignore this email.
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding: 16px 24px; background-color: #f3f4f6; text-align: center; font-size: 12px; color: #6b7280;">
            &copy; ${new Date().getFullYear()} Your App Name. All rights reserved.
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

module.exports = {
  otpEmailTemplate,
};
