const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJycDE0MjZAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzAyMiwiaWF0IjoxNzc3NzAyMTIyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNGQ2OWYxMjgtYzFlOC00YmRlLWEyZTMtYThiMzYxNmJhMzYwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicGFkYXZhbGEgcmF0bmEgbWFuaWthbnRhIHJhbSB0ZWphIiwic3ViIjoiNjM4NmMwZTctMDkyOC00OTdmLWFlZDMtODZjMWY4ZTE5YTM3In0sImVtYWlsIjoicnAxNDI2QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicGFkYXZhbGEgcmF0bmEgbWFuaWthbnRhIHJhbSB0ZWphIiwicm9sbE5vIjoicmEyMzExMDAzMDIwNzEzIiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiNjM4NmMwZTctMDkyOC00OTdmLWFlZDMtODZjMWY4ZTE5YTM3IiwiY2xpZW50U2VjcmV0IjoiZXlIRUZwd25lVGpCdHdrdiJ9.Tsn5dFhJumObTNbLOf42p0x2PLuEVFg0WHeN2kGcQUQ";
const fetchNotifications = async () => {
  try {

    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    return response.data.notifications;

  } catch (error) {

    process.stdout.write(
      `API ERROR: ${error.message}\n`
    );

    if (error.response) {
      process.stdout.write(
        `STATUS: ${error.response.status}\n`
      );
    }

    throw new Error("Failed to fetch notifications");
  }
};

module.exports = fetchNotifications;