import { apiService } from "./apiService";
import ApiEndPoint from "./apiEndpoint";


export const handleLoginUser = async (data) => {
  try {
    return await apiService.post(ApiEndPoint.LOGIN_USER, data);
   
  } catch (error) {
    console.log("error", error);
    throw error; // ✅ throw karo taaki LoginPage ke catch me jaye
  }
};

export const handleRegisterUser = async (data) => {
  try {
    const res = await apiService.post(ApiEndPoint.REGISTER_USER, data); // ✅ await
    return res; // ab yeh properly API ka data return karega
  } catch (error) {
    console.log("error", error);
    throw error; 
  }
};


export const handleuserlist = async () => {
  try {
    const res = await apiService.get(ApiEndPoint.USER_LIST); // ✅ await
     
    return res; // ab yeh properly API ka data return karega
   
  } catch (error) {
    console.log("error", error);
    throw error; 
  }
};

export const Deleteuser = async (id) => {
  try {
    const token = localStorage.getItem("token");
    console.log(token);
    const res = await apiService.delete(
      `${ApiEndPoint.USER_DELETE}/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
};





