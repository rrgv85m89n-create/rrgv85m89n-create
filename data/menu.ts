export interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'popular',
    name: 'Populaire Gerechten',
    items: [
      { id: 1, name: 'Kapsalon Kip', price: '10,50', description: 'Friet, kipshoarma, kaas, salade en sauzen.', popular: true },
      { id: 2, name: 'Marcouch Burger', price: '8,50', description: '100% rundvlees, bacon, kaas and onze geheime saus.', popular: true },
      { id: 3, name: 'Mix Snackbox', price: '12,00', description: 'Een selectie van onze beste frituursnacks.', popular: true },
    ]
  },
  {
    id: 'friet',
    name: 'Friet',
    items: [
      { id: 11, name: 'Friet Zonder', price: '3,50', description: 'Verse goudgele frietjes.' },
      { id: 12, name: 'Friet Met', price: '4,25', description: 'Friet met mayonaise.' },
    ]
  },
  {
    id: 'snacks',
    name: 'Snacks',
    items: [
      { id: 13, name: 'Frikandel', price: '2,50', description: 'Klassieke Hollandse snack.' },
      { id: 14, name: 'Kroket', price: '2,50', description: 'Rundvleeskroket met romige vulling.' },
      { id: 15, name: 'Kaassoufflé', price: '2,50', description: 'Knapperig gebakken met gesmolten kaas.' },
    ]
  },
  {
    id: 'broodjes',
    name: 'Broodjes',
    items: [
      { id: 16, name: 'Broodje Shoarma', price: '8,50', description: 'Lauwwarme shoarma met knoflooksaus.' },
      { id: 17, name: 'Broodje Döner', price: '8,00', description: 'Kalfsdöner met salade en saus.' },
    ]
  },
  {
    id: 'burgers',
    name: 'Burgers',
    items: [
      { id: 18, name: 'Marcouch Special Burger', price: '11,50', description: 'Dubbel rundvlees, cheddar, gebakken ei, uienringen.' },
      { id: 19, name: 'Cheeseburger', price: '7,50', description: '100% rundvlees, cheddar, augurk, ketchup, mosterd.' },
    ]
  },
  {
    id: 'kapsalon',
    name: 'Kapsalon',
    items: [
      { id: 20, name: 'Kapsalon Kipshoarma', price: '10,50', description: 'Friet, kipshoarma, kaas, salade, knoflooksaus, sambal.' },
    ]
  },
  {
    id: 'schotels',
    name: 'Schotels',
    items: [
      { id: 21, name: 'Shoarma Schotel', price: '15,50', description: 'Geserveerd met friet en salade.' },
    ]
  },
  {
    id: 'sauzen',
    name: 'Sauzen',
    items: [
      { id: 22, name: 'Knoflooksaus', price: '1,00', description: 'Huisgemaakte knoflooksaus.' },
      { id: 23, name: 'Sambal', price: '1,00', description: 'Pittige sambal.' },
    ]
  },
  {
    id: 'drankjes',
    name: 'Drankjes',
    items: [
      { id: 24, name: 'Coca-Cola', price: '2,50', description: 'Klassieker.' },
      { id: 25, name: 'Fanta', price: '2,50', description: 'Frisdrank.' },
    ]
  },
  {
    id: 'milkshakes',
    name: 'Milkshakes',
    items: [
      { id: 26, name: 'Aardbei', price: '4,50', description: 'Romige aardbeienmilkshake.' },
      { id: 27, name: 'Vanille', price: '4,50', description: 'Romige vanillemilkshake.' },
    ]
  }
];
