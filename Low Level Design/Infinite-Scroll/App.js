import ReactDOM from 'react-dom/client'
import Products from './components/ProductsList';

const App = ()=>{
    return(
        <div>
            <h1>Infinite Scroll</h1>
            <Products/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)