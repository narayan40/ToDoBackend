export class ResponseHandler {
    data;
    err;
    constructor(data, err = null) {
        this.data = data;
        this.err = err;
    }
}
