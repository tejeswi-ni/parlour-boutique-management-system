import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";

function Notifications() {
    return (
        <div>
            <PageHeading
                title="Notifications"
                description="Stay updated with your orders and appointments."
            />
            <EmptyState message="You have no new notifications." />
        </div>
    );
}

export default Notifications;