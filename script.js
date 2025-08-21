/* let signUpButton = document.getElementById("signUp");
let signInButton = document.getElementById("signIn");
let container = document.getElementById("container");

signUpButton.addEventListener("click", () => {
  container.classList.add("panel-to-right");
});
signInButton.addEventListener("click", () => {
  container.classList.remove("panel-to-right");
});
 */
const signUpButton = document.getElementById("signUp");
const signInButton = document.getElementById("signIn");
const container = document.getElementById("container");

signUpButton.addEventListener("click", () => {
  container.classList.add("right-panel-active");
});

signInButton.addEventListener("click", () => {
  container.classList.remove("right-panel-active");
});
