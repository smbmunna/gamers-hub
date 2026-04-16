import { Button, Menu } from "@chakra-ui/react";
import { IoChevronDownCircleOutline } from "react-icons/io5";

interface Props {
    onSelecSortOrder: (sortOrder: string)=> void; 
    sortOrder: string; 
}

const SortSelector = ({onSelecSortOrder, sortOrder}: Props) => {
    const SortOrders = [
        { value: '', label: 'Relevance' },
        { value: '-added', label: 'Date added' },
        { value: 'name', label: 'Name' },
        { value: '-released', label: 'Release Date' },
        { value: '-metacritic', label: 'Popularity' },
        { value: '-rating', label: 'Average rating' }
    ]

    const currentSortOrder= SortOrders.find(order=> order.value===sortOrder); 
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button variant="outline">
                    Order by: {currentSortOrder?.label || 'Relevance'}
                    <IoChevronDownCircleOutline />
                </Button>
            </Menu.Trigger>
            <Menu.Positioner>
                <Menu.Content>
                    <Menu.ItemGroup>
                        {
                            SortOrders.map(sort =>
                                <Menu.Item
                                    onClick={() => onSelecSortOrder(sort.value)}
                                    key={sort.label}
                                    value={sort.value}
                                >
                                    {sort.label}
                                </Menu.Item>)
                        }
                        <Menu.Item value="">Relevance </Menu.Item>
                    </Menu.ItemGroup>
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root >
    )
}


export default SortSelector; 