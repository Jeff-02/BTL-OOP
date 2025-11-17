import axios from 'axios';

// Địa chỉ Backend Spring Boot của bạn
const instance = axios.create({
    baseURL: 'http://localhost:8080/api', 
    headers: {
        'Content-Type': 'application/json',
    }
});

export default instance;