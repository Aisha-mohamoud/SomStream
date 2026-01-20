const Trending = () => {
  return (
    <div className="px-10 py-10">
      <h2 className="text-2xl font-bold mb-6">🔥 Trending Now</h2>
      <div className="grid grid-cols-5 gap-6">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="bg-gray-800 h-48 rounded"></div>
        ))}
      </div>
    </div>
  );
};

export default Trending;
