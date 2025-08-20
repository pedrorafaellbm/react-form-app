import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {

  return (
    <>
      <inputField
        label='Nome'
        name='Nome'
        text='text'
      />

      <inputField
        label='Email'
        name='email'
        text='email'
      />

      <select class="form-select" aria-label="Default select example">
        <option selected>Open this select menu</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </select>

      <h1>Formulário de cadastro</h1>

      {/* <label htmlFor="nome" className='form-lable'>Nome</label>
      <input type="text" name="nome" id="nome" className='form-control' />

      <label htmlFor="email" className='form-lable'>Email</label>
      <input type="email" name="nome" id="email" className='form-control' />

      <label htmlFor="pass" className='form-lable'>Password</label>
      <input type="password" name="nome" id="pass" className='form-control' /> */}
    </>
  )
}

export default App
