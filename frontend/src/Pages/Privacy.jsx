import PageLayout from "../components/PageLayout";

const Privacy = () => {
  return (
    <PageLayout title="Privacy Policy">
      <p>Last updated: January 2026</p>
      
      <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
      <p>
        We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, 
        or contact customer support. This may include your name, email address, and payment information.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
      <p>
        We use the information we collect to provide, maintain, and improve our services, including to:
        <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Process transactions and send related information.</li>
            <li>Send you technical notices, updates, and support messages.</li>
            <li>Respond to your comments, questions, and requests.</li>
        </ul>
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Security</h2>
      <p>
        We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, 
        disclosure, alteration and destruction.
      </p>
    </PageLayout>
  );
};

export default Privacy;
