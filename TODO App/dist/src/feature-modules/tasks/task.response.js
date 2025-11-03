export const TASK_RESPONSE = {
    TASK_UPDATED: {
        statusCode: 200, //IT REPRESENTS SUCCESSFUL OPERATION
        message: "task updated succesfully"
    },
    TASK_NOT_UPDATED: {
        statusCode: 400,
        message: "Provide correct update body."
    },
    TASK_DELETED: {
        statusCode: 204, //SUCCESSFULLY EXECUTED THE REQUEST BUT IS NOT RETURNING ANY CONTENT
        message: "Task deleted successfully"
    },
    TASK_NOT_DELETED: {
        statusCode: 404, //INTERNAL SERVER ERROR
        message: "Task with the given id can not be deleted confirm that id is correct."
    },
    TASK_REGISTERED: {
        statusCode: 201, //INDICATES A NEW RESOURCE HAS BEEN CREATED AS A RESULT
        message: "Task registered successfully"
    },
    TASK_NOT_FOUND: {
        statusCode: 404, //BECAUSE IT MEANS SERVER DID NOT FIND THE REQUESTED RESOURCE
        message: "Task with the given id not found"
    }
};
