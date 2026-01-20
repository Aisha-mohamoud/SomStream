import PageLayout from "../components/PageLayout";
import { useState } from "react";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I create an account?",
      answer: "Click on the 'Login' button in the top right corner and select 'Register' to create a new account."
    },
    {
      question: "Is SomStream free to use?",
      answer: "Yes, our basic streaming service is supported by ads. We also offer a premium ad-free subscription."
    },
    {
      question: "Can I watch on my mobile phone?",
      answer: "Absolutely! SomStream is fully responsive and works great on all mobile devices and tablets."
    },
    {
      question: "How do I request a movie?",
      answer: "You can send us a message via the Contact page with your request, and we'll do our best to add it!"
    }
  ];

  return (
    <PageLayout title="Frequently Asked Questions">
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-gray-900 rounded p-6">
            <h3 className="text-xl font-bold text-white mb-2">{faq.question}</h3>
            <p className="text-gray-400">{faq.answer}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

export default FAQ;
