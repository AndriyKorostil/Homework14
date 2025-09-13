// ======================
// Масив користувачів
// ======================
const users = [
  {
    id: '1',
    name: 'Moore Hensley',
    email: 'moorehensley@indexia.com',
    eyeColor: 'blue',
    friends: ['Sharron Pace'],
    isActive: false,
    balance: 2811,
    gender: 'male'
  },
  {
    id: '2',
    name: 'Sharlene Bush',
    email: 'sharlenebush@tubesys.com',
    eyeColor: 'blue',
    friends: ['Briana Decker', 'Sharron Pace'],
    isActive: true,
    balance: 3821,
    gender: 'female'
  },
  {
    id: '3',
    name: 'Ross Vazquez',
    email: 'rossvazquez@xinware.com',
    eyeColor: 'green',
    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],
    isActive: false,
    balance: 3793,
    gender: 'male'
  },
  {
    id: '4',
    name: 'Elma Head',
    email: 'elmahead@omatom.com',
    eyeColor: 'green',
    friends: ['Goldie Gentry', 'Aisha Tran'],
    isActive: true,
    balance: 2278,
    gender: 'female'
  },
  {
    id: '5',
    name: 'Carey Barr',
    email: 'careybarr@nurali.com',
    eyeColor: 'blue',
    friends: ['Jordan Sampson', 'Eddie Strong'],
    isActive: true,
    balance: 3951,
    gender: 'male'
  },
  {
    id: '6',
    name: 'Blackburn Dotson',
    email: 'blackburndotson@furnigeer.com',
    eyeColor: 'brown',
    friends: ['Jacklyn Lucas', 'Linda Chapman'],
    isActive: false,
    balance: 1498,
    gender: 'male'
  },
  {
    id: '7',
    name: 'Sheree Anthony',
    email: 'shereeanthony@kog.com',
    eyeColor: 'brown',
    friends: ['Goldie Gentry', 'Briana Decker'],
    isActive: true,
    balance: 2764,
    gender: 'female'
  }
];

// 
// Завдання 1
// Отримати масив імен всіх користувачів
// 
const getUserNames = users => users.map(({ name }) => name);

console.log('Завдання 1:', getUserNames(users));
// [ 'Moore Hensley', 'Sharlene Bush', 'Ross Vazquez', 'Elma Head', 'Carey Barr', 'Blackburn Dotson', 'Sheree Anthony' ]


// 
// Завдання 2
// Отримати масив об'єктів користувачів за кольором очей
// 
const getUsersWithEyeColor = (users, color) =>
  users.filter(({ eyeColor }) => eyeColor === color);

console.log('Завдання 2:', getUsersWithEyeColor(users, 'blue'));
// [ Moore Hensley, Sharlene Bush, Carey Barr ]


// 
// Завдання 3
// Отримати масив імен користувачів за статтю
// 
const getUsersWithGender = (users, gender) =>
  users.filter(({ gender: g }) => g === gender).map(({ name }) => name);

console.log('Завдання 3:', getUsersWithGender(users, 'male'));
// [ 'Moore Hensley', 'Ross Vazquez', 'Carey Barr', 'Blackburn Dotson' ]


//
// Завдання 4
// Отримати масив тільки неактивних користувачів
//
const getInactiveUsers = users =>
  users.filter(({ isActive }) => !isActive);

console.log('Завдання 4:', getInactiveUsers(users));
// [ Moore Hensley, Ross Vazquez, Blackburn Dotson ]


// 
// Завдання 5
// Отримати користувача (не масив) по email
// 
const getUserWithEmail = (users, email) =>
  users.find(({ email: e }) => e === email);

console.log('Завдання 5 (Sheree):', getUserWithEmail(users, 'shereeanthony@kog.com'));
console.log('Завдання 5 (Elma):', getUserWithEmail(users, 'elmahead@omatom.com'));
