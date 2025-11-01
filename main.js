
const users = [
  { id: 1, name: 'alex', role: 'admin' },
  { id: 2, name: 'bob', role: 'user' },
  { id: 3, name: 'sasha', role: 'user' },
  { id: 4, name: 'david', role: 'user' },
  { id: 5, name: 'frank', role: 'admin' },
  { id: 6, name: 'lary', role: 'user' }
];


let simpleUserCount = 0;

console.log("Starting user verification:");
for (let i = 0; i < users.length; i++) {
  const currentUser = users[i]; 


  if (currentUser.role !== 'admin') {
    simpleUserCount++; 
    console.log(`  User ${currentUser.name} (роль: ${currentUser.role}) - user. Account: ${simpleUserCount}`);
  } else {
    console.log(`  User ${currentUser.name} (роль: ${currentUser.role}) -  admin.`);
  }
}


console.log("Total number of ordinary users:", simpleUserCount);
