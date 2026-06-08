import React, { useState } from "react";
import "./FAQ.css";

function FAQ() {

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers movies, TV shows, anime and more on thousands of internet-connected devices.",
    },

    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device for one fixed monthly fee.",
    },

    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web.",
    },

    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments.",
    },
  ];

  // toggle function
  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="faq">
      <h2>Frequently Asked Questions</h2>

      {faqs.map((faq, index) => (
        <div className="faq-item" key={index}>

          {/* QUESTION */}
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <h3>{faq.question}</h3>

            <span>
              {openIndex === index ? "✕" : "+"}
            </span>
          </div>

          {/* ANSWER */}
          {openIndex === index && (
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}

export default FAQ;