console.log ("Program start");

setTimeout(() => {
  console.log("1");
}, 1000);
setTimeout(() => {
  console.log("2");
}, 1001);

function fetchUser() {
  console.log("Fetching user...");

  setTimeout(() => {
    console.log("User fetched successfully");
  }, 999);
}

fetchUser();

