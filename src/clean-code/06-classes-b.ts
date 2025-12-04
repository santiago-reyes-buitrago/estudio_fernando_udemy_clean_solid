(()=>{
    type Gender = 'M'|'F';

    interface PersonProps{
        name: string;
        gender: Gender;
        bithdate: Date;
    }

    class Person{
        public name: string;
        public gender: Gender;
        public bithdate: Date;
        constructor({name, gender, bithdate}:PersonProps){
            this.name = name;
            this.gender = gender;
            this.bithdate = bithdate;
        }
    }

    // const person1 = new Person('Santiago','M',new Date('2002-12-08'));
    // console.log({person1})

    interface UserProps{
        email:string;
        rol:string;
        name: string;
        gender: Gender;
        bithdate: Date;
    }

    class User extends Person{
        public email:string;
        public rol:string;
        public lastAccess:Date;
        constructor({email, rol, name, gender, bithdate}:UserProps){
            super({name, gender, bithdate});
            this.lastAccess = new Date();
            this.email = email;
            this.rol = rol;
        }
        checkCredentials(){
            return true;
        }
    }

    interface USerSettingsProps{
        workingDirectory: string,
        lastOpenFolder: string,
        email: string,
        rol: string,
        name: string,
        gender: Gender,
        bithdate: Date,
    }

    class UserSettings extends User {
        public workingDirectory: string;
        public lastOpenFolder: string;
        constructor({workingDirectory, lastOpenFolder, email, rol, name, gender, bithdate}:USerSettingsProps){
            super({email, rol, name, gender, bithdate});
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder = lastOpenFolder;

        }
    }

    const userSetting = new UserSettings({
        workingDirectory:'/usr/home',
        lastOpenFolder: '/home',
        email: 'santiagoreyesbuitrago02@gmail.com',
        rol:'ADMIN',
        name:'Fernando',
        gender:'M',
        bithdate:new Date('2002-12-08')
    })

    console.log({userSetting});

})()