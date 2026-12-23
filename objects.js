// Завдання 1

/*
let hours = +prompt("Enter hours : ")
let minutes = +prompt("Enter minutes : ")
let seconds = +prompt("Enter seconds : ")

let time = {
    h : hours,
    m : minutes,
    s : seconds,
    
    normalize()
    {
        if (this.s >= 60){
            this.m += Math.floor(s / 60)
            this.s %= 60
        }
        if (this.m >= 60){
            this.h += Math.floor(m / 60)
            this.m %= 60
        }
        if (this.h >= 24)
            this.h %= 24
    },
    print()
    {
        this.normalize();
        console.log(`${String(this.h).padStart(2, "0")}:${String(this.m).padStart(2, "0")}:${String(this.s).padStart(2, "0")}`)
    },
    print_Plus_1s(){
        this.s+=1
        this.normalize()
        this.print()
    },
    print_Minus_1s(){
        this.s-=1
        this.normalize()
        this.print()
    },
    printCurrentTime()
    {
        const timeNow = new Date();
        document.write(timeNow)
    }
}

time.print()
time.print_Plus_1s()
time.print_Minus_1s()
time.printCurrentTime()
*/




// Завдання 2

/*
let Auto = {
    brand : "Nissan",
    model : "GT-R",
    year : 2023,
    engine_volume : 3.8,
    horse_power : 600,
    acceleration_0_100 : 2.8,
    max_speed : 315,
    average_speed : 140,
    fuel_consumption : 17,
    country : "Japan",

    print_Info()
    {
        console.log(`Brand: \t\t\t\t${this.brand} 
Model: \t\t\t\t${this.model}
Year: \t\t\t\t${this.year}
Engine volume: \t\t${this.engine_volume}L V6
Horse power: \t\t${this.horse_power}
Acceleration 0-100: ${this.acceleration_0_100}s
Max speed: \t\t\t${this.max_speed}km/h
Fuel consumption: \t${this.fuel_consumption} liters
Country: \t\t\t${this.country}`)
    },
    time_calculation(){
        let distance = +prompt("Enter distance : ")

        let time = distance / this.average_speed
        let count_breaks = Math.floor(time / 4)
        let res_time = time
        if (count_breaks >= 1)
            res_time = time + count_breaks
        console.log(`Time of trip = ${+res_time.toFixed(2)} hours: count of breaks(1 hour) = ${count_breaks} hours, drive time = ${+time.toFixed(2)} hours`)
    }
    
}

Auto.print_Info()
Auto.time_calculation()
*/