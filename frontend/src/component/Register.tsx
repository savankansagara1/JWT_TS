import { useEffect, useState } from 'react';
import { registerUser } from '../services/Authservices';



const Register = () => {
  const [fname, setfName] = useState('');
  const [lname, setlName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imageCaptcha, setImageCaptcha] = useState("");
  const [textCaptcha, setTextCaptcha] = useState("");


    const fetchCaptcha = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/captcha", {
        credentials: 'include', // Include cookies for session
      });
      // const data = await response.json();
      // setImageCaptcha(response.url);
      const data = await response.json();
      console.log(data.image);
      const img = `data:image/svg+xml;base64,${btoa(data.image)}`;
      setImageCaptcha(img);
      
      // console.log(response);
      
      console.log(imageCaptcha);
      
    } catch (error) {
      console.error("Error fetching captcha:", error);
    }
  };

  const refreshCaptcha = function () {
    fetchCaptcha();
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const result = await registerUser({ first_name: fname, last_name: lname, user_name: username, email: email, password: password, captcha: textCaptcha });
    
    if (result.success) {
      setSuccess('Registration successful! Please login.');
      // Clear form
      setfName('');
      setlName('');
      setUsername('');
      setEmail('');
      setPassword('');

        window.location.href = "/";
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create new account
          </h2>
        </div>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
          <div className="space-y-4">
            <input
              type="text"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="First Name"
              value={fname}
              onChange={(e) => setfName(e.target.value)}
            />
               <input
              type="text"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Last Name"
              value={lname}
              onChange={(e) => setlName(e.target.value)}
            />
               <input
              type="text"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {imageCaptcha && (
              <div className="mt-4">
                <img
                  src={imageCaptcha}
                  alt="captcha"
                  className="w-full h-24 object-contain rounded-md border"
                />
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  className="mt-2 text-sm text-indigo-600 hover:text-indigo-800"
                >
                  Refresh Captcha
                </button>
              </div>
            )}
            <input
              type="text"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm mt-4"
              placeholder="Enter captcha text"
              value={textCaptcha}
              onChange={(e) => setTextCaptcha(e.target.value)}
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;