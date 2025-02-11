import { MdSearch } from "react-icons/md";

const Searchbar = () => {
    

  return (
        <div className="search">
            {/* <MdSearch className="searchIcons" size='1.3em' /> */}
            
            <input className="inputSearch" type="text" placeholder="search"></input>
        </div>
  );
};

export default Searchbar;
