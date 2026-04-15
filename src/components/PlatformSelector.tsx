import usePlatforms from "@/hooks/usePlatforms";
import { Button, Menu, Portal } from "@chakra-ui/react";
import { IoChevronDownCircleOutline } from "react-icons/io5";


const PlatformSelector = () => {
    const {data, isLoading, error}= usePlatforms(); 
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button variant="outline">
                    Platform
                    <IoChevronDownCircleOutline />
                </Button>
            </Menu.Trigger>
                <Menu.Positioner>
                    <Menu.Content>
                        <Menu.ItemGroup>
                            {
                                data.map(platform=><Menu.Item key={platform.id} value={platform.name}>{platform.name}</Menu.Item>)
                            }
                        </Menu.ItemGroup>
                    </Menu.Content>
                </Menu.Positioner>
        </Menu.Root >
    )
}

export default PlatformSelector; 