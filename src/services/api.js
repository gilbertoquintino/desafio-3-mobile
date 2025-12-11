import axios from 'axios';

// Update baseURL to your backend URL.
// For Android Emulator, use 'http://10.0.2.2:3333'
// For Real Device/iOS, use your machine's local IP, e.g., 'http://192.168.1.5:3333'
const api = axios.create({
    baseURL: 'http://192.168.68.60:3333',
});

export default api;
