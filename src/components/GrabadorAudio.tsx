import { useEffect, useRef, useState } from 'react'
import { Button, ButtonGroup } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { subirAudio } from '../services/api'

interface Props {
  idAlumno: number
  cuento: string
}

export default function GrabadorAudio({ idAlumno, cuento }: Props) {
  const [isRecording, setIsRecording] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop()
      }
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []

      recorder.ondataavailable = (e) => {
        if (e.data?.size > 0) chunksRef.current.push(e.data)
      }
      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        const formData = new FormData()
        formData.append('audio', blob, `lectura-${idAlumno}-${Date.now()}.webm`)
        formData.append('idAlumno', String(idAlumno))
        formData.append('cuento', cuento)
        try {
          setIsSending(true)
          await subirAudio(formData)
          toast.success('Audio enviado')
        } catch (e: any) {
          toast.error('No se pudo enviar el audio')
        } finally {
          setIsSending(false)
        }
      }

      recorder.start()
      mediaRecorderRef.current = recorder
      setIsRecording(true)
      toast.info('Grabación iniciada')
    } catch (e: any) {
      toast.error('No se pudo acceder al micrófono')
    }
  }

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop()
      setIsRecording(false)
      recorder.stream.getTracks().forEach((t) => t.stop())
      toast.info('Grabación detenida')
    }
  }

  return (
    <div>
      <ButtonGroup>
        <Button variant={isRecording ? 'outline-secondary' : 'primary'} onClick={startRecording} disabled={isRecording || isSending}>
          Iniciar grabación
        </Button>
        <Button variant="danger" onClick={stopRecording} disabled={!isRecording || isSending}>
          Detener grabación
        </Button>
      </ButtonGroup>
      {isSending && <span className="ms-2 text-muted">Enviando audio...</span>}
    </div>
  )
}


