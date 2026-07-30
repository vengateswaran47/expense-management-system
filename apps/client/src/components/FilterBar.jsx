import { useEffect, useState } from "react";
import { getCategories } from "../services/category.service";

function FilterBar({ filters, onFilterChange }) {

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        const fetchCategories = async () => {

            try {

                const response = await getCategories();

                setCategories(response.data);

            } catch (error) {

                console.error(error);

            }

        };

        fetchCategories();

    }, []);

    const handleChange = (event) => {

        onFilterChange({
            ...filters,
            [event.target.name]: event.target.value,
        });

    };

    return (

        <div className="filter-bar">

            <select
                name="status"
                value={filters.status}
                onChange={handleChange}
            >

                <option value="">All Status</option>
                <option value="Draft">Draft</option>
                <option value="Submitted">Submitted</option>
                <option value="Manager Approved">Manager Approved</option>
                <option value="Finance Approved">Finance Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Reimbursed">Reimbursed</option>

            </select>

            <select
                name="category"
                value={filters.category}
                onChange={handleChange}
            >

                <option value="">All Categories</option>

                {

                    categories.map((category) => (

                        <option
                            key={category._id}
                            value={category._id}
                        >
                            {category.name}
                        </option>

                    ))

                }

            </select>

            <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleChange}
            />

            <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleChange}
            />

        </div>

    );

}

export default FilterBar;