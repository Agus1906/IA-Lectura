import { Table } from 'react-bootstrap'

export interface Reporte {
  id: number
  alumno: string
  fecha: string
  puntaje: number
  dificultades: string
}

interface Props {
  reportes: any[]
}

export default function ReportesList({ reportes }: Props) {
  const normalized: Reporte[] = (reportes ?? []).map((r: any, idx: number) => ({
    id: r.id ?? idx,
    alumno: r.alumno ?? r.alumnoNombre ?? r.student ?? 'Desconocido',
    fecha: r.fecha ?? r.createdAt ?? r.date ?? '',
    puntaje: Number(r.puntaje ?? r.score ?? 0),
    dificultades: r.dificultades ?? r.issues ?? r.detalles ?? '',
  }))

  return (
    <Table responsive hover>
      <thead>
        <tr>
          <th>Alumno</th>
          <th>Fecha</th>
          <th>Puntaje</th>
          <th>Dificultades</th>
        </tr>
      </thead>
      <tbody>
        {normalized.map((r) => (
          <tr key={r.id}>
            <td>{r.alumno}</td>
            <td>{new Date(r.fecha).toLocaleString()}</td>
            <td>{r.puntaje}</td>
            <td>{r.dificultades}</td>
          </tr>
        ))}
        {normalized.length === 0 && (
          <tr>
            <td colSpan={4} className="text-center text-muted">Sin reportes</td>
          </tr>
        )}
      </tbody>
    </Table>
  )
}


