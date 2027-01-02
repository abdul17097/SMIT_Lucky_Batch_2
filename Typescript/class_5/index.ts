type Callback = (username: string) => void;

const processUser = (name: string, callback: Callback) => {
  return callback(name);
};

// const displayName = (username: string) => {
//   console.log(username);
// };

processUser("Ali", (username: string) => {
  console.log(username);
});
