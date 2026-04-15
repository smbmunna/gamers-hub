import useGenre, { type Genre } from "@/hooks/useGenre";
import { List, HStack, Image, Spinner, Link } from "@chakra-ui/react";

interface Props{
    onSelectedGenre: (genre : Genre)=>void; 
}


const GenreList = ({onSelectedGenre}: Props) => {
    const { data, isLoading, error } = useGenre();
    if (isLoading) return <Spinner />;
    if (error) return null;

    return (
        <List.Root unstyled>
            {data.map(genre =>
                <List.Item key={genre.id} paddingY="5px">
                    <HStack>
                        <Image boxSize="30px" src={genre.image_background} />
                        <Link
                           onClick={()=> onSelectedGenre(genre)}
                         _hover={{textDecoration: "underline"}}>
                            {genre.name}
                        </Link>
                    </HStack>
                </List.Item>)}
        </List.Root>
    )
}

export default GenreList;