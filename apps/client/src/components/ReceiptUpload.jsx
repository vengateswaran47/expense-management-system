function ReceiptUpload({ formData, setFormData }) {

    const handleFileChange = (event) => {

        const file = event.target.files[0];

        setFormData({
            ...formData,
            receipt: file,
        });

    };

    return (

        <div className="form-group">

            <label>

                Receipt

            </label>

            <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleFileChange}
            />

            {

                formData.receipt && (

                    <p className="selected-file">

                        Selected:
                        {" "}
                        {formData.receipt.name}

                    </p>

                )

            }

        </div>

    );

}

export default ReceiptUpload;