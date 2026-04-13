import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "@/hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";

const GameGrid = () => {
    const { games, error, isLoading } = useGames();
    const skeletons=[1,2,3,4,5,6,7,8]; 
    return (
        <>
            {error && <Text>{error}</Text>}
            <SimpleGrid columns={{sm: 1, md: 2, lg: 3, xl: 4}} gap="10px"  padding={5}>
                {isLoading && skeletons.map(skl=><GameCardSkeleton key={skl}/>)}
                {games.map(game => <GameCard game={game} key={game.id}>{game.id}  {game.name}</GameCard>)}
            </SimpleGrid>
        </>

    )
}


export default GameGrid; 