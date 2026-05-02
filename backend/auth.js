const axios = require("axios");

const getToken = async () => {
  try {

    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/auth",
      
     {
  email: 'rp1426@srmist.edu.in',
  name: 'padavala ratna manikanta ram teja',
  rollNo: 'ra2311003020713',
  accessCode: 'QkbpxH',
  clientID: '6386c0e7-0928-497f-aed3-86c1f8e19a37',
  clientSecret: 'eyHEFpwneTjBtwkv'
}
    );

    console.log(response.data);

  } catch (error) {

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
};

getToken();