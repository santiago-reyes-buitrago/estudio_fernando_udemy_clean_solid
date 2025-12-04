interface Bird {
    eat():void;
}

interface FlyingBird{
    fly():number;
}

interface RunningBird{
    run():void;
}

interface SwimmingBird{
    swim():void;
}

class Tucan implements Bird, FlyingBird {
    public fly(){return 100}
    public eat(){}
}

class hummingBird implements Bird, FlyingBird{
    public eat(){}
    public fly(){ return 1000}
}

class Ostrich implements Bird,RunningBird{
    public eat(){}
    public run(){}
}

class Penguin implements Bird, SwimmingBird{
    public eat(){}
    public swim(){}
}