import ReactDOM from 'react-dom/client'
import AutoCompleteComponent from './AutoCompleteComponent';
import './index.css'
const App = ()=>{
    return(
        <div>
            <AutoCompleteComponent/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)