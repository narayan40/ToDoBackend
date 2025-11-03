import * as tagRepo from "./tag.repo.js";
import { TAG_RESPONSE } from "./tag.response.js";
const registerTag = async (tag) => {
    try {
        const result = await tagRepo.createTag(tag);
        return result;
    }
    catch (err) {
        console.log(err);
        throw err;
    }
};
const getTags = async (id) => {
    try {
        const result = await tagRepo.getAllTags(id);
        if (!result) {
            throw TAG_RESPONSE.TAG_NOT_FOUND;
        }
        return result;
    }
    catch (err) {
        throw err;
    }
};
export default {
    getTags,
    registerTag
};
