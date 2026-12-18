import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";

function Customers() {
    return (
        <div>
            <PageHeading
                title="Customers"
                description="View and manage registered customers."
            />
            <EmptyState message="No customers registered yet." />
        </div>
    );
}

export default Customers;