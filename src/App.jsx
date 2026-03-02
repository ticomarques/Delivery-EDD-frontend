import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

import Delivery from './Delivery'

function App() {
  const [id, setId] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());

    const response = await fetch('http://localhost:8080/deliveries/create', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        type: "CREATE_DELIVERY",
        data
      })
    });

    const { id } = await response.json();
    setId(id);
  }

  return (
    <div className="py-5">
      <div className="d-grip gap-2 d-sm-flex justify-content-sm-center mb-5">
      {id === '' ? (

        <div className="card">
          <div className="card-header">
            Create delivery
          </div>
          <form action="" className="card-body" onSubmit={handleSubmit}>
            <div className="mb-3">
              <input type="number" name="budget" id="number" className="form-control" placeholder="Budget" />
            </div>
            <div className="mb-3">
              <textarea type="text" name="notes" id="notes" className="form-control" placeholder="Notes" />
            </div>
            <button className="btn btn-primary">Submit</button>
          </form>
        </div>

      ) :  <Delivery id={id} /> }
      </div>
    </div>
  )
}

export default App
