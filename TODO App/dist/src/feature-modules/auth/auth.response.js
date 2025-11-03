export const AUTH_RESPONSE = {
    INVALID_PASSWORD: {
        statusCode: 400, //CLIENT ERROR,CLIENT GAVE WRONG CREDENTIALS
        message: "Password incorrect"
    },
    INVALID_CREDENTIALS: {
        statusCode: 400,
        message: "Enter valid credentials"
    }
};
