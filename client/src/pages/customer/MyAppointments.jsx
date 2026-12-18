import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";

function MyAppointments() {
    return (
        <div>
            <PageHeading
                title="My Appointments"
                description="View and manage your parlour appointments."
            />
            <EmptyState message="You haven't booked any appointments yet." />
        </div>
    );
}

export default MyAppointments;