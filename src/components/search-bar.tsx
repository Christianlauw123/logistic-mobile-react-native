import { SearchBarStyles } from "@/styles/global-style";

type SearchBarProps = {
    placeholder: string,
}

const SearchBar = (props: SearchBarProps) => {
    return (
      <input type="text" placeholder={props.placeholder} style={SearchBarStyles.searchBar} />
    )
}

export {
    SearchBar
};

