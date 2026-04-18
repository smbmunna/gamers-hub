import usePlatforms, { type Platform } from "@/hooks/usePlatforms";
import { Button, Menu } from "@chakra-ui/react";
import { IoChevronDownCircleOutline } from "react-icons/io5";

interface Props{
    onSelectPlatform: (platform: Platform)=> void; 
    selectedPlatform: Platform | null; 
}

const PlatformSelector = ({onSelectPlatform, selectedPlatform}: Props) => {
    const { data, error } = usePlatforms();
    
    if (error) return null;
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button variant="outline">
                    {selectedPlatform?.name || 'Platform'}
                    <IoChevronDownCircleOutline />
                </Button>
            </Menu.Trigger>
            <Menu.Positioner>
                <Menu.Content>
                    <Menu.ItemGroup>
                        {
                            data.map(platform =>
                                <Menu.Item
                                    onClick={()=>onSelectPlatform(platform)}
                                    key={platform.id}
                                    value={platform.name}>
                                    {platform.name}
                                </Menu.Item>)
                        }
                    </Menu.ItemGroup>
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root >
    )
}

export default PlatformSelector; 