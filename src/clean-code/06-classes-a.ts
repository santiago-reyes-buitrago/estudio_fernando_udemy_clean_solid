(()=>{
    type Gender = 'M'|'F';
    class Person{
        constructor(
            public name: string,
            public gender: Gender,
            public bithdate: Date,
        ) {}
    }

    // const person1 = new Person('Santiago','M',new Date('2002-12-08'));
    // console.log({person1})

    class User extends Person{
        public lastAccess:Date;
        constructor(
            public email:string,
            public rol:string,
            name: string,
            gender: Gender,
            bithdate: Date,
        ){
            super(name,gender,bithdate);
            this.lastAccess = new Date();
        }
        checkCredentials(){
            return true;
        }
    }


    class UserSettings extends User {
        constructor(
            public workingDirectory: string,
            public lastOpenFolder: string,
            email: string,
            rol: string,
            name: string,
            gender: Gender,
            bithdate: Date,
        ){
            super(email,rol,name,gender,bithdate)
        }
    }

    const userSetting = new UserSettings(
        '/usr/home',
        '/home',
        'santiagoreyesbuitrago02@gmail.com',
        'ADMIN',
        'Fernando',
        'M',
        new Date('2002-12-08')
    )

    console.log({userSetting});

})()