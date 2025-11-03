import { Tag } from "./tag.type.js";
import tagSchema from "./tag.schema.js"


export const createTag = async (tag: Partial<Tag>) => {
  try {
    const result = await tagSchema.create(tag);
    return result;
  }
  catch (error) {
    throw error;
  }
};

export const getAllTags = async (id: string) => {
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
