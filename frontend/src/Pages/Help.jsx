import PageLayout from "../components/PageLayout";
import { Link } from "react-router-dom";

const Help = () => {
  return (
    <PageLayout title="Help Center">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-900 p-8 rounded border border-gray-800 hover:border-red-600 transition-colors">
          <h2 className="text-2xl font-bold mb-4">Account Issues</h2>
          <p className="mb-4">Trouble logging in or need to reset your password?</p>
           <Link to="/contact" className="text-red-500 font-bold hover:underline">Contact Support &rarr;</Link>
        </div>

        <div className="bg-gray-900 p-8 rounded border border-gray-800 hover:border-red-600 transition-colors">
          <h2 className="text-2xl font-bold mb-4">Streaming Problems</h2>
          <p className="mb-4">Experiencing buffering or playback errors?</p>
          <Link to="/faq" className="text-red-500 font-bold hover:underline">Read Troubleshooting Guide &rarr;</Link>
        </div>

        <div className="bg-gray-900 p-8 rounded border border-gray-800 hover:border-red-600 transition-colors">
          <h2 className="text-2xl font-bold mb-4">Billing & Subscription</h2>
          <p className="mb-4">Questions about charges or premium plans?</p>
           <Link to="/contact" className="text-red-500 font-bold hover:underline">Get Billing Help &rarr;</Link>
        </div>
      </div>
    </PageLayout>
  );
};

export default Help;
