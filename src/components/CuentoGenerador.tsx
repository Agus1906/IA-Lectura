// src/components/CuentoGenerador.tsx
import { useEffect, useState } from 'react'
import { Button, Card, Form, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import type { Alumno } from '../services/api.ts' // ✅ Importación de tipo corregida
import { generarCuento, getAlumnos } from '../services/api'
import GrabadorAudio from './GrabadorAudio'

export default function CuentoGenerador() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([])
  const [idAlumno, setIdAlumno] = useState<number | ''>('')
  const [cuento, setCuento] = useState<string>('')
  const [loading, setLoading] = useState(false)

  // 🔹 Cargar lista de alumnos al iniciar
  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await getAlumnos() // ✅ El mock devuelve { data: alumnos }
        setAlumnos(data)
      } catch {
        toast.error('No se pudieron cargar los alumnos')
      }
    })()
  }, [])

  // 🔹 Generar cuento con IA simulada
  const handleGenerar = async () => {
    if (!idAlumno) {
      toast.info('Seleccioná un alumno')
      return
    }

    setLoading(true)
    setCuento('')

    try {
      const { data } = await generarCuento(Number(idAlumno)) // ✅ El mock devuelve { data: { cuento } }
      const texto = data?.cuento || ''
      if (!texto) throw new Error('No se recibió un cuento válido')
      setCuento(texto)
      toast.success('Cuento generado con éxito 📖')
    } catch (error) {
      toast.error('Error generando el cuento 😔')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-grid gap-3">
      {/* 🔸 Selección de alumno */}
      <Card>
        <Card.Body className="d-grid gap-3">
          <div>
            <Form.Label>Alumno</Form.Label>
            <Form.Select
              value={idAlumno}
              onChange={(e) => setIdAlumno(e.target.value ? Number(e.target.value) : '')}
            >
              <option value="">Seleccioná un alumno</option>
              {alumnos.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.apellido}, {a.nombre}
                </option>
              ))}
            </Form.Select>
          </div>

          <div>
            <Button onClick={handleGenerar} disabled={loading || !idAlumno}>
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" /> Generando...
                </>
              ) : (
                'Generar cuento'
              )}
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* 🔸 Mostrar cuento generado */}
      {cuento && (
        <Card>
          <Card.Header>Cuento generado</Card.Header>
          <Card.Body>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{cuento}</pre>

            {idAlumno && (
              <div className="mt-3">
                <GrabadorAudio idAlumno={Number(idAlumno)} cuento={cuento} />
              </div>
            )}
          </Card.Body>
        </Card>
      )}
    </div>
  )
}

