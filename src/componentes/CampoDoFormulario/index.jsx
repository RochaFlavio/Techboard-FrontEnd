// props é um OBJETO
// props.children
import './campo-do-formulario.estilos.css'
export function CampoDoFormulario ( {children}) {
  return (
    <fieldset className='campo-form'>
      {children}
    </fieldset>
  )
}