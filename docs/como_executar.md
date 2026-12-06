# Como executar os projetos

Este documento apresenta as instruções necessárias para executar os projetos disponíveis neste repositório.

## 1. Censo Conectados

Aplicação full-stack desenvolvida com React, Node.js, Express e SQLite.

**Pré-requisito:** Node.js instalado.

### Backend

Abra um terminal na pasta do backend:

```bash
cd "Censo Conectados/backend"
```

Instale as dependências:

```bash
npm install
```

Configure as variáveis de ambiente:

1. Localize o arquivo `.env.example`.
2. Crie uma cópia desse arquivo na mesma pasta.
3. Renomeie a cópia para `.env`.

Inicie o servidor:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`.

### Frontend

Abra outro terminal na pasta do frontend:

```bash
cd "Censo Conectados/frontend"
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

Mantenha os dois terminais abertos enquanto estiver utilizando a aplicação.



## 2. Lista de Compras

Projeto desenvolvido com HTML, CSS e JavaScript.

**Como executar:**
1. Acesse a pasta `Lista de Compras`.
2. Localize o arquivo `index.html`.
3. Abra-o em um navegador.

Os arquivos CSS e JavaScript são carregados automaticamente pelo HTML.



## 3. Freeway

Recriação do clássico jogo Freeway, desenvolvida com JavaScript e a biblioteca p5.js.

### Executar o jogo

Acesse diretamente a versão publicada:

[**Jogar Freeway**](https://editor.p5js.org/Roger-Kk/full/rbBZUTDXR)

### Editar ou reproduzir o projeto

Para acessar o código e executar sua própria versão:

1. Acesse o [editor p5.js](https://editor.p5js.org/).
2. Crie um novo projeto.
3. Crie uma pasta chamada `Imagens`.
4. Extraia e faça upload dos arquivos de imagem disponíveis em `freeway_material.zip`.
5. Faça upload do arquivo `p5.collide2d.js` em `Sketch Files` → `Upload File`.
6. No arquivo `index.html`, dentro de `body` e `main`, adicione:

```html
<script src="p5.collide2d.js"></script>
```

7. Implemente o código e execute o projeto pelo editor.



## 4. Cartão Aluno

Projeto desenvolvido com HTML, CSS e JavaScript.

**Como executar:**
1. Acesse a pasta `Cartão Aluno`.
2. Localize o arquivo `index.html`.
3. Abra-o em um navegador.

Os arquivos CSS e JavaScript são carregados automaticamente pelo HTML.



## 5. Pong

Implementação do clássico jogo Pong utilizando JavaScript e a biblioteca p5.js.

### Executar o projeto

1. Acesse o [editor p5.js](https://editor.p5js.org/).
2. Abra ou importe o código do projeto.
3. Execute o sketch pelo editor.

