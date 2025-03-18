import { MdSearch } from 'react-icons/md';

interface SearchbarProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Searchbar: React.FC<SearchbarProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center bg-muted/50 rounded-md px-3 py-2">
      <MdSearch className="text-muted-foreground" size="1.3em" />
      <input
        className="ml-2 w-full bg-transparent placeholder-muted-foreground text-sm focus:outline-none"
        type="text"
        placeholder="Search courses..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Searchbar;
