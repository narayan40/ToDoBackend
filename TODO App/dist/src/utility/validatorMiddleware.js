const validator = (part) => (schema) => {
    return (req, res, next) => {
        try {
            console.log("reached validator");
            schema.parse(req[part]);
            next();
        }
        catch (error) {
            console.log(error);
            next(error);
        }
        // 
    };
};
export const body = validator("body");
export const query = validator("query");
export const params = validator("params");
