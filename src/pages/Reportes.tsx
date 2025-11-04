import { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import { toast } from 'react-toastify'
import ReportesList from '../components/ReportesList'
import { getReportes } from '../services/api'

export default function Reportes() {
  const [reportes, setReportes] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      try {
        const { data } = await getReportes()
        setReportes(Array.isArray(data) ? data : data?.results ?? [])
      } catch (e: any) {
        toast.error('No se pudieron cargar los reportes')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div>
      <h2 className="mb-3">Reportes</h2>
      <Card>
        <Card.Body>
          {loading ? <span className="text-muted">Cargando...</span> : <ReportesList reportes={reportes} />}
        </Card.Body>
      </Card>
    </div>
  )
}


