<!-- Versão em português. English: README.md -->
<div align="center">

# dsh-plugin-manager

> **Cada plugin finalmente fala por si mesmo** — nomes em chinês, descrições em linguagem clara, ativação/desativação com um clique e edição de notas na própria interface para o DeepSeek Harness.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.12.0-success.svg)](https://github.com/2768651338/dsh-plugin-manager/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)

<br>

<img src="../assets/preview.png" alt="Aba Gerenciador de plugins — captura de tela real" width="720">

**Configurações → Plugins → Gerenciador de plugins** · 165 plugins catalogados, um clique para alternar, notas editadas no lugar.

<br>

[**English**](../README.md) · [**中文**](README_ZH.md) · [**Español**](README_ES.md) · [**日本語**](README_JA.md) · [**Deutsch**](README_DE.md) · [**Русский**](README_RU.md) · [**한국어**](README_KO.md)

</div>

> ⚠️ Esta tradução pode estar desatualizada. As seções de autoavaliação para o catálogo (Compatibilidade, Início rápido, Configuração, Permissões e dados, Solução de problemas, Segurança) seguem a [versão em inglês](../README.md).

---

> **2026-12-30 · v0.12.0** — Adaptado ao **DSH 0.4.0-rc.2** (`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`; Cordis 4.3.0, `@deepseek-ai/cordis-plugin-loader` / `include` / `group` 1.3.0, React 19). O cliente agora resolve o namespace remoto pela chave com dois-pontos do Cordis 0.4 (`remote:<namespace>` / `remote:dshPluginManager`); a entrada de configurações segue em `settings.section`. Validado em uma UI web real e isolada do DSH 0.4.0-rc.2 no Edge/Windows: 248 plugins / 221 ativados carregam, ativações e notas são gravadas e recarregadas a quente; as 11 suítes passam. O app de desktop empacotado não foi testado nesta versão.
>
> **2026-12-14 · v0.11.0** — Adaptado ao **DSH 0.3.0-rc.1** (`engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`; Cordis 4.2.0, `@deepseek-ai/dsh-loader` / `include` / `group` 1.2.0, React 19). Sem mudanças de comportamento: o codec de forma dupla e a entrada `settings.section` continuam; o portão de compatibilidade só aceita hosts dentro do novo intervalo, e a v0.10.0 segue como a última versão para DSH 0.2.3-alpha.4. Validado em uma UI web real e isolada do DSH 0.3.0-rc.1 no Edge/Windows: 234 plugins / 204 ativados carregam, as gravações de ativação são aplicadas e o api-limit faz 204→203→204; as 11 suítes passam. O app de desktop empacotado não foi testado nesta versão.
>
> **2026-10-20 · v0.9.0** — Suporte ao **DSH 0.2.1-rc.2**: as dependências do cliente usam nomes de pacotes. A linha `dsh-plugin-manager` e o namespace remoto `dshPluginManager` preservam o gestor oficial. Reinicie o DSH e pressione Ctrl+F5 após atualizar.
>
> 🆕 **2026-10-01 · v0.7.0** — Adaptado ao **DSH 0.2.0** (verificado contra `0.2.0-rc.2`) mantendo os hosts 0.1.x funcionando: os artefatos de codec de forma dupla registram-se tanto na cadeia typert 0.1.x (instância zod) quanto na 0.2.0 (fábrica `create()`) — a suíte e2e completa passa tanto em 0.2.0-rc.2 quanto em 0.1.5-rc.3. O catálogo ganhou as linhas do 0.2.0 (`dsh-hmr`, a divisão do LLM da DeepSeek, as linhas do gerenciador de plugins oficial); as faixas de peer foram ampliadas para `0.2.0-rc.0`+. O hot-reload continua funcionando no 0.2.0 (o serviço `dsh-hmr` observa o arquivo de patch global).
>
> 🆕 **2026-10-01 · v0.6.0** — Adaptado ao **DSH 0.1.5** (verificado contra o conjunto de pacotes `0.1.5-rc.3`): as metades host e client compilam e passam em toda a suíte e2e no 0.1.5-rc.3, e a suíte de testes agora é autônoma (sem instalação local do DSH). Também corrige uma colisão de namespace de localidade com `@linxin666/dsh-web-ui-all`.
>
> 🆕 **2026-08-14 · v0.3.0** — A edição de notas na interface chegou: clique em **Editar notas** em qualquer cartão para renomear um plugin ou reescrever sua descrição sem tocar no `catalog.json`.
>
> 🔧 **v0.2.x** — Corrigidos os erros 404 de endpoints na inicialização via código-fonte tsx (registro estrito `./typert`) e o acesso de injeção do cordis (canal `ctx.get`).

---

## Compatibilidade

| Item | Valor |
|------|-------|
| Versão do DSH | **0.4.0-rc.2** (`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`); 0.3.x não é suportado — fique na v0.11.0 para DSH 0.3.0-rc.1 |
| Verificação | **2026-12-30**, Windows / Node 24: typecheck + build contra o SDK 0.4.0-rc.2; 11 suítes passam de forma independente (Host RPC, ciclo de vida, gateway, views, edição, navegador, integração, linhas de patch, claims e2e, catálogo). UI web real isolada em 0.4.0-rc.2: 248 plugins (221 ativados) carregam, `/api/dshPluginManager/list` retorna 200, api-limit desativar→220→ativar→221 com hot-reload, edição/restauração de notas grava catalog.json, console limpo. O app de desktop empacotado não foi testado. |
| Mecanismo de instalação | `dsh plugin --profile web add` (patch de bundle + linha dupla) |

## Por que ele existe

| Dor | Antes | Com este plugin |
|-----|-------|-----------------|
| A lista de plugins não diz nada | Apenas nomes de módulos em inglês, sem pistas do que cada linha faz | Nome em chinês + descrição de uma linha + categoria para cada plugin |
| Alternar é manual | Editar `cordis.patch.yml` à mão (fácil de quebrar) | Interruptor de um clique, edições cirúrgicas linha a linha, hot-reload em ~1 s |
| Plugins desconhecidos seguem misteriosos | Apenas texto de fallback | Adicione suas próprias notas direto na interface |
| Nada está a salvo de cliques acidentais | Qualquer linha pode ser desativada | Linhas de sistema bloqueadas, linhas controladas por `!!js` rotuladas |

## Instalação

```bash
# Opção 1: instalar a partir do npm (versão atual)
dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.12.0

# Opção 2: instalar a partir do GitHub (mesmo mecanismo de bundle do dsh-navbar)
dsh plugin --profile web add github:2768651338/dsh-plugin-manager#main

# Opção 3: instalar a partir de um zip (baixe na página de Releases)
# extraia para um caminho sem espaços e execute:
dsh plugin --profile web add file:/<diretório-extraído>/dsh-plugin-manager

# Opção 4: compilar localmente (clone este repositório)
pnpm build   # tsc + tsdown → lib/index.js (metade host) e lib/client.js (metade navegador)
dsh plugin --profile web add file:./dsh-plugin-manager
```

> Depois **reinicie o DeepSeek Harness** e pressione **Ctrl+F5** uma vez. Abra *Configurações → Plugins → Gerenciador de plugins*.
> Os artefatos `lib/` estão versionados — a instalação pelo GitHub não exige build local.

## Funcionalidades

| Funcionalidade | Descrição |
|----------------|-----------|
| 📚 Catálogo bilíngue | Mais de 195 entradas integradas (nome / descrição / categoria) em chinês e inglês — a interface em inglês mostra textos em inglês e, quando faltam, o nome curto + uma nota em inglês em vez de chinês; com fallback e personalização por plugin |
| 🔘 Interruptor de um clique | Escreve em `~/.dsh/cordis.patch.yml` (camada global); o watcher HMR do DSH reaplica em ~1 segundo; ativar grava um `disabled: false` explícito que sobrescreve camadas inferiores |
| ✏️ Notas na interface | “Editar notas” em cada cartão altera o nome/descrição em chinês (`~/.dsh/plugin-manager/catalog.json`) com restauração do padrão em um clique |
| 🛡️ Proteções | Linhas de bootstrap/transporte/shell de configurações bloqueadas como “Sistema”; linhas com expressões `!!js` rotuladas como “Controladas por expressão” |
| 🔍 Busca e filtro | Busca por nome/descrição/módulo, filtro por categoria, resumo de habilitados |
| 💾 Backup e restauração | Exporta notas + lista de plugins (dependências/bundles do perfil) + o patch de ativar/desativar para um JSON; a importação mescla (nunca remove entradas existentes) e exibe o comando exato de reinstalação |

## Como funciona

| Metade | Arquivo | Papel |
|--------|---------|-------|
| Host | `lib/index.js` | Registra o serviço cordis `dshPluginManager` (remoto Typert): `list` / `setEnabled` / `setOverride` / `removeOverride` / `exportBackup` / `importBackup`. Os interruptores usam edição cirúrgica do arquivo de patch — comentários e expressões `!!js` são preservados; o arquivo é relido antes da escrita para mesclar edições concorrentes. |
| Host | `lib/typert.host.js` | Exporta `./typert`; o typert-loader o registra como **definições de invocação estritas**. Correção crucial: na inicialização via código-fonte tsx, o gateway e um plugin externo podem carregar duas cópias do typert-protocol — os marcadores de decoradores ficam invisíveis entre cópias (sintoma: toda chamada retorna 404). O registro estrito passa pelo registro compartilhado e contorna a identidade de instância do módulo. |
| Navegador | `lib/client.js` | Monta o namespace remoto `dshPluginManager` pelo canal `ctx.get()` sem injeção (evita um deadlock de automontagem) e registra a entrada no slot `settings.section`. |

> Dependências de execução: `@deepseek-ai/cordis` e `@deepseek-ai/dsh-typert-protocol` são resolvidas pelos links de fallback `profiles/node_modules` do DSH — sem downloads extras do pnpm.

## Notas personalizadas

Clique em **Editar notas** em qualquer cartão. Salvar com os dois campos vazios remove a personalização daquele plugin. Usuários avançados podem continuar editando `~/.dsh/plugin-manager/catalog.json` diretamente:

```json
{
  "@dsh-external/dsh-navbar": { "name": "对话导航条", "desc": "对话区右缘的消息节点导航" }
}
```

Precedência: arquivo de sobrescrita > catálogo integrado > nome curto em inglês.

## Segurança

Este plugin usa o controle de acesso do Host DSH. A partir do DSH 0.2.1, apenas Peers proprietários podem chamar suas interfaces Remote; outros Peers e os desconectados são recusados. Hosts anteriores usam sua própria barreira de confiança. A interface exibe caminhos locais de configuração.

## Estrutura do projeto

```text
src/
  index.ts              metade host: PluginManagerGateway (list / setEnabled / setOverride / removeOverride)
  patch-file.ts         editor cirúrgico do arquivo de patch (funções puras)
  catalog.ts            catálogo integrado + conjunto de proteção do sistema
  types.ts              tipos de dados compartilhados
  typert-host.ts        artefato de registro estrito de endpoints (./typert)
  client/
    index.ts            metade navegador: monta o namespace remoto + registra a aba
    remote.ts           artefato remoto do cliente (codecs estritos zod)
    PluginManagerTab.tsx UI da aba (lista / interruptores / edição de notas)
    locales.ts          dicionários zh/en
cordis.patch.yml        patch do bundle (insere a linha plugin-manager)
lib/                    artefatos compilados (versionados; instalação pelo GitHub pula o build)
tests/                  testes de fumaça / ponta a ponta
```

## Testes

```bash
node tests/patch-file.smoke.mjs   # 9 testes de fumaça do editor de patches
node tests/host-gateway.e2e.mjs   # gateway do host ponta a ponta (incl. conteúdo do arquivo de sobrescrita)
node tests/claims.e2e.mjs         # registro de endpoints sob node simples e inicialização tsx
```

> Os caminhos absolutos dentro dos scripts de teste apontam para a instalação local do DSH e são apenas de desenvolvimento; não afetam o comportamento em tempo de execução.

## Observações

- Desativar plugins do lado do navegador (ui-* / client-*) só é totalmente aplicado após atualizar a página;
- Ao editar o arquivo de patch à mão, mantenha a estrutura de blocos de linhas (um hífen `- ` na coluna 0);
- Desinstalar: `dsh plugin --profile web remove @txc2768651338/dsh-plugin-manager`.

---

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=2768651338%2Fdsh-plugin-manager&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
    <img alt="Star History Chart" src="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
  </picture>
</a>

---

<div align="center">

Licença MIT © [2768651338](https://github.com/2768651338)

Construído sobre o mecanismo público de plugins do DeepSeek Harness — sem afiliação com a DeepSeek.

</div>
