import { Outlet, Link } from "react-router-dom";

function CustomerLayout() {
    return (
        <div>
            <nav>
                <h2>Customer Panel</h2>

                <Link to="/customer/dashboard">Dashboard</Link>
                <Link to="/customer/boutique">Boutique</Link>
                <Link to="/customer/parlour">Parlour</Link>
                <Link to="/customer/orders">My Orders</Link>
                <Link to="/customer/appointments">My Appointments</Link>
                <Link to="/customer/payments">Payments</Link>
                <Link to="/customer/notifications">Notifications</Link>
                <Link to="/customer/profile">Profile</Link>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default CustomerLayout;