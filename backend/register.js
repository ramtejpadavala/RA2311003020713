const axios = require("axios");

const register = async () => {
  try {

    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/register",
      {
        email: "rp1426@srmist.edu.in",
        name: "Padavala Ratna Manikanta Ram Teja",
        mobileNo: "9939989667",
        githubUsername: "ramtejpadavala",
        rollNo: "RA2311003020713",
        accessCode: "QkbpxH"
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

register();