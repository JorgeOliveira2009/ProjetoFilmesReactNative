# ProjetoFilmesReactNative



fiz esse app pra consumir a API do TVMaze e navegar entre telas usando React Navigation. vou explicar cada parte sem enrolação.

---

## estrutura de pastas

```
Filmes/
├── .expo/
├── assets/
├── components/
│   ├── CartaoFavorito.tsx
│   └── CartaoSerie.tsx
├── context/
│   └── FavoritosContext.tsx
├── pages/
│   ├── Detalhes.tsx
│   ├── Favoritos.tsx
│   ├── Inicio.tsx
│   └── Perfil.tsx
├── App.tsx
├── index.ts
├── package.json
└── tsconfig.json
```

---

## App.tsx — a base de tudo

esse arquivo monta toda a navegação do app. tem duas camadas:

**Bottom Tab Navigator** — a barrinha de abas lá embaixo com Início, Favoritos e Perfil

**Stack Navigator** — empilha telas. quando você clica em "Ver detalhes", ele empurra a tela de Detalhes por cima da atual

o motivo de ter um Stack dentro de cada aba é que tanto o Início quanto os Favoritos precisam abrir a tela de Detalhes. se fosse um Stack só, a navegação se perderia.

```tsx
// cada aba tem seu próprio Stack
function InicioStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="InicioLista" component={Inicio} />
      <Stack.Screen name="Detalhes" component={Detalhes} />
    </Stack.Navigator>
  );
}
```

os ícones das abas vêm do `Ionicons` do `@expo/vector-icons`, que já vem junto com o Expo.

---

## FavoritosContext.tsx — estado global

o problema: se eu guardar os favoritos dentro da tela de Favoritos, a tela de Início não acessa. e vice versa.

a solução é o **Context API** do React. basicamente você cria um "depósito" que qualquer tela do app consegue ler e alterar.

```tsx
const [favoritos, setFavoritos] = useState<Show[]>([]);
```

esse `useState` fica dentro do Context, que envolve o app inteiro lá no `App.tsx`:

```tsx
<FavoritosProvider>
  <NavigationContainer>
    ...
  </NavigationContainer>
</FavoritosProvider>
```

aí qualquer tela usa o hook `useFavoritos()` pra acessar:

```tsx
const { adicionarFavorito, removerFavorito, ehFavorito } = useFavoritos();
```

sem Context, você teria que ficar passando props de tela em tela, o que vira uma bagunça rápido.

---

## Inicio.tsx — buscando dados da API

aqui acontece o fetch. o `useEffect` roda **uma vez** quando a tela abre, e lá dentro chama a função que busca os dados.

```tsx
useEffect(() => {
  buscarSeries();
}, []); // o [] vazio significa "roda só na primeira vez"
```

a função usa `fetch` pra chamar a API do TVMaze:

```tsx
async function buscarSeries() {
  const resposta = await fetch('https://api.tvmaze.com/shows');
  const dados = await resposta.json();
  setSeries(dados); // joga no estado
}
```

os dados ficam no `useState` e a `FlatList` renderiza cada item:

```tsx
<FlatList
  data={series}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => (
    <CartaoSerie show={item} onVerDetalhes={verDetalhes} />
  )}
/>
```

`FlatList` é tipo um `map` mas otimizado pra listas grandes — ela só renderiza os itens que estão visíveis na tela.

---

## Detalhes.tsx — recebendo dados via navegação

quando o usuário clica em "Ver detalhes", o Início faz isso:

```tsx
navigation.navigate('Detalhes', { show }); // passa o objeto inteiro
```

e a tela de Detalhes pega assim:

```tsx
const { show } = route.params; // lê o que foi passado
```

simples assim. a mesma tela funciona pra qualquer série porque ela só exibe o que recebe.

tem uma função `limparHtml` porque a sinopse da API vem com tags HTML dentro (`<p>`, `<b>`, etc.) e precisa remover antes de exibir:

```tsx
function limparHtml(texto: string | null): string {
  if (!texto) return 'Sem descrição disponível.';
  return texto.replace(/<[^>]*>/g, ''); // remove tudo que tiver < >
}
```

---

## CartaoSerie.tsx — o card de cada série

componente que recebe um `show` e duas coisas:
- botão "Ver detalhes" → chama `onVerDetalhes` que veio como prop
- botão "Salvar / Salvo" → acessa o Context direto e alterna o favorito

```tsx
function toggleFavorito() {
  if (favorito) {
    removerFavorito(show.id);
  } else {
    adicionarFavorito(show);
  }
}
```

o botão muda de aparência dependendo se já está salvo ou não, usando estilo condicional:

```tsx
style={[estilos.botao, favorito && estilos.botaoAtivo]}
```

---

## Favoritos.tsx — lista do que foi salvo

só lê o array de favoritos do Context e renderiza. se estiver vazio, mostra uma mensagem:

```tsx
{favoritos.length === 0 ? (
  <Text>Nenhuma série salva ainda.</Text>
) : (
  <FlatList data={favoritos} ... />
)}
```

---

## Perfil.tsx — estático mesmo

não tem lógica nenhuma, só exibe informações fixas com `Text` e `View`. seria aqui que você conectaria com um sistema de autenticação se o app fosse real.

---

## resumo rápido do fluxo

```
app abre
  → FavoritosProvider carrega (estado global pronto)
  → NavigationContainer carrega
  → Bottom Tab aparece com 3 abas

aba Início
  → useEffect roda → fetch na API → dados no useState → FlatList renderiza

clica em "Ver detalhes"
  → navigation.navigate('Detalhes', { show })
  → Detalhes lê route.params.show e exibe

clica em "Salvar"
  → adicionarFavorito(show) no Context
  → aparece na aba Favoritos automaticamente
```
