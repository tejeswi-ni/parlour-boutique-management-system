import PageHeading from "../../components/PageHeading";
import Loading from "../../components/Loading";

function Dashboard() {
    return (
        <div>
            <PageHeading
                title="Customer Dashboard"
                description="Welcome to your dashboard."
            />

            <Loading />
        </div>
    );
}

export default Dashboard;