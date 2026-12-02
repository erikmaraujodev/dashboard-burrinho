const SearchInput = ({ value, onChange, placeholder = "Pesquisar..." }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="
        w-full rounded-full border border-line bg-white px-4 py-2 text-sm
        text-ink placeholder-muted outline-none
        focus:border-brand focus:ring-2 focus:ring-brand/30
        dark:border-night-line dark:bg-night dark:text-white
      "
    />
  );
};

export default SearchInput;
