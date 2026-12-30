// Vercel function behind the contact form: emails each submission through Namecheap Private Email.
// Needs SMTP_USER (the full mailbox address) and SMTP_PASS (its app password) in the Vercel project.
import nodemailer from 'nodemailer';

const TO = 'nestorasm88@gmail.com';

const reply = (status, error) => Response.json(error ? { success: false, error } : { success: true }, { status });

export async function POST(request) {
  let data;
  try {
    data = await request.formData();
  } catch {
    return reply(400, 'Invalid form data.');
  }

  // Hidden checkbox that people never see. Pretend success so bots move on.
  if (data.get('botcheck')) return reply(200);

  const text = (key) => String(data.get(key) ?? '').trim();
  const oneLine = (key) => text(key).replace(/\s+/g, ' ');
  const name = oneLine('name');
  const email = text('email');
  const topic = oneLine('topic') || 'Something else';
  const message = text('message').replace(/\r\n/g, '\n'); // browsers submit CRLF

  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return reply(400, 'Please fill in your name, a valid email, and a message.');
  }
  if (name.length > 100 || email.length > 254 || topic.length > 100 || message.length > 5000) {
    return reply(400, 'That message is too long.');
  }

  const { SMTP_USER: user, SMTP_PASS: pass } = process.env;
  if (!user || !pass) {
    console.error('SMTP_USER or SMTP_PASS is not set');
    return reply(503, 'Email is not configured.');
  }

  try {
    const transport = nodemailer.createTransport({
      host: 'mail.privateemail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });
    await transport.sendMail({
      from: { name: 'nestorek.com contact form', address: user },
      to: TO,
      replyTo: { name, address: email },
      subject: `${topic} — ${name}`,
      text: `${message}\n\n— ${name} (${email})`,
    });
  } catch (err) {
    console.error('Private Email could not send the message:', err);
    return reply(502, 'Could not send the message.');
  }
  return reply(200);
}
