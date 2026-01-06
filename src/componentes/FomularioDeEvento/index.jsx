import { TituloFormulario } from "../TituloFormulario"
import { CampoDoFormulario } from "../CampoDoFormulario"
import { Label } from "../Label"
import { CampoDeEntrada } from "../CampoDeEntrada"
import "./formulario-de-evento.estilos.css"
import { ListaSupensa } from "../ListaSuspensa"
import { Botao } from "../Botao"



export function FomularioDeEvento({ temas, aoSubmeter }) {

  function aoFormSubmetido(formData) {
    console.log('opa, tá na hora de criar um novo evento', formData)

    const [ano, mes, dia] = formData.get('dataEvento').split('-')

    const evento = {
      capa: formData.get('capa'),
      tema: temas.find(item => item.id == formData.get('tema')),
      data: new Date(ano, mes - 1, dia),
      titulo: formData.get('nomeEvento')
    }

    aoSubmeter(evento)
  }


  return (
    <form className="form-evento" action={aoFormSubmetido}>
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className="campos">
        <CampoDoFormulario>
          <Label htmlFor="nomeEvento">
            Qual o nome do evento?
          </Label>
          <CampoDeEntrada
            type='text'
            id='nomeEvento'
            placeholder='Summer dev hits'
            name='nomeEvento'
          />
        </CampoDoFormulario>
        <CampoDoFormulario>
          <Label htmlFor="capa">
            Qual o endereço da imagem de capa ?
          </Label>
          <CampoDeEntrada
            type='text'
            id='capa'
            placeholder='http://...'
            name='capa'
          />
        </CampoDoFormulario>
        <CampoDoFormulario>
          <Label htmlFor="dataEvento">
            Data do evento:
          </Label>
          <CampoDeEntrada
            type='date'
            id='dataEvento'
            placeholder="dd/mm/yyyy"
            name='dataEvento'

          />
        </CampoDoFormulario>
        <CampoDoFormulario>
          <Label htmlFor="tema">
            Tema do evento:
          </Label>
          <ListaSupensa id="tema" name="tema" itens={temas} />
        </CampoDoFormulario>
      </div>
      <div className='acoes'>
        <Botao>
          Criar evento
        </Botao>
      </div>
    </form>
  )
}