import nodemailer from 'nodemailer';
// SMTP_FROM is a plain address; MAIL_FROM may be "Name <address>".
const sender=()=>process.env.SMTP_FROM?{name:process.env.SMTP_FROM_NAME||'Smart Leave',address:process.env.SMTP_FROM}:process.env.MAIL_FROM;
export const emailConfigured=()=>Boolean(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS&&sender());
let transport;
function mailer(){
 // Port 2525 is the default because free Render services block 25, 465 and 587.
 const port=Number(process.env.SMTP_PORT)||2525;
 return transport??=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
}
export async function sendEmail(email,subject,text){
 if(!emailConfigured()) throw Object.assign(new Error('SMTP email service not configured'),{status:503});
 try {return await mailer().sendMail({from:sender(),to:{name:'',address:email},subject,text});}
 catch(e){console.warn('SMTP delivery failed',e.code||'',e.responseCode||'');throw Object.assign(new Error('Email delivery failed. Try again or contact SSO.'),{status:503});}
}
export const sendCode=(email,subject,code)=>sendEmail(email,subject,`Your Smart Leave code is ${code}. It expires in 10 minutes. Do not share this code.`);
