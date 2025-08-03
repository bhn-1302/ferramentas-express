import { useState } from "react";

function WordCounter() {
    const [texto, setTexto] = useState('')

    const contarPalavras = (texto) => {
        return texto.trim() === '' ? 
        0 : texto.trim().split(/\s+/).length
    }

    const contarCaracteres = (texto) => {
        return texto.length
    }

    const contarCaracteresSemEspaco = (texto) => {
        return texto.replace(/\s/g, '').length
    }

    const copiarTexto = () => {
        navigator.clipboard.writeText(texto)
        alert('Texto copiado para a área de transferência!')
    }

    return (
        <div className="container">
            <h2>Contador de Palavras</h2>

            <textarea rows='6' placeholder="Digite ou cole seu texto aqui..." value={texto} onChange={(e) => setTexto(e.target.value)}>
            </textarea>

            <div className="buttons">
                <button onClick={copiarTexto}>Copiar Texto</button>

                 <button className="btn-clear-textarea" onClick={() => setTexto('')}>Limpar</button>
            </div>

            <div>
                <p><strong>Palavras:</strong> {contarPalavras(texto)}</p>
                <p><strong>Caracteres:</strong> {contarCaracteres(texto)}</p>
                <p><strong>Caracteres (sem espaços):</strong> {contarCaracteresSemEspaco(texto)}</p>
            </div>
        </div>
    )
}

export default WordCounter