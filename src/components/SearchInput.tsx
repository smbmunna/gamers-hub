import { Box, Input, InputGroup } from "@chakra-ui/react";
import { FaSearch } from "react-icons/fa";


const SearchInput = () => {
    return (
        <Box display="flex" justifyContent="center">
            <InputGroup startElement={<FaSearch />}>
                <Input placeholder="Search Games..." borderRadius={20} variant="subtle" width={{base:"",md:"400px",  lg:"700px"}} />
            </InputGroup>
        </Box>
    )
}

export default SearchInput; 