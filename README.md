# aise-react-tdd

A small React app that greets you by name. It was built with test-driven development (TDD): every feature started as a failing test, then just enough code was written to make that test pass.

## Using the app

1. Start the app with `npm run dev` and open the URL it prints.
2. Type your name into the Name box.
3. Click Greet.

The app shows `Hello, <your name>!` below the button.

## Technical overview

Stack:

- React 19, built and served with Vite
- Vitest as the test runner, with jsdom standing in for a browser
- React Testing Library and user-event to render components and act like a user
- jest-dom for matchers such as `toBeInTheDocument()`

Files:

- `src/App.jsx`: the app component
- `src/App.test.jsx`: the tests
- `src/setupTests.js`: loads the jest-dom matchers before the tests run
- `vite.config.js`: Vite config, including the Vitest settings

Commands:

```bash
npm install        # install dependencies
npm run dev        # start the dev server
npm test           # run the tests in watch mode
npx vitest run     # run the tests once
npm run build      # build for production
```

## How TDD was used

Each step followed the same cycle: write a test and watch it fail (red), write the simplest code that passes (green), then tidy up while the tests stay green (refactor).

### Step 0: Set up the test environment

Vitest runs the tests in jsdom and loads the jest-dom matchers first.

```js
// vite.config.js
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    globals: true,
  },
})
```

```js
// src/setupTests.js
import '@testing-library/jest-dom'
```

### Step 1: A label

Test (fails, because there is no label yet):

```jsx
test('renders a label', () => {
  render(<App />)
  expect(screen.getByText('Name', { selector: 'label' })).toBeInTheDocument()
})
```

Code to pass it:

```jsx
function App() {
  return (
    <main>
      <label htmlFor="name">Name </label>
    </main>
  )
}
```

### Step 2: An input

Test:

```jsx
test('renders an input', () => {
  render(<App />)
  expect(screen.getByRole('textbox')).toBeInTheDocument()
})
```

Code to pass it:

```jsx
<label htmlFor="name">Name </label>
<input type="text" id="name" />
```

### Step 3: A Greet button

Test:

```jsx
test('renders a button', () => {
  render(<App />)
  expect(screen.getByRole('button', { name: 'Greet' })).toBeInTheDocument()
})
```

Code to pass it:

```jsx
<button>Greet</button>
```

### Step 4: Starting state and typing

These tests passed straight away, because a plain HTML input already behaves this way. They were kept as a safety net, so that the next step could not break them unnoticed.

```jsx
test('input starts empty', () => {
  render(<App />)
  expect(screen.getByRole('textbox')).toHaveValue('')
})

test('allows typing into the input', async () => {
  render(<App />)
  const input = screen.getByRole('textbox')
  await userEvent.type(input, 'Ada')
  expect(input).toHaveValue('Ada')
})

test('no greeting is shown initially', () => {
  render(<App />)
  expect(screen.queryByText(/Hello/)).not.toBeInTheDocument()
})
```

### Step 5: The greeting

Test:

```jsx
test('displays Hello, Ada! after typing a name and clicking Greet', async () => {
  render(<App />)
  await userEvent.type(screen.getByRole('textbox'), 'Ada')
  await userEvent.click(screen.getByRole('button', { name: 'Greet' }))
  expect(screen.getByText('Hello, Ada!')).toBeInTheDocument()
})
```

It failed:

```text
TestingLibraryElementError: Unable to find an element with the text: Hello, Ada!.
Tests  1 failed | 6 passed (7)
```

Code to pass it: keep the name in state, and set the greeting when the button is clicked.

```jsx
import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')

  const handleGreet = () => {
    setGreeting(`Hello, ${name}!`)
  }

  return (
    <main>
      <label htmlFor="name">Name </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        id="name"
      />
      <button onClick={handleGreet}>Greet</button>
      <p>{greeting}</p>
    </main>
  )
}
```

All 7 tests now pass.

### Step 6: Refactor

With every test passing, the styling was changed in `App.css` and `index.css`. Running `npx vitest run` after each change confirms that the app still behaves the same.
