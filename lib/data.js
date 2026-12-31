import { MENU } from './menu';

// Phone numbers: country code first, digits only, like 919812345678.
// Leave empty to keep the button switched off.
export const SETTINGS = { phone: '919812345678', whatsapp: '919812345678', bookingForm: false };

const INFO = [
  ['Chicken wings, malai tikka, Vetki fish fry', ''],
  ['Nine inch, from corn and veggies to tandoori chicken', ''],
  ['Jumbo grilled sandwiches and three burgers', ''],
  ['Mini samosa at ₹50, or go for overloaded fries', ''],
  ['Loaded veg, paneer, chicken and ginger chicken', ''],
  ['Paneer, chicken and Afghani malai, six a plate', 'momos'],
  ['Cold coffee with a scoop of ice cream on top', 'coffee'],
  ['Six mojitos, from Virgin to Kiwi Masala', 'mojito'],
];
const pic = n => (n ? `/assets/img/${n}.jpg` : '');

function build() {
  const categories = [], items = [];
  MENU.trim().split('#').filter(Boolean).forEach((block, i) => {
    const [name, ...rows] = block.trim().split('\n');
    const [desc = '', image = ''] = INFO[i] || [];
    categories.push({ id: `c${i}`, name, desc, image: pic(image) });
    rows.forEach((row, j) => {
      const [itemName, price, veg, note = '', img = ''] = row.split('|');
      items.push({ id: `c${i}-${j}`, categoryId: `c${i}`, name: itemName, price: Number(price), veg: veg === 'v', note, image: pic(img), available: true });
    });
  });
  return { categories, items };
}

export function getSite() {
  const { categories, items } = build();
  return {
    settings: SETTINGS,
    categories: categories.map(c => ({ ...c, items: items.filter(i => i.categoryId === c.id) })),
  };
}
