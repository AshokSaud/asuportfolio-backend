import nodemailer from "nodemailer";

interface MailData {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}



const sendMail = async (data: MailData) => {
    const transporter = nodemailer.createTransport({
    service : "gmail",
    auth:{
        user: process.env.NODEMAILER_GMAIL,
        pass: process.env.NODEMAILER_PASSWORD,
    }
});
  console.log("Sending mail to:", data.to, "| from:", process.env.NODEMAILER_GMAIL);
 const info =  await transporter.sendMail({
    from: `"dev.Ashok Portfolio" <${process.env.NODEMAILER_GMAIL}>`,
    to: data.to,
    subject: data.subject,
    text: data.text,
    replyTo: data.replyTo,
  });
 console.log("Accepted:", info.accepted, "Rejected:", info.rejected);
};

export default sendMail;