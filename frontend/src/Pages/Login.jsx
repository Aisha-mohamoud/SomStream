// import React, { useState } from "react";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (email === "admin@gmail.com" && password === "123456") {
//       alert("Login successful ");
//       localStorage.setItem("user", email);
//     } else {
//       alert("Invalid email or password ");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-black text-white">
//       <form
//         onSubmit={handleLogin}
//         className="bg-gray-500 p-8 rounded w-[40%] h-[40vh] "
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full p-2 mb-4 text-black rounded"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full p-2 mb-4 text-black rounded border-b-amber-50"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button className="w-full bg-red-600 py-2 rounded hover:bg-red-700">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;


const Login = () => {
  const login = () => {
    localStorage.setItem("token", "logged-in");
    window.location.href = "/";
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-gray-800 p-8 rounded w-96">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <input className="w-full mb-4 p-2 rounded" placeholder="Email" />
        <input className="w-full mb-4 p-2 rounded" type="password" placeholder="Password" />
        <button onClick={login} className="bg-red-600 w-full py-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
