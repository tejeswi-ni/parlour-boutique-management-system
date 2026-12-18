function ConfirmDialog({ message, onConfirm, onCancel }) {
    return (
        <div>
            <p>{message}</p>

            <button onClick={onConfirm}>
                Yes, Confirm
            </button>

            <button onClick={onCancel}>
                Cancel
            </button>
        </div>
    );
}

export default ConfirmDialog;