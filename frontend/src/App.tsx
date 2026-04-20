import Login from './component/Login';
import Register from './component/Register';
import Navbar from '../common/Navbar';
import { Route, BrowserRouter as Router, Routes } from 'react-router';
import Home from './pages/Home';

function App() {
  // const [currentView, setCurrentView] = useState('login');

  // // Check if user is logged in
  // useEffect(() => {
  //   const token = localStorage.getItem('token');
  //   if (token) {
  //     console.log('User already logged in');
  //     // You can redirect to dashboard here
  //   }
  // }, []);

  return (
   <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

         {/* {currentView === 'login' && <Login />}
      {currentView === 'register' && <Register />} */}
      
      {/* Simple navigation - add this to your components if needed */}
      {/* Or create links between login/register */}
      </Router>
     
  </>
  
  );
}

export default App;