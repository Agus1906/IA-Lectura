import React from 'react'
import type { Alumno } from '../services/api.ts'


interface Props {
  alumnos: Alumno[]
  onEditar: (alumno: Alumno) => void
  onEliminar: (id: number) => void
}

export default function AlumnoList({ alumnos, onEditar, onEliminar }: Props) {
  return (
    <table className="table table-striped mt-3">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Edad</th>
          <th>Curso</th>
          <th>Género</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {alumnos.map(a => (
          <tr key={a.id}>
            <td>{a.nombre}</td>
            <td>{a.apellido}</td>
            <td>{a.edad}</td>
            <td>{a.curso}</td>
            <td>{a.genero}</td>
            <td>
              <button className="btn btn-sm btn-warning me-2" onClick={() => onEditar(a)}>Editar</button>
              <button className="btn btn-sm btn-danger" onClick={() => onEliminar(a.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
