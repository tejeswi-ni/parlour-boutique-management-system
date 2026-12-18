import { useState } from "react";
import PageHeading from "../../components/PageHeading";
import EmptyState from "../../components/EmptyState";
import ConfirmDialog from "../../components/ConfirmDialog";

function Appointments() {
    const [showDialog, setShowDialog] = useState(false);
    const [result, setResult] = useState("");

    const handleConfirm = () => {
        setShowDialog(false);
        setResult("Confirmation successful!");
    };

    const handleCancel = () => {
        setShowDialog(false);
        setResult("Action cancelled.");
    };

    return (
        <div>
            <PageHeading
                title="Appointments"
                description="View and manage customer appointments."
            />

            <EmptyState message="No appointments available yet." />

            <button onClick={() => setShowDialog(true)}>
                Test Confirmation Dialog
            </button>

            {showDialog && (
                <ConfirmDialog
                    message="Are you sure you want to cancel this appointment?"
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            )}

            <p>{result}</p>
        </div>
    );
}

export default Appointments;