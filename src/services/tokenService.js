import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tokens';

const tokenService = {
    getAllTokens: () => axios.get(API_URL),
    createToken: (tokenData) => axios.post(API_URL, tokenData),
    updateTokenStatus: (id, status) => axios.put(`${API_URL}/${id}`, { status }),
    deleteToken: (id) => axios.delete(`${API_URL}/${id}`),
};

export default tokenService;