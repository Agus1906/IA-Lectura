// src/pages/Alumnos.tsx
import React, { useEffect, useState } from 'react'
import type { Alumno } from '../services/api.ts' // ✅ Importación de tipo correcta
import { getAlumnos, crearAlumno, editarAlumno, eliminarAlumno } from '../services/api'
import AlumnoForm from '../components/AlumnoForm'
import AlumnoList from '../components/AlumnoList'

export default function Alumnos() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([])
  const [editando, setEditando] = useState<Alumno | null>(null)

  // 🔹 Cargar lista de alumnos
  const cargarAlumnos = async () => {
    const { data } = await getAlumnos() // ✅ Ahora toma solo data del mock
    setAlumnos(data)
  }

  useEffect(() => {
    cargarAlumnos()
  }, [])

  // 🔹 Guardar nuevo alumno o editar existente
  const handleGuardar = async (alumno: Omit<Alumno, 'id'>, id?: number) => {
    if (id) {
      await editarAlumno(id, { id, ...alumno })
    } else {
      await crearAlumno(alumno)
    }
    await cargarAlumnos()
    setEditando(null)
  }

  // 🔹 Eliminar alumno
  const handleEliminar = async (id: number) => {
    await eliminarAlumno(id)
    await cargarAlumnos()
  }

  return (
    <div className="container mt-4">
      <h3>Gestión de Alumnos</h3>
      <AlumnoForm
        alumnoEditado={editando}
        onGuardar={handleGuardar}
        onCancelar={() => setEditando(null)}
      />
      <AlumnoList
        alumnos={alumnos}
        onEditar={setEditando}
        onEliminar={handleEliminar}
      />
    </div>
  )
}
