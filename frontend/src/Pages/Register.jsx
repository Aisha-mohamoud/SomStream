const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <form className="bg-gray-800 p-8 rounded w-96">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <input className="w-full mb-4 p-2 rounded" placeholder="Email" />
        <input className="w-full mb-4 p-2 rounded" placeholder="Password" type="password"/>
        <button className="bg-red-600 w-full py-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;
