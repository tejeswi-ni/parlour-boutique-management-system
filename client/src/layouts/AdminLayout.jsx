import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
    return (
        <div>
            <nav>
                <h2>Admin Panel</h2>

                <Link to="/admin/dashboard">Dashboard</Link>
                <Link to="/admin/appointments">Appointments</Link>
                <Link to="/admin/boutique-orders">Boutique Orders</Link>
                <Link to="/admin/parlour-services">Parlour Services</Link>
                <Link to="/admin/boutique-services">Boutique Services</Link>
                <Link to="/admin/customers">Customers</Link>
                <Link to="/admin/payments">Payments</Link>
                <Link to="/admin/notifications">Notifications</Link>
                <Link to="/admin/profile">Profile</Link>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;