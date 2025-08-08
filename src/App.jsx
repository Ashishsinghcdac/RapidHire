import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import AdminDashboard from './pages/AdminDashboard';
import AdminUserInfo from './pages/AdminUserInfo';
import AdminBookingInfo from './pages/AdminBookingInfo';
import AdminServiceInfo from './pages/AdminServiceInfo';
import AdminRatingInfo from './pages/AdminRatingInfo';
import ServiceProviderDashboard from './pages/ServiceProviderDashboard';
import ServiceProviderBookingInfo from './pages/ServiceProviderBookingInfo';
import ProtectedRoute from './components/authentication/ProtectedRoute';
import MyProfile from './pages/MyProfile';
import MyBookings from './pages/MyBookings';
import MyTransactions from './pages/MyTransactions';
import './App.css';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Router>
        <Navbar />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <main className="flex-fill">
          <div className="container my-5">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/contactus" element={<ContactUs />} />

              <Route element={<ProtectedRoute allowedRoles={['ADMIN']}/>}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/user-info" element={<AdminUserInfo />} />
              <Route path="/admin/booking-info" element={<AdminBookingInfo />} />
              <Route path="/admin/services-info" element={<AdminServiceInfo />} />
              <Route path="/admin/ratings-info" element={<AdminRatingInfo />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['SERVICE_PROVIDER']}/>}>
              <Route path="/service-provider" element={<ServiceProviderDashboard />} />
              <Route path="/sp/my-bookings" element={<ServiceProviderBookingInfo />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['USER']}/>}>
               <Route path="/profile" element={<MyProfile />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/my-transactions" element={<MyTransactions />} />
              </Route>

            </Routes>
          </div>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
