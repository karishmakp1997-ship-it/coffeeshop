import React, { useState } from "react";

const Contact = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  // FAQ data
  const faqs = [
    {
      question: "Do you offer takeaway?",
      answer: "Yes! Quick takeaway available. Call ahead for faster service."
    },
    {
      question: "Is WiFi available?",
      answer: "Free high-speed WiFi for all customers. Password at counter."
    },
    {
      question: "Pet friendly?",
      answer: "Pets welcome in outdoor seating during day hours."
    },
    {
      question: "Parking available?",
      answer: "Ample parking space for bikes & cars nearby."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="page-light">
      <div className="container">
        <h2 className="section-title" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>Contact Us</h2>
        <div className="section-underline"></div>


        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              name="name"
              type="text"
              placeholder="Your Name *"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email *"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message *"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="contact-btn">
              Send Message &rarr;
            </button>
          </form>
        </div>

        {/* FAQ Accordion - FULL */}
        <div className="faq-section" >
          <h3 className="section-subtitle" style={{color: 'white',fontWeight:'bold',fontSize: "32px"}}>❓ Frequently Asked Questions</h3>
          <div className="faq-accordion" style={{color: 'yellow',fontWeight:'bold',fontSize: "22px"}}>
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openIndex === index ? "open" : ""}`}>
                <button
                  type="button"
                  className="faq-question" style={{color: 'white',fontSize: "22px"}}
                  onClick={() => toggleFAQ(index)}
                >
                  {faq.question}
                  <span className="faq-icon">▶</span>
                </button>
                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
