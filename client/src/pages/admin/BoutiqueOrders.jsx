import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";

function BoutiqueOrders() {
    return (
        <div>
            <PageHeading
                title="Boutique Orders"
                description="Manage customer tailoring and boutique orders."
            />
            <EmptyState message="No boutique orders available yet." />
        </div>
    );
}

export default BoutiqueOrders;