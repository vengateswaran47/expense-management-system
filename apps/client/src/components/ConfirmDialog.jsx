function ConfirmDialog({

    open,
    title,
    message,
    loading,
    onConfirm,
    onCancel,

}) {

    if (!open) {

        return null;

    }

    return (

        <div className="dialog-overlay">

            <div className="dialog-box">

                <h3>{title}</h3>

                <p>{message}</p>

                <div className="dialog-buttons">

                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        className="delete-btn"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Deleting..."
                                : "Delete"
                        }
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ConfirmDialog;