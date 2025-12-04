import Tour1 from './images/tour-1.jpeg';
import Tour2 from './images/tour-2.jpeg';
import Tour3 from './images/tour-3.jpeg';
import Tour4 from './images/tour-4.jpeg';
import Tour5 from './images/tour-5.jpeg';
export const pageLinks = [
  {
    id: 1,
    href: '#home',
    text: 'home',
  },
  {
    id: 2,
    href: '#about',
    text: 'about',
  },
  {
    id: 3,
    href: '#services',
    text: 'services',
  },
  {
    id: 4,
    href: '#tours',
    text: 'tours',
  },
];

export const socialLinks = [
  {
    id: 1,
    href: 'https://www.facebook.com',
    icon: 'fab fa-facebook',
  },
  {
    id: 2,
    href: 'https://www.twitter.com',
    icon: 'fab fa-twitter',
  },
  {
    id: 3,
    href: 'https://www.twitter.com',
    icon: 'fab fa-squarespace',
  },
];

export const services = [
  {
    id: 1,
    icon: 'fas fa-wallet fa-fw',
    title: 'saving money',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
  },
  {
    id: 2,
    icon: 'fas fa-tree fa-fw',
    title: 'endless hiking',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
  },
  {
    id: 3,
    icon: 'fas fa-socks fa-fw',
    title: 'amazing comfort',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
  },
];

export const tours = [
  {
    id: 1,
    image: Tour1,
    date: 'august 26th, 2020',
    title: 'Tibet Adventure',
    info: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    location: 'China',
    duration: '6 days',
    price: '$2100',
  },
  {
    id: 2,
    image: Tour2,
    date: 'october 1th, 2020',
    title: 'best of java',
    info: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    location: 'Indonesia',
    duration: '11 days',
    price: '$1400',
  },
  {
    id: 3,
    image: Tour3,
    date: 'september 15th, 2020',
    title: 'explore hong kong',
    info: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    location: 'Hong Kong',
    duration: '8 days',
    price: '$5000',
  },
  {
    id: 4,
    image: Tour4,
    date: 'december 5th, 2019',
    title: 'kenya highlights',
    info: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    location: 'Kenya',
    duration: '20 days',
    price: '$3300',
  },
  {
    id: 5,
    image: Tour5,
    date: 'january 1st, 2020',
    title: 'new year eve safari',
    info: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    location: 'Tanzania',
    duration: '10 days',
    price: '$4500',
  },
];
