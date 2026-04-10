import {Grid, GridItem} from '@chakra-ui/react'; 
import './App.css'
import Navbar from './components/Navbar';

function App() {

  return (
    <>
      <Grid templateAreas={{
        base: `"nav" "main"`, 
        lg: `"nav nav" "aside main"`
      }}>
        <GridItem area="nav">
            <Navbar/>
        </GridItem>
        <GridItem area="aside" bg='red' display={{base: 'none', lg: 'block'}}>
            aside
        </GridItem>
        <GridItem area="main" bg='yellow'>
            Main
        </GridItem>
      </Grid>
    </>
  )
}

export default App
