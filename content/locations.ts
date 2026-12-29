export interface Location {
  slug: string;
  name: string;
  region: string;
  postcode: string;
  description: string;
  nearby: string[];
}

export const locations: Location[] = [
  {
    slug: 'perth',
    name: 'Perth',
    region: 'Perth Metro',
    postcode: '6000',
    description: "Perth's trusted mortgage broker. I help home buyers, investors and refinancers across Perth find the right loan from over 40 lenders. Based in Woodlands — happy to meet anywhere in the metro area, online or over coffee.",
    nearby: ['Woodlands', 'Subiaco', 'Leederville', 'Mount Hawthorn', 'Wembley', 'City Beach', 'Scarborough'],
  },
  {
    slug: 'joondalup',
    name: 'Joondalup',
    region: 'Northern Suburbs',
    postcode: '6027',
    description: "Mortgage broker servicing Joondalup and Perth's northern suburbs. Whether you're buying your first home in Currambine, investing in Clarkson or refinancing in Kinross, I'll compare loans across 40+ lenders to find the right fit.",
    nearby: ['Currambine', 'Clarkson', 'Kinross', 'Burns Beach', 'Mindarie', 'Wanneroo', 'Edgewater'],
  },
  {
    slug: 'fremantle',
    name: 'Fremantle',
    region: 'South West Metro',
    postcode: '6160',
    description: "Mortgage broker servicing Fremantle and surrounding suburbs. From first home buyers in South Fremantle to investors in East Fremantle, I compare loans from over 40 lenders and handle the paperwork so you don't have to.",
    nearby: ['South Fremantle', 'East Fremantle', 'North Fremantle', 'Beaconsfield', 'White Gum Valley', 'Hilton', 'Palmyra'],
  },
  {
    slug: 'rockingham',
    name: 'Rockingham',
    region: 'South Metro',
    postcode: '6168',
    description: "Mortgage broker for Rockingham, Baldivis, Port Kennedy and surrounds. Whether you're a first home buyer, upgrader or investor, I'll find you the right loan from 40+ lenders and guide you through every step.",
    nearby: ['Baldivis', 'Port Kennedy', 'Warnbro', 'Safety Bay', 'Secret Harbour', 'Singleton', 'Shoalwater'],
  },
  {
    slug: 'mandurah',
    name: 'Mandurah',
    region: 'Peel Region',
    postcode: '6210',
    description: "Mortgage broker servicing Mandurah and the Peel region. I help buyers, investors and refinancers across Mandurah, Halls Head, Dawesville and beyond compare home loans from over 40 lenders.",
    nearby: ['Halls Head', 'Dawesville', 'Falcon', 'Greenfields', 'Meadow Springs', 'Lakelands', 'Pinjarra'],
  },
  {
    slug: 'albany',
    name: 'Albany',
    region: 'Great Southern',
    postcode: '6330',
    description: "Mortgage broker servicing Albany and the Great Southern. I work with clients across regional WA — online appointments make it easy to compare 40+ lenders and find the right home loan without leaving town.",
    nearby: ['Mount Clarence', 'Middleton Beach', 'Spencer Park', 'Bayonet Head', 'McKail', 'Yakamia', 'Denmark'],
  },
  {
    slug: 'bunbury',
    name: 'Bunbury',
    region: 'South West',
    postcode: '6230',
    description: "Mortgage broker servicing Bunbury and the South West. From first homes in Australind to investment properties in Busselton, I compare loans from over 40 lenders and handle the whole process for you.",
    nearby: ['Australind', 'Eaton', 'Busselton', 'Dunsborough', 'Capel', 'Dalyellup', 'Collie'],
  },
  {
    slug: 'midland',
    name: 'Midland',
    region: 'Eastern Suburbs',
    postcode: '6056',
    description: "Mortgage broker servicing Midland, the Swan Valley and Perth's eastern suburbs. Whether you're buying in Ellenbrook, investing in Mundijong or refinancing in Kalamunda, I'll find you the right loan.",
    nearby: ['Ellenbrook', 'The Vines', 'Swan View', 'Kalamunda', 'High Wycombe', 'Mundaring', 'Guildford'],
  },
  {
    slug: 'scarborough',
    name: 'Scarborough',
    region: 'Coastal North',
    postcode: '6019',
    description: "Mortgage broker for Scarborough, Doubleview, Karrinyup and Perth's northern coastal suburbs. Based nearby in Woodlands — I'll help you compare 40+ lenders and find a loan that fits your goals.",
    nearby: ['Doubleview', 'Karrinyup', 'Innaloo', 'Stirling', 'Trigg', 'Watermans Bay', 'North Beach'],
  },
  {
    slug: 'canning-vale',
    name: 'Canning Vale',
    region: 'South East Metro',
    postcode: '6155',
    description: "Mortgage broker servicing Canning Vale, Willetton, and Perth's south-eastern suburbs. First home buyers, upgraders and investors — I compare loans from 40+ lenders and handle everything from pre-approval to settlement.",
    nearby: ['Willetton', 'Riverton', 'Thornlie', 'Gosnells', 'Armadale', 'Harrisdale', 'Piara Waters'],
  },
];
