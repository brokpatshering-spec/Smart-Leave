import nodemailer from 'nodemailer';
// SMTP_FROM is a plain address; MAIL_FROM may be "Name <address>".
const sender=()=>process.env.SMTP_FROM?{name:process.env.SMTP_FROM_NAME||'Smart Leave',address:process.env.SMTP_FROM}:process.env.MAIL_FROM;
// The Google Apps Script relay uses HTTPS, so it works where SMTP ports are blocked. It takes priority over SMTP.
const relayConfigured=()=>Boolean(process.env.MAIL_SCRIPT_URL&&process.env.MAIL_SCRIPT_SECRET);
export const emailConfigured=()=>relayConfigured()||Boolean(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS&&sender());
async function relay(to,subject,text){
 const response=await fetch(process.env.MAIL_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:process.env.MAIL_SCRIPT_SECRET,to,subject,text}),signal:AbortSignal.timeout(20000)});
 const result=await response.json().catch(()=>null);
 if(!response.ok||!result?.ok)throw Error('Mail relay: '+(result?.error||'HTTP '+response.status));
 return result;
}
let transport;
function mailer(){
 // Port 2525 is the default because free Render services block 25, 465 and 587.
 const port=Number(process.env.SMTP_PORT)||2525;
 return transport??=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
}
export async function sendEmail(email,subject,text){
 if(!emailConfigured()) throw Object.assign(new Error('Email service not configured'),{status:503});
 try {return await (relayConfigured()?relay(email,subject,text):mailer().sendMail({from:sender(),to:{name:'',address:email},subject,text}));}
 catch(e){console.warn('Email delivery failed',relayConfigured()?e.message:(e.code||'')+' '+(e.responseCode||''));throw Object.assign(new Error('Email delivery failed. Try again or contact SSO.'),{status:503});}
}
export const sendCode=(email,subject,code)=>sendEmail(email,subject,`Hello,

You are receiving this email because this address was entered on Smart Leave, the GCIT leave and outing system.

Your verification code is: ${code}

It expires in 10 minutes. Do not share this code with anyone.

If you did not request it, you can ignore this email.

Smart Leave`);
