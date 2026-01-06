// props é um OBJETO
// props.children
import './campo-entrada.estilos.css'

export function CampoDeEntrada({ type = "text", ...props }) {
  return <input type={type} className='campo-entrada-form' {...props} />
}