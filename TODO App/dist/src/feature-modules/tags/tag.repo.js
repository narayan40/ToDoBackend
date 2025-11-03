import tagSchema from "./tag.schema.js";
export const createTag = async (tag) => {
    try {
        const result = await tagSchema.create(tag);
        return result;
    }
    catch (error) {
        throw error;
    }
};
export const getAllTags = async (id) => {
    try {
        const result = await tagSchema.findAll({
            where: {
                userId: id
            }
        });
        return result;
    }
    catch (error) {
        throw error;
    }
};
