# Soluções web

## Fluxo de Navegação e UX
Este projeto segue o padrão MVC para garantir que a interface (View) seja
independente da lógica (Controller).

### Menu Principal
***lOJA:** É a parte do site onde aparecem todos os produtos de informática disponíveis para compra, como computadores, acessórios e outros itens. O cliente pode ver os produtos, escolher o que deseja e adicionar ao carrinho.
*** Login:** É o local onde o cliente entra na sua conta usando e-mail e senha. Depois de fazer login, ele pode acompanhar pedidos, salvar informações e ter uma experiência mais rápida no site.
*** Contatos:** É a área onde ficam as informações para falar com a loja, como e-mail, telefone ou formulário de mensagem, caso o cliente precise tirar dúvidas ou pedir ajuda.

### Fluxo de Ação Principal
Para realizar a função [Login], o usuário percorre:
1. No menu do site, clique na opção Login.

2. Digite seu e-mail e senha nos campos indicados.

3. Clique no botão Entrar.

Depois disso, o usuário estará conectado à sua conta e poderá acessar suas informações e pedidos no site.

### Acessibilidade e Otimização
* **Contraste:** Utilizamos uma paleta de cores com alto contraste para facilitar
a leitura.
* **Navegação:** Implementamos nomes intuitivos nos botões (ex: em vez de
"OK", usamos "Salvar Alterações").


### Progresso do Desenvolvimento
***Status das Rotas:** Se o usuário clicar em 'Cadastrar', o Controller valida os dados e chama a View de 'Sucesso'.
*** Feedback ao Usúrio:** Adicione o efeito :hover para que o usuário saiba que o elemento é clicável.
*** Dificuldade Técnicas:** Tive dificuldade em separar a lógica (JavaScript/PHP) do HTML. No começo eu misturava tudo no mesmo arquivo, o que deixava o código confuso. Depois percebi que é melhor deixar cada parte separada para organizar melhor.

