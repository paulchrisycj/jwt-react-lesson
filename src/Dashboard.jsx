import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

const Dashboard = () => {
    const [jwtToken, setJwtToken] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        setJwtToken(localStorage.getItem("jwt_token"));
    }, []);

    useEffect(() => {
        if (jwtToken == null) {
            navigate("/");
        }
        // To prevent API call if jwtToken is empty
        if(jwtToken == ""){
            return
        }
        // Axios to call to check validity of token
        axios
            .get(import.meta.env.VITE_API_URL + "/dashboard", {
                headers: {
                    Authorization: "Bearer " + jwtToken,
                },
            })
            // Log all kinds of response to show that the token is valid
            .then((response) => {
                console.log(response.data);
                console.log("Validity: " + response.data.valid);
                console.log("JWT Verified Valid!");
                console.log(response.status);
            })
            // Your part to add: if forbidden, clear token from localStorage
            .catch((error) => {
                localStorage.removeItem("jwt_token")
                console.log(jwtToken)
                console.log(error);
                navigate("/")
            });
    }, [jwtToken]);

    const clearToken = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div>
            <h1>This is a dashboard page.</h1>
            <h3>Your JWT Token is {jwtToken}</h3>
            <button onClick={clearToken}>Clear Token</button>
        </div>
    );
};

export default Dashboard;
