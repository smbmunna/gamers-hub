import { Box, Input, InputGroup } from "@chakra-ui/react";
import { useRef } from "react";
import { FaSearch } from "react-icons/fa";

interface Props {
    onSearch: (searchText: string) => void;
}

const SearchInput = ({ onSearch }: Props) => {
    const ref = useRef<HTMLInputElement>(null);
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            onSearch(ref.current?.value ?? "");
        }}>
            <Box display="flex" justifyContent="center">
                <InputGroup startElement={<FaSearch />}>
                    <Input ref={ref} placeholder="Search Games..." borderRadius={20} variant="subtle" width={{ base: "", md: "400px", lg: "700px" }} />
                </InputGroup>
            </Box>
        </form>
    )
}

export default SearchInput; 