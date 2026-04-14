import useGenre from "@/hooks/useGenre";
import { List , ListItem, HStack, Image, Text, Spinner } from "@chakra-ui/react";


const GenreList = () => {
    const { data, isLoading, error } = useGenre();
    if(isLoading) return <Spinner/>; 
    if(error) return null; 

    return (
        <List.Root unstyled>
            {data.map(genre =>
                <List.Item key={genre.id}  paddingY="5px">
                    <HStack>
                        <Image boxSize="30px" src={genre.image_background} />
                        <Text >{genre.name}</Text>
                    </HStack>
                </List.Item>)}
        </List.Root>
    )
}

export default GenreList;