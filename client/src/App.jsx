import {Routes, Route} from 'react-router-dom';
import Login from "./pages/auth/login";
import Register from "./pages/auth/Register";
import VerifyOTP from "./pages/auth/VerifyOTP";

import CustomerLayout from "./layouts/CustomerLayout";

import Dashboard from "./pages/customer/Dashboard";
import Boutique from "./pages/customer/Boutique";
import Parlour from "./pages/customer/Parlour";
import MyOrders from "./pages/customer/MyOrders";
import MyAppointments from "./pages/customer/MyAppointments";
import Payments from "./pages/customer/Payments";
import Notifications from "./pages/customer/Notifications";
import Profile from "./pages/customer/Profile";

import AdminLayout from "./layouts/AdminLayout";

import AdminDashboard from "./pages/admin/Dashboard";
import Appointments from "./pages/admin/Appointments";
import BoutiqueOrders from "./pages/admin/BoutiqueOrders";
import ParlourServices from "./pages/admin/ParlourServices";
import BoutiqueServices from "./pages/admin/BoutiqueServices";
import Customers from "./pages/admin/Customers";
import AdminPayments from "./pages/admin/Payments";
import AdminNotifications from "./pages/admin/Notifications";
import AdminProfile from "./pages/admin/Profile";

function App(){
  return(
    <Routes>
      <Route path = "/login" element={<Login/>}/>
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />

      <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="boutique-orders" element={<BoutiqueOrders />} />
          <Route path="parlour-services" element={<ParlourServices />} />
          <Route path="boutique-services" element={<BoutiqueServices />} />
          <Route path="customers" element={<Customers />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="profile" element={<AdminProfile />} />
      </Route>

      <Route path="/customer" element={<CustomerLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="boutique" element={<Boutique />} />
          <Route path="parlour" element={<Parlour />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="appointments" element={<MyAppointments />} />
          <Route path="payments" element={<Payments />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;