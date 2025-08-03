import { useState } from "react"

function ImcCalculator() {

    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [imc, setImc] = useState(null)
    const [mensagem, setMensagem] = useState('')

    const calcularImc = () => {
        if (!peso || !altura || peso < 0 || altura < 0) {
            alert('Por favor, preencha o peso e altura com valores válidos.')
            return
        }

        const alturaEmMetros = altura / 100
        const imcCalculado = peso / (alturaEmMetros * alturaEmMetros)
        setImc(imcCalculado.toFixed(2))

        if (imcCalculado < 18.5){
            setMensagem('Abaixo do peso')
        } else if (imcCalculado < 24.9) {
            setMensagem('Peso normal')
        } else if (imcCalculado < 29.9) {
            setMensagem('Sobrepeso')
        } else {
            setMensagem('Obesidade')
        }

        //Limpa os campos
        setPeso('')
        setAltura('')
    }

    return (
        <div className="container-imc">
            <h2>Calculadora de IMC</h2>


            <div className="form-group">
                <label>Peso (kg):</label>
                <input type="number" value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="Ex: 70"/>
            </div>

            <div>
                <label>Altura (cm):</label>
                <input type="number" value={altura} onChange={(e) => setAltura(e.target.value)} placeholder="Ex: 170"/>
            </div>

            <button className="btn-imc" onClick={calcularImc}>Calcular IMC</button>

            {imc && (
                <div className="result-box-imc">
                    <p><strong>Seu IMC:</strong>{imc}</p>
                    <p><strong>Classificação:</strong>{mensagem}</p>
                </div>
            )}
        </div>
    )
}

export default ImcCalculator