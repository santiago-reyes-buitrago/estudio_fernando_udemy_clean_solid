import {Tesla, Audi, Toyota, Honda, Volvo, Vehicle, Ford} from './03-liskov-b';


(() => {

    const printCarSeats = ( cars: Vehicle[] ) => {

        cars.forEach(car => {
           console.log(car.constructor.name,car.getNumberofSeats());
        });

        // for (const car of cars) {
        //
        //     if( car instanceof Volvo ) {
        //         console.log( 'Volvo', car.getNumberofSeats() )
        //         continue;
        //     }
        // }
    }

    const cars = [
        new Tesla(7),
        new Audi(2),
        new Toyota(5),
        new Honda(5),
        new Volvo(6),
        new Ford(8)
    ];


    printCarSeats( cars );

})();