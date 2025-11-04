import React, { useState, useEffect } from 'react'
import type { Alumno } from '../services/api.ts'


interface Props {
  alumnoEditado?: Alumno | null
  onGuardar: (alumno: Omit<Alumno, 'id'>, id?: number) => void
  onCancelar: () => void
}

export default function AlumnoForm({ alumnoEditado, onGuardar, onCancelar }: Props) {
  const [form, setForm] = useState<Omit<Alumno, 'id'>>({
    nombre: '',
    apellido: '',
    edad: 0,
    curso: '',
    genero: '',
  })

  useEffect(() => {
    if (alumnoEditado) {
      const { id, ...resto } = alumnoEditado
      setForm(resto)
    }
  }, [alumnoEditado])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: name === 'edad' ? Number(value) : value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (alumnoEditado) onGuardar(form, alumnoEditado.id)
    else onGuardar(form)
    setForm({ nombre: '', apellido: '', edad: 0, curso: '', genero: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow-sm mt-3">
      <h5>{alumnoEditado ? 'Editar Alumno' : 'Nuevo Alumno'}</h5>
      <div className="row mt-2">
        <div className="col-md-6">
          <label className="form-label">Nombre</label>
          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} className="form-control" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Apellido</label>
          <input type="text" name="apellido" value={form.apellido} onChange={handleChange} className="form-control" required />
        </div>
      </div>
      <div className="row mt-2">
        <div className="col-md-4">
          <label className="form-label">Edad</label>
          <input type="number" name="edad" value={form.edad} onChange={handleChange} className="form-control" required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Curso</label>
          <input type="text" name="curso" value={form.curso} onChange={handleChange} className="form-control" required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Género</label>
          <input type="text" name="genero" value={form.genero} onChange={handleChange} className="form-control" required />
        </div>
      </div>
      <div className="mt-3 d-flex justify-content-end gap-2">
        <button type="submit" className="btn btn-primary">Guardar</button>
        <button type="button" onClick={onCancelar} className="btn btn-secondary">Cancelar</button>
      </div>
    </form>
  )
}
