// 1. CLASE PADRE: Persona
class Persona {
    constructor(nombre, documento) {
        this.nombre = nombre;
        this.documento = documento;
    }
    mostrarInformacion() {
        return this.nombre;
    }
}

// 2. CLASE HIJA: Doctor
class Doctor extends Persona {
    constructor(nombre, documento, especialidad) {
        super(nombre, documento);
        this.especialidad = especialidad;
    }
    mostrarInformacion() {
        return `Dr(a). ${this.nombre} - ${this.especialidad}`;
    }
}

// 3. CLASE HIJA: Paciente
class Paciente extends Persona {
    constructor(nombre, documento, eps) {
        super(nombre, documento);
        this.eps = eps;
    }
    mostrarInformacion() {
        return `Paciente ${this.nombre} - ${this.eps}`;
    }
}

// 4. CLASE HIJA: Enfermera 
class Enfermera extends Persona {
    constructor(nombre, documento, turno) {
        super(nombre, documento);
        this.turno = turno;
    }
    mostrarInformacion() {
        return `Enfermera: ${this.nombre} - ${this.turno}`;
    }
}

// 5. CLASE CITA (Independiente, no hereda de Persona)
class Cita {
    constructor(id, paciente, doctor, enfermera, fecha, hora) {
        this.id = id;
        this.paciente = paciente;
        this.doctor = doctor;
        this.enfermera = enfermera;
        this.fecha = fecha;
        this.hora = hora;
    }
    mostrarInformacion() {
        return `Cita: ${this.id} - ${this.paciente.mostrarInformacion()} - ${this.doctor.mostrarInformacion()} - ${this.enfermera.mostrarInformacion()} - Fecha: ${this.fecha} - Hora: ${this.hora}`;
    }
}
// ==========================================
// 6. DATOS INICIALES (Equipo médico)
// ==========================================
const doctores = [
    new Doctor("Carlos Mendoza", "D001", "Medicina General"),
    new Doctor("Laura Gómez", "D002", "Pediatría"),
    new Doctor("Andrés Rojas", "D003", "Cardiología")
];

const enfermeras = [
    new Enfermera("Sofía Vargas", "E001", "Mañana"),
    new Enfermera("Camila Torres", "E002", "Tarde")
];

const citas = [];

// ==========================================
// 7. REFERENCIAS AL HTML
// ==========================================
const listaEquipo = document.getElementById("equipo");
const selectDoctor = document.getElementById("doctor");
const selectEnfermera = document.getElementById("enfermera");
const formulario = document.getElementById("formulario");
const contenedorCitas = document.getElementById("citas");
const contadorCitas = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

// ==========================================
// 8. CARGAR EQUIPO EN EL HTML Y SELECTORES
// ==========================================
function cargarEquipo() {
    // Cargar doctores
    doctores.forEach((doc, index) => {
        // Agregar a la lista visual superior
        const li = document.createElement("li");
        li.textContent = doc.mostrarInformacion();
        listaEquipo.appendChild(li);

        // Agregar al <select id="doctor">
        const option = document.createElement("option");
        option.value = index;
        option.textContent = doc.mostrarInformacion();
        selectDoctor.appendChild(option);
    });

    // Cargar enfermeras
    enfermeras.forEach((enf, index) => {
        // Agregar a la lista visual superior
        const li = document.createElement("li");
        li.textContent = enf.mostrarInformacion();
        listaEquipo.appendChild(li);

        // Agregar al <select id="enfermera">
        const option = document.createElement("option");
        option.value = index;
        option.textContent = enf.mostrarInformacion();
        selectEnfermera.appendChild(option);
    });
}

// ==========================================
// 9. AGENDAR Y MOSTRAR CITAS
// ==========================================
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // Evita que la página se recargue

    // Obtener valores del formulario
    const nombrePaciente = document.getElementById("nombre").value;
    const docPaciente = document.getElementById("documento").value;
    const doctorSeleccionado = doctores[selectDoctor.value];
    const enfermeraSeleccionada = enfermeras[selectEnfermera.value];
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    // Crear objetos Paciente y Cita
    const nuevoPaciente = new Paciente(nombrePaciente, docPaciente, "General");
    const idCita = citas.length + 1;
    const nuevaCita = new Cita(
        idCita,
        nuevoPaciente,
        doctorSeleccionado,
        enfermeraSeleccionada,
        fecha,
        hora
    );

    // Guardar y actualizar pantalla
    citas.push(nuevaCita);
    mostrarCitas();
    formulario.reset();
    mensaje.textContent = "✅ Cita agendada correctamente.";
});

function mostrarCitas() {
    contenedorCitas.innerHTML = "";
    contadorCitas.textContent = citas.length;

    citas.forEach((cita, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.innerHTML = `
            <p>${cita.mostrarInformacion()}</p>
            <button type="button" onclick="cancelarCita(${index})" style="background:#dc2626; margin-top:8px; padding:5px 10px; font-size:0.85rem;">
                Cancelar cita
            </button>
        `;
        contenedorCitas.appendChild(tarjeta);
    });
}

function cancelarCita(index) {
    citas.splice(index, 1);
    mostrarCitas();
    mensaje.textContent = "🗑️ Cita cancelada.";
}

// Ejecutar al abrir la página
cargarEquipo();
