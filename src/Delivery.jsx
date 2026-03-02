import { useState, useEffect } from 'react'

const Delivery = ({id} = props) => {
    const [state, setState] = useState({})
    const [refresh, setRefresh] = useState(false);

const handleSubmit = async (e, type) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());

    const response = await fetch('http://localhost:8080/event', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        type,
        data,
        delivery_id: state.id
      })
    })

    if(!response.ok){
        const {detail} = await response.json();
        console.error(detail);
        alert(detail);
        return;
    }
    setRefresh(!refresh);
}

useEffect(() => {
    (async() => {
        const response = await fetch(`http://localhost:8080/deliveries/${id}/status`);
        const data = await response.json();
        setState(data);
    })()
}, [refresh])

    return <div className="row w-100">
        <div className="col-12 mb-4">
            <h4 className="fw-bold text-white"> Delivery - {state.id} </h4>
        </div>
        <div className="col-12 mb-5">
            <div className="progress">
                { state.status !== 'ready' ? 
                    <div className={ state.status === 'active' ? 'progress-bar bg-success progress-bar-striped progress-bar-animated' : 'progress-bar bg-success'} role="progressbar" style={{'width': '50%'}}></div> 
                : 
                    ''
                }

                { state.status === 'collected'  || state.status === 'completed' ?
                    <div className={ state.status === 'collected' || state.status === 'completed' ? 'progress-bar bg-success progress-bar-striped progress-bar-animated' : 'progress-bar bg-success'} role="progressbar" style={{'width': '50%'}}></div> 
                :
                    ''
                }
            </div>
        </div>

        <div className="col-4">
            <div className="card">
                <div className="card-header">
                    start delivery
                </div>
                <form action="" className="card-body" onSubmit={e => handleSubmit(e, "START_DELIVERY")}>
                    <button className="btn btn-primary">Criar</button>
                </form>
            </div>
        </div>


        <div className="col-4">
            <div className="card">
                <div className="card-header">
                    Pickup Products
                </div>
                <form action="" className="card-body" onSubmit={e => handleSubmit(e, "PICKUP_PRODUCTS")}>
                    <div className="input-group mb-3">
                        <input type="number" name="purchase_price" id="purchase_price" className="form-control" placeholder="Purchase price" />
                        <input type="number" name="quantity" id="quantity" className="form-control" placeholder="Quantity" />
                    </div>
                    <button className="btn btn-primary">Pick it up</button>
                </form>
            </div>

            <div className="card mt-5">
                <div className="card-header">
                    Increase Budget
                </div>
                <form action="" className="card-body" onSubmit={e => handleSubmit(e, "INCREASE_BUDGET")}>
                    <div className="input-group mb-3">
                        <input type="number" name="budget" id="budget" className="form-control" placeholder="Valor a ser adicionado" />
                    </div>
                    <button className="btn btn-primary">Adicionar</button>
                </form>
            </div>
        </div>

        <div className="col-4">
            <div className="card">
                <div className="card-header">
                    Deliver Products
                </div>
                <form action="" className="card-body" onSubmit={e => handleSubmit(e, "DELIVER_PRODUCTS")}>
                    <div className="input-group mb-3">
                        <input type="number" name="sell_price" id="sell_price" className="form-control" placeholder="Sell price" />
                        <input type="number" name="quantity" id="quantity" className="form-control" placeholder="Quantity" />
                    </div>
                    <button className="btn btn-primary">Drop it off</button>
                </form>
            </div>
        </div>

        <div className="col-12 mt-4">
            {JSON.stringify(state)}
        </div>

    </div>
};

export default Delivery;