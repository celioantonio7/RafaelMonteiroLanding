# Rafael Monteiro — rodada v1 (somente hero)

Este pacote altera **somente a hero**. Não contém cards de áreas, depoimentos, diferenciais nem qualquer outra seção, para não sobrescrever correções já feitas localmente.

## Arquivos incluídos

- `index.html` — carrega os pesos da Inter necessários ao título em Inter Black.
- `src/components/Hero.tsx`
- `src/components/Hero.css`
- `src/components/JusticeStatue.tsx`
- `GUIA-V1.md`

## O que mudou na hero

- Fundo claro, logo MONTEIRO e somente o menu lateral circular existente; sem menu principal central e sem cards orbitando.
- `ADVOGADO` mais para cima, em Inter Black apertada, com efeito text-shiny metálico em loop de aproximadamente 4 segundos.
- Estátua continua sendo o modelo 3D real `public/estatua-hero.glb`, com canvas transparente.
- Enquadramento prioriza a parte de cima: braço levantado, mão, balança e cabeça inteiros; a parte inferior do corpo/vestido pode cortar.
- Frase “Estratégia jurídica. Decisões mais seguras.” sem marca-texto e sem glass atrás da estátua ou do bloco da esquerda.
- Números `15+ anos`, `850+ casos` e `98% satisfação` no painel glassmorphism da direita, sem sublinhado/marca-texto, descidos 4px em relação à posição anterior.
- Botões retangulares `Agendar consulta` e `Falar no WhatsApp`.
- WhatsApp preto com letra branca; no hover, branco com letra preta.
- Carregamento do 3D adiado com lazy/deferred mount, placeholder leve com `§`, DPR limitado e pausa fora da tela.

## Aplicar sobre o projeto

Baixe `rafael-monteiro-alterados-v1.tar.gz` para `~/Downloads` e rode:

```bash
cd ~/RafaelMonteiroLanding-main
tar -xzf ~/Downloads/rafael-monteiro-alterados-v1.tar.gz
npm install
npm run dev
```

O Vite deste projeto usa a porta 8080. Abra `http://localhost:8080/`.

## Testes locais

```bash
cd ~/RafaelMonteiroLanding-main
npm test
npm run build
npm run lint
```

Observação: na cópia enviada, o lint já tinha 26 erros fora da hero e o typecheck já tinha erros pré-existentes em arquivos fora do escopo. Esta rodada não alterou esses arquivos.

## Opcional: remover modelos 3D pesados não usados

Foi confirmado por busca no código que somente `public/estatua-hero.glb` é referenciado. Se quiser liberar espaço, rode separadamente:

```bash
cd ~/RafaelMonteiroLanding-main
rm public/estatua.glb public/estatua-draco.glb
```

Não apague `public/estatua-hero.glb`, porque ele é a estátua 3D usada na hero.
