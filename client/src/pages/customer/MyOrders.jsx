import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";

function MyOrders() {
    return (
        <div>
            <PageHeading
                title="My Orders"
                description="View and track your boutique orders."
            />

            <EmptyState message="You haven't placed any boutique orders yet." />
        </div>
    );
}

export default MyOrders;