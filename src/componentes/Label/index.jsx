// props é um OBJETO
// props.children

import './label.estilos.css'
export function Label({ children, htmlFor }) {
    return (
        <label htmlFor={htmlFor} className='label'>
            {children}
        </label>
    )
}