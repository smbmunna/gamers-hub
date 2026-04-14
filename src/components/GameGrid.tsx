import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "@/hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import GameCardContainer from "./GameCardContainer";

const GameGrid = () => {
    const { data, error, isLoading } = useGames();
    const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];
    return (
        <>
            {error && <Text>{error}</Text>}
            <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} gap={{lg:"20px"}} padding={5}>
                {isLoading && skeletons.map(skl => <GameCardContainer key={skl}><GameCardSkeleton /></GameCardContainer>)}
                {data.map(game => <GameCardContainer key={game.id}> <GameCard game={game}>{game.id} {game.name}</GameCard></GameCardContainer>)}
            </SimpleGrid>
        </>

    )
}


export default GameGrid; 