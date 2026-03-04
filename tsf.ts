interface Vehicle {
  make:string;
  model: string;
  year: number;
  start():void;
  }


class Car implements Vehicle{
  
  make: string;
  model: string;
  year: number;

  constructor(make:string, model: string, year: number){
    this.make = make;
    this.model = model;
    this.year = year;
  }
  start(): void {
      console.log("Car Engine started");
  }

}

const Car1 = new Car("Toyota", "Corolla", 2022);
Car1.start();

