function Person(firstName, lastName, dob){          //prefer to start constructor name with capital (Title)
    this.firstName = firstName;                 
    this.lastName = lastName;
    this.dob = new Date(dob);
    this.getBirthYears =  function () {
        return this.dob.getFullYear();
    }
    this.getFullName = function () {
        return `${this.firstName} ${this.lastName}`;
    }
};

//Instantiate object
const p1=new Person("John", "Smith", "2004-5-19");
const p2=new Person("Jon", "Sith", "2005-5-19");

console.log(p1.getBirthYears(),p2.getFullName());


