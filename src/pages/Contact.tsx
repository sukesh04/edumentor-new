import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await addDoc(collection(db, 'contact_messages'), {
        name,
        email,
        subject,
        message,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error('Error sending contact message', err);
      setStatus('error');
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Support</h1>
          <p>Get help with your Faculty Induction Programme journey</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-form-section">
            <div className="form-card">
              <h2>Send us a Message</h2>
              <p>Have questions about the Faculty Induction Programme? We're here to help!</p>

              <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input type="text" id="contact-name" name="name" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input type="email" id="contact-email" name="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject *</label>
                  <select id="contact-subject" name="subject" value={subject} onChange={e => setSubject(e.target.value)} required>
                    <option value="">Select a topic...</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Module Questions">Module Questions</option>
                    <option value="Account Issues">Account Issues</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" name="message" rows={6} placeholder="Please describe your question or issue in detail..." value={message} onChange={e => setMessage(e.target.value)} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" id="submit-btn" disabled={status === 'sending'}>
                  <span className="btn-text">{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>

              {status === 'success' && (
                <div id="form-success" className="alert alert-success">
                  <i className="fas fa-check-circle"></i>
                  <p>Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                </div>
              )}

              {status === 'error' && (
                <div id="form-error" className="alert alert-error">
                  <i className="fas fa-exclamation-circle"></i>
                  <p>Sorry, there was an error sending your message. Please try again or contact us directly.</p>
                </div>
              )}
            </div>
          </div>

          <div className="contact-info-section">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>Our support team is available to assist you with any questions about the Faculty Induction Programme.</p>
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                  <div className="contact-details">
                    <h4>Email Support</h4>
                    <p>fip-support@vit.ac.in</p>
                    <span>Response time: Within 24 hours</span>
                  </div>
                </div>
                <div className="contact-method">
                  <div className="contact-icon"><i className="fas fa-phone"></i></div>
                  <div className="contact-details">
                    <h4>Phone Support</h4>
                    <p>+91 44 3993 1555</p>
                    <span>Mon-Fri, 9:00 AM - 6:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
