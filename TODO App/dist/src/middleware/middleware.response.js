export const MIDDLEWARE_RESPONSE = {
    TOKEN_MISSING: {
        statusCode: 401, //means user must authenticate here since token is not there i am giving 401 that go ans authenicate using token
        message: "Token is missing"
    },
    ACCESS_DENIED: {
        statusCode: 403, //here i am using 403 because it means that user does not has right to access this endpoint
        message: "Only admins can access this route"
    }
};
