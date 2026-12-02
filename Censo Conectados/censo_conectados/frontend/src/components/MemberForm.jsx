
import { useState, useEffect, useRef } from 'react'


function obterDadosIniciais(membro) {
  if (membro) {
    return {
      nome: membro.nome,
      cpf: membro.cpf,
      data_nascimento: membro.data_nascimento,
      sexo: membro.sexo,
      estado_civil: membro.estado_civil,
      rua: membro.rua,
      numero: membro.numero,
      bairro: membro.bairro,
      tempo_igreja: String(membro.tempo_igreja),
      participa_celula: String(membro.participa_celula),
      moradores_residencia: String(membro.moradores_residencia),
      tem_filhos: String(membro.tem_filhos),
      quantidade_filhos: String(membro.quantidade_filhos)
    }
  }

  return {
    nome: '',
    cpf: '',
    data_nascimento: '',
    sexo: '',
    estado_civil: '',
    rua: '',
    numero: '',
    bairro: '',
    tempo_igreja: '',
    participa_celula: '',
    moradores_residencia: '',
    tem_filhos: '0',
    quantidade_filhos: '0'
  }
}

function MemberForm({modo, membro, onEditar, onFechar, onMembroCadastrado}) {
 
    //const [temFilhos, setTemFilhos] = useState('0') -- useState para controlar o valor do select "tem_filhos"
   const [formulario, setFormulario] = useState(
        () => obterDadosIniciais(membro)
    )

    // useEffect para atualizar o estado do formulário quando o membro selecionado mudar
    useEffect(() => {
        setFormulario(obterDadosIniciais(membro))
    }, [membro])

    //Variáveis de estado para armazenar mensagens de erro e sucesso
    const [erro, setErro] = useState('')

    const [sucesso, setSucesso] = useState('')

    const erroRef = useRef(null)

    const sucessoRef = useRef(null)

    const [confirmarExclusao, setConfirmarExclusao] = useState(false)

    //UseEffect para rolar a tela até a mensagem de erro quando ela for exibida
    useEffect(() => {
        if (erro && erroRef.current) {
            erroRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            })
        }

        if (sucesso && sucessoRef.current) {
            sucessoRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            })
        }
    }, [erro, sucesso])

    const somenteLeitura = modo === 'visualizacao'

    function atualizarCampo(evento) {
        const { name: propriedade, value: valor } = evento.target

        setFormulario({
            ...formulario,
            [propriedade]: valor,
            ...(propriedade === 'tem_filhos'
            ? {
                quantidade_filhos: valor === '0' ? '0' : '1'
                }
            : {})
        })
    }

    function prepararDados() {
        return {
            ...formulario,
            tempo_igreja: Number(formulario.tempo_igreja),
            participa_celula: Number(formulario.participa_celula),
            moradores_residencia: Number(formulario.moradores_residencia),
            tem_filhos: Number(formulario.tem_filhos),
            quantidade_filhos: Number(formulario.quantidade_filhos)
        }
    }

    async function enviarFormulario(evento) {
        evento.preventDefault()
        setErro('')
        console.log('Evento submit acionado') 

        const dados = prepararDados()

        console.log('Dados enviados:', dados)

        try {
            const editando = modo === 'edicao'

            const url = editando ? `http://localhost:3000/membros/${membro.id}` : 'http://localhost:3000/membros'

            const resposta = await fetch(url, {
                method: editando ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            })

            const resultado = await resposta.json()

            if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao cadastrar membro.')
            }

            console.log('Resultado da operação:', resultado)

            await onMembroCadastrado()

            setErro('')
            setSucesso( editando  ? 'Membro atualizado com sucesso!' : 'Membro cadastrado com sucesso!' )

        } catch (error) {
            setErro(error.message)
        }
    }

    async function excluirMembro() {
        
        try {
            const resposta = await fetch(
                `http://localhost:3000/membros/${membro.id}`,
                {
                    method: 'DELETE'
                }
            )

            if (!resposta.ok) {
                const resultado = await resposta.json()
                throw new Error(resultado.mensagem || 'Erro ao excluir membro.')
            }
            await onMembroCadastrado()

            setErro('')
            setSucesso('Membro excluído com sucesso!')

        } catch (error) {
            setErro(error.message)
        }
    }

    return (

    <form className="member-form" onSubmit={enviarFormulario}>

      <h2>Novo cadastro</h2>

      <p>Preencha os dados do membro.</p>

        {erro && (
        <p ref={erroRef} className="form-error">
            {erro}
        </p>
        )}

        {sucesso && (
            <p ref={sucessoRef} className="form-success">
                {sucesso}
            </p>
        )}

      <fieldset>
        <legend>Dados pessoais</legend>
        <div className="form-grid">
            <div className="form-group form-group-wide">
                <div className="form-group">
                    <label htmlFor="nome">Nome completo</label>
                    <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formulario.nome}
                    onChange={atualizarCampo}
                    disabled={somenteLeitura}
                    required
                    />
            </div>
                </div>
                <div className="form-group">
                    <label htmlFor="cpf">CPF</label>
                    <input
                    type="text"
                    id="cpf"
                    name="cpf"
                    value={formulario.cpf}
                    disabled={somenteLeitura}
                    onChange={atualizarCampo}
                    maxLength="11"
                    required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="data_nascimento">Data de nascimento</label>
                    <input
                    type="date"
                    id="data_nascimento"
                    name="data_nascimento"
                    disabled={somenteLeitura}
                    value={formulario.data_nascimento}
                    onChange={atualizarCampo}
                    required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="sexo">Sexo</label>
                    <select
                    id="sexo"
                    name="sexo"
                    value={formulario.sexo}
                    disabled={somenteLeitura}
                    onChange={atualizarCampo}
                    required
                    >
                    <option value="">Selecione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="estado_civil">Estado civil</label>
                    <select
                    id="estado_civil"
                    name="estado_civil"
                    disabled={somenteLeitura}
                    value={formulario.estado_civil}
                    onChange={atualizarCampo}
                    required
                    >
                    <option value="">Selecione</option>
                    <option value="solteiro">Solteiro(a)</option>
                    <option value="casado">Casado(a)</option>
                    <option value="divorciado">Divorciado(a)</option>
                    <option value="viuvo">Viúvo(a)</option>
                    <option value="separado">Separado(a)</option>
                    <option value="uniao_estavel">União estável</option>
                    </select>
                </div>
        </div>
        </fieldset>

        <fieldset>
            <legend>Endereço</legend>
            <div className="form-grid">
                <div className="form-group form-group-wide">
                    <label htmlFor="rua">Rua</label>
                    <input
                        type="text"
                        id="rua"
                        name="rua"
                        value={formulario.rua}
                        disabled={somenteLeitura}
                        onChange={atualizarCampo}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="numero">Número</label>
                    <input
                        type="text"
                        id="numero"
                        name="numero"
                        disabled={somenteLeitura}
                        value={formulario.numero}
                        onChange={atualizarCampo}
                        required
                    />
                </div>
                <div className="form-group form-group-wide">
                    <label htmlFor="bairro">Bairro</label>
                    <input
                        type="text"
                        id="bairro"
                        name="bairro"
                        disabled={somenteLeitura}
                        value={formulario.bairro}
                        onChange={atualizarCampo}
                        required
                    />
                </div>
            </div>
        </fieldset>

        <fieldset>
            <legend>Informações sobre a igreja e família</legend>
            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="tempo_igreja">
                        Tempo de igreja (em anos)
                    </label>
                    <input
                        type="number"
                        id="tempo_igreja"
                        name="tempo_igreja"
                        disabled={somenteLeitura}
                        value={formulario.tempo_igreja}
                        onChange={atualizarCampo}
                        min="0"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="participa_celula"> Participa de célula?</label>
                    <select
                        id="participa_celula"
                        name="participa_celula"
                        disabled={somenteLeitura}
                        value={formulario.participa_celula}
                        onChange={atualizarCampo}
                        required
                    >
                        <option value="">Selecione</option>
                        <option value="1">Sim</option>
                        <option value="0">Não</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="moradores_residencia">
                        Quantas pessoas moram na residência?
                    </label>
                    <input
                        type="number"
                        id="moradores_residencia"
                        name="moradores_residencia"
                        disabled={somenteLeitura}
                        value={formulario.moradores_residencia}
                        onChange={atualizarCampo}
                        min="1"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="tem_filhos">
                    Tem filhos?
                    </label>

                    <select
                    id="tem_filhos"
                    name="tem_filhos"
                    disabled={somenteLeitura}
                    value={formulario.tem_filhos}
                    onChange={atualizarCampo}
                    required
                    >
                    <option value="">Selecione</option>
                    <option value="1">Sim</option>
                    <option value="0">Não</option>
                    </select>

                    {formulario.tem_filhos === '1' && (
                    <>
                        <label htmlFor="quantidade_filhos">
                        Quantidade de filhos
                        </label>

                        <input
                        type="number"
                        id="quantidade_filhos"
                        min='1'
                        name="quantidade_filhos"
                        disabled={somenteLeitura}
                        value={formulario.quantidade_filhos}
                        onChange={atualizarCampo}
                        required
                        />
                    </>
                    )}
                </div>
            </div>
        </fieldset>
        {/*}
        <pre>
            {JSON.stringify(formulario, null, 2)}
        </pre>
        */}
        
        <div className="form-actions">

            {modo === 'visualizacao' && (
                <>
                    <button type="button" onClick={onEditar}>
                        Editar
                    </button>

                    <button
                        type="button"
                        onClick={() => setConfirmarExclusao(true)}
                    >
                        Excluir
                    </button>
                </>
            )}

            {modo === 'cadastro' && (
                <button type="submit">
                    Cadastrar membro
                </button>
            )}

            {modo === 'edicao' && (
                <button type="submit">
                    Salvar alterações
                </button>
            )}

            <button type="button" onClick={onFechar}>
                Fechar
            </button>

        </div>

        {confirmarExclusao && (
            <div className="confirm-delete">
                <p>
                    Tem certeza que deseja excluir o membro {membro.nome}?
                </p>

                <button type="button" className="btn-delete-confirm" onClick={excluirMembro}>
                    Sim, excluir
                </button>

                <button
                    type="button"
                    className="btn-delete-cancel"
                    onClick={() => setConfirmarExclusao(false)}
                >
                    Cancelar
                </button>
            </div>
        )}

    </form>
    )
}

export default MemberForm