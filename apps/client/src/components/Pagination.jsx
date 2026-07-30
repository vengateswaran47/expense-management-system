function Pagination({ pagination, onPageChange }) {

    if (!pagination || pagination.totalPages <= 1) {

        return null;

    }

    return (

        <div className="pagination">

            <button
                disabled={!pagination.hasPreviousPage}
                onClick={() =>
                    onPageChange(
                        pagination.currentPage - 1
                    )
                }
            >
                Previous
            </button>

            {

                Array.from(
                    {
                        length: pagination.totalPages,
                    },
                    (_, index) => (

                        <button
                            key={index + 1}
                            className={
                                pagination.currentPage === index + 1
                                    ? "active-page"
                                    : ""
                            }
                            onClick={() =>
                                onPageChange(index + 1)
                            }
                        >
                            {index + 1}
                        </button>

                    )
                )

            }

            <button
                disabled={!pagination.hasNextPage}
                onClick={() =>
                    onPageChange(
                        pagination.currentPage + 1
                    )
                }
            >
                Next
            </button>

        </div>

    );

}

export default Pagination;