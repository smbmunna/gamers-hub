import { Button, Menu } from "@chakra-ui/react";
import { IoChevronDownCircleOutline } from "react-icons/io5";

const SortSelector = () => {
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button variant="outline">
                    Order by: Relevance
                    <IoChevronDownCircleOutline />
                </Button>
            </Menu.Trigger>
            <Menu.Positioner>
                <Menu.Content>
                    <Menu.ItemGroup>
                                <Menu.Item value="">Relevance </Menu.Item>
                                <Menu.Item value="">Date Added </Menu.Item>
                                <Menu.Item value="">Name </Menu.Item>
                                <Menu.Item value="">Release Date </Menu.Item>
                                <Menu.Item value="">Popularity </Menu.Item>
                                <Menu.Item value="">Average Rating</Menu.Item>
                    </Menu.ItemGroup>
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root >
    )
}


export default SortSelector; 