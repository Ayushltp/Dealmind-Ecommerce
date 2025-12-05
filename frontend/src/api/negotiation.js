import api from './axiosInstance';

export const negotiatePrice = async (productId, offerPrice, history = []) => {
    try {
        const response = await api.post('/ai/negotiate', {
            productId,
            offerPrice,
            history
        });
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) {
            return error.response.data;
        }
        throw new Error("Network Error");
    }
};
