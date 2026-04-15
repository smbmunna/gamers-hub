import {Grid, GridItem} from '@chakra-ui/react'; 
import './App.css'
import Navbar from './components/Navbar';
import GameGrid from './components/GameGrid';
import GenreList from './components/GenreList';
import { useState } from 'react';
import type { Genre } from './hooks/useGenre';
import PlatformSelector from './components/PlatformSelector';
import type { Platform } from './hooks/usePlatforms';


function App() {

  const [seletcedGenre, setSelectedGenre] = useState<Genre| null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);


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
            <GenreList onSelectedGenre={(genre)=>setSelectedGenre(genre)} selectedGenre={seletcedGenre}/>
        </GridItem>
        <GridItem area="main">
            <PlatformSelector selectedPlatform={selectedPlatform} onSelectPlatform= {(platform)=>setSelectedPlatform(platform)}/>
            <GameGrid selectedPlatform={selectedPlatform} selectedGenre={seletcedGenre} />
        </GridItem>
      </Grid>
    </>
  )
}

export default App
