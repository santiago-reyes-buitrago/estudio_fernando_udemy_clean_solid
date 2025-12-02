(() => {

    // Ejemplo
    // Archivos a evaluar - files to evaluate
    const filesToEvaluate = [
        { id: 1, evaluate: false },
        { id: 2, evaluate: false },
        { id: 3, evaluate: true },
        { id: 4, evaluate: false },
        { id: 5, evaluate: false },
        { id: 7, evaluate: true },
    ];

    // Archivos marcados para borrar - files to delete
    const filesToDelete = filesToEvaluate.map( file => file.evaluate );


    class AbstractUser { }
    class UserMixin { }
    class UserImplementation { }
    interface IUser { }

    // Mejor
    class User { }
    interface User { }


    // Todo: Tarea

    // día de hoy - today
    const today:Date = new Date();

    // días transcurridos - elapsed time in days
    const daysElapsedTime: number = 23;

    // número de archivos en un directorio - number of files in directory
    const numberFilesDirectory: number = 33;

    // primer nombre - first name
    const firstName:string = 'Fernando';

    // primer apellido - last name
    const lastName:string = 'Herrera';

    // días desde la última modificación - days since modification
    const daysSinceModification:number = 12;

    // cantidad máxima de clases por estudiante - max classes per student
    const maxClassesStudent:number = 6;


})();