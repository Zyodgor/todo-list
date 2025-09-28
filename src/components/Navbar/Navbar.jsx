import { useState } from "react";
import searchImg from "@/assets/img/search.svg";
import backImg from "@/assets/img/back.svg";
import clearImg from "@/assets/img/clear.svg";

const Navbar = () => {
  const [notes, setNotes] = useState(true)
  const [searchValue, setSearchValue] = useState('')
  
  return (
    <nav className="nav">
        {notes && <div className="nav__notes" >
            {/* <select>
                <option value="">RU</option>
                <option value="">UZ</option>
            </select> */}
            <button className="nav__notes-lang">RU</button>
            <h1 className="nav__notes-title">Заметки</h1>
            <button onClick={() => setNotes(false)} className="nav__notes-search">
                <img src={searchImg} alt="" />
            </button>
        </div>}
        {!notes && <div className="nav__search">
          <button onClick={() => setNotes(true)} className="nav__search-back">
            <img src={backImg} alt="" />
          </button>
          <input 
          value={searchValue} 
          onChange={e => setSearchValue(e.target.value)}
          type="text" 
          placeholder="Поиск..." 
          className="nav__search-inp" 
          />
          <button onClick={() => setSearchValue('')} className="nav__search-back">
            <img src={clearImg} alt="" />
          </button>
        </div>}
    </nav>
  )
}

export default Navbar