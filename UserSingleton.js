
class User {
  constructor(name) {
    if (User.instance) {
      console.log("usuario ja foi definido");
      return User.instance;
    }

    this.name = name;
    User.instance = this; 
    console.log(`usuario '${this.name}' criado com sucessooo!`);
  }

  getName() {
    return this.name;
  }

  setName(newName) {
    console.log("nao é possivel alterar o nome! o usuario é singleton");
  }
}

export default User;