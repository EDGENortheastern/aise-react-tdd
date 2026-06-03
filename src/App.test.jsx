import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

test('renders a label', () => {
  render(<App />)
  expect(screen.getByText('Name', { selector: 'label' })).toBeInTheDocument()
})

test('renders an input', () => {
  render(<App />)
  expect(screen.getByRole('textbox')).toBeInTheDocument()
})

test('renders a button', () => {
  render(<App />)
  expect(screen.getByRole('button', { name: 'Greet' })).toBeInTheDocument()
})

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

test('displays Hello, Ada! after typing a name and clicking Greet', async () => {
  render(<App />)
  await userEvent.type(screen.getByRole('textbox'), 'Ada')
  await userEvent.click(screen.getByRole('button', { name: 'Greet' }))
  expect(screen.getByText('Hello, Ada!')).toBeInTheDocument()
})
