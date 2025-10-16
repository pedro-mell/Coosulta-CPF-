// A função principal de consulta
async function consultarCPF() {
    // 1. Pega o valor do campo de input e remove espaços em branco, pontos, e traços.
    const cpfBusca = document.getElementById('input-cpf').value.replace(/[\.\-]/g, '').trim(); 
    const resultadoDiv = document.getElementById('resultado');
    
    resultadoDiv.innerHTML = 'Consultando...';

    if (!cpfBusca) {
        resultadoDiv.innerHTML = '⚠️ Por favor, informe um CPF/CNPJ para consultar.';
        return;
    }

    try {
        // 2. Carregar o arquivo JSON usando a API Fetch
        const response = await fetch('clienteCPF.json'); 
        
        if (!response.ok) {
            throw new Error(`Erro ${response.status}: Falha ao carregar o arquivo clienteCPF.json. Verifique se o arquivo está na mesma pasta e o nome correto.`);
        }

        // 3. Converte a resposta em  Array de objetos.
        const clientes = await response.json();
        
        // 4. Procura o CPF no Array.
        const clienteEncontrado = clientes.find(cliente => cliente.cpf_cnpj === cpfBusca);

        // 5. Exibir o resultado e informar se é cliente ou não
        if (clienteEncontrado) {
            // Retorno positivo
            resultadoDiv.innerHTML = `
                <h2 class="cliente-sim">✅ CPF/CNPJ Localizado! - CLIENTE ENCONTRADO</h2>
                <p>O CPF/CNPJ <strong>${clienteEncontrado.cpf_cnpj}</strong> está cadastrado na base de clientes Mell Internet.</p>
            `;
        } else {
            // Retorno negativo
            resultadoDiv.innerHTML = `
                <h2 class="cliente-nao">❌ NÃO LOCALIZADO - Não é Cliente</h2>
                <p>O CPF/CNPJ <strong>${cpfBusca}</strong> não foi encontrado na base de clientes.</p>
            `;
        }

    } catch (error) {
        console.error("Erro na consulta:", error);
        
        // Mensagem detalhada para o usuário em caso de erro de carregamento
        resultadoDiv.innerHTML = `
            <h2 class="cliente-nao">Erro de Processamento!</h2>
            <p>Ocorreu um erro ao carregar o arquivo JSON. Detalhes: ${error.message}</p>
            <p><strong>Dica:</strong> Para que o 'fetch' funcione, você precisa rodar isso em um servidor web (localmente, use extensões como 'Live Server' no VS Code ou inicie um servidor Python simples).</p>
        `;
    }
}