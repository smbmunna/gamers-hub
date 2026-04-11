import {Button} from '@chakra-ui/react'; 
import { useColorMode } from './ui/color-mode';

const ColorModeSwitch = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    return (
        <Button onClick={toggleColorMode} variant="outline" size="sm">
            {colorMode === "light" ? "🌙 Dark" : "☀️ Light"}
        </Button>
    )
}

export default ColorModeSwitch; 