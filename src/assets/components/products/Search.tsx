import { useEffect, useState } from "react";
import searchIcon from "../../../assets/images/search.svg";
import { productStore } from "../../../store/productStore";
import { useDebounce } from "use-debounce";

const Search = () => {
    const [value, setValue] = useState('');
    const [text] =useDebounce(value, 1000)
    const setSearch = productStore(state=>state.setSearch)
    useEffect(()=>{
        setSearch(text);
    },[text])
  return (
    <div className="form">
        <label className="form_label">
            <img src={searchIcon}width={20} alt="" />
            <input 
                type="text" 
                placeholder="Mahsulot nomi"
                value={value}
                onChange={(e)=>setValue(e.target.value)} 
            />
        </label>
    </div>
  )
}

export default Search