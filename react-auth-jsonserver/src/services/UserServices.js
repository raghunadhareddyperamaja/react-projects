import axios from "axios";

class UserServices {
  constructor(category = "") {
    this.baseUrl = `http://localhost:5000/${category}`;
  }

  getAllUsers() {
    return axios.get(this.baseUrl);
  }

  Register(user) {
    return axios.post(this.baseUrl, user);
  }

  updateUser(id, userData) {
    return axios.put(`${this.baseUrl}/${id}`, userData);
  }
}

export default UserServices;
 













































// import axios from "axios";

// const baseUrl = "http://localhost:5000/users";
// class UserServices {
//   getAllUsers() {
//     return axios.get(baseUrl);
//   }
//   Login(email, password) {
//     return axios.get(`${baseUrl}/${password}`);
//   }
//   Register(users) {
//     return axios.post(baseUrl, users);
//   }
//   ForgotPassword(email) {
//     return axios.get(`${baseUrl}/${email}`);
//   }
//   updateUser(email, userData) {
//     axios.put(`${baseUrl}/${email}`, userData);
//   }

//   // updateUser(email,updtrec){
//   //   return axios.put(`${baseUrl}/${email}`,updtrec);
//   // }
// }

// const baseUrl1 = "http://localhost:5000/admin";
// class UserServices {
//   getAllUsers() {
//     return axios.get(baseUrl1);
//   }
//   Login(email, password) {
//     return axios.get(`${baseUrl1}/${password}`);
//   }
//   Register(admin) {
//     return axios.post(baseUrl1, users);
//   }
//   ForgotPassword(email) {
//     return axios.get(`${baseUrl1}/${email}`);
//   }
//   updateUser(email, adminData) {
//     axios.put(`${baseUrl1}/${email}`, adminData);
//   }
// }

// export default new UserServices();
