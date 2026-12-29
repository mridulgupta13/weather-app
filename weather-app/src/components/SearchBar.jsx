import React from "react";
import { useState } from "react";
import styles from "./SearchBar.module.css";

const SearchBar=({onSearch})=>{

    const [city,setCity]= useState("");

    const handleSearch=(e)=>{
        e.preventDefault();

        if(!city.trim()){
            return;
        }else{
            onSearch(city);
        }
    }


    return(
        <>
        <div className={styles.searchForm}>
            <form onSubmit={handleSearch}>
                <input type="text"
                placeholder="Search for a city..."
                onChange={(e)=>setCity(e.target.value)}
                value={city}
                />
                <button type="submit"
                >Search</button>
            </form>
        </div>
        </>
    )
}

export default SearchBar