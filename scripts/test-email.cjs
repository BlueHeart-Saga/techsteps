const { createTransporter, getSmtpConfig } = require('./mail-service.cjs');

async function sendTestEmail() {
  try {
    const config = getSmtpConfig();
    const transporter = createTransporter(config);
    await transporter.verify();
    console.log('Transporter verified successfully!');

    const info = await transporter.sendMail({
      from: config.from,
      to: config.receiver,
      subject: 'Techsteps Hostinger SMTP Verification',
      text: 'Hostinger SMTP setup is working successfully for Techsteps website forms.',
      html: '<h3>Techsteps Hostinger SMTP Verification</h3><p>Hostinger SMTP setup is working successfully for all Techsteps website forms.</p>',
    });

    console.log('SUCCESS: Email sent successfully!');
    console.log('Message ID:', info.messageId);
  } catch (error) {
    if (!['SMTP_CONFIG_MISSING', 'SMTP_CONFIG_INVALID'].includes(error?.code)) {
      console.error('Email failed:', {
        code: error?.code,
        message: error?.message,
      });
    }
    process.exitCode = 1;
  }
}

sendTestEmail();