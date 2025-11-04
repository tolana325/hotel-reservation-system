    import axios from 'axios';

    const API_URL = "http://localhost:8080/api/auth/";

    const handleLogin = async (setEmail, password) => {
        try {
            const response = await axios.post('/api/login', {email, password });
            // Handle successful login
            const { token, userRole } = response.data; 
              
    sessionStorage.setItem('authToken', token);
    sessionStorage.setItem('userRole', userRole); 
        } catch (error) {
            // Handle login errors
           setError(""); 
        }
    };