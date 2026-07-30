function SortBar({ filters, onSortChange }) {

    const handleChange = (event) => {

        onSortChange({
            ...filters,
            [event.target.name]: event.target.value,
            page: 1,
        });

    };

    return (

        <div className="sort-bar">

            <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleChange}
            >

                <option value="createdAt">
                    Created Date
                </option>

                <option value="expenseDate">
                    Expense Date
                </option>

                <option value="amount">
                    Amount
                </option>

            </select>

            <select
                name="order"
                value={filters.order}
                onChange={handleChange}
            >

                <option value="desc">
                    Descending
                </option>

                <option value="asc">
                    Ascending
                </option>

            </select>

        </div>

    );

}

export default SortBar;