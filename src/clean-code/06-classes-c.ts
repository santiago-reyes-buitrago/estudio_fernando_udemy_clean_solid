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
    }

    class User{
        public email:string;
        public rol:string;
        public lastAccess:Date;
        constructor({email, rol}:UserProps){
            this.lastAccess = new Date();
            this.email = email;
            this.rol = rol;
        }
        checkCredentials(){
            return true;
        }
    }

    interface SettingsProps{
        workingDirectory: string;
        lastOpenFolder: string;
    }

    class Settings {
        public workingDirectory: string;
        public lastOpenFolder: string;
        constructor({workingDirectory, lastOpenFolder}:SettingsProps){
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder = lastOpenFolder;
        }
    }

    interface UserSettingsProps{
        workingDirectory: string,
        lastOpenFolder: string,
        email: string,
        rol: string,
        name: string,
        gender: Gender,
        bithdate: Date,
    }

    class UserSettings{
        public person: Person;
        public user: User;
        public settings: Settings;

        constructor({name,gender,bithdate,email,rol,workingDirectory,lastOpenFolder}:UserSettingsProps) {
            this.person = new Person({name, gender, bithdate});
            this.user = new User({email,rol});
            this.settings = new Settings({workingDirectory,lastOpenFolder});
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