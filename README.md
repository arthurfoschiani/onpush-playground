# OnPush Playground

**[➜ Ver rodando](https://onpush-playground.vercel.app/)**

Projeto de estudos para entender na prática como funciona o **Change Detection** do Angular 18, com foco em `ChangeDetectionStrategy.OnPush`.

A ideia foi criar uma mini-aplicação interativa onde dá pra ver o comportamento de cada estratégia acontecendo em tempo real, em vez de só ler a documentação.

---

## O que tem aqui

O projeto é dividido em 5 abas, cada uma explorando um aspecto diferente do Change Detection:

### 1. Counter Demo: Default vs OnPush
Comparação lado a lado entre um componente com estratégia `Default` e outro com `OnPush`. Dá pra disparar eventos que não mudam os inputs e ver que o componente `Default` é checado mesmo assim, enquanto o `OnPush` ignora.

### 2. Input Demo: Mutação vs Referência
Demonstra o problema clássico com `OnPush`: mutar um objeto diretamente **não dispara** re-renderização porque a referência não muda. A solução é sempre criar um novo objeto (spread operator ou `Object.assign`).

### 3. Async Demo: async pipe
Mostra como o `async` pipe funciona de forma nativa com `OnPush`, ele chama `markForCheck()` internamente sempre que o Observable emite. Simulei um ticker de segundos, preços de cripto e notificações em tempo real.

### 4. Signals Demo: Angular Signals
Exploração das Signals do Angular 18 com OnPush. Signals são "autotracked" pelo framework, então o componente sabe exatamente quando re-renderizar sem precisar de Zone.js ou `markForCheck()` manual.

### 5. Manual Demo: controle manual do CD
A mais complexa. Cobre três casos:
- `markForCheck()`, marca o componente para checagem no próximo ciclo
- `zone.runOutsideAngular()`, executa código fora da zona do Angular (sem disparar CD) e `zone.run()` para entrar de volta
- `cdr.detach()` / `cdr.reattach()` / `cdr.detectChanges()`, desacopla o componente da árvore de CD e controla manualmente quando atualizar

---

## Por que estudei isso

Change Detection é uma das partes mais importantes (e menos intuitivas) do Angular. Usar `OnPush` no lugar certo pode eliminar dezenas de checagens desnecessárias por segundo em componentes pesados, mas exige entender quando e por que o Angular decide atualizar a view.

---

## Stack

- Angular 18 (standalone components, `@for`, `@switch`)
- RxJS 7
- Angular Signals (built-in)
- Zone.js

---

## Rodando localmente

```bash
npm install
ng serve
```

Acesse `http://localhost:4200`.

---

## Conceitos-chave que aprendi

| Conceito | Quando usar |
|---|---|
| `ChangeDetectionStrategy.OnPush` | Padrão em todo componente novo |
| `markForCheck()` | Após atualizar estado de fora da zona (ex: callback de serviço) |
| `detectChanges()` | Quando o componente está detached e você quer forçar uma renderização pontual |
| `detach()` / `reattach()` | Componentes com updates muito frequentes onde você quer controle total |
| `zone.runOutsideAngular()` | Timers, scroll listeners, WebSockets que não precisam atualizar a UI a cada tick |
| `async` pipe | Sempre preferir ao `subscribe()` manual, já gerencia `markForCheck()` e unsubscribe |
| Signals | Substituto moderno para o combo Observable + `markForCheck()` em estado local |
