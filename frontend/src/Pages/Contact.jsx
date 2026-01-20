import PageLayout from "../components/PageLayout";

const Contact = () => {
  return (
    <PageLayout title="Contact Us">
      <p className="mb-8">
        Have questions, feedback, or need support? We're here to help! Reach out to us using the form below 
        or email us directly at <a href="mailto:iqramoh71@gmail.com" className="text-red-500 hover:underline">iqramoh71@gmail.com</a>.
      </p>

      <form className="space-y-6 max-w-lg" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input 
            type="text" 
            className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-red-600 outline-none" 
            placeholder="Your Name" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input 
            type="email" 
            className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-red-600 outline-none" 
            placeholder="your@email.com" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea 
            rows="5"
            className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-red-600 outline-none" 
            placeholder="How can we help?" 
          ></textarea>
        </div>
        <button className="bg-red-600 px-8 py-3 rounded font-bold hover:bg-red-700 transition-colors">
          Send Message
        </button>
      </form>
    </PageLayout>
  );
};

export default Contact;
