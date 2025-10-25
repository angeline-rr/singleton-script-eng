import User from "./UserSingleton.js";

const user1 = new User("Moranguinho");
console.log(`usuario atual: ${user1.getName()}`);

const user2 = new User("Laranjinha");
console.log(`""""novo"""" usuario ainda é: ${user2.getName()}, esse nome diferente nao rolou
porque a instancia ja existe`);

console.log(`sera que sao iguais mesmo?? pois: ${user1 === user2}`);

user1.setName("Gotinha de Limão");
console.log(`usuario permanece: ${user1.getName()}`);

user1.setName("Amora Linda");
console.log(`usuario permanece: ${user1.getName()}, apenas desista`);
