class Employee{
        constructor(name){
            this.name = name;
        }
    maxCuti(){
        return 0;
    }
    calculateCuti(jumlahHari){
        if (jumlahHari < this.maxCuti()){
            return console.log(`${this.name} anda diterima, selama ${jumlahHari} hari.`);
        } else {
            return console.log(`Kuota anda tidak cukup untuk mengajukan cuti ini.`);
        }
    }
}

class CutiTahunan extends Employee{
    constructor(name) {
        super(name = "Cuti Tahunan");
    }
    maxCuti() {
        return 12;
    }
}

class cutiSakit extends Employee{
    constructor(name) {
        super(name = "Cuti Sakit");
    }
    maxCuti() {
        return 2;
    }
}

class CutiMelahirkan extends Employee{
    constructor(name) {
        super(name = "Cuti Melahirkan");
    }
    maxCuti() {
        return 90;
    }
}

const karyawan1 = new CutiTahunan();
karyawan1.calculateCuti(9);

const karyawan2 = new cutiSakit();
karyawan2.calculateCuti(3);

const karyawan3 = new CutiMelahirkan();
karyawan3.calculateCuti(51);