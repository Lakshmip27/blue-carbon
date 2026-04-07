// Quick test to check if email configuration works
require('dotenv').config({ path: '.env.local' });
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('📧 Testing email configuration...');
  console.log('EMAIL_USER:', process.env.EMAIL_USER);
  console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? '***configured***' : 'MISSING');
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  try {
    console.log('🔄 Verifying connection...');
    await transporter.verify();
    console.log('✅ Email server connection successful!');
    
    console.log('📤 Sending test email...');
    const info = await transporter.sendMail({
      from: `"Blue Carbon MRV" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: 'Test Email - Blue Carbon System',
      text: 'This is a test email. If you receive this, your email configuration is working!',
      html: '<h2>✅ Success!</h2><p>Your email configuration is working correctly.</p>',
    });
    
    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Check your inbox:', process.env.EMAIL_USER);
  } catch (error) {
    console.error('❌ Email test failed:');
    console.error('Error:', error.message);
    if (error.code) console.error('Error Code:', error.code);
  }
}

testEmail();
