import useGenre, { type Genre } from "@/hooks/useGenre";
import { List, HStack, Image, Spinner, Link, Heading } from "@chakra-ui/react";

interface Props {
    onSelectedGenre: (genre: Genre) => void;
    selectedGenre: Genre | null;
}


const GenreList = ({ onSelectedGenre, selectedGenre }: Props) => {
    const { data, isLoading, error } = useGenre();
    if (isLoading) return <Spinner />;
    if (error) return null;

    return (
        <>
            <Heading marginY={4}>Genres</Heading>
            <List.Root unstyled>
                {data.map(genre =>
                    <List.Item key={genre.id} paddingY="5px">
                        <HStack>
                            <Image borderRadius={8} boxSize="30px" src={genre.image_background} />
                            <Link
                                fontWeight={genre.id == selectedGenre?.id ? 'bold' : 'normal'}
                                onClick={() => onSelectedGenre(genre)}
                                _hover={{ textDecoration: "underline" }}>
                                {genre.name}
                            </Link>
                        </HStack>
                    </List.Item>)}
            </List.Root>
        </>
    )
}

export default GenreList;