import { useState } from "react";
import '../styles.css'

function PasswordGenerator() {
    const [length, setLength] = useState(12)
    const [includeUppercase, setIncludeUppercase] = useState(true)
    const [includeNumbers, setIncludeNumbers] = useState(true)
    const [includeSymbols, setIncludeSymbols] = useState(false)
    const [password, setPassword] = useState('')

    const generatePassword = () => {
        let chars = 'abcdefghijklmnopqrstuvwxyz'
        if(includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        if(includeNumbers) chars += '0123456789'
        if(includeSymbols) chars += '!@#$%^&*()_+[]{}<>?'

        let generated = ''
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length)
            generated += chars[randomIndex]
        }

        setPassword(generated)
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(password)
        alert('Senha copiada!')
    }

    return (
        <div className="container">
            <h2>Gerador de Senhas</h2>

            <label>
                Tamanho: {length}
                <input type="range" min='6' max='32' value={length} onChange={(e) => setLength(Number(e.target.value))}/>
            </label>

            <label>
                <input type="checkbox" checked={includeUppercase} onChange={(e) => setIncludeUppercase(e.target.value)}/>
                Incluir letras maiúsculas
            </label>

            <label>
                <input type="checkbox" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.value)}/>
                Incluir números
            </label>

            <label>
                <input type="checkbox" checked={includeSymbols} onChange={(e) => setIncludeSymbols(e.target.value)}/>
                Incluir símbolos
            </label>

            <button onClick={generatePassword}>Gerar Senha</button>

            {password && (
                <div className="result-box">
                    <p><strong>Senha:</strong> {password}</p>
                    <button onClick={copyToClipboard}>Copiar</button>
                </div>
            )}
        </div>
    )
}

export default PasswordGenerator