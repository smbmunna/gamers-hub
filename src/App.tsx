import {Grid, GridItem} from '@chakra-ui/react'; 
import './App.css'
import Navbar from './components/Navbar';
import GameGrid from './components/GameGrid';
import GenreList from './components/GenreList';
import { useState } from 'react';
import type { Genre } from './hooks/useGenre';
import PlatformSelector from './components/PlatformSelector';
import type { Platform } from './hooks/usePlatforms';

export interface GameQuery{
  genre: Genre;
  platform: Platform
}


function App() {
  const [gameQuery, setGameQuery]= useState<GameQuery>({} as GameQuery); 

  //const [seletcedGenre, setSelectedGenre] = useState<Genre| null>(null);
  //const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);


  return (
    <>
      <Grid templateAreas={{
        base: `"nav" "main"`, 
        lg: `"nav nav" "aside main"`
      }}
      templateColumns={{
        base: '1fr', 
        lg: '180px 1fr'
      }}
      >
        <GridItem area="nav">
            <Navbar/>
        </GridItem>
        <GridItem area="aside" paddingX={5} display={{base: 'none', lg: 'block'}}>
            <GenreList onSelectedGenre={(genre)=>setGameQuery({...gameQuery, genre})} selectedGenre={gameQuery.genre}/>
        </GridItem>
        <GridItem area="main">
            <PlatformSelector selectedPlatform={gameQuery.platform} onSelectPlatform= {(platform)=>setGameQuery({...gameQuery, platform})}/>            
            <GameGrid gameQuery={gameQuery} />
        </GridItem>
      </Grid>
    </>
  )
}

export default App
