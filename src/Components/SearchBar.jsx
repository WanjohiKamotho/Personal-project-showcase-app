import React from 'react'

function SearchBar({onSearch}){

function handleChange(e){
    onSearch(e.target.value)
}
    return(
        <div className='search-bar'>
          <input 
            type="text" 
            placeholder='Search Projects' 
            onChange={handleChange}
          />
        </div>
    )
}

export default SearchBar;