export const USER_RESPONSE = {
    USER_CREATED: {
        code: 201, //HERE I AM USING 201 BECAUSE IT MEANSE THAT REQUEST HAS BEEN SUCCEEDED AND THE RESOURCE HAS BEEN CREATED AS A RESULT
        message: "User created successfully"
    },
    USER_NOT_FOUND: {
        code: 404, //SERVER DID NOT FIND THE REQUESTED RESOURCE
        message: "User not found"
    }
};
