import PageLayout from "../components/PageLayout";

const Terms = () => {
  return (
    <PageLayout title="Terms of Use">
      <p>Welcome to SomStream. By using our website, you agree to these terms.</p>
      
      <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
      <p>
        By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Use License</h2>
      <p>
        Permission is granted to temporarily download one copy of the materials (information or software) on SomStream's 
        website for personal, non-commercial transitory viewing only.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Disclaimer</h2>
      <p>
        The materials on SomStream's website are provided "as is". SomStream makes no warranties, expressed or implied, 
        and hereby disclaims and negates all other warranties.
      </p>
    </PageLayout>
  );
};

export default Terms;
