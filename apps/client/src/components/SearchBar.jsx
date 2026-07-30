import { useState } from "react";

function SearchBar({ onSearch }) {

    const [search, setSearch] = useState("");

    const handleSubmit = (event) => {

        event.preventDefault();

        onSearch(search);

    };

    return (

        <form className="search-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Search expenses..."
                value={search}
                onChange={(event) =>
                    setSearch(event.target.value)
                }
            />

            <button type="submit">
                Search
            </button>

        </form>

    );

}

export default SearchBar;