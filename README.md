# Corretor de Gabaritos

Corretor de gabaritos por foto, com até 20 questões, pontuação editável e histórico local.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://corretordegabarito.lovable.app

## Provedores de IA (BYOK)

O aplicativo permite escolher Google Gemini ou OpenAI. As chamadas são feitas exclusivamente no servidor; nenhuma chave de API é enviada pelo navegador.

Configure uma ou ambas as chaves como **Secrets do backend** no Lovable Cloud (Cloud → Secrets) ou no ambiente seguro do servidor:

| Secret | Finalidade |
| --- | --- |
| `GEMINI_API_KEY` | Chave da API Google Gemini |
| `OPENAI_API_KEY` | Chave da API OpenAI |

Opcionalmente, configure `GEMINI_MODEL` e `OPENAI_MODEL` no ambiente do servidor. Os padrões são `gemini-3.1-flash-lite` e `gpt-4.1-mini`.

**Importante:** não coloque essas chaves em `.env` versionado, no código do frontend, no Local Storage ou em variáveis com prefixo `VITE_`. Não envie chaves pelo chat ou por commits. As chaves devem ser inseridas diretamente no gerenciador de Secrets do provedor de hospedagem.

Se apenas uma chave estiver configurada, selecione o respectivo provedor na tela de correção. Se a chave não estiver configurada, o servidor informará qual Secret está faltando. Cada prova faz uma única chamada ao provedor selecionado. O consumo e a cobrança passam a ocorrer na conta Google/OpenAI dona da chave, sujeitos aos limites e preços desse provedor.

### Segurança e limites

- As chaves são lidas apenas em código executado no servidor.
- O endpoint valida tipo e tamanho da imagem, quantidade de questões e provedor.
- As requisições têm timeout de 60 segundos.
- O app não implementa cobrança, autenticação de usuários nem quotas individuais. Em uma implantação pública, restrinja o acesso e configure limites de uso no painel do provedor para evitar que terceiros consumam sua cota.

## Desenvolvimento

Requer Node.js e Bun ou npm.

```sh
git clone https://github.com/midiamaxdigital-art/corretordegabarito-f75f59e1.git
cd corretordegabarito-f75f59e1
bun install
bun run dev
```

Para desenvolvimento local, coloque as chaves privadas em um arquivo `.env.local` (ignorado pelo Git) ou injete-as no ambiente do processo do servidor.

## Build with Lovable

Continue desenvolvendo este projeto no [Lovable editor](https://lovable.dev/projects/d3fba2d3-572e-4897-98da-88ded6248574).
