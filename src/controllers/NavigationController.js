/**
 * NavigationController
 * Responsável por decidir para onde o usuário vai após uma ação.
 */

function gerenciarRota(acao) {
    if (acao === "FINALIZAR_CADASTRO") {
        // Lógica:
        // 1. Validar dados
        // 2. Salvar no Model (banco de dados)
        // 3. Redirecionar para a tela de sucesso
        return "Exibindo tela de Sucesso";
    } else {
        // Caso nenhuma ação válida seja enviada
        return "Permanecer na página atual";
    }
}

// Exemplo de uso do controller
const resultado = gerenciarRota("FINALIZAR_CADASTRO");
console.log(resultado);

// Mensagem de inicialização
console.log("Controller pronto para gerenciar rotas de navegação.");