import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();
    const click = () => {
        navigate('/')
    }
    return ( 
        <div className="not_found">
            <h2>Sorry!</h2>
            <p>That page could not be found.</p>
            <button onClick={click}>Back to home</button>
        </div>
     );
}
 
export default NotFound;