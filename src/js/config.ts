export const tiersConfig: TiersConfigType[] = [
    {name: 'S+', color: "#FF7F7F"},
    {name: 'S', color: "#FFBF7F"},
    {name: 'A', color: "#FFDF7F"},
    {name: 'B', color: "#FFFF7F"},
    {name: 'C', color: "#BFFF7F"},
    {name: 'D', color: "#7FFF7F"},
    {name: 'E', color: "#7FFFFF"},
    {name: 'F', color: "#7FBFFF"},
];

export type TiersConfigType = {name: string, color: string};

export const menuConfig: MenuConfigType[] = [
    {
        id: 'naruto_characters',
        label: 'Postacie Naruto',
        filters: [
            'Debut'
        ] 
    },
    {
        id: 'hp_characters',
        label: 'Postacie Harry Potter',
        filters: [
            
        ] 
    },
    {
        id: 'politicians',
        label: 'Politycy',
        filters: [
            
        ] 
    },
];

export type MenuConfigType = {
    id: string;
    label: string;
    filters: string[];
}

