// src/services/api.ts

export interface Alumno {
  id: number
  nombre: string
  apellido: string
  edad: number
  curso: string
  genero: string
}

// 🔹 Datos simulados (mock)
let alumnos: Alumno[] = [
  { id: 1, nombre: 'Juan', apellido: 'Pérez', edad: 10, curso: '5°A', genero: 'Masculino' },
  { id: 2, nombre: 'Ana', apellido: 'López', edad: 9, curso: '4°B', genero: 'Femenino' },
]

// 🔹 Simulación de delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms))

// ==================== CRUD ALUMNOS ====================

export const getAlumnos = async () => {
  await delay(300)
  return { data: alumnos }
}

export const crearAlumno = async (nuevo: Omit<Alumno, 'id'>) => {
  await delay(300)
  const id = alumnos.length ? Math.max(...alumnos.map(a => a.id)) + 1 : 1
  const alumno = { id, ...nuevo }
  alumnos.push(alumno)
  return { data: alumno }
}

export const editarAlumno = async (id: number, actualizado: Alumno) => {
  await delay(300)
  alumnos = alumnos.map(a => (a.id === id ? actualizado : a))
  return { data: actualizado }
}

export const eliminarAlumno = async (id: number) => {
  await delay(300)
  alumnos = alumnos.filter(a => a.id !== id)
  return { data: true }
}

// ==================== GENERAR CUENTO ====================

export const generarCuento = async (idAlumno: number) => {
  await delay(1500)
  const cuento = `Había una vez un alumno con ID ${idAlumno}, que amaba aprender con inteligencia artificial. 
  Este cuento fue generado de manera simulada. 📖✨`
  return { data: { cuento } }
}

// ==================== SUBIR AUDIO ====================

export const subirAudio = async (formData: FormData) => {
  console.log("🎤 Simulando subida de audio:", formData.get('audio'))
  console.log("📘 Cuento:", formData.get('cuento'))
  console.log("🧍 Alumno ID:", formData.get('idAlumno'))
  await delay(1500)
  return { data: { success: true, message: "Audio recibido correctamente (simulación local)" } }
}

// ==================== REPORTES ====================

export interface ReporteLectura {
  id: number
  alumno: string
  fecha: string
  puntaje: number
  dificultades: string
  estado: 'Pendiente' | 'Procesando' | 'Procesado'
}

let reportes: ReporteLectura[] = [
  {
    id: 1,
    alumno: 'Juan Pérez',
    fecha: '2025-10-31 10:30',
    puntaje: 82,
    dificultades: 'Pausas largas en sílabas complejas. Le cuesta la "tr" y la "dr".',
    estado: 'Procesado',
  },
  {
    id: 2,
    alumno: 'Ana López',
    fecha: '2025-10-31 10:45',
    puntaje: 90,
    dificultades: 'Leve tartamudeo al inicio. Buen ritmo general.',
    estado: 'Procesado',
  },
  {
    id: 3,
    alumno: 'Juan Pérez',
    fecha: '2025-10-31 11:10',
    puntaje: 0,
    dificultades: 'En análisis...',
    estado: 'Procesando',
  },
]

export const getReportes = async () => {
  await delay(500)
  return { data: reportes }
}
